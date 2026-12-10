import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = [
  '/',
  '/tr',
  '/en/menu/breakfast',
  '/ar/menu/drinks',
  '/ar/item/karisik-izgara',
  '/en/info',
  '/en?q=zzz',
  '/en?q=burger',
  '/ar?q=كفتة',
  '/en/nope',
];

test.describe('automated accessibility (axe, WCAG 2.2 A/AA rules)', () => {
  for (const path of PAGES) {
    test(`no detectable violations on ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s) — ${v.help}`),
      ).toEqual([]);
    });
  }

  for (const path of ['/tr', '/en/menu', '/ar/item/karisik-izgara']) {
    test(`dark theme: no detectable violations on ${path}`, async ({ page }) => {
      await page.addInitScript(() => window.localStorage.setItem('bm.theme', 'dark'));
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s) — ${v.help}`),
      ).toEqual([]);
    });
  }

  test('no detectable violations in the admin panel (demo sign-in, add form open)', async ({
    page,
  }) => {
    await page.goto('/en/admin');
    await page.getByLabel('Password').fill('demo');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await page.getByRole('button', { name: '+ Add item' }).click();
    await expect(page.getByTestId('add-item-form')).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.length} node(s) — ${v.help}`)).toEqual(
      [],
    );
  });

  test('reduced motion is respected', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/en/menu/breakfast');
    const duration = await page.evaluate(
      () => getComputedStyle(document.querySelector('a')!).transitionDuration,
    );
    expect(parseFloat(duration)).toBeLessThan(0.01);
  });
});
