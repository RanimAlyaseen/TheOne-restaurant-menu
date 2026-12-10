/**
 * Short descriptions written by NemoTech for items the printed menu lists by
 * name and price only (Ranim, 9 Dec 2026: "don't leave the description blank").
 * They describe what the dish generally is, in a warm tone, without claiming
 * weights, counts or ingredients the menu does not state. The restaurant must
 * confirm or correct them before launch (ADR-018). Never used when the printed
 * menu has its own description.
 */
type Tri = readonly [tr: string, en: string, ar: string];

export const writtenDescriptions: Record<string, Tri> = {
  // Breakfast: eggs
  'sahanda-yumurta': [
    'Sahanda tereyağıyla pişen, sarısı akışkan klasik yumurta. Ekmeğinizi batırmaya hazır olun.',
    'Classic eggs cooked in butter in a small pan, with soft runny yolks made for dipping your bread.',
    'بيض كلاسيكي مطبوخ بالزبدة في مقلاة صغيرة، صفاره طري ومثالي لغمس الخبز.',
  ],
  'sade-menemen': [
    'Domates, biber ve yumurtanın tavada buluştuğu sulu, sıcak, gerçek Türk kahvaltı klasiği.',
    'The Turkish breakfast classic: eggs gently scrambled with tomatoes and peppers, served hot in the pan.',
    'كلاسيكية الفطور التركي: بيض مخفوق بهدوء مع الطماطم والفلفل، يقدَّم ساخنًا في المقلاة.',
  ],
  'sucuklu-menemen': [
    'Klasik menemenin baharatlı sucukla buluşan doyurucu hali.',
    'Our classic menemen made heartier with slices of spiced Turkish sucuk.',
    'المنمن الكلاسيكي بنكهة أغنى مع شرائح السجق التركي المتبَّل.',
  ],
  'kavurmali-menemen': [
    'Menemenin lezzeti, tavada kavrulmuş etle daha da zenginleşiyor.',
    'Menemen made richer with tender, pan-roasted kavurma beef.',
    'منمن بطعم أغنى مع لحم القاورما المحمّص الطري.',
  ],

  // Breakfast: toasties
  'kasarli-tost': [
    'Bol kaşarla, çıtır çıtır kızarmış, uzayan peynirli klasik tost.',
    'The classic toastie: crisp golden bread with plenty of melting kashar cheese.',
    'التوست الكلاسيكي: خبز ذهبي مقرمش مع كمية وافرة من جبنة القشار الذائبة.',
  ],
  'beyaz-peynirli-domatesli-tost': [
    'Beyaz peynirin tuzlu lezzeti ve taze domatesle hafif, ferah bir tost.',
    'A light, fresh toastie with salty white cheese and juicy tomato.',
    'توست خفيف ومنعش بالجبنة البيضاء المالحة والطماطم الطازجة.',
  ],
  'ayvalik-tostu': [
    'Ege usulü, içi dolu dolu, doyurucu ünlü Ayvalık tostu.',
    'The famous Aegean-style Ayvalık toastie: generously filled and seriously filling.',
    'توست أيفاليك الشهير على طريقة بحر إيجه، محشو بسخاء ومُشبِع.',
  ],
  'karisik-tost': [
    'Kaşar ve sucuğun buluştuğu, her zaman kazanan karışık tost.',
    'The always-popular mixed toastie with kashar cheese and sucuk.',
    'التوست المشكّل المحبوب دائمًا بجبنة القشار والسجق.',
  ],
  'kavurmali-tost': [
    'Kavurmanın doyurucu lezzeti, çıtır tost ekmeğinde.',
    'Rich, tender kavurma beef pressed into crisp toasted bread.',
    'لحم القاورما الطري والغني داخل خبز توست مقرمش.',
  ],
  'kasar-bazlamali-tost': [
    'Yumuşacık bazlama ekmeğinde, eriyen kaşarla köy usulü tost.',
    'Village-style toastie on soft bazlama flatbread with melting kashar cheese.',
    'توست على الطريقة الريفية بخبز البازلاما الطري وجبنة القشار الذائبة.',
  ],
  'karisik-bazlamali-tost': [
    'Bazlamanın yumuşaklığı, karışık tostun bol lezzetiyle.',
    'Our mixed toastie made on soft, fluffy bazlama flatbread.',
    'التوست المشكّل على خبز البازلاما الطري الهش.',
  ],
  'kavurma-bazlamali-tost': [
    'Bazlama arasında kavurma: doyurucu ve tam bir sabah keyfi.',
    'Kavurma beef in soft bazlama flatbread: hearty and satisfying.',
    'قاورما داخل خبز البازلاما الطري، وجبة مُشبعة ولذيذة.',
  ],

  // Breakfast: gözleme
  'patatesli-gozleme': [
    'İnce açılmış hamur, baharatlı patates harcıyla sacda pişer.',
    'Thin hand-rolled dough filled with seasoned potato and cooked on the griddle.',
    'عجينة رقيقة محشوة بالبطاطا المتبّلة ومطهوة على الصاج.',
  ],
  'kasarli-gozleme': [
    'Sacda kızaran ince hamur, içinde uzayan kaşar peyniri.',
    'Thin griddle-cooked dough with stretchy, melted kashar cheese inside.',
    'عجينة رقيقة على الصاج مع جبنة القشار الذائبة في الداخل.',
  ],
  'beyaz-peynirli-gozleme': [
    'Beyaz peynirli, ince ve çıtır, geleneksel gözleme.',
    'Traditional gözleme: thin, crisp dough filled with white cheese.',
    'غوزلمة تقليدية بعجينة رقيقة مقرمشة محشوة بالجبنة البيضاء.',
  ],
  'kavurmali-kasarli-gozleme': [
    'Kavurma ve kaşarın sacda buluştuğu doyurucu gözleme.',
    'A hearty gözleme filled with kavurma beef and melted kashar cheese.',
    'غوزلمة مُشبعة محشوة بلحم القاورما وجبنة القشار الذائبة.',
  ],
  'kasarli-sucuklu-gozleme': [
    'Kaşar ve sucukla dolu, sıcacık ve lezzetli gözleme.',
    'Warm gözleme filled with kashar cheese and spiced sucuk.',
    'غوزلمة دافئة محشوة بجبنة القشار والسجق المتبَّل.',
  ],

  // Quick bites
  'sogan-halkasi': [
    'Altın renginde kızarmış, dışı çıtır içi yumuşak soğan halkaları.',
    'Golden onion rings, crunchy outside and soft inside.',
    'حلقات بصل ذهبية، مقرمشة من الخارج وطرية من الداخل.',
  ],
  nugget: [
    'Çıtır kaplamalı tavuk parçaları; paylaşmak için birebir.',
    'Crispy coated chicken bites, perfect for sharing.',
    'قطع دجاج بطبقة مقرمشة، مثالية للمشاركة.',
  ],
  'sigara-boregi': [
    'İnce yufkaya sarılıp kızartılan, peynirli çıtır börekler.',
    'Thin pastry rolled around cheese and fried until crisp.',
    'رقائق عجين رفيعة ملفوفة حول الجبن ومقلية حتى تصبح مقرمشة.',
  ],

  // Pide
  'kasarli-pide': [
    'Taş fırından çıkan çıtır hamur üstünde bol kaşar.',
    'Crisp oven-baked pide topped with plenty of melted kashar cheese.',
    'بيدا مخبوزة في الفرن ومقرمشة، مغطاة بكمية وافرة من جبنة القشار.',
  ],
  'kasarli-sucuklu-pide': [
    'Kaşarın üstünde baharatlı sucuk: pide sevenlerin favorisi.',
    'Kashar cheese topped with spiced sucuk: a pide lovers’ favourite.',
    'جبنة القشار مع السجق المتبّل، المفضّلة لدى محبي البيدا.',
  ],
  'kasarli-kavurmali-pide': [
    'Eriyen kaşar ve kavurmayla doyurucu, fırından sıcak pide.',
    'Hot from the oven: pide with melted kashar and tender kavurma beef.',
    'بيدا ساخنة من الفرن مع جبنة القشار الذائبة ولحم القاورما الطري.',
  ],
  'kiymali-pide': [
    'Kıymalı harcıyla, fırından çıtır çıtır klasik pide.',
    'The classic pide with a savoury minced-beef topping, baked until crisp.',
    'البيدا الكلاسيكية مع حشوة اللحم المفروم، مخبوزة حتى تصبح مقرمشة.',
  ],

  // Desserts: cakes
  trilece: [
    'Üç çeşit sütle ıslanmış, karamel kaplı, hafif ve yumuşacık tatlı.',
    'A light sponge soaked in three kinds of milk and topped with caramel.',
    'كعكة إسفنجية خفيفة مشبعة بثلاثة أنواع من الحليب ومغطاة بالكراميل.',
  ],
  tiramisu: [
    'Kahveye batırılmış kedidili ve kremamsı mascarpone katlarıyla İtalyan klasiği.',
    'The Italian classic: coffee-soaked ladyfingers layered with creamy mascarpone.',
    'الحلوى الإيطالية الكلاسيكية: بسكويت مغموس بالقهوة مع طبقات من كريمة الماسكاربوني.',
  ],
  'cheesecake-frambuazli': [
    'Kremamsı cheesecake, ekşi-tatlı frambuaz sosuyla.',
    'Creamy cheesecake with a sweet-tart raspberry topping.',
    'تشيز كيك كريمي مع صلصة توت العليق الحلوة الحامضة.',
  ],
  'cheesecake-limonlu': [
    'Kremamsı dokusu ve ferah limon aromasıyla hafif ekşi, ipeksi cheesecake.',
    'Silky, creamy cheesecake with a fresh, zesty lemon tang.',
    'تشيز كيك ناعم وكريمي بنكهة الليمون المنعشة.',
  ],
  brownie: [
    'Yoğun çikolatalı, içi nemli, dışı hafif çıtır brownie.',
    'Rich chocolate brownie, fudgy inside with a light crust.',
    'براوني غني بالشوكولاتة، طري من الداخل بقشرة خفيفة.',
  ],
  'mono-latte': [
    'Kahve ve süt notalarının buluştuğu, tek kişilik zarif pasta.',
    'An elegant single-serve cake inspired by the flavours of coffee and milk.',
    'كعكة أنيقة لشخص واحد مستوحاة من نكهتي القهوة والحليب.',
  ],
  magnolia: [
    'Kat kat bisküvi ve hafif kremadan oluşan, kaşık kaşık yenen hafif tatlı.',
    'A light spoon dessert of soft cream layered with biscuit.',
    'حلوى خفيفة بالملعقة من طبقات الكريمة الناعمة والبسكويت.',
  ],
  'san-sebastian': [
    'Üstü karamelize, içi akışkan ve kremamsı ünlü Bask cheesecake’i.',
    'The famous Basque burnt cheesecake: caramelised on top, soft and creamy inside.',
    'تشيز كيك الباسك الشهير: محروق قليلًا من الأعلى، طري وكريمي من الداخل.',
  ],
  'orman-meyveli-pasta': [
    'Hafif krema ve orman meyveleriyle ferah, renkli bir dilim.',
    'A fresh, colourful slice with light cream and forest berries.',
    'شريحة منعشة وملوّنة بالكريمة الخفيفة وتوت الغابة.',
  ],
  'cikolatali-pasta': [
    'Çikolata sevenler için yumuşak kek ve bol çikolatalı kremadan bir dilim.',
    'For chocolate lovers: soft sponge with plenty of chocolate cream.',
    'لعشاق الشوكولاتة: كعكة طرية مع الكثير من كريمة الشوكولاتة.',
  ],
  'mozaik-pasta': [
    'Çikolata ve bisküvinin buluştuğu, nostaljik mozaik pasta.',
    'Nostalgic mosaic cake of chocolate and biscuit pieces.',
    'كعكة الموزاييك الكلاسيكية من الشوكولاتة وقطع البسكويت.',
  ],
  'profiterol-pasta': [
    'Profiterolün kremalı, çikolatalı lezzeti pasta dilimi halinde.',
    'All the cream and chocolate of profiteroles in a cake slice.',
    'كل طعم البروفيترول بالكريمة والشوكولاتة في شريحة كعك.',
  ],
  'balli-marlenka': [
    'Ballı ince katlar ve hafif kremayla, ağızda dağılan Marlenka.',
    'Marlenka: thin honey layers with a light cream that melts in the mouth.',
    'مارلينكا: طبقات رقيقة بالعسل مع كريمة خفيفة تذوب في الفم.',
  ],
  'cikolatali-marlenka': [
    'Marlenka’nın ince katları, bu kez bol çikolatayla.',
    'The thin layers of Marlenka, this time with plenty of chocolate.',
    'طبقات المارلينكا الرقيقة، هذه المرة مع الكثير من الشوكولاتة.',
  ],
  'fistik-soleni': [
    'Antep fıstığı sevenlere: bol fıstıklı, göz alıcı bir tatlı.',
    'For pistachio lovers: a showpiece dessert full of pistachio.',
    'لعشاق الفستق الحلبي: حلوى مميزة غنية بالفستق.',
  ],
  'dondurmali-sutlac': [
    'Fırında pişmiş geleneksel sütlaç, yanında dondurmayla.',
    'Traditional Turkish rice pudding served with ice cream.',
    'أرز بالحليب على الطريقة التركية يقدَّم مع الآيس كريم.',
  ],

  // Desserts: hot
  waffle: [
    'Sıcak, çıtır waffle; tatlı bir mola için ideal.',
    'A warm, crisp waffle, made for a sweet break.',
    'وافل دافئ ومقرمش، مثالي لاستراحة حلوة.',
  ],
  fondu: [
    'Eriyen çikolataya batırmalık lezzetler; paylaşmak için harika.',
    'Melted chocolate with treats for dipping. Great for sharing.',
    'شوكولاتة ذائبة مع ما يُغمس فيها، رائعة للمشاركة.',
  ],
  kunefe: [
    'Tel kadayıf arasında uzayan peynir, sıcak şerbetle; sıcak servis edilir.',
    'Crisp shredded pastry with stretchy melted cheese and warm syrup, served hot.',
    'كنافة مقرمشة بالجبن الذائب والقطر الدافئ، تقدَّم ساخنة.',
  ],
  katmer: [
    'İnce açılmış hamur, fıstık ve kaymakla; Gaziantep’in meşhur tatlısı.',
    'Gaziantep’s famous pastry: paper-thin dough with pistachio and clotted cream.',
    'حلوى غازي عنتاب الشهيرة: عجينة رقيقة جدًا مع الفستق والقشطة.',
  ],

  // Desserts: fruit and nuts
  'meyve-tabagi': [
    'Mevsimin taze meyveleriyle hazırlanan, ferah bir tabak.',
    'A refreshing plate of fresh seasonal fruit.',
    'طبق منعش من الفواكه الموسمية الطازجة.',
  ],
  'karisik-cerez': [
    'Sohbetin ve çayın yanına karışık çerez tabağı.',
    'A plate of mixed nuts to go with tea and good conversation.',
    'طبق مكسرات مشكّلة يرافق الشاي والأحاديث الطيبة.',
  ],
  'kavrulmus-antep': [
    'Kavrulmuş, çıtır Antep fıstığı.',
    'Crunchy roasted Antep pistachios.',
    'فستق حلبي محمّص ومقرمش.',
  ],
  'kurabiye-tabagi': [
    'Çayın ve kahvenin en iyi arkadaşı, karışık kurabiyeler.',
    'Assorted cookies, the best friend of tea and coffee.',
    'تشكيلة كعك، أفضل رفيق للشاي والقهوة.',
  ],

  // Drinks: tea
  'demleme-bardak-cay': [
    'Demliğinde demlenmiş, ince belli bardakta taze Türk çayı.',
    'Freshly brewed Turkish tea, served in the classic tulip glass.',
    'شاي تركي مُخمَّر طازجًا يقدَّم في الكأس التقليدية.',
  ],
  'demleme-fincan-cay': [
    'Aynı taze demleme çay, daha büyük fincanda.',
    'The same freshly brewed tea, in a larger cup.',
    'نفس الشاي المخمَّر الطازج في فنجان أكبر.',
  ],

  // Drinks: Turkish coffee
  'klasik-turk-kahvesi': [
    'Bol köpüklü, cezvede pişen geleneksel Türk kahvesi.',
    'Traditional Turkish coffee, slow-brewed in a cezve with a rich foam.',
    'قهوة تركية تقليدية مطبوخة على مهل في الركوة مع رغوة غنية.',
  ],
  'damla-sakizli-turk-kahvesi': [
    'Damla sakızının ferah aromasıyla Türk kahvesi.',
    'Turkish coffee with the fresh, gentle aroma of mastic.',
    'قهوة تركية بنكهة المستكة المنعشة.',
  ],
  'pasa-kahvesi': [
    'Türk kahvesinin daha yumuşak ve zengin bir yorumu.',
    'A smoother, richer take on Turkish coffee.',
    'نسخة أنعم وأغنى من القهوة التركية.',
  ],
  menengic: [
    'Menengiç tohumlarından yapılan, kafeinsiz, hafif fıstıksı geleneksel içecek.',
    'A traditional caffeine-free drink made from terebinth seeds, with a mild nutty taste.',
    'مشروب تقليدي خالٍ من الكافيين يُصنع من بذور البطم، بطعم جوزي خفيف.',
  ],

  // Drinks: hot coffee
  espresso: [
    'Yoğun ve aromatik, tek shot espresso.',
    'A single shot of intense, aromatic espresso.',
    'جرعة واحدة من الإسبريسو المركّز والعطري.',
  ],
  'double-espresso': [
    'Güne güçlü başlamak isteyenlere çift shot espresso.',
    'A double shot for those who like it strong.',
    'جرعتان من الإسبريسو لمحبي القهوة القوية.',
  ],
  macchiato: [
    'Espresso üzerine bir dokunuş süt köpüğü.',
    'Espresso marked with a touch of milk foam.',
    'إسبريسو مع لمسة من رغوة الحليب.',
  ],
  cappuccino: [
    'Espresso, sıcak süt ve bol kadifemsi süt köpüğü.',
    'Espresso with hot milk and a thick, velvety foam.',
    'إسبريسو مع حليب ساخن ورغوة مخملية كثيفة.',
  ],
  'cafe-latte': [
    'Espresso ve bol sıcak sütle yumuşacık bir latte.',
    'A smooth latte of espresso and plenty of steamed milk.',
    'لاتيه ناعم من الإسبريسو والكثير من الحليب المبخَّر.',
  ],
  'cafe-mocha': [
    'Espresso, çikolata ve sütün sıcak buluşması.',
    'Espresso, chocolate and steamed milk in one warm cup.',
    'إسبريسو وشوكولاتة وحليب مبخَّر في كوب دافئ واحد.',
  ],
  'white-chocolate-mocha': [
    'Beyaz çikolatanın tatlı yumuşaklığıyla espresso ve süt.',
    'Espresso and milk sweetened with creamy white chocolate.',
    'إسبريسو وحليب محلّى بالشوكولاتة البيضاء الكريمية.',
  ],
  'gold-nescafe': [
    'Pratik ve sevilen klasik: Nescafé Gold.',
    'The easy, well-loved classic: Nescafé Gold.',
    'الكلاسيكية المحبوبة والسهلة: نسكافيه غولد.',
  ],
  'gold-nescafe-sutlu': [
    'Nescafé Gold, sıcak sütle daha yumuşak.',
    'Nescafé Gold made smoother with hot milk.',
    'نسكافيه غولد بطعم أنعم مع الحليب الساخن.',
  ],
  'filtre-kahve': [
    'Yavaşça demlenmiş, sade ve dengeli filtre kahve.',
    'Slow-dripped filter coffee, clean and balanced.',
    'قهوة مفلترة مخمّرة على مهل، صافية ومتوازنة.',
  ],

  // Drinks: hot chocolate and salep
  'strawberry-hot-chocolate': [
    'Sıcak çikolatanın çilekli, tatlı ve renkli hali.',
    'Hot chocolate with a sweet strawberry twist.',
    'شوكولاتة ساخنة بلمسة فراولة حلوة.',
  ],
  'coconut-hot-chocolate': [
    'Sıcak çikolata, hindistancevizi aromasıyla.',
    'Hot chocolate with a tropical coconut note.',
    'شوكولاتة ساخنة بنكهة جوز الهند الاستوائية.',
  ],
  'hazelnut-hot-chocolate': [
    'Fındık aromasıyla daha da zengin sıcak çikolata.',
    'Hot chocolate made even richer with hazelnut.',
    'شوكولاتة ساخنة أغنى بنكهة البندق.',
  ],
  salep: [
    'Tarçınla servis edilen, kış günlerinin sıcacık, kremamsı geleneksel içeceği.',
    'The creamy, warming Turkish winter drink, finished with cinnamon.',
    'مشروب السحلب التركي الدافئ والكريمي، يزيَّن بالقرفة.',
  ],
  'findik-parcacikli-salep': [
    'Kremamsı salep, üzerinde çıtır fındık parçalarıyla.',
    'Creamy salep topped with crunchy hazelnut pieces.',
    'سحلب كريمي مع قطع البندق المقرمشة.',
  ],

  // Drinks: cold
  'ice-chocolate': [
    'Buz gibi, kremamsı çikolatalı içecek; sıcak günlerin tatlısı.',
    'A creamy, ice-cold chocolate drink for warm days.',
    'مشروب شوكولاتة كريمي ومثلّج للأيام الحارة.',
  ],
  'coca-cola': [
    'Klasik kola, soğuk servis edilir.',
    'The classic cola, served cold.',
    'الكولا الكلاسيكية، تقدَّم باردة.',
  ],
  sprite: [
    'Ferahlatıcı limon-misket limonu aromalı gazoz, soğuk servis edilir.',
    'Refreshing lemon-lime soda, served cold.',
    'مشروب غازي منعش بنكهة الليمون والليم، يقدَّم بارداً.',
  ],
};
