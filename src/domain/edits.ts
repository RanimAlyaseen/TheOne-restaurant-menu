/**
 * Changes made in the admin panel (ADR-024). They are stored apart from the
 * transcribed menu and laid on top of it when the menu loads, so the original
 * data stays reviewable and every admin change can be undone.
 */

/** A change to one existing menu item. Only the fields the admin touched are set. */
export interface ItemEdit {
  /** New price in whole TRY. */
  price?: number;
  /** "Not available now": the item stays on the menu, greyed out. */
  unavailable?: boolean;
  /** Removed from the guest menu (kept here so it can be restored). */
  deleted?: boolean;
  /** Discount. Guests only see it while `active` is true. */
  discount?: { price: number; active: boolean };
}

/** An item the admin added to a section. */
export interface AddedItem {
  id: string;
  categoryId: string;
  /** Turkish name is required; EN/AR fall back to it when left empty. */
  name: { tr: string; en: string; ar: string };
  description: { tr: string; en: string; ar: string };
  /** Whole TRY. */
  price: number;
  /** Photo as a same-origin path or a `data:image/webp|jpeg` URL from the upload. */
  photo?: { src: string; width: number; height: number };
  /** ISO time, newest first in the admin list. */
  addedAt: string;
}

export interface MenuEdits {
  /** Keyed by product id; also used for items in `added`. */
  items: Record<string, ItemEdit>;
  added: AddedItem[];
  updatedAt: string | null;
}

export const EMPTY_EDITS: MenuEdits = { items: {}, added: [], updatedAt: null };
