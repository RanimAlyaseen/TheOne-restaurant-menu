import { describe, expect, it } from 'vitest';
import { menuSnapshot } from '../data/menu';
import { shownPhotos } from './credits';

describe('shownPhotos', () => {
  const list = shownPhotos(menuSnapshot);

  it('lists every photo the menu shows, once', () => {
    const shown = new Set(
      [
        menuSnapshot.branch.coverImage,
        ...menuSnapshot.groups.map((g) => g.image),
        ...menuSnapshot.products.map((p) => p.image),
      ]
        .filter((i) => i !== undefined)
        .map((i) => i.src),
    );
    expect(new Set(list.map((i) => i.src))).toEqual(shown);
    expect(list.length).toBe(shown.size);
  });

  it('has a credit, source and licence link for each photo', () => {
    for (const img of list) {
      expect(img.credit, img.src).toBeTruthy();
      expect(img.sourceUrl, img.src).toMatch(/^https:\/\//);
      expect(img.licenseUrl, img.src).toMatch(/^https:\/\//);
    }
  });
});
