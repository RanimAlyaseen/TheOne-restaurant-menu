import { Link } from 'react-router';
import type { MenuSnapshot, Promotion } from '../../domain/types';
import { Icon } from '../../components/Icon';
import { useI18n } from '../../i18n/context';

/** Compact campaign card. Example campaigns are always labelled as examples. */
export function PromoCard({ promo, menu }: { promo: Promotion; menu: MenuSnapshot }) {
  const { locale, pick, t } = useI18n();
  const products = promo.productIds
    .map((id) => menu.products.find((p) => p.id === id))
    .filter((p) => p !== undefined);

  return (
    <section
      aria-labelledby={`promo-${promo.id}`}
      className="relative overflow-hidden rounded-card border border-brand/50 bg-gradient-to-br from-brand-strong/35 to-surface p-5"
      data-testid="promo"
    >
      <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
        <span className="inline-flex items-center gap-1 text-brand-text">
          <Icon name="tag" className="size-4" /> {t('promo.label')}
        </span>
        {promo.isExample && (
          <span className="rounded-full border border-amber/70 px-2 py-0.5 text-amber">
            {t('promo.example')}
          </span>
        )}
      </p>
      <h2 id={`promo-${promo.id}`} className="mt-2 font-display text-2xl font-bold text-cream">
        {pick(promo.title)}
      </h2>
      <p className="mt-1 text-muted">{pick(promo.description)}</p>
      {products.length > 0 && (
        <p className="mt-3 text-sm text-muted">
          {t('promo.appliesTo')}:{' '}
          {products.map((p, i) => (
            <span key={p.id}>
              {i > 0 && ', '}
              <Link
                to={`/${locale}/item/${p.id}`}
                className="font-semibold text-cream underline underline-offset-2"
              >
                {pick(p.name)}
              </Link>
            </span>
          ))}
        </p>
      )}
      <p className="mt-3 text-xs text-subtle">{pick(promo.terms)}</p>
    </section>
  );
}
