import { SOCIAL_LINKS } from '@/lib/constants';

export const BRAND = {
  name: 'Sambodhi Retreat',
  tagline: 'A Stay Designed Around Nature',
  destinations: ['bodhgaya', 'dhanbad'] as const,
  social: SOCIAL_LINKS,
  legalRoutes: {
    privacyPolicy: '/privacy-policy',
    terms: '/terms',
    cancellationRefunds: '/cancellation-and-refunds',
  },
} as const;
