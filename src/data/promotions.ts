import type { Promotion } from '../domain/types';

/**
 * Preview-only example. It illustrates how a campaign will look; it is NOT a
 * confirmed offer and is always rendered with an "Example" label.
 */
export const promotions: Promotion[] = [
  {
    id: 'example-waffle-tea',
    branchId: 'demo',
    isExample: true,
    active: true,
    startsOn: null,
    endsOn: null,
    productIds: ['waffle', 'demleme-bardak-cay'],
    title: {
      tr: 'Waffle alana çay bizden',
      en: 'Free tea with your waffle',
      ar: 'شاي مجاني مع الوافل',
    },
    description: {
      tr: 'Bir waffle siparişinize bir bardak demleme çay eşlik etsin.',
      en: 'Enjoy a glass of brewed tea alongside any waffle.',
      ar: 'استمتع بكأس من الشاي المخمّر مع أي طلب وافل.',
    },
    terms: {
      tr: 'Bu, önizleme için hazırlanmış örnek bir kampanyadır ve şu anda geçerli değildir.',
      en: 'This is an example campaign for the preview and is not currently on offer.',
      ar: 'هذا عرض توضيحي لأغراض المعاينة وليس متاحاً حالياً.',
    },
  },
];
