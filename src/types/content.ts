export type PropertySlug = 'bodhgaya' | 'dhanbad';

export type VerificationStatus = 'verified' | 'placeholder' | 'external-pending';

export interface VerificationMetadata {
  verificationStatus: VerificationStatus;
  sourceReference?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  verificationNotes?: string;
}

export interface SEOConfiguration {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  noIndex?: boolean;
}

export interface MediaAsset extends VerificationMetadata {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  category?: string;
  property?: PropertySlug | 'shared';
}

export interface ContactInformation extends VerificationMetadata {
  property: PropertySlug;
  phones: string[];
  conciergePhone?: string;
  emails: string[];
  address?: string;
  addressStatus: VerificationStatus;
  mapPlaceUrl?: string;
  mapEmbedUrl?: string;
  whatsappNumber?: string;
}

export interface BookingConfiguration extends VerificationMetadata {
  provider: 'internal-prototype';
  internalRoute: `/book?property=${PropertySlug}`;
  fallbackHref: string;
  fallbackPhoneHref?: string;
}

export interface PriceInfo {
  amount?: number;
  maxAmount?: number;
  currency: 'INR';
  unit: 'night';
  displayText: string;
  status: VerificationStatus;
}

export interface Amenity {
  id: string;
  title: string;
  description?: string;
  iconKey: string;
}

export interface Room extends VerificationMetadata {
  id: string;
  slug: string;
  property: PropertySlug;
  name: string;
  category: 'cottage' | 'room' | 'suite';
  capacityLabel: string;
  bedType?: string;
  price: PriceInfo;
  summary: string;
  description: string;
  amenities: string[];
  images: MediaAsset[];
  legacyAspxPath?: string;
  seo: SEOConfiguration;
}

export interface DiningVenue extends VerificationMetadata {
  id: string;
  property: PropertySlug;
  name: string;
  description: string;
  digitalMenuUrl?: string;
  images: MediaAsset[];
}

export interface Experience extends VerificationMetadata {
  id: string;
  property: PropertySlug;
  title: string;
  description: string;
  image?: MediaAsset;
}

export interface EventVenue extends VerificationMetadata {
  id: string;
  property: PropertySlug;
  title: string;
  category:
    | 'wedding'
    | 'banquet'
    | 'conference'
    | 'reception'
    | 'dining'
    | 'celebration'
    | 'tour';
  capacityLabel?: string;
  description: string;
  image?: MediaAsset;
}

export interface BlogPost extends VerificationMetadata {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt?: string;
  coverImage: MediaAsset;
  legacyAspxUrl: string;
  bodyMdxPath: string;
  tags: string[];
  seo: SEOConfiguration;
}

export interface Property extends VerificationMetadata {
  slug: PropertySlug;
  name: string;
  tagline: string;
  locationLabel: string;
  heroImages: MediaAsset[];
  contact: ContactInformation;
  booking: BookingConfiguration;
  rooms: Room[];
  amenities: Amenity[];
  dining: DiningVenue[];
  experiences: Experience[];
  eventVenues: EventVenue[];
  gallery: MediaAsset[];
  seo: SEOConfiguration;
}
