import { expect, test } from '@playwright/test';

/** Mandatory end-to-end scenarios (docs/TEST-PLAN.md §E2E 1–12), run against the production build. */
test.describe('customer journeys', () => {
  test('first visit → Turkish → breakfast → search → details → EN → AR (RTL) → home → return visit', async ({
    page,
    context,
  }) => {
    // 1. First-time customer opens the website and sees the language choice
    await page.goto('/');
    await expect(page.getByText('Türkçe', { exact: true })).toBeVisible();
    await expect(page.getByRole('radio', { name: /Türkçe/ })).toBeChecked();

    // 2. Opens the menu in Turkish
    await page.getByRole('link', { name: /Menüye git/ }).click();
    await expect(page).toHaveURL(/\/tr$/);

    // 3. Taps a section card; the one-page menu opens at that section; Home goes back
    await page.getByRole('link', { name: 'Omlet, Yumurta & Menemen' }).click();
    await expect(page).toHaveURL(/\/tr\/menu#m-eggs$/);
    await expect(page.getByRole('heading', { level: 3, name: /Omlet, Yumurta/ })).toBeInViewport();
    await page.getByRole('link', { name: 'Ana sayfa' }).click();
    await expect(page).toHaveURL(/\/tr$/);

    // 4. Searches for a product
    await page.goto('/tr');
    await page.getByRole('searchbox').fill('menemen');
    // Name matches first; breakfast plates that include menemen follow.
    await expect(page.getByTestId('search-count')).toContainText('5');

    // 5. Opens product details
    await page.getByRole('link', { name: 'Sucuklu Menemen' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Sucuklu Menemen' })).toBeVisible();
    await expect(page.getByTestId('price')).toContainText('320');

    // 6. Changes to English from the language menu — stays on the same product
    await page.getByRole('button', { name: /Dili değiştir/ }).click();
    await page.getByRole('link', { name: /English/ }).click();
    await expect(page).toHaveURL(/\/en\/item\/sucuklu-menemen$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Menemen with Sucuk' })).toBeVisible();

    // 7–8. Changes to Arabic; RTL layout applies
    await page.getByRole('button', { name: /Change language/ }).click();
    await page.getByRole('link', { name: /العربية/ }).click();
    await expect(page).toHaveURL(/\/ar\/item\/sucuklu-menemen$/);
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.getByTestId('tr-name')).toContainText('Sucuklu Menemen');

    // 9. Returns to the homepage via the wordmark
    await page
      .getByRole('link', { name: /TheOne/ })
      .first()
      .click();
    await expect(page).toHaveURL(/\/ar$/);

    // 10. Returning customer finds their language already chosen
    const fresh = await context.newPage();
    await fresh.goto('/');
    await expect(fresh.getByRole('radio', { name: /العربية/ })).toBeChecked();
    await fresh.getByRole('link', { name: /اذهب إلى المنيو/ }).click();
    await expect(fresh).toHaveURL(/\/ar$/);
    await expect(fresh.locator('html')).toHaveAttribute('dir', 'rtl');
  });

  test('11. explores a promotion (clearly labelled as an example)', async ({ page }) => {
    await page.goto('/en');
    const promo = page.getByTestId('promo');
    await expect(promo).toContainText('Example');
    await expect(promo).toContainText('not currently on offer');
    await promo.getByRole('link', { name: 'Waffle' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Waffle' })).toBeVisible();
    await expect(page.getByText(/Offer · Example/)).toBeVisible();
  });

  test('12. empty search result offers a way forward', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('searchbox').fill('sushi');
    await expect(page.getByTestId('search-empty')).toContainText('No results for “sushi”');
    await page.getByRole('button', { name: 'Clear search' }).click();
    await expect(page.getByRole('searchbox')).toHaveValue('');
  });

  test('back from a product restores the list position', async ({ page }) => {
    await page.goto('/en/menu#m-pizza');
    const target = page.getByRole('link', { name: 'Margherita' });
    await target.scrollIntoViewIfNeeded();
    await target.click();
    await page.getByRole('link', { name: 'Back' }).click();
    await expect(page).toHaveURL(/\/en\/menu/);
    // Not reset to the top: the dish the customer opened is back on screen.
    await expect(page.getByRole('link', { name: 'Margherita' })).toBeInViewport();
  });

  test('unknown routes show a friendly 404 with a way back', async ({ page }) => {
    await page.goto('/en/item/not-a-dish');
    await expect(page.getByText('404')).toBeVisible();
    await page.getByRole('link', { name: 'Back to the menu' }).click();
    await expect(page).toHaveURL(/\/en$/);
  });

  test('keyboard: skip link and visible focus reach the menu', async ({ page }) => {
    await page.goto('/en');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
  });
});
