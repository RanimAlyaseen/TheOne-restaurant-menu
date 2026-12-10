import { expect, test } from '@playwright/test';

/** The home page is the whole menu; wide screens add a side menu (ADR-019). */
test.describe('desktop one-page menu', () => {
  test.beforeEach(({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) < 1024, 'Wide screens only');
  });

  test('Arabic guest: side menu → burgers → cheeseburger (2 clicks)', async ({ page }) => {
    await page.goto('/ar/menu');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    const nav = page.getByRole('navigation', { name: 'تصفّح القائمة' });
    await nav.getByRole('link', { name: 'البرغر', exact: true }).click(); // 1
    await expect(
      page.getByRole('heading', { level: 2, name: 'البرغر', exact: true }),
    ).toBeInViewport();
    await expect(nav.getByRole('link', { name: 'البرغر', exact: true })).toHaveAttribute(
      'aria-current',
      'location',
    );
    const dish = page.getByRole('button', { name: 'تشيز برغر' });
    await dish.click(); // 2
    const popup = page.getByRole('dialog', { name: 'تشيز برغر' });
    await expect(popup).toBeVisible();
    await expect(popup.getByText('Cheese Burger', { exact: true })).toBeVisible();
  });

  test('keyboard only: side menu to a dessert price', async ({ page }) => {
    await page.goto('/en/menu');
    const desserts = page.getByRole('link', { name: 'Desserts', exact: true });
    await desserts.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('heading', { level: 2, name: 'Desserts' })).toBeInViewport();
    const firstDessert = page
      .getByRole('region', { name: 'Desserts' })
      .getByRole('article')
      .first();
    await expect(firstDessert).toContainText('₺');
  });

  test('every group and dish is on the one-page menu', async ({ page }) => {
    await page.goto('/tr/menu');
    for (const name of [
      'Kahvaltı',
      'Başlangıç & Atıştırmalık',
      'Salatalar',
      'Burgerler',
      'Wrap & Sandviç',
      'Tavuk Yemekleri',
      'Et & Izgara',
      'Makarna & Noodle',
      'Pizza & Pide',
      'Tatlılar',
      'Sıcak İçecekler',
      'Soğuk İçecekler',
      'Nargile',
    ])
      await expect(page.getByRole('heading', { level: 2, name, exact: true })).toBeAttached();
    await expect(page.locator('section[id^="m-"] article')).toHaveCount(189);
  });
});
