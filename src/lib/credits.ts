import type { MenuImage, MenuSnapshot } from '../domain/types';

/** Every photo the menu shows, once each, in menu order. */
export function shownPhotos(menu: MenuSnapshot): MenuImage[] {
  const all = [
    menu.branch.coverImage,
    ...menu.groups.map((g) => g.image),
    ...menu.products.map((p) => p.image),
  ];
  const seen = new Set<string>();
  return all.filter((img): img is MenuImage => {
    if (!img || img.license === 'restaurant-owned' || seen.has(img.src)) return false;
    seen.add(img.src);
    return true;
  });
}
