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
  // Only details the restaurant has confirmed; nothing for the rest (Ranim).
  const hasDetails = Boolean(b.address || b.phone || b.openingHours);
  const mapsUrl = safeExternalUrl(b.mapsUrl);
  const reviewUrl = safeExternalUrl(b.googleReviewUrl);

  useEffect(() => {
    document.title = `${t('info.title')} · TheOne`;
  }, [t]);

  return (
    <div className="mx-auto max-w-2xl px-4 pt-6">
      <h1 className="tile-name !text-[2.25rem]">{t('info.title')}</h1>
      <p className="mt-2 text-muted">
        {b.restaurantName} · {pick(b.branchName)}, {b.city}
      </p>

      {hasDetails && (
        <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface px-4">
          {b.address && (
            <Row icon="pin" label={t('info.address')}>
              {b.address}
            </Row>
          )}
          {b.phone && (
            <Row icon="phone" label={t('info.phone')}>
              <a href={`tel:${b.phone.replace(/[^+\d]/g, '')}`} className="underline">
                {b.phone}
              </a>
            </Row>
          )}
          {b.openingHours && (
            <Row icon="clock" label={t('info.hours')}>
              {pick(b.openingHours)}
            </Row>
          )}
        </dl>
      )}
      {mapsUrl && (
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="press mt-4 inline-flex min-h-12 items-center rounded-xl bg-cream px-5 font-semibold text-ink"
        >
          {t('info.directions')}
        </a>
      )}

      {reviewUrl && (
        <section
          aria-labelledby="review-h"
          className="mt-8 rounded-2xl border border-line bg-surface p-5"
        >
          <h2 id="review-h" className="sec-title">
            {t('info.review.title')}
          </h2>
          <p className="mt-2 text-muted">{t('info.review.body')}</p>
          <a
            href={reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-4 inline-flex min-h-12 items-center rounded-xl border border-cream px-5 font-semibold"
          >
            {t('info.review.cta')}
          </a>
        </section>
      )}

      <section
        id="about"
        aria-labelledby="about-h"
        className="mt-8 scroll-mt-6 rounded-2xl border border-line bg-surface p-5"
      >
        <h2 id="about-h" className="sec-title">
          {t('info.about.title')}
        </h2>
        <p className="mt-2 leading-relaxed text-muted">{t('concept.banner')}</p>
        <p className="mt-2 leading-relaxed text-muted">{t('info.about.body')}</p>
      </section>
    </div>
  );
}
