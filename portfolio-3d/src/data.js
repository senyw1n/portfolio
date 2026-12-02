/* Весь текст сайта в одном месте — правьте здесь (RU и EN рядом).
   В текстах: **жирный**, __контурный акцент__ (для заголовков). */

// Станции сцены. w/h — размер объекта в метрах сцены (для автоподгонки),
// cy — высота центра объекта, layout: 'side' — текст слева, 'compact' — короткий заголовок.
export const STATIONS = [
  { id: 'top', w: 5.4, h: 4.6, cy: 2.2, layout: 'side', panel: 720 },
  { id: 'about', w: 3.2, h: 4.7, cy: 2.2, layout: 'side' },
  { id: 'skills', w: 8.2, h: 3.4, cy: 1.4, layout: 'side' },
  { id: 'work', w: 10.8, h: 4.2, cy: 1.7, layout: 'compact' },
  { id: 'path', w: 8.4, h: 4.0, cy: 1.9, layout: 'side' },
  { id: 'contact', w: 5.2, h: 4.6, cy: 2.3, layout: 'side', panel: 540 },
]

const FIGMA = {
  dortmate: 'https://www.figma.com/design/bAH38YcqmVi86RLrCn2Bw5/Untitled',
  aiges: 'https://www.figma.com/design/WHBNRZFqFiIquwCUbWcvsd/Untitled?node-id=0-1',
  coffee: 'https://www.figma.com/design/Ra4juISp0416V8mUSb1iNY/Untitled?node-id=2-10',
}
// Общее для кейсов (не зависит от языка): ссылка, год, инструменты, картинки
const CASES = {
  dortmate: { id: 'dortmate', url: FIGMA.dortmate, year: '2025', tools: 'Figma', cover: '/cases/dortmate/cover.png', shots: [] },
  aiges: { id: 'aiges', url: FIGMA.aiges, year: '', tools: 'Figma', cover: '/cases/aiges/cover.png', shots: [] },
  coffee: { id: 'coffee', url: FIGMA.coffee, year: '', tools: 'Figma', cover: '/cases/coffee/hero.png', shots: [] },
}

const TG = 'https://t.me/senyw1n'
const LINKEDIN = 'https://www.linkedin.com/in/sayat-zhaksybay-345513437/'

const ru = {
  meta: { title: 'Sayat Zhaksybay — UX/UI-дизайнер' },
  names: ['00_Главная', '01_Обо_мне', '02_Навыки', '03_Проекты', '04_Опыт', '05_Контакты'],
  ui: {
    sections: 'Разделы',
    viewport: ['Перспектива', 'Каркас'],
    prev: 'Предыдущий объект',
    next: 'Следующий объект',
    langSwitch: 'Switch to English',
  },
  hero: {
    roles: ['UX / UI', 'Web Design', 'Figma'],
    lead: 'Проектирую понятные интерфейсы в **Figma** — от пользовательских сценариев и вайрфреймов до готовых экранов и прототипов.',
    cta: 'Смотреть проекты →',
  },
  about: {
    title: 'Интерфейсы, __понятные__ людям',
    lead: 'В 2025 году окончил **Narxoz** по направлению «Цифровой менеджмент и дизайн». Занимаюсь **UX/UI и веб-дизайном**: разбираюсь в задаче, продумываю сценарии, собираю вайрфреймы и прототипы в Figma. Сейчас работаю в **технической поддержке** — каждый день вижу продукт глазами пользователей и разработчиков, поэтому знаю, где интерфейс мешает людям, и говорю с командой на одном языке.',
    panel: 'Свойства объекта',
    props: [
      ['Имя', 'Sayat Zhaksybay'],
      ['Позиция', 'Junior UX/UI-дизайнер'],
      ['Образование', 'Университет Narxoz, бакалавриат — «Цифровой менеджмент и дизайн», 2025'],
      ['Занятость', 'Полная, в офисе'],
    ],
    status: ['Статус', '● Открыт к предложениям'],
    tag: 'Sayat_Zhaksybay · нажми на меня',
    phrases: [
      'Привет! Я Саят 👋',
      'Ищу команду — давай работать вместе!',
      'Люблю, когда интерфейс понятен с первого клика',
      'Кликни ещё раз 🙂',
      'Пиши в Telegram: @senyw1n',
    ],
  },
  skills: {
    title: 'Стек __модификаторов__',
    lead: 'Наведите на плиту, чтобы выделить навык. Три стека — три направления работы.',
    groups: [
      { group: 'Дизайн', items: ['UX', 'UI', 'Web Design', 'Figma', 'Photoshop'] },
      { group: '3D', items: ['3D-моделирование', '3ds Max', 'Blender', 'V-Ray'] },
      { group: 'Данные', items: ['Базы данных', 'PostgreSQL', 'API', 'Postman'] },
    ],
    langsLabel: 'Языки:',
    langs: [
      ['Казахский', 'родной'],
      ['Русский', 'B2'],
      ['Английский', 'B1 (в процессе улучшения)'],
    ],
  },
  work: {
    title: 'Работы __из Figma__',
    lead: 'Нажмите на экран монитора, чтобы открыть кейс.',
    open: 'Открыть в Figma ↗',
    caseCta: 'Смотреть кейс →',
    sections: ['Задача', 'Процесс', 'Результат'],
    prev: '← Предыдущий',
    next: 'Следующий проект →',
    close: 'Закрыть',
    // Кейсы: task / process / result — по 1–3 предложения; пустые блоки на сайте не показываются.
    // Картинки кладите в portfolio-3d/public/cases/<id>/ и указывайте путь: cover — обложка,
    // shots — экраны и этапы ({ src, caption }).
    projects: [
      {
        ...CASES.dortmate,
        title: 'DormMATE',
        tag: 'Дипломный проект · Narxoz',
        desc: 'Веб-сервис для общежитий университета Narxoz: заселение студентов, заявки и управление общежитиями в одном месте.',
        role: 'UX/UI-дизайн',
        task: 'Создать единую систему для общежитий университета: удобное размещение студентов, приём заявок на заселение и контроль заселения со стороны администрации.',
        process: 'Спроектировал два сценария. Студент смотрит общежития и их удобства, подаёт заявку с документами и следит за её статусом в профиле. Администратор управляет студентами, общежитиями и заявками, распределяет места и импортирует или экспортирует данные в Excel.',
        result: 'Десятки готовых экранов: главная, страницы общежитий, форма заявки, вход, профиль студента, админ-панель с таблицами и формами, а также веб-помощник для вопросов.',
        shots: [
          { src: '/cases/dortmate/home.png', caption: 'Главная: общежития и частые вопросы' },
          { src: '/cases/dortmate/apply.png', caption: 'Заявка на заселение' },
          { src: '/cases/dortmate/profile.png', caption: 'Профиль студента и статус заявки' },
          { src: '/cases/dortmate/admin.png', caption: 'Админ-панель: управление студентами' },
        ],
      },
      {
        ...CASES.aiges,
        title: 'Редизайн сайта Aiges',
        tag: 'Тестовое задание · Web Design',
        desc: 'Редизайн сайта digital-студии по ТЗ: главная, проекты, страница студии и стайлгайд.',
        role: 'Веб-дизайн',
        task: 'Тестовое задание: переработать сайт digital-студии AIGES так, чтобы он понятно показывал услуги, проекты и команду и подводил посетителя к заявке «Обсудить проект».',
        process: 'Собрал структуру из трёх страниц и единую визуальную систему: монохромная палитра, шрифт Manrope, кнопки и карточки. На главной — услуги и избранные проекты, в «Проектах» — фильтры по направлениям, в «Студии» — подход в четыре шага, миссия и результаты в цифрах.',
        result: 'Три страницы сайта и стайлгайд для разработки: цвета, типографика, кнопки, скругления и карточки.',
        shots: [
          { src: '/cases/aiges/home.png', caption: 'Главная: услуги и первый экран' },
          { src: '/cases/aiges/projects.png', caption: 'Проекты с фильтрами' },
          { src: '/cases/aiges/studio.png', caption: 'Страница студии' },
          { src: '/cases/aiges/approach.png', caption: 'Подход в четыре шага и миссия' },
        ],
      },
      {
        ...CASES.coffee,
        title: 'Ember Latte',
        tag: 'Личный проект · Кофейный концепт',
        desc: 'Промо-лендинг для фирменного латте: напиток раскрывается слой за слоем при прокрутке.',
        role: 'UX/UI-дизайн',
        task: 'Личный эксперимент: сделать промо-страницу для латте Ember Latte, где история напитка рассказывается не текстом, а его слоями — по мере прокрутки.',
        process: 'Построил сюжет из пяти экранов: знакомство с напитком, разбор семи слоёв, акцент на фирменном Ember-слое, эспрессо и финальный призыв заказать. Тёмный фон и тёплый оранжевый свет передают «горячий» характер напитка; кнопки вынесены в отдельные компоненты.',
        result: 'Прототип в Figma с переходами при прокрутке — пять экранов в едином стиле.',
        shots: [
          { src: '/cases/coffee/inside.png', caption: 'Внутри: семь слоёв напитка' },
          { src: '/cases/coffee/ember.png', caption: 'Ember-слой: четыре ноты в одном глотке' },
          { src: '/cases/coffee/espresso.png', caption: 'Эспрессо — самый важный слой' },
          { src: '/cases/coffee/final.png', caption: 'Финал и призыв заказать' },
        ],
      },
    ],
  },
  path: {
    title: 'Ключевые __кадры__',
    items: [
      { when: 'Учебная практика', title: 'Seneca Partners — 3D-визуализация ЖК', text: 'Задача — 3D-модели одного жилого комплекса: смоделировал квартиры, мебель и предметы интерьера в 3ds Max.' },
      { when: '2025', title: 'Окончил Narxoz', text: 'Высшее образование по направлению «Цифровой менеджмент и дизайн».' },
      { when: 'Сейчас', title: 'Специалист технической поддержки', text: 'Разбираю сложные обращения пользователей: воспроизвожу проблему, проверяю кейс на техническую ошибку и передаю разработчикам с понятным описанием и шагами воспроизведения. Каждый день вижу, где пользователи спотыкаются об интерфейс и что мешает команде быстро это исправить.', now: true },
    ],
  },
  contact: {
    status: 'Открыт к предложениям',
    title: 'На __связи__',
    lead: 'Открыт к предложениям на позицию **UX/UI-дизайнера**, полная занятость. Напишите, буду рад обсудить задачу.',
    cta: 'Написать в Telegram',
    copy: 'Скопировать почту',
    copied: 'Почта скопирована ✓',
    city: 'Алматы',
    links: [
      { icon: 'tg', label: 'Telegram', value: '@senyw1n', href: TG },
      { icon: 'in', label: 'LinkedIn', value: 'Sayat Zhaksybay', href: LINKEDIN },
      { icon: 'mail', label: 'Почта', value: 'zhaksybay009@mail.ru', href: 'mailto:zhaksybay009@mail.ru' },
      { icon: 'phone', label: 'Телефон', value: '+7 (707) 255-80-27', href: 'tel:+77072558027' },
    ],
  },
}

const en = {
  meta: { title: 'Sayat Zhaksybay — UX/UI Designer' },
  names: ['00_Home', '01_About', '02_Skills', '03_Projects', '04_Experience', '05_Contact'],
  ui: {
    sections: 'Sections',
    viewport: ['Perspective', 'Wireframe'],
    prev: 'Previous object',
    next: 'Next object',
    langSwitch: 'Переключить на русский',
  },
  hero: {
    roles: ['UX / UI', 'Web Design', 'Figma'],
    lead: 'I design clear interfaces in **Figma** — from user flows and wireframes to polished screens and prototypes.',
    cta: 'View projects →',
  },
  about: {
    title: 'Interfaces __people__ understand',
    lead: 'I graduated from **Narxoz University** in 2025 (Digital Management and Design). I work in **UX/UI and web design**: I dig into the problem, map user flows, and build wireframes and prototypes in Figma. Today I work in **technical support** — every day I see the product through the eyes of users and developers, so I know where an interface gets in people’s way and speak the team’s language.',
    panel: 'Object properties',
    props: [
      ['Name', 'Sayat Zhaksybay'],
      ['Role', 'Junior UX/UI Designer'],
      ['Education', 'Narxoz University, Bachelor’s in Digital Management and Design, 2025'],
      ['Employment', 'Full-time, on-site'],
    ],
    status: ['Status', '● Open to offers'],
    tag: 'Sayat_Zhaksybay · click me',
    phrases: [
      'Hi! I’m Sayat 👋',
      'Looking for a team — let’s work together!',
      'I love interfaces that make sense at first click',
      'Click me again 🙂',
      'Message me on Telegram: @senyw1n',
    ],
  },
  skills: {
    title: 'Modifier __stack__',
    lead: 'Hover a slab to highlight a skill. Three stacks — three areas of work.',
    groups: [
      { group: 'Design', items: ['UX', 'UI', 'Web Design', 'Figma', 'Photoshop'] },
      { group: '3D', items: ['3D modeling', '3ds Max', 'Blender', 'V-Ray'] },
      { group: 'Data', items: ['Databases', 'PostgreSQL', 'API', 'Postman'] },
    ],
    langsLabel: 'Languages:',
    langs: [
      ['Kazakh', 'native'],
      ['Russian', 'B2'],
      ['English', 'B1 (improving)'],
    ],
  },
  work: {
    title: 'Work __from Figma__',
    lead: 'Click a monitor screen to open the case study.',
    open: 'Open in Figma ↗',
    caseCta: 'View case →',
    sections: ['Challenge', 'Process', 'Outcome'],
    prev: '← Previous',
    next: 'Next project →',
    close: 'Close',
    projects: [
      {
        ...CASES.dortmate,
        title: 'DormMATE',
        tag: 'Graduation project · Narxoz',
        desc: 'A web service for Narxoz University dormitories: student housing, applications and dorm management in one place.',
        role: 'UX/UI design',
        task: 'Build a single system for the university dormitories: easy student placement, accepting housing applications and giving the administration control over check-ins.',
        process: 'I designed two flows. Students browse dorms and their amenities, apply with their documents and track the status in their profile. Administrators manage students, dorms and applications, assign rooms and import or export data to Excel.',
        result: 'Dozens of finished screens: home page, dorm pages, application form, sign-in, student profile, an admin panel with tables and forms, plus a web assistant for questions.',
        shots: [
          { src: '/cases/dortmate/home.png', caption: 'Home: dorms and FAQ' },
          { src: '/cases/dortmate/apply.png', caption: 'Housing application' },
          { src: '/cases/dortmate/profile.png', caption: 'Student profile and application status' },
          { src: '/cases/dortmate/admin.png', caption: 'Admin panel: managing students' },
        ],
      },
      {
        ...CASES.aiges,
        title: 'Aiges website redesign',
        tag: 'Test assignment · Web Design',
        desc: 'A redesign of a digital studio website from a brief: home, projects, studio page and a style guide.',
        role: 'Web design',
        task: 'Test assignment: rework the AIGES digital studio website so it clearly presents services, projects and the team, and leads visitors to the “Discuss a project” request.',
        process: 'I built a three-page structure and a single visual system: a monochrome palette, the Manrope typeface, buttons and cards. The home page covers services and featured projects, Projects adds filters by area, and Studio shows a four-step approach, the mission and results in numbers.',
        result: 'Three website pages and a style guide for development: colors, typography, buttons, corner radii and cards.',
        shots: [
          { src: '/cases/aiges/home.png', caption: 'Home: services and hero' },
          { src: '/cases/aiges/projects.png', caption: 'Projects with filters' },
          { src: '/cases/aiges/studio.png', caption: 'Studio page' },
          { src: '/cases/aiges/approach.png', caption: 'Four-step approach and mission' },
        ],
      },
      {
        ...CASES.coffee,
        title: 'Ember Latte',
        tag: 'Personal project · Coffee concept',
        desc: 'A promo landing page for a signature latte that reveals the drink layer by layer as you scroll.',
        role: 'UX/UI design',
        task: 'A personal experiment: a promo page for Ember Latte where the drink’s story is told through its layers as you scroll, not through blocks of text.',
        process: 'I built a five-screen story: meet the drink, a breakdown of its seven layers, a focus on the signature Ember layer, espresso, and a final call to order. A dark background with warm orange light conveys the drink’s “hot” character; buttons live in separate components.',
        result: 'A Figma prototype with scroll transitions — five screens in one consistent style.',
        shots: [
          { src: '/cases/coffee/inside.png', caption: 'Inside: seven layers of the drink' },
          { src: '/cases/coffee/ember.png', caption: 'Ember layer: four notes in one sip' },
          { src: '/cases/coffee/espresso.png', caption: 'Espresso, the key layer' },
          { src: '/cases/coffee/final.png', caption: 'Finale and call to order' },
        ],
      },
    ],
  },
  path: {
    title: 'Key __frames__',
    items: [
      { when: 'Internship', title: 'Seneca Partners — residential 3D', text: 'The task: 3D models for a single residential complex — I modeled the apartments, furniture and interior details in 3ds Max.' },
      { when: '2025', title: 'Graduated from Narxoz', text: 'Bachelor’s degree in Digital Management and Design.' },
      { when: 'Now', title: 'Technical Support Specialist', text: 'I investigate complex user issues: reproduce the problem, check whether it’s a technical bug, and hand it off to developers with a clear description and steps to reproduce. Every day I see where users get stuck in an interface and what keeps the team from fixing it fast.', now: true },
    ],
  },
  contact: {
    status: 'Open to work',
    title: 'Let’s __connect__',
    lead: 'Open to **UX/UI designer** roles, full-time. Drop me a message, I’d be glad to talk about your project.',
    cta: 'Message on Telegram',
    copy: 'Copy email',
    copied: 'Email copied ✓',
    city: 'Almaty',
    links: [
      { icon: 'tg', label: 'Telegram', value: '@senyw1n', href: TG },
      { icon: 'in', label: 'LinkedIn', value: 'Sayat Zhaksybay', href: LINKEDIN },
      { icon: 'mail', label: 'Email', value: 'zhaksybay009@mail.ru', href: 'mailto:zhaksybay009@mail.ru' },
      { icon: 'phone', label: 'Phone', value: '+7 (707) 255-80-27', href: 'tel:+77072558027' },
    ],
  },
}

export const CONTENT = { ru, en }
