import { Link } from 'react-router';
import { Icon } from '../../components/Icon';
import { MenuPhoto } from '../../components/MenuPhoto';
import type { MenuImage } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { isDisplayable } from '../../lib/images';
import type { GroupView, CategorySection } from '../../lib/menu';

/** The first fitting dish photo of a section, else the group's photo. */
function coverFor(section: CategorySection, group: GroupView): MenuImage | undefined {
  const dish = section.products.find((p) => isDisplayable(p.image, 'product'))?.image;
  if (dish) return dish;
  return isDisplayable(group.group.image, 'group') ? group.group.image : undefined;
}

/**
 * The whole menu at a glance (Ranim, Dec 2026): every group with all of its
 * sections as a swipeable row of photo cards, in menu order. A card opens the
 * group page at that section; "See all" opens the group from the top.
 */
export function MenuIndex({ groups }: { groups: GroupView[] }) {
  const { locale, pick, t } = useI18n();
  return (
    <div className="space-y-6">
      {groups.map((g, gi) => (
        <section key={g.group.id} aria-labelledby={`idx-${g.group.id}`}>
          <div className="flex items-center justify-between gap-3 px-4 sm:px-6">
            <h3 id={`idx-${g.group.id}`} className="sec-title">
              <Link to={`/${locale}/menu/${g.group.id}`} className="hover:text-brand-text">
                {pick(g.group.name)}
              </Link>
            </h3>
            <Link
              to={`/${locale}/menu/${g.group.id}`}
              className="inline-flex min-h-11 items-center gap-0.5 text-sm font-semibold text-brand-text hover:text-cream"
              aria-label={`${t('home.all')}: ${pick(g.group.name)}`}
            >
              {t('home.all')}
              <Icon name="chevron" className="size-4 rtl:rotate-180" />
            </Link>
          </div>
          {/* Phones swipe; wide screens show every section at once (no sideways scrolling with a mouse). */}
          <ul className="scroller mt-1 flex snap-x gap-2.5 overflow-x-auto scroll-ps-4 px-4 pb-1 sm:px-6 lg:flex-wrap lg:gap-4 lg:overflow-visible">
            {g.sections.map((s, si) => {
              const cover = coverFor(s, g);
              return (
                <li key={s.category.id} className="w-[8.25rem] shrink-0 snap-start sm:w-36 lg:w-44">
                  <Link
                    to={`/${locale}/menu/${g.group.id}#${s.category.id}`}
                    className="press group block"
                  >
                    {cover ? (
                      <MenuPhoto
                        image={cover}
                        sizes="(min-width: 1024px) 176px, (min-width: 640px) 144px, 132px"
                        // The first row is above the fold on phones and is the LCP.
                        eager={gi === 0 && si < 3}
                        label="tag"
                        labelAt="top"
                        decorative
                        className="aspect-square rounded-2xl border border-line"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <span className="block aspect-square rounded-2xl border border-line bg-surface-2" />
                    )}
                    <span
                      id={`idx-${s.category.id}`}
                      className="mt-1.5 block text-sm leading-tight font-semibold text-cream group-hover:text-brand-text"
                    >
                      {pick(s.category.name)}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
