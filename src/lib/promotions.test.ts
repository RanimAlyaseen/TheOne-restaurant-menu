import { describe, expect, it } from 'vitest';
import type { Promotion } from '../domain/types';
import { isPromotionLive, livePromotions } from './promotions';

const base: Promotion = {
  id: 'p',
  branchId: 'demo',
  isExample: false,
  active: true,
  startsOn: '2026-12-01',
  endsOn: '2026-12-31',
  productIds: [],
  title: { tr: 'a', en: 'a', ar: 'a' },
  description: { tr: 'a', en: 'a', ar: 'a' },
  terms: { tr: 'a', en: 'a', ar: 'a' },
};
const day = (iso: string) => new Date(`${iso}T12:00:00`);

describe('isPromotionLive', () => {
  it('is live inside an inclusive date range', () => {
    expect(isPromotionLive(base, day('2026-12-01'))).toBe(true);
    expect(isPromotionLive(base, day('2026-12-31'))).toBe(true);
  });
  it('is not live before the start or after the end (expired)', () => {
    expect(isPromotionLive(base, day('2026-11-30'))).toBe(false);
    expect(isPromotionLive(base, day('2027-01-01'))).toBe(false);
  });
  it('is never live when inactive', () => {
    expect(isPromotionLive({ ...base, active: false }, day('2026-12-10'))).toBe(false);
  });
  it('treats null dates as open-ended', () => {
    expect(isPromotionLive({ ...base, startsOn: null, endsOn: null }, day('2030-01-01'))).toBe(
      true,
    );
  });
});

describe('livePromotions', () => {
  it('filters by branch', () => {
    const list = [base, { ...base, id: 'q', branchId: 'other' }];
    expect(livePromotions(list, 'demo', day('2026-12-10')).map((p) => p.id)).toEqual(['p']);
  });
});
