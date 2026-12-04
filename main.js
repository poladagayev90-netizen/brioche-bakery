/* BRIOCHE — interactions */
(() => {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (!hasGsap || reduce) html.classList.add('no-anim');
  const WA = '994998418000';

  const T = {
    az: {
      'nav.vitrin': 'Vitrin', 'nav.kitchen': 'Mətbəx', 'nav.cake': 'Tort sifarişi', 'nav.visit': 'Ünvan',
      'hero.sub': 'Patisserie & Bakery · Heydər Əliyev Mərkəzinin yanında',
      'hero.desc': 'Vitrində dilim tortlar, San Sebastian, profitrol və cookie-lər. Mətbəxdə hər gün təzə çörək, boullar və salatlar. Bəyəndiyinizi buradan saxlayın — gələndə hazır olsun.',
      'hero.cta1': 'Vitrindən saxla', 'hero.cta2': 'Tort sifarişi',
      'mq': 'Kofe ✦ Şirniyyat ✦ Çörək ✦ Sendviç ✦ Salat ✦ Suşi ✦ Tort sifarişi ✦',
      'v.kicker': 'Vitrindən saxla', 'v.title': 'Etiketə toxun — <em>sənin üçün saxlayaq.</em>',
      'v.lead': 'Gəlməzdən əvvəl bəyəndiyinizi seçin, götürmə saatını yazın. Siyahı hazır mesaj kimi Brioche-un WhatsApp-ına gedir, onlar da vitrində olduğunu təsdiqləyir.',
      's.slices': 'Dilimlər', 's.cakes': 'Bütöv tortlar', 's.cookies': 'Cookie-lər',
      'v.src': 'Qiymətlər vitrin etiketlərindəndir (avqust 2026). Dəyişə bilər — WhatsApp-da təsdiqlənir.',
      't.title': 'Saxlanc çeki', 't.empty': 'Hələ boşdur. Vitrindəki etiketlərə toxunun.', 't.total': 'Təxmini cəm',
      't.day': 'Nə vaxt götürəcəksiniz?', 't.today': 'Bu gün', 't.tomorrow': 'Sabah', 't.name': 'Adınız', 't.nameph': 'Məs.: Nərgiz',
      't.send': 'WhatsApp-da saxlat', 't.fine': 'Göndərməzdən əvvəl mesajı WhatsApp-da görəcəksiniz.', 't.warn': 'Əvvəlcə vitrindən ən azı bir şey seçin ↑',
      't.added': '{n} çekə əlavə olundu', 'slice': 'dilim', 'small': 'kiçik', 'big': 'böyük', 'mini': 'mini',
      't.msg': 'Salam, Brioche! 🥐 Vitrindən saxlamaq istəyirəm:\n{items}\nTəxmini cəm: {sum} ₼\nGötürəcəyəm: {day}, {time}\nAd: {name}\nVitrində olduğunu təsdiqləyə bilərsinizmi?',
      'noname': '—',
      'set.kicker': 'Şirin fasilə', 'set.a': '1 desert', 'set.b': '1 içki',
      'set.desc': 'Günün istənilən saatında: sevdiyiniz deserti və içkini seçin, set cəmi 9.90 manat.', 'set.src': 'Brioche-un Instagram təklifi, iyul 2026.',
      'k.kicker': 'Mətbəxdən', 'k.title': 'Təkcə şirin yox — <em>günün hər saatına.</em>',
      'k.t1': 'Təzə çörəklər', 'k.d1': 'Hər gün təzə bişirilən, ətri ilə iştaha açan yeni çörək çeşidləri.',
      'k.t2': 'Boullar və salatlar', 'k.d2': 'Qarabaşaqlı boul, tuna balıqlı boul, toyuqlu boul və Sezar salatı.',
      'k.t3': 'Sürpriz qutu', 'k.d3': 'Zərif eklerlər, yumşaq muffinlər, choux-lar — hamısı bir qutuda.',
      'k.t4': 'San Sebastian', 'k.d4': 'Mətbəxdə premium məhsullarla, ən incə detalına qədər hazırlanır.',
      'k.new': 'Yeni', 'k.t5': 'Çiyələkli Magnolia', 'k.d5': 'Yumşaq krem, xırtıldayan biskvit qırıntıları, bol çiyələk və üstündə bir az püstə.',
      'c.kicker': 'Tort sifarişi', 'c.title': 'Özəl gününüz üçün <em>öz tortunuz.</em>',
      'c.desc': 'Brioche indi tortları öz mətbəxindən sifarişlə hazırlayır. İstədiyiniz dizaynı və dadı birlikdə reallaşdırırlar.',
      'c.s1': 'Tarixi və neçə nəfər olacağını yazın', 'c.s2': 'Dizayn fikrini və ya şəkli göndərin', 'c.s3': 'Dad və qiyməti WhatsApp-da razılaşın',
      'c.cta': 'WhatsApp-da tort soruş', 'c.msg': 'Salam, Brioche! 🎂 Tort sifarişi barədə soruşmaq istəyirəm.\nTarix: \nNeçə nəfərlik: \nDizayn fikri: ',
      'g.kicker': 'Qonaqlar deyir', 'g.food': 'Qida', 'g.service': 'Xidmət', 'g.atmos': 'Atmosfer',
      'g.src': 'Google Xəritədə 3 rəy, hamısı 5 ulduz. Rəylər orijinal dildədir.',
      'vi.kicker': 'Ünvan', 'vi.addr': 'İzzəddin Həsənoğlu 4/0<br>Zaur Nudirəliyev 63', 'vi.land': 'Heydər Əliyev Mərkəzinin yaxınlığında', 'vi.dir': 'Yol tarifi',
      'h.kicker': 'İş saatları', 'h.every': 'Hər gün',
      'days': ['Bazar ertəsi', 'Çərşənbə axşamı', 'Çərşənbə', 'Cümə axşamı', 'Cümə', 'Şənbə', 'Bazar'],
      'status.open': 'İndi açıqdır · {c}-dək', 'status.closed': 'Bağlıdır · {day} {t}-da açılır', 'tomorrow': 'sabah', 'today': 'bu gün',
      'f.line': 'Bir dilim, bir kofe — <em>görüşənədək.</em>', 'f.top': 'Yuxarı ↑', 'f.demo': 'Konsept dizayn · demo versiya',
      'f.credit': '<a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a> tərəfindən hazırlanıb',
      'm.call': 'Zəng', 'm.vitrin': 'Vitrin', 'm.dir': 'Yol'
    },
    ru: {
      'nav.vitrin': 'Витрина', 'nav.kitchen': 'Кухня', 'nav.cake': 'Торт на заказ', 'nav.visit': 'Адрес',
      'hero.sub': 'Patisserie & Bakery · рядом с Центром Гейдара Алиева',
      'hero.desc': 'На витрине — торты кусочками, San Sebastian, профитроли и печенье. На кухне каждый день свежий хлеб, боулы и салаты. Отложите понравившееся здесь — к вашему приходу всё будет готово.',
      'hero.cta1': 'Отложить с витрины', 'hero.cta2': 'Торт на заказ',
      'mq': 'Кофе ✦ Выпечка ✦ Хлеб ✦ Сэндвичи ✦ Салаты ✦ Суши ✦ Торты на заказ ✦',
      'v.kicker': 'Отложить с витрины', 'v.title': 'Нажмите на ценник — <em>мы отложим для вас.</em>',
      'v.lead': 'Выберите, что понравилось, и время, когда заберёте. Список уйдёт готовым сообщением в WhatsApp Brioche, а они подтвердят, что всё есть на витрине.',
      's.slices': 'Кусочки', 's.cakes': 'Целые торты', 's.cookies': 'Печенье',
      'v.src': 'Цены с ценников на витрине (август 2026). Могут меняться — подтверждаются в WhatsApp.',
      't.title': 'Чек брони', 't.empty': 'Пока пусто. Нажмите на ценники на витрине.', 't.total': 'Примерно',
      't.day': 'Когда заберёте?', 't.today': 'Сегодня', 't.tomorrow': 'Завтра', 't.name': 'Ваше имя', 't.nameph': 'Напр.: Наргиз',
      't.send': 'Отложить через WhatsApp', 't.fine': 'Перед отправкой вы увидите сообщение в WhatsApp.', 't.warn': 'Сначала выберите хотя бы одну позицию ↑',
      't.added': '{n} — в чеке', 'slice': 'кусочек', 'small': 'малый', 'big': 'большой', 'mini': 'мини',
      't.msg': 'Здравствуйте, Brioche! 🥐 Хочу отложить с витрины:\n{items}\nПримерно: {sum} ₼\nЗаберу: {day}, {time}\nИмя: {name}\nПодтвердите, пожалуйста, что всё есть на витрине.',
      'noname': '—',
      'set.kicker': 'Сладкая пауза', 'set.a': '1 десерт', 'set.b': '1 напиток',
      'set.desc': 'В любое время дня: выберите любимый десерт и напиток — сет всего за 9.90 маната.', 'set.src': 'Предложение из Instagram Brioche, июль 2026.',
      'k.kicker': 'С кухни', 'k.title': 'Не только сладкое — <em>на любое время дня.</em>',
      'k.t1': 'Свежий хлеб', 'k.d1': 'Новые сорта хлеба: печём каждый день, аромат — на всю улицу.',
      'k.t2': 'Боулы и салаты', 'k.d2': 'Боул с чёрной киноа, боул с тунцом, боул с курицей и салат «Цезарь».',
      'k.t3': 'Коробка-сюрприз', 'k.d3': 'Нежные эклеры, мягкие маффины, шу — всё в одной коробке.',
      'k.t4': 'San Sebastian', 'k.d4': 'Готовим на кухне из премиальных продуктов, до мельчайших деталей.',
      'k.new': 'Новинка', 'k.t5': 'Клубничная Магнолия', 'k.d5': 'Нежный крем, хрустящая бисквитная крошка, много клубники и немного фисташки сверху.',
      'c.kicker': 'Торт на заказ', 'c.title': 'К вашему особому дню — <em>ваш собственный торт.</em>',
      'c.desc': 'Теперь Brioche готовит торты на заказ на своей кухне. Дизайн и вкус воплощают вместе с вами.',
      'c.s1': 'Напишите дату и на сколько человек', 'c.s2': 'Пришлите идею дизайна или фото', 'c.s3': 'Вкус и цену согласуйте в WhatsApp',
      'c.cta': 'Спросить о торте в WhatsApp', 'c.msg': 'Здравствуйте, Brioche! 🎂 Хочу узнать о торте на заказ.\nДата: \nНа сколько человек: \nИдея дизайна: ',
      'g.kicker': 'Что говорят гости', 'g.food': 'Еда', 'g.service': 'Обслуживание', 'g.atmos': 'Атмосфера',
      'g.src': '3 отзыва в Google Картах, все на 5 звёзд. Отзывы на языке оригинала.',
      'vi.kicker': 'Адрес', 'vi.addr': 'Иззеддин Гасаноглу, 4/0<br>Заур Нудиралиев, 63', 'vi.land': 'Рядом с Центром Гейдара Алиева', 'vi.dir': 'Маршрут',
      'h.kicker': 'Часы работы', 'h.every': 'Каждый день',
      'days': ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'],
      'status.open': 'Сейчас открыто · до {c}', 'status.closed': 'Закрыто · откроемся {day} в {t}', 'tomorrow': 'завтра', 'today': 'сегодня',
      'f.line': 'Кусочек торта и кофе — <em>до встречи.</em>', 'f.top': 'Наверх ↑', 'f.demo': 'Концепт-дизайн · демо-версия',
      'f.credit': 'Сделано <a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a>',
      'm.call': 'Звонок', 'm.vitrin': 'Витрина', 'm.dir': 'Маршрут'
    },
    en: {
      'nav.vitrin': 'Counter', 'nav.kitchen': 'Kitchen', 'nav.cake': 'Custom cakes', 'nav.visit': 'Visit',
      'hero.sub': 'Patisserie & Bakery · near the Heydar Aliyev Center',
      'hero.desc': 'Cake slices, San Sebastian, profiteroles and cookies on the counter. Fresh bread, bowls and salads from the kitchen every day. Put aside what you like here — it’ll be waiting when you arrive.',
      'hero.cta1': 'Reserve from the counter', 'hero.cta2': 'Custom cakes',
      'mq': 'Coffee ✦ Pastry ✦ Bakery ✦ Sandwiches ✦ Salads ✦ Sushi ✦ Custom cakes ✦',
      'v.kicker': 'Reserve from the counter', 'v.title': 'Tap a price tag — <em>we’ll keep it for you.</em>',
      'v.lead': 'Pick what you like and when you’ll come by. The list goes to Brioche’s WhatsApp as a ready message, and they confirm it’s on the counter.',
      's.slices': 'Slices', 's.cakes': 'Whole cakes', 's.cookies': 'Cookies',
      'v.src': 'Prices from the counter tags (August 2026). They may change — confirmed on WhatsApp.',
      't.title': 'Hold ticket', 't.empty': 'Empty for now. Tap the tags on the counter.', 't.total': 'Approx. total',
      't.day': 'When will you pick it up?', 't.today': 'Today', 't.tomorrow': 'Tomorrow', 't.name': 'Your name', 't.nameph': 'e.g. Nargiz',
      't.send': 'Hold it on WhatsApp', 't.fine': 'You’ll see the message in WhatsApp before sending.', 't.warn': 'Pick at least one thing from the counter first ↑',
      't.added': '{n} added to your ticket', 'slice': 'slice', 'small': 'small', 'big': 'large', 'mini': 'mini',
      't.msg': 'Hi Brioche! 🥐 I’d like to reserve from the counter:\n{items}\nApprox. total: {sum} ₼\nPick-up: {day}, {time}\nName: {name}\nCould you confirm it’s available?',
      'noname': '—',
      'set.kicker': 'Sweet break', 'set.a': '1 dessert', 'set.b': '1 drink',
      'set.desc': 'Any time of day: pick your favourite dessert and a drink — the set is just 9.90 manat.', 'set.src': 'Offer from Brioche’s Instagram, July 2026.',
      'k.kicker': 'From the kitchen', 'k.title': 'Not just sweet — <em>for every hour of the day.</em>',
      'k.t1': 'Fresh bread', 'k.d1': 'New kinds of bread, baked fresh every day — you’ll smell them first.',
      'k.t2': 'Bowls & salads', 'k.d2': 'Black quinoa bowl, tuna bowl, chicken bowl and Caesar salad.',
      'k.t3': 'Surprise box', 'k.d3': 'Delicate éclairs, soft muffins, choux — all in one box.',
      'k.t4': 'San Sebastian', 'k.d4': 'Made in the kitchen with premium ingredients, down to the finest detail.',
      'k.new': 'New', 'k.t5': 'Strawberry Magnolia', 'k.d5': 'Soft cream, crunchy biscuit crumbs, lots of strawberries and a touch of pistachio on top.',
      'c.kicker': 'Custom cakes', 'c.title': 'For your special day — <em>your own cake.</em>',
      'c.desc': 'Brioche now bakes cakes to order in its own kitchen. You bring the idea, they bring the design and flavour to life.',
      'c.s1': 'Tell them the date and how many guests', 'c.s2': 'Send a design idea or a photo', 'c.s3': 'Settle flavour and price on WhatsApp',
      'c.cta': 'Ask about a cake on WhatsApp', 'c.msg': 'Hi Brioche! 🎂 I’d like to ask about a custom cake.\nDate: \nGuests: \nDesign idea: ',
      'g.kicker': 'What guests say', 'g.food': 'Food', 'g.service': 'Service', 'g.atmos': 'Atmosphere',
      'g.src': '3 reviews on Google Maps, all five stars. Shown in the original language.',
      'vi.kicker': 'Visit', 'vi.addr': '4/0 Izzaddin Hasanoglu St<br>63 Zaur Nudiraliyev St', 'vi.land': 'Near the Heydar Aliyev Center', 'vi.dir': 'Directions',
      'h.kicker': 'Opening hours', 'h.every': 'Every day',
      'days': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      'status.open': 'Open now · until {c}', 'status.closed': 'Closed · opens {day} at {t}', 'tomorrow': 'tomorrow', 'today': 'today',
      'f.line': 'A slice, a coffee — <em>see you soon.</em>', 'f.top': 'Back to top ↑', 'f.demo': 'Concept design · demo version',
      'f.credit': 'Made by <a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a>',
      'm.call': 'Call', 'm.vitrin': 'Counter', 'm.dir': 'Map'
    }
  };

  /* Counter tags, read from the owner's Google Maps photos (August 2026).
     n = name per language, s = size note key, p = price in AZN */
  const ITEMS = {
    slices: [
      { id: 'rv', n: { az: 'Red Velvet', ru: 'Red Velvet', en: 'Red Velvet' }, p: 6 },
      { id: 'tr', n: { az: 'Tiramisu', ru: 'Тирамису', en: 'Tiramisu' }, p: 6 },
      { id: 'xx', n: { az: 'Xaşxaşlı', ru: 'Маковый', en: 'Poppy seed' }, p: 6 },
      { id: 'ch', n: { az: 'Şokoladlı', ru: 'Шоколадный', en: 'Chocolate' }, p: 7 },
      { id: 'hb', n: { az: 'Ballı', ru: 'Медовик', en: 'Honey cake' }, p: 5 },
      { id: 'ss', n: { az: 'San Sebastian', ru: 'San Sebastian', en: 'San Sebastian' }, p: 5 },
      { id: 'pf', n: { az: 'Profitrol', ru: 'Профитроли', en: 'Profiteroles' }, p: 5 },
      { id: 'mb', n: { az: 'Mix Berry', ru: 'Mix Berry', en: 'Mix Berry' }, p: 5 }
    ],
    cakes: [
      { id: 'hb1', n: { az: 'Ballı tort', ru: 'Медовик', en: 'Honey cake' }, s: 'small', p: 15 },
      { id: 'hb2', n: { az: 'Ballı tort', ru: 'Медовик', en: 'Honey cake' }, s: 'big', p: 24 },
      { id: 'rv1', n: { az: 'Red Velvet', ru: 'Red Velvet', en: 'Red Velvet' }, p: 15 },
      { id: 'mb1', n: { az: 'Mix Berry', ru: 'Mix Berry', en: 'Mix Berry' }, s: 'small', p: 16 },
      { id: 'mb2', n: { az: 'Mix Berry', ru: 'Mix Berry', en: 'Mix Berry' }, s: 'big', p: 26 },
      { id: 'tr1', n: { az: 'Tiramisu', ru: 'Тирамису', en: 'Tiramisu' }, s: 'mini', p: 22 },
      { id: 'tr2', n: { az: 'Tiramisu tort', ru: 'Торт Тирамису', en: 'Tiramisu cake' }, p: 38 }
    ],
    cookies: [
      { id: 'ac', n: { az: 'Badamlı cookie', ru: 'Миндальное печенье', en: 'Almond cookie' }, p: 2.5 },
      { id: 'bc', n: { az: 'Brownie cookie', ru: 'Брауни-печенье', en: 'Brownie cookie' }, p: 2.5 }
    ]
  };
  const ALL = Object.entries(ITEMS).flatMap(([shelf, arr]) => arr.map(it => ({ ...it, shelf })));
  const qty = {}; // id -> count

  /* hours: Instagram bio (2026-12-05) "Everyday 09:00 - 22:00" */
  const OPEN = 9, CLOSE = 22;

  let lang = localStorage.getItem('brioche-lang') || 'az';
  if (!T[lang]) lang = 'az';
  const t = k => T[lang][k] ?? T.az[k] ?? k;
  const hh = n => String(n).padStart(2, '0') + ':00';
  const money = v => (Math.round(v * 100) / 100).toString().replace(/\.(\d)$/, '.$10');

  function bakuNow() {
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baku', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const g = k => p.find(x => x.type === k).value;
    return { d: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].indexOf(g('weekday')), h: +g('hour'), m: +g('minute') };
  }
  function updateStatus() {
    const { d, h, m } = bakuNow(), open = h >= OPEN && h < CLOSE;
    const text = open ? t('status.open').replace('{c}', hh(CLOSE))
      : t('status.closed').replace('{day}', h < OPEN ? t('today') : t('tomorrow')).replace('{t}', hh(OPEN));
    html.classList.toggle('is-closed', !open);
    document.querySelectorAll('.js-status').forEach(el => el.textContent = text);
    document.querySelector('.hours__list').innerHTML = t('days').map((name, i) =>
      `<li class="${i === d ? 'is-today' : ''}"><b>${name}</b><span>${hh(OPEN)} – ${hh(CLOSE)}</span></li>`).join('');
    document.querySelector('.js-time-now').textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    syncSlots();
  }

  /* ---------- counter (signature) ---------- */
  const ticket = document.querySelector('.js-ticket'), list = ticket.querySelector('.js-list'), totalEl = ticket.querySelector('.js-total');
  const fineEl = ticket.querySelector('.js-fine'), toast = document.querySelector('.js-toast');
  const label = it => it.n[lang] + (it.shelf === 'slices' ? ' · ' + t('slice') : it.s ? ' · ' + t(it.s) : '');

  function renderShelves() {
    document.querySelectorAll('[data-shelf]').forEach(sh => {
      const row = sh.querySelector('.js-row');
      row.innerHTML = ITEMS[sh.dataset.shelf].map((it, i) =>
        `<button type="button" class="item${qty[it.id] ? ' is-on' : ''}" data-id="${it.id}" style="--rot:${[-3, 2, -1.5, 3, -2.5, 1.5, -1, 2.5][i % 8]}deg">
          <span class="tag"><b>${it.n[lang]}</b><span>${money(it.p)} ₼</span>${it.s ? `<small>${t(it.s)}</small>` : ''}</span>
          <i class="item__q">${qty[it.id] || ''}</i></button>`).join('');
    });
  }
  function renderTicket() {
    const picked = ALL.filter(it => qty[it.id]);
    list.innerHTML = picked.length ? picked.map(it =>
      `<li class="row" data-id="${it.id}"><span class="row__q"><button type="button" data-d="-1" aria-label="−">−</button><b>${qty[it.id]}</b><button type="button" data-d="1" aria-label="+">+</button></span>
        <span>${label(it)}</span><span class="row__p">${money(it.p * qty[it.id])} ₼</span></li>`).join('')
      : `<li class="ticket__empty">${t('t.empty')}</li>`;
    const sum = picked.reduce((a, it) => a + it.p * qty[it.id], 0);
    totalEl.textContent = money(sum);
    const n = picked.reduce((a, it) => a + qty[it.id], 0);
    document.querySelector('.js-mcount').textContent = n;
    if (n) { fineEl.classList.remove('is-warn'); fineEl.textContent = t('t.fine'); }
  }
  function setQty(id, d) {
    qty[id] = Math.max(0, (qty[id] || 0) + d);
    if (!qty[id]) delete qty[id];
    const btn = document.querySelector(`.item[data-id="${id}"]`);
    if (btn) { btn.classList.toggle('is-on', !!qty[id]); btn.querySelector('.item__q').textContent = qty[id] || ''; }
    renderTicket();
  }
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg; toast.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('is-on'), 1600);
  }
  document.querySelector('.case').addEventListener('click', e => {
    const b = e.target.closest('.item'); if (!b) return;
    setQty(b.dataset.id, 1);
    const it = ALL.find(x => x.id === b.dataset.id);
    if (hasGsap && !reduce) {
      gsap.fromTo(b.querySelector('.tag'), { y: -14, rotate: 0 }, { y: 0, rotate: b.style.getPropertyValue('--rot'), duration: .7, ease: 'bounce.out', clearProps: 'transform' });
      gsap.fromTo(ticket.querySelector(`.row[data-id="${it.id}"]`), { backgroundColor: '#FFE9A6' }, { backgroundColor: 'rgba(255,233,166,0)', duration: 1.2 });
      gsap.fromTo('.ticket__total b', { scale: 1.18 }, { scale: 1, duration: .5, ease: 'back.out(3)' });
    }
    if (!fine || innerWidth < 1081) showToast(t('t.added').replace('{n}', it.n[lang]));
  });
  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-d]'); if (!b) return;
    setQty(b.closest('.row').dataset.id, +b.dataset.d);
  });

  /* pick-up day / time */
  const dayG = ticket.querySelector('.js-day'), slotG = ticket.querySelector('.js-slot');
  const pick = (g, b) => g.querySelectorAll('button').forEach(x => x.classList.toggle('is-on', x === b));
  function syncSlots() {
    const today = dayG.querySelector('.is-on').dataset.v === 't.today', { h } = bakuNow();
    const btns = [...slotG.querySelectorAll('button')];
    btns.forEach(b => b.disabled = today && parseInt(b.dataset.v) <= h);
    if (today && btns.every(b => b.disabled)) { pick(dayG, dayG.querySelector('[data-v="t.tomorrow"]')); return syncSlots(); }
    if (slotG.querySelector('.is-on:disabled') || !slotG.querySelector('.is-on')) pick(slotG, btns.find(b => !b.disabled));
  }
  dayG.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick(dayG, b); syncSlots(); } });
  slotG.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !b.disabled) pick(slotG, b); });

  ticket.addEventListener('submit', e => {
    e.preventDefault();
    const picked = ALL.filter(it => qty[it.id]);
    if (!picked.length) {
      fineEl.textContent = t('t.warn'); fineEl.classList.add('is-warn');
      ticket.classList.remove('is-shake'); void ticket.offsetWidth; ticket.classList.add('is-shake');
      return;
    }
    const items = picked.map(it => `• ${qty[it.id]} × ${label(it)} — ${money(it.p * qty[it.id])} ₼`).join('\n');
    const sum = money(picked.reduce((a, it) => a + it.p * qty[it.id], 0));
    const name = ticket.querySelector('.js-name').value.trim() || t('noname');
    const msg = t('t.msg').replace('{items}', items).replace('{sum}', sum)
      .replace('{day}', t(dayG.querySelector('.is-on').dataset.v).toLowerCase()).replace('{time}', slotG.querySelector('.is-on').dataset.v).replace('{name}', name);
    window.open(`https://wa.me/${WA}?text=` + encodeURIComponent(msg), '_blank', 'noopener');
  });

  function applyLang(l) {
    lang = l; localStorage.setItem('brioche-lang', l); html.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = t(el.dataset.i18n);
      if (el.hasAttribute('data-html')) el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => el.placeholder = t(el.dataset.i18nPh));
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('is-active', b.dataset.lang === l));
    document.querySelector('.js-cake-wa').href = `https://wa.me/${WA}?text=` + encodeURIComponent(t('c.msg'));
    renderShelves(); renderTicket(); updateStatus();
    if (hasGsap) ScrollTrigger.refresh();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
  document.querySelector('.year').textContent = new Date().getFullYear();
  setInterval(updateStatus, 60000);

  /* smooth scroll */
  let lenis = null;
  if (hasGsap && !reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id === '#') return;
    const target = id === '#top' ? 0 : document.querySelector(id);
    if (target == null) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: id === '#top' ? 0 : -80, duration: 1.4 });
    else if (target === 0) scrollTo({ top: 0, behavior: 'smooth' });
    else target.scrollIntoView({ behavior: 'smooth' });
  }));

  /* nav hide + mobile bar */
  const nav = document.querySelector('.nav'), mbar = document.querySelector('.mbar'), hero = document.querySelector('.hero');
  let lastY = 0;
  function onScroll() {
    const y = scrollY, heroH = hero.offsetHeight;
    nav.classList.toggle('is-hidden', y > lastY && y > heroH * .4);
    mbar.classList.toggle('is-on', y > heroH * .5);
    lastY = y;
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* magnetic buttons */
  if (fine && hasGsap && !reduce) document.querySelectorAll('[data-magnetic]').forEach(btn => {
    const bx = gsap.quickTo(btn, 'x', { duration: .6, ease: 'elastic.out(1,.45)' }), by = gsap.quickTo(btn, 'y', { duration: .6, ease: 'elastic.out(1,.45)' });
    btn.addEventListener('pointermove', e => { const r = btn.getBoundingClientRect(); bx((e.clientX - r.left - r.width / 2) * .22); by((e.clientY - r.top - r.height / 2) * .3); });
    btn.addEventListener('pointerleave', () => { bx(0); by(0); });
  });

  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  applyLang(lang);
  if (!hasGsap || reduce) { document.querySelector('.intro')?.remove(); return; }

  /* intro: a white ribbon sweeps across the yolk, the name rises, curtain lifts */
  document.body.classList.add('is-loading'); if (lenis) lenis.stop();
  const intro = document.querySelector('.intro'), ribbon = intro.querySelector('path'), rl = ribbon.getTotalLength();
  gsap.set(ribbon, { strokeDasharray: rl, strokeDashoffset: rl });
  const rbs = gsap.utils.toArray('.rb');
  rbs.forEach(p => { const l = p.getTotalLength(); gsap.set(p, { strokeDasharray: l, strokeDashoffset: l }); });
  const lines = document.querySelectorAll('.hero__title .ln > span');
  gsap.set(lines, { yPercent: 105 });
  gsap.set('[data-hero]', { opacity: 0, y: 24 });
  gsap.set('.nav', { opacity: 0, y: -24 });
  gsap.set('.hero__oval', { clipPath: 'ellipse(0% 0% at 50% 50%)' });
  gsap.set('.hero__oval img', { scale: 1.35 });
  gsap.set('.hero__seal', { opacity: 0, scale: .5 });
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .to(ribbon, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' })
    .from('.intro__word span', { yPercent: 110, duration: .8, stagger: .045 }, .3)
    .to('.intro > *', { opacity: 0, y: -20, duration: .35 }, '+=.25')
    .to(intro, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut' }, '-=.1')
    .to(rbs, { strokeDashoffset: 0, duration: 1.8, stagger: .12, ease: 'power3.inOut' }, '-=.6')
    .to(lines, { yPercent: 0, duration: 1.2, stagger: .1 }, '<')
    .to('.hero__oval', { clipPath: 'ellipse(75% 75% at 50% 50%)', duration: 1.4, ease: 'expo.inOut' }, '<.1')
    .to('.hero__oval img', { scale: 1, duration: 1.8 }, '<')
    .to('.hero__seal', { opacity: 1, scale: 1, duration: 1.1, ease: 'back.out(1.7)' }, '<.5')
    .to('.nav', { opacity: 1, y: 0, duration: 1 }, '<')
    .to('[data-hero]', { opacity: 1, y: 0, duration: 1, stagger: .08 }, '<')
    .add(() => { intro.remove(); document.body.classList.remove('is-loading'); gsap.set('.hero__oval', { clearProps: 'clipPath' }); if (lenis) lenis.start(); ScrollTrigger.refresh(); });

  /* hero: seal spins, ribbons drift, tags float on scroll */
  gsap.to('.hero__seal svg', { rotate: 360, duration: 24, ease: 'none', repeat: -1 });
  const heroST = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('.hero__oval img', { yPercent: 8, scale: 1.08, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__tag', { y: -80, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__tag--2', { y: -150, ease: 'none', scrollTrigger: heroST });
  gsap.to('.hero__ribbons', { yPercent: -12, ease: 'none', scrollTrigger: heroST });

  /* counter: tags drop onto shelves, ticket prints */
  ScrollTrigger.create({ trigger: '.case', start: 'top 78%', once: true, onEnter: () => {
    gsap.from('.item', { y: -18, opacity: 0, duration: .8, ease: 'bounce.out', stagger: { each: .04, from: 'start' } });
    gsap.from('.ticket', { clipPath: 'inset(0 0 100% 0)', y: 30, duration: 1.4, ease: 'expo.inOut', delay: .3, clearProps: 'clipPath' });
  } });
  gsap.from('.case__glass', { y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.case', start: 'top 85%' } });

  /* set equation pops in */
  gsap.from('.set__eq > *', { y: 40, opacity: 0, scale: .8, duration: .9, stagger: .1, ease: 'back.out(2)', scrollTrigger: { trigger: '.set__eq', start: 'top 85%' } });
  gsap.from('.set__img', { clipPath: 'inset(100% 0 0 0 round 999px 999px 22px 22px)', duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: '.set', start: 'top 80%' } });
  gsap.to('.set__img img', { yPercent: -9, ease: 'none', scrollTrigger: { trigger: '.set', start: 'top bottom', end: 'bottom top', scrub: true } });

  /* reveals */
  ScrollTrigger.batch('[data-card]', { start: 'top 92%', onEnter: b => gsap.from(b, { y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08 }) });
  gsap.utils.toArray('[data-reveal]').forEach(el => gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  gsap.utils.toArray('.h2').forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  ScrollTrigger.batch('[data-q]', { start: 'top 92%', onEnter: b => gsap.from(b, { y: 70, rotate: i => (i % 2 ? 6 : -6), opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .12 }) });
  gsap.to('.cake__img img', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '.cake', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.cake__steps li', { x: -30, opacity: 0, duration: .8, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: '.cake__steps', start: 'top 88%' } });
  gsap.from('.hours__list li', { x: -24, opacity: 0, duration: .7, stagger: .04, ease: 'expo.out', scrollTrigger: { trigger: '.hours__list', start: 'top 88%' } });
  gsap.from('.footer__big', { yPercent: 45, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.footer__big', start: 'top 98%' } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
