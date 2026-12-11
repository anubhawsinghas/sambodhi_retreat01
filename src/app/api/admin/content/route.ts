import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { BLOG_POST_INDEX } from '@/data/blog/posts';
import { LIVE_MENU_ITEMS, type LiveMenuItem } from '@/data/dining/live-menu';
import { getAdminSession } from '@/lib/admin-auth';
import {
  applyOverridesToContent,
  loadCmsOverrides,
  resolveCookieConfig,
  saveCmsOverrides,
  type BlogPostIndexItem,
} from '@/lib/cms-overrides';

const propertyUpdateSchema = z.object({
  action: z.literal('update_property'),
  slug: z.enum(['bodhgaya', 'dhanbad']),
  data: z.object({
    name: z.string().trim().min(1),
    tagline: z.string().trim().min(1),
    locationLabel: z.string().trim().min(1),
    phones: z.array(z.string().trim().min(1)),
    conciergePhone: z.string().trim().optional(),
    emails: z.array(z.string().trim().min(1)),
    address: z.string().trim().optional(),
    heroImageSrc: z.string().trim().optional(),
  }),
});

const roomUpdateSchema = z.object({
  action: z.literal('update_room'),
  property: z.enum(['bodhgaya', 'dhanbad']),
  roomId: z.string().trim().min(1),
  data: z.object({
    name: z.string().trim().min(1),
    category: z.enum(['cottage', 'room', 'suite']),
    capacityLabel: z.string().trim().min(1),
    bedType: z.string().trim().optional(),
    priceDisplayText: z.string().trim().min(1),
    priceAmount: z.number().nonnegative().optional(),
    summary: z.string().trim().min(1),
    description: z.string().trim().min(1),
    amenities: z.array(z.string().trim().min(1)),
    verificationStatus: z.enum(['verified', 'placeholder', 'external-pending']),
    imageSrc: z.string().trim().optional(),
  }),
});

const diningVenueUpdateSchema = z.object({
  action: z.literal('update_dining_venue'),
  property: z.enum(['bodhgaya', 'dhanbad']),
  venueId: z.string().trim().min(1),
  data: z.object({
    name: z.string().trim().min(1),
    description: z.string().trim().min(1),
    digitalMenuUrl: z.string().trim().optional(),
    imageSrc: z.string().trim().optional(),
  }),
});

const eventVenueUpdateSchema = z.object({
  action: z.literal('update_event_venue'),
  property: z.enum(['bodhgaya', 'dhanbad']),
  venueId: z.string().trim().min(1),
  data: z.object({
    title: z.string().trim().min(1),
    category: z.enum([
      'wedding',
      'banquet',
      'conference',
      'reception',
      'dining',
      'celebration',
      'tour',
    ]),
    capacityLabel: z.string().trim().optional(),
    description: z.string().trim().min(1),
    verificationStatus: z.enum(['verified', 'placeholder', 'external-pending']),
    imageSrc: z.string().trim().optional(),
  }),
});

const experienceUpdateSchema = z.object({
  action: z.literal('update_experience'),
  property: z.enum(['bodhgaya', 'dhanbad']),
  experienceId: z.string().trim().min(1),
  data: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    verificationStatus: z.enum(['verified', 'placeholder', 'external-pending']),
    imageSrc: z.string().trim().optional(),
  }),
});

const menuItemSchema = z.object({
  name: z.string().trim().min(1),
  category: z.string().trim().min(1),
  group: z.enum([
    'special-asian',
    'cafe-breakfast',
    'tandoor-global',
    'indian-mains',
    'beverages-desserts',
  ]),
  price: z.string().trim().min(1),
  image: z.string().trim().default('/images/menu-images/gulab-jamun.webp'),
  diet: z.enum(['veg', 'non-veg', 'both']),
  bestseller: z.boolean().optional(),
});

const menuSaveSchema = z.object({
  action: z.literal('save_menu_item'),
  index: z.number().int().min(-1), // -1 = create new
  data: menuItemSchema,
});

const menuDeleteSchema = z.object({
  action: z.literal('delete_menu_item'),
  index: z.number().int().min(0),
});

const blogPostSchema = z.object({
  slug: z.string().trim().min(1),
  title: z.string().trim().min(1),
  excerpt: z.string().trim().min(1),
  legacyAspxPath: z.string().trim().default(''),
  coverSrc: z.string().trim().default('/images/bodhgaya/dining/food.webp'),
  coverAlt: z.string().trim().default('Sambodhi Retreat article'),
  tags: z.array(z.string().trim().min(1)),
});

const blogSaveSchema = z.object({
  action: z.literal('save_blog_post'),
  index: z.number().int().min(-1), // -1 = create new
  data: blogPostSchema,
});

const blogDeleteSchema = z.object({
  action: z.literal('delete_blog_post'),
  index: z.number().int().min(0),
});

const socialLinksUpdateSchema = z.object({
  action: z.literal('update_social_links'),
  data: z.object({
    instagram: z.string().trim().min(1),
    facebook: z.string().trim().min(1),
    twitter: z.string().trim().min(1),
    linkedin: z.string().trim().min(1),
  }),
});

const cookieConfigUpdateSchema = z.object({
  action: z.literal('update_cookie_config'),
  data: z.object({
    bannerEnabled: z.boolean(),
    bannerTitle: z.string().trim().min(1).max(120),
    bannerMessage: z.string().trim().min(1).max(400),
    cookieMaxAgeDays: z.number().int().min(1).max(365),
    defaultAnalytics: z.boolean(),
    defaultPersonalization: z.boolean(),
    collectDeviceInfo: z.boolean(),
    privacyPolicyUrl: z.string().trim().min(1).max(200),
  }),
});

const contentMutationSchema = z.discriminatedUnion('action', [
  propertyUpdateSchema,
  roomUpdateSchema,
  diningVenueUpdateSchema,
  eventVenueUpdateSchema,
  experienceUpdateSchema,
  menuSaveSchema,
  menuDeleteSchema,
  blogSaveSchema,
  blogDeleteSchema,
  socialLinksUpdateSchema,
  cookieConfigUpdateSchema,
]);

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { state, backend } = await loadCmsOverrides();
  const merged = applyOverridesToContent(state);
  return NextResponse.json({
    ok: true,
    backend,
    updatedAt: state.updatedAt,
    cookieConfig: resolveCookieConfig(state.cookieConfig),
    ...merged,
  });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = contentMutationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || 'Invalid content update payload.',
      },
      { status: 400 }
    );
  }

  const { state } = await loadCmsOverrides();
  const input = parsed.data;

  if (input.action === 'update_property') {
    state.properties[input.slug] = {
      name: input.data.name,
      tagline: input.data.tagline,
      locationLabel: input.data.locationLabel,
      phones: input.data.phones,
      conciergePhone: input.data.conciergePhone || undefined,
      emails: input.data.emails,
      address: input.data.address || undefined,
      heroImageSrc: input.data.heroImageSrc || undefined,
    };
  } else if (input.action === 'update_room') {
    state.rooms[`${input.property}:${input.roomId}`] = {
      name: input.data.name,
      category: input.data.category,
      capacityLabel: input.data.capacityLabel,
      bedType: input.data.bedType || undefined,
      priceDisplayText: input.data.priceDisplayText,
      priceAmount: input.data.priceAmount,
      summary: input.data.summary,
      description: input.data.description,
      amenities: input.data.amenities,
      verificationStatus: input.data.verificationStatus,
      imageSrc: input.data.imageSrc || undefined,
    };
  } else if (input.action === 'update_dining_venue') {
    state.diningVenues[`${input.property}:${input.venueId}`] = {
      name: input.data.name,
      description: input.data.description,
      digitalMenuUrl: input.data.digitalMenuUrl || undefined,
      imageSrc: input.data.imageSrc || undefined,
    };
  } else if (input.action === 'update_event_venue') {
    state.eventVenues = state.eventVenues ?? {};
    state.eventVenues[`${input.property}:${input.venueId}`] = {
      title: input.data.title,
      category: input.data.category,
      capacityLabel: input.data.capacityLabel || undefined,
      description: input.data.description,
      verificationStatus: input.data.verificationStatus,
      imageSrc: input.data.imageSrc || undefined,
    };
  } else if (input.action === 'update_experience') {
    state.experiences = state.experiences ?? {};
    state.experiences[`${input.property}:${input.experienceId}`] = {
      title: input.data.title,
      description: input.data.description,
      verificationStatus: input.data.verificationStatus,
      imageSrc: input.data.imageSrc || undefined,
    };
  } else if (input.action === 'save_menu_item') {
    const current: LiveMenuItem[] = state.menuItems
      ? [...state.menuItems]
      : [...LIVE_MENU_ITEMS];
    const nextItem: LiveMenuItem = {
      name: input.data.name,
      category: input.data.category,
      group: input.data.group,
      price: input.data.price,
      image: input.data.image || '/images/menu-images/gulab-jamun.webp',
      diet: input.data.diet,
      bestseller: Boolean(input.data.bestseller),
    };
    if (input.index === -1) {
      current.unshift(nextItem);
    } else if (input.index >= 0 && input.index < current.length) {
      current[input.index] = nextItem;
    }
    state.menuItems = current;
  } else if (input.action === 'delete_menu_item') {
    const current: LiveMenuItem[] = state.menuItems
      ? [...state.menuItems]
      : [...LIVE_MENU_ITEMS];
    if (input.index >= 0 && input.index < current.length) {
      current.splice(input.index, 1);
    }
    state.menuItems = current;
  } else if (input.action === 'save_blog_post') {
    const current: BlogPostIndexItem[] = state.blogPosts
      ? [...state.blogPosts]
      : BLOG_POST_INDEX.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          legacyAspxPath: p.legacyAspxPath,
          coverSrc: p.coverSrc,
          coverAlt: p.coverAlt,
          tags: [...p.tags],
        }));
    const nextPost: BlogPostIndexItem = {
      slug: input.data.slug,
      title: input.data.title,
      excerpt: input.data.excerpt,
      legacyAspxPath: input.data.legacyAspxPath,
      coverSrc: input.data.coverSrc || '/images/bodhgaya/dining/food.webp',
      coverAlt: input.data.coverAlt || input.data.title,
      tags: input.data.tags,
    };
    if (input.index === -1) {
      current.unshift(nextPost);
    } else if (input.index >= 0 && input.index < current.length) {
      current[input.index] = nextPost;
    }
    state.blogPosts = current;
  } else if (input.action === 'delete_blog_post') {
    const current: BlogPostIndexItem[] = state.blogPosts
      ? [...state.blogPosts]
      : BLOG_POST_INDEX.map((p) => ({
          slug: p.slug,
          title: p.title,
          excerpt: p.excerpt,
          legacyAspxPath: p.legacyAspxPath,
          coverSrc: p.coverSrc,
          coverAlt: p.coverAlt,
          tags: [...p.tags],
        }));
    if (input.index >= 0 && input.index < current.length) {
      current.splice(input.index, 1);
    }
    state.blogPosts = current;
  } else if (input.action === 'update_social_links') {
    state.socialLinks = {
      instagram: input.data.instagram,
      facebook: input.data.facebook,
      twitter: input.data.twitter,
      linkedin: input.data.linkedin,
    };
  } else if (input.action === 'update_cookie_config') {
    const prevVersion = state.cookieConfig?.version ?? 1;
    state.cookieConfig = {
      ...input.data,
      version: prevVersion + 1,
    };
  }

  const saved = await saveCmsOverrides(state);
  const merged = applyOverridesToContent(state);

  try {
    revalidatePath('/', 'layout');
  } catch {
    // Ignore outside Next.js request context
  }

  return NextResponse.json({
    ok: true,
    backend: saved.backend,
    updatedAt: new Date().toISOString(),
    cookieConfig: resolveCookieConfig(state.cookieConfig),
    ...merged,
  });
}
