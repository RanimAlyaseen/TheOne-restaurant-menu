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
 * The landing page's choices (Ranim, 10 Dec 2026): every section as a square
 * photo card, grouped and in menu order. A card opens the one-page menu at
 * that section.
 */
export function MenuIndex({ groups }: { groups: GroupView[] }) {
  const { locale, pick } = useI18n();
  let rank = 0;
  return (
    <div className="space-y-7">
      {groups.map((g) => (
        <section key={g.group.id} aria-labelledby={`idx-${g.group.id}`} className="px-4 sm:px-6">
          <h3 id={`idx-${g.group.id}`} className="sec-title">
            {pick(g.group.name)}
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-3 min-[560px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {g.sections.map((s) => {
              const cover = coverFor(s, g);
              const eager = rank++ < 4; // first row on a phone is the largest paint
              return (
                <li key={s.category.id}>
                  <Link
                    to={`/${locale}/menu#m-${s.category.id}`}
                    className="press group relative block aspect-square overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-lg shadow-black/30"
                  >
                    {cover ? (
                      <MenuPhoto
                        image={cover}
                        eager={eager}
                        sizes="(min-width: 1280px) 200px, (min-width: 768px) 25vw, (min-width: 560px) 33vw, 50vw"
                        label="tag"
                        labelAt="top"
                        decorative
                        className="absolute inset-0"
                        imgClassName="transition-transform duration-500 group-hover:scale-[1.05]"
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 grid place-items-center text-brand-text"
                      >
                        <Icon name={g.group.icon} className="size-12" />
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
                    />
                    <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
                      <span className="tile-name !text-[1.125rem] !leading-[1.05] text-white">
                        {pick(s.category.name)}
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
        </section>
      ))}
    </div>
  );
}
