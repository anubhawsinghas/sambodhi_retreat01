export interface CookieConfig {
  bannerEnabled: boolean;
  bannerTitle: string;
  bannerMessage: string;
  cookieMaxAgeDays: number;
  defaultAnalytics: boolean;
  defaultPersonalization: boolean;
  collectDeviceInfo: boolean;
  privacyPolicyUrl: string;
  version: number;
}

export const DEFAULT_COOKIE_CONFIG: CookieConfig = {
  bannerEnabled: true,
  bannerTitle: 'Personalize Your Sambodhi Experience',
  bannerMessage:
    'We use lightweight cookies to remember your preferred estate, optimize media for your device & connection, and understand visitor interest.',
  cookieMaxAgeDays: 180,
  defaultAnalytics: true,
  defaultPersonalization: true,
  collectDeviceInfo: true,
  privacyPolicyUrl: '/privacy-policy',
  version: 1,
};

export function resolveCookieConfig(
  override?: Partial<CookieConfig> | null
): CookieConfig {
  return {
    ...DEFAULT_COOKIE_CONFIG,
    ...(override ?? {}),
  };
}
