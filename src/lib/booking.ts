import type { BookingConfiguration } from '@/types/content';

export interface ResolvedBookingAction {
  mode: 'internal-prototype' | 'enquiry-fallback';
  href: string;
  phoneHref: string | null;
  isExternal: false;
}

/**
 * Resolves a property's booking configuration into an internal property-specific
 * booking prototype route (Phase 6 decision: no third-party booking providers).
 */
export function resolveBookingAction(
  config?: BookingConfiguration
): ResolvedBookingAction {
  if (!config || !config.internalRoute) {
    return {
      mode: 'enquiry-fallback',
      href: config?.fallbackHref || '/contact',
      phoneHref: config?.fallbackPhoneHref || null,
      isExternal: false,
    };
  }

  return {
    mode: 'internal-prototype',
    href: config.internalRoute,
    phoneHref: config.fallbackPhoneHref || null,
    isExternal: false,
  };
}
