import { useEffect } from 'react';
import { Navigate, useLocation, useParams } from 'react-router';
import { MenuGate } from '../../components/MenuGate';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import type { GroupView } from '../../lib/menu';
import { NotFoundPage } from './NotFoundPage';
import { OnePageMenu, scrollBelowBars } from './OnePageMenu';
import { BRAND_NAME } from '../../brand';

/** The whole menu on one scroll; opens at the section chosen on the landing page. */
export function MenuPage() {
  return <MenuGate>{(menu, groups) => <Menu menu={menu} groups={groups} />}</MenuGate>;
}

function Menu({ menu, groups }: { menu: MenuSnapshot; groups: GroupView[] }) {
  const { pick, t } = useI18n();
  const { hash } = useLocation();

  useEffect(() => {
    document.title = `${t('menu.backToMenu')} · ${BRAND_NAME} ${pick(menu.branch.branchName)}`;
  }, [menu, pick, t]);

  // Open at the chosen section, just under the header and the tabs.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    // Two frames: on a fresh page load, scroll restoration runs after the first
    // one and would otherwise put the page back at the top.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => scrollBelowBars(id));
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="glow">
      <div className="mx-auto max-w-7xl">
        <h1 className="sr-only">
          {BRAND_NAME} {pick(menu.branch.branchName)} — {t('menu.backToMenu')}
        </h1>
        <OnePageMenu menu={menu} groups={groups} />
      </div>
    </div>
  );
}

/** Old category links (/:lang/menu/:groupId) open the one-page menu at that group. */
/** Group ids from before ADR-021, so old links still land somewhere sensible. */
const OLD_GROUPS: Record<string, string> = {
  quick: 'starters',
  mains: 'chicken',
  drinks: 'hot-drinks',
};

export function GroupRedirect() {
  const { lang, groupId: raw } = useParams();
  const groupId = (raw && OLD_GROUPS[raw]) ?? raw;
  return (
    <MenuGate>
      {(_menu, groups) =>
        groups.some((g) => g.group.id === groupId) ? (
          <Navigate to={`/${lang}/menu#g-${groupId}`} replace />
        ) : (
          <NotFoundPage />
        )
      }
    </MenuGate>
  );
}
