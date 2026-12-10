import type { Branch } from '../domain/types';

/**
 * Branch facts. Anything not confirmed by the restaurant stays `null` and the UI
 * shows a "to be confirmed" state instead of a guess.
 */
export const branch: Branch = {
  id: 'demo',
  restaurantName: "TheOne",
  branchName: { tr: 'Demo Şubesi', en: 'Demo Branch', ar: 'فرع التجريبي' },
  city: 'İstanbul',
  address: null,
  phone: null,
  mapsUrl: null,
  googleReviewUrl: null,
  openingHours: null,
};
