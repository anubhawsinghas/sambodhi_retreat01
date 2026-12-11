import { getCloudflareContext } from '@opennextjs/cloudflare';
import { BLOG_POST_INDEX } from '@/data/blog/posts';
import { BRAND } from '@/data/brand';
import { LIVE_MENU_ITEMS, type LiveMenuItem } from '@/data/dining/live-menu';
import { BODHGAYA_PROPERTY } from '@/data/properties/bodhgaya';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import {
  DEFAULT_COOKIE_CONFIG,
  resolveCookieConfig,
  type CookieConfig,
} from '@/lib/cookie-config';
import type {
  EventVenue,
  Experience,
  Property,
  PropertySlug,
  Room,
  VerificationStatus,
} from '@/types/content';

export { DEFAULT_COOKIE_CONFIG, resolveCookieConfig, type CookieConfig };

export type BlogPostIndexItem = {
  slug: string;
  title: string;
  excerpt: string;
  legacyAspxPath: string;
  coverSrc: string;
  coverAlt: string;
  tags: string[];
};

export interface PropertyOverride {
  name?: string;
  tagline?: string;
  locationLabel?: string;
  phones?: string[];
  conciergePhone?: string;
  emails?: string[];
  address?: string;
  heroImageSrc?: string;
}

export interface RoomOverride {
  name?: string;
  category?: Room['category'];
  capacityLabel?: string;
  bedType?: string;
  priceDisplayText?: string;
  priceAmount?: number;
  summary?: string;
  description?: string;
  amenities?: string[];
  verificationStatus?: VerificationStatus;
  imageSrc?: string;
}

export interface DiningVenueOverride {
  name?: string;
  description?: string;
  digitalMenuUrl?: string;
  imageSrc?: string;
}

export interface EventVenueOverride {
  title?: string;
  category?: EventVenue['category'];
  capacityLabel?: string;
  description?: string;
  verificationStatus?: VerificationStatus;
  imageSrc?: string;
}

export interface ExperienceOverride {
  title?: string;
  description?: string;
  verificationStatus?: VerificationStatus;
  imageSrc?: string;
}

export type SocialLinksMap = {
  instagram: string;
  facebook: string;
  twitter: string;
  linkedin: string;
};

export interface CmsOverridesState {
  properties: Partial<Record<PropertySlug, PropertyOverride>>;
  rooms: Record<string, RoomOverride>;
  diningVenues: Record<string, DiningVenueOverride>;
  eventVenues: Record<string, EventVenueOverride>;
  experiences: Record<string, ExperienceOverride>;
  menuItems: LiveMenuItem[] | null;
  blogPosts: BlogPostIndexItem[] | null;
  socialLinks: Partial<SocialLinksMap> | null;
  cookieConfig: Partial<CookieConfig> | null;
  updatedAt: string | null;
}

const OVERRIDE_ROW_KEY = 'global_cms_overrides';

function emptyOverrides(): CmsOverridesState {
  return {
    properties: {},
    rooms: {},
    diningVenues: {},
    eventVenues: {},
    experiences: {},
    menuItems: null,
    blogPosts: null,
    socialLinks: null,
    cookieConfig: null,
    updatedAt: null,
  };
}

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<{ success: boolean }>;
  all<T = unknown>(): Promise<{ success: boolean; results: T[] }>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

async function getBoundD1(): Promise<D1DatabaseLike | null> {
  try {
    const context = await getCloudflareContext({ async: true });
    const env = context.env as { DB?: D1DatabaseLike } | undefined;
    return env?.DB ?? null;
  } catch {
    return null;
  }
}

async function ensureOverridesTableD1(db: D1DatabaseLike): Promise<void> {
  await db
    .prepare(
      'CREATE TABLE IF NOT EXISTS cms_overrides (key TEXT PRIMARY KEY, value_json TEXT NOT NULL, updated_at TEXT NOT NULL)'
    )
    .run();
}

async function readLocalFallback(): Promise<CmsOverridesState> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const filePath = path.join(process.cwd(), '.data', 'cms-overrides.json');
    const raw = await fs.readFile(filePath, 'utf8');
    return { ...emptyOverrides(), ...(JSON.parse(raw) as Partial<CmsOverridesState>) };
  } catch {
    return emptyOverrides();
  }
}

async function writeLocalFallback(state: CmsOverridesState): Promise<void> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const dirPath = path.join(process.cwd(), '.data');
    await fs.mkdir(dirPath, { recursive: true });
    await fs.writeFile(
      path.join(dirPath, 'cms-overrides.json'),
      JSON.stringify(state, null, 2),
      'utf8'
    );
  } catch {
    // Ignore if filesystem is read-only
  }
}

export async function loadCmsOverrides(): Promise<{
  state: CmsOverridesState;
  backend: 'd1-binding' | 'd1-rest' | 'local-file';
}> {
  const db = await getBoundD1();
  if (db) {
    try {
      await ensureOverridesTableD1(db);
      const res = await db
        .prepare('SELECT value_json FROM cms_overrides WHERE key = ?')
        .bind(OVERRIDE_ROW_KEY)
        .all<{ value_json: string }>();
      const raw = res.results?.[0]?.value_json;
      if (!raw) return { state: emptyOverrides(), backend: 'd1-binding' };
      return {
        state: { ...emptyOverrides(), ...(JSON.parse(raw) as Partial<CmsOverridesState>) },
        backend: 'd1-binding',
      };
    } catch {
      return { state: emptyOverrides(), backend: 'd1-binding' };
    }
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    try {
      const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiToken}`,
        },
        body: JSON.stringify({
          sql: 'CREATE TABLE IF NOT EXISTS cms_overrides (key TEXT PRIMARY KEY, value_json TEXT NOT NULL, updated_at TEXT NOT NULL)',
          params: [],
        }),
        cache: 'no-store',
      });

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiToken}`,
        },
        body: JSON.stringify({
          sql: 'SELECT value_json FROM cms_overrides WHERE key = ?',
          params: [OVERRIDE_ROW_KEY],
        }),
        cache: 'no-store',
      });

      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        result?: Array<{ results?: Array<{ value_json: string }> }>;
      } | null;

      const raw = data?.result?.[0]?.results?.[0]?.value_json;
      if (!raw) return { state: emptyOverrides(), backend: 'd1-rest' };
      return {
        state: { ...emptyOverrides(), ...(JSON.parse(raw) as Partial<CmsOverridesState>) },
        backend: 'd1-rest',
      };
    } catch {
      return { state: emptyOverrides(), backend: 'd1-rest' };
    }
  }

  return { state: await readLocalFallback(), backend: 'local-file' };
}

export async function saveCmsOverrides(
  nextState: CmsOverridesState
): Promise<{ backend: 'd1-binding' | 'd1-rest' | 'local-file' }> {
  const updatedAt = new Date().toISOString();
  const payload: CmsOverridesState = { ...nextState, updatedAt };
  const serialized = JSON.stringify(payload);

  const db = await getBoundD1();
  if (db) {
    await ensureOverridesTableD1(db);
    await db
      .prepare(
        'INSERT INTO cms_overrides (key, value_json, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at'
      )
      .bind(OVERRIDE_ROW_KEY, serialized, updatedAt)
      .run();
    return { backend: 'd1-binding' };
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
    await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiToken}`,
      },
      body: JSON.stringify({
        sql: 'INSERT INTO cms_overrides (key, value_json, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at',
        params: [OVERRIDE_ROW_KEY, serialized, updatedAt],
      }),
      cache: 'no-store',
    });
    return { backend: 'd1-rest' };
  }

  await writeLocalFallback(payload);
  return { backend: 'local-file' };
}

export function applyOverridesToContent(state: CmsOverridesState): {
  properties: Property[];
  menuItems: LiveMenuItem[];
  blogPosts: BlogPostIndexItem[];
  socialLinks: SocialLinksMap;
} {
  const baseProperties: Property[] = [BODHGAYA_PROPERTY, DHANBAD_PROPERTY];

  const properties = baseProperties.map((prop) => {
    const propOverride = state.properties[prop.slug];
    const mergedProp: Property = {
      ...prop,
      name: propOverride?.name ?? prop.name,
      tagline: propOverride?.tagline ?? prop.tagline,
      locationLabel: propOverride?.locationLabel ?? prop.locationLabel,
      heroImages: propOverride?.heroImageSrc
        ? [
            {
              ...(prop.heroImages[0] ?? {
                alt: propOverride.name ?? prop.name,
                verificationStatus: 'verified',
              }),
              src: propOverride.heroImageSrc,
            },
            ...prop.heroImages.slice(1),
          ]
        : prop.heroImages,
      contact: {
        ...prop.contact,
        phones: propOverride?.phones ?? prop.contact.phones,
        conciergePhone: propOverride?.conciergePhone ?? prop.contact.conciergePhone,
        emails: propOverride?.emails ?? prop.contact.emails,
        address: propOverride?.address ?? prop.contact.address,
      },
      rooms: prop.rooms.map((room) => {
        const roomOverride = state.rooms[`${prop.slug}:${room.id}`];
        if (!roomOverride) return room;
        return {
          ...room,
          name: roomOverride.name ?? room.name,
          category: roomOverride.category ?? room.category,
          capacityLabel: roomOverride.capacityLabel ?? room.capacityLabel,
          bedType: roomOverride.bedType ?? room.bedType,
          summary: roomOverride.summary ?? room.summary,
          description: roomOverride.description ?? room.description,
          amenities: roomOverride.amenities ?? room.amenities,
          verificationStatus:
            roomOverride.verificationStatus ?? room.verificationStatus,
          images: roomOverride.imageSrc
            ? [
                {
                  ...(room.images[0] ?? {
                    alt: roomOverride.name ?? room.name,
                    verificationStatus: 'verified',
                  }),
                  src: roomOverride.imageSrc,
                },
                ...room.images.slice(1),
              ]
            : room.images,
          price: {
            ...room.price,
            displayText: roomOverride.priceDisplayText ?? room.price.displayText,
            amount:
              typeof roomOverride.priceAmount === 'number'
                ? roomOverride.priceAmount
                : room.price.amount,
          },
        };
      }),
      dining: prop.dining.map((venue) => {
        const venueOverride = state.diningVenues[`${prop.slug}:${venue.id}`];
        if (!venueOverride) return venue;
        return {
          ...venue,
          name: venueOverride.name ?? venue.name,
          description: venueOverride.description ?? venue.description,
          digitalMenuUrl: venueOverride.digitalMenuUrl ?? venue.digitalMenuUrl,
          images: venueOverride.imageSrc
            ? [
                {
                  ...(venue.images[0] ?? {
                    alt: venueOverride.name ?? venue.name,
                    verificationStatus: 'verified',
                  }),
                  src: venueOverride.imageSrc,
                },
                ...venue.images.slice(1),
              ]
            : venue.images,
        };
      }),
      eventVenues: prop.eventVenues.map((venue): EventVenue => {
        const venueOverride = state.eventVenues?.[`${prop.slug}:${venue.id}`];
        if (!venueOverride) return venue;
        return {
          ...venue,
          title: venueOverride.title ?? venue.title,
          category: venueOverride.category ?? venue.category,
          capacityLabel: venueOverride.capacityLabel ?? venue.capacityLabel,
          description: venueOverride.description ?? venue.description,
          verificationStatus:
            venueOverride.verificationStatus ?? venue.verificationStatus,
          image: venueOverride.imageSrc
            ? {
                ...(venue.image ?? {
                  alt: venueOverride.title ?? venue.title,
                  verificationStatus: 'verified' as const,
                }),
                src: venueOverride.imageSrc,
              }
            : venue.image,
        };
      }),
      experiences: prop.experiences.map((exp): Experience => {
        const expOverride = state.experiences?.[`${prop.slug}:${exp.id}`];
        if (!expOverride) return exp;
        return {
          ...exp,
          title: expOverride.title ?? exp.title,
          description: expOverride.description ?? exp.description,
          verificationStatus:
            expOverride.verificationStatus ?? exp.verificationStatus,
          image: expOverride.imageSrc
            ? {
                ...(exp.image ?? {
                  alt: expOverride.title ?? exp.title,
                  verificationStatus: 'verified' as const,
                }),
                src: expOverride.imageSrc,
              }
            : exp.image,
        };
      }),
    };
    return mergedProp;
  });

  const menuItems = state.menuItems ?? LIVE_MENU_ITEMS;
  const blogPosts =
    state.blogPosts ??
    BLOG_POST_INDEX.map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      legacyAspxPath: p.legacyAspxPath,
      coverSrc: p.coverSrc,
      coverAlt: p.coverAlt,
      tags: [...p.tags],
    }));

  const socialLinks: SocialLinksMap = {
    instagram: state.socialLinks?.instagram ?? BRAND.social.instagram,
    facebook: state.socialLinks?.facebook ?? BRAND.social.facebook,
    twitter: state.socialLinks?.twitter ?? BRAND.social.twitter,
    linkedin: state.socialLinks?.linkedin ?? BRAND.social.linkedin,
  };

  return { properties, menuItems, blogPosts, socialLinks };
}
