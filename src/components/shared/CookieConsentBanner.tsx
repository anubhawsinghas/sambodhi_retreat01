'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cookie, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ConsentChoice, VisitorConsentPayload } from '@/lib/booking-types';
import { DEFAULT_COOKIE_CONFIG, type CookieConfig } from '@/lib/cookie-config';
import styles from './CookieConsentBanner.module.css';

const STORAGE_KEY = 'sambodhi_cookie_consent_v1';

interface StoredConsent {
  choice: ConsentChoice;
  analyticsEnabled: boolean;
  personalizationEnabled: boolean;
  preferredProperty: 'bodhgaya' | 'dhanbad' | null;
  configVersion?: number;
  updatedAt: string;
}

interface NetworkInfoLike {
  effectiveType?: string;
  saveData?: boolean;
}

function inferPropertyFromPath(pathname: string | null): 'bodhgaya' | 'dhanbad' | null {
  if (!pathname) return null;
  if (pathname.startsWith('/bodhgaya')) return 'bodhgaya';
  if (pathname.startsWith('/dhanbad')) return 'dhanbad';
  return null;
}

function getDeviceType(width: number): 'mobile' | 'tablet' | 'desktop' {
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
}

function applySiteOptimizations(consent: StoredConsent, config: CookieConfig) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;

  const nav = navigator as Navigator & { connection?: NetworkInfoLike };
  const effectiveType = nav.connection?.effectiveType;
  const saveData = Boolean(nav.connection?.saveData);
  const lowBandwidth =
    saveData ||
    effectiveType === 'slow-2g' ||
    effectiveType === '2g' ||
    effectiveType === '3g';

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (consent.personalizationEnabled && consent.preferredProperty) {
    root.setAttribute('data-preferred-property', consent.preferredProperty);
  } else {
    root.removeAttribute('data-preferred-property');
  }

  if (consent.personalizationEnabled && lowBandwidth) {
    root.setAttribute('data-optimize-bandwidth', 'true');
  } else {
    root.removeAttribute('data-optimize-bandwidth');
  }

  if (prefersReducedMotion || (consent.personalizationEnabled && lowBandwidth)) {
    root.setAttribute('data-reduced-motion', 'true');
  } else {
    root.removeAttribute('data-reduced-motion');
  }

  // Persist lightweight preference cookie for SSR/edge awareness using admin-configured Max-Age
  const maxAgeSeconds = Math.max(1, config.cookieMaxAgeDays) * 86400;
  document.cookie = `sambodhi_prefs=${encodeURIComponent(
    JSON.stringify({
      c: consent.choice,
      p: consent.preferredProperty,
      a: consent.analyticsEnabled ? 1 : 0,
      v: config.version,
    })
  )}; Path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax`;
}

function buildDeviceTelemetryPayload(
  choice: ConsentChoice,
  analytics: boolean,
  personalization: boolean,
  resolvedProperty: 'bodhgaya' | 'dhanbad' | null,
  collectDeviceInfo: boolean,
  pathname: string | null
): VisitorConsentPayload {
  const nav = navigator as Navigator & { connection?: NetworkInfoLike };
  const width = window.innerWidth;
  const shareDevice = analytics && collectDeviceInfo;
  return {
    consentChoice: choice,
    analyticsEnabled: analytics,
    personalizationEnabled: personalization,
    preferredProperty: personalization ? resolvedProperty : null,
    deviceType: shareDevice ? getDeviceType(width) : undefined,
    viewportWidth: shareDevice ? width : undefined,
    connectionType: shareDevice ? nav.connection?.effectiveType : undefined,
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    timezone: shareDevice
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : undefined,
    landingPath: shareDevice ? pathname || '/' : undefined,
  };
}

export function CookieConsentBanner() {
  const pathname = usePathname();
  const [config, setConfig] = useState<CookieConfig>(DEFAULT_COOKIE_CONFIG);
  const [isVisible, setIsVisible] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(
    DEFAULT_COOKIE_CONFIG.defaultAnalytics
  );
  const [personalizationEnabled, setPersonalizationEnabled] = useState(
    DEFAULT_COOKIE_CONFIG.defaultPersonalization
  );
  const [preferredProperty, setPreferredProperty] = useState<
    'bodhgaya' | 'dhanbad' | 'auto'
  >('auto');

  useEffect(() => {
    if (pathname?.startsWith('/admin')) return;
    let active = true;

    const syncBannerAndCookies = async () => {
      let liveConfig = DEFAULT_COOKIE_CONFIG;
      try {
        const res = await fetch('/api/cookie-config', { cache: 'no-store' });
        const payload = (await res.json().catch(() => null)) as {
          ok?: boolean;
          config?: CookieConfig;
        } | null;
        if (res.ok && payload?.ok && payload.config) {
          liveConfig = payload.config;
        }
      } catch {
        // Fallback to default cookie config
      }
      if (!active) return;

      setConfig(liveConfig);
      setAnalyticsEnabled(liveConfig.defaultAnalytics);
      setPersonalizationEnabled(liveConfig.defaultPersonalization);

      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as StoredConsent;
          applySiteOptimizations(parsed, liveConfig);

          // Dynamically update stored cookie & sync device telemetry when admin bumps cookie config version
          if (parsed.configVersion !== liveConfig.version) {
            const updatedRecord: StoredConsent = {
              ...parsed,
              configVersion: liveConfig.version,
              updatedAt: new Date().toISOString(),
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecord));

            if (parsed.analyticsEnabled && liveConfig.collectDeviceInfo) {
              const telemetryPayload = buildDeviceTelemetryPayload(
                parsed.choice,
                parsed.analyticsEnabled,
                parsed.personalizationEnabled,
                parsed.preferredProperty,
                liveConfig.collectDeviceInfo,
                pathname
              );
              void fetch('/api/telemetry/consent', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(telemetryPayload),
                keepalive: true,
              }).catch(() => {});
            }
          }
          return;
        }
      } catch {
        // Ignore storage errors
      }

      if (liveConfig.bannerEnabled) {
        setIsVisible(true);
      }
    };

    void syncBannerAndCookies();
    return () => {
      active = false;
    };
  }, [pathname]);

  if (!isVisible || pathname?.startsWith('/admin')) {
    return null;
  }

  const submitConsent = async (
    choice: ConsentChoice,
    analytics: boolean,
    personalization: boolean
  ) => {
    const resolvedProperty =
      preferredProperty === 'auto'
        ? inferPropertyFromPath(pathname)
        : preferredProperty;

    const record: StoredConsent = {
      choice,
      analyticsEnabled: analytics,
      personalizationEnabled: personalization,
      preferredProperty: resolvedProperty,
      configVersion: config.version,
      updatedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota issues
    }

    applySiteOptimizations(record, config);
    setIsVisible(false);

    // Send anonymized device/preference telemetry to Cloudflare D1
    const payload = buildDeviceTelemetryPayload(
      choice,
      analytics,
      personalization,
      resolvedProperty,
      config.collectDeviceInfo,
      pathname
    );

    try {
      await fetch('/api/telemetry/consent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true,
      });
    } catch {
      // Non-blocking telemetry
    }
  };

  return (
    <aside
      className={styles.wrapper}
      role="dialog"
      aria-label="Cookie and site optimization preferences"
    >
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <Cookie size={18} />
          <h2 className={styles.title}>{config.bannerTitle}</h2>
        </div>
      </div>

      <p className={styles.description}>
        {config.bannerMessage}{' '}
        <Link href={config.privacyPolicyUrl}>Privacy Policy</Link>
      </p>

      {showCustomize ? (
        <div className={styles.customizePanel}>
          <div className={styles.toggleRow}>
            <div>
              <div className={styles.toggleTitle}>Essential Cookies</div>
              <div className={styles.toggleDesc}>
                Required for booking requests and security.
              </div>
            </div>
            <input type="checkbox" checked disabled aria-label="Essential cookies" />
          </div>

          <label className={styles.toggleRow}>
            <div>
              <div className={styles.toggleTitle}>Performance &amp; Device Telemetry</div>
              <div className={styles.toggleDesc}>
                Shares screen size and connection speed to optimize loading.
              </div>
            </div>
            <input
              type="checkbox"
              checked={analyticsEnabled}
              onChange={(e) => setAnalyticsEnabled(e.target.checked)}
            />
          </label>

          <label className={styles.toggleRow}>
            <div>
              <div className={styles.toggleTitle}>Destination Personalization</div>
              <div className={styles.toggleDesc}>
                Remembers your preferred retreat (Bodhgaya or Dhanbad).
              </div>
            </div>
            <input
              type="checkbox"
              checked={personalizationEnabled}
              onChange={(e) => setPersonalizationEnabled(e.target.checked)}
            />
          </label>

          <div className={styles.toggleRow}>
            <div>
              <div className={styles.toggleTitle}>Preferred Destination</div>
            </div>
            <select
              className={styles.select}
              value={preferredProperty}
              onChange={(e) =>
                setPreferredProperty(
                  e.target.value as 'auto' | 'bodhgaya' | 'dhanbad'
                )
              }
              aria-label="Preferred destination"
            >
              <option value="auto">Auto-detect</option>
              <option value="bodhgaya">Bodhgaya</option>
              <option value="dhanbad">Dhanbad</option>
            </select>
          </div>
        </div>
      ) : null}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.btnPrimary}
          onClick={() => submitConsent('all', true, true)}
        >
          Accept All
        </button>
        <button
          type="button"
          className={styles.btnSecondary}
          onClick={() => submitConsent('essential', false, false)}
        >
          Essential Only
        </button>
        {showCustomize ? (
          <button
            type="button"
            className={styles.btnSecondary}
            onClick={() =>
              submitConsent('custom', analyticsEnabled, personalizationEnabled)
            }
          >
            Save
          </button>
        ) : (
          <button
            type="button"
            className={styles.btnLink}
            onClick={() => setShowCustomize(true)}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
              <SlidersHorizontal size={13} />
              Customize
            </span>
          </button>
        )}
      </div>
    </aside>
  );
}
