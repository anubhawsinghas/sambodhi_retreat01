import { expect, test } from '@playwright/test';
import { LEGACY_REDIRECTS } from '../../src/lib/redirects';
import { BODHGAYA_ROOMS } from '../../src/data/properties/bodhgaya-rooms';
import { BLOG_POSTS } from '../../src/data/blog/posts';

const ALL_APP_ROUTES = [
  '/',
  '/about',
  '/contact',
  '/blog',
  ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
  '/privacy-policy',
  '/terms',
  '/bodhgaya',
  '/bodhgaya/accommodations',
  ...BODHGAYA_ROOMS.map((r) => `/bodhgaya/accommodations/${r.slug}`),
  '/bodhgaya/booking',
  '/bodhgaya/dining',
  '/bodhgaya/dining/menu',
  '/bodhgaya/banquet-halls',
  '/bodhgaya/event-venue',
  '/bodhgaya/gallery',
  '/dhanbad',
  '/dhanbad/accommodations',
  '/dhanbad/booking',
  '/dhanbad/dining',
  '/dhanbad/dining/menu',
  '/dhanbad/experiences',
  '/dhanbad/gallery',
];

test.describe('Phase 5 Site-Wide Route, Redirect & SEO Audit', () => {
  test('all 31 legacy redirects return 301/308 to valid 200 destinations with no loops', async ({
    request,
  }) => {
    expect(LEGACY_REDIRECTS).toHaveLength(31);

    for (const rule of LEGACY_REDIRECTS) {
      const res = await request.get(rule.source, { maxRedirects: 0 });
      expect([301, 308], `Redirect status for ${rule.source}`).toContain(res.status());
      expect(res.headers()['location'], `Location for ${rule.source}`).toBe(
        rule.destination
      );

      const destRes = await request.get(rule.destination, { maxRedirects: 0 });
      expect(destRes.status(), `Destination 200 for ${rule.destination}`).toBe(200);
    }
  });

  test('all 39 app routes return 200 with unique titles, descriptions, canonicals, and OG tags', async ({
    page,
  }) => {
    const titles = new Set<string>();
    const canonicals = new Set<string>();

    for (const route of ALL_APP_ROUTES) {
      const res = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(res?.status(), `HTTP 200 for ${route}`).toBe(200);

      const title = await page.title();
      expect(title.length, `Non-empty title on ${route}`).toBeGreaterThan(5);
      expect(titles.has(title), `Duplicate title "${title}" on ${route}`).toBe(false);
      titles.add(title);

      const desc = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(desc?.length, `Meta description on ${route}`).toBeGreaterThan(10);

      const canonical = await page
        .locator('link[rel="canonical"]')
        .getAttribute('href');
      expect(canonical, `Canonical on ${route}`).toBeTruthy();
      expect(canonicals.has(canonical!), `Duplicate canonical ${canonical}`).toBe(false);
      canonicals.add(canonical!);

      const ogTitle = await page
        .locator('meta[property="og:title"]')
        .getAttribute('content');
      expect(ogTitle, `og:title on ${route}`).toBeTruthy();
    }
  });

  test('invalid dynamic routes return 404 and sitemap/robots resolve cleanly', async ({
    request,
  }) => {
    for (const badRoute of [
      '/bodhgaya/accommodations/non-existent-room',
      '/blog/non-existent-article',
      '/dhanbad/accommodations/non-existent-room',
    ]) {
      const res = await request.get(badRoute);
      expect(res.status(), `404 for ${badRoute}`).toBe(404);
    }

    const sitemapRes = await request.get('/sitemap.xml');
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain('/bodhgaya/accommodations');
    expect(sitemapText).toContain('/blog/top-7-organic-foods-in-sambodhi-retreat');

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain('Sitemap:');
  });
});
