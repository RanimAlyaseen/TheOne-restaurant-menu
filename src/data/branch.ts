import { BRAND_NAME } from '../brand';
import type { Branch } from '../domain/types';

/**
 * Facts about the fictional demo restaurant (ADR-030). Contact fields stay
 * `null`: a demo has no real address, phone or opening hours.
 */
export const branch: Branch = {
  id: 'demo',
  restaurantName: BRAND_NAME,
  branchName: { tr: 'Demo menü', en: 'Demo menu', ar: 'قائمة تجريبية' },
  city: 'İstanbul',
  address: null,
  phone: null,
  mapsUrl: null,
  googleReviewUrl: null,
  openingHours: null,
};
