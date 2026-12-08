import { Link } from 'react-router';
import { MenuPhoto } from '../../components/MenuPhoto';
import { useI18n } from '../../i18n/context';
import { isDisplayable } from '../../lib/images';
import type { GroupView } from '../../lib/menu';
import { formatPrice, isValidPrice } from '../../lib/price';

/**
 * The seven groups as a compact two-column photo grid (Ranim's review, Dec 2026):
 * balanced, food first, most groups visible without scrolling on a phone.
 * An odd last group spans both columns so the grid ends cleanly.
 */
export function GroupTiles({ groups }: { groups: GroupView[] }) {
  const { locale, pick, t } = useI18n();

  const from = (g: GroupView) => {
    const amounts = g.sections
      .flatMap((s) => s.products)
      .map((p) => p.price)
      .filter(isValidPrice)
      .map((p) => p.amount);
    return amounts.length
      ? t('home.from', { price: formatPrice({ amount: Math.min(...amounts) }, locale) })
      : null;
  };

  return (
    <ul className="grid grid-cols-2 gap-2.5 px-4 sm:grid-cols-3 sm:gap-3 sm:px-6 lg:grid-cols-4">
      {groups.map((g, i) => {
        const wide = groups.length % 2 === 1 && i === groups.length - 1;
        const price = from(g);
        return (
          <li key={g.group.id} className={wide ? 'col-span-2 sm:col-span-1' : undefined}>
            <Link
              to={`/${locale}/menu/${g.group.id}`}
              className="group block h-full border border-line bg-surface transition-colors hover:border-muted"
            >
              {isDisplayable(g.group.image, 'group') ? (
                <MenuPhoto
                  image={g.group.image}
                  eager={i < 4}
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 31vw, 46vw"
                  label="tag"
                  className={`w-full ${wide ? 'aspect-[21/9] sm:aspect-[4/3]' : 'aspect-[4/3]'}`}
                />
              ) : (
                <span className="block aspect-[4/3] bg-surface-2" />
              )}
              <span className="block px-2.5 pt-2 pb-2.5">
                <span className="block text-[0.9375rem] leading-tight font-bold text-cream [overflow-wrap:break-word] group-hover:text-brand-text">
                  {pick(g.group.name)}
                </span>
                <span className="mt-1 block text-xs text-subtle">
                  {t('home.itemCount', { count: g.productCount })}
                  {price && (
                    <>
                      {' · '}
                      <span className="text-brand-text">{price}</span>
                    </>
                  )}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
