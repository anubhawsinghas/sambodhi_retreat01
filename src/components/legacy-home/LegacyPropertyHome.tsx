'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import {
  getGsapPlugins,
  prefersReducedMotion as prefersReducedMotionMedia,
} from '@/lib/gsap';
import { AccommodationsScrollSection } from './AccommodationsScrollSection';
import { AmenitiesSection } from './AmenitiesSection';
import { CustomCursor } from './CustomCursor';
import { DiningSection } from './DiningSection';
import { FooterSection } from './FooterSection';
import { GallerySection } from './GallerySection';
import {
  LegacyBtnArrow,
  LegacyCloseIcon,
  LegacyFabCalendarIcon,
  LegacyHeroLeafOrnament,
  LegacyMapPinSmall,
  LegacyPhoneIcon,
  LegacyRouteIcon,
} from './LegacyIcons';
import styles from './LegacyPropertyHome.module.css';
import { StorySection } from './StorySection';
import { VenuesSection } from './VenuesSection';
import { VillasSection } from './VillasSection';

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export function LegacyPropertyHome({
  config,
}: {
  config: LegacyPropertyHomeConfig;
}) {
  const prefersReducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);
  const hdrTopRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const [logoDark, setLogoDark] = useState(false);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Scroll-triggered center-to-left logo alignment on transparent header
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const headerEl = headerRef.current;
    const hdrTopEl = hdrTopRef.current;
    const brandEl = brandRef.current;
    if (!headerEl || !hdrTopEl || !brandEl) {
      return;
    }

    const reduced = prefersReducedMotionMedia();
    const { gsap, ScrollTrigger } = getGsapPlugins();
    let resizeObserver: ResizeObserver | undefined;

    const ctx = gsap.context(() => {
      const getLeftOffset = () => -(hdrTopEl.clientWidth / 2 - brandEl.offsetWidth / 2);

      gsap.set(brandEl, { xPercent: -50, yPercent: -50, x: 0, scale: 1 });

      const trigger = ScrollTrigger.create({
        start: 48,
        end: 'max',
        invalidateOnRefresh: true,
        onEnter: () => {
          gsap.to(brandEl, {
            x: getLeftOffset(),
            scale: 0.85,
            duration: reduced ? 0 : 0.42,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        },
        onLeaveBack: () => {
          gsap.to(brandEl, {
            x: 0,
            scale: 1,
            duration: reduced ? 0 : 0.42,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        },
        onRefresh: (self) => {
          if (self.isActive) {
            gsap.set(brandEl, { x: getLeftOffset(), scale: 0.85 });
          } else {
            gsap.set(brandEl, { x: 0, scale: 1 });
          }
        },
      });

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (trigger.isActive) {
            gsap.set(brandEl, { x: getLeftOffset() });
          }
        });
        resizeObserver.observe(hdrTopEl);
      }
    }, headerRef);

    return () => {
      resizeObserver?.disconnect();
      ctx.revert();
    };
  }, []);

  // Switch between light and dark logo based on background luminance under the logo
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document.elementsFromPoint !== 'function') {
      return;
    }

    let raf = 0;
    const parseLightLuminance = (bg: string): boolean | null => {
      const match = bg.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/);
      if (!match) return null;
      const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
      if (alpha === 0) return null;
      const r = Number(match[1]);
      const g = Number(match[2]);
      const b = Number(match[3]);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return lum > 0.55;
    };

    const updateLogoContrast = () => {
      raf = 0;
      const headerEl = headerRef.current;
      const brandEl = brandRef.current;
      if (!headerEl || !brandEl) return;

      const rect = brandEl.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const elements = document.elementsFromPoint(x, y);

      let nextDark = false;
      for (const el of elements) {
        if (el === headerEl || headerEl.contains(el)) continue;
        const bg = window.getComputedStyle(el).backgroundColor;
        const isLight = parseLightLuminance(bg);
        if (isLight !== null) {
          nextDark = isLight;
          break;
        }
      }
      setLogoDark(nextDark);
    };

    const onScrollOrResize = () => {
      if (!raf) raf = window.requestAnimationFrame(updateLogoContrast);
    };

    updateLogoContrast();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  // Hero reveal scroll progress (--hero-p)
  useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const heroEl = heroRef.current;
      if (!heroEl) return;
      const mediaEl = heroEl.firstElementChild as HTMLElement | null;
      const run = Math.max(
        60,
        heroEl.offsetHeight - (mediaEl ? mediaEl.offsetHeight : window.innerHeight)
      );

      if (!prefersReducedMotion) {
        const rect = heroEl.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -rect.top / run));
        const exit = Math.min(
          1,
          Math.max(0, -rect.top / Math.max(1, heroEl.offsetHeight))
        );
        heroEl.style.setProperty('--hero-p', p.toFixed(4));
        heroEl.style.setProperty('--hero-exit', exit.toFixed(4));
      } else {
        heroEl.style.setProperty('--hero-p', '0');
        heroEl.style.setProperty('--hero-exit', '0');
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [prefersReducedMotion]);

  // Hero slideshow
  useEffect(() => {
    if (prefersReducedMotion || config.heroSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % config.heroSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, config.heroSlides.length]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIdx === null) return;
    const total = config.gallery.tiles.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i === null ? 0 : (i - 1 + total) % total));
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? 0 : (i + 1) % total));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, config.gallery.tiles.length]);

  const activeLightboxTile =
    lightboxIdx !== null ? config.gallery.tiles[lightboxIdx] : undefined;

  return (
    <div className={styles.legacyRoot}>
      <CustomCursor />

      {/* Transparent Fixed Header with Scroll-Aligned Brand Logo */}
      <header ref={headerRef} className={styles.hdr}>
        <div ref={hdrTopRef} className={styles.hdrTop}>
          <Link
            ref={brandRef}
            className={styles.brand}
            href={`/${config.slug}`}
            aria-label={`${config.propertyTitle}, home`}
          >
            <Image
              src="/images/logo.webp"
              alt=""
              width={74}
              height={74}
              className={[
                styles.brandImg,
                styles.brandImgLight,
                logoDark ? styles.brandImgHidden : '',
              ]
                .filter(Boolean)
                .join(' ')}
              priority
            />
            <Image
              src="/images/logo-landing.webp"
              alt=""
              width={74}
              height={74}
              className={[
                styles.brandImg,
                styles.brandImgDark,
                logoDark ? styles.brandImgVisible : '',
              ]
                .filter(Boolean)
                .join(' ')}
              priority
            />
          </Link>
        </div>
      </header>

      {/* Floating Book Button */}
      <Link
        className={styles.fab}
        href={config.bookingHref}
        aria-label={`Book your stay at ${config.propertyTitle}`}
      >
        <LegacyFabCalendarIcon />
        <span>Book</span>
      </Link>

      <main id="main">
        {/* 1. Hero Reveal */}
        <section ref={heroRef} className={styles.heroReveal} aria-label={config.propertyTitle}>
          <div className={styles.heroMedia}>
            <div className={styles.heroFrame}>
              {config.heroSlides.map((slide, idx) => (
                <div
                  key={slide.src}
                  className={[
                    styles.heroSlide,
                    heroSlideIdx === idx ? styles.heroSlideActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                  />
                </div>
              ))}
            </div>
            <div className={styles.heroScrim} aria-hidden="true" />

            <div className={styles.heroCenter}>
              <div className={styles.heroInner}>
                <div className={styles.heroUpper}>
                  <p className={styles.heroEyebrow}>
                    <span className={styles.heroEyebrowDot} aria-hidden="true" />
                    <span>{config.heroEyebrow}</span>
                  </p>
                  <h1 className={styles.heroTitle}>
                    <span className={styles.heroTitleLine1}>{config.heroTitleLine1}</span>
                    <span className={styles.heroTitleLine2}>{config.heroTitleLine2}</span>
                  </h1>
                  <span className={styles.heroOrn} aria-hidden="true">
                      <LegacyHeroLeafOrnament />
                    </span>
                </div>

                <div className={styles.heroLower}>
                  <div className={styles.heroMetaCol}>
                    {config.heroSlides.length > 1 && (
                      <div className={styles.heroSlideCtrl} aria-label="Hero slide controls">
                        <span className={styles.heroSlideCount}>
                          {String(heroSlideIdx + 1).padStart(2, '0')} /{' '}
                          {String(config.heroSlides.length).padStart(2, '0')}
                        </span>
                        <div className={styles.heroSlideDots}>
                          {config.heroSlides.map((slide, idx) => (
                            <button
                              key={slide.src}
                              type="button"
                              aria-label={`Show slide ${idx + 1}: ${slide.alt}`}
                              aria-pressed={heroSlideIdx === idx}
                              className={[
                                styles.heroSlideDot,
                                heroSlideIdx === idx ? styles.heroSlideDotActive : '',
                              ]
                                .filter(Boolean)
                                .join(' ')}
                              onClick={() => setHeroSlideIdx(idx)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className={styles.heroCopyCol}>
                    <p className={styles.heroTag}>{config.heroTagline}</p>
                    <div className={styles.heroActions}>
                      <Link className={styles.heroSplitBtn} href={config.bookingHref}>
                        <span className={styles.heroSplitLabel}>{config.heroCtaLabel}</span>
                        <span className={styles.heroSplitArrow} aria-hidden="true">
                          <LegacyBtnArrow />
                        </span>
                      </Link>
                      <a className={styles.heroTextLink} href="#our-story">
                        <span>Explore</span>
                      </a>
                      {config.heroMapHref && (
                        <a
                          className={styles.heroMap}
                          href={config.heroMapHref}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <LegacyMapPinSmall />
                          <span>Map</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <span className={styles.heroScroll} aria-hidden="true">
              <i />
            </span>
          </div>

          <div className={styles.heroWave} aria-hidden="true">
            <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
              <path d={CURVE_TOP_PATH} />
            </svg>
          </div>
        </section>

        {/* 2. Our Story */}
        <StorySection
          storyRow1={config.storyRow1}
          storyRow2={config.storyRow2}
          propertyTitle={config.propertyTitle}
        />

        {/* 3. Discover Luxury Amenities */}
        <AmenitiesSection amenities={config.amenities} />

        {/* 4. Suites & Villas */}
        <VillasSection villas={config.villas} />

        {/* 5. Our Accommodation Horizontal Scroll Showcase */}
        <AccommodationsScrollSection carousel={config.carousel} />

        {/* 5b. Banquet Halls & Event Venues */}
        <VenuesSection venues={config.venues} />

        {/* 5c. Dining & Culinary Offerings */}
        <DiningSection dining={config.dining} />

        {/* 6. Pickup & Drop + Get In Touch (on-green) */}
        <section
          className={`${styles.section} ${styles.onGreen} ${styles.sectionHasCurveNext}`}
          id="contact"
        >
          <div className={`${styles.curve} ${styles.curveTop} ${styles.curveMirror}`} aria-hidden="true">
            <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={`${styles.curveSvg} ${styles.curveGreen}`}>
              <path d={CURVE_TOP_PATH} />
            </svg>
          </div>
          <span className={`${styles.wm} ${styles.wmLeafbig} ${styles.wmR}`} aria-hidden="true" />

          <div className={`${styles.wrap} ${styles.pdgGrid}`}>
            <div>
              <p className={styles.label}>{config.contactBand.eyebrow}</p>
              <h2 className={styles.dhead}>
                <b>{config.contactBand.headingLead}</b>
                <b>
                  <em>{config.contactBand.headingEm}</em>
                </b>
              </h2>
              <p className={`${styles.lede} ${styles.pdgLede}`}>
                {config.contactBand.lede}
              </p>

              <ul className={styles.pdgRoutes}>
                {config.contactBand.routes.map((route) => (
                  <li key={route.title}>
                    <span className={styles.pdgIco} aria-hidden="true">
                      <LegacyRouteIcon icon={route.icon} />
                    </span>
                    <span>
                      <b>{route.title}</b>
                      {route.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className={styles.pdgCard}>
              <p className={styles.label}>get in touch</p>
              <h3 className={styles.pdgName}>{config.contactBand.cardTitle}</h3>

              <ul className={styles.pdgContact}>
                <li>
                  <span className={styles.pdgIco} aria-hidden="true">
                    <LegacyRouteIcon icon="pin" />
                  </span>
                  <span>
                    {config.addressLines[0]}
                    {config.addressLines[1] && (
                      <>
                        <br />
                        {config.addressLines[1]}
                      </>
                    )}
                  </span>
                </li>
                <li>
                  <span className={styles.pdgIco} aria-hidden="true">
                    <LegacyPhoneIcon />
                  </span>
                  <span>
                    <a href={config.phonePrimaryHref}>{config.phonePrimary}</a>
                    {config.phoneSecondary && config.phoneSecondaryHref && (
                      <>
                        <br />
                        <a href={config.phoneSecondaryHref}>{config.phoneSecondary}</a>
                      </>
                    )}
                  </span>
                </li>
                <li>
                  <span className={styles.pdgIco} aria-hidden="true">
                    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                      <rect x="4" y="7" width="24" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.2" />
                      <path d="m4.8 8.8 11.2 8 11.2-8" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span>
                    <a href={`mailto:${config.email}`}>{config.email}</a>
                  </span>
                </li>
              </ul>

              <p className={styles.pdgRate}>
                {config.contactBand.ratePrefix}
                <b>{config.contactBand.rateBold}</b>
                {config.contactBand.rateSuffix}
              </p>

              <div className={styles.pdgCta}>
                <Link className={`${styles.btn} ${styles.btnGold}`} href={config.contactBand.enquiryHref}>
                  <span>make an enquiry</span>
                  <LegacyBtnArrow className={styles.btnArrow} />
                </Link>
                <Link className={`${styles.btn} ${styles.btnLight}`} href={config.bookingHref}>
                  book a stay
                </Link>
              </div>

              <p className={styles.pdgAlt}>
                {config.contactBand.placeholderNote ?? config.altLocationNote}
              </p>
            </aside>
          </div>
        </section>

        {/* 7. Photo Gallery */}
        <GallerySection gallery={config.gallery} onOpenLightbox={setLightboxIdx} />
      </main>

      {/* Lightbox Modal */}
      {activeLightboxTile && lightboxIdx !== null && (
        <div
          className={styles.lb}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            className={`${styles.lbBtn} ${styles.lbClose}`}
            aria-label="Close lightbox"
            onClick={() => setLightboxIdx(null)}
          >
            <LegacyCloseIcon />
          </button>
          <button
            type="button"
            className={`${styles.lbBtn} ${styles.lbPrev}`}
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + config.gallery.tiles.length) %
                  config.gallery.tiles.length
              );
            }}
          >
            <svg width="15" height="11" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path d="M6 1L1 6l5 5M1 6h15" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <Image
            src={activeLightboxTile.src}
            alt={activeLightboxTile.alt}
            width={1200}
            height={800}
            className={styles.lbImg}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className={`${styles.lbBtn} ${styles.lbNext}`}
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % config.gallery.tiles.length);
            }}
          >
            <svg width="15" height="11" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path d="M10 1l5 5-5 5M15 6H0" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <p className={styles.lbCount}>
            {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
            {String(config.gallery.tiles.length).padStart(2, '0')}
          </p>
        </div>
      )}

      {/* 8. Editorial Footer */}
      <FooterSection config={config} />
    </div>
  );
}
