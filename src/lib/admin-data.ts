import { BRAND } from '@/data/brand';
import {
  LIVE_MENU_GROUPS,
  type LiveMenuCategoryGroup,
  type LiveMenuItem,
} from '@/data/dining/live-menu';
import { getAdminAuthConfigStatus } from '@/lib/admin-auth';
import { listPublicAdminUsers, type PublicAdminUser } from '@/lib/admin-users';
import {
  applyOverridesToContent,
  loadCmsOverrides,
  resolveCookieConfig,
  type BlogPostIndexItem,
  type CookieConfig,
  type SocialLinksMap,
} from '@/lib/cms-overrides';
import type {
  AdminBookingRecord,
  AdminEnquiryRecord,
  AdminNewsletterRecord,
  BookingStorageMode,
  CloudflareDbInfo,
} from '@/lib/booking-types';
import {
  getBookingStorageMode,
  listBookingsFromCloudflare,
} from '@/lib/cloudflare-bookings';
import { getCloudflareDbInfo } from '@/lib/cloudflare-db';
import { listEnquiriesFromCloudflare } from '@/lib/cloudflare-enquiries';
import { listNewsletterSubscribersFromCloudflare } from '@/lib/cloudflare-newsletter';
import { SITE_URL, WHATSAPP_NUMBER } from '@/lib/constants';
import type { Property, VerificationStatus } from '@/types/content';

export interface VerificationAuditItem {
  id: string;
  scope: string;
  property: 'bodhgaya' | 'dhanbad' | 'brand';
  label: string;
  status: VerificationStatus;
  notes?: string;
}

export interface SystemConfigStatus {
  siteUrl: string;
  whatsappConfigured: boolean;
  storageMode: BookingStorageMode;
  workerUrlConfigured: boolean;
  bookingSecretConfigured: boolean;
  adminTokenConfigured: boolean;
  d1RestConfigured: boolean;
  customAdminCredentialsConfigured: boolean;
  adminSessionSecretConfigured: boolean;
}

export interface AdminDashboardData {
  properties: Property[];
  menuGroups: LiveMenuCategoryGroup[];
  menuItems: LiveMenuItem[];
  blogPosts: BlogPostIndexItem[];
  cmsBackend: 'd1-binding' | 'd1-rest' | 'local-file';
  cmsUpdatedAt: string | null;
  socialLinks: SocialLinksMap;
  cookieConfig: CookieConfig;
  legalRoutes: typeof BRAND.legalRoutes;
  initialBookings: AdminBookingRecord[];
  initialEnquiries: AdminEnquiryRecord[];
  initialNewsletter: AdminNewsletterRecord[];
  initialUsers: PublicAdminUser[];
  bookingsError: string | null;
  dbInfo: CloudflareDbInfo;
  system: SystemConfigStatus;
  verificationSummary: {
    verified: number;
    placeholder: number;
    externalPending: number;
    attentionItems: VerificationAuditItem[];
  };
}

function collectVerificationAudit(properties: Property[]): AdminDashboardData['verificationSummary'] {
  let verified = 0;
  let placeholder = 0;
  let externalPending = 0;
  const attentionItems: VerificationAuditItem[] = [];

  const track = (
    id: string,
    scope: string,
    property: 'bodhgaya' | 'dhanbad' | 'brand',
    label: string,
    status: VerificationStatus,
    notes?: string
  ) => {
    if (status === 'verified') {
      verified += 1;
    } else if (status === 'placeholder') {
      placeholder += 1;
      attentionItems.push({ id, scope, property, label, status, notes });
    } else {
      externalPending += 1;
      attentionItems.push({ id, scope, property, label, status, notes });
    }
  };

  for (const prop of properties) {
    track(
      `prop-${prop.slug}`,
      'Property',
      prop.slug,
      prop.name,
      prop.verificationStatus,
      prop.verificationNotes
    );
    track(
      `contact-${prop.slug}`,
      'Contact',
      prop.slug,
      `${prop.name} Contact`,
      prop.contact.verificationStatus,
      prop.contact.verificationNotes
    );
    track(
      `address-${prop.slug}`,
      'Address',
      prop.slug,
      `${prop.name} Address`,
      prop.contact.addressStatus,
      prop.contact.address
    );
    for (const room of prop.rooms) {
      track(
        `room-${prop.slug}-${room.id}`,
        'Room',
        prop.slug,
        room.name,
        room.verificationStatus,
        room.verificationNotes
      );
      track(
        `price-${prop.slug}-${room.id}`,
        'Room Tariff',
        prop.slug,
        `${room.name} (${room.price.displayText})`,
        room.price.status,
        room.price.displayText
      );
    }
    for (const venue of prop.eventVenues) {
      track(
        `venue-${prop.slug}-${venue.id}`,
        'Event Venue',
        prop.slug,
        venue.title,
        venue.verificationStatus,
        venue.verificationNotes
      );
    }
    for (const dining of prop.dining) {
      track(
        `dining-${prop.slug}-${dining.id}`,
        'Dining',
        prop.slug,
        dining.name,
        dining.verificationStatus,
        dining.verificationNotes
      );
    }
    for (const exp of prop.experiences) {
      track(
        `exp-${prop.slug}-${exp.id}`,
        'Experience',
        prop.slug,
        exp.title,
        exp.verificationStatus,
        exp.verificationNotes
      );
    }
  }

  return { verified, placeholder, externalPending, attentionItems };
}

export async function getAdminDashboardData(): Promise<AdminDashboardData> {
  const storageMode = await getBookingStorageMode();

  let initialBookings: AdminBookingRecord[] = [];
  let bookingsError: string | null = null;

  const [
    bookingsResult,
    dbInfo,
    cmsResult,
    initialUsers,
    initialEnquiries,
    initialNewsletter,
  ] = await Promise.all([
    listBookingsFromCloudflare({ limit: 100 }).catch((err) => {
      bookingsError =
        err instanceof Error ? err.message : 'Unable to load bookings from storage.';
      return { mode: storageMode, bookings: [] as AdminBookingRecord[] };
    }),
    getCloudflareDbInfo(),
    loadCmsOverrides(),
    listPublicAdminUsers(),
    listEnquiriesFromCloudflare(100),
    listNewsletterSubscribersFromCloudflare(200),
  ]);
  initialBookings = bookingsResult.bookings;
  const { properties, menuItems, blogPosts, socialLinks } =
    applyOverridesToContent(cmsResult.state);

  const authStatus = getAdminAuthConfigStatus();
  const system: SystemConfigStatus = {
    siteUrl: SITE_URL,
    whatsappConfigured: Boolean(WHATSAPP_NUMBER),
    storageMode,
    workerUrlConfigured: Boolean(process.env.CLOUDFLARE_BOOKING_WORKER_URL?.trim()),
    bookingSecretConfigured: Boolean(process.env.CLOUDFLARE_BOOKING_SECRET?.trim()),
    adminTokenConfigured: Boolean(process.env.CLOUDFLARE_ADMIN_API_TOKEN?.trim()),
    d1RestConfigured: Boolean(
      process.env.CLOUDFLARE_ACCOUNT_ID?.trim() &&
        process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() &&
        process.env.CLOUDFLARE_API_TOKEN?.trim()
    ),
    customAdminCredentialsConfigured: authStatus.customCredentialsConfigured,
    adminSessionSecretConfigured: authStatus.sessionSecretConfigured,
  };

  return {
    properties,
    menuGroups: LIVE_MENU_GROUPS,
    menuItems,
    blogPosts,
    cmsBackend: cmsResult.backend,
    cmsUpdatedAt: cmsResult.state.updatedAt,
    socialLinks,
    cookieConfig: resolveCookieConfig(cmsResult.state.cookieConfig),
    legalRoutes: BRAND.legalRoutes,
    initialBookings,
    initialEnquiries,
    initialNewsletter,
    initialUsers,
    bookingsError,
    dbInfo,
    system,
    verificationSummary: collectVerificationAudit(properties),
  };
}
