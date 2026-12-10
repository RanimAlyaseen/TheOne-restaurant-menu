import type { Category, CategoryGroup } from '../domain/types';

/**
 * Digital information architecture.
 * The printed menu has ~30 sections spread over 15 pages. Here they are grouped
 * into 15 top-level groups in the order Ranim set on 10 Dec 2026 (ADR-021,
 * ADR-025): breakfast first, then starters, salads, burgers, wraps, pizza,
 * pasta, chicken, grill, desserts, cold drinks, iced coffees, hot coffees,
 * hot drinks, nargile.
 */
const g = (
  id: string,
  order: number,
  icon: CategoryGroup['icon'],
  name: [string, string, string],
  hint: [string, string, string],
): CategoryGroup => ({
  id,
  order,
  icon,
  name: { tr: name[0], en: name[1], ar: name[2] },
  hint: { tr: hint[0], en: hint[1], ar: hint[2] },
});

export const groups: CategoryGroup[] = [
  g(
    'breakfast',
    1,
    'breakfast',
    ['Kahvaltı', 'Breakfast', 'الفطور'],
    [
      'Tabaklar, yumurta, menemen, tost, gözleme',
      'Plates, eggs, menemen, toasties, gözleme',
      'أطباق، بيض، منمن، توست، غوزلمة',
    ],
  ),
  g(
    'starters',
    2,
    'fries',
    ['Başlangıç & Atıştırmalık', 'Starters & Snacks', 'مقبلات ووجبات خفيفة'],
    [
      'Paylaşmalık ve atıştırmalık tabaklar',
      'Plates to share or snack on',
      'أطباق للمشاركة أو كوجبة خفيفة',
    ],
  ),
  g(
    'salads',
    3,
    'salad',
    ['Salatalar', 'Salads', 'السلطات'],
    ['Hafif ve doyurucu salatalar', 'Light and filling salads', 'سلطات خفيفة ومشبعة'],
  ),
  g(
    'burgers',
    4,
    'quick',
    ['Burgerler', 'Burgers', 'البرغر'],
    ['Burger çeşitleri', 'Our burgers', 'أنواع البرغر'],
  ),
  g(
    'wraps',
    5,
    'wrap',
    ['Wrap & Sandviç', 'Wraps & Sandwiches', 'راب وسندويشات'],
    [
      'Sandviç, wrap, quesadilla, fajita',
      'Sandwiches, wraps, quesadillas, fajitas',
      'سندويشات، راب، كيساديا، فاهيتا',
    ],
  ),
  g(
    'chicken',
    8,
    'chicken',
    ['Tavuk Yemekleri', 'Chicken Dishes', 'أطباق الدجاج'],
    ['Tavuk yemekleri', 'Chicken dishes', 'أطباق الدجاج'],
  ),
  g(
    'grill',
    9,
    'grill',
    ['Et & Izgara', 'Meat & Grill', 'لحوم ومشاوي'],
    ['Kırmızı et ve ızgara', 'Steak and grill', 'لحم أحمر ومشاوي'],
  ),
  g(
    'pasta',
    7,
    'pasta',
    ['Makarna & Noodle', 'Pasta & Noodles', 'معكرونة ونودلز'],
    ['Makarna, mantı, noodle', 'Pasta, mantı, noodles', 'معكرونة، مانتي، نودلز'],
  ),
  g(
    'pizza',
    6,
    'pizza',
    ['Pizza & Pide', 'Pizza & Pide', 'بيتزا وبيده'],
    ['Pizza ve pide', 'Pizza and pide', 'بيتزا وبيده'],
  ),
  g(
    'desserts',
    10,
    'dessert',
    ['Tatlılar', 'Desserts', 'الحلويات'],
    [
      'Pasta, waffle, dondurma, meyve',
      'Cakes, waffles, ice cream, fruit',
      'كيك، وافل، آيس كريم، فواكه',
    ],
  ),
  g(
    'cold-drinks',
    11,
    'cold',
    ['Soğuk İçecekler', 'Cold Drinks', 'مشروبات باردة'],
    ['Gazlı içecekler', 'Fizzy drinks', 'مشروبات غازية'],
  ),
  g(
    'iced-coffees',
    12,
    'cold',
    ['Soğuk Kahveler', 'Iced Coffees', 'قهوة باردة'],
    ['Buzlu kahveler', 'Iced coffee drinks', 'مشروبات القهوة المثلجة'],
  ),
  g(
    'hot-coffees',
    13,
    'drinks',
    ['Sıcak Kahveler', 'Hot Coffees', 'قهوة ساخنة'],
    ['Türk kahvesi ve sıcak kahveler', 'Turkish coffee and hot coffees', 'قهوة تركية وقهوة ساخنة'],
  ),
  g(
    'hot-drinks',
    14,
    'tea',
    ['Sıcak İçecekler', 'Hot Drinks', 'مشروبات ساخنة'],
    ['Çay, sıcak çikolata, salep', 'Tea, hot chocolate, salep', 'شاي، شوكولاتة ساخنة، سحلب'],
  ),
  g(
    'nargile',
    15,
    'nargile',
    ['Nargile', 'Hookah', 'الأرجيلة'],
    ['Aroma seçenekleri', 'Flavour options', 'خيارات النكهات'],
  ),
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
  // Chicken, grill, pasta, pizza
  {
    id: 'beef',
    groupId: 'grill',
    order: 1,
    name: t('Kırmızı Et & Izgara', 'Steak & Grill', 'لحم أحمر ومشاوي'),
  },
  { id: 'chicken', groupId: 'chicken', order: 1, name: t('Tavuk', 'Chicken', 'دجاج') },
  {
    id: 'pasta',
    groupId: 'pasta',
    order: 1,
    name: t('Makarna & Mantı', 'Pasta & Mantı', 'معكرونة ومانتي'),
  },
  { id: 'noodle', groupId: 'pasta', order: 2, name: t('Noodle', 'Noodles', 'نودلز') },
  { id: 'pizza', groupId: 'pizza', order: 1, name: t('Pizza', 'Pizza', 'بيتزا') },
  {
    id: 'pide',
    groupId: 'pizza',
    order: 2,
    name: t('Pide', 'Pide', 'بيده'),
    note: t(
      'Pideler Akdeniz yeşilliği ile servis edilir.',
      'Pide is served with Mediterranean greens.',
      'تقدَّم البيده مع خضار متوسطية.',
    ),
  },
  // Starters, burgers, wraps
  {
    id: 'starters',
    groupId: 'starters',
    order: 1,
    name: t('Başlangıçlar', 'Starters', 'المقبلات'),
  },
  { id: 'burgers', groupId: 'burgers', order: 1, name: t('Burger', 'Burgers', 'برغر') },
  {
    id: 'sandwiches',
    groupId: 'wraps',
    order: 1,
    name: t('Panini & Sandviç', 'Panini & Sandwiches', 'بانيني وسندويشات'),
  },
  { id: 'wraps', groupId: 'wraps', order: 2, name: t('Wrap', 'Wraps', 'راب') },
  {
    id: 'quesadillas',
    groupId: 'wraps',
    order: 3,
    name: t('Quesadilla', 'Quesadillas', 'كيساديا'),
  },
  { id: 'fajitas', groupId: 'wraps', order: 4, name: t('Fajita', 'Fajitas', 'فاهيتا') },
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
  { id: 'tea', groupId: 'hot-drinks', order: 1, name: t('Çay', 'Tea', 'شاي') },
  {
    id: 'turkish-coffee',
    groupId: 'hot-coffees',
    order: 1,
    name: t('Türk Kahvesi', 'Turkish Coffee', 'قهوة تركية'),
  },
  {
    id: 'hot-coffee',
    groupId: 'hot-coffees',
    order: 2,
    name: t('Sıcak Kahveler', 'Hot Coffee', 'قهوة ساخنة'),
  },
  {
    id: 'hot-chocolate',
    groupId: 'hot-drinks',
    order: 2,
    name: t('Sıcak Çikolata & Salep', 'Hot Chocolate & Salep', 'شوكولاتة ساخنة وسحلب'),
  },
  {
    id: 'cold-coffee',
    groupId: 'iced-coffees',
    order: 1,
    name: t('Soğuk Kahveler', 'Cold Coffee', 'قهوة باردة'),
  },
  {
    id: 'soft-drinks',
    groupId: 'cold-drinks',
    order: 1,
    name: t('Gazlı İçecekler', 'Fizzy Drinks', 'مشروبات غازية'),
    note: t(
      'Gazlı içecek çeşitleri ve fiyatları için lütfen personele sorunuz.',
      'Please ask the staff for the full list of fizzy drinks and prices.',
      'يرجى سؤال الموظفين عن قائمة المشروبات الغازية وأسعارها.',
    ),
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
