import { item } from '../build';

const STICKER = 'Price is a handwritten sticker over the printed price.';

export const dessertProducts = [
  // P12 — tatlı / dessert. Prices for the first 18 items are handwritten stickers.
  item({ id: 'trilece', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 370, sticker: true, notes: STICKER,
    name: ['Trileçe', 'Trileçe (Three-Milk Cake)', 'تريليتشه (كيك الحليب الثلاثي)'] }),
  item({ id: 'tiramisu', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 360, sticker: true, notes: STICKER,
    name: ['Tiramisu', 'Tiramisu', 'تيراميسو'] }),
  item({ id: 'cheesecake-frambuazli', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 360, sticker: true, notes: STICKER,
    name: ['Cheesecake Frambuazlı', 'Raspberry Cheesecake', 'تشيز كيك بالتوت'] }),
  item({ id: 'cheesecake-limonlu', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 330, sticker: true, notes: STICKER,
    name: ['Cheesecake Limonlu', 'Lemon Cheesecake', 'تشيز كيك بالليمون'] }),
  item({ id: 'brownie', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 360, sticker: true, notes: STICKER,
    name: ['Brownie', 'Brownie', 'براوني'] }),
  item({ id: 'mono-latte', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 340, sticker: true, notes: STICKER,
    name: ['Mono Latte', 'Mono Latte (Cake)', 'مونو لاتيه (كيك)'], review: true }),
  item({ id: 'magnolia', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 370, sticker: true, notes: STICKER,
    name: ['Magnolia', 'Magnolia Pudding', 'حلى ماغنوليا'] }),
  item({ id: 'san-sebastian', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 380, sticker: true, notes: STICKER,
    name: ['San Sebastian', 'San Sebastián Cheesecake', 'تشيز كيك سان سيباستيان'] }),
  item({ id: 'orman-meyveli-pasta', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 350, sticker: true, notes: STICKER,
    name: ['Orman Meyveli Pasta', 'Forest Berry Cake', 'كيك فواكه الغابة'] }),
  item({ id: 'cikolatali-pasta', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 350, sticker: true, notes: STICKER,
    name: ['Çikolatalı Pasta', 'Chocolate Cake', 'كيك الشوكولاتة'] }),
  item({ id: 'mozaik-pasta', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 350, sticker: true, notes: STICKER,
    name: ['Mozaik Pasta', 'Mosaic Cake', 'كيك الموزاييك'] }),
  item({ id: 'profiterol-pasta', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 340, sticker: true, notes: STICKER,
    name: ['Profiterol Pasta', 'Profiterole Cake', 'كيك البروفيترول'] }),
  item({ id: 'balli-marlenka', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 350, sticker: true, notes: STICKER + ' Sticker partly torn.',
    name: ['Ballı Marlenka', 'Honey Marlenka Cake', 'كيك مارلينكا بالعسل'] }),
  item({ id: 'cikolatali-marlenka', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 330, sticker: true, notes: STICKER,
    name: ['Çikolatalı Marlenka', 'Chocolate Marlenka Cake', 'كيك مارلينكا بالشوكولاتة'] }),
  item({ id: 'fistik-soleni', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 330, sticker: true, notes: STICKER,
    name: ['Fıstık Şöleni', 'Pistachio Feast', 'وليمة الفستق'], review: true }),
  item({ id: 'suffle', cat: 'hot-desserts', photo: 'P12', section: 'tatlı', price: 350, sticker: true,
    notes: STICKER + ' Sticker partly torn; covers part of the description.',
    name: ['Sufle', 'Chocolate Soufflé', 'سوفليه الشوكولاتة'],
    desc: [
      'Akışkan çikolatalı sıcak sufle, dondurmayla.',
      'Warm chocolate soufflé with a molten centre, served with ice cream.',
      'سوفليه شوكولاتة دافئ بقلب سائل، مع الآيس كريم.'],
    review: true }),
  item({ id: 'cevizli-brownie', cat: 'hot-desserts', photo: 'P12', section: 'tatlı', price: 390, sticker: true,
    notes: STICKER + ' Last digit unclear (320 or 329).',
    name: ['Cevizli Brownie', 'Walnut Brownie', 'براوني بالجوز'],
    desc: [
      'Cevizli yoğun çikolatalı brownie, sıcak servis edilir.',
      'A rich chocolate brownie with walnuts, served warm.',
      'براوني شوكولاتة غني بالجوز، يقدَّم دافئًا.'] }),
  item({ id: 'dondurmali-sutlac', cat: 'cakes', photo: 'P12', section: 'tatlı', price: 370, sticker: true, notes: STICKER,
    name: ['Dondurmalı Sütlaç', 'Rice Pudding with Ice Cream', 'أرز بالحليب مع الآيس كريم'] }),
  item({ id: 'waffle', cat: 'hot-desserts', photo: 'P12', section: 'tatlı', price: 490,
    name: ['Waffle', 'Waffle', 'وافل'] }),
  item({ id: 'fondu', cat: 'hot-desserts', photo: 'P12', section: 'tatlı', price: 490,
    name: ['Fondü', 'Chocolate Fondue', 'فوندو الشوكولاتة'], review: true,
    notes: 'Printed "Fondü"; chocolate fondue assumed from dessert context — confirm.' }),
  item({ id: 'kunefe', cat: 'hot-desserts', photo: 'P12', section: 'tatlı', price: 500,
    name: ['Künefe', 'Künefe', 'كنافة'] }),
  item({ id: 'katmer', cat: 'hot-desserts', photo: 'P12', section: 'tatlı', price: 490,
    name: ['Katmer', 'Katmer (Pistachio Pastry)', 'قطمر (فطيرة بالفستق)'], review: true }),

  // P12 — meyve & dondurma / fruit & ice cream
  item({ id: 'bir-top-dondurma', cat: 'ice-cream', photo: 'P12', section: 'meyve & dondurma', price: 100,
    name: ['1 Top Dondurma', '1 Scoop of Ice Cream', 'كرة آيس كريم واحدة'],
    desc: [
      'Günün dondurma çeşitlerinden dilediğiniz top.',
      'A scoop of ice cream in the flavour of your choice.',
      'كرة آيس كريم بالنكهة التي تختارها.'] }),
  item({ id: 'cup-dark', cat: 'ice-cream', photo: 'P12', section: 'meyve & dondurma', price: 440,
    name: ['Cup Dark', 'Cup Dark', 'كوب دارك'],
    desc: [
      'Çikolata ve vanilyalı dondurma kupası.',
      'An ice-cream cup of chocolate and vanilla.',
      'كوب آيس كريم بالشوكولاتة والفانيليا.'] }),
  item({ id: 'cup-anatolia', cat: 'ice-cream', photo: 'P12', section: 'meyve & dondurma', price: 480,
    name: ['Cup Anatolia', 'Cup Anatolia', 'كوب أناضوليا'],
    desc: [
      'Meyveli dondurma çeşitleriyle ferah bir kupa.',
      'A refreshing cup of fruity ice-cream flavours.',
      'كوب منعش من نكهات الآيس كريم بالفواكه.'] }),
  item({ id: 'cup-ozel', cat: 'ice-cream', photo: 'P12', section: 'meyve & dondurma', price: 430,
    name: ['Cup Özel', 'Special Cup', 'كوب خاص'],
    desc: [
      'Çikolata, meyve ve vanilya karışık dondurma kupası.',
      'A mixed ice-cream cup of chocolate, fruit and vanilla.',
      'كوب آيس كريم مشكَّل بالشوكولاتة والفواكه والفانيليا.'] }),
  item({ id: 'cup-kids', cat: 'ice-cream', photo: 'P12', section: 'meyve & dondurma', price: 490,
    name: ['Cup Kids', 'Cup Kids', 'كوب الأطفال'],
    desc: [
      'Çocuklar için küçük, renkli bir dondurma kupası.',
      'A small, colourful ice-cream cup for kids.',
      'كوب آيس كريم صغير وملوَّن للأطفال.'] }),
  item({ id: 'special-for-you', cat: 'ice-cream', photo: 'P12', section: 'meyve & dondurma', price: 440,
    name: ['Special For You', 'Special For You', 'سبيشال فور يو'],
    desc: [
      'Seçtiğiniz dondurmalar, taze meyve ve sos seçenekleriyle.',
      'Ice cream in flavours of your choice, with fresh fruit and a sauce if you like.',
      'آيس كريم بالنكهات التي تختارها، مع فواكه طازجة وصلصة حسب رغبتك.'] }),
  item({ id: 'meyve-tabagi', cat: 'fruit', photo: 'P12', section: 'meyve & dondurma', price: 760,
    name: ['Meyve Tabağı', 'Fruit Platter', 'طبق فواكه'] }),
  item({ id: 'karisik-cerez', cat: 'fruit', photo: 'P12', section: 'meyve & dondurma', price: 290,
    name: ['Karışık Çerez', 'Mixed Nuts', 'مكسرات مشكّلة'] }),
  item({ id: 'kavrulmus-antep', cat: 'fruit', photo: 'P12', section: 'meyve & dondurma', price: 340,
    name: ['Kavrulmuş Antep', 'Roasted Pistachios', 'فستق حلبي محمص'] }),
  item({ id: 'kurabiye-tabagi', cat: 'fruit', photo: 'P12', section: 'meyve & dondurma', price: 135,
    name: ['Kurabiye Tabağı', 'Cookie Plate', 'طبق بسكويت'] }),
];

export const drinkProducts = [
  // P13 — çay / tea
  item({ id: 'demleme-bardak-cay', cat: 'tea', photo: 'P13', section: 'çay', price: 55, sticker: true, notes: 'Handwritten price on the page.',
    name: ['Demleme Bardak Çay', 'Brewed Tea (Glass)', 'شاي مخمّر (كأس)'] }),
  item({ id: 'demleme-fincan-cay', cat: 'tea', photo: 'P13', section: 'çay', price: 85, sticker: true, notes: 'Handwritten price on the page.',
    name: ['Demleme Fincan Çay', 'Brewed Tea (Large Cup)', 'شاي مخمّر (فنجان كبير)'], review: true }),
  item({ id: 'bitki-caylari', cat: 'tea', photo: 'P13', section: 'çay', price: 215,
    name: ['Bitki Çayları', 'Herbal Teas', 'شاي الأعشاب'],
    desc: [
      'Ihlamur, adaçayı, papatya ya da kuşburnu; limon ve balla.',
      'Linden, sage, chamomile or rosehip, with lemon and honey.',
      'زيزفون أو مريمية أو بابونج أو ثمر الورد، مع الليمون والعسل.'] }),
  item({ id: 'kis-cayi', cat: 'tea', photo: 'P13', section: 'çay', price: 220,
    name: ['Kış Çayı', 'Winter Tea', 'شاي الشتاء'],
    desc: [
      'Baharatlı, ısıtan kış çayı; limon ve balla.',
      'A warming spiced winter tea, with lemon and honey.',
      'شاي شتوي دافئ بالتوابل، مع الليمون والعسل.'] }),
  item({ id: 'yesil-cay', cat: 'tea', photo: 'P13', section: 'çay', price: 205,
    name: ['Yeşil Çay', 'Green Tea', 'شاي أخضر'],
    desc: [
      'Hafif yeşil çay, limon ve balla.',
      'Light green tea with lemon and honey.',
      'شاي أخضر خفيف مع الليمون والعسل.'] }),

  // P14 — Türk kahvesi (all handwritten)
  item({ id: 'klasik-turk-kahvesi', cat: 'turkish-coffee', photo: 'P14', section: 'Türk kahvesi', price: 180, sticker: true, notes: STICKER,
    name: ['Klasik Türk Kahvesi', 'Classic Turkish Coffee', 'قهوة تركية كلاسيكية'] }),
  item({ id: 'damla-sakizli-turk-kahvesi', cat: 'turkish-coffee', photo: 'P14', section: 'Türk kahvesi', price: 190, sticker: true, notes: STICKER,
    name: ['Damla Sakızlı Türk Kahvesi', 'Turkish Coffee with Mastic', 'قهوة تركية بالمستكة'] }),
  item({ id: 'pasa-kahvesi', cat: 'turkish-coffee', photo: 'P14', section: 'Türk kahvesi', price: 185, sticker: true, notes: STICKER,
    name: ['Paşa Kahvesi', 'Paşa Coffee', 'قهوة الباشا'], review: true }),
  item({ id: 'menengic', cat: 'turkish-coffee', photo: 'P14', section: 'Türk kahvesi', price: 185, sticker: true, notes: STICKER,
    name: ['Menengiç', 'Menengiç (Terebinth Coffee)', 'منينغيتش (قهوة البطم)'], review: true }),

  // P14 — çekirdek kahveler / hot coffee
  item({ id: 'espresso', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 180,
    name: ['Espresso', 'Espresso', 'إسبريسو'] }),
  item({ id: 'double-espresso', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 195,
    name: ['Double Espresso', 'Double Espresso', 'دبل إسبريسو'] }),
  item({ id: 'macchiato', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 185,
    name: ['Macchiato', 'Macchiato', 'ماكياتو'], notes: 'Printed "Macchiatto".' }),
  item({ id: 'cappuccino', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 200,
    name: ['Cappuccino', 'Cappuccino', 'كابتشينو'] }),
  item({ id: 'cafe-latte', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 205,
    name: ['Cafe Latte', 'Caffè Latte', 'كافيه لاتيه'] }),
  item({ id: 'aromali-latte', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 205,
    name: ['Aromalı Latte', 'Flavoured Latte', 'لاتيه بالنكهات'],
    desc: [
      'Çikolata, karamel, vanilya ya da fındık aromalı latte.',
      'Latte with chocolate, caramel, vanilla or hazelnut flavour.',
      'لاتيه بنكهة الشوكولاتة أو الكراميل أو الفانيليا أو البندق.'] }),
  item({ id: 'americano', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 200,
    name: ['Americano', 'Americano', 'أمريكانو'],
    desc: [
      'Sıcak suyla inceltilmiş espresso.',
      'Espresso lengthened with hot water.',
      'إسبريسو مخفَّف بالماء الساخن.'] }),
  item({ id: 'cafe-mocha', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 205,
    name: ['Cafe Mocha', 'Caffè Mocha', 'كافيه موكا'] }),
  item({ id: 'white-chocolate-mocha', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 195,
    name: ['White Chocolate Mocha', 'White Chocolate Mocha', 'موكا بالشوكولاتة البيضاء'] }),
  item({ id: 'gold-nescafe', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 205,
    name: ['Gold Nescafe', 'Nescafé Gold', 'نسكافيه غولد'] }),
  item({ id: 'gold-nescafe-sutlu', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 220,
    name: ['Gold Nescafe Sütlü', 'Nescafé Gold with Milk', 'نسكافيه غولد بالحليب'] }),
  item({ id: 'filtre-kahve', cat: 'hot-coffee', photo: 'P14', section: 'çekirdek kahveler', price: 200,
    name: ['Filtre Kahve', 'Filter Coffee', 'قهوة مفلترة'] }),

  // P14 — sıcak çikolata, P13 — sahlep
  item({ id: 'hot-chocolate', cat: 'hot-chocolate', photo: 'P14', section: 'sıcak çikolata', price: 260,
    name: ['Hot Chocolate', 'Hot Chocolate', 'شوكولاتة ساخنة'],
    desc: [
      'Bitter ya da beyaz sıcak çikolata.',
      'Dark or white hot chocolate.',
      'شوكولاتة ساخنة داكنة أو بيضاء.'] }),
  item({ id: 'strawberry-hot-chocolate', cat: 'hot-chocolate', photo: 'P14', section: 'sıcak çikolata', price: 260,
    name: ['Strawberry Hot Chocolate', 'Strawberry Hot Chocolate', 'شوكولاتة ساخنة بالفراولة'] }),
  item({ id: 'coconut-hot-chocolate', cat: 'hot-chocolate', photo: 'P14', section: 'sıcak çikolata', price: 290,
    name: ['Coconut Hot Chocolate', 'Coconut Hot Chocolate', 'شوكولاتة ساخنة بجوز الهند'] }),
  item({ id: 'hazelnut-hot-chocolate', cat: 'hot-chocolate', photo: 'P14', section: 'sıcak çikolata', price: 270,
    name: ['Hazelnut Hot Chocolate', 'Hazelnut Hot Chocolate', 'شوكولاتة ساخنة بالبندق'] }),
  item({ id: 'salep', cat: 'hot-chocolate', photo: 'P13', section: 'sahlep', price: 230,
    name: ['Salep', 'Salep (Hot Orchid-Root Milk)', 'سحلب'] }),
  item({ id: 'findik-parcacikli-salep', cat: 'hot-chocolate', photo: 'P13', section: 'sahlep', price: 230,
    name: ['Fındık Parçacıklı Salep', 'Salep with Hazelnut Pieces', 'سحلب بقطع البندق'] }),

  // P13 — soğuk kahve / cold coffee
  item({ id: 'frappe', cat: 'cold-coffee', photo: 'P13', section: 'soğuk kahve', price: 270,
    name: ['Frappe', 'Frappé', 'فرابيه'],
    desc: [
      'Buzlu, köpüklü frappe; çeşitli aromalarla.',
      'An icy, frothy frappé in a choice of flavours.',
      'فرابيه مثلَّج برغوة كثيفة بنكهات متنوعة.'] }),
  item({ id: 'ice-latte', cat: 'cold-coffee', photo: 'P13', section: 'soğuk kahve', price: 280,
    name: ['Ice Latte', 'Iced Latte', 'آيس لاتيه'],
    desc: [
      'Buzlu latte, dilerseniz aromalı.',
      'Iced latte, plain or flavoured.',
      'لاتيه مثلَّج، سادة أو بنكهة.'] }),
  item({ id: 'ice-mocha', cat: 'cold-coffee', photo: 'P13', section: 'soğuk kahve', price: 270,
    name: ['Ice Mocha', 'Iced Mocha', 'آيس موكا'],
    desc: [
      'Beyaz ya da bitter çikolatalı buzlu mocha.',
      'Iced mocha with white or dark chocolate.',
      'موكا مثلَّجة بالشوكولاتة البيضاء أو الداكنة.'] }),
  item({ id: 'ice-chocolate', cat: 'cold-coffee', photo: 'P13', section: 'soğuk kahve', price: 260,
    name: ['Ice Chocolate', 'Iced Chocolate', 'آيس شوكولاتة'] }),

  // Soft drinks: not in the reference photos. Ranim reported on 10 Dec 2026 that
  // Coca-Cola and Sprite are served (Mirinda is not). No prices until the
  // restaurant confirms them (ADR-021).
  item({ id: 'coca-cola', cat: 'soft-drinks', photo: 'owner', section: 'meşrubat (owner)', price: null,
    notes: 'Added per Ranim, 10 Dec 2026; not in the reference photos; price unknown.',
    name: ['Coca-Cola', 'Coca-Cola', 'كوكا كولا'] }),
  item({ id: 'sprite', cat: 'soft-drinks', photo: 'owner', section: 'meşrubat (owner)', price: null,
    notes: 'Added per Ranim, 10 Dec 2026; not in the reference photos; price unknown.',
    name: ['Sprite', 'Sprite', 'سبرايت'] }),
];

/** P15 — nargile. Flavours only; no prices are printed. Brand-style names are kept as printed. */
const flavourGroup = (
  id: string,
  section: string,
  name: readonly [string, string, string],
  flavours: readonly [string, string, string],
) =>
  item({ id, cat: 'nargile', photo: 'P15', section, price: null, name, desc: flavours,
    notes: 'No price shown for hookah.' });

export const nargileProducts = [
  flavourGroup('nargile-klasikler', 'klasikler', ['Klasikler', 'Classics', 'كلاسيكية'], [
      'Elma, çilek, kavun, karpuz, üzüm, nane, şeftali, limon, portakal, yaban mersini',
      'Apple, strawberry, melon, watermelon, grape, mint, peach, lemon, orange, blueberry',
      'تفاح، فراولة، شمام، بطيخ، عنب، نعناع، خوخ، ليمون، برتقال، توت أزرق']),
  flavourGroup('nargile-tatli-eksi', 'tatlı-ekşi', ['Tatlı-Ekşi', 'Sweet & Sour Mixes', 'مزيج حلو وحامض'], [
      'Elma-nane, limon-nane, üzüm-nane, yaban mersini-üzüm, karpuz-çilek, kavun-şeftali',
      'Apple-mint, lemon-mint, grape-mint, blueberry-grape, watermelon-strawberry, melon-peach',
      'تفاح ونعناع، ليمون ونعناع، عنب ونعناع، توت أزرق وعنب، بطيخ وفراولة، شمام وخوخ']),
  flavourGroup('nargile-sefin-tavsiyesi', 'şefin tavsiyesi', ['Şefin Tavsiyesi', "Chef's Picks", 'اختيارات الشيف'], [
      'Ustamızın önerdiği günün karışımları; lütfen sorunuz',
      'Our house blends of the day; please ask',
      'خلطات البيت لليوم؛ يرجى السؤال']),
  flavourGroup('nargile-adalya', 'özel karışımlar', ['Özel Karışımlar', 'Signature Blends', 'خلطات مميزة'], [
      'Meyveli ve ferah özel karışımlar',
      'Fruity, refreshing signature blends',
      'خلطات مميزة منعشة بالفواكه']),
  flavourGroup('nargile-naturel', 'ev naturel', ['Ev Naturel', 'House Natural', 'ناتشرال البيت'], [
      'Ananas, kavun, karpuz',
      'Pineapple, melon, watermelon',
      'أناناس، شمام، بطيخ']),
  flavourGroup('nargile-masaustu', 'masaüstü', ['Masaüstü', 'Table Top', 'أرجيلة الطاولة'], [
      'Masaya kurulan büyük nargile seçenekleri',
      'Large table-top hookah options',
      'خيارات أرجيلة كبيرة على الطاولة']),
  flavourGroup('nargile-agir-abiler', 'ağır abiler', ['Ağır Abiler', 'Strong Blends', 'خلطات قوية'], [
      'Kahve, çift elma ve yoğun meyve aromalı sert karışımlar',
      'Strong blends with coffee, double apple and rich fruit flavours',
      'خلطات قوية بنكهات القهوة والتفاحتين والفواكه الغنية']),
];
