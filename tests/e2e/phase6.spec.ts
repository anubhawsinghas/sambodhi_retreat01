import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\singh\\.gemini\\antigravity\\brain\\03d4fc09-4867-4b45-a76c-03705a6c7816\\scratch';

const PHASE6_ROUTES = [
  '/bodhgaya/booking',
  '/dhanbad/booking',
  '/bodhgaya/dining/menu',
  '/dhanbad/dining/menu',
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

test.describe('Phase 6 Booking Prototypes & Dining Menu Pages', () => {
  test('all Phase 6 routes render, pass axe-core WCAG AA, and exclude IPMS247/Glide', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });

    for (const route of PHASE6_ROUTES) {
      await page.goto(route, { waitUntil: 'load' });
      await expect(page.locator('h1')).toBeVisible();

      const thirdPartyLinks = await page
        .locator('a[href*="ipms247.com"], a[href*="glide.page"]')
        .count();
      expect(thirdPartyLinks, `Unexpected IPMS247/Glide link on ${route}`).toBe(0);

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

    // Verify booking buttons are disabled on both booking pages
    for (const bookingRoute of ['/bodhgaya/booking', '/dhanbad/booking']) {
      await page.goto(bookingRoute, { waitUntil: 'load' });
      await expect(
        page.getByRole('button', { name: /Booking Submission Disabled/i })
      ).toBeDisabled();
    }

    await page.goto('/bodhgaya/booking', { waitUntil: 'load' });
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'bodhgaya-booking-1440.png'),
      fullPage: true,
    });
  });

  test('responsive check across 360px-1920px + mobile screenshot', async ({
    page,
  }) => {
    await page.goto('/bodhgaya/booking', { waitUntil: 'load' });
    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Overflow at ${vp.width}px`).toBe(false);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/bodhgaya/dining/menu', { waitUntil: 'load' });
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'bodhgaya-menu-390.png'),
      fullPage: true,
    });
  });
});
