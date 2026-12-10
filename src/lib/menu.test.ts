import { describe, expect, it } from 'vitest';
import { menuSnapshot } from '../data/menu';
import type { MenuSnapshot } from '../domain/types';
import { buildGroupViews, findProduct } from './menu';

describe('buildGroupViews', () => {
  it('returns the 15 groups in the order Ranim set on 10 Dec 2026 with every product placed exactly once', () => {
    const views = buildGroupViews(menuSnapshot);
    expect(views.map((v) => v.group.id)).toEqual([
      'breakfast',
      'starters',
      'salads',
      'burgers',
      'wraps',
      'pizza',
      'pasta',
      'chicken',
      'grill',
      'desserts',
      'cold-drinks',
      'iced-coffees',
      'hot-coffees',
      'hot-drinks',
      'nargile',
    ]);
    const placed = views.flatMap((v) => v.sections.flatMap((s) => s.products.map((p) => p.id)));
    expect(placed.sort()).toEqual(menuSnapshot.products.map((p) => p.id).sort());
  });
  it('drops empty categories and groups (empty product list)', () => {
    const empty: MenuSnapshot = { ...menuSnapshot, products: [] };
    expect(buildGroupViews(empty)).toEqual([]);
  });
  it('ignores products pointing at an unknown category', () => {
    const odd: MenuSnapshot = {
      ...menuSnapshot,
      products: [{ ...menuSnapshot.products[0]!, id: 'x', categoryId: 'nope' }],
    };
    expect(buildGroupViews(odd)).toEqual([]);
  });
});

describe('findProduct', () => {
  it('finds by id and returns undefined for unknown ids', () => {
    expect(findProduct(menuSnapshot, 'waffle')?.name.tr).toBe('Waffle');
    expect(findProduct(menuSnapshot, 'does-not-exist')).toBeUndefined();
  });
});
