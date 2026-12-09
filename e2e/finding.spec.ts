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
    await page.goto('/ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    // 1: the Quick Bites tab (phones) or side-menu entry (wide screens)
    await page
      .getByRole('link', { name: 'وجبات سريعة', exact: true })
      .filter({ visible: true })
      .click();
    await expect(page.getByRole('heading', { level: 2, name: 'وجبات سريعة' })).toBeInViewport();
    await page.getByRole('link', { name: 'تشيز برغر' }).click(); // 2 item
    await expect(page.getByRole('heading', { level: 1, name: 'تشيز برغر' })).toBeVisible();
    await expect(page.getByTestId('tr-name')).toContainText('Cheese Burger');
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
    await page.goto('/en');
    const desserts = page
      .getByRole('link', { name: 'Desserts', exact: true })
      .filter({ visible: true })
      .first();
    await desserts.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 2, name: 'Desserts' })).toBeInViewport();
    await expect(
      page.getByRole('region', { name: 'Desserts' }).getByRole('article').first(),
    ).toContainText('₺');
  });

  test('screen reader focus moves to the new page heading after navigation', async ({ page }) => {
    await page.goto('/en/item/tiramisu');
    await page.getByRole('link', { name: /Desserts \// }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Desserts' })).toBeFocused();
  });
});
