import { Link } from 'react-router';
import type { MenuSnapshot, Promotion } from '../../domain/types';
import { useI18n } from '../../i18n/context';

/** A red campaign slab. Example campaigns are always stamped as examples. */
export function PromoCard({ promo, menu }: { promo: Promotion; menu: MenuSnapshot }) {
  const { locale, pick, t } = useI18n();
  const products = promo.productIds
    .map((id) => menu.products.find((p) => p.id === id))
    .filter((p) => p !== undefined);

  return (
    <section
      aria-labelledby={`promo-${promo.id}`}
      className="bg-brand-strong p-5 text-white"
      data-testid="promo"
    >
      <p className="flex flex-wrap items-center gap-2">
        <span className="kicker bg-ink px-2 py-1 text-cream">{t('promo.label')}</span>
        {promo.isExample && (
          <span className="kicker border border-white/80 px-2 py-0.5 text-white">
            {t('promo.example')}
          </span>
        )}
      </p>
      <h2 id={`promo-${promo.id}`} className="headline mt-3 text-[clamp(2rem,9vw,3rem)]">
        {pick(promo.title)}
      </h2>
      <p className="mt-2">{pick(promo.description)}</p>
      {products.length > 0 && (
        <p className="mt-3 text-sm">
          {t('promo.appliesTo')}:{' '}
          {products.map((p, i) => (
            <span key={p.id}>
              {i > 0 && ', '}
              <Link
                to={`/${locale}/item/${p.id}`}
                className="font-semibold underline underline-offset-2"
              >
                {pick(p.name)}
              </Link>
            </span>
          ))}
        </p>
      )}
      <p className="mt-3 text-xs text-white/90">{pick(promo.terms)}</p>
    </section>
  );
}
