import type { MenuSnapshot } from '../domain/types';
import { branch } from './branch';
import { categories, groups } from './categories';
import { writtenDescriptions } from './descriptions';
import { groupPhotos, productPhotos, rejectedPhotos, welcomePhoto } from './photoAssignments';
import { photos } from './photos';
import { breakfastProducts } from './products/breakfast';
import { mainsProducts } from './products/mains';
import { quickProducts, saladProducts } from './products/quick';
import { dessertProducts, drinkProducts, nargileProducts } from './products/desserts-drinks';
import { promotions } from './promotions';

const photo = (id: string | undefined) => (id ? photos[id] : undefined);

/** The complete static dataset, transcribed from the 15 reference photos (8 Dec 2026). */
export const menuSnapshot: MenuSnapshot = {
  branch: { ...branch, coverImage: photo(welcomePhoto) },
  groups: groups.map((g) => ({ ...g, image: g.image ?? photo(groupPhotos[g.id]) })),
  categories,
  products: [
    ...breakfastProducts,
    ...mainsProducts,
    ...quickProducts,
    ...saladProducts,
    ...dessertProducts,
    ...drinkProducts,
    ...nargileProducts,
  ].map((p) => {
    const written = p.description ? undefined : writtenDescriptions[p.id];
    return {
      ...p,
      ...(written && {
        description: { tr: written[0], en: written[1], ar: written[2] },
        descriptionWritten: true,
      }),
      image: p.image ?? (rejectedPhotos[p.id] ? undefined : photo(productPhotos[p.id])),
    };
  }),
  promotions,
  sourceDate: '2026-12-08',
};
