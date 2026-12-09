import { useEffect, useMemo, useRef, useState } from 'react';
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
 * The home page reads like a printed menu, not a catalogue of tiles (Ranim,
 * 9 Dec 2026): every dish on one page, group by group. Phones get a sticky row
 * of group tabs; wide screens a sticky side menu with every section. Both
 * follow the scroll.
 */
/** Phone tabs: land the group title just under the sticky tab bar. */
function jumpBelowTabs(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  const target = document.getElementById(id);
  const bar = e.currentTarget.closest('nav');
  if (!target || !bar) return;
  e.preventDefault();
  const top = target.getBoundingClientRect().top + window.scrollY - bar.offsetHeight - 8;
  window.scrollTo({ top });
  history.replaceState(history.state, '', `#${id}`);
  target.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
}

export function OnePageMenu({ menu, groups }: { menu: MenuSnapshot; groups: GroupView[] }) {
  const { locale, pick, t } = useI18n();
  const [active, setActive] = useState<string | null>(null);
  const tabsRef = useRef<HTMLUListElement>(null);
  const [activeGroup, setActiveGroup] = useState(groups[0]?.group.id);

  // Keep the active phone tab visible in its row.
  useEffect(() => {
    // Scroll only the tab row: scrollIntoView would also move the page.
    const row = tabsRef.current;
    const tab = row?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!row || !tab) return;
    const rowBox = row.getBoundingClientRect();
    const tabBox = tab.getBoundingClientRect();
    row.scrollBy?.({
      left: tabBox.left + tabBox.width / 2 - (rowBox.left + rowBox.width / 2),
      behavior: 'smooth',
    });
  }, [activeGroup]);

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
    const groupEls = groups
      .map((g) => document.getElementById(`g-${g.group.id}`))
      .filter((el): el is HTMLElement => !!el);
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
      // Phone tabs: the group whose title has reached the tab bar.
      let group = groups[0]?.group.id;
      for (const el of groupEls) if (el.getBoundingClientRect().top <= 160) group = el.id.slice(2);
      setActiveGroup(group);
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
    <div className="mt-6 lg:mt-10 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12 lg:px-6 xl:grid-cols-[17rem_minmax(0,1fr)]">
      {/* Phones: sticky group tabs */}
      <nav
        aria-label={t('menu.allGroups')}
        className="sticky top-0 z-20 border-b border-line bg-ink/95 backdrop-blur lg:hidden"
      >
        <ul ref={tabsRef} className="scroller flex gap-2 overflow-x-auto px-4 py-2.5 sm:px-6">
          {groups.map((g) => {
            const on = activeGroup === g.group.id;
            return (
              <li key={g.group.id} className="shrink-0">
                <a
                  href={`#g-${g.group.id}`}
                  onClick={(e) => jumpBelowTabs(e, `g-${g.group.id}`)}
                  aria-current={on ? 'location' : undefined}
                  className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold ${
                    on ? 'bg-brand text-white' : 'border border-line text-muted hover:text-cream'
                  }`}
                >
                  {pick(g.group.name)}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Wide screens: sticky side menu */}
      <aside className="sticky top-6 hidden max-h-[calc(100vh-3rem)] self-start overflow-y-auto pb-6 lg:block">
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

      <div className="min-w-0 space-y-12 px-4 pt-6 pb-10 sm:px-6 lg:space-y-16 lg:px-0 lg:pt-0">
        {groups.map((g, gi) => (
          <section key={g.group.id} id={`g-${g.group.id}`} aria-labelledby={`gh-${g.group.id}`}>
            <div className="flex items-center gap-3 border-b border-line pb-3 lg:gap-4 lg:pb-4">
              {isDisplayable(g.group.image, 'group') && (
                <MenuPhoto
                  image={g.group.image}
                  sizes="64px"
                  label="none"
                  decorative
                  className="size-12 shrink-0 rounded-full border-2 border-brand lg:size-16"
                />
              )}
              <h2
                id={`gh-${g.group.id}`}
                tabIndex={-1}
                className="tile-name !text-[clamp(2rem,3.4vw,3.25rem)] !leading-none outline-none"
              >
                {pick(g.group.name)}
              </h2>
            </div>
            {g.sections.map((s, si) => (
              <section
                key={s.category.id}
                id={`m-${s.category.id}`}
                aria-labelledby={`mh-${s.category.id}`}
                className="mt-6 lg:mt-7"
              >
                <h3 id={`mh-${s.category.id}`} className="sec-title">
                  {pick(s.category.name)}
                </h3>
                {s.category.note && (
                  <p className="mt-2 text-sm text-subtle">{pick(s.category.note)}</p>
                )}
                <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2 lg:gap-3 2xl:grid-cols-3">
                  {s.products.map((p, pi) => (
                    <ProductRow
                      eagerPhoto={gi === 0 && si === 0 && pi < 2}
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
