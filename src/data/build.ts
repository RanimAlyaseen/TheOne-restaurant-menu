import type { Confidence, Product, SourcePhotoId } from '../domain/types';

type Tri = readonly [tr: string, en: string, ar: string];

export interface ItemInput {
  id: string;
  cat: string;
  photo: SourcePhotoId;
  section: string;
  name: Tri;
  desc?: Tri;
  /** Whole TRY. `null` = no price shown on the menu. */
  price: number | null;
  sticker?: boolean;
  confidence?: Confidence;
  notes?: string;
  review?: boolean;
}

/** Compact builder so the dataset stays readable and reviewable line by line. */
export function item(i: ItemInput): Product {
  return {
    id: i.id,
    categoryId: i.cat,
    name: { tr: i.name[0], en: i.name[1], ar: i.name[2] },
    description: i.desc ? { tr: i.desc[0], en: i.desc[1], ar: i.desc[2] } : undefined,
    price:
      i.price === null
        ? null
        : {
            amount: i.price,
            currency: 'TRY',
            origin: i.sticker ? 'handwritten-sticker' : 'printed',
            confidence: i.confidence ?? (i.sticker ? 'medium' : 'high'),
            verification: 'transcribed',
          },
    availability: 'unknown',
    source: { photo: i.photo, section: i.section },
    notes: i.notes,
    translationNeedsReview: i.review ?? false,
  };
}
