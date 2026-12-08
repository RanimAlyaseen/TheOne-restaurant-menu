/**
 * Domain model for the TheOne digital menu.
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

/** Identifier of one of the 15 reference photographs (P01 … P15). */
export type SourcePhotoId = `P${string}`;

/**
 * How trustworthy a value is.
 * - `transcribed`: copied from the printed menu photo; NOT confirmed by the restaurant.
 * - `verified`: confirmed in writing by the restaurant (none yet).
 */
export type VerificationStatus = 'transcribed' | 'verified';

/** Where a price was read from on the photographed menu. */
export type PriceOrigin = 'printed' | 'handwritten-sticker';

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

export interface ProductImage {
  src: string;
  alt: LocalizedText;
  /** Licence or approval reference. Required before an image may be shown. */
  rights: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: LocalizedText;
  description?: LocalizedText;
  /** `null` when the menu shows no price (for example, nargile). */
  price: Price | null;
  image?: ProductImage;
  availability: Availability;
  source: SourceReference;
  /** Extraction notes: spelling as printed, ambiguities, reviewer hints. */
  notes?: string;
  /** True when the EN/AR wording contains terms that need a native-speaker check. */
  translationNeedsReview: boolean;
  /** Allergens are only listed when the restaurant has confirmed them. */
  allergens?: string[];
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
}

export type IconName = 'breakfast' | 'mains' | 'quick' | 'salad' | 'dessert' | 'drinks' | 'nargile';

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
