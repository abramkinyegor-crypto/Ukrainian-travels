export type PageId = 'home' | 'ukraine' | 'world' | 'routes' | 'tips';

export interface Landmark {
  id: string;
  title: string;
  location: string;
  regionCategory: string;
  scope: 'ukraine' | 'world';
  coordinates: string;
  establishedOrElevation: string;
  summary: string;
  description: string;
  bestSeason: string;
  imageUrl?: string;
  imageCaption?: string;
  svgMotif?: 'lviv' | 'synevyr' | 'khortytsia' | 'colosseum' | 'mont-saint-michel' | 'kyoto' | 'yosemite';
  officialUrl: string;
  officialLabel: string;
  mapX: number; // percentage 0..100 on respective map viewBox
  mapY: number; // percentage 0..100 on respective map viewBox
}

export interface RouteStop {
  day: string;
  place: string;
  details: string;
}

export interface TravelRoute {
  id: string;
  title: string;
  region: string;
  duration: string;
  distance: string;
  transport: string;
  summary: string;
  imageUrl: string;
  stops: RouteStop[];
  targetPage: 'ukraine' | 'world';
  featuredLandmarkId: string;
}

export interface ResourceLink {
  id: string;
  title: string;
  organization: string;
  description: string;
  url: string;
  category: 'Україна' | 'Світ' | 'Транспорт і карти' | 'Безпека';
}

export const GENERATED_IMAGES = {
  carpathians: '/src/assets/images/hero_ukraine_carpathians_1797239231913.jpg',
  kamianets: '/src/assets/images/ukraine_kamianets_podilskyi_1797239232912.jpg',
  sophia: '/src/assets/images/ukraine_kyiv_sophia_1797239234023.jpg',
  lviv: '/src/assets/images/ukraine_lviv_center_1797240454946.jpg',
  odesa: '/src/assets/images/ukraine_odesa_center_1797240455045.jpg',
  synevyr: '/src/assets/images/ukraine_synevyr_lake_1797240455051.jpg',
  khortytsia: '/src/assets/images/ukraine_khortytsia_island_1797240454923.jpg',
  machuPicchu: '/src/assets/images/world_machu_picchu_1797239233549.jpg',
  petra: '/src/assets/images/world_petra_jordan_1797239231045.jpg',
  colosseum: '/src/assets/images/world_rome_colosseum_1797240455812.jpg',
  kyoto: '/src/assets/images/world_kyoto_temple_1797240455662.jpg',
  routesFlatlay: '/src/assets/images/travel_routes_flatlay_1797239233682.jpg',
} as const;

export const LANDMARKS: Landmark[] = [
  {
    id: 'kyiv-sophia',
    title: 'Софійський собор',
    location: 'Київ, Україна',
    regionCategory: 'Центр і Київ',
    scope: 'ukraine',
    coordinates: '50.4529° N, 30.5144° E',
    establishedOrElevation: '1011–1037 рр. · ЮНЕСКО (1990)',
    summary: 'Пам’ятка архітектури та монументального живопису XI століття у центрі столиці.',
    description:
      'Збудований за князювання Ярослава Мудрого, собор зберіг автентичні візантійські мозаїки (зокрема образ Богоматері Оранти) та фрески XI століття. Разом із комплексом монастирських споруд входить до переліку Світової спадщини ЮНЕСКО.',
    bestSeason: 'Травень — жовтень',
    imageUrl: GENERATED_IMAGES.sophia,
    imageCaption: 'Софійський собор та дзвіниця на Софійській площі у Києві',
    officialUrl: 'https://st-sophia.org.ua',
    officialLabel: 'Національний заповідник «Софія Київська»',
    mapX: 52.5,
    mapY: 31.5,
  },
  {
    id: 'kamianets-fortress',
    title: 'Кам’янець-Подільська фортеця',
    location: 'Хмельницька область, Україна',
    regionCategory: 'Захід і Карпати',
    scope: 'ukraine',
    coordinates: '48.6733° N, 26.5625° E',
    establishedOrElevation: 'XI–XVII ст. · 7 чудес України',
    summary: 'Середньовічний оборонний комплекс на скелястому півострові у каньйоні річки Смотрич.',
    description:
      'Унікальне поєднання природного вапнякового каньйону та кам’яних укріплень. Старий замок налічує 11 збережених веж, кожна з яких має власну історію, а Замковий міст з’єднує фортецю з історичним середмістям.',
    bestSeason: 'Квітень — жовтень',
    imageUrl: GENERATED_IMAGES.kamianets,
    imageCaption: 'Старий замок і Замковий міст над каньйоном річки Смотрич',
    officialUrl: 'https://muzeum.in.ua',
    officialLabel: 'Кам’янець-Подільський історичний музей-заповідник',
    mapX: 31.5,
    mapY: 50.0,
  },
  {
    id: 'carpathians-hoverla',
    title: 'Чорногора та гора Говерла',
    location: 'Івано-Франківська / Закарпатська обл.',
    regionCategory: 'Захід і Карпати',
    scope: 'ukraine',
    coordinates: '48.1603° N, 24.5003° E',
    establishedOrElevation: '2061 м над рівнем моря',
    summary: 'Найвища вершина України та субальпійський хребет Чорногора у Карпатському нацпарку.',
    description:
      'Маршрути на Говерлу проходять крізь смерекові праліси та полонини в межах Карпатського національного природного парку (заснований 1980 року) і Карпатського біосферного заповідника. З вершини відкривається панорама Свидовця та Мармаросів.',
    bestSeason: 'Червень — вересень',
    imageUrl: GENERATED_IMAGES.carpathians,
    imageCaption: 'Чорногірський хребет і підйом на гору Говерла на світанку',
    officialUrl: 'https://cnnp.if.ua',
    officialLabel: 'Карпатський національний природний парк',
    mapX: 21.0,
    mapY: 54.5,
  },
  {
    id: 'lviv-old-town',
    title: 'Історичний центр Львова',
    location: 'Львівська область, Україна',
    regionCategory: 'Захід і Карпати',
    scope: 'ukraine',
    coordinates: '49.8419° N, 24.0315° E',
    establishedOrElevation: 'Заснований XIII ст. · ЮНЕСКО (1998)',
    summary: 'Архітектурний ансамбль площі Ринок, ренесансних кам’яниць, храмів і Львівської опери.',
    description:
      'Середньовічне планування вулиць поєднує традиції Східної та Центральної Європи: ренесансні дворики, барокові собори, ратуша з оглядовим майданчиком та кав’ярні з понад столітньою історією.',
    bestSeason: 'Цілий рік',
    imageUrl: GENERATED_IMAGES.lviv,
    imageCaption: 'Площа Ринок та вежа Львівської ратуші в історичному центрі міста',
    officialUrl: 'https://lviv.travel',
    officialLabel: 'Офіційний туристичний портал Львова',
    mapX: 18.0,
    mapY: 38.0,
  },
  {
    id: 'synevyr-lake',
    title: 'Озеро Синевир',
    location: 'Закарпатська область, Україна',
    regionCategory: 'Захід і Карпати',
    scope: 'ukraine',
    coordinates: '48.6169° N, 23.6836° E',
    establishedOrElevation: '989 м висоти · глибина до 24 м',
    summary: 'Найбільше гірське озеро Українських Карпат, утворене після давнього гірського обвалу.',
    description:
      'Розташоване серед столітніх ялинових лісів масиву Ґорґани. Вода в озері залишається прохолодною навіть улітку, а навколо водойми прокладено екологічні стежки Національного природного парку «Синевир».',
    bestSeason: 'Травень — жовтень',
    imageUrl: GENERATED_IMAGES.synevyr,
    imageCaption: 'Високогірне озеро Синевир серед смерекових лісів Закарпаття',
    officialUrl: 'https://npp-synevyr.net.ua',
    officialLabel: 'Національний природний парк «Синевир»',
    mapX: 15.0,
    mapY: 51.0,
  },
  {
    id: 'khortytsia-island',
    title: 'Національний заповідник «Хортиця»',
    location: 'Запоріжжя, Україна',
    regionCategory: 'Південь і Схід',
    scope: 'ukraine',
    coordinates: '47.8261° N, 35.0989° E',
    establishedOrElevation: 'Площа 23,6 км² · 7 чудес України',
    summary: 'Найбільший острів на Дніпрі, осередок історії запорозького козацтва та унікальних плавнів.',
    description:
      'На скелястому острові завдовжки 12,5 км поєднано археологічні пам’ятки доби бронзи, скіфські святилища та реконструйований історико-культурний комплекс «Запорозька Січ».',
    bestSeason: 'Квітень — жовтень',
    imageUrl: GENERATED_IMAGES.khortytsia,
    imageCaption: 'Гранітні скелі острова Хортиця над Дніпром та комплекс «Запорозька Січ»',
    officialUrl: 'https://ostriv.org',
    officialLabel: 'Національний заповідник «Хортиця»',
    mapX: 70.0,
    mapY: 60.0,
  },
  {
    id: 'odesa-center',
    title: 'Історичний центр Одеси',
    location: 'Одеська область, Україна',
    regionCategory: 'Південь і Схід',
    scope: 'ukraine',
    coordinates: '46.4857° N, 30.7434° E',
    establishedOrElevation: 'ЮНЕСКО (2023) · Чорне море',
    summary: 'Приморський ансамбль XIX століття: Потьомкінські сходи, Оперний театр та Приморський бульвар.',
    description:
      'Місто портової торгівлі та європейського містобудування, де поєднано класицизм, модерн і багатокультурну спадщину. У 2023 році історичний центр міста-порту включено до Списку всесвітньої спадщини ЮНЕСКО.',
    bestSeason: 'Травень — вересень',
    imageUrl: GENERATED_IMAGES.odesa,
    imageCaption: 'Одеський національний театр опери та балету в історичному центрі міста',
    officialUrl: 'https://whc.unesco.org/en/list/1703',
    officialLabel: 'Картка об’єкта на сайті ЮНЕСКО',
    mapX: 52.0,
    mapY: 74.0,
  },
  {
    id: 'machu-picchu',
    title: 'Мачу-Пікчу',
    location: 'Регіон Куско, Перу',
    regionCategory: 'Америка',
    scope: 'world',
    coordinates: '13.1631° S, 72.5450° W',
    establishedOrElevation: 'XV ст. · висота 2430 м · ЮНЕСКО',
    summary: 'Високогірна цитадель цивілізації інків, збудована методом сухої кладки в Андах.',
    description:
      'Кам’яні храми, астрономічна обсерваторія Інтіуатана та землеробські тераси гармонійно вписані у гірський рельєф над річкою Урубамба. Відвідини обмежуються щоденними квотами для збереження пам’ятки.',
    bestSeason: 'Травень — жовтень',
    imageUrl: GENERATED_IMAGES.machuPicchu,
    imageCaption: 'Цитадель Мачу-Пікчу та вершина Уайна-Пікчу вранці',
    officialUrl: 'https://whc.unesco.org/en/list/274',
    officialLabel: 'Сторінка Мачу-Пікчу на ЮНЕСКО',
    mapX: 29.0,
    mapY: 63.0,
  },
  {
    id: 'petra-jordan',
    title: 'Стародавнє місто Петра',
    location: 'Маан, Йорданія',
    regionCategory: 'Азія',
    scope: 'world',
    coordinates: '30.3285° N, 35.4444° E',
    establishedOrElevation: 'IV ст. до н.е. · ЮНЕСКО (1985)',
    summary: 'Столиця Набатейського царства, висічена безпосередньо в рожевому пісковику пустелі.',
    description:
      'Шлях до міста пролягає вузькою ущелиною Сік, що відкриває монументальний фасад Ель-Хазне. Набатейці створили складну систему каналів і резервуарів, яка забезпечувала водою поселення посеред скель.',
    bestSeason: 'Березень — травень, вересень — листопад',
    imageUrl: GENERATED_IMAGES.petra,
    imageCaption: 'Фасад Ель-Хазне, видимий крізь каньйон Сік у Петрі',
    officialUrl: 'https://whc.unesco.org/en/list/326',
    officialLabel: 'Сторінка Петри на ЮНЕСКО',
    mapX: 59.5,
    mapY: 42.5,
  },
  {
    id: 'rome-colosseum',
    title: 'Колізей та Римський форум',
    location: 'Рим, Італія',
    regionCategory: 'Європа',
    scope: 'world',
    coordinates: '41.8902° N, 12.4922° E',
    establishedOrElevation: '70–80 рр. н.е. · ЮНЕСКО (1980)',
    summary: 'Найбільший амфітеатр античного світу та серце політичного життя Стародавнього Рима.',
    description:
      'Зведений за династії Флавіїв із травертину та римського бетону, Колізей вміщував понад 50 тисяч глядачів. Поруч розташований Палатинський пагорб та арки Римського форуму.',
    bestSeason: 'Квітень — червень, вересень — жовтень',
    imageUrl: GENERATED_IMAGES.colosseum,
    imageCaption: 'Амфітеатр Флавіїв (Колізей) у центрі Рима в променях заходу сонця',
    officialUrl: 'https://whc.unesco.org/en/list/91',
    officialLabel: 'Історичний центр Рима на ЮНЕСКО',
    mapX: 53.0,
    mapY: 32.0,
  },
  {
    id: 'kyoto-historic',
    title: 'Історичні пам’ятки Кіото',
    location: 'Префектура Кіото, Японія',
    regionCategory: 'Азія',
    scope: 'world',
    coordinates: '35.0116° N, 135.7681° E',
    establishedOrElevation: '794–1868 рр. · 17 об’єктів ЮНЕСКО',
    summary: 'Колишня імператорська столиця Японії, відома дерев’яними храмами та садами каменів.',
    description:
      'Комплекс охоплює буддійські храми Кійомізу-дера й Кінкаку-джі, синтоїстські святилища та замок Нідзьо, що демонструють тисячолітню традицію японського садово-паркового мистецтва.',
    bestSeason: 'Березень — квітень, листопад',
    imageUrl: GENERATED_IMAGES.kyoto,
    imageCaption: 'Храм Кійомізу-дера та пагода серед осінніх кленів у Кіото',
    officialUrl: 'https://whc.unesco.org/en/list/688',
    officialLabel: 'Пам’ятки Кіото на ЮНЕСКО',
    mapX: 84.5,
    mapY: 36.5,
  },
];

export const TRAVEL_ROUTES: TravelRoute[] = [
  {
    id: 'route-podillia',
    title: 'Замками Поділля та Буковини',
    region: 'Західна Україна',
    duration: '3 дні',
    distance: '240 км',
    transport: 'Потяг + регіональний автобус',
    summary:
      'Насичений історико-архітектурний маршрут від середньовічного каньйону Кам’янця-Подільського до Хотинської фортеці на Дністрі та університетської резиденції в Чернівцях.',
    imageUrl: GENERATED_IMAGES.kamianets,
    targetPage: 'ukraine',
    featuredLandmarkId: 'kamianets-fortress',
    stops: [
      {
        day: 'День 1',
        place: 'Кам’янець-Подільський',
        details: 'Огляд Старого замку, Замкового мосту, Ратуші та прогулянка Смотрицьким каньйоном.',
      },
      {
        day: 'День 2',
        place: 'Хотинська фортеця',
        details: 'Переїзд до берегів Дністра (28 км), відвідування оборонних мурів XIII–XVIII ст.',
      },
      {
        day: 'День 3',
        place: 'Чернівці',
        details: 'Екскурсія колишньою Резиденцією митрополитів Буковини (ЮНЕСКО) та вулицею Кобилянської.',
      },
    ],
  },
  {
    id: 'route-carpathians',
    title: 'Карпатські вершини та гірські озера',
    region: 'Івано-Франківщина і Закарпаття',
    duration: '4 дні',
    distance: '68 км маршрутами',
    transport: 'Гірський потяг «Укрзалізниці» + піші стежки',
    summary:
      'Поєднання легких оглядових походів Карпатським національним парком, сходження на Говерлу та знайомства з високогірним озером Синевир.',
    imageUrl: GENERATED_IMAGES.carpathians,
    targetPage: 'ukraine',
    featuredLandmarkId: 'carpathians-hoverla',
    stops: [
      {
        day: 'День 1',
        place: 'Яремче та Ворохта',
        details: 'Водоспад Пробій, стародавні кам’яні віадуки у Ворохті та підготовка спорядження.',
      },
      {
        day: 'День 2',
        place: 'Сходження на Говерлу (2061 м)',
        details: 'Вихід із бази «Заросляк» зеленим маршрутом, повернення до заходу сонця.',
      },
      {
        day: 'День 3–4',
        place: 'Міжгір’я та озеро Синевир',
        details: 'Відвідування озера Синевир (989 м) та центру реабілітації бурих ведмедів.',
      },
    ],
  },
  {
    id: 'route-kyiv',
    title: 'Київ: тисячоліття історії пішки',
    region: 'Київщина',
    duration: '2 дні',
    distance: '18 км пішки',
    transport: 'Міський транспорт і піші прогулянки',
    summary:
      'Маршрут для вихідних днів, що охоплює пам’ятки доби Київської Русі, барокову архітектуру Подолу та дніпровські схили.',
    imageUrl: GENERATED_IMAGES.sophia,
    targetPage: 'ukraine',
    featuredLandmarkId: 'kyiv-sophia',
    stops: [
      {
        day: 'День 1',
        place: 'Верхнє місто',
        details: 'Золоті ворота, Софійський собор (XI ст.), Михайлівський Золотоверхий монастир.',
      },
      {
        day: 'День 2',
        place: 'Андріївський узвіз і Поділ',
        details: 'Спуск до Контрактової площі, Києво-Могилянська академія та пішохідний міст над Дніпром.',
      },
    ],
  },
  {
    id: 'route-world-heritage',
    title: 'Маршрут культурних столиць: Рим і Флоренція',
    region: 'Італія, Європа',
    duration: '5 днів',
    distance: '280 км між містами',
    transport: 'Швидкісний потяг (1,5 год)',
    summary:
      'Збалансований маршрут пам’ятками античності та Відродження з акцентом на піші прогулянки історичними кварталами без перевтоми.',
    imageUrl: GENERATED_IMAGES.routesFlatlay,
    targetPage: 'world',
    featuredLandmarkId: 'rome-colosseum',
    stops: [
      {
        day: 'Дні 1–3',
        place: 'Античний та бароковий Рим',
        details: 'Колізей, Римський форум, Пантеон, площа Навона та музеї Ватикану.',
      },
      {
        day: 'Дні 4–5',
        place: 'Флоренція — колиска Ренесансу',
        details: 'Собор Санта-Марія-дель-Фйоре, Галерея Уффіці, міст Понте Веккіо та сади Боболі.',
      },
    ],
  },
];

export const RESOURCE_LINKS: ResourceLink[] = [
  {
    id: 'ukraine-ua',
    title: 'Офіційний портал України Ukraine.ua',
    organization: 'МЗС України та бренд Ukraine NOW',
    description: 'Перевірені статті про українську культуру, регіони, природні парки та спадщину.',
    url: 'https://ukraine.ua',
    category: 'Україна',
  },
  {
    id: 'dart-ukraine',
    title: 'Державне агентство розвитку туризму',
    organization: 'ДАРТ України',
    description: 'Національні туристичні маршрути, статистичні дані та новини галузі.',
    url: 'https://www.tourism.gov.ua',
    category: 'Україна',
  },
  {
    id: 'uz-booking',
    title: 'Офіційні квитки «Укрзалізниці»',
    organization: 'АТ «Укрзалізниця»',
    description: 'Розклад руху пасажирських та гірських поїздів по всій Україні, придбання квитків онлайн.',
    url: 'https://booking.uz.gov.ua',
    category: 'Транспорт і карти',
  },
  {
    id: 'unesco-whc',
    title: 'Список Світової спадщини ЮНЕСКО',
    organization: 'UNESCO World Heritage Centre',
    description: 'Достовірні історичні довідки, карти та описи понад 1100 пам’яток культури та природи світу.',
    url: 'https://whc.unesco.org',
    category: 'Світ',
  },
  {
    id: 'mfa-tips',
    title: 'Рекомендації подорожуючим від МЗС України',
    organization: 'Міністерство закордонних справ України',
    description: 'Актуальні візові правила, контакти консульств та правила безпеки під час поїздок за кордон.',
    url: 'https://tripadvisor.mfa.gov.ua',
    category: 'Безпека',
  },
  {
    id: 'osm-maps',
    title: 'OpenStreetMap — відкрита карта світу',
    organization: 'OpenStreetMap Foundation',
    description: 'Детальні туристичні та пішохідні стежки, створені спільнотою картографів із відкритою ліцензією.',
    url: 'https://www.openstreetmap.org',
    category: 'Транспорт і карти',
  },
];

export const PACKING_CHECKLIST = [
  { id: 'doc-passport', label: 'Паспорт / ID-картка або закордонний паспорт' },
  { id: 'doc-tickets', label: 'Електронні та збережені офлайн квитки й бронювання' },
  { id: 'doc-insurance', label: 'Туристичне медичне страхування' },
  { id: 'gear-powerbank', label: 'Зарядний пристрій, кабель та павербанк' },
  { id: 'gear-firstaid', label: 'Базова дорожня аптечка (пластирі, антисептик, знеболювальне)' },
  { id: 'gear-water', label: 'Багаторазова пляшка для води та зручне взуття' },
  { id: 'gear-map', label: 'Завантажені офлайн-карти місцевості' },
];
