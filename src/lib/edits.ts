import type { AddedItem, ItemEdit, MenuEdits } from '../domain/edits';
import { EMPTY_EDITS } from '../domain/edits';
import type { MenuImage, MenuSnapshot, Price, Product } from '../domain/types';
import { isUploadedPhotoUrl } from '../data/onlineConfig';
import { BRAND_NAME } from '../brand';

const isPrice = (n: unknown): n is number =>
  typeof n === 'number' && Number.isInteger(n) && n > 0 && n < 1_000_000;
const isText = (s: unknown, max: number): s is string => typeof s === 'string' && s.length <= max;
const PHOTO_SRC =
  /^(\/images\/[a-z0-9/_-]+\.(webp|avif|jpg)|data:image\/(webp|jpeg);base64,[a-z0-9+/=]+)$/i;
const MAX_PHOTO_CHARS = 400_000;

function cleanEdit(raw: unknown): ItemEdit | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const edit: ItemEdit = {};
  if (isPrice(r.price)) edit.price = r.price;
  if (r.unavailable === true) edit.unavailable = true;
  if (r.deleted === true) edit.deleted = true;
  const d = r.discount as Record<string, unknown> | undefined;
  if (d && isPrice(d.price) && typeof d.active === 'boolean') {
    edit.discount = { price: d.price, active: d.active };
  }
  return Object.keys(edit).length ? edit : null;
}

function cleanTri(raw: unknown, max: number) {
  const r = (raw ?? {}) as Record<string, unknown>;
  return {
    tr: isText(r.tr, max) ? r.tr.trim() : '',
    en: isText(r.en, max) ? r.en.trim() : '',
    ar: isText(r.ar, max) ? r.ar.trim() : '',
  };
}

function cleanAdded(raw: unknown): AddedItem | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (!isText(r.id, 80) || !/^admin-[a-z0-9-]+$/.test(r.id)) return null;
  if (!isText(r.categoryId, 80) || !isPrice(r.price)) return null;
  const name = cleanTri(r.name, 120);
  if (!name.tr) return null;
  const item: AddedItem = {
    id: r.id,
    categoryId: r.categoryId,
    name,
    description: cleanTri(r.description, 400),
    price: r.price,
    addedAt: isText(r.addedAt, 40) ? r.addedAt : new Date(0).toISOString(),
  };
  const p = r.photo as Record<string, unknown> | undefined;
  if (
    p &&
    isText(p.src, MAX_PHOTO_CHARS) &&
    (PHOTO_SRC.test(p.src) || isUploadedPhotoUrl(p.src)) &&
    isPrice(p.width) &&
    isPrice(p.height)
  ) {
    item.photo = { src: p.src, width: p.width, height: p.height };
  }
  return item;
}

/**
 * Turns stored or downloaded edits into a safe `MenuEdits`. Anything malformed
 * is dropped rather than trusted, so a bad record can never break the menu.
 */
export function parseEdits(raw: unknown): MenuEdits {
  if (!raw || typeof raw !== 'object') return EMPTY_EDITS;
  const r = raw as Record<string, unknown>;
  const items: MenuEdits['items'] = {};
  if (r.items && typeof r.items === 'object') {
    for (const [id, value] of Object.entries(r.items as Record<string, unknown>)) {
      const edit = cleanEdit(value);
      if (edit) items[id] = edit;
    }
  }
  const added = Array.isArray(r.added)
    ? r.added.map(cleanAdded).filter((x): x is AddedItem => x !== null)
    : [];
  return { items, added, updatedAt: isText(r.updatedAt, 40) ? r.updatedAt : null };
}

const adminPrice = (amount: number): Price => ({
  amount,
  currency: 'TRY',
  origin: 'admin',
  confidence: 'high',
  verification: 'transcribed',
});

function addedToProduct(a: AddedItem): Product {
  const fill = (t: { tr: string; en: string; ar: string }) => ({
    tr: t.tr,
    en: t.en || t.tr,
    ar: t.ar || t.tr,
  });
  const name = fill(a.name);
  const image: MenuImage | undefined = a.photo && {
    src: a.photo.src,
    width: a.photo.width,
    height: a.photo.height,
    alt: name,
    license: 'restaurant-owned',
    credit: BRAND_NAME,
    sourceUrl: null,
    isExample: false,
  };
  return {
    id: a.id,
    categoryId: a.categoryId,
    name,
    description: a.description.tr ? fill(a.description) : undefined,
    price: adminPrice(a.price),
    image,
    availability: 'available',
    source: { photo: 'admin', section: 'admin' },
    translationNeedsReview: !a.name.en || !a.name.ar,
  };
}

/** Applies one item's edit. Returns null when the item was deleted. */
export function applyItemEdit(product: Product, edit: ItemEdit | undefined): Product | null {
  if (!edit) return product;
  if (edit.deleted) return null;
  const next: Product = { ...product };
  if (edit.price !== undefined) next.price = adminPrice(edit.price);
  if (edit.unavailable) next.availability = 'unavailable';
  const base = next.price?.amount;
  if (edit.discount?.active && base !== undefined && edit.discount.price < base) {
    next.offerPrice = edit.discount.price;
  }
  return next;
}

/**
 * The guest menu with the admin's changes laid on top: new prices, items
 * marked unavailable, deleted items removed, switched-on discounts and added
 * items (placed after the printed items of their section).
 */
export function applyEdits(menu: MenuSnapshot, edits: MenuEdits): MenuSnapshot {
  if (!edits.updatedAt && !edits.added.length && !Object.keys(edits.items).length) return menu;
  const categoryIds = new Set(menu.categories.map((c) => c.id));
  const added = edits.added.filter((a) => categoryIds.has(a.categoryId)).map(addedToProduct);
  const products = [...menu.products, ...added]
    .map((p) => applyItemEdit(p, edits.items[p.id]))
    .filter((p): p is Product => p !== null);
  return { ...menu, products };
}

/** A new id for an added item, unique enough for one restaurant's menu. */
export function newAddedId(now = Date.now(), random = Math.random()): string {
  return `admin-${now.toString(36)}-${Math.floor(random * 1e6).toString(36)}`;
}
