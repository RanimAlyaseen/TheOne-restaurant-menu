import { describe, expect, it } from 'vitest';
import type { MenuImage } from '../domain/types';
import { imageProblems, isDisplayable } from './images';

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

  it('never shows an example photo for a specific dish', () => {
    expect(isDisplayable(example, 'product')).toBe(false);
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
