import { useI18n } from '../i18n/context';

/** "Not available now", set by the restaurant in the admin panel (ADR-023). */
export function UnavailableBadge() {
  const { t } = useI18n();
  return (
    <span
      className="kicker inline-flex border border-line px-2 py-0.5 !text-[0.625rem] text-cream"
      data-testid="unavailable"
    >
      {t('product.unavailable')}
    </span>
  );
}
