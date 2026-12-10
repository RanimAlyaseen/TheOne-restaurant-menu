import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { STORAGE_KEY } from '../i18n/locale';
import { renderApp } from '../test/renderApp';

describe('customer journeys (integration)', () => {
  it('welcome: choose a language, open the menu, and the choice is remembered', async () => {
    const user = userEvent.setup();
    const { router } = renderApp('/');
    expect(screen.getByRole('radio', { name: /Türkçe/ })).toBeChecked();
    expect(screen.getByRole('radio', { name: /English/ })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /العربية/ })).toBeInTheDocument();

    await user.click(screen.getByRole('radio', { name: /English/ }));
    await user.click(screen.getByRole('link', { name: /Go to menu/ }));
    expect(router.state.location.pathname).toBe('/en');
    expect(await screen.findByRole('link', { name: 'Breakfast' })).toBeInTheDocument();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('en');
  });

  it('returning visitor sees the welcome with their language already chosen', async () => {
    window.localStorage.setItem(STORAGE_KEY, 'ar');
    renderApp('/');
    expect(await screen.findByRole('radio', { name: /العربية/ })).toBeChecked();
    expect(screen.getByRole('link', { name: /اذهب إلى المنيو/ })).toHaveAttribute('href', '/ar');
  });

  it('Arabic sets RTL direction and Arabic UI text', async () => {
    renderApp('/ar');
    await screen.findByRole('link', { name: 'الفطور' });
    expect(document.documentElement.dir).toBe('rtl');
    expect(document.documentElement.lang).toBe('ar');
  });

  it("the landing shows one card per group, in Ranim's order, and a card opens the menu there", async () => {
    const user = userEvent.setup();
    const { router } = renderApp('/en');
    const cards = await screen.findAllByRole('link', {
      name: /^(Breakfast|Starters|Salads|Burgers|Cold Drinks|Hookah)/,
    });
    expect(cards.map((c) => c.querySelector('.tile-name')?.textContent)).toEqual([
      'Breakfast',
      'Starters & Snacks',
      'Salads',
      'Burgers',
      'Cold Drinks',
      'Hookah',
    ]);
    await user.click(screen.getByRole('link', { name: 'Burgers' }));
    expect(router.state.location.pathname).toBe('/en/menu');
    expect(router.state.location.hash).toBe('#g-burgers');
    const tabs = screen.getByRole('navigation', { name: 'Sections' });
    expect(within(tabs).getAllByRole('link')).toHaveLength(15);
    expect(within(tabs).getByRole('link', { name: 'Cold Drinks' })).toHaveAttribute(
      'href',
      '#g-cold-drinks',
    );
    const soft = document.getElementById('m-soft-drinks')!;
    expect(within(soft).getByRole('button', { name: /Coca-Cola/ })).toBeInTheDocument();
    const section = document.getElementById('m-eggs')!;
    expect(within(section).getByRole('button', { name: 'Classic Menemen' })).toBeInTheDocument();
    expect(within(section).getAllByTestId('price').length).toBeGreaterThan(0);
  });

  it('old category links open the menu at that group', async () => {
    const { router } = renderApp('/tr/menu/breakfast');
    await screen.findByRole('navigation', { name: 'Bölümler' });
    expect(router.state.location.pathname).toBe('/tr/menu');
    expect(router.state.location.hash).toBe('#g-breakfast');
  });

  it('links to the groups used before the reorganisation still work', async () => {
    const { router } = renderApp('/en/menu/quick');
    await screen.findByRole('navigation', { name: 'Sections' });
    expect(router.state.location.hash).toBe('#g-starters');
  });

  it('search filters localized products, shows an empty state, and can be cleared', async () => {
    const user = userEvent.setup();
    renderApp('/en');
    const box = await screen.findByRole('searchbox');
    await user.type(box, 'menemen');
    expect(await screen.findByRole('button', { name: 'Classic Menemen' })).toBeInTheDocument();

    await user.clear(box);
    await user.type(box, 'zzzz');
    expect(await screen.findByTestId('search-empty')).toHaveTextContent('zzzz');

    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(box).toHaveValue('');
    expect(screen.getByRole('link', { name: 'Breakfast' })).toBeInTheDocument();
  });

  it('the header switches between the light and dark look and remembers it', async () => {
    const user = userEvent.setup();
    renderApp('/en');
    const toDark = await screen.findByRole('button', { name: 'Switch to dark theme' });
    expect(document.documentElement.dataset.theme).toBeUndefined();
    await user.click(toDark);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem('bm.theme')).toBe('dark');
    await user.click(screen.getByRole('button', { name: 'Switch to light theme' }));
    expect(document.documentElement.dataset.theme).toBeUndefined();
    expect(window.localStorage.getItem('bm.theme')).toBe('light');
  });

  it('switching language keeps the customer on the same page', async () => {
    const user = userEvent.setup();
    const { router } = renderApp('/tr/item/waffle');
    await screen.findByRole('heading', { level: 1, name: 'Waffle' });
    await user.click(screen.getByRole('button', { name: /Dili değiştir/ }));
    await user.click(screen.getByRole('link', { name: /English/ }));
    expect(router.state.location.pathname).toBe('/en/item/waffle');
  });

  it('example promotion is labelled as an example and links to its products', async () => {
    renderApp('/en');
    const promo = await screen.findByTestId('promo');
    expect(within(promo).getByText('Example')).toBeInTheDocument();
    expect(within(promo).getByRole('link', { name: 'Waffle' })).toHaveAttribute(
      'href',
      '/en/item/waffle',
    );
  });

  it('product detail shows the Turkish name for ordering and allergen guidance', async () => {
    renderApp('/ar/item/karisik-izgara');
    const name = await screen.findByTestId('tr-name');
    expect(name).toHaveTextContent('Karışık Izgara');
    expect(screen.getByText(/مسببات الحساسية/)).toBeInTheDocument();
  });

  it('nargile says once, in the section note, to ask staff for prices', async () => {
    renderApp('/en/menu/nargile');
    await screen.findByRole('navigation', { name: 'Sections' });
    const nargile = document.getElementById('m-nargile')!;
    expect(within(nargile).getByText(/ask (the )?staff/i)).toBeInTheDocument();
    expect(screen.queryAllByText('Ask staff for the price')).toHaveLength(0);
  });

  it('info shows no unconfirmed details and no review button without a verified link', async () => {
    renderApp('/en/info');
    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Review on Google' })).toBeNull();
    expect(screen.queryByRole('link', { name: 'Review on Google' })).toBeNull();
    expect(screen.queryByText('Address')).toBeNull();
  });

  it.each(['/xx', '/en/menu/unknown', '/en/item/unknown', '/en/nope/deeper', '/totally/unknown'])(
    'unknown route %s shows a friendly 404',
    async (path) => {
      renderApp(path);
      expect(await screen.findByText('404')).toBeInTheDocument();
    },
  );
});
