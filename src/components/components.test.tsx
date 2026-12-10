import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import type { Locale, Product } from '../domain/types';
import { I18nProvider } from '../i18n/I18nProvider';
import { ProductRow } from '../features/product/ProductRow';
import { PriceTag } from './PriceTag';
import { SearchBox } from './SearchBox';
import { MenuPhoto } from './MenuPhoto';

const wrap = (ui: React.ReactNode, locale: Locale = 'en') =>
  render(
    <MemoryRouter>
      <I18nProvider locale={locale}>{ui}</I18nProvider>
    </MemoryRouter>,
  );

const product: Product = {
  id: 'test-item',
  categoryId: 'eggs',
  name: {
    tr: 'Çok Uzun Bir Ürün Adı '.repeat(6).trim(),
    en: 'A very long product name '.repeat(6).trim(),
    ar: 'اسم منتج طويل جداً',
  },
  description: { tr: 'açıklama', en: 'description', ar: 'وصف' },
  price: {
    amount: 450,
    currency: 'TRY',
    origin: 'printed',
    confidence: 'high',
    verification: 'transcribed',
  },
  availability: 'unknown',
  source: { photo: 'P02', section: 'test' },
  translationNeedsReview: false,
};

describe('ProductRow', () => {
  it('renders name, original Turkish name, description, price and pops the dish up', async () => {
    wrap(<ProductRow product={product} />);
    const open = screen.getByRole('button', { name: product.name.en });
    expect(open).toHaveAttribute('aria-haspopup', 'dialog');
    open.click();
    const dialog = await screen.findByRole('dialog', { name: product.name.en });
    expect(dialog).toHaveAttribute('open');
    within(dialog).getByRole('button', { name: 'Close' }).click();
    await waitFor(() => expect(dialog).not.toHaveAttribute('open'));
    expect(screen.getByText(product.name.tr).closest('[lang]')).toHaveAttribute('lang', 'tr');
    expect(screen.getByText('description')).toBeInTheDocument();
    expect(screen.getByTestId('price')).toHaveTextContent('450');
  });
  it('does not repeat the Turkish name when browsing in Turkish', () => {
    wrap(<ProductRow product={product} />, 'tr');
    expect(screen.getAllByText(product.name.tr)).toHaveLength(1);
  });
  it('shows a promotion badge when provided', () => {
    wrap(<ProductRow product={product} promoLabel="Offer · Example" />);
    expect(screen.getByText('Offer · Example')).toBeInTheDocument();
  });
});

describe('PriceTag', () => {
  it('shows "ask staff" when there is no price', () => {
    wrap(<PriceTag price={null} />);
    expect(screen.getByText('Ask staff for the price')).toBeInTheDocument();
  });
  it('treats an invalid price as missing instead of rendering garbage', () => {
    wrap(<PriceTag price={{ ...product.price!, amount: -5 }} />);
    expect(screen.getByText('Ask staff for the price')).toBeInTheDocument();
  });
  it('marks low-confidence readings accessibly', () => {
    wrap(<PriceTag price={{ ...product.price!, confidence: 'low' }} />);
    expect(screen.getByText('(Price not clearly legible)')).toBeInTheDocument();
  });
});

describe('SearchBox', () => {
  function Harness() {
    const [v, setV] = useState('');
    return <SearchBox value={v} onChange={setV} />;
  }
  it('is labelled, clears with the button and with Escape', async () => {
    const user = userEvent.setup();
    wrap(<Harness />);
    const box = screen.getByRole('searchbox', { name: 'Search the menu' });
    await user.type(box, 'tea');
    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(box).toHaveValue('');
    expect(box).toHaveFocus();
    await user.type(box, 'abc{Escape}');
    expect(box).toHaveValue('');
  });
});

describe('MenuPhoto', () => {
  const image = {
    src: '/images/groups/breakfast.webp',
    width: 1200,
    height: 675,
    alt: { tr: 'Kahvaltı sofrası', en: 'A breakfast spread', ar: 'مائدة فطور' },
    license: 'unsplash' as const,
    credit: 'Example Photographer',
    sourceUrl: 'https://unsplash.com/photos/example',
    isExample: true,
  };

  it('labels example photos visibly and reserves their size', () => {
    wrap(<MenuPhoto image={image} />);
    const img = screen.getByRole('img', { name: 'A breakfast spread' });
    expect(img).toHaveAttribute('width', '1200');
    expect(img).toHaveAttribute('height', '675');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(screen.getByText('Illustrative photo')).toBeVisible();
  });

  it('shows no example label on restaurant-owned photos', () => {
    wrap(
      <MenuPhoto
        image={{ ...image, license: 'restaurant-owned', sourceUrl: null, isExample: false }}
      />,
    );
    expect(screen.queryByText('Illustrative photo')).toBeNull();
  });
});

describe('ProductRow in search results', () => {
  it('shows where the item sits on the menu', () => {
    wrap(<ProductRow product={product} context="Breakfast · Eggs" />);
    expect(screen.getByText('Breakfast · Eggs')).toBeVisible();
  });
});
