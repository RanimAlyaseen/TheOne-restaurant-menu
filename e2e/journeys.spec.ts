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

    // 3. Taps a group card; the one-page menu opens there; Home goes back
    await page.getByRole('link', { name: 'Tatlılar', exact: true }).click();
    await expect(page).toHaveURL(/\/tr\/menu#g-desserts$/);
    await expect(page.getByRole('heading', { level: 2, name: 'Tatlılar' })).toBeInViewport();
    await page.getByRole('link', { name: 'Ana sayfa' }).click();
    await expect(page).toHaveURL(/\/tr$/);

    // 4. Searches for a product
    await page.goto('/tr');
    await page.getByRole('searchbox').fill('menemen');
    // Name matches first; breakfast plates that include menemen follow.
    await expect(page.getByTestId('search-count')).toContainText('5');

    // 5. Opens the dish as a popup (no new page)
    const dish = page.getByRole('button', { name: 'Sucuklu Menemen' });
    await dish.click();
    await expect(page.getByRole('dialog', { name: 'Sucuklu Menemen' })).toBeVisible();
    await expect(page).not.toHaveURL(/\/item\//);

    // A shared dish link still opens its own page
    await page.goto('/tr/item/sucuklu-menemen');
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
      .getByRole('link', { name: /Lokanta Sofra/ })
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
    await promo.getByRole('link', { name: 'Waffle' }).click(); // promo links still open the dish page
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

  test('a dish pops up over the menu and closes back to the same spot', async ({ page }) => {
    await page.goto('/en/menu#m-pizza');
    const target = page.getByRole('button', { name: 'Margherita' });
    await target.scrollIntoViewIfNeeded();
    await target.click();
    const popup = page.getByRole('dialog', { name: 'Margherita' });
    await expect(popup).toBeVisible();
    await expect(page).toHaveURL(/\/en\/menu/);
    await expect(page).not.toHaveURL(/\/item\//);
    await popup.getByRole('button', { name: 'Close' }).click();
    await expect(popup).toBeHidden();
    await expect(target).toBeInViewport();
    // Esc and a tap outside the card close it too.
    await target.click();
    await expect(popup).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(popup).toBeHidden();
    await target.click();
    await page.mouse.click(5, 5);
    await expect(popup).toBeHidden();
  });

  test('tapping a dish photo opens the dish too', async ({ page }) => {
    await page.goto('/tr/menu#g-breakfast');
    const row = page.locator('article', {
      has: page.getByRole('button', { name: 'Benim Kahvaltım' }),
    });
    const photo = row.locator('img');
    await photo.scrollIntoViewIfNeeded();
    // Tap where the photo is, like a finger (the photo itself lets taps through).
    const box = (await photo.boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(page.getByRole('dialog', { name: 'Benim Kahvaltım' })).toBeVisible();
  });

  test('the ☰ button lists every category and jumps to one', async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 0) >= 1024, 'Wide screens have the side menu');
    await page.goto('/tr/menu');
    await page.getByRole('button', { name: 'Kategoriler' }).click();
    const drawer = page.getByRole('dialog', { name: 'Kategoriler' });
    await expect(drawer).toBeVisible();
    await expect(drawer.getByRole('link')).toHaveCount(15);
    await drawer.getByRole('link', { name: 'Tatlılar' }).click();
    await expect(drawer).toBeHidden();
    await expect(page).toHaveURL(/#g-desserts$/);
    await expect(page.locator('#g-desserts')).toBeInViewport();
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
