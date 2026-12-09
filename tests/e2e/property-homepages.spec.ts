import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\singh\\.gemini\\antigravity\\brain\\03d4fc09-4867-4b45-a76c-03705a6c7816\\scratch';

test.describe('Legacy Property Homepage Conversions (/bodhgaya & /dhanbad)', () => {
  test('Bodhgaya (/bodhgaya): interactive sections, WCAG AA, zero IPMS247, 1440px & 390px screenshots', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/bodhgaya', { waitUntil: 'load' });

    await expect(
      page.getByRole('heading', { level: 1, name: /Sambodhi\s*Retreat/i })
    ).toBeVisible();

    const html = await page.content();
    expect(html).not.toContain('ipms247.com');
    expect(html).not.toContain('glide.page');

    // Booking links resolve to /bodhgaya/booking
    const bookLinks = await page
      .locator('a[href="/book?property=bodhgaya"]')
      .count();
    expect(bookLinks).toBeGreaterThanOrEqual(2);

    // Amenities ScrollTrigger storytelling section renders 5 amenities with Discover links
    const amenitiesSection = page.locator('#amenities');
    await expect(amenitiesSection).toBeVisible();
    await expect(amenitiesSection.locator('article')).toHaveCount(5);
    await expect(
      amenitiesSection.getByRole('link', { name: /^Discover /i })
    ).toHaveCount(5);

    // Accommodation horizontal scroll showcase renders all 7 room cards
    const accommodationSection = page.locator('#accommodation');
    await expect(accommodationSection).toBeVisible();
    await expect(accommodationSection.locator('article')).toHaveCount(7);
    await expect(
      accommodationSection.getByRole('link', { name: /Full details/i })
    ).toHaveCount(7);

    // Gallery lightbox open & close
    await page
      .getByRole('button', { name: /Open gallery image 1:/i })
      .click();
    await expect(
      page.getByRole('dialog', { name: 'Gallery lightbox' })
    ).toBeVisible();
    await page.getByRole('button', { name: 'Close lightbox' }).click();

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'bodhgaya-legacy-1440.png'),
      fullPage: true,
    });

    const axe = await new AxeBuilder({ page }).analyze();
    const seriousOrCritical = axe.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(seriousOrCritical).toEqual([]);

    // 390px mobile
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'bodhgaya-legacy-390.png'),
      fullPage: true,
    });
  });

  test('Dhanbad (/dhanbad): property isolation, placeholders, WCAG AA, 1440px & 390px screenshots', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/dhanbad', { waitUntil: 'load' });

    await expect(
      page.getByRole('heading', { level: 1, name: /Sambodhi\s*Dhanbad/i })
    ).toBeVisible();

    const html = await page.content();
    expect(html).not.toContain('ipms247.com');
    expect(html).not.toContain('glide.page');
    expect(html).not.toContain('/images/bodhgaya/');
    expect(html).not.toContain('/images/legacy/gallary/');
    expect(html).not.toContain('Green Cave Cottages');

    const bookLinks = await page
      .locator('a[href="/book?property=dhanbad"]')
      .count();
    expect(bookLinks).toBeGreaterThanOrEqual(2);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'dhanbad-legacy-1440.png'),
      fullPage: true,
    });

    const axe = await new AxeBuilder({ page }).analyze();
    const seriousOrCritical = axe.violations.filter(
      (v) => v.impact === 'critical' || v.impact === 'serious'
    );
    expect(seriousOrCritical).toEqual([]);

    // 390px mobile
    await page.setViewportSize({ width: 390, height: 844 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);

    await page.screenshot({
      path: path.join(ARTIFACT_DIR, 'dhanbad-legacy-390.png'),
      fullPage: true,
    });
  });
});
