/**
 * Which licensed photo illustrates what (ADR-016). Ids are keys of `photos`
 * (src/data/photos.ts); licence evidence for each is in content/photos.json and
 * docs/PHOTOS.md. All are illustrative stock photos, not the restaurant's food.
 */
export const welcomePhoto = 'dZ-HI4EuWcA';

export const groupPhotos: Record<string, string> = {
  breakfast: '64zZ_h_HCTs',
  mains: 'pe9dvM1rQkM',
  quick: 'AFX6POIAG-w',
  salads: 'FK-UKNip0pE',
  desserts: 'hszGPnZGB3A',
  drinks: '_tLxpvQtrDE',
  nargile: 'Sw7dClRfLk0',
};

/** One photo per product id. */
export const productPhotos: Record<string, string> = {};
