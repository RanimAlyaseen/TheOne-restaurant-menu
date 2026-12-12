import { item } from '../build';

export const quickProducts = [
  // P01 — başlangıç / starter
  item({ id: 'gunun-corbasi', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 250,
    name: ['Günün Çorbası', 'Soup of the Day', 'شوربة اليوم'],
    desc: [
      'Günün taze çorbası; lütfen sorunuz.',
      'A freshly made soup of the day; please ask.',
      'شوربة اليوم الطازجة؛ يرجى السؤال.'] }),
  item({ id: 'mozzarella-stick', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 330,
    name: ['Mozzarella Stick (6 adet)', 'Mozzarella Sticks (6 pcs)', 'أصابع موزاريلا (6 قطع)'],
    desc: [
      'Çıtır mozzarella çubukları, baharatlı patatesle.',
      'Crispy mozzarella sticks served with seasoned fries.',
      'أصابع موزاريلا مقرمشة مع بطاطا متبَّلة.'] }),
  item({ id: 'sogan-halkasi', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 290,
    name: ['Soğan Halkası (6 adet)', 'Onion Rings (6 pcs)', 'حلقات البصل (6 قطع)'] }),
  item({ id: 'nugget', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 320,
    name: ['Nugget (12 adet)', 'Chicken Nuggets (12 pcs)', 'ناغتس دجاج (12 قطعة)'],
    notes: 'Printed as "Nugget"; chicken is assumed in EN/AR — confirm.', review: true }),
  item({ id: 'parmak-patates', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 320,
    name: ['Parmak Patates', 'French Fries', 'بطاطا مقلية'],
    desc: [
      'Baharatlı çıtır patates kızartması.',
      'Crispy fries with a spicy seasoning.',
      'بطاطا مقلية مقرمشة بتتبيلة حارة.'] }),
  item({ id: 'elma-dilim-patates', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 320,
    name: ['Elma Dilim Patates (Wedges)', 'Potato Wedges', 'بطاطا ودجز'],
    desc: [
      'Baharatlı elma dilim patates, tatlı acı sosla.',
      'Seasoned potato wedges with sweet chilli sauce.',
      'شرائح بطاطا متبَّلة مع صلصة الفلفل الحلو.'] }),
  item({ id: 'sigara-boregi', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 320,
    name: ['Sigara Böreği (6 adet)', 'Cheese Rolls (6 pcs)', 'سيغارة بوريك بالجبنة (6 قطع)'],
    notes: 'Filling not printed; "cheese" is the common filling — confirm.', review: true }),
  item({ id: 'cajun-chicken-basket', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 570,
    name: ['Cajun Chicken Basket', 'Cajun Chicken Basket', 'سلة دجاج كاجن'],
    desc: [
      'Baharatlı çıtır tavuk ve patates, soslarıyla.',
      'Crispy spiced chicken pieces and fries, with dipping sauces.',
      'قطع دجاج مقرمشة متبَّلة مع بطاطا وصلصات للتغميس.'] }),
  item({ id: 'karisik-atistirma-sepeti', cat: 'starters', photo: 'P01', section: 'başlangıç', price: 590,
    name: ['Karışık Atıştırma Sepeti', 'Mixed Snack Basket', 'سلة مقبلات مشكّلة'],
    desc: [
      'Paylaşmalık çıtır atıştırmalıklar sepeti, soslarıyla.',
      'A basket of crispy snacks to share, with dipping sauces.',
      'سلة من المقرمشات للمشاركة مع صلصات للتغميس.'],
    notes: 'Printed "Popers" — interpreted as jalapeño poppers.', review: true }),

  // P08 — burger
  item({ id: 'hamburger', cat: 'burgers', photo: 'P08', section: 'burger', price: 510,
    name: ['Hamburger', 'Hamburger', 'هامبرغر'],
    desc: [
      'Dana köfteli klasik hamburger, patates ve soslarıyla.',
      'A classic beef burger with fries and sauces.',
      'برغر لحم كلاسيكي مع البطاطا والصلصات.'] }),
  item({ id: 'cheese-burger', cat: 'burgers', photo: 'P08', section: 'burger', price: 530,
    name: ['Cheese Burger', 'Cheeseburger', 'تشيز برغر'],
    desc: [
      'Cheddar peynirli dana burger, patates ve soslarıyla.',
      'A beef burger with cheddar, fries and sauces.',
      'برغر لحم بجبنة الشيدر، مع البطاطا والصلصات.'] }),
  item({ id: 'steak-burger', cat: 'burgers', photo: 'P08', section: 'burger', price: 600,
    name: ['Steak Burger', 'Steak Burger', 'ستيك برغر'],
    desc: [
      'Dana et, mantar, karamelize soğan ve rokayla burger.',
      'A steak burger with mushrooms, caramelised onion and rocket.',
      'برغر ستيك مع الفطر والبصل المكرمل والجرجير.'] }),
  item({ id: 'gurme-burger', cat: 'burgers', photo: 'P08', section: 'burger', price: 550,
    name: ['Gurme Burger', 'Gourmet Burger', 'برغر غورميه'],
    desc: [
      'Cheddar, karamelize soğan ve yumurtalı gurme burger.',
      'A gourmet burger with cheddar, caramelised onion and egg.',
      'برغر فاخر بجبنة الشيدر والبصل المكرمل والبيض.'],
  }),
  item({ id: 'chicken-burger', cat: 'burgers', photo: 'P08', section: 'burger', price: 500,
    name: ['Chicken Burger', 'Chicken Burger', 'برغر دجاج'],
    desc: [
      'Çıtır tavuk ve barbekü soslu burger, patatesle.',
      'A crispy chicken burger with barbecue sauce and fries.',
      'برغر دجاج مقرمش بصلصة الباربكيو مع البطاطا.'] }),
  item({ id: 'double-burger', cat: 'burgers', photo: 'P08', section: 'burger', price: 600,
    name: ['Double Burger', 'Double Burger', 'دبل برغر'],
    desc: [
      'Çift köfteli, turşulu doyurucu burger.',
      'A hearty double-patty burger with pickles.',
      'برغر مشبع بقطعتي لحم مع المخلل.'] }),
  item({ id: 'sucuk-burger', cat: 'burgers', photo: 'P08', section: 'burger', price: 680,
    name: ['Sucuk Burger', 'Sucuk Burger', 'برغر السجق'],
    desc: [
      'Izgara sucuklu burger, yeşillik ve patatesle.',
      'A burger with grilled sucuk, greens and fries.',
      'برغر بالسجق المشوي مع الخضار الورقية والبطاطا.'] }),
  item({ id: 'mushroom-burger', cat: 'burgers', photo: 'P08', section: 'burger', price: 630,
    name: ['Mushroom Burger', 'Mushroom Burger', 'برغر بالفطر'],
    desc: [
      'Kremalı mantarlı dana burger, patatesle.',
      'A beef burger topped with creamy mushrooms, with fries.',
      'برغر لحم مع الفطر بالكريمة، يقدَّم مع البطاطا.'] }),

  // P01 — panini & sandwich
  item({ id: 'tunna-sandwich', cat: 'sandwiches', photo: 'P01', section: 'panini & sandwich', price: 380,
    name: ['Tunna Sandwich', 'Tuna Sandwich', 'سندويش تونة'],
    desc: [
      'Ton balıklı sandviç, yeşillik ve patatesle.',
      'A tuna sandwich with greens and fries.',
      'ساندويتش تونة مع الخضار الورقية والبطاطا.'],
    notes: 'Printed "Tunna Sandwich". Listed separately from "Ton Balıklı Sandwich" at the same price — possible duplicate; confirm.' }),
  item({ id: 'ton-balikli-sandwich', cat: 'sandwiches', photo: 'P01', section: 'panini & sandwich', price: 430,
    name: ['Ton Balıklı Sandwich', 'Tuna & Caper Sandwich', 'سندويش تونة بالقبار'],
    desc: [
      'Ton balığı, kapari ve rokalı hardal soslu sandviç.',
      'Tuna, capers and rocket with a mustard dressing.',
      'تونة وقبار وجرجير مع صلصة الخردل.'] }),
  item({ id: 'tavuklu-panini', cat: 'sandwiches', photo: 'P01', section: 'panini & sandwich', price: 410,
    name: ['Tavuklu Panini', 'Chicken Panini', 'بانيني دجاج'],
    desc: [
      'Izgara tavuk, cheddar ve pestolu sıcak panini.',
      'A hot panini with grilled chicken, cheddar and pesto.',
      'بانيني ساخن بالدجاج المشوي والشيدر والبيستو.'] }),
  item({ id: 'etli-panini', cat: 'sandwiches', photo: 'P01', section: 'panini & sandwich', price: 460,
    name: ['Etli Panini', 'Beef Panini', 'بانيني لحم'],
    desc: [
      'Izgara et, cheddar ve karamelize soğanlı panini.',
      'A panini with grilled beef, cheddar and caramelised onion.',
      'بانيني باللحم المشوي والشيدر والبصل المكرمل.'] }),
  item({ id: 'kofte-panini', cat: 'sandwiches', photo: 'P01', section: 'panini & sandwich', price: 510,
    name: ['Köfte Panini', 'Meatball Panini', 'بانيني كفتة'],
    desc: [
      'Köfte, karamelize soğan ve pestolu panini.',
      'A panini with meatballs, caramelised onion and pesto.',
      'بانيني بالكفتة والبصل المكرمل والبيستو.'],
    notes: 'Printed "Jalapone biber" (typo for jalapeño).' }),
  item({ id: 'soguk-sandwich', cat: 'sandwiches', photo: 'P01', section: 'panini & sandwich', price: 430,
    name: ['Soğuk Sandviç', 'Cold Sandwich', 'سندويش بارد'],
    desc: [
      'Peynir, şarküteri ya da yumurta seçenekli soğuk sandviç.',
      'A cold sandwich with your choice of cheese, cold cuts or egg.',
      'ساندويتش بارد مع اختيارك من الجبن أو اللحوم الباردة أو البيض.'],
    notes: 'Printed as one list ending "seçenekleri ile" — read as a choice of fillings.' }),

  // P11 — wrap / quessedilla / fajita
  item({ id: 'wrap-etli', cat: 'wraps', photo: 'P11', section: 'wrap', price: 710, sticker: true,
    name: ['Wrap Etli', 'Beef Wrap', 'راب لحم'],
    desc: [
      'Biber ve soğanla sotelenmiş etli dürüm, patatesle.',
      'A beef wrap with sautéed peppers and onion, with fries.',
      'راب لحم مع الفلفل والبصل المشوَّح، مع البطاطا.'] }),
  item({ id: 'wrap-tavuklu', cat: 'wraps', photo: 'P11', section: 'wrap', price: 640,
    name: ['Wrap Tavuklu', 'Chicken Wrap', 'راب دجاج'],
    desc: [
      'Biber ve soğanla sotelenmiş tavuklu dürüm, patatesle.',
      'A chicken wrap with sautéed peppers and onion, with fries.',
      'راب دجاج مع الفلفل والبصل المشوَّح، مع البطاطا.'] }),
  item({ id: 'wrap-kofte', cat: 'wraps', photo: 'P11', section: 'wrap', price: 670, sticker: true,
    name: ['Wrap Köfte', 'Meatball Wrap', 'راب كفتة'],
    desc: [
      'Köfteli dürüm, biber, soğan ve patatesle.',
      'A meatball wrap with peppers, onion and fries.',
      'راب كفتة مع الفلفل والبصل والبطاطا.'] }),
  item({ id: 'quesadilla-etli', cat: 'quesadillas', photo: 'P11', section: 'quessedilla', price: 620,
    name: ['Quesadilla Etli', 'Beef Quesadilla', 'كيساديا لحم'],
    desc: [
      'Etli quesadilla, guacamole ve salsayla.',
      'A beef quesadilla with guacamole and salsa.',
      'كاساديا باللحم مع الغواكامولي والصلصا.'],
    notes: 'Printed "Quessedilla Etli".' }),
  item({ id: 'quesadilla-tavuklu', cat: 'quesadillas', photo: 'P11', section: 'quessedilla', price: 570,
    name: ['Quesadilla Tavuklu', 'Chicken Quesadilla', 'كيساديا دجاج'],
    desc: [
      'Tavuklu quesadilla, guacamole ve salsayla.',
      'A chicken quesadilla with guacamole and salsa.',
      'كاساديا بالدجاج مع الغواكامولي والصلصا.'],
    notes: 'Printed "Quessedilla Tavuklu".' }),
  item({ id: 'fajita-etli', cat: 'fajitas', photo: 'P11', section: 'fajita', price: 800,
    name: ['Fajita Etli', 'Beef Fajita', 'فاهيتا لحم'],
    desc: [
      'Cızırdayan etli fajita, tortilla ve soslarıyla.',
      'Sizzling beef fajita with tortillas and dips.',
      'فاهيتا لحم على صاج ساخن مع التورتيلا والصلصات.'] }),
  item({ id: 'fajita-tavuklu', cat: 'fajitas', photo: 'P11', section: 'fajita', price: 830,
    name: ['Fajita Tavuklu', 'Chicken Fajita', 'فاهيتا دجاج'],
    desc: [
      'Cızırdayan tavuklu fajita, tortilla ve soslarıyla.',
      'Sizzling chicken fajita with tortillas and dips.',
      'فاهيتا دجاج على صاج ساخن مع التورتيلا والصلصات.'] }),
];

export const saladProducts = [
  // P05 — salata / salad
  item({ id: 'akdeniz-salatasi', cat: 'salads', photo: 'P05', section: 'salata', price: 420,
    name: ['Akdeniz Salatası', 'Mediterranean Salad', 'سلطة متوسطية'],
    desc: [
      'Taze yeşillik ve mevsim sebzeleriyle hafif bir salata.',
      'A light salad of fresh greens and seasonal vegetables.',
      'سلطة خفيفة من الخضار الورقية الطازجة وخضار الموسم.'] }),
  item({ id: 'izgara-tavuklu-salata', cat: 'salads', photo: 'P05', section: 'salata', price: 550,
    name: ['Izgara Tavuklu Salata', 'Grilled Chicken Salad', 'سلطة الدجاج المشوي'],
    desc: [
      'Izgara tavuk ve mozzarellalı zeytinyağlı salata.',
      'Grilled chicken and mozzarella salad with olive-oil dressing.',
      'سلطة الدجاج المشوي والموزاريلا بتتبيلة زيت الزيتون.'],
    notes: 'Grilled chicken is in the name, not repeated in the printed description.' }),
  item({ id: 'sezar-salata', cat: 'salads', photo: 'P05', section: 'salata', price: 590,
    name: ['Sezar Salata', 'Caesar Salad', 'سلطة سيزر'],
    desc: [
      'Izgara tavuk, kruton ve parmesanlı klasik sezar.',
      'The classic Caesar with grilled chicken, croutons and parmesan.',
      'سلطة سيزر الكلاسيكية مع الدجاج المشوي والخبز المحمص والبارميزان.'] }),
  item({ id: 'acili-biftek-salata', cat: 'salads', photo: 'P05', section: 'salata', price: 630,
    name: ['Acılı Biftek Salata', 'Spicy Steak Salad', 'سلطة الستيك الحار'],
    desc: [
      'Acılı et parçaları ve jalapeñolu doyurucu salata.',
      'A hearty salad with spicy steak pieces and jalapeño.',
      'سلطة مشبعة بقطع الستيك الحارة والهالابينو.'] }),
  item({ id: 'bahce-salata', cat: 'salads', photo: 'P05', section: 'salata', price: 510,
    name: ['Bahçe Salata', 'Garden Salad', 'سلطة الحديقة'],
    desc: [
      'Bakliyat, kuru meyve ve beyaz peynirli renkli bir salata.',
      'A colourful salad with pulses, dried fruit and white cheese.',
      'سلطة ملوَّنة بالبقوليات والفواكه المجففة والجبنة البيضاء.'],
    review: true, notes: 'Check "koçan mısır" (baby corn?) and "yarma" (cracked wheat) translations.' }),
  item({ id: 'hellim-salata', cat: 'salads', photo: 'P05', section: 'salata', price: 510,
    name: ['Hellim Salata', 'Halloumi Salad', 'سلطة الحلوم'],
    desc: [
      'Izgara hellim peyniriyle taze salata.',
      'A fresh salad topped with grilled halloumi.',
      'سلطة طازجة مع جبنة الحلوم المشوية.'] }),
  item({ id: 'ton-balikli-salata', cat: 'salads', photo: 'P05', section: 'salata', price: 650,
    name: ['Ton Balıklı Salata', 'Tuna Salad', 'سلطة التونة'],
    desc: [
      'Ton balıklı zeytinyağlı salata.',
      'A tuna salad with olive-oil dressing.',
      'سلطة التونة بتتبيلة زيت الزيتون.'] }),
];
