import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { Icon } from '../../components/Icon';
import { MenuPhoto } from '../../components/MenuPhoto';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { isDisplayable } from '../../lib/images';
import type { GroupView } from '../../lib/menu';
import { livePromotions } from '../../lib/promotions';
import { ProductRow } from '../product/ProductRow';

/**
 * Wide screens read the menu like a printed menu, not a catalogue of tiles
 * (Ranim, 9 Dec 2026): a sticky table of contents on the side and every dish
 * on one page, group by group. Phones keep the swipeable index.
 */
export function DesktopMenu({ menu, groups }: { menu: MenuSnapshot; groups: GroupView[] }) {
  const { locale, pick, t } = useI18n();
  const [active, setActive] = useState<string | null>(null);

  const promoLabelByProduct = useMemo(() => {
    const map = new Map<string, string>();
    for (const promo of livePromotions(menu.promotions, menu.branch.id)) {
      const label = promo.isExample
        ? `${t('promo.label')} · ${t('promo.example')}`
        : t('promo.label');
      for (const id of promo.productIds) map.set(id, label);
    }
    return map;
  }, [menu, t]);

  // Scroll-spy: the active section is the last one whose top has passed the
  // upper third of the screen.
  useEffect(() => {
    const els = groups.flatMap((g) =>
      g.sections
        .map((sec) => document.getElementById(`m-${sec.category.id}`))
        .filter((el): el is HTMLElement => !!el),
    );
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [groups]);

  return (
    <div className="mt-10 grid grid-cols-[15rem_minmax(0,1fr)] gap-12 px-6 xl:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="sticky top-6 max-h-[calc(100vh-3rem)] self-start overflow-y-auto pb-6">
        <nav aria-label={t('home.browse')}>
          <ol className="space-y-5">
            {groups.map((g) => (
              <li key={g.group.id}>
                <a
                  href={`#g-${g.group.id}`}
                  className="tile-name block !text-xl text-cream hover:text-brand-text"
                >
                  {pick(g.group.name)}
                </a>
                <ul className="mt-1.5 border-s border-line">
                  {g.sections.map((s) => {
                    const on = active === `m-${s.category.id}`;
                    return (
                      <li key={s.category.id}>
                        <a
                          href={`#m-${s.category.id}`}
                          aria-current={on ? 'location' : undefined}
                          className={`-ms-px block border-s-2 py-1 ps-3 text-sm ${
                            on
                              ? 'border-brand font-semibold text-cream'
                              : 'border-transparent text-muted hover:text-cream'
                          }`}
                        >
                          {pick(s.category.name)}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </li>
            ))}
          </ol>
        </nav>
        <Link
          to={`/${locale}/info`}
          className="mt-8 inline-flex items-center gap-2 text-sm text-muted hover:text-cream"
        >
          <Icon name="pin" className="size-4 text-brand-text" />
          {t('home.info')}
        </Link>
      </aside>

      <div className="min-w-0 space-y-16 pb-10">
        {groups.map((g) => (
          <section
            key={g.group.id}
            id={`g-${g.group.id}`}
            aria-labelledby={`gh-${g.group.id}`}
            className="scroll-mt-6"
          >
            <div className="flex items-center gap-4 border-b border-line pb-4">
              {isDisplayable(g.group.image, 'group') && (
                <MenuPhoto
                  image={g.group.image}
                  sizes="64px"
                  label="none"
                  decorative
                  className="size-16 shrink-0 rounded-full border-2 border-brand"
                />
              )}
              <h2
                id={`gh-${g.group.id}`}
                className="tile-name !text-[clamp(2.25rem,3.4vw,3.25rem)] !leading-none"
              >
                {pick(g.group.name)}
              </h2>
            </div>
            {g.sections.map((s) => (
              <section
                key={s.category.id}
                id={`m-${s.category.id}`}
                aria-labelledby={`mh-${s.category.id}`}
                className="mt-7 scroll-mt-6"
              >
                <h3 id={`mh-${s.category.id}`} className="sec-title">
                  {pick(s.category.name)}
                </h3>
                {s.category.note && (
                  <p className="mt-2 text-sm text-subtle">{pick(s.category.note)}</p>
                )}
                <div className="mt-3 grid grid-cols-2 gap-3 2xl:grid-cols-3">
                  {s.products.map((p) => (
                    <ProductRow
                      key={p.id}
                      product={p}
                      promoLabel={promoLabelByProduct.get(p.id)}
                      hideMissingPrice={!!s.category.note}
                    />
                  ))}
                </div>
              </section>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
