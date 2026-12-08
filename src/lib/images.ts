import type { MenuImage } from '../domain/types';

/** Where an image is used. Example photos are allowed only for whole groups. */
export type ImageUse = 'group' | 'product';

/**
 * Rights and safety gate for every photo (ADR-014). Returns the reasons an
 * image must not be shown; an empty list means it may be displayed.
 */
export function imageProblems(image: MenuImage, use: ImageUse): string[] {
  const problems: string[] = [];
  if (!/^\/images\/[a-z0-9/_-]+\.(webp|avif|jpg)$/.test(image.src)) {
    problems.push('src must be a same-origin file under /images/');
  }
  if (!(image.width > 0 && image.height > 0)) problems.push('width and height are required');
  if (!image.alt.tr || !image.alt.en || !image.alt.ar)
    problems.push('alt text needed in tr, en, ar');
  if (!image.credit.trim()) problems.push('credit is required');
  if (image.license !== 'restaurant-owned' && !image.sourceUrl?.startsWith('https://')) {
    problems.push('stock photos need the https page their licence came from');
  }
  if (image.license === 'restaurant-owned' && image.isExample) {
    problems.push('restaurant-owned photos are not examples');
  }
  if (image.license !== 'restaurant-owned' && !image.isExample) {
    problems.push('stock photos must be labelled as examples');
  }
  if (use === 'product' && image.isExample) {
    problems.push('a specific dish may only show a photo of that dish from the restaurant');
  }
  return problems;
}

export const isDisplayable = (image: MenuImage | undefined, use: ImageUse): image is MenuImage =>
  !!image && imageProblems(image, use).length === 0;
