import { expect, test } from '@playwright/test';

/**
 * Product-finding tasks from docs/UX-REVIEW.md. Each test is one realistic
 * guest goal, done the way a guest would do it, and counts the taps/keys so
 * the review can report the real cost of finding something.
 */
test.describe('product-finding tasks', () => {
  test('T1 Turkish guest: price of menemen by search (1 tap + typing)', async ({ page }) => {
    await page.goto('/tr');
    await page.getByRole('searchbox').fill('menemen');
    const first = page.getByRole('article').first();
    await expect(first).toContainText('Menemen');
    await expect(first).toContainText('₺');
    // Results say where the item is on the menu.
    await expect(first).toContainText('Kahvaltı');
  });

  test('T2 Arabic guest: find the cheeseburger by browsing (2 taps)', async ({ page }) => {
    test.skip(
      (page.viewportSize()?.width ?? 0) >= 1024,
      'Phone flow; wide screens: desktop-menu.spec.ts',
    );
    await page.goto('/ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await page.getByRole('link', { name: 'برغر', exact: true }).click(); // 1 Burgers card on home
    await expect(page.getByRole('heading', { level: 2, name: 'برغر' })).toBeInViewport();
    await page.getByRole('link', { name: 'تشيز برغر' }).click(); // 2 item
    await expect(page.getByRole('heading', { level: 1, name: 'تشيز برغر' })).toBeVisible();
    await expect(page.getByText('Cheese Burger', { exact: true })).toBeVisible(); // waiter card
  });

  test('T3 English guest who heard a Turkish name, typed without accents', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('searchbox').fill('izgara kofte');
    await expect(page.getByRole('link', { name: 'Grilled Meatballs' })).toBeVisible();
  });

  test('T4 Arabic guest searching in Arabic', async ({ page }) => {
    await page.goto('/ar');
    await page.getByRole('searchbox').fill('كفتة');
    await expect(page.getByRole('link', { name: 'كفتة مشوية' })).toBeVisible();
  });

  test('T5 returning guest lands in their language and the menu groups are on screen', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /English/ }).click();
    await page.goto('/');
    await expect(page).toHaveURL(/\/en$/);
    await expect(page.getByRole('link', { name: /Breakfast/ }).first()).toBeInViewport();
  });

  test('T6 keyboard only: from home to a dessert price without a mouse', async ({ page }) => {
    test.skip(
      (page.viewportSize()?.width ?? 0) >= 1024,
      'Phone flow; wide screens: desktop-menu.spec.ts',
    );
    await page.goto('/en');
    const desserts = page.getByRole('link', { name: /Desserts/ }).first();
    await desserts.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 1, name: 'Desserts' })).toBeVisible();
    await expect(page.getByRole('article').first()).toContainText('₺');
  });

  test('screen reader focus moves to the new page heading after navigation', async ({ page }) => {
    test.skip(
      (page.viewportSize()?.width ?? 0) >= 1024,
      'Phone flow; wide screens: desktop-menu.spec.ts',
    );
    await page.goto('/en');
    await page
      .getByRole('link', { name: /Desserts/ })
      .first()
      .click();
    await expect(page.getByRole('heading', { level: 1, name: 'Desserts' })).toBeFocused();
  });
});
