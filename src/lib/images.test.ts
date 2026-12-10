import { describe, expect, it } from 'vitest';
import type { MenuImage } from '../domain/types';
import { imageProblems, isDisplayable, srcSetFor } from './images';

const example: MenuImage = {
  src: '/images/groups/breakfast.webp',
  width: 1200,
  height: 675,
  alt: { tr: 'Kahvaltı sofrası', en: 'A breakfast spread', ar: 'مائدة فطور' },
  license: 'unsplash',
  credit: 'Example Photographer',
  sourceUrl: 'https://unsplash.com/photos/example',
  isExample: true,
};

describe('image rights gate', () => {
  it('accepts a labelled, credited example photo for a group', () => {
    expect(imageProblems(example, 'group')).toEqual([]);
    expect(isDisplayable(example, 'group')).toBe(true);
  });

  it('allows a labelled illustrative photo on a dish (ADR-016), never an unlabelled one', () => {
    expect(isDisplayable(example, 'product')).toBe(true);
    expect(isDisplayable({ ...example, isExample: false }, 'product')).toBe(false);
  });

  it('builds AVIF and WebP srcsets from the width list', () => {
    const multi: MenuImage = { ...example, src: '/images/stock/x-960.webp', widths: [480, 960] };
    expect(srcSetFor(multi, 'avif')).toBe(
      '/images/stock/x-480.avif 480w, /images/stock/x-960.avif 960w',
    );
    expect(isDisplayable({ ...multi, src: '/images/stock/x-480.webp' }, 'product')).toBe(false);
  });

  it('accepts a restaurant-owned photo of the dish', () => {
    const own: MenuImage = {
      ...example,
      license: 'restaurant-owned',
      sourceUrl: null,
      isExample: false,
    };
    expect(imageProblems(own, 'product')).toEqual([]);
  });

  it('rejects remote, uncredited or unlabelled stock images', () => {
    expect(
      imageProblems({ ...example, src: 'https://cdn.example.com/a.jpg' }, 'group'),
    ).not.toEqual([]);
    expect(imageProblems({ ...example, credit: ' ' }, 'group')).not.toEqual([]);
    expect(imageProblems({ ...example, isExample: false }, 'group')).not.toEqual([]);
    expect(imageProblems({ ...example, sourceUrl: null }, 'group')).not.toEqual([]);
  });

  it('treats a missing image as not displayable', () => {
    expect(isDisplayable(undefined, 'group')).toBe(false);
  });
});
