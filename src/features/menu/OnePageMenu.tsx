import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Icon } from '../../components/Icon';
import { MenuPhoto } from '../../components/MenuPhoto';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import type { GroupView } from '../../lib/menu';
import { livePromotions } from '../../lib/promotions';
import { ProductRow } from '../product/ProductRow';
import { coverFor } from './MenuIndex';

/**
 * Scroll so a section's title sits just under the sticky header and tabs
 * (whichever bars are showing at this width).
 */
export function scrollBelowBars(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  let bottom = 0;
  for (const bar of document.querySelectorAll<HTMLElement>('[data-sticky-bar]')) {
    const box = bar.getBoundingClientRect();
    if (box.height > 0) bottom = Math.max(bottom, box.bottom);
  }
  window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - bottom - 8 });
  target.querySelector<HTMLElement>('h2, h3')?.focus({ preventScroll: true });
}

function jump(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  history.replaceState(history.state, '', `#${id}`);
  scrollBelowBars(id);
}

/**
 * The menu on one scroll (Ranim, Dec 2026): every dish, group by group. Phones
 * get a sticky row of group tabs under the header, so the other groups are one
 * tap away (ADR-021); wide screens a sticky side menu. Both follow the scroll
 * and jump on tap.
 */
export function OnePageMenu({ menu, groups }: { menu: MenuSnapshot; groups: GroupView[] }) {
  const { locale, pick, t } = useI18n();
  const [active, setActive] = useState<string | null>(null);
  const tabsRef = useRef<HTMLUListElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);

  // A tap on the blurred area outside the drawer closes it (Esc does the same).
  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === drawer) drawer.close();
    };
    drawer.addEventListener('click', onBackdrop);
    return () => drawer.removeEventListener('click', onBackdrop);
  }, []);
  const groupOfSection = useMemo(() => {
    const map = new Map<string, string>();
    for (const g of groups) for (const s of g.sections) map.set(`m-${s.category.id}`, g.group.id);
    return map;
  }, [groups]);
  const activeGroup = (active && groupOfSection.get(active)) ?? groups[0]?.group.id;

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
    // A group's banner counts as its first section, so a jump to the group
    // marks it active even though the banner pushes the first section down.
    const els: [HTMLElement, string][] = [];
    for (const g of groups) {
      const first = g.sections[0];
      const banner = document.getElementById(`g-${g.group.id}`);
      if (banner && first) els.push([banner, `m-${first.category.id}`]);
      for (const sec of g.sections) {
        const el = document.getElementById(`m-${sec.category.id}`);
        if (el) els.push([el, el.id]);
      }
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = Math.min(window.innerHeight * 0.3, 220);
      let current: string | null = null;
      for (const [el, id] of els) if (el.getBoundingClientRect().top <= line) current = id;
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
    <div className="pattern pattern-soft lg:mt-8 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12 lg:px-6 xl:grid-cols-[17rem_minmax(0,1fr)]">
      {/* Phones and tablets: sticky section tabs under the header */}
      <nav
        aria-label={t('menu.sections')}
        data-sticky-bar
        className="sticky top-[var(--header-h,3.5rem)] z-20 border-b border-line bg-ink/95 backdrop-blur lg:hidden"
      >
        <div className="flex items-center">
          {/* ☰: every category in one list (Ranim, 10 Dec 2026, ADR-029) */}
          <button
            type="button"
            onClick={() => drawerRef.current?.showModal()}
            aria-haspopup="dialog"
            aria-label={t('menu.openGroups')}
            className="ms-3 grid size-10 shrink-0 place-items-center rounded-full border border-line text-cream hover:border-muted sm:ms-5"
          >
            <Icon name="list" className="size-5" />
          </button>
          <ul
            ref={tabsRef}
            className="scroller flex min-w-0 flex-1 gap-2 overflow-x-auto px-3 py-2.5 sm:px-4"
          >
            {groups.map((g) => {
              const id = `g-${g.group.id}`;
              const on = activeGroup === g.group.id;
              return (
                <li key={id} className="shrink-0">
                  <a
                    href={`#${id}`}
                    onClick={(e) => jump(e, id)}
                    aria-current={on ? 'location' : undefined}
                    className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-semibold whitespace-nowrap ${
                      on ? 'bg-brand text-white' : 'border border-line text-muted hover:text-cream'
                    }`}
                  >
                    <Icon name={g.group.icon} className="me-1.5 size-4 shrink-0" />
                    {pick(g.group.name)}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
      <dialog ref={drawerRef} aria-labelledby="groups-drawer-title" className="groups-drawer">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 id="groups-drawer-title" className="text-lg font-bold text-cream">
            {t('menu.openGroups')}
          </h2>
          <button
            type="button"
            onClick={() => drawerRef.current?.close()}
            aria-label={t('menu.closeGroups')}
            className="grid size-10 place-items-center rounded-full text-cream hover:text-brand-text"
          >
            <Icon name="close" className="size-5" />
          </button>
        </div>
        <ul className="px-3 py-2">
          {groups.map((g) => {
            const id = `g-${g.group.id}`;
            const on = activeGroup === g.group.id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={(e) => {
                    drawerRef.current?.close();
                    jump(e, id);
                  }}
                  aria-current={on ? 'location' : undefined}
                  className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-base font-semibold ${
                    on ? 'bg-brand text-white' : 'text-cream hover:bg-surface-2'
                  }`}
                >
                  <Icon name={g.group.icon} className="size-5 shrink-0" />
                  {pick(g.group.name)}
                </a>
              </li>
            );
          })}
        </ul>
      </dialog>

      {/* Wide screens: sticky side menu */}
      <aside className="sticky top-[calc(var(--header-h,3.5rem)+1.5rem)] hidden max-h-[calc(100vh-var(--header-h,3.5rem)-3rem)] self-start overflow-y-auto pb-6 lg:block">
        <nav aria-label={t('home.browse')}>
          <ol className="space-y-5">
            {groups.map((g) => (
              <li key={g.group.id}>
                <a
                  href={`#g-${g.group.id}`}
                  onClick={(e) => jump(e, `g-${g.group.id}`)}
                  aria-current={
                    g.sections.length === 1 && active === `m-${g.sections[0]!.category.id}`
                      ? 'location'
                      : undefined
                  }
                  className="tile-name block !text-xl text-cream hover:text-brand-text aria-[current=location]:text-brand-text"
                >
                  <Icon
                    name={g.group.icon}
                    className="me-2 inline size-5 align-[-0.15em] text-brand-text"
                  />
                  {pick(g.group.name)}
                </a>
                {g.sections.length > 1 && (
                  <ul className="mt-1.5 border-s border-line">
                    {g.sections.map((s) => {
                      const on = active === `m-${s.category.id}`;
                      return (
                        <li key={s.category.id}>
                          <a
                            href={`#m-${s.category.id}`}
                            onClick={(e) => jump(e, `m-${s.category.id}`)}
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
                )}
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
            {/* Each group opens like a chapter: a wide photo banner with its name (ADR-023). */}
            {(() => {
              const cover = coverFor(g);
              return (
                <div
                  className={`group-banner relative flex min-h-36 items-end overflow-hidden rounded-2xl p-4 sm:min-h-44 lg:min-h-52 lg:p-6 ${
                    cover ? 'bg-surface-2' : 'bg-brand'
                  }`}
                >
                  {cover && (
                    <>
                      <MenuPhoto
                        image={cover}
                        eager={gi === 0}
                        sizes="(min-width: 1024px) 60vw, 100vw"
                        decorative
                        className="!absolute inset-0"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                      />
                    </>
                  )}
                  <h2
                    id={`gh-${g.group.id}`}
                    tabIndex={-1}
                    className="tile-name relative min-w-0 !text-[clamp(2rem,3.4vw,3.25rem)] !leading-none text-white outline-none [overflow-wrap:anywhere]"
                  >
                    <span
                      aria-hidden="true"
                      className="mb-2 grid size-11 place-items-center rounded-full bg-brand text-white ring-2 ring-white/80"
                    >
                      <Icon name={g.group.icon} className="size-6" />
                    </span>
                    {pick(g.group.name)}
                  </h2>
                </div>
              );
            })()}
            {g.sections.map((s, si) => (
              <section
                key={s.category.id}
                id={`m-${s.category.id}`}
                aria-labelledby={`mh-${s.category.id}`}
                className={
                  g.sections.length > 1 ? 'mt-9 first-of-type:mt-6 lg:mt-10' : 'mt-4 lg:mt-5'
                }
              >
                {/* A group with one section already says its name in the h2. */}
                <h3
                  id={`mh-${s.category.id}`}
                  tabIndex={-1}
                  className={g.sections.length > 1 ? 'sec-title menu-sec outline-none' : 'sr-only'}
                >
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
