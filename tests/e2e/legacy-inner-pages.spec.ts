import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\singh\\.gemini\\antigravity\\brain\\03d4fc09-4867-4b45-a76c-03705a6c7816\\scratch';

const CONVERTED_ROUTES = [
  { route: '/bodhgaya/accommodations', shot: 'legacy-accommodations' },
  { route: '/bodhgaya/banquet-halls', shot: 'legacy-banquet-halls' },
  { route: '/bodhgaya/dining', shot: 'legacy-dining' },
  { route: '/bodhgaya/event-venue', shot: 'legacy-event-venue' },
  { route: '/bodhgaya/gallery', shot: 'legacy-gallery' },
  { route: '/blog', shot: 'legacy-blog' },
  { route: '/contact', shot: 'legacy-contact' },
];

test.describe('Legacy Inner HTML Page Conversions', () => {
  test('all 7 converted legacy pages render cleanly at 1440px & 390px, pass WCAG AA, and exclude IPMS247/Glide', async ({
    page,
  }) => {
    test.setTimeout(90000);
    for (const item of CONVERTED_ROUTES) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(item.route, { waitUntil: 'load' });

      const html = await page.content();
      expect(html, `${item.route} must not include ipms247`).not.toContain('ipms247.com');
      expect(html, `${item.route} must not include glide`).not.toContain('glide.page');

      const overflowDesktop = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowDesktop, `Desktop overflow on ${item.route}`).toBe(false);

      const axe = await new AxeBuilder({ page }).analyze();
      const seriousOrCritical = axe.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      );
      expect(seriousOrCritical, `Axe violations on ${item.route}`).toEqual([]);

      if (
        item.route === '/bodhgaya/accommodations' ||
        item.route === '/contact' ||
        item.route === '/bodhgaya/gallery'
      ) {
        await page.screenshot({
          path: path.join(ARTIFACT_DIR, `${item.shot}-1440.png`),
          fullPage: true,
        });
      }

      await page.setViewportSize({ width: 390, height: 844 });
      const overflowMobile = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflowMobile, `Mobile overflow on ${item.route}`).toBe(false);

      if (item.route === '/bodhgaya/accommodations') {
        await page.screenshot({
          path: path.join(ARTIFACT_DIR, `${item.shot}-390.png`),
          fullPage: true,
        });
      }
    }
  });
});
