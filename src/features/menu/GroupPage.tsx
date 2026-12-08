import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { MenuGate } from '../../components/MenuGate';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import type { GroupView } from '../../lib/menu';
import { livePromotions } from '../../lib/promotions';
import { ProductRow } from '../product/ProductRow';
import { MenuPhoto } from '../../components/MenuPhoto';
import { isDisplayable } from '../../lib/images';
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
        <nav aria-label={t('menu.groupNav')} className="mx-auto max-w-7xl">
          <ul className="scroller flex gap-1 overflow-x-auto px-2.5">
            {groups.map(({ group }) => {
              const active = group.id === view.group.id;
              return (
                <li key={group.id} className="shrink-0">
                  <Link
                    to={`/${locale}/menu/${group.id}`}
                    aria-current={active ? 'page' : undefined}
                    className={`kicker inline-flex min-h-11 items-center border-b-2 px-2.5 whitespace-nowrap transition-colors ${
                      active
                        ? 'border-brand text-cream'
                        : 'border-transparent text-muted hover:text-cream'
                    }`}
                  >
                    {pick(group.name)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        {view.sections.length > 1 && (
          <nav aria-label={t('menu.sections')} className="mx-auto max-w-7xl">
            <ul ref={chipsRef} className="scroller flex gap-1.5 overflow-x-auto px-4 py-2 sm:px-6">
              {view.sections.map(({ category }) => {
                const active = category.id === current;
                return (
                  <li key={category.id} className="shrink-0">
                    <a
                      href={`#${category.id}`}
                      onClick={(e) => jumpToSection(e, category.id)}
                      data-section={category.id}
                      aria-current={active ? 'location' : undefined}
                      className={`inline-flex min-h-10 items-center border px-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                        active
                          ? 'border-cream bg-cream text-ink'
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
        )}
      </div>

      <div className="mx-auto max-w-7xl">
        <header className="lg:grid lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-8 lg:px-6 lg:pt-8">
          {isDisplayable(view.group.image, 'group') && (
            <MenuPhoto
              image={view.group.image}
              labelAt="top"
              eager
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[16/9] w-full lg:order-2 lg:max-h-[380px]"
            />
          )}
          <div className="relative -mt-8 bg-ink px-4 pt-4 me-[12%] sm:px-6 lg:m-0 lg:p-0">
            <p className="index-n">
              {String(groups.findIndex((g) => g.group.id === view.group.id) + 1).padStart(2, '0')}
            </p>
            <h1 className="headline mt-2 text-[clamp(2.75rem,13vw,5.5rem)]">
              {pick(view.group.name)}
            </h1>
            <p className="mt-2 text-sm text-muted">
              {pick(view.group.hint)} · {t('home.itemCount', { count: view.productCount })}
            </p>
          </div>
        </header>

        <div className="px-4 sm:px-6">
          {view.sections.map(({ category, products }, i) => (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`${category.id}-h`}
              className="mt-10"
            >
              <div className="flex flex-wrap items-baseline gap-x-3 border-b-2 border-cream pb-2">
                <span className="index-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h2
                  id={`${category.id}-h`}
                  className="headline min-w-0 text-[clamp(1.75rem,7vw,2.5rem)] break-words"
                >
                  {pick(category.name)}
                </h2>
                <span className="ms-auto shrink-0 text-xs text-subtle">
                  {t('home.itemCount', { count: products.length })}
                </span>
              </div>
              {category.note && <p className="mt-2 text-sm text-subtle">{pick(category.note)}</p>}
              <div className="md:grid md:grid-cols-2 md:gap-x-10">
                {products.map((p) => (
                  <ProductRow key={p.id} product={p} promoLabel={promoLabelByProduct.get(p.id)} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
