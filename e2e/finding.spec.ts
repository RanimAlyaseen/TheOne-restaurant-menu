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
    await page.getByRole('link', { name: 'البرغر', exact: true }).click(); // 1 Burgers card
    await expect(page).toHaveURL(/\/ar\/menu#g-burgers$/);
    await expect(
      page.getByRole('heading', { level: 2, name: 'البرغر', exact: true }),
    ).toBeInViewport();
    const dish = page.getByRole('button', { name: 'تشيز برغر' });
    await dish.click(); // 2 item pops up
    const popup = page.getByRole('dialog', { name: 'تشيز برغر' });
    await expect(popup).toBeVisible();
    await expect(popup.getByText('Cheese Burger', { exact: true })).toBeVisible();
  });

  test('T3 English guest who heard a Turkish name, typed without accents', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('searchbox').fill('izgara kofte');
    await expect(page.getByRole('button', { name: 'Grilled Meatballs' })).toBeVisible();
  });

  test('T4 Arabic guest searching in Arabic', async ({ page }) => {
    await page.goto('/ar');
    await page.getByRole('searchbox').fill('كفتة');
    await expect(page.getByRole('button', { name: 'كفتة مشوية' })).toBeVisible();
  });

  test('T5 returning guest finds their language already chosen', async ({ page }) => {
    await page.goto('/');
    await page.getByText('English', { exact: true }).click();
    await page.getByRole('link', { name: /Go to menu/ }).click();
    await expect(page).toHaveURL(/\/en$/);
    await page.goto('/');
    await expect(page.getByRole('radio', { name: /English/ })).toBeChecked();
    await page.getByRole('link', { name: /Go to menu/ }).click();
    await expect(page.getByRole('link', { name: 'Breakfast', exact: true })).toBeInViewport();
  });

  test('T6 keyboard only: from home to a dessert price without a mouse', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('link', { name: 'Desserts', exact: true }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/en\/menu#g-desserts$/);
    await expect(page.getByRole('heading', { level: 2, name: 'Desserts' })).toBeInViewport();
    await expect(
      page.getByRole('region', { name: 'Cakes & Sweets' }).getByRole('article').first(),
    ).toContainText('₺');
  });

  test('screen reader focus lands on the chosen section heading', async ({ page }) => {
    await page.goto('/en/item/tiramisu');
    await page.getByRole('link', { name: /Desserts \// }).click();
    await expect(page.getByRole('heading', { level: 3, name: 'Cakes & Sweets' })).toBeFocused();
  });
});
