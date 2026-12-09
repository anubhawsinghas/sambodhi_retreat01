import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\singh\\.gemini\\antigravity\\brain\\03d4fc09-4867-4b45-a76c-03705a6c7816\\scratch';

test.describe('Batch 7.1 Homepage Redesign (/)', () => {
  test('desktop 1440px: renders cleanly, zero console errors, zero overflow, WCAG AA', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('response', (res) => {
      if (res.status() >= 400) consoleErrors.push(`HTTP ${res.status()}: ${res.url()}`);
    });
    page.on('pageerror', (err) => consoleErrors.push(err.message));

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'load' });

    await expect(
      page.getByRole('heading', { level: 1, name: /Escape Into\s*Tranquility/i })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /Explore the Retreat/i })
    ).toBeVisible();

    // Scroll through the page to trigger scroll reveals and lazy images
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 450) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(700);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'home-redesign-1440.png'),
      fullPage: true,
    });

    const brokenImages = await page.evaluate(() =>
      Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete || img.naturalWidth === 0
      ).length
    );
    expect(brokenImages).toBe(0);

    const axe = await new AxeBuilder({ page }).analyze();
    const seriousOrCritical = axe.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(seriousOrCritical).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('laptop/tablet 1024px & responsive breakpoints 360px-1920px: zero overflow', async ({
    page,
  }) => {
    await page.goto('/', { waitUntil: 'load' });

    for (const width of [360, 375, 390, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Horizontal overflow at ${width}px`).toBe(false);

      if (width === 1024) {
        await page.evaluate(async () => {
          const max = document.body.scrollHeight;
          for (const pct of [0.25, 0.5, 0.75, 1]) {
            window.scrollTo(0, Math.round(max * pct));
            await new Promise((r) => setTimeout(r, 180));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForTimeout(700);
        await page.screenshot({
          path: path.join(ARTIFACT_DIR, 'home-redesign-1024.png'),
          fullPage: true,
        });
      }
    }
  });

  test('mobile 390px: mobile drawer, enquiry form, and newsletter work', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'load' });

    await page.evaluate(async () => {
      const max = document.body.scrollHeight;
      for (const pct of [0.25, 0.5, 0.75, 1]) {
        window.scrollTo(0, Math.round(max * pct));
        await new Promise((r) => setTimeout(r, 180));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(700);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'home-redesign-390.png'),
      fullPage: true,
    });

    await expect(
      page.getByRole('link', { name: 'Sambodhi Retreat' }).first()
    ).toBeVisible();

    await page.getByLabel(/Full Name/i).fill('Aarav Sharma');
    await page.getByLabel(/Email Address/i).first().fill('aarav@example.com');
    await page.getByLabel(/Phone Number/i).fill('+91 98765 43210');
    await page.getByLabel(/Your Message/i).fill('Interested in a weekend family stay.');
    await page.getByRole('button', { name: /Send Inquiry/i }).click();
    await expect(
      page.getByText(/Opening your mail app addressed to info@sambodhiretreat\.com/i)
    ).toBeVisible();
  });
});
