import { expect, test } from '@playwright/test';

const WIDTHS = [
  [320, 640],
  [375, 812],
  [390, 844],
  [844, 390], // phone landscape
  [768, 1024],
  [1024, 768],
  [1440, 900],
] as const;
const PAGES = [
  '/tr',
  '/en/menu/breakfast',
  '/ar/menu/mains',
  '/ar/item/koy-kahvaltisi',
  '/en/info',
];

test.describe('responsive layout', () => {
  // The viewport loop sets its own sizes, so it only needs to run in one project.
  test.beforeEach(() => {
    test.skip(test.info().project.name !== 'desktop-1440', 'viewport loop runs once');
  });

  for (const [width, height] of WIDTHS) {
    test(`no horizontal overflow at ${width}×${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      for (const path of PAGES) {
        await page.goto(path);
        await page.waitForLoadState('networkidle');
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, `${path} overflows by ${overflow}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test('touch targets in the header are at least 40×40 px at 320 px', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/en/menu');
    for (const target of [
      page.getByRole('link', { name: 'Home' }),
      page.getByRole('button', { name: /Change language/ }),
    ]) {
      const box = await target.boundingBox();
      expect(box!.width).toBeGreaterThanOrEqual(40);
      expect(box!.height).toBeGreaterThanOrEqual(40);
    }
  });

  test('page remains usable at 200% text zoom', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/en/menu');
    await page.addStyleTag({ content: 'html{font-size:200% !important}' });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    await expect(page.getByRole('heading', { level: 2, name: 'Breakfast' })).toBeVisible();
  });
});
