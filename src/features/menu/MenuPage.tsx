import { useEffect } from 'react';
import { Navigate, useLocation, useParams } from 'react-router';
import { MenuGate } from '../../components/MenuGate';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import type { GroupView } from '../../lib/menu';
import { NotFoundPage } from './NotFoundPage';
import { OnePageMenu, scrollBelowBars } from './OnePageMenu';

/** The whole menu on one scroll; opens at the section chosen on the landing page. */
export function MenuPage() {
  return <MenuGate>{(menu, groups) => <Menu menu={menu} groups={groups} />}</MenuGate>;
}

function Menu({ menu, groups }: { menu: MenuSnapshot; groups: GroupView[] }) {
  const { pick, t } = useI18n();
  const { hash } = useLocation();

  useEffect(() => {
    document.title = `${t('menu.backToMenu')} · TheOne ${pick(menu.branch.branchName)}`;
  }, [menu, pick, t]);

  // Open at the chosen section, just under the header and the tabs.
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const frame = requestAnimationFrame(() => scrollBelowBars(id));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <div className="glow">
      <div className="mx-auto max-w-7xl">
        <h1 className="sr-only">
          TheOne {pick(menu.branch.branchName)} — {t('menu.backToMenu')}
        </h1>
        <OnePageMenu menu={menu} groups={groups} />
      </div>
    </div>
  );
}

/** Old category links (/:lang/menu/:groupId) open the one-page menu at that group. */
export function GroupRedirect() {
  const { lang, groupId } = useParams();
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
