import { describe, expect, it } from 'vitest';
import { LOCALES } from '../domain/types';
import { rejectedPhotos } from './photoAssignments';
import { menuSnapshot as m } from './menu';
import { imageProblems } from '../lib/images';
import { writtenDescriptions } from './descriptions';
import { breakfastProducts } from './products/breakfast';
import { mainsProducts } from './products/mains';
import { quickProducts, saladProducts } from './products/quick';
import { dessertProducts, drinkProducts, nargileProducts } from './products/desserts-drinks';

/**
 * Content-integrity checks for the transcribed dataset. These do not prove the
 * data is correct (only the restaurant can) but catch structural mistakes.
 */
describe('menu dataset integrity', () => {
  it('has unique, URL-safe product ids', () => {
    const ids = m.products.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/);
  });

  it('places every product in an existing category, and every category in an existing group', () => {
    const cats = new Set(m.categories.map((c) => c.id));
    const groups = new Set(m.groups.map((g) => g.id));
    for (const p of m.products) expect(cats.has(p.categoryId), p.id).toBe(true);
    for (const c of m.categories) expect(groups.has(c.groupId), c.id).toBe(true);
  });

  it('has a non-empty name in every locale for every product, category and group', () => {
    const texts = [
      ...m.products.flatMap((p) => [p.name, ...(p.description ? [p.description] : [])]),
      ...m.categories.flatMap((c) => [c.name, ...(c.note ? [c.note] : [])]),
      ...m.groups.flatMap((g) => [g.name, g.hint]),
    ];
    for (const t of texts)
      for (const l of LOCALES) expect(t[l]?.trim(), JSON.stringify(t)).toBeTruthy();
  });

  it('uses Arabic script in Arabic product names', () => {
    for (const p of m.products) expect(p.name.ar, p.id).toMatch(/[؀-ۿ]/);
  });

  it('only has whole, positive TRY prices, or an explicit null', () => {
    for (const p of m.products) {
      if (p.price === null) continue;
      expect(Number.isInteger(p.price.amount), p.id).toBe(true);
      expect(p.price.amount, p.id).toBeGreaterThan(0);
      expect(p.price.amount, p.id).toBeLessThan(5000);
      expect(p.price.currency).toBe('TRY');
    }
  });

  it('never marks transcribed data as verified', () => {
    for (const p of m.products) expect(p.price?.verification ?? 'transcribed').toBe('transcribed');
  });

  it('traces every product to one of the 15 source photos, or to Ranim for owner-reported items', () => {
    for (const p of m.products) {
      expect(p.source.photo, p.id).toMatch(/^(P(0[1-9]|1[0-5])|owner)$/);
      // Owner-reported items never carry a price until the restaurant confirms it.
      if (p.source.photo === 'owner') expect(p.price, p.id).toBeNull();
    }
  });

  it('lists only nargile and owner-reported soft drinks without prices', () => {
    const unpriced = m.products.filter((p) => p.price === null);
    for (const p of unpriced) expect(['nargile', 'soft-drinks'], p.id).toContain(p.categoryId);
  });

  it('does not claim allergens without approval', () => {
    for (const p of m.products) expect(p.allergens, p.id).toBeUndefined();
  });

  it('only contains photos that pass the rights gate (ADR-014)', () => {
    for (const p of m.products)
      if (p.image) expect(imageProblems(p.image, 'product'), p.id).toEqual([]);
    for (const g of m.groups)
      if (g.image) expect(imageProblems(g.image, 'group'), g.id).toEqual([]);
  });

  it('labels every dish photo and drops the ones rejected in the audit (ADR-016, ADR-017)', () => {
    for (const p of m.products) {
      if (rejectedPhotos[p.id] || p.source.photo === 'owner') {
        expect(p.image, p.id).toBeUndefined();
        continue;
      }
      expect(p.image, p.id).toBeDefined();
      expect(p.image!.isExample, p.id).toBe(true);
      expect(p.image!.licenseLabel, p.id).toBeTruthy();
      if (p.image!.license === 'cc-by') expect(p.image!.licenseUrl, p.id).toMatch(/^https:\/\//);
    }
  });

  it('only contains example promotions in the preview', () => {
    expect(m.promotions.length).toBeGreaterThan(0);
    for (const promo of m.promotions) {
      expect(promo.isExample).toBe(true);
      for (const id of promo.productIds)
        expect(
          m.products.some((p) => p.id === id),
          id,
        ).toBe(true);
    }
  });

  it('keeps unconfirmed branch details empty rather than guessed', () => {
    expect(m.branch.address).toBeNull();
    expect(m.branch.phone).toBeNull();
    expect(m.branch.googleReviewUrl).toBeNull();
  });

  it('matches the expected item count from the extraction log', () => {
    expect(m.products.length).toMatchInlineSnapshot(`189`);
  });

  it('matches the reconciled counts in docs/DATA-SOURCES.md', () => {
    const count = (f: (p: (typeof m.products)[number]) => boolean) => m.products.filter(f).length;
    expect({
      printed: count((p) => p.price?.origin === 'printed'),
      sticker: count((p) => p.price?.origin === 'handwritten-sticker'),
      stickerLowConfidence: count(
        (p) => p.price?.origin === 'handwritten-sticker' && p.price.confidence === 'low',
      ),
      noPrice: count((p) => p.price === null),
      noDescription: count((p) => !p.description),
      writtenDescription: count((p) => !!p.descriptionWritten),
      translationReview: count((p) => !!p.translationNeedsReview),
      sourcePhotos: new Set(m.products.map((p) => p.source.photo)).size,
    }).toEqual({
      printed: 140,
      sticker: 40,
      stickerLowConfidence: 1,
      noPrice: 9,
      noDescription: 0,
      writtenDescription: 72,
      translationReview: 20,
      sourcePhotos: 14,
    });
  });

  it('only fills descriptions the printed menu leaves blank (ADR-018)', () => {
    const ids = new Set(m.products.map((p) => p.id));
    for (const id of Object.keys(writtenDescriptions)) expect(ids).toContain(id);
    for (const p of [
      ...breakfastProducts,
      ...quickProducts,
      ...mainsProducts,
      ...saladProducts,
      ...dessertProducts,
      ...drinkProducts,
      ...nargileProducts,
    ])
      if (p.description) expect(writtenDescriptions[p.id]).toBeUndefined();
  });
});
