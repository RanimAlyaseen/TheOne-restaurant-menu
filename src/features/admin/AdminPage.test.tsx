import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { renderApp } from '../../test/renderApp';
import { menuSnapshot } from '../../data/menu';
import { applyEdits } from '../../lib/edits';
import { parseEdits } from '../../lib/edits';

const storedEdits = () =>
  parseEdits(JSON.parse(window.localStorage.getItem('bm-admin-edits-v1') ?? 'null'));

async function signIn() {
  const user = userEvent.setup();
  const utils = renderApp('/en/admin');
  await user.type(await screen.findByLabelText('Password'), 'demo');
  await user.click(screen.getByRole('button', { name: 'Sign in' }));
  await screen.findByRole('heading', { name: 'Menu admin' });
  return { user, ...utils };
}

describe('admin panel (demo mode)', () => {
  it('needs the password and says changes stay on this device', async () => {
    const user = userEvent.setup();
    renderApp('/en/admin');
    expect(await screen.findByText(/Demo mode/)).toBeInTheDocument();
    await user.type(screen.getByLabelText('Password'), 'wrong');
    await user.click(screen.getByRole('button', { name: 'Sign in' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Wrong email or password.');
  });

  it('changes a price, marks an item unavailable and switches a discount on', async () => {
    const { user } = await signIn();
    const items = screen.getAllByTestId('admin-item');
    const item = within(items[0]!);
    const product = menuSnapshot.products.find(
      (p) => p.name.en === item.getByRole('heading').textContent,
    )!;

    const price = item.getByLabelText('Price (₺)');
    await user.clear(price);
    await user.type(price, '777');
    await user.click(item.getAllByRole('button', { name: 'Save' })[0]!);
    expect(await item.findByText('Saved')).toBeInTheDocument();
    expect(storedEdits().items[product.id]?.price).toBe(777);

    await user.click(item.getByRole('checkbox', { name: 'Available now' }));
    expect(storedEdits().items[product.id]?.unavailable).toBe(true);

    await user.type(item.getByLabelText('Discount price (₺)'), '700');
    await user.click(item.getAllByRole('button', { name: 'Save' })[1]!);
    expect(await item.findByText('Saved, not shown to guests.')).toBeInTheDocument();
    let guest = applyEdits(menuSnapshot, storedEdits()).products.find((p) => p.id === product.id)!;
    expect(guest.offerPrice).toBeUndefined();

    await user.click(item.getByRole('checkbox', { name: 'Show discount on the menu' }));
    guest = applyEdits(menuSnapshot, storedEdits()).products.find((p) => p.id === product.id)!;
    expect(guest).toMatchObject({ offerPrice: 700, availability: 'unavailable' });
    expect(guest.price?.amount).toBe(777);
  });

  it('rejects a discount that is not lower than the price', async () => {
    const { user } = await signIn();
    const item = within(screen.getAllByTestId('admin-item')[0]!);
    await user.type(item.getByLabelText('Discount price (₺)'), '999999');
    await user.click(item.getAllByRole('button', { name: 'Save' })[1]!);
    expect(await item.findByText(/must be lower/)).toBeInTheDocument();
  });

  it('adds an item to the chosen section and shows it on the guest menu', async () => {
    const { user, router } = await signIn();
    await user.click(screen.getByRole('button', { name: '+ Add item' }));
    const form = within(screen.getByTestId('add-item-form'));
    await user.click(form.getByRole('button', { name: 'Save' }));
    expect(form.getByText('The Turkish name is required.')).toBeInTheDocument();

    await user.type(form.getByLabelText('Name (Turkish)'), 'Ev Yapımı Limonata');
    await user.type(form.getByLabelText('Price (₺)'), '120');
    await user.type(form.getByLabelText('Description (Turkish, optional)'), 'Taze limon');
    await user.click(form.getByRole('button', { name: 'Save' }));

    expect(await screen.findByRole('heading', { name: 'Ev Yapımı Limonata' })).toBeInTheDocument();
    const added = storedEdits().added;
    expect(added).toHaveLength(1);
    expect(added[0]).toMatchObject({ price: 120, description: { tr: 'Taze limon' } });

    await router.navigate('/en/menu');
    expect(await screen.findByRole('button', { name: 'Ev Yapımı Limonata' })).toBeInTheDocument();
  });

  it('deletes after a confirmation and can restore', async () => {
    const { user } = await signIn();
    const first = screen.getAllByTestId('admin-item')[0]!;
    const name = within(first).getByRole('heading').textContent!;
    await user.click(within(first).getByRole('button', { name: 'Delete' }));
    await user.click(within(first).getByRole('button', { name: 'Yes, delete' }));
    const deleted = await screen.findByRole('region', { name: 'Deleted items' });
    expect(within(deleted).getByText(name)).toBeInTheDocument();
    await user.click(within(deleted).getByRole('button', { name: 'Restore' }));
    expect(screen.queryByRole('region', { name: 'Deleted items' })).not.toBeInTheDocument();
    expect(storedEdits().items).toEqual({});
  });
});

describe('guest menu with admin changes', () => {
  it('shows the old price crossed out and "Not available now"', async () => {
    const product = menuSnapshot.products.find((p) => p.price && p.categoryId)!;
    window.localStorage.setItem(
      'bm-admin-edits-v1',
      JSON.stringify({
        items: {
          [product.id]: { unavailable: true, discount: { price: 1, active: true } },
        },
        added: [],
        updatedAt: '2026-12-10T00:00:00Z',
      }),
    );
    renderApp(`/en/item/${product.id}`);
    expect(await screen.findByTestId('old-price')).toHaveTextContent(String(product.price!.amount));
    expect(screen.getByTestId('offer')).toHaveTextContent('₺1');
    expect(screen.getByTestId('unavailable')).toHaveTextContent('Not available now');
  });
});
