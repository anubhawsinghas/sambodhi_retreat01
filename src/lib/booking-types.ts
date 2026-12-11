import type { BookingFormValues } from '@/lib/validation';

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'checked_in'
  | 'completed'
  | 'cancelled';

export const BOOKING_STATUSES: readonly BookingStatus[] = [
  'pending',
  'confirmed',
  'checked_in',
  'completed',
  'cancelled',
] as const;

export type BookingStorageMode =
  | 'd1-binding'
  | 'worker'
  | 'd1-rest'
  | 'unconfigured';

export interface AdminBookingRecord {
  id: string;
  referenceCode: string;
  property: BookingFormValues['property'];
  stayType: BookingFormValues['stayType'];
  selectedName: string;
  checkIn: string | null;
  checkOut: string | null;
  guests: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string | null;
  status: BookingStatus;
  createdAt: string;
}

export type EnquiryStatus = 'new' | 'in_progress' | 'resolved' | 'archived';

export const ENQUIRY_STATUSES: readonly EnquiryStatus[] = [
  'new',
  'in_progress',
  'resolved',
  'archived',
] as const;

export interface AdminEnquiryRecord {
  id: string;
  referenceCode: string;
  source: 'contact' | 'home';
  property: 'bodhgaya' | 'dhanbad';
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export type NewsletterSubscriberStatus = 'subscribed' | 'unsubscribed';

export const NEWSLETTER_STATUSES: readonly NewsletterSubscriberStatus[] = [
  'subscribed',
  'unsubscribed',
] as const;

export interface AdminNewsletterRecord {
  id: string;
  email: string;
  source: string;
  status: NewsletterSubscriberStatus;
  createdAt: string;
  updatedAt: string;
}

export type ConsentChoice = 'all' | 'essential' | 'custom';

export interface VisitorConsentPayload {
  consentChoice: ConsentChoice;
  analyticsEnabled: boolean;
  personalizationEnabled: boolean;
  preferredProperty?: 'bodhgaya' | 'dhanbad' | null;
  deviceType?: 'mobile' | 'tablet' | 'desktop';
  viewportWidth?: number;
  connectionType?: string;
  reducedMotion?: boolean;
  timezone?: string;
  landingPath?: string;
}

export interface VisitorConsentRecord {
  id: string;
  consentChoice: ConsentChoice;
  analyticsEnabled: boolean;
  personalizationEnabled: boolean;
  preferredProperty: string | null;
  deviceType: string | null;
  viewportWidth: number | null;
  connectionType: string | null;
  reducedMotion: boolean;
  timezone: string | null;
  landingPath: string | null;
  createdAt: string;
}

export interface DbSchemaObject {
  name: string;
  type: 'table' | 'index';
}

export interface CloudflareDbInfo {
  connected: boolean;
  mode: BookingStorageMode;
  databaseName: string;
  databaseId: string;
  tables: string[];
  indexes: string[];
  bookingsCount: number;
  consentEventsCount: number;
  bookingsByStatus: Record<string, number>;
  bookingsByProperty: Record<string, number>;
  consentSummary: {
    total: number;
    acceptAll: number;
    essentialOnly: number;
    custom: number;
    analyticsOptIn: number;
    personalizationOptIn: number;
    devices: Record<string, number>;
    preferredProperties: Record<string, number>;
  };
  recentConsents: VisitorConsentRecord[];
  error: string | null;
}
