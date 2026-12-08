import { useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../../components/Icon';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { MenuPhoto } from '../../components/MenuPhoto';
import { isDisplayable } from '../../lib/images';
import { Link, useParams } from 'react-router';
import { MenuGate } from '../../components/MenuGate';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import type { GroupView } from '../../lib/menu';
import { livePromotions } from '../../lib/promotions';
import { ProductRow } from '../product/ProductRow';
import { NotFoundPage } from './NotFoundPage';

export function GroupPage() {
  return <MenuGate>{(menu, groups) => <Group menu={menu} groups={groups} />}</MenuGate>;
}

function Group({ menu, groups }: { menu: MenuSnapshot; groups: GroupView[] }) {
  const { groupId } = useParams();
  const { locale, pick, t } = useI18n();
  const view = groups.find((g) => g.group.id === groupId);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const chipsRef = useRef<HTMLUListElement>(null);
  const sheetRef = useRef<HTMLDialogElement>(null);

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

  useEffect(() => {
    if (view) document.title = `${pick(view.group.name)} · TheOne`;
  }, [view, pick]);

  // Scroll-spy: highlight the section currently near the top of the screen.
  useEffect(() => {
    if (!view || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-140px 0px -60% 0px' },
    );
    view.sections.forEach((s) => {
      const el = document.getElementById(s.category.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [view]);

  // Keep the active chip visible in the horizontal chip bar.
  useEffect(() => {
    if (!activeSection) return;
    const bar = chipsRef.current;
    const chip = bar?.querySelector<HTMLElement>(`[data-section="${activeSection}"]`);
    if (!bar || !chip) return;
    // Scroll only the chip bar horizontally. element.scrollIntoView() would also
    // move the page vertically because the bar is sticky (found by the e2e test).
    const barRect = bar.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const delta = chipRect.left + chipRect.width / 2 - (barRect.left + barRect.width / 2);
    bar.scrollBy({ left: delta, behavior: 'smooth' });
  }, [activeSection]);

  /**
   * Section chips scroll in-page without a history entry. A plain #hash link
   * makes the browser push an entry the router has no state for; React
   * Router then treats it as the first page visited and restores that page's
   * scroll position, so Firefox and WebKit jumped back up (found by CI). The
   * href stays for middle-click, copy link and no-JS.
   */
  const jumpToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    // Keep the router's history state; only the visible URL gets the hash.
    window.history.replaceState(window.history.state, '', `#${id}`);
    // `scroll-padding-top` on <html> keeps the heading clear of the sticky bar.
    target.scrollIntoView({ block: 'start' });
    setActiveSection(id);
    // Move keyboard and screen-reader focus to the section heading too.
    const heading = document.getElementById(`${id}-h`);
    if (heading) {
      if (!heading.hasAttribute('tabindex')) heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  };

  if (!view) return <NotFoundPage />;
  const current = activeSection ?? view.sections[0]?.category.id;

  return (
    <>
      <div className="sticky top-0 z-30 border-b border-line bg-ink/95 backdrop-blur supports-[backdrop-filter]:bg-ink/85 [@media(max-height:480px)]:static">
        <div className="mx-auto flex min-h-14 max-w-7xl flex-wrap items-center gap-x-1 ps-1 pe-2 sm:px-4">
          <Link
            to={`/${locale}`}
            className="grid size-11 shrink-0 place-items-center text-cream hover:text-brand-text"
          >
            <Icon name="back" className="size-6 rtl:rotate-180" />
            <span className="sr-only">{t('menu.backToMenu')}</span>
          </Link>
          <h1 className="tile-name min-w-0 flex-1 truncate !text-[1.5rem] !leading-tight">
            {pick(view.group.name)}
          </h1>
          <Link
            to={`/${locale}?focus=search`}
            className="hidden size-11 shrink-0 place-items-center text-muted hover:text-cream min-[340px]:grid"
            aria-label={t('home.searchLabel')}
          >
            <Icon name="search" className="size-5" />
          </Link>
          <LanguageSwitcher />
        </div>
        <nav aria-label={t('menu.sections')} className="mx-auto max-w-7xl">
          <ul
            ref={chipsRef}
            className="scroller flex gap-2 overflow-x-auto px-4 pt-1 pb-2.5 sm:px-6"
          >
            <li className="shrink-0">
              <button
                type="button"
                onClick={() => sheetRef.current?.showModal?.()}
                aria-haspopup="dialog"
                className="press inline-flex min-h-10 items-center gap-2 rounded-full bg-surface-2 px-4 text-sm font-semibold whitespace-nowrap text-cream hover:bg-line"
              >
                <Icon name="tag" className="size-4 text-brand-text" />
                {t('menu.allGroups')}
              </button>
            </li>
            {view.sections.length > 1 &&
              view.sections.map(({ category }) => {
                const active = category.id === current;
                return (
                  <li key={category.id} className="shrink-0">
                    <a
                      href={`#${category.id}`}
                      onClick={(e) => jumpToSection(e, category.id)}
                      data-section={category.id}
                      aria-current={active ? 'location' : undefined}
                      className={`press inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-semibold whitespace-nowrap ${
                        active
                          ? 'border-brand bg-brand text-white'
                          : 'border-line text-muted hover:border-muted hover:text-cream'
                      }`}
                    >
                      {pick(category.name)}
                    </a>
                  </li>
                );
              })}
          </ul>
        </nav>
      </div>

      {/* Tapping the dimmed backdrop closes the sheet; Escape and the close button
          are the keyboard paths (native <dialog>). */}
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={sheetRef}
        aria-labelledby="groups-sheet-h"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-[85dvh] w-full max-w-none rounded-t-3xl border-t border-line bg-surface p-0 text-cream backdrop:bg-black/60 sm:inset-x-auto sm:start-1/2 sm:bottom-6 sm:max-w-md sm:-translate-x-1/2 sm:rounded-3xl sm:border rtl:sm:translate-x-1/2"
      >
        <div className="px-4 pt-2 pb-6">
          <span aria-hidden="true" className="mx-auto mb-3 block h-1 w-10 rounded-full bg-line" />
          <div className="flex items-center justify-between">
            <h2 id="groups-sheet-h" className="sec-title">
              {t('menu.allGroups')}
            </h2>
            <button
              type="button"
              onClick={() => sheetRef.current?.close()}
              className="grid size-11 place-items-center text-muted hover:text-cream"
            >
              <Icon name="close" className="size-5" />
              <span className="sr-only">{t('menu.closeGroups')}</span>
            </button>
          </div>
          <nav aria-label={t('menu.groupNav')}>
            <ul className="mt-1">
              {groups.map(({ group }) => {
                const active = group.id === view.group.id;
                return (
                  <li key={group.id}>
                    <Link
                      to={`/${locale}/menu/${group.id}`}
                      onClick={() => sheetRef.current?.close()}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-15 items-center gap-3 border-b border-line text-base font-semibold ${
                        active ? 'text-brand-text' : 'text-cream hover:text-brand-text'
                      }`}
                    >
                      {isDisplayable(group.image, 'group') ? (
                        <MenuPhoto
                          image={group.image}
                          sizes="48px"
                          label="none"
                          className="size-12 shrink-0 rounded-xl"
                        />
                      ) : (
                        <span className="size-12 shrink-0 rounded-xl bg-surface-2" />
                      )}
                      {pick(group.name)}
                      <Icon name="chevron" className="ms-auto size-5 text-subtle rtl:rotate-180" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </dialog>

      <div className="mx-auto max-w-7xl">
        <div className="px-4 sm:px-6">
          {view.sections.map(({ category, products }) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-h`}
              className="pt-5 first:pt-3"
            >
              <div className="flex items-baseline gap-x-3 pb-2.5">
                <h2
                  id={`${category.id}-h`}
                  className="sec-title min-w-0 [overflow-wrap:break-word]"
                >
                  {pick(category.name)}
                </h2>
              </div>
              {category.note && <p className="mt-2 text-sm text-subtle">{pick(category.note)}</p>}
              <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2 md:gap-3">
                {products.map((p) => (
                  <ProductRow
                    key={p.id}
                    product={p}
                    promoLabel={promoLabelByProduct.get(p.id)}
                    hideMissingPrice={!!category.note}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
