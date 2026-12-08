import { Link } from 'react-router';
import { Icon } from '../../components/Icon';
import { useI18n } from '../../i18n/context';
import type { GroupView } from '../../lib/menu';
import { isDisplayable } from '../../lib/images';
import { MenuPhoto } from '../../components/MenuPhoto';

/** Seven large, scannable entry points instead of thirty printed sections. */
export function GroupTiles({ groups }: { groups: GroupView[] }) {
  const { locale, pick, t } = useI18n();
  return (
    <ul className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-3">
      {groups.map(({ group, productCount }) => (
        <li key={group.id}>
          <Link
            to={`/${locale}/menu/${group.id}`}
            className="group flex h-full min-h-24 flex-wrap items-center gap-4 rounded-card border border-line bg-surface p-4 transition-colors hover:border-cream/60 hover:bg-surface-2"
          >
            {isDisplayable(group.image, 'group') && (
              <MenuPhoto
                image={group.image}
                className="-mx-4 -mt-4 mb-0 aspect-[16/9] w-[calc(100%+2rem)] rounded-t-card"
              />
            )}
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-brand-text ring-1 ring-line group-hover:ring-brand">
              <Icon name={group.icon} className="size-7" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="font-display text-xl font-bold text-cream">
                  {pick(group.name)}
                </span>
                <span className="shrink-0 text-xs text-subtle">
                  {t('home.itemCount', { count: productCount })}
                </span>
              </span>
              <span className="mt-0.5 block text-sm leading-snug text-muted">
                {pick(group.hint)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
