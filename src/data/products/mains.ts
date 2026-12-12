import { item } from '../build';

const STICKER = 'Price is a handwritten sticker over the printed price.';

export const mainsProducts = [
  // P09 — kırmızı et / beef. Every price on this page is a handwritten sticker.
  item({ id: 'cafe-de-paris', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1110, sticker: true, notes: STICKER,
    name: ['Café De Paris', 'Café de Paris Steak', 'ستيك كافيه دو باريس'],
    desc: [
      'Café de Paris tereyağı soslu bonfile, yeşillik ve tava patatesle.',
      'Beef tenderloin with Café de Paris butter sauce, greens and pan-fried potatoes.',
      'فيليه لحم بصلصة زبدة كافيه دو باري، مع الخضار الورقية والبطاطا المقلية بالمقلاة.'] }),
  item({ id: 'mushroom-steak', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1230, sticker: true, notes: STICKER,
    name: ['Mushroom Steak', 'Mushroom Steak', 'ستيك بالفطر'],
    desc: [
      'Kremalı mantar soslu bonfile, sebze ve tava patatesle.',
      'Beef tenderloin in a creamy mushroom sauce, with vegetables and pan-fried potatoes.',
      'فيليه لحم بصلصة الفطر بالكريمة، مع الخضار والبطاطا المقلية بالمقلاة.'] }),
  item({ id: 'izgara-bonfile', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1120, sticker: true, notes: STICKER,
    name: ['Izgara Bonfile', 'Grilled Beef Tenderloin', 'فيليه لحم مشوي'],
    desc: [
      'Izgara bonfile, mevsim sebzeleri ve tava patatesle.',
      'Grilled beef tenderloin with seasonal vegetables and pan-fried potatoes.',
      'فيليه لحم مشوي مع خضار الموسم والبطاطا المقلية بالمقلاة.'] }),
  item({ id: 'dallas-steak', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1330, sticker: true, notes: STICKER,
    name: ['Dallas Steak', 'Dallas Steak', 'ستيك دالاس'],
    desc: [
      'Kemikli dana pirzola, közlenmiş sebzeler ve tava patatesle.',
      'Bone-in beef chop with roasted vegetables and pan-fried potatoes.',
      'ريش لحم بقري بالعظم مع خضار مشوية وبطاطا مقلية بالمقلاة.'] }),
  item({ id: 'antrikot-izgara', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1200, sticker: true, notes: STICKER,
    name: ['Antrikot Izgara (200 gr)', 'Grilled Entrecôte (200 g)', 'أنتريكوت مشوي (200 غ)'],
    desc: [
      'Demi-glace soslu ızgara antrikot, közlenmiş biber ve patatesle.',
      'Grilled entrecôte with demi-glace sauce, roasted pepper and potatoes.',
      'أنتريكوت مشوي بصلصة الديمي غلاس، مع فلفل مشوي وبطاطا.'] }),
  item({ id: 'guvec-kavurma-et', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1160, sticker: true, notes: STICKER,
    name: ['Güveç Kavurma', 'Beef Kavurma Casserole', 'قاورما لحم في الطاجن'],
    desc: [
      'Soğan, sarımsak, domates ve biberle güveçte pişen dana eti.',
      'Beef cooked in a clay pot with onion, garlic, tomato and pepper.',
      'لحم بقري مطبوخ في قدر فخاري مع البصل والثوم والطماطم والفلفل.'],
    review: true }),
  item({ id: 'ev-usulu-lokum', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1200, sticker: true, notes: STICKER,
    name: ['Ev Usulü Lokum', 'House Lokum Steak', 'ستيك لوكوم على طريقة البيت'],
    desc: [
      'Lokum gibi yumuşak bonfile, elma dilim patates ve yeşillikle.',
      'Melt-in-the-mouth beef tenderloin with potato wedges and greens.',
      'فيليه لحم طري يذوب في الفم، مع شرائح البطاطا والخضار الورقية.'] }),
  item({ id: 'karisik-izgara', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 2090, sticker: true, notes: STICKER,
    name: ['Karışık Izgara', 'Mixed Grill', 'مشاوي مشكّلة'],
    desc: [
      'Bonfile, antrikot, köfte ve tavuktan oluşan karışık ızgara; pilav ve patatesle.',
      'A mixed grill of beef tenderloin, entrecôte, meatballs and chicken, with pilaf and fries.',
      'مشاوي مشكَّلة من الفيليه والأنتريكوت والكفتة والدجاج، مع الأرز والبطاطا.'],
    review: true }),
  item({ id: 'ev-usulu-kebap', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1150, sticker: true, notes: STICKER,
    name: ['Ev Usulü Kebap', 'House Kebab', 'كباب على طريقة البيت'],
    desc: [
      'Közlenmiş patlıcan ve süzme yoğurt üzerinde dilimlenmiş et, tereyağlı sos ile.',
      'Sliced beef on smoky aubergine and strained yoghurt, finished with butter sauce.',
      'شرائح لحم على باذنجان مشوي ولبن مصفّى، مع صلصة الزبدة.'] }),
  item({ id: 'izgara-kofte', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1050, sticker: true, notes: STICKER,
    name: ['Izgara Köfte', 'Grilled Meatballs', 'كفتة مشوية'],
    desc: [
      'Izgara köfte, pilav, patates ve yeşillikle.',
      'Grilled meatballs with pilaf, fries and greens.',
      'كفتة مشوية مع الأرز والبطاطا والخضار الورقية.'] }),
  item({ id: 'kasarli-kofte', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1040, sticker: true, notes: STICKER,
    name: ['Kaşarlı Köfte', 'Meatballs with Kashar Cheese', 'كفتة بجبنة القشار'],
    desc: [
      'İçi kaşarlı ızgara köfte, pilav ve patatesle.',
      'Grilled meatballs filled with kashar cheese, with pilaf and fries.',
      'كفتة مشوية محشوة بجبنة القشار، مع الأرز والبطاطا.'] }),
  item({ id: 'sac-tava', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1200, sticker: true, notes: STICKER,
    name: ['Sac Tava', 'Sac Tava (Sizzling Beef Pan)', 'صاج تافا (لحم على الصاج)'],
    desc: [
      'Sacda soğan, biber ve domatesle sotelenmiş et; pilavla.',
      'Beef sautéed on the sac pan with onion, pepper and tomato, served with pilaf.',
      'لحم مُشوَّح على الصاج مع البصل والفلفل والطماطم، يقدَّم مع الأرز.'] }),
  item({ id: 'celtik-kebabi', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1160, sticker: true, notes: STICKER,
    name: ['Çeltik Kebabı', 'Çeltik Kebab', 'كباب تشلتيك'],
    desc: [
      'Çıtır patates üzerinde köfte ve bonfile, domates sosu ve yoğurtla.',
      'Meatballs and beef on crispy potatoes, with tomato sauce and yoghurt.',
      'كفتة ولحم على بطاطا مقرمشة، مع صلصة الطماطم واللبن.'],
    review: true }),
  item({ id: 'bonfile-sarma', cat: 'beef', photo: 'P09', section: 'kırmızı et', price: 1210, sticker: true, confidence: 'low',
    notes: 'Handwritten sticker; third digit unclear (1050 or 1070). Must be confirmed.',
    name: ['Bonfile Sarma', 'Stuffed Beef Tenderloin Roll', 'لفائف فيليه اللحم'],
    desc: [
      'Biber, mantar ve mısırla sarılmış bonfile; sebze ve bulgur pilavıyla.',
      'Beef tenderloin rolled with peppers, mushrooms and corn, served with vegetables and bulgur.',
      'فيليه لحم ملفوف بالفلفل والفطر والذرة، مع الخضار والبرغل.'] }),

  // P10 — tavuk / chicken
  item({ id: 'krema-mantar-soslu-tavuk', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 680,
    name: ['Krema Mantar Soslu Tavuk', 'Chicken in Creamy Mushroom Sauce', 'دجاج بصلصة الفطر والكريمة'],
    desc: [
      'Kremalı mantar soslu tavuk göğsü, makarna ve yeşillikle.',
      'Chicken breast in a creamy mushroom sauce, with pasta and greens.',
      'صدر دجاج بصلصة الفطر بالكريمة، مع المعكرونة والخضار الورقية.'] }),
  item({ id: 'kori-soslu-tavuk', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 640,
    name: ['Köri Soslu Tavuk', 'Curry Chicken', 'دجاج بصلصة الكاري'],
    desc: [
      'Hafif baharatlı köri soslu tavuk, makarnayla.',
      'Chicken in a mildly spiced curry sauce, served with pasta.',
      'دجاج بصلصة الكاري المعتدلة، يقدَّم مع المعكرونة.'] }),
  item({ id: 'barbeku-soslu-tavuk', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 680,
    name: ['Barbekü Soslu Tavuk', 'Barbecue Chicken', 'دجاج بصلصة الباربكيو'],
    desc: [
      'Barbekü soslu tavuk göğsü, taze yeşillikle.',
      'Chicken breast glazed with barbecue sauce, with fresh greens.',
      'صدر دجاج بصلصة الباربكيو، مع خضار ورقية طازجة.'] }),
  item({ id: 'soya-soslu-tavuk', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 680,
    name: ['Soya Soslu Tavuk', 'Soy Sauce Chicken', 'دجاج بصلصة الصويا'],
    desc: [
      'Soya soslu tavuk göğsü, taze yeşillikle.',
      'Chicken breast in soy sauce, with fresh greens.',
      'صدر دجاج بصلصة الصويا، مع خضار ورقية طازجة.'] }),
  item({ id: 'chicken-meksika', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 700,
    name: ['Chicken Meksika', 'Mexican-Style Chicken', 'دجاج على الطريقة المكسيكية'],
    desc: [
      'Jalapeñolu, hafif acılı Meksika usulü tavuk; makarnayla.',
      'Mexican-style chicken with a little jalapeño heat, served with pasta.',
      'دجاج على الطريقة المكسيكية مع لمسة من الهالابينو، يقدَّم مع المعكرونة.'] }),
  item({ id: 'pilic-schnitzel', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 620,
    name: ['Piliç Schnitzel', 'Chicken Schnitzel', 'شنيتزل دجاج'],
    desc: [
      'Çıtır pane tavuk, patates püresi ve yeşillikle.',
      'Crispy breaded chicken with mashed potatoes and greens.',
      'دجاج مقرمش بالبقسماط مع البطاطا المهروسة والخضار الورقية.'] }),
  item({ id: 'pesto-soslu-tavuk', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 710,
    name: ['Pesto Soslu Tavuk', 'Pesto Chicken', 'دجاج بصلصة البيستو'],
    desc: [
      'Biber ve mantarla pesto soslu tavuk, makarnayla.',
      'Chicken with peppers, mushrooms and pesto, served with pasta.',
      'دجاج مع الفلفل والفطر وصلصة البيستو، يقدَّم مع المعكرونة.'] }),
  item({ id: 'pilic-but-kulbasti', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 660,
    name: ['Piliç But Külbastı', 'Grilled Flattened Chicken Thigh', 'فخذ دجاج كولباستي مشوي'],
    desc: [
      'Izgara tavuk but külbastı, patates ve pilavla.',
      'Flattened grilled chicken thigh with potatoes and pilaf.',
      'فخذ دجاج مشوي مفرود، مع البطاطا والأرز.'],
    review: true }),
  item({ id: 'gogus-kulbasti', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 660,
    name: ['Göğüs Külbastı', 'Grilled Flattened Chicken Breast', 'صدر دجاج كولباستي مشوي'],
    desc: [
      'Izgara tavuk göğsü külbastı, patates ve pilavla.',
      'Flattened grilled chicken breast with potatoes and pilaf.',
      'صدر دجاج مشوي مفرود، مع البطاطا والأرز.'],
    review: true }),
  item({ id: 'guvec-kavurma-tavuk', cat: 'chicken', photo: 'P10', section: 'tavuk', price: 700,
    name: ['Güveç Kavurma (Tavuk)', 'Chicken Kavurma Casserole', 'قاورما دجاج في الطاجن'],
    desc: [
      'Domates, biber ve soğanla güveçte pişen tavuk.',
      'Chicken cooked in a clay pot with tomato, pepper and onion.',
      'دجاج مطبوخ في قدر فخاري مع الطماطم والفلفل والبصل.'],
    review: true }),

  // P03 / P04 — makarna / pasta (P04 is a second photo of the same page)
  item({ id: 'spagetti-bolognese', cat: 'pasta', photo: 'P03', section: 'makarna', price: 480,
    name: ['Spagetti Bolognese', 'Spaghetti Bolognese', 'سباغيتي بولونيز'],
    desc: [
      'Kıymalı bolonez soslu spagetti.',
      'Spaghetti with a minced-beef bolognese sauce.',
      'سباغيتي بصلصة البولونيز باللحم المفروم.'] }),
  item({ id: 'spagetti-napolitan', cat: 'pasta', photo: 'P03', section: 'makarna', price: 520,
    name: ['Spagetti Napolitan', 'Spaghetti Napoletana', 'سباغيتي نابوليتان'],
    desc: [
      'Domates soslu spagetti, parmesanla.',
      'Spaghetti in tomato sauce with parmesan.',
      'سباغيتي بصلصة الطماطم مع البارميزان.'] }),
  item({ id: 'penne-arrabiata', cat: 'pasta', photo: 'P03', section: 'makarna', price: 460,
    name: ['Penne Arrabiata', 'Penne Arrabbiata', 'بيني أرابياتا'],
    desc: [
      'Acılı domates soslu penne, zeytin ve parmesanla.',
      'Penne in a spicy tomato sauce with olives and parmesan.',
      'بيني بصلصة الطماطم الحارة مع الزيتون والبارميزان.'] }),
  item({ id: 'fettucine-alfredo', cat: 'pasta', photo: 'P03', section: 'makarna', price: 590,
    name: ['Fettucine Alfredo', 'Fettuccine Alfredo', 'فيتوتشيني ألفريدو'],
    desc: [
      'Tavuk ve mantarlı kremalı fettuccine, parmesanla.',
      'Creamy fettuccine with chicken and mushrooms, topped with parmesan.',
      'فيتوتشيني بالكريمة مع الدجاج والفطر والبارميزان.'] }),
  item({ id: 'tortellini', cat: 'pasta', photo: 'P03', section: 'makarna', price: 500,
    name: ['Tortellini', 'Tortellini', 'تورتيليني'],
    desc: [
      'Kremalı mantar soslu tortellini.',
      'Tortellini in a creamy mushroom sauce.',
      'تورتيليني بصلصة الفطر بالكريمة.'] }),
  item({ id: 'penne-chicken-pesto', cat: 'pasta', photo: 'P03', section: 'makarna', price: 550,
    name: ['Penne Chicken Pesto', 'Penne Chicken Pesto', 'بيني بالدجاج والبيستو'],
    desc: [
      'Izgara tavuk ve mantarlı kremalı pesto penne.',
      'Penne with grilled chicken, mushrooms and a creamy pesto sauce.',
      'بيني مع الدجاج المشوي والفطر وصلصة البيستو بالكريمة.'],
    notes: 'Pesto is in the dish name but not in the printed description.' }),
  item({ id: 'penne-beef-arrabiata', cat: 'pasta', photo: 'P03', section: 'makarna', price: 570,
    name: ['Penne Beef Arrabiata', 'Penne Beef Arrabbiata', 'بيني أرابياتا باللحم'],
    desc: [
      'Izgara et dilimleriyle acılı domates soslu penne.',
      'Penne in spicy tomato sauce with slices of grilled beef.',
      'بيني بصلصة الطماطم الحارة مع شرائح اللحم المشوي.'] }),
  item({ id: 'klasik-manti', cat: 'pasta', photo: 'P03', section: 'makarna', price: 560,
    name: ['Klasik Mantı', 'Classic Mantı (Turkish Dumplings)', 'مانتي كلاسيكي (زلابية تركية)'],
    desc: [
      'Yoğurt ve domates sosuyla geleneksel mantı.',
      'Traditional Turkish dumplings with yoghurt and tomato sauce.',
      'مانتي تركي تقليدي مع اللبن وصلصة الطماطم.'] }),
  item({ id: 'citir-manti', cat: 'pasta', photo: 'P03', section: 'makarna', price: 570,
    name: ['Çıtır Mantı', 'Crispy Mantı', 'مانتي مقرمش'],
    desc: [
      'Çıtır kızarmış mantı, yoğurt ve domates sosuyla.',
      'Crispy fried dumplings with yoghurt and tomato sauce.',
      'مانتي مقلي مقرمش مع اللبن وصلصة الطماطم.'] }),

  // P03 — noodle
  item({ id: 'tavuklu-noodle', cat: 'noodle', photo: 'P03', section: 'noodle', price: 460,
    name: ['Tavuklu Noodle', 'Chicken Noodles', 'نودلز بالدجاج'],
    desc: [
      'Asya usulü sebzeler ve soya sosuyla tavuklu noodle.',
      'Chicken noodles with Asian-style vegetables and soy sauce.',
      'نودلز بالدجاج مع خضار على الطريقة الآسيوية وصلصة الصويا.'] }),
  item({ id: 'dana-etli-noodle', cat: 'noodle', photo: 'P03', section: 'noodle', price: 550,
    name: ['Dana Etli Noodle', 'Beef Noodles', 'نودلز باللحم البقري'],
    desc: [
      'Asya usulü sebzeler ve tatlı-ekşi sosla dana etli noodle.',
      'Beef noodles with Asian-style vegetables and sweet and sour sauce.',
      'نودلز باللحم مع خضار على الطريقة الآسيوية وصلصة حلوة وحامضة.'] }),
  item({ id: 'sebzeli-noodle', cat: 'noodle', photo: 'P03', section: 'noodle', price: 480,
    name: ['Sebzeli Noodle', 'Vegetable Noodles', 'نودلز بالخضار'],
    desc: [
      'Asya usulü sebzelerle hafif bir noodle.',
      'Light noodles tossed with Asian-style vegetables.',
      'نودلز خفيفة مع خضار على الطريقة الآسيوية.'] }),

  // P06 / P07 — pizza (two photos of the same page)
  item({ id: 'pizza-margarita', cat: 'pizza', photo: 'P06', section: 'pizza', price: 480,
    name: ['Margarita', 'Margherita', 'مارغريتا'],
    desc: [
      'Domates sos, mozzarella ve fesleğenle klasik margherita.',
      'The classic: tomato sauce, mozzarella and basil.',
      'الكلاسيكية: صلصة الطماطم والموزاريلا والريحان.'] }),
  item({ id: 'pizza-jamaica', cat: 'pizza', photo: 'P06', section: 'pizza', price: 540,
    name: ['Jamaica', 'Jamaica', 'جامايكا'],
    desc: [
      'Şarküteri, mantar ve mısırlı bol malzemeli pizza.',
      'A loaded pizza with cold cuts, mushrooms and corn.',
      'بيتزا غنية باللحوم الباردة والفطر والذرة.'] }),
  item({ id: 'pizza-tuna', cat: 'pizza', photo: 'P06', section: 'pizza', price: 610,
    name: ['Tuna', 'Tuna', 'تونة'],
    desc: [
      'Ton balığı, soğan ve mozzarellalı pizza.',
      'Pizza with tuna, onion and mozzarella.',
      'بيتزا بالتونة والبصل والموزاريلا.'] }),
  item({ id: 'pizza-texas-bbq', cat: 'pizza', photo: 'P06', section: 'pizza', price: 640,
    name: ['Texas BBQ', 'Texas BBQ', 'تكساس باربكيو'],
    desc: [
      'Sucuk, biber ve barbekü soslu, hafif acılı pizza.',
      'A slightly spicy pizza with sucuk, peppers and barbecue sauce.',
      'بيتزا حارة قليلًا بالسجق والفلفل وصلصة الباربكيو.'] }),
  item({ id: 'pizza-mega-mix', cat: 'pizza', photo: 'P06', section: 'pizza', price: 620,
    name: ['Mega Mix', 'Mega Mix', 'ميغا ميكس'],
    desc: [
      'Et ve şarküteri sevenler için karışık malzemeli pizza.',
      'A mixed pizza for meat lovers, with several cold cuts and beef.',
      'بيتزا مشكَّلة لمحبي اللحوم مع تشكيلة من اللحوم الباردة واللحم.'] }),
  item({ id: 'pizza-vegeterian', cat: 'pizza', photo: 'P06', section: 'pizza', price: 500,
    name: ['Vegeterian', 'Vegetarian', 'نباتية'],
    desc: [
      'Mantar, biber, zeytin ve mısırla bol sebzeli pizza.',
      'A veggie-packed pizza with mushrooms, peppers, olives and corn.',
      'بيتزا غنية بالخضار مع الفطر والفلفل والزيتون والذرة.'],
    notes: 'Spelled "Vegeterian" on the printed menu. "Vegetarian" in EN is a name only, not a verified dietary claim.' }),
  item({ id: 'pizza-acapulco', cat: 'pizza', photo: 'P06', section: 'pizza', price: 640,
    name: ['Acapulco', 'Acapulco', 'أكابولكو'],
    desc: [
      'Tavuk, biber ve jalapeñolu pizza.',
      'Pizza with chicken, peppers and jalapeño.',
      'بيتزا بالدجاج والفلفل والهالابينو.'] }),
  item({ id: 'pizza-tex-mex', cat: 'pizza', photo: 'P06', section: 'pizza', price: 610,
    name: ['Tex Mex', 'Tex-Mex', 'تكس مكس'],
    desc: [
      'Et parçaları, soğan ve jalapeñoyla Tex-Mex pizza.',
      'Tex-Mex pizza with beef, onion and jalapeño.',
      'بيتزا تكس مكس باللحم والبصل والهالابينو.'] }),
  item({ id: 'pizza-meksikana', cat: 'pizza', photo: 'P06', section: 'pizza', price: 630,
    name: ['Meksikana', 'Mexicana', 'مكسيكانا'],
    desc: [
      'Et, mantar, biber ve mısırlı pizza.',
      'Pizza with beef, mushrooms, peppers and corn.',
      'بيتزا باللحم والفطر والفلفل والذرة.'] }),

  // P02 — pide
  item({ id: 'kasarli-pide', cat: 'pide', photo: 'P02', section: 'pide', price: 560,
    name: ['Kaşarlı Pide', 'Kashar Cheese Pide', 'بيده بجبنة القشار'] }),
  item({ id: 'kasarli-sucuklu-pide', cat: 'pide', photo: 'P02', section: 'pide', price: 640,
    name: ['Kaşarlı-Sucuklu Pide', 'Kashar & Sucuk Pide', 'بيده بجبنة القشار والسجق'] }),
  item({ id: 'kasarli-kavurmali-pide', cat: 'pide', photo: 'P02', section: 'pide', price: 590,
    name: ['Kaşarlı-Kavurmalı Pide', 'Kashar & Kavurma Pide', 'بيده بجبنة القشار والقاورما'] }),
  item({ id: 'kiymali-pide', cat: 'pide', photo: 'P02', section: 'pide', price: 630,
    name: ['Kıymalı Pide', 'Minced Beef Pide', 'بيده باللحم المفروم'] }),
];
