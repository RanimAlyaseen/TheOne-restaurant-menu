import type { Category, CategoryGroup } from '../domain/types';

/**
 * Digital information architecture.
 * The printed menu has ~30 sections spread over 15 pages. Here they are grouped
 * into 7 top-level groups so customers make one obvious choice first.
 * See docs/UX-STRATEGY.md §Information architecture for the mapping rationale.
 */
export const groups: CategoryGroup[] = [
  {
    id: 'breakfast',
    order: 1,
    icon: 'breakfast',
    name: { tr: 'Kahvaltı', en: 'Breakfast', ar: 'الفطور' },
    hint: {
      tr: 'Tabaklar, yumurta, menemen, tost, gözleme',
      en: 'Plates, eggs, menemen, toasties, gözleme',
      ar: 'أطباق، بيض، منمن، توست، غوزلمة',
    },
  },
  {
    id: 'mains',
    order: 3,
    icon: 'mains',
    name: { tr: 'Ana Yemekler', en: 'Main Dishes', ar: 'الأطباق الرئيسية' },
    hint: {
      tr: 'Et, tavuk, makarna, pizza, pide',
      en: 'Steak & grill, chicken, pasta, pizza, pide',
      ar: 'لحوم ومشاوي، دجاج، معكرونة، بيتزا، بيده',
    },
  },
  {
    id: 'quick',
    order: 2,
    icon: 'quick',
    name: { tr: 'Atıştırmalıklar', en: 'Quick Bites', ar: 'وجبات سريعة' },
    hint: {
      tr: 'Başlangıç, burger, sandviç, wrap, fajita',
      en: 'Starters, burgers, sandwiches, wraps, fajitas',
      ar: 'مقبلات، برغر، سندويشات، راب، فاهيتا',
    },
  },
  {
    id: 'salads',
    order: 4,
    icon: 'salad',
    name: { tr: 'Salatalar', en: 'Salads', ar: 'السلطات' },
    hint: {
      tr: 'Hafif ve doyurucu salatalar',
      en: 'Light and filling salads',
      ar: 'سلطات خفيفة ومشبعة',
    },
  },
  {
    id: 'desserts',
    order: 5,
    icon: 'dessert',
    name: { tr: 'Tatlılar', en: 'Desserts', ar: 'الحلويات' },
    hint: {
      tr: 'Pasta, waffle, dondurma, meyve',
      en: 'Cakes, waffles, ice cream, fruit',
      ar: 'كيك، وافل، آيس كريم، فواكه',
    },
  },
  {
    id: 'drinks',
    order: 6,
    icon: 'drinks',
    name: { tr: 'İçecekler', en: 'Drinks', ar: 'المشروبات' },
    hint: {
      tr: 'Çay, Türk kahvesi, kahve, sıcak çikolata',
      en: 'Tea, Turkish coffee, coffee, hot chocolate',
      ar: 'شاي، قهوة تركية، قهوة، شوكولاتة ساخنة',
    },
  },
  {
    id: 'nargile',
    order: 7,
    icon: 'nargile',
    name: { tr: 'Nargile', en: 'Hookah', ar: 'الأرجيلة' },
    hint: {
      tr: 'Aroma seçenekleri',
      en: 'Flavour options',
      ar: 'خيارات النكهات',
    },
  },
];

const t = (tr: string, en: string, ar: string) => ({ tr, en, ar });

export const categories: Category[] = [
  // Breakfast
  {
    id: 'breakfast-plates',
    groupId: 'breakfast',
    order: 1,
    name: t('Kahvaltı Tabakları', 'Breakfast Plates', 'أطباق الفطور'),
  },
  {
    id: 'eggs',
    groupId: 'breakfast',
    order: 2,
    name: t('Omlet, Yumurta & Menemen', 'Omelettes, Eggs & Menemen', 'أومليت وبيض ومنمن'),
  },
  {
    id: 'toast',
    groupId: 'breakfast',
    order: 3,
    name: t('Tost', 'Toasties', 'توست'),
    note: t(
      'Tostlar Akdeniz yeşilliği ve parmak patates ile servis edilir.',
      'Toasties are served with Mediterranean greens and fries.',
      'يقدَّم التوست مع خضار متوسطية وبطاطا مقلية.',
    ),
  },
  {
    id: 'gozleme',
    groupId: 'breakfast',
    order: 4,
    name: t('Gözleme', 'Gözleme', 'غوزلمة'),
    note: t(
      'Gözlemeler Akdeniz yeşilliği ve parmak patates ile servis edilir.',
      'Gözleme is served with Mediterranean greens and fries.',
      'تقدَّم الغوزلمة مع خضار متوسطية وبطاطا مقلية.',
    ),
  },
  // Mains
  {
    id: 'beef',
    groupId: 'mains',
    order: 1,
    name: t('Kırmızı Et & Izgara', 'Steak & Grill', 'لحم أحمر ومشاوي'),
  },
  { id: 'chicken', groupId: 'mains', order: 2, name: t('Tavuk', 'Chicken', 'دجاج') },
  {
    id: 'pasta',
    groupId: 'mains',
    order: 3,
    name: t('Makarna & Mantı', 'Pasta & Mantı', 'معكرونة ومانتي'),
  },
  { id: 'noodle', groupId: 'mains', order: 4, name: t('Noodle', 'Noodles', 'نودلز') },
  { id: 'pizza', groupId: 'mains', order: 5, name: t('Pizza', 'Pizza', 'بيتزا') },
  {
    id: 'pide',
    groupId: 'mains',
    order: 6,
    name: t('Pide', 'Pide', 'بيده'),
    note: t(
      'Pideler Akdeniz yeşilliği ile servis edilir.',
      'Pide is served with Mediterranean greens.',
      'تقدَّم البيده مع خضار متوسطية.',
    ),
  },
  // Quick bites
  { id: 'starters', groupId: 'quick', order: 1, name: t('Başlangıçlar', 'Starters', 'المقبلات') },
  { id: 'burgers', groupId: 'quick', order: 2, name: t('Burger', 'Burgers', 'برغر') },
  {
    id: 'sandwiches',
    groupId: 'quick',
    order: 3,
    name: t('Panini & Sandviç', 'Panini & Sandwiches', 'بانيني وسندويشات'),
  },
  { id: 'wraps', groupId: 'quick', order: 4, name: t('Wrap', 'Wraps', 'راب') },
  {
    id: 'quesadillas',
    groupId: 'quick',
    order: 5,
    name: t('Quesadilla', 'Quesadillas', 'كيساديا'),
  },
  { id: 'fajitas', groupId: 'quick', order: 6, name: t('Fajita', 'Fajitas', 'فاهيتا') },
  // Salads
  { id: 'salads', groupId: 'salads', order: 1, name: t('Salatalar', 'Salads', 'السلطات') },
  // Desserts
  {
    id: 'cakes',
    groupId: 'desserts',
    order: 1,
    name: t('Pasta & Tatlılar', 'Cakes & Sweets', 'كيك وحلويات'),
  },
  {
    id: 'hot-desserts',
    groupId: 'desserts',
    order: 2,
    name: t('Waffle & Sıcak Tatlılar', 'Waffles & Warm Desserts', 'وافل وحلويات ساخنة'),
  },
  { id: 'ice-cream', groupId: 'desserts', order: 3, name: t('Dondurma', 'Ice Cream', 'آيس كريم') },
  {
    id: 'fruit',
    groupId: 'desserts',
    order: 4,
    name: t('Meyve, Çerez & Kurabiye', 'Fruit, Nuts & Cookies', 'فواكه ومكسرات وبسكويت'),
  },
  // Drinks
  { id: 'tea', groupId: 'drinks', order: 1, name: t('Çay', 'Tea', 'شاي') },
  {
    id: 'turkish-coffee',
    groupId: 'drinks',
    order: 2,
    name: t('Türk Kahvesi', 'Turkish Coffee', 'قهوة تركية'),
  },
  {
    id: 'hot-coffee',
    groupId: 'drinks',
    order: 3,
    name: t('Sıcak Kahveler', 'Hot Coffee', 'قهوة ساخنة'),
  },
  {
    id: 'hot-chocolate',
    groupId: 'drinks',
    order: 4,
    name: t('Sıcak Çikolata & Salep', 'Hot Chocolate & Salep', 'شوكولاتة ساخنة وسحلب'),
  },
  {
    id: 'cold-coffee',
    groupId: 'drinks',
    order: 5,
    name: t('Soğuk Kahveler', 'Cold Coffee', 'قهوة باردة'),
  },
  // Nargile
  {
    id: 'nargile',
    groupId: 'nargile',
    order: 1,
    name: t('Nargile Aromaları', 'Hookah Flavours', 'نكهات الأرجيلة'),
    note: t(
      'Nargile fiyatları menüde yazılı değildir; lütfen personele sorunuz.',
      'Hookah prices are not printed on the menu; please ask the staff.',
      'أسعار الأرجيلة غير مذكورة في القائمة؛ يرجى سؤال الموظفين.',
    ),
  },
];
