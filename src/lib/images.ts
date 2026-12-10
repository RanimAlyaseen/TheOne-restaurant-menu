import type { MenuImage } from '../domain/types';
import { isUploadedPhotoUrl } from '../data/onlineConfig';

/** Where an image is used. */
export type ImageUse = 'group' | 'product';

/**
 * Rights and safety gate for every photo (ADR-014, changed by ADR-016).
 * Returns the reasons an image must not be shown; an empty list means it may
 * be displayed. Stock photos may now illustrate a single dish too (Ranim's
 * decision, 8 Dec 2026), but they must always be labelled as illustrative and
 * carry their licence source.
 */
export function imageProblems(image: MenuImage, use: ImageUse): string[] {
  void use;
  const problems: string[] = [];
  const uploaded =
    /^data:image\/(webp|jpeg);base64,/.test(image.src) || isUploadedPhotoUrl(image.src);
  if (!uploaded && !/^\/images\/[a-z0-9/_-]+\.(webp|avif|jpg)$/i.test(image.src)) {
    problems.push('src must be a same-origin file under /images/');
  }
  // Photos uploaded in the admin panel (ADR-023) are the restaurant's own.
  if (uploaded && (image.license !== 'restaurant-owned' || image.widths)) {
    problems.push('uploaded photos must be restaurant-owned single files');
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
  if (image.widths) {
    const max = Math.max(...image.widths);
    if (!image.src.endsWith(`-${max}.webp`)) problems.push('src must be the largest WebP variant');
  }
  return problems;
}

export const isDisplayable = (image: MenuImage | undefined, use: ImageUse): image is MenuImage =>
  !!image && imageProblems(image, use).length === 0;

/** `srcset` for one format, or undefined when the image has a single file. */
export function srcSetFor(image: MenuImage, format: 'avif' | 'webp'): string | undefined {
  if (!image.widths?.length) return undefined;
  const max = Math.max(...image.widths);
  const base = image.src.slice(0, -`-${max}.webp`.length);
  return image.widths.map((w) => `${base}-${w}.${format} ${w}w`).join(', ');
}
