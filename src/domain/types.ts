/**
 * Domain model for the trilingual digital menu demo.
 *
 * These types are the contract between the data layer (today: static TypeScript
 * data; later: an API backed by a database) and the UI. Components must depend
 * on these types, never on the shape of a particular data source.
 */

export const LOCALES = ['tr', 'en', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'tr';

/** Text that exists in every supported locale. Turkish is the source language. */
export type LocalizedText = Record<Locale, string>;

/**
 * Identifier of one of the 15 reference photographs (P01 … P15), or `owner`
 * for an item Ranim reported that is not in those photos (ADR-021), or `admin`
 * for an item added in the admin panel (ADR-025).
 */
export type SourcePhotoId = `P${string}` | 'owner' | 'admin';

/**
 * How trustworthy a value is.
 * - `transcribed`: copied from the printed menu photo; NOT confirmed by the restaurant.
 * - `verified`: confirmed in writing by the restaurant (none yet).
 */
export type VerificationStatus = 'transcribed' | 'verified';

/** Where a price was read from on the photographed menu. */
export type PriceOrigin = 'printed' | 'handwritten-sticker' | 'admin';

export type Confidence = 'high' | 'medium' | 'low';

export interface Price {
  /** Whole Turkish lira, as shown on the menu. */
  amount: number;
  currency: 'TRY';
  origin: PriceOrigin;
  confidence: Confidence;
  verification: VerificationStatus;
}

export interface SourceReference {
  photo: SourcePhotoId;
  /** Section heading on the printed page, in its original spelling. */
  section: string;
}

export type Availability = 'available' | 'unavailable' | 'unknown';

export type ImageLicense =
  'restaurant-owned' | 'unsplash' | 'pexels' | 'cc0' | 'public-domain' | 'cc-by' | 'freepik';

/**
 * A photo with its rights recorded next to it. `src` must be a same-origin
 * path (the CSP allows images from 'self' only). See ADR-014 for where
 * example photos may and may not be used.
 */
export interface MenuImage {
  src: string;
  width: number;
  height: number;
  alt: LocalizedText;
  license: ImageLicense;
  /** Photographer or owner, shown in the credit line. */
  credit: string;
  /** Page the licence was taken from; null for restaurant-owned photos. */
  sourceUrl: string | null;
  /** Short licence name for the credit line, e.g. "CC BY 2.0" or "Unsplash License". */
  licenseLabel?: string;
  /** Licence text, linked from the credit line (required for CC BY). */
  licenseUrl?: string;
  /** True for illustrative stock photos that do not show this restaurant's food. */
  isExample: boolean;
  /**
   * Widths available as `<base>-<w>.avif` and `<base>-<w>.webp` next to `src`,
   * where `src` is the largest WebP. Omit for a single file.
   */
  widths?: number[];
}

export interface Product {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description?: LocalizedText;
  /** True when the description was written by NemoTech, not printed on the menu (ADR-018). */
  descriptionWritten?: boolean;
  /** `null` when the menu shows no price (for example, nargile). */
  price: Price | null;
  /** Only restaurant-owned photos of the actual dish (never an example). */
  image?: MenuImage;
  availability: Availability;
  source: SourceReference;
  /** Extraction notes: spelling as printed, ambiguities, reviewer hints. */
  notes?: string;
  /** True when the EN/AR wording contains terms that need a native-speaker check. */
  translationNeedsReview: boolean;
  /** Allergens are only listed when the restaurant has confirmed them. */
  allergens?: string[];
  /** Only when the restaurant says the item is new; shown in the home "New" row. */
  isNew?: boolean;
  /**
   * Discounted price in whole TRY, set and switched on in the admin panel
   * (ADR-025). When present, guests see `price` crossed out next to it.
   */
  offerPrice?: number;
}

export interface Category {
  id: string;
  groupId: string;
  name: LocalizedText;
  /** A shared serving note printed once for the whole section. */
  note?: LocalizedText;
  order: number;
}

export interface CategoryGroup {
  id: string;
  name: LocalizedText;
  /** Short hint shown under the group name on the home screen. */
  hint: LocalizedText;
  icon: IconName;
  order: number;
  /** Optional cover photo; may be a labelled example (ADR-014). */
  image?: MenuImage;
}

export type IconName =
  | 'breakfast'
  | 'mains'
  | 'quick'
  | 'salad'
  | 'dessert'
  | 'drinks'
  | 'nargile'
  | 'fries'
  | 'wrap'
  | 'chicken'
  | 'grill'
  | 'pasta'
  | 'pizza'
  | 'cold'
  | 'tea';

export interface Promotion {
  id: string;
  branchId: string;
  title: LocalizedText;
  description: LocalizedText;
  terms: LocalizedText;
  productIds: string[];
  /** ISO dates (inclusive). `null` means open-ended. */
  startsOn: string | null;
  endsOn: string | null;
  active: boolean;
  /**
   * Example promotions illustrate the feature in the preview. They are never
   * presented as real offers.
   */
  isExample: boolean;
}

export interface Branch {
  id: string;
  restaurantName: string;
  branchName: LocalizedText;
  city: string;
  /** Every field below is `null` until confirmed by the restaurant. */
  address: string | null;
  phone: string | null;
  mapsUrl: string | null;
  googleReviewUrl: string | null;
  openingHours: LocalizedText | null;
  /** Photo for the language screen; a labelled example until the restaurant sends its own. */
  coverImage?: MenuImage;
}

export interface MenuSnapshot {
  branch: Branch;
  groups: CategoryGroup[];
  categories: Category[];
  products: Product[];
  promotions: Promotion[];
  /** When the source photographs were taken. */
  sourceDate: string;
}
