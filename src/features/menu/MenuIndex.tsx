import { Link } from 'react-router';
import { Icon } from '../../components/Icon';
import { MenuPhoto } from '../../components/MenuPhoto';
import type { MenuImage } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { isDisplayable } from '../../lib/images';
import type { GroupView } from '../../lib/menu';

/** The group's own photo if it fits, else its first fitting dish photo. */
export function coverFor(g: GroupView): MenuImage | undefined {
  if (isDisplayable(g.group.image, 'group')) return g.group.image;
  for (const s of g.sections) {
    const dish = s.products.find((p) => isDisplayable(p.image, 'product'))?.image;
    if (dish) return dish;
  }
  return undefined;
}

/**
 * The landing page's choices (Ranim, 10 Dec 2026, ADR-021): one big square
 * photo card per group, in menu order. A card opens the one-page menu at that
 * group; the tabs there show the other groups.
 */
export function MenuIndex({ groups }: { groups: GroupView[] }) {
  const { locale, pick } = useI18n();
  return (
    <ul className="stagger grid grid-cols-2 gap-3 px-4 sm:gap-4 sm:px-6 md:grid-cols-3 lg:grid-cols-4">
      {groups.map((g, i) => {
        const cover = coverFor(g);
        return (
          <li key={g.group.id} className="fade-up">
            <Link
              to={`/${locale}/menu#g-${g.group.id}`}
              className="tile-card press group relative block aspect-square overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-lg shadow-black/30"
            >
              {cover ? (
                <MenuPhoto
                  image={cover}
                  eager={i < 4}
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  label="tag"
                  labelAt="top"
                  decorative
                  className="!absolute inset-0"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.05]"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 grid place-items-center text-brand-text"
                >
                  <Icon name={g.group.icon} className="size-14" />
                </span>
              )}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black from-15% via-black/70 via-45% to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
                <span className="tile-name !text-[1.25rem] !leading-[1.05] text-white sm:!text-2xl">
                  {pick(g.group.name)}
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-white"
                >
                  <Icon name="chevron" className="size-4 rtl:rotate-180" />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
