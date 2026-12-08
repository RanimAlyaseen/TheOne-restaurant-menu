import { useEffect, type ReactNode } from 'react';
import { Icon } from '../../components/Icon';
import { MenuGate } from '../../components/MenuGate';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { safeExternalUrl } from '../../lib/url';

export function InfoPage() {
  return <MenuGate>{(menu) => <Info menu={menu} />}</MenuGate>;
}

function Row({
  icon,
  label,
  children,
}: {
  icon: 'pin' | 'phone' | 'clock';
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="py-4">
      <dt className="flex items-center gap-3 text-sm text-subtle">
        <Icon name={icon} className="size-5 shrink-0 text-brand-text" />
        {label}
      </dt>
      <dd className="mt-1 ps-8 text-cream">{children}</dd>
    </div>
  );
}

function Info({ menu }: { menu: MenuSnapshot }) {
  const { t, pick } = useI18n();
  const b = menu.branch;
  const pending = <span className="text-muted italic">{t('info.pending')}</span>;
  const mapsUrl = safeExternalUrl(b.mapsUrl);
  const reviewUrl = safeExternalUrl(b.googleReviewUrl);

  useEffect(() => {
    document.title = `${t('info.title')} · TheOne`;
  }, [t]);

  return (
    <div className="mx-auto max-w-2xl px-4 pt-6">
      <h1 className="font-display text-4xl font-extrabold tracking-tight">{t('info.title')}</h1>
      <p className="mt-1 text-muted">
        {b.restaurantName} · {pick(b.branchName)}, {b.city}
      </p>

      <dl className="mt-6 divide-y divide-line rounded-card border border-line px-4">
        <Row icon="pin" label={t('info.address')}>
          {b.address ?? pending}
        </Row>
        <Row icon="phone" label={t('info.phone')}>
          {b.phone ? (
            <a href={`tel:${b.phone.replace(/[^+\d]/g, '')}`} className="underline">
              {b.phone}
            </a>
          ) : (
            pending
          )}
        </Row>
        <Row icon="clock" label={t('info.hours')}>
          {b.openingHours ? pick(b.openingHours) : pending}
        </Row>
      </dl>
      {mapsUrl && (
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-12 items-center rounded-full bg-cream px-5 font-semibold text-ink"
        >
          {t('info.directions')}
        </a>
      )}

      <section aria-labelledby="review-h" className="mt-10 rounded-card border border-line p-5">
        <h2 id="review-h" className="flex items-center gap-2 font-display text-xl font-bold">
          <Icon name="star" className="size-5 text-amber" />
          {t('info.review.title')}
        </h2>
        <p className="mt-1 text-muted">{t('info.review.body')}</p>
        {reviewUrl ? (
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-12 items-center rounded-full border border-cream px-5 font-semibold"
          >
            {t('info.review.cta')}
          </a>
        ) : (
          <p className="mt-4">
            <button
              type="button"
              disabled
              aria-describedby="review-pending"
              className="min-h-12 cursor-not-allowed rounded-full border border-line px-5 font-semibold text-subtle"
            >
              {t('info.review.cta')}
            </button>
            <span id="review-pending" className="mt-2 block text-sm text-subtle">
              {t('info.review.pending')}
            </span>
          </p>
        )}
      </section>

      <section
        id="about"
        aria-labelledby="about-h"
        className="mt-10 scroll-mt-6 rounded-card bg-surface p-5"
      >
        <h2 id="about-h" className="font-display text-xl font-bold">
          {t('info.about.title')}
        </h2>
        <p className="mt-2 leading-relaxed text-muted">{t('concept.banner')}</p>
        <p className="mt-2 leading-relaxed text-muted">{t('info.about.body')}</p>
      </section>
    </div>
  );
}
