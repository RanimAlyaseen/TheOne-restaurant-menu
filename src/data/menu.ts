import type { MenuSnapshot } from '../domain/types';
import { branch } from './branch';
import { categories, groups } from './categories';
import { breakfastProducts } from './products/breakfast';
import { mainsProducts } from './products/mains';
import { quickProducts, saladProducts } from './products/quick';
import { dessertProducts, drinkProducts, nargileProducts } from './products/desserts-drinks';
import { promotions } from './promotions';

/** The complete static dataset, transcribed from the 15 reference photos (8 Dec 2026). */
export const menuSnapshot: MenuSnapshot = {
  branch,
  groups,
  categories,
  products: [
    ...breakfastProducts,
    ...mainsProducts,
    ...quickProducts,
    ...saladProducts,
    ...dessertProducts,
    ...drinkProducts,
    ...nargileProducts,
  ],
  promotions,
  sourceDate: '2026-12-08',
};
