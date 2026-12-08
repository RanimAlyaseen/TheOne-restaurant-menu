import { Link } from 'react-router';
import { MenuPhoto } from '../../components/MenuPhoto';
import { useI18n } from '../../i18n/context';
import { isDisplayable } from '../../lib/images';
import type { GroupView } from '../../lib/menu';
import { formatPrice, isValidPrice } from '../../lib/price';

const num = (i: number) => String(i + 1).padStart(2, '0');

/**
 * Seven entry points as a numbered editorial index: the first group leads with
 * a large photo, the rest are rows with a photo slice. Food first, little chrome.
 */
export function GroupTiles({ groups }: { groups: GroupView[] }) {
  const { locale, pick, t } = useI18n();
  const [lead, ...rest] = groups;
  if (!lead) return null;

  const meta = (g: GroupView) => {
    const amounts = g.sections
      .flatMap((s) => s.products)
      .map((p) => p.price)
      .filter(isValidPrice)
      .map((p) => p.amount);
    const count = t('home.itemCount', { count: g.productCount });
    if (!amounts.length) return count;
    const from = formatPrice({ amount: Math.min(...amounts) }, locale);
    return `${count} · ${t('home.from', { price: from })}`;
  };

  return (
    <div className="lg:grid lg:grid-cols-[1.35fr_1fr] lg:border-t lg:border-line">
      <Link
        to={`/${locale}/menu/${lead.group.id}`}
        className="group relative block lg:border-e lg:border-line"
      >
        {isDisplayable(lead.group.image, 'group') ? (
          <MenuPhoto
            image={lead.group.image}
            labelAt="top"
            eager
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/3] max-h-[56vh] w-full lg:aspect-auto lg:h-[min(52vh,520px)]"
          />
        ) : (
          <div className="aspect-[4/3] bg-surface-2" />
        )}
        <span className="relative -mt-9 block bg-ink px-4 pt-3.5 pb-3 me-[18%] sm:px-6">
          <span className="index-n">01</span>
          <span className="headline mt-1.5 block text-[clamp(3rem,15vw,6rem)] text-cream group-hover:text-brand-text">
            {pick(lead.group.name)}
          </span>
          <span className="mt-1 block text-sm text-muted">{pick(lead.group.hint)}</span>
          <span className="mt-0.5 block text-xs text-subtle">{meta(lead)}</span>
        </span>
      </Link>

      <ol className="mt-2 border-t border-line lg:mt-0 lg:border-t-0">
        {rest.map((g, i) => (
          <li key={g.group.id}>
            <Link
              to={`/${locale}/menu/${g.group.id}`}
              className="group grid min-h-28 grid-cols-[2.25rem_1fr_36%] items-center gap-2.5 border-b border-line ps-4 sm:ps-6"
            >
              <span className="index-n">{num(i + 1)}</span>
              <span className="min-w-0 py-3">
                <span className="headline block text-[clamp(1.75rem,8.4vw,2.75rem)] text-cream group-hover:text-brand-text lg:text-[2.5rem]">
                  {pick(g.group.name)}
                </span>
                <span className="mt-1 block text-[0.8125rem] text-subtle">{meta(g)}</span>
              </span>
              {isDisplayable(g.group.image, 'group') ? (
                <MenuPhoto
                  image={g.group.image}
                  sizes="(min-width: 1024px) 15vw, 36vw"
                  label="tag"
                  className="h-full min-h-28"
                />
              ) : (
                <span className="h-full bg-surface-2" />
              )}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
