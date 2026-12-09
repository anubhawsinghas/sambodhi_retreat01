import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\singh\\.gemini\\antigravity\\brain\\03d4fc09-4867-4b45-a76c-03705a6c7816\\scratch';

const SHARED_ROUTES = [
  '/about',
  '/contact',
  '/blog',
  '/blog/top-7-organic-foods-in-sambodhi-retreat',
  '/privacy-policy',
  '/terms',
];

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

test.describe('Batch 5 Shared, Blog, Legal & Redirects', () => {
  test('all shared routes render, pass axe-core WCAG AA, and legacy redirects resolve', async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of SHARED_ROUTES) {
      await page.goto(route, { waitUntil: 'load' });
      await expect(page.locator('h1')).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Overflow on ${route}`).toBe(false);

      const axe = await new AxeBuilder({ page }).analyze();
      const seriousOrCritical = axe.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      );
      expect(seriousOrCritical, `Axe violations on ${route}`).toEqual([]);
    }

    // Verify sample legacy 301/308 redirects resolve cleanly to valid 200 destinations
    const redirectChecks = [
      ['/accommodations.html', '/bodhgaya/accommodations'],
      [
        '/sambodhi-retreat-bodhgaya-green-cave-cottages.aspx',
        '/bodhgaya/accommodations/green-cave-cottages',
      ],
      [
        '/Top-7-Organic-Foods-in-Sambodhi-Retreat.aspx',
        '/blog/top-7-organic-foods-in-sambodhi-retreat',
      ],
      ['/privacypolicy.aspx', '/privacy-policy'],
      ['/termsandconditions.aspx', '/terms'],
    ] as const;

    for (const [legacyPath, expectedDest] of redirectChecks) {
      const res = await request.get(legacyPath, { maxRedirects: 0 });
      expect([301, 308]).toContain(res.status());
      expect(res.headers()['location']).toBe(expectedDest);
    }

    // Desktop screenshot of /contact
    await page.goto('/contact', { waitUntil: 'load' });
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'contact-desktop-1440.png'),
      fullPage: true,
    });
  });

  test('responsive check across 360px-1920px + mobile screenshot of /blog', async ({
    page,
  }) => {
    await page.goto('/contact', { waitUntil: 'load' });
    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Overflow at ${vp.width}px`).toBe(false);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/blog', { waitUntil: 'load' });
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'blog-mobile-390.png'),
      fullPage: true,
    });
  });
});
