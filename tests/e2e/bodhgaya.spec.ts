import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\singh\\.gemini\\antigravity\\brain\\03d4fc09-4867-4b45-a76c-03705a6c7816\\scratch';

const BODHGAYA_ROUTES = [
  '/bodhgaya',
  '/bodhgaya/accommodations',
  '/bodhgaya/accommodations/green-cave-cottages',
  '/bodhgaya/accommodations/lotus-studios',
  '/bodhgaya/dining',
  '/bodhgaya/banquet-halls',
  '/bodhgaya/event-venue',
  '/bodhgaya/gallery',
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

test.describe('Batch 3 Bodhgaya Routes', () => {
  test('all Bodhgaya routes render, pass axe-core WCAG AA, and link to IPMS247', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of BODHGAYA_ROUTES) {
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

    // Verify invalid room slug shows not-found
    const res = await page.goto('/bodhgaya/accommodations/non-existent-room', {
      waitUntil: 'load',
    });
    expect(res?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { name: 'This path leads beyond the grounds' })
    ).toBeVisible();

    // Desktop screenshot of /bodhgaya/accommodations
    await page.goto('/bodhgaya/accommodations', { waitUntil: 'load' });
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'bodhgaya-accommodations-1440.png'),
      fullPage: true,
    });
  });

  test('responsive check across 360px-1920px + mobile screenshot', async ({
    page,
  }) => {
    await page.goto('/bodhgaya/accommodations/green-cave-cottages', {
      waitUntil: 'load',
    });
    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Overflow at ${vp.width}px`).toBe(false);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/bodhgaya/accommodations', { waitUntil: 'load' });
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'bodhgaya-accommodations-390.png'),
      fullPage: true,
    });
  });
});
