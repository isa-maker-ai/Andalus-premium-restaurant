'use strict';

/* ===== TRANSLATIONS ===== */
const i18n = {
  ru: {
    nav_home: 'Главная',
    nav_menu: 'Меню',
    nav_about: 'О нас',
    nav_contacts: 'Контакты',
    nav_book: 'Забронировать',
    hero_tag: 'Премиальный ресторан • Джалал-Абад',
    hero_sub: 'Турецкая и европейская кухня в центре города',
    hero_btn_menu: 'Посмотреть меню',
    hero_btn_wa: 'Написать в WhatsApp',
    feat_hours_label: 'Режим работы',
    feat_addr_label: 'Адреса филиалов',
    feat_addr_val: '3 филиала в Джалал-Абаде',
    feat_book_label: 'Бронирование',
    feat_book_val: 'WhatsApp / звонок',
    menu_tag: 'Наше меню',
    menu_title: 'Выберите блюдо',
    cat_breakfast: 'Завтраки',
    cat_turkish: 'Турецкая кухня',
    cat_european: 'Европейская кухня',
    cat_drinks: 'Напитки',
    cat_desserts: 'Десерты',
    b1_name: 'Турецкий завтрак', b1_desc: 'Сыры, оливки, яйца, свежие овощи, мёд, варенье, тосты',
    b2_name: 'Менемен', b2_desc: 'Яйца, помидоры, перец, лук — блюдо на сковороде',
    b3_name: 'Омлет с сыром', b3_desc: 'Пышный омлет с плавленым сыром и зеленью',
    b4_name: 'Панкейки', b4_desc: 'С кленовым сиропом или ягодным джемом',
    b5_name: 'Каша овсяная', b5_desc: 'На молоке, с фруктами и орехами',
    b6_name: 'Сэндвич с авокадо', b6_desc: 'Тост, авокадо, яйцо пашот, томаты черри',
    t1_name: 'Кебаб адана', t1_desc: 'Острый мясной кебаб на углях, с гарниром из риса',
    t2_name: 'Ламаджун', t2_desc: 'Тонкая лепёшка с мясным фаршем и специями',
    t3_name: 'Донер кебаб', t3_desc: 'Говядина на лаваше со свежими овощами и соусом',
    t4_name: 'Чорба', t4_desc: 'Традиционный турецкий суп из красной чечевицы',
    t5_name: 'Шакшука', t5_desc: 'Яйца в томатном соусе с перцем и пряностями',
    t6_name: 'Хумус с лепёшкой', t6_desc: 'Нут с тахини, оливковым маслом и паприкой',
    e1_name: 'Стейк из говядины', e1_desc: 'С картофельным гратеном и соусом из чёрного перца',
    e2_name: 'Лосось на гриле', e2_desc: 'С овощами на пару и лимонно-масляным соусом',
    e3_name: 'Паста карбонара', e3_desc: 'Спагетти, бекон, пармезан, яичный соус',
    e4_name: 'Цезарь с курицей', e4_desc: 'Ромэн, гриль-курица, пармезан, сухарики, соус Цезарь',
    e5_name: 'Суп Том Ям', e5_desc: 'Кокосовое молоко, креветки, лемонграсс, грибы',
    e6_name: 'Пицца Маргарита', e6_desc: 'Томатный соус, моцарелла, свежий базилик',
    d1_name: 'Турецкий чай', d1_desc: 'Традиционный чёрный чай в стаканчике «тюльпан»',
    d2_name: 'Кофе эспрессо', d2_desc: 'Двойной шот свежемолотого кофе',
    d3_name: 'Капучино', d3_desc: 'Эспрессо, молочная пенка, корица по желанию',
    d4_name: 'Свежевыжатый сок', d4_desc: 'Апельсин, яблоко, морковь или микс',
    d5_name: 'Лимонад ANDALUS', d5_desc: 'Лимон, мята, имбирь, газированная вода',
    d6_name: 'Айран', d6_desc: 'Традиционный кисломолочный напиток',
    ds1_name: 'Пахлава', ds1_desc: 'Слоёное тесто с орехами в медовом сиропе',
    ds2_name: 'Кюнефе', ds2_desc: 'Горячий турецкий десерт с сырной начинкой',
    ds3_name: 'Тирамису', ds3_desc: 'Маскарпоне, кофе, бисквит савоярди, какао',
    ds4_name: 'Чизкейк', ds4_desc: 'Классический нью-йоркский с ягодным соусом',
    ds5_name: 'Шоколадный фондан', ds5_desc: 'Тёплый кекс с жидкой шоколадной серединой',
    ds6_name: 'Мороженое (3 шарика)', ds6_desc: 'Ваниль, шоколад, клубника на выбор',
    about_tag: 'О нас',
    about_title: 'Ресторан ANDALUS',
    about_p1: 'ANDALUS — это ресторан премиум-класса в центре Джалал-Абада, где турецкая и европейская кухни объединяются в единое меню. Мы работаем с 08:00 до 00:00, принимая гостей на завтрак, обед и ужин.',
    about_p2: 'Наша кухня — это свежие продукты, проверенные рецепты и внимание к каждой детали. Мы создаём пространство, где удобно провести деловую встречу, семейный обед или романтический вечер.',
    stat_years: 'лет работы',
    stat_dishes: 'блюд в меню',
    stat_hours: 'часы работы',
    about_btn: 'Забронировать стол',
    book_tag: 'Бронирование',
    book_title: 'Забронировать стол',
    book_sub: 'Свяжитесь с нами любым удобным способом — ответим быстро',
    book_call: 'Позвонить',
    cont_tag: 'Контакты',
    cont_title: 'Как нас найти',
    cont_addr_label: 'Адреса филиалов',
    cont_addr_val: '1 филиал — пр. Т.Байзакова 141',
    cont_addr_val2: '2 филиал — мкр. Спутник, ул. Жени-Жок 30',
    cont_addr_val3: '3 филиал — Курортная улица 38',
    cont_hours_label: 'Режим работы',
    cont_hours_hint: 'Ежедневно, без выходных',
    cont_phone_label: 'Телефон / WhatsApp',
    social_title: 'Мы в соцсетях',
    map_label: 'Джалал-Абад — 3 филиала',
    map_btn: 'Открыть на карте',
    footer_copy: '© 2025 ANDALUS. Все права защищены.',
    footer_wa: 'Написать в WhatsApp',
  },
  kg: {
    nav_home: 'Башкы бет',
    nav_menu: 'Меню',
    nav_about: 'Биз жөнүндө',
    nav_contacts: 'Байланыш',
    nav_book: 'Стол брондоо',
    hero_tag: 'Премиум ресторан • Жалал-Абад',
    hero_sub: 'Шаардын борборунда түрктүн жана европалык тамак-аш',
    hero_btn_menu: 'Менюну көрүү',
    hero_btn_wa: 'WhatsApp аркылуу жазуу',
    feat_hours_label: 'Иш убактысы',
    feat_addr_label: 'Филиалдардын дареги',
    feat_addr_val: 'Жалал-Абадда 3 филиал',
    feat_book_label: 'Брондоо',
    feat_book_val: 'WhatsApp / чалуу',
    menu_tag: 'Биздин меню',
    menu_title: 'Тамак тандаңыз',
    cat_breakfast: 'Эртең мурун',
    cat_turkish: 'Түрк тамактары',
    cat_european: 'Европа тамактары',
    cat_drinks: 'Суусундуктар',
    cat_desserts: 'Десерттер',
    b1_name: 'Түрк эртең мурун', b1_desc: 'Сыр, зайтун, жумуртка, жаш жашылча, бал, тост',
    b2_name: 'Менемен', b2_desc: 'Жумуртка, помидор, калемпир, пияз — таваны',
    b3_name: 'Сырлуу омлет', b3_desc: 'Эриген сыр жана кашкар менен',
    b4_name: 'Панкейк', b4_desc: 'Кленовый сироп же жемиш джем менен',
    b5_name: 'Сулы боттого', b5_desc: 'Сүт, жемиш жана жаңгак менен',
    b6_name: 'Авокадо сэндвич', b6_desc: 'Тост, авокадо, пашот жумуртка, черри помидор',
    t1_name: 'Адана кебаб', t1_desc: 'Мангалда бышырылган кебаб, күрүч менен',
    t2_name: 'Ламаджун', t2_desc: 'Эт жана татымал менен жука нан',
    t3_name: 'Донер кебаб', t3_desc: 'Лаваш жана жаш жашылча менен',
    t4_name: 'Чорба', t4_desc: 'Кызыл мерчеден жасалган дорбо сорпо',
    t5_name: 'Шакшука', t5_desc: 'Помидор соусунда жумуртка',
    t6_name: 'Хумус жана нан', t6_desc: 'Нут, тахини жана зайтун майы менен',
    e1_name: 'Говядина стейк', e1_desc: 'Картофель гратен жана калемпир соусу менен',
    e2_name: 'Гриль лосось', e2_desc: 'Буу жашылча жана лимон соусу менен',
    e3_name: 'Карбонара паста', e3_desc: 'Спагетти, бекон, пармезан',
    e4_name: 'Цезарь курица менен', e4_desc: 'Ромэн, гриль-курица, пармезан, сухари',
    e5_name: 'Том Ям', e5_desc: 'Кокос сүтү, креветка, лемонграсс, козу карын',
    e6_name: 'Маргарита пицца', e6_desc: 'Помидор соусу, моцарелла, базилик',
    d1_name: 'Түрк чайы', d1_desc: '«Тюльпан» стаканындагы кара чай',
    d2_name: 'Эспрессо кофе', d2_desc: 'Эки шот жаңы тартылган кофе',
    d3_name: 'Капучино', d3_desc: 'Эспрессо, сүт көбүгү, даарчын',
    d4_name: 'Таза сок', d4_desc: 'Апельсин, алма, сабиз же аралашма',
    d5_name: 'ANDALUS лимонад', d5_desc: 'Лимон, жалбыз, зімбір, газдалган суу',
    d6_name: 'Айран', d6_desc: 'Салттуу кислота сүт ичимдик',
    ds1_name: 'Пахлава', ds1_desc: 'Жаңгак жана бал сиропунда жуука кат',
    ds2_name: 'Кюнефе', ds2_desc: 'Сыр толтурулган ысык түрк десерти',
    ds3_name: 'Тирамису', ds3_desc: 'Маскарпоне, кофе, бисквит, какао',
    ds4_name: 'Чизкейк', ds4_desc: 'Классикалык нью-йорк жемиш соусу менен',
    ds5_name: 'Шоколад фондан', ds5_desc: 'Суюк шоколад ичтеги жылуу торт',
    ds6_name: 'Балмуздак (3 шарик)', ds6_desc: 'Ваниль, шоколад, кулпунай',
    about_tag: 'Биз жөнүндө',
    about_title: 'ANDALUS ресторану',
    about_p1: 'ANDALUS — Жалал-Абад шаарынын борборундагы премиум класстагы ресторан. Түрк жана европалык тамак-аштарды бириктирген уникалдуу меню. 08:00дан 00:00га чейин иштейбиз.',
    about_p2: 'Биздин ашканада — таза азыктар, текшерилген рецепттер жана ар бир деталга кунт коюу. Иш жолугушуу, үй-бүлөлүк же романтикалык кеч үчүн идеалдуу орун.',
    stat_years: 'жыл иш',
    stat_dishes: 'тамак менюда',
    stat_hours: 'иш убактысы',
    about_btn: 'Стол брондоо',
    book_tag: 'Брондоо',
    book_title: 'Стол брондоо',
    book_sub: 'Каалаган ыңгайлуу жол менен байланышыңыз — тез жооп беребиз',
    book_call: 'Чалуу',
    cont_tag: 'Байланыш',
    cont_title: 'Бизди кантип табуу керек',
    cont_addr_label: 'Филиалдардын дареги',
    cont_addr_val: '1 филиал — пр. Т.Байзакова 141',
    cont_addr_val2: '2 филиал — мкр. Спутник, Жени-Жок 30',
    cont_addr_val3: '3 филиал — Курорттук көч. 38',
    cont_hours_label: 'Иш убактысы',
    cont_hours_hint: 'Күн сайын, эс күнсүз',
    cont_phone_label: 'Телефон / WhatsApp',
    social_title: 'Биз социалдык тармакта',
    map_label: 'Жалал-Абад, Ленин көч. 142',
    map_btn: 'Картада ачуу',
    footer_copy: '© 2025 ANDALUS. Бардык укуктар корголгон.',
    footer_wa: 'WhatsApp аркылуу жазуу',
  },
  en: {
    nav_home: 'Home',
    nav_menu: 'Menu',
    nav_about: 'About',
    nav_contacts: 'Contacts',
    nav_book: 'Reserve',
    hero_tag: 'Premium Restaurant • Jalal-Abad',
    hero_sub: 'Turkish & European cuisine in the heart of the city',
    hero_btn_menu: 'View Menu',
    hero_btn_wa: 'Write on WhatsApp',
    feat_hours_label: 'Working Hours',
    feat_addr_label: 'Branch Addresses',
    feat_addr_val: '3 branches in Jalal-Abad',
    feat_book_label: 'Reservations',
    feat_book_val: 'WhatsApp / Call',
    menu_tag: 'Our Menu',
    menu_title: 'Choose a Dish',
    cat_breakfast: 'Breakfast',
    cat_turkish: 'Turkish Cuisine',
    cat_european: 'European Cuisine',
    cat_drinks: 'Drinks',
    cat_desserts: 'Desserts',
    b1_name: 'Turkish Breakfast', b1_desc: 'Cheese, olives, eggs, fresh vegetables, honey, jam, toast',
    b2_name: 'Menemen', b2_desc: 'Eggs, tomatoes, bell pepper, onion — pan-cooked',
    b3_name: 'Cheese Omelette', b3_desc: 'Fluffy omelette with melted cheese and herbs',
    b4_name: 'Pancakes', b4_desc: 'With maple syrup or berry jam',
    b5_name: 'Oatmeal', b5_desc: 'With milk, fruits and nuts',
    b6_name: 'Avocado Sandwich', b6_desc: 'Toast, avocado, poached egg, cherry tomatoes',
    t1_name: 'Adana Kebab', t1_desc: 'Spicy charcoal kebab served with rice',
    t2_name: 'Lahmacun', t2_desc: 'Thin flatbread with spiced minced meat',
    t3_name: 'Doner Kebab', t3_desc: 'Beef in lavash with fresh vegetables and sauce',
    t4_name: 'Chorba', t4_desc: 'Traditional Turkish red lentil soup',
    t5_name: 'Shakshuka', t5_desc: 'Eggs poached in spiced tomato sauce',
    t6_name: 'Hummus & Bread', t6_desc: 'Chickpeas with tahini, olive oil and paprika',
    e1_name: 'Beef Steak', e1_desc: 'With potato gratin and black pepper sauce',
    e2_name: 'Grilled Salmon', e2_desc: 'With steamed vegetables and lemon butter sauce',
    e3_name: 'Pasta Carbonara', e3_desc: 'Spaghetti, bacon, parmesan, egg sauce',
    e4_name: 'Caesar with Chicken', e4_desc: 'Romaine, grilled chicken, parmesan, croutons',
    e5_name: 'Tom Yum Soup', e5_desc: 'Coconut milk, shrimp, lemongrass, mushrooms',
    e6_name: 'Pizza Margherita', e6_desc: 'Tomato sauce, mozzarella, fresh basil',
    d1_name: 'Turkish Tea', d1_desc: 'Traditional black tea in a tulip-shaped glass',
    d2_name: 'Espresso', d2_desc: 'Double shot of freshly ground coffee',
    d3_name: 'Cappuccino', d3_desc: 'Espresso, milk foam, cinnamon on request',
    d4_name: 'Fresh Juice', d4_desc: 'Orange, apple, carrot or mix',
    d5_name: 'ANDALUS Lemonade', d5_desc: 'Lemon, mint, ginger, sparkling water',
    d6_name: 'Ayran', d6_desc: 'Traditional fermented milk drink',
    ds1_name: 'Baklava', ds1_desc: 'Layered pastry with nuts in honey syrup',
    ds2_name: 'Künefe', ds2_desc: 'Hot Turkish dessert with cheese filling',
    ds3_name: 'Tiramisu', ds3_desc: 'Mascarpone, coffee, savoiardi, cocoa',
    ds4_name: 'Cheesecake', ds4_desc: 'Classic New York style with berry sauce',
    ds5_name: 'Chocolate Fondant', ds5_desc: 'Warm cake with molten chocolate centre',
    ds6_name: 'Ice Cream (3 scoops)', ds6_desc: 'Vanilla, chocolate, strawberry',
    about_tag: 'About Us',
    about_title: 'ANDALUS Restaurant',
    about_p1: 'ANDALUS is a premium restaurant in the heart of Jalal-Abad, where Turkish and European cuisines come together. Open daily 08:00 – 00:00 for breakfast, lunch, and dinner.',
    about_p2: 'Our kitchen is built on fresh ingredients, trusted recipes, and attention to every detail. The perfect space for a business meeting, family lunch, or a romantic evening.',
    stat_years: 'years open',
    stat_dishes: 'menu items',
    stat_hours: 'working hours',
    about_btn: 'Reserve a Table',
    book_tag: 'Reservations',
    book_title: 'Reserve a Table',
    book_sub: 'Reach us any convenient way — we respond quickly',
    book_call: 'Call Us',
    cont_tag: 'Contacts',
    cont_title: 'How to Find Us',
    cont_addr_label: 'Branch Addresses',
    cont_addr_val: 'Branch 1 — T.Bayzakova Ave. 141',
    cont_addr_val2: 'Branch 2 — Sputnik dist., Zhen-Zhok St. 30',
    cont_addr_val3: 'Branch 3 — Kurortnaya St. 38',
    cont_hours_label: 'Working Hours',
    cont_hours_hint: 'Daily, no days off',
    cont_phone_label: 'Phone / WhatsApp',
    social_title: 'Follow Us',
    map_label: 'Jalal-Abad — 3 branches',
    map_btn: 'Open on Map',
    footer_copy: '© 2025 ANDALUS. All rights reserved.',
    footer_wa: 'Write on WhatsApp',
  }
};

let currentLang = 'ru';

function applyLang(lang) {
  currentLang = lang;
  const dict = i18n[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.documentElement.lang = lang === 'kg' ? 'ky' : lang;
}

/* ===== LANG SWITCHER ===== */
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

/* ===== BURGER ===== */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ===== MENU TABS ===== */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const panel = document.getElementById('tab-' + btn.dataset.tab);
    if (panel) panel.classList.add('active');
  });
});

/* ===== ACTIVE NAV ON SCROLL ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === '#' + sec.id);
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ===== HEADER SCROLL ===== */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.style.background = window.scrollY > 40
    ? 'rgba(13,13,13,0.98)'
    : 'rgba(13,13,13,0.92)';
}, { passive: true });

/* ===== FADE IN ANIMATIONS ===== */
const fadeEls = document.querySelectorAll('.section-title, .menu-card, .feature-item, .contact-item, .stat');
fadeEls.forEach(el => el.classList.add('fade-up'));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => observer.observe(el));

/* ===== SMOOTH SCROLL (fallback) ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.offsetTop - 68;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
