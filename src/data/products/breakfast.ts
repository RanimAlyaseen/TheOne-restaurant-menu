import { item } from '../build';

export const breakfastProducts = [
  // P02 — kahvaltı / breakfast
  item({ id: 'speed-kahvalti-tabagi', cat: 'breakfast-plates', photo: 'P02', section: 'kahvaltı', price: 690,
    name: ['Speed Kahvaltı Tabağı', 'Speed Breakfast Plate', 'طبق الفطور السريع'],
    desc: [
      'Peynir, zeytin, taze sebzeler, reçel, bal ve haşlanmış yumurtayla hızlı ama eksiksiz bir kahvaltı; yanında çay.',
      'A quick but complete breakfast of cheese, olives, fresh vegetables, jam, honey and a boiled egg, with tea.',
      'فطور سريع ومتكامل من الجبن والزيتون والخضار الطازجة والمربى والعسل وبيضة مسلوقة، مع الشاي.'] }),
  item({ id: 'simit-kahvalti', cat: 'breakfast-plates', photo: 'P02', section: 'kahvaltı', price: 710,
    name: ['Simit Kahvaltı', 'Simit Breakfast', 'فطور السميت'],
    desc: [
      'Taze simit, peynir ve mevsim sebzeleriyle sade bir kahvaltı; yanında çay.',
      'A simple breakfast of fresh simit, cheese and seasonal vegetables, with tea.',
      'فطور بسيط من السميت الطازج والجبن وخضار الموسم، مع الشاي.'],
  }),
  item({ id: 'benim-kahvaltim', cat: 'breakfast-plates', photo: 'P02', section: 'kahvaltı', price: 650,
    name: ['Benim Kahvaltım', 'My Breakfast', 'فطوري'],
    desc: [
      'Peynirler, şarküteri, zeytin, reçeller, tahin-pekmez ve tavada yumurtayla bol çeşitli bir kahvaltı tabağı.',
      'A generous breakfast plate with cheeses, cold cuts, olives, jams, tahini with molasses and pan-fried eggs.',
      'طبق فطور غني بالأجبان واللحوم الباردة والزيتون والمربيات والطحينة مع الدبس والبيض المقلي.'] }),
  item({ id: 'koy-kahvaltisi', cat: 'breakfast-plates', photo: 'P02', section: 'kahvaltı', price: 1550,
    name: ['Köy Kahvaltısı (2 kişilik)', 'Village Breakfast (for 2)', 'فطور القرية (لشخصين)'],
    desc: [
      'İki kişilik serpme köy kahvaltısı: peynir çeşitleri, şarküteri, sıcaklar, reçeller, kaymak ve demlik çay.',
      'A village-style breakfast spread for two: assorted cheeses, cold cuts, hot dishes, jams, clotted cream and a pot of tea.',
      'فطور قروي لشخصين: تشكيلة أجبان ولحوم باردة وأطباق ساخنة ومربيات وقشطة وإبريق شاي.'],
    review: true, notes: 'Review EN/AR for "burgu peynir", "acuka", "pot çay".' }),
  item({ id: 'sicak-kahvalti-tabagi', cat: 'breakfast-plates', photo: 'P02', section: 'kahvaltı', price: 730,
    name: ['Sıcak Kahvaltı Tabağı', 'Hot Breakfast Plate', 'طبق الفطور الساخن'],
    desc: [
      'Sigara böreği, menemen, sote mantar, patates ve ızgara sebzelerle sıcak bir kahvaltı tabağı.',
      'A hot breakfast plate with cheese rolls, menemen, sautéed mushrooms, potatoes and grilled vegetables.',
      'طبق فطور ساخن مع رولات الجبن والمنمن والفطر السوتيه والبطاطا والخضار المشوية.'] }),

  // P02 — omlet & yumurta / egg
  item({ id: 'beyaz-peynirli-omlet', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 340,
    name: ['Beyaz Peynirli Omlet', 'White Cheese Omelette', 'أومليت بالجبنة البيضاء'],
    desc: [
      'Beyaz peynirli yumuşak omlet, yeşillik ve patates kızartmasıyla.',
      'A soft omelette with white cheese, served with greens and fries.',
      'أومليت طري بالجبنة البيضاء، يقدَّم مع الخضار الورقية والبطاطا المقلية.'] }),
  item({ id: 'sucuklu-kasarli-omlet', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 340,
    name: ['Sucuklu-Kaşarlı Omlet', 'Sucuk & Kashar Omelette', 'أومليت بالسجق وجبنة القشار'],
    desc: [
      'Baharatlı sucuk ve eriyen kaşarla doyurucu bir omlet, yeşillikle.',
      'A hearty omelette with spiced sucuk and melted kashar cheese, served with greens.',
      'أومليت مشبع بالسجق المتبَّل وجبنة القشار الذائبة، مع الخضار الورقية.'] }),
  item({ id: 'sebzeli-omlet', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 310,
    name: ['Sebzeli Omlet', 'Vegetable Omelette', 'أومليت بالخضار'],
    desc: [
      'Mevsim sebzeleriyle hafif ve renkli bir omlet.',
      'A light, colourful omelette with seasonal vegetables.',
      'أومليت خفيف وملوَّن بخضار الموسم.'] }),
  item({ id: 'mantarli-omlet', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 310,
    name: ['Mantarlı Omlet', 'Mushroom Omelette', 'أومليت بالفطر'],
    desc: [
      'Sote mantarlı omlet, taze yeşillikle.',
      'An omelette with sautéed mushrooms and fresh greens.',
      'أومليت بالفطر السوتيه مع خضار ورقية طازجة.'] }),
  item({ id: 'kasarli-omlet', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 340,
    name: ['Kaşarlı Omlet', 'Kashar Cheese Omelette', 'أومليت بجبنة القشار'],
    desc: [
      'Eriyen kaşar peynirli klasik omlet.',
      'A classic omelette with melted kashar cheese.',
      'أومليت كلاسيكي بجبنة القشار الذائبة.'] }),
  item({ id: 'kavurmali-omlet', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 340,
    name: ['Kavurmalı Omlet', 'Kavurma Omelette', 'أومليت بالقاورما'],
    desc: [
      'Tavada kavrulmuş etle zenginleşen doyurucu bir omlet.',
      'A filling omelette with tender pan-roasted kavurma beef.',
      'أومليت مشبع مع لحم القاورما المحمَّص.'] }),
  item({ id: 'sucuklu-yumurta', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 330,
    name: ['Sucuklu Yumurta', 'Eggs with Sucuk', 'بيض بالسجق'],
    desc: [
      'Sahanda sucuklu yumurta, sıcak servis edilir.',
      'Eggs cooked in the pan with spiced sucuk, served hot.',
      'بيض مطبوخ في المقلاة مع السجق المتبَّل، يقدَّم ساخنًا.'] }),
  item({ id: 'biberli-yumurta', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 300,
    name: ['Biberli Yumurta', 'Eggs with Peppers', 'بيض بالفلفل'],
    desc: [
      'Köy biberiyle sahanda yumurta.',
      'Pan-cooked eggs with Turkish village peppers.',
      'بيض في المقلاة مع الفلفل القروي التركي.'] }),
  item({ id: 'sahanda-yumurta', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 260,
    name: ['Sahanda Yumurta', 'Pan-Fried Eggs', 'بيض مقلي في المقلاة'] }),
  item({ id: 'kavurmali-yumurta', cat: 'eggs', photo: 'P02', section: 'omlet & yumurta', price: 370,
    name: ['Kavurmalı Yumurta', 'Eggs with Kavurma', 'بيض بالقاورما'],
    desc: [
      'Kavurmayla sahanda yumurta; doyurucu bir kahvaltı klasiği.',
      'Pan-cooked eggs with kavurma beef, a hearty breakfast classic.',
      'بيض في المقلاة مع لحم القاورما، كلاسيكية فطور مشبعة.'],
    notes: 'Printed 40 gr kavurma here vs 70 gr in Kavurmalı Omlet — confirm.' }),
  // P01 — menemen is printed at the end of the başlangıç/starter section
  item({ id: 'sade-menemen', cat: 'eggs', photo: 'P01', section: 'başlangıç', price: 360,
    name: ['Sade Menemen', 'Classic Menemen', 'منمن سادة'] }),
  item({ id: 'sucuklu-menemen', cat: 'eggs', photo: 'P01', section: 'başlangıç', price: 400,
    name: ['Sucuklu Menemen', 'Menemen with Sucuk', 'منمن بالسجق'] }),
  item({ id: 'kavurmali-menemen', cat: 'eggs', photo: 'P01', section: 'başlangıç', price: 370,
    name: ['Kavurmalı Menemen', 'Menemen with Kavurma', 'منمن بالقاورما'] }),

  // P01 — tost
  item({ id: 'kasarli-tost', cat: 'toast', photo: 'P01', section: 'tost', price: 420,
    name: ['Kaşarlı Tost', 'Kashar Cheese Toastie', 'توست بجبنة القشار'] }),
  item({ id: 'beyaz-peynirli-domatesli-tost', cat: 'toast', photo: 'P01', section: 'tost', price: 410,
    name: ['Beyaz Peynirli-Domatesli Tost', 'White Cheese & Tomato Toastie', 'توست بالجبنة البيضاء والطماطم'] }),
  item({ id: 'ayvalik-tostu', cat: 'toast', photo: 'P01', section: 'tost', price: 530,
    name: ['Ayvalık Tostu', 'Ayvalık-Style Toastie', 'توست على طريقة أيفاليك'],
    notes: 'Fillings not printed — confirm with the branch.', review: true }),
  item({ id: 'karisik-tost', cat: 'toast', photo: 'P01', section: 'tost', price: 530,
    name: ['Karışık Tost', 'Mixed Toastie', 'توست مشكّل'] }),
  item({ id: 'kavurmali-tost', cat: 'toast', photo: 'P01', section: 'tost', price: 500,
    name: ['Kavurmalı Tost', 'Kavurma Toastie', 'توست بالقاورما'] }),
  item({ id: 'kasar-bazlamali-tost', cat: 'toast', photo: 'P01', section: 'tost', price: 390,
    name: ['Kaşar Bazlamalı Tost', 'Kashar Toastie on Bazlama Bread', 'توست بخبز البازلاما وجبنة القشار'] }),
  item({ id: 'karisik-bazlamali-tost', cat: 'toast', photo: 'P01', section: 'tost', price: 520,
    name: ['Karışık Bazlamalı Tost', 'Mixed Toastie on Bazlama Bread', 'توست مشكّل بخبز البازلاما'] }),
  item({ id: 'kavurma-bazlamali-tost', cat: 'toast', photo: 'P01', section: 'tost', price: 500,
    name: ['Kavurma Bazlamalı Tost', 'Kavurma Toastie on Bazlama Bread', 'توست بالقاورما بخبز البازلاما'] }),

  // P02 — gözleme
  item({ id: 'patatesli-gozleme', cat: 'gozleme', photo: 'P02', section: 'gözleme', price: 450,
    name: ['Patatesli Gözleme', 'Potato Gözleme', 'غوزلمة بالبطاطا'] }),
  item({ id: 'kasarli-gozleme', cat: 'gozleme', photo: 'P02', section: 'gözleme', price: 490,
    name: ['Kaşarlı Gözleme', 'Kashar Cheese Gözleme', 'غوزلمة بجبنة القشار'] }),
  item({ id: 'beyaz-peynirli-gozleme', cat: 'gozleme', photo: 'P02', section: 'gözleme', price: 520,
    name: ['Beyaz Peynirli Gözleme', 'White Cheese Gözleme', 'غوزلمة بالجبنة البيضاء'] }),
  item({ id: 'kavurmali-kasarli-gozleme', cat: 'gozleme', photo: 'P02', section: 'gözleme', price: 540,
    name: ['Kavurmalı-Kaşarlı Gözleme', 'Kavurma & Kashar Gözleme', 'غوزلمة بالقاورما وجبنة القشار'] }),
  item({ id: 'kasarli-sucuklu-gozleme', cat: 'gozleme', photo: 'P02', section: 'gözleme', price: 550,
    name: ['Kaşarlı-Sucuklu Gözleme', 'Kashar & Sucuk Gözleme', 'غوزلمة بجبنة القشار والسجق'] }),
];
