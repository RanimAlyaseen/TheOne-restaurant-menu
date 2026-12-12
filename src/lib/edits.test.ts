import { describe, expect, it } from 'vitest';
import { menuSnapshot } from '../data/menu';
import { EMPTY_EDITS, type MenuEdits } from '../domain/edits';
import { applyEdits, newAddedId, parseEdits } from './edits';
import { imageProblems } from './images';
import { BRAND_NAME } from '../brand';

const first = menuSnapshot.products.find((p) => p.price !== null)!;
const edits = (e: Partial<MenuEdits>): MenuEdits => ({ ...EMPTY_EDITS, updatedAt: 'x', ...e });

describe('applyEdits', () => {
  it('returns the menu unchanged when there are no edits', () => {
    expect(applyEdits(menuSnapshot, EMPTY_EDITS)).toBe(menuSnapshot);
  });

  it('changes a price and marks it as entered by the admin', () => {
    const menu = applyEdits(menuSnapshot, edits({ items: { [first.id]: { price: 999 } } }));
    const p = menu.products.find((x) => x.id === first.id)!;
    expect(p.price).toMatchObject({ amount: 999, origin: 'admin' });
  });

  it('removes deleted items and greys out unavailable ones', () => {
    const second = menuSnapshot.products[1]!;
    const menu = applyEdits(
      menuSnapshot,
      edits({ items: { [first.id]: { deleted: true }, [second.id]: { unavailable: true } } }),
    );
    expect(menu.products.some((p) => p.id === first.id)).toBe(false);
    expect(menu.products.find((p) => p.id === second.id)?.availability).toBe('unavailable');
  });

  it('shows a discount only while it is switched on and lower than the price', () => {
    const amount = first.price!.amount;
    const offer = (discount: { price: number; active: boolean }) =>
      applyEdits(menuSnapshot, edits({ items: { [first.id]: { discount } } })).products.find(
        (p) => p.id === first.id,
      )!.offerPrice;
    expect(offer({ price: amount - 10, active: false })).toBeUndefined();
    expect(offer({ price: amount - 10, active: true })).toBe(amount - 10);
    expect(offer({ price: amount + 10, active: true })).toBeUndefined();
  });

  it('adds new items to their section, filling missing translations with Turkish', () => {
    const menu = applyEdits(
      menuSnapshot,
      edits({
        added: [
          {
            id: 'admin-abc',
            categoryId: first.categoryId,
            name: { tr: 'Yeni Tost', en: '', ar: '' },
            description: { tr: '', en: '', ar: '' },
            price: 200,
            addedAt: '2026-12-10T00:00:00Z',
          },
        ],
      }),
    );
    const added = menu.products.find((p) => p.id === 'admin-abc')!;
    expect(added.name).toEqual({ tr: 'Yeni Tost', en: 'Yeni Tost', ar: 'Yeni Tost' });
    expect(added.description).toBeUndefined();
    expect(added.source.photo).toBe('admin');
  });

  it('drops added items whose section no longer exists', () => {
    const menu = applyEdits(
      menuSnapshot,
      edits({
        added: [
          {
            id: 'admin-x',
            categoryId: 'nope',
            name: { tr: 'X', en: '', ar: '' },
            description: { tr: '', en: '', ar: '' },
            price: 1,
            addedAt: '',
          },
        ],
      }),
    );
    expect(menu.products).toHaveLength(menuSnapshot.products.length);
  });
});

describe('parseEdits', () => {
  it('drops malformed or unsafe records', () => {
    const parsed = parseEdits({
      items: { a: { price: -5 }, b: { price: 12.5 }, c: { price: 100, discount: { price: 'x' } } },
      added: [
        { id: 'bad id', categoryId: 'c', name: { tr: 'X' }, price: 1 },
        { id: 'admin-ok', categoryId: 'c', name: { tr: '' }, price: 1 },
        {
          id: 'admin-photo',
          categoryId: 'c',
          name: { tr: 'Y' },
          price: 5,
          photo: { src: 'https://evil.example/x.jpg', width: 1, height: 1 },
        },
      ],
      updatedAt: 3,
    });
    expect(parsed.items).toEqual({ c: { price: 100 } });
    expect(parsed.added.map((a) => a.id)).toEqual(['admin-photo']);
    expect(parsed.added[0]!.photo).toBeUndefined();
    expect(parsed.updatedAt).toBeNull();
  });

  it('returns empty edits for garbage', () => {
    expect(parseEdits(null)).toEqual(EMPTY_EDITS);
    expect(parseEdits('nope')).toEqual(EMPTY_EDITS);
  });
});

describe('uploaded photos', () => {
  it('pass the image gate only as restaurant-owned photos', () => {
    const base = {
      src: 'data:image/webp;base64,AAAA',
      width: 10,
      height: 10,
      alt: { tr: 'a', en: 'a', ar: 'a' },
      credit: BRAND_NAME,
      sourceUrl: null,
      isExample: false,
    };
    expect(imageProblems({ ...base, license: 'restaurant-owned' }, 'product')).toEqual([]);
    expect(
      imageProblems(
        { ...base, license: 'unsplash', isExample: true, sourceUrl: 'https://x' },
        'product',
      ),
    ).not.toEqual([]);
  });
});

it('newAddedId makes admin- ids', () => {
  expect(newAddedId(1, 0.5)).toMatch(/^admin-[a-z0-9-]+$/);
});
