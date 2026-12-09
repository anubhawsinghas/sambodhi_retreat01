export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.sambodhiretreat.org';

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';

/**
 * Social handles remain pending owner verification before active linking.
 */
export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/sambodhiretreat/',
  facebook: 'https://www.facebook.com/SambodhiRetreatBodhgaya/',
  twitter: 'https://twitter.com/sambodhiretreat',
  linkedin: 'https://www.linkedin.com/company/sambodhi-retreat/',
} as const;
