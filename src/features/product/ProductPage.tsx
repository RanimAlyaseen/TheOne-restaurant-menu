import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Icon } from '../../components/Icon';
import { MenuGate } from '../../components/MenuGate';
import { PriceTag } from '../../components/PriceTag';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { MenuPhoto } from '../../components/MenuPhoto';
import { isDisplayable } from '../../lib/images';
import { safeExternalUrl } from '../../lib/url';
import { findCategory, findGroup, findProduct } from '../../lib/menu';
import { livePromotions } from '../../lib/promotions';
import { NotFoundPage } from '../menu/NotFoundPage';

export function ProductPage() {
  return <MenuGate>{(menu) => <ProductDetail menu={menu} />}</MenuGate>;
}

/**
 * Detail view adds what a list row can't: a large "show your waiter" card with
 * the Turkish menu name (useful for Arabic and English speakers), price status,
 * the source photo reference and allergen guidance.
 */
function ProductDetail({ menu }: { menu: MenuSnapshot }) {
  const { productId = '' } = useParams();
  const { locale, pick, t } = useI18n();
  const navigate = useNavigate();
  const product = findProduct(menu, productId);
  const category = product && findCategory(menu, product.categoryId);
  const group = category && findGroup(menu, category.groupId);

  useEffect(() => {
    if (product) document.title = `${pick(product.name)} · TheOne`;
  }, [product, pick]);

  if (!product || !category || !group) return <NotFoundPage />;

  const promos = livePromotions(menu.promotions, menu.branch.id).filter((p) =>
    p.productIds.includes(product.id),
  );
  const backHref = `/${locale}/menu/${group.id}#${category.id}`;

  return (
    <article className="mx-auto max-w-5xl px-4 pt-3 [--ticket-hole:var(--color-ink)] sm:px-6 md:grid md:grid-cols-2 md:gap-x-10">
      <nav
        aria-label={t('product.breadcrumb')}
        className="flex items-center gap-1 text-sm text-muted md:col-span-2"
      >
        <Link
          to={backHref}
          onClick={(e) => {
            // Prefer real history so the list restores its scroll position.
            if (window.history.state?.idx > 0) {
              e.preventDefault();
              navigate(-1);
            }
          }}
          className="inline-flex min-h-11 items-center gap-1 pe-3 font-semibold hover:text-cream"
        >
          <Icon name="back" className="size-5 rtl:rotate-180" />
          {t('product.back')}
        </Link>
        <span aria-hidden="true">·</span>
        <Link to={backHref} className="min-h-11 content-center hover:text-cream">
          {pick(group.name)} / {pick(category.name)}
        </Link>
      </nav>

      {isDisplayable(product.image, 'product') && (
        <MenuPhoto
          image={product.image}
          eager
          sizes="(min-width: 768px) 480px, 100vw"
          label="tag"
          className="-mx-4 mt-2 aspect-[4/3] sm:mx-0 sm:rounded-2xl md:mt-4"
        />
      )}
      <div>
        <header className="mt-5 md:mt-4">
          <h1 className="tile-name !text-[clamp(2rem,9vw,3rem)] !leading-[1.02]">
            {pick(product.name)}
          </h1>
          <div className="mt-4">
            <PriceTag price={product.price} size="lg" />
          </div>
        </header>

        {product.description ? (
          <p className="mt-5 text-base leading-relaxed text-muted">{pick(product.description)}</p>
        ) : (
          <p className="mt-5 text-base leading-relaxed text-subtle">{t('product.noDescription')}</p>
        )}
        {category.note && <p className="mt-3 text-sm text-subtle">{pick(category.note)}</p>}

        {promos.map((promo) => (
          <p key={promo.id} className="mt-5 border-s-4 border-brand bg-surface px-4 py-3 text-sm">
            <span className="font-semibold text-brand-text">
              {t('promo.label')}
              {promo.isExample && ` · ${t('promo.example')}`}:
            </span>{' '}
            {pick(promo.title)}
          </p>
        ))}

        <section aria-labelledby="waiter-h" className="slip mt-9 p-5" data-testid="show-waiter">
          <h2 id="waiter-h" className="kicker text-brand-strong">
            {t('product.showWaiter')}
          </h2>
          <p
            lang="tr"
            dir="ltr"
            className="mt-2 font-latin text-3xl leading-tight font-extrabold [font-stretch:80%]"
          >
            {product.name.tr}
          </p>
          <p className="mt-2 text-sm text-ink/70">{t('product.showWaiterHint')}</p>
        </section>

        <section aria-label={t('product.details')} className="mt-6 space-y-3 text-sm text-muted">
          <p className="flex gap-2">
            <Icon name="info" className="mt-0.5 size-4 shrink-0 text-amber" />
            {t('product.noAllergenInfo')}
          </p>
          {product.price?.origin === 'handwritten-sticker' && (
            <p className="flex gap-2">
              <Icon name="tag" className="mt-0.5 size-4 shrink-0 text-subtle" />
              {t('product.priceSticker')}
              {product.price.confidence === 'low' && ` · ${t('product.priceUnclear')}`}
            </p>
          )}
          {locale !== 'tr' && product.translationNeedsReview && (
            <p className="flex gap-2">
              <Icon name="globe" className="mt-0.5 size-4 shrink-0 text-subtle" />
              {t('product.translationReview')}
            </p>
          )}
          <p className="text-xs text-subtle">
            {t('product.source', { photo: product.source.photo })}
          </p>
          {isDisplayable(product.image, 'product') && product.image.isExample && (
            <p className="text-xs text-subtle">
              {t('image.example')} · {t('image.credit', { credit: product.image.credit })}
              {safeExternalUrl(product.image.sourceUrl) && (
                <>
                  {' · '}
                  <a
                    href={safeExternalUrl(product.image.sourceUrl)!}
                    rel="noopener noreferrer nofollow"
                    target="_blank"
                    className="underline underline-offset-2 hover:text-cream"
                  >
                    {t('image.source')}
                  </a>
                </>
              )}
              {product.image.licenseLabel && (
                <>
                  {' · '}
                  {safeExternalUrl(product.image.licenseUrl) ? (
                    <a
                      href={safeExternalUrl(product.image.licenseUrl)!}
                      rel="noopener noreferrer nofollow license"
                      target="_blank"
                      className="underline underline-offset-2 hover:text-cream"
                    >
                      {t('image.license', { license: product.image.licenseLabel })}
                    </a>
                  ) : (
                    t('image.license', { license: product.image.licenseLabel })
                  )}
                </>
              )}
            </p>
          )}
        </section>
      </div>
    </article>
  );
}
