import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/constants';
import { BLOG_POST_INDEX } from '@/data/blog/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/book',
  '/bodhgaya',
    '/bodhgaya/accommodations',
    '/book?property=bodhgaya',
    '/bodhgaya/dining',
    '/bodhgaya/dining/menu',
    '/bodhgaya/banquet-halls',
    '/bodhgaya/event-venue',
    '/bodhgaya/gallery',
    '/dhanbad',
    '/dhanbad/accommodations',
    '/book?property=dhanbad',
    '/dhanbad/dining',
    '/dhanbad/dining/menu',
    '/dhanbad/experiences',
    '/dhanbad/gallery',
    '/about',
    '/contact',
    '/blog',
    '/privacy-policy',
    '/terms',
  ];

  const blogRoutes = BLOG_POST_INDEX.map((post) => `/blog/${post.slug}`);

  return [...staticRoutes, ...blogRoutes].map((route) => ({
    url: `${SITE_URL}${route || '/'}`,
    changeFrequency: 'weekly',
    priority: route === '' ? 1 : 0.7,
  }));
}
