import type { Promotion } from '../domain/types';

/** Local calendar date as YYYY-MM-DD, used for inclusive date-range checks. */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** A promotion is shown only if it is active and today is inside its date range. */
export function isPromotionLive(promo: Promotion, today: Date = new Date()): boolean {
  if (!promo.active) return false;
  const day = toIsoDate(today);
  if (promo.startsOn && day < promo.startsOn) return false;
  if (promo.endsOn && day > promo.endsOn) return false;
  return true;
}

export function livePromotions(promos: Promotion[], branchId: string, today?: Date): Promotion[] {
  return promos.filter((p) => p.branchId === branchId && isPromotionLive(p, today));
}
