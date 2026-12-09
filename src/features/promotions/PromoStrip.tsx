import { Link } from 'react-router';
import { MenuPhoto } from '../../components/MenuPhoto';
import { PriceTag } from '../../components/PriceTag';
import type { MenuSnapshot, Product, Promotion } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { isDisplayable } from '../../lib/images';

/**
 * First thing on the home page: live campaigns and items the restaurant marks
 * as new, as one swipeable row. Nothing is shown when there are neither; we
 * never fill it with invented offers. Example campaigns carry an "Example" stamp.
 */
export function PromoStrip({
  promos,
  fresh,
  menu,
}: {
  promos: Promotion[];
  fresh: Product[];
  menu: MenuSnapshot;
}) {
  const { locale, pick, t } = useI18n();
  if (promos.length === 0 && fresh.length === 0) return null;
  const single = promos.length + fresh.length === 1;

  return (
    <section aria-labelledby="campaigns-h" className="mt-5">
      <h2 id="campaigns-h" className="sec-title px-4 sm:px-6">
        {promos.length > 0 ? t('home.campaigns') : t('home.new')}
      </h2>
      <ul className="scroller mt-2.5 flex snap-x gap-2.5 overflow-x-auto scroll-ps-4 px-4 sm:px-6">
        {promos.map((promo, pi) => {
          const items = promo.productIds
            .map((id) => menu.products.find((p) => p.id === id))
            .filter((p) => p !== undefined);
          const photo = items.find((p) => isDisplayable(p.image, 'product'))?.image;
          return (
            <li
              key={promo.id}
              className={`shrink-0 snap-start ${single ? 'w-full sm:w-[26rem]' : 'w-[18.5rem]'}`}
              data-testid="promo"
            >
              <article
                aria-labelledby={`promo-${promo.id}`}
                className="relative flex h-full gap-3 overflow-hidden rounded-2xl bg-brand-strong p-4 text-white"
              >
                <span
                  aria-hidden="true"
                  className="absolute -end-8 -top-10 size-36 rounded-full bg-brand/60 blur-2xl"
                />
                <div className="relative min-w-0 flex-1">
                  <p className="flex flex-wrap items-center gap-1.5">
                    <span className="kicker rounded-md bg-ink px-1.5 py-0.5 !text-[0.625rem] text-cream">
                      {t('promo.label')}
                    </span>
                    {promo.isExample && (
                      <span className="kicker rounded-md border border-white/80 px-1.5 py-px !text-[0.625rem]">
                        {t('promo.example')}
                      </span>
                    )}
                  </p>
                  <h3 id={`promo-${promo.id}`} className="tile-name mt-2 !text-[1.625rem]">
                    {pick(promo.title)}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/90">
                    {pick(promo.description)}
                  </p>
                  {items.length > 0 && (
                    <p className="mt-2 text-xs">
                      {t('promo.appliesTo')}:{' '}
                      {items.map((p, i) => (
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
                  <p className="mt-2 text-[0.6875rem] text-white/80">{pick(promo.terms)}</p>
                </div>
                {photo && (
                  <MenuPhoto
                    image={photo}
                    sizes="96px"
                    eager={pi === 0}
                    label="tag"
                    className="relative size-24 shrink-0 self-center rounded-xl"
                  />
                )}
              </article>
            </li>
          );
        })}
        {fresh.map((p) => (
          <li key={p.id} className="w-[11rem] shrink-0 snap-start">
            <Link
              to={`/${locale}/item/${p.id}`}
              className="press group block overflow-hidden rounded-2xl border border-line bg-surface"
            >
              {isDisplayable(p.image, 'product') ? (
                <MenuPhoto
                  image={p.image}
                  sizes="176px"
                  label="tag"
                  labelAt="top"
                  className="aspect-[4/3]"
                />
              ) : (
                <span className="block aspect-[4/3] bg-surface-2" />
              )}
              <span className="block p-2.5">
                <span className="kicker rounded-md bg-brand px-1.5 py-0.5 !text-[0.625rem] text-white">
                  {t('home.new')}
                </span>
                <span className="mt-1.5 block text-sm leading-tight font-bold text-cream">
                  {pick(p.name)}
                </span>
                <span className="mt-2 block">
                  <PriceTag price={p.price} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
