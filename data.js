export const CONCEPTS = [
  {
    id: 'c1',
    num: '01',
    name: 'Неоконструктивизм',
    clientName: 'Вариант 1 · Архитектурный контраст',
    tag: 'Финалист · По референсам photo_4 / photo_5',
    clientTag: 'Современный академический стиль',
    summary: 'Светлая архитектурная база, выверенная бордовая диагональ поверх ч/б МГУ, контрастный блок событий и объёмная обложка «Контекста».',
    clientSummary: 'Выразительный современный облик: светлый фон, ч/б архитектура, чёткий бордовый геометрический акцент и узнаваемая обложка журнала.',
    isFinalist: true
  },
  {
    id: 'c2',
    num: '02',
    name: 'Оксфордская классика',
    clientName: 'Вариант 2 · Академическая классика',
    tag: 'Финалист · В духе Scientia + Chatham House',
    clientTag: 'Тёплая книжная классика',
    summary: 'Тёплая книжная палитра с тёплыми оттенками графита, винно-бордовый манифест, геометрическая дуга и респектабельная книжная верстка.',
    clientSummary: 'Респектабельный университетский стиль: тёплая бумажная палитра, винно-бордовая панель-манифест, благородная книжная типографика.',
    isFinalist: true
  },
  {
    id: 'c6',
    num: '03',
    name: 'Редакционный авангард',
    clientName: 'Вариант 3 · Редакционный минимализм',
    tag: 'Финалист · Конструктивизм + Economist',
    clientTag: 'Строгая журнальная сетка',
    summary: 'Ультра-строгая сетка на тонких графитовых линиях 1px без карточек и теней, монументальный мастхэд и фирменные колофоны «Ц» / «К».',
    clientSummary: 'Максимально чистая журнальная эстетика: тонкие графитовые линии вместо карточек, крупная типографика, максимум воздуха и фокуса на текстах.',
    isFinalist: true
  },
  {
    id: 'c3',
    num: '04',
    name: 'Швейцарский институт',
    clientName: 'Швейцарский институт',
    tag: 'Внутренний · EFK + UMass',
    clientTag: 'Швейцарская строгость',
    summary: 'Тёмная служебная полоса, панорамный Hero с бордовой плашкой, 3-колоночный дайджест и статусная полоса цифр.',
    clientSummary: 'Строгая европейская модульная сетка с панорамной шапкой и быстрым дайджестом.',
    isFinalist: false
  },
  {
    id: 'c4',
    num: '05',
    name: 'Университетский флагман',
    clientName: 'Университетский флагман',
    tag: 'Внутренний · Qatar Univ + UMass',
    clientTag: 'Монументальный стиль',
    summary: 'Бордовая верхняя полоса экосистемы, панорамный Hero, полоса цифр и тёмно-графитовый блок исследований.',
    clientSummary: 'Монументальная университетская подача с контрастной тёмной секцией исследований.',
    isFinalist: false
  },
  {
    id: 'c5',
    num: '06',
    name: 'ВАК-портал 2026',
    clientName: 'Классический ВАК-портал',
    tag: 'Внутренний · Апгрейд Elpub',
    clientTag: 'Привычная 2-колоночная структура',
    summary: 'Привычная 2-колоночная логика с правой панелью (правила, редколлегия, главред, бейджи), но в современном контрастном UI.',
    clientSummary: 'Максимально привычная научному сообществу двухколоночная структура в современном оформлении.',
    isFinalist: false
  }
];

export const UI_TEXT = {
  ru: {
    ecoCenter: 'Центр (center-spp.ru)',
    ecoJournal: 'Журнал «Контекст» (journal-kontekst.ru)',
    foundedShort: 'Основан в 2008 · Москва',
    menu: 'Меню',
    close: 'Закрыть',
    openPdf: 'PDF',
    readAbstract: 'Аннотация',
    hideAbstract: 'Скрыть аннотацию',
    articlePage: 'Страница статьи',
    backToIssue: 'К содержанию выпуска',
    downloadArticlePdf: 'Скачать PDF статьи (1,2 МБ)',
    downloadFullPdf: 'Скачать полный выпуск (PDF)',
    submitCta: 'Отправить рукопись',
    aboutCenterLink: 'Сайт учредителя (center-spp.ru)',
    tabAbstract: 'Аннотация',
    tabAuthors: 'Об авторах',
    tabRefs: 'Список литературы',
    howToCite: 'Для цитирования',
    copyCite: 'Скопировать цитату',
    copied: 'Скопировано в буфер обмена',
    copyFallbackFail: 'Выделите и скопируйте текст вручную',
    gostTab: 'ГОСТ Р 7.0.100–2018',
    forCiteTab: 'For citation (РИНЦ)',
    apaTab: 'APA 7th',
    bibtexTab: 'BibTeX',
    passportTitle: 'Паспорт статьи',
    authorsBoardTitle: 'Авторам и редколлегии',
    editorInChief: 'Главный редактор',
    indexingTitle: 'Стандарты и индексация',
    badges: ['Open Access', 'CC BY 4.0', 'Стандарты ВАК', 'РИНЦ / eLIBRARY', 'Google Scholar', 'CrossRef / DOI'],
    footerSections: 'Разделы',
    footerEco: 'Экосистема',
    footerDocs: 'Документы и контакты',
    footerPolicy: 'Политика обработки ПДн (152-ФЗ)',
    footerTerms: 'Пользовательское соглашение',
    footerCookie: 'Настройки cookie',
    footerCopyCenter: '© 2008–2026 Центр социально-политологического прогнозирования · 16+',
    footerCopyJournal: '© 2026 Электронный научный журнал «Контекст» · Учредитель: ЦСПП · 16+',
    footerRf: 'Данные размещены в РФ · 152-ФЗ',
    viewsLabel: 'просмотров',
    articleDetails: {
      type: 'Тип статьи',
      specialty: 'Специальность',
      issue: 'Выпуск',
      pages: 'Страницы',
      udc: 'УДК',
      doi: 'DOI',
      edn: 'EDN',
      received: 'Поступила',
      accepted: 'Принята',
      published: 'Опубликована',
      license: 'Лицензия'
    }
  },
  en: {
    ecoCenter: 'Center (center-spp.ru)',
    ecoJournal: 'Kontekst Journal (journal-kontekst.ru)',
    foundedShort: 'Est. 2008 · Moscow',
    menu: 'Menu',
    close: 'Close',
    openPdf: 'PDF',
    readAbstract: 'Abstract',
    hideAbstract: 'Hide Abstract',
    articlePage: 'Article Page',
    backToIssue: 'Back to Issue',
    downloadArticlePdf: 'Download Full Text PDF (1.2 MB)',
    downloadFullPdf: 'Download Full Issue (PDF)',
    submitCta: 'Submit Manuscript',
    aboutCenterLink: 'Founder Website (center-spp.ru)',
    tabAbstract: 'Abstract',
    tabAuthors: 'Authors',
    tabRefs: 'References',
    howToCite: 'How to Cite',
    copyCite: 'Copy Citation',
    copied: 'Copied to clipboard',
    copyFallbackFail: 'Please select and copy the text manually',
    gostTab: 'GOST R 7.0.100–2018',
    forCiteTab: 'For citation (RSCI)',
    apaTab: 'APA 7th',
    bibtexTab: 'BibTeX',
    passportTitle: 'Article Metadata',
    authorsBoardTitle: 'For Authors & Board',
    editorInChief: 'Editor-in-Chief',
    indexingTitle: 'Standards & Indexing',
    badges: ['Open Access', 'CC BY 4.0', 'VAK Standards', 'RSCI / eLIBRARY', 'Google Scholar', 'CrossRef / DOI'],
    footerSections: 'Sections',
    footerEco: 'Ecosystem',
    footerDocs: 'Legal & Contacts',
    footerPolicy: 'Privacy Policy (152-FZ)',
    footerTerms: 'Terms of Use',
    footerCookie: 'Cookie Settings',
    footerCopyCenter: '© 2008–2026 Center for Socio-Political Forecasting',
    footerCopyJournal: '© 2026 Kontekst Electronic Academic Journal · Founder: CSPF',
    footerRf: 'Open Access · CC BY 4.0',
    viewsLabel: 'views',
    articleDetails: {
      type: 'Article Type',
      specialty: 'Field Code',
      issue: 'Issue',
      pages: 'Pages',
      udc: 'UDC',
      doi: 'DOI',
      edn: 'EDN',
      received: 'Received',
      accepted: 'Accepted',
      published: 'Published',
      license: 'License'
    }
  }
};

export const CENTER_DATA = {
  domain: 'center-spp.ru',
  title: 'Центр социально-политологического прогнозирования',
  shortTitle: 'ЦСПП',
  founded: '28 ноября 2008 года',
  heroKicker: 'ИССЛЕДОВАНИЯ · ОБРАЗОВАНИЕ · ПРОГНОЗИРОВАНИЕ',
  heroHeadline: 'Анализ настоящего.\nПрогноз будущего.',
  heroLead: 'Научно-исследовательская и образовательная организация, объединяющая ведущих политологов, историков и социологов для прикладных исследований, профессиональной переподготовки и подготовки научных изданий.',
  aboutText: 'Центр социально-политологического прогнозирования создан 28 ноября 2008 года (учредители: В. Г. Егоров, Е. В. Яровой, В. Ф. Марухин, О. И. Кожемякина и др.). Центр разрабатывает социально значимые и грантовые проекты, проводит всероссийские и международные конференции, изучает общественное мнение, организует профессиональную переподготовку и студенческую практику, а также выступает учредителем электронного научного журнала «Контекст».',
  stats: [
    { value: '2008', label: 'Год основания Центра' },
    { value: '18+', label: 'Лет научной и проектной работы' },
    { value: 'ДПО', label: 'Переподготовка и практика студентов' },
    { value: '2026', label: 'Учредитель журнала «Контекст»' }
  ],
  directions: [
    {
      num: '01',
      title: 'Политические процессы и прогнозирование',
      desc: 'Системный анализ трансформации международных отношений, политических институтов и постсоветского пространства.',
      img: './assets/img/hero-architecture.jpg'
    },
    {
      num: '02',
      title: 'Образование, переподготовка и практика',
      desc: 'Программы профессиональной переподготовки для студентов, аспирантов и преподавателей; организация научной и производственной практики.',
      img: './assets/img/conf-2018-1.jpg'
    },
    {
      num: '03',
      title: 'Изучение общественного мнения',
      desc: 'Социологические исследования по политическим, экономическим и социальным вопросам, статистический анализ результатов.',
      img: './assets/img/roundtable-2016.jpg'
    },
    {
      num: '04',
      title: 'Историческое и культурное наследие',
      desc: 'Грантовые и социально значимые проекты в сфере исторического образования, просвещения и гражданской идентичности.',
      img: './assets/img/conf-2016-1.jpg'
    }
  ],
  experts: [
    {
      group: 'Директор Центра',
      name: 'Егоров Владимир Георгиевич',
      role: 'Директор Центра, главный редактор журнала «Контекст»',
      degree: 'Д.и.н., д.э.н., профессор',
      bio: 'Специалист в области политической истории, социально-экономического развития и трансформации постсоветского пространства. Автор научных монографий и цикла статей 2026 года в журналах «Обозреватель» и «Власть».',
      ids: 'ORCID / SPIN РИНЦ (уточняется)',
      img: './assets/img/egoroff.jpg',
      imgClass: 'portrait-egoroff'
    },
    {
      group: 'Экспертный состав',
      name: 'Штоль Владимир Владимирович',
      role: 'Ведущий эксперт Центра, член редакционного совета',
      degree: 'Д.п.н., профессор',
      bio: 'Заведующий кафедрой регионального управления ИГСУ РАНХиГС, главный редактор информационно-аналитического журнала «Обозреватель-Observer». Специалист по международным отношениям и безопасности.',
      ids: 'ORCID / SPIN РИНЦ (уточняется)',
      img: './assets/img/stoll.jpg',
      imgClass: 'portrait-stoll'
    },
    {
      group: 'Экспертный состав',
      name: 'Лавренов Сергей Яковлевич',
      role: 'Ведущий эксперт Центра, член редакционной коллегии',
      degree: 'Д.п.н., профессор',
      bio: 'Заведующий отделом Приднестровья и Молдовы Института стран СНГ, ведущий научный сотрудник Военного университета МО РФ и факультета мировой политики МГУ им. М. В. Ломоносова.',
      ids: 'ORCID / SPIN РИНЦ (уточняется)',
      img: './assets/img/lavrenoff.jpg',
      imgClass: 'portrait-lavrenoff'
    }
  ],
  news: [
    {
      date: '14 ДЕК 2026',
      tag: 'Конференция · Регистрация открыта',
      isEvent: true,
      title: 'Всероссийская научно-практическая конференция «Социально-политическое прогнозирование в эпоху глобальных перемен»',
      excerpt: 'Приглашаем преподавателей, аспирантов, исследователей и студентов к участию в пленарном заседании и секциях. Лучшие доклады рекомендуются к публикации в журнале «Контекст».',
      location: 'Москва · Очно и онлайн',
      img: './assets/img/conf-2018-1.jpg'
    },
    {
      date: '02 ДЕК 2026',
      tag: 'Журнал «Контекст»',
      isEvent: false,
      title: 'Вышел первый выпуск электронного научного журнала «Контекст» (Том 1, № 1, 2026)',
      excerpt: 'Опубликованы научные статьи по политологии, международным отношениям и отечественной истории. Полные тексты PDF и метаданные RU/EN открыты на сайте журнала.',
      img: './assets/img/conf-2018-2.jpg'
    },
    {
      date: '21 НОЯ 2026',
      tag: 'Практика и ДПО',
      isEvent: false,
      title: 'Итоги осеннего потока профессиональной переподготовки и студенческой научной практики',
      excerpt: 'Студенты и аспиранты профильных вузов защитили исследовательские проекты и прошли методический семинар Центра.',
      img: './assets/img/roundtable-2016.jpg'
    },
    {
      date: '08 НОЯ 2026',
      tag: 'Новые статьи 2026',
      isEvent: false,
      title: 'Новые публикации В. Г. Егорова за 2026 год в журналах «Обозреватель» и «Власть»',
      excerpt: 'Раздел «Научные издания и литература» дополняется библиографическими карточками и аннотациями свежих публикаций директора Центра.',
      img: './assets/img/conf-2016-2.jpg'
    }
  ],
  publications: [
    {
      year: '2026',
      type: 'Новые статьи · «Обозреватель» и «Власть»',
      title: 'Цикл научных публикаций В. Г. Егорова за 2026 год (макет карточки — точные выходные данные дополняются)',
      authors: 'Егоров В. Г.',
      meta: 'Журналы Перечня ВАК · Библиография и аннотации',
      pdfFile: 'Список публикаций 2026 г. (ожидает наполнения)'
    },
    {
      year: '2018',
      type: 'Программа конференции · PDF',
      title: 'Трансформация международных отношений в XXI веке: вызовы и перспективы (IV Международная научно-практическая конференция)',
      authors: 'Дипломатическая академия МИД России · ЦСПП · при поддержке Фонда им. Горчакова',
      meta: 'TIR_2018_rus.pdf · 958 КБ',
      pdfFile: 'TIR_2018_rus.pdf (958 КБ)'
    },
    {
      year: '2017',
      type: 'Научный сборник · PDF',
      title: 'Актуальные проблемы патриотического воспитания молодёжи средствами преподавания истории в школе',
      authors: 'Под ред. Егорова В. Г. · ЦСПП',
      meta: 'Грантовый проект · patriot.pdf · 9,6 МБ',
      pdfFile: 'patriot.pdf (9,6 МБ)'
    },
    {
      year: '2016',
      type: 'Сборник материалов · PDF',
      title: 'Сборник материалов Всероссийской научно-практической конференции и круглого стола (Ярославль)',
      authors: 'ЦСПП · Фонд «Перспектива»',
      meta: 'sbornik_patriot.pdf (1,9 МБ) · Report.pdf (681 КБ)',
      pdfFile: 'sbornik_patriot.pdf (1,9 МБ)'
    }
  ],
  contacts: {
    address: 'г. Москва (точный юридический и фактический адрес уточняется у редакции)',
    email: 'info@center-spp.ru',
    phone: '+7 (495) 000-00-00 (уточняется)',
    hours: 'Пн–Пт, 10:00–18:00 (МСК)',
    requisites: 'ОГРН / ИНН / КПП — подставляются из учредительных документов Центра'
  }
};

export const JOURNAL_DATA = {
  domain: 'journal-kontekst.ru',
  ru: {
    name: 'Контекст',
    subtitle: 'Электронный научный журнал',
    founder: 'Учредитель: Центр социально-политологического прогнозирования',
    issn: 'ISSN (Online) — в процессе регистрации',
    smiReg: 'Свидетельство СМИ (Роскомнадзор) — в процессе оформления · 4 выпуска в год',
    vakNote: 'Научные специальности: 5.5.2. Политические институты, процессы, технологии; 5.5.4. Международные отношения, глобальные и региональные исследования; 5.6.1. Отечественная история · 16+',
    nav: [
      { label: 'Главная', action: 'screen:journal' },
      { label: 'О журнале', action: 'modal:j-about' },
      { label: 'Текущий выпуск', action: 'scroll:j-toc' },
      { label: 'Архивы', action: 'modal:j-archives' },
      { label: 'Редколлегия', action: 'modal:j-board' },
      { label: 'Авторам', action: 'modal:j-authors' }
    ],
    sidebarLinks: [
      { label: 'Отправить рукопись', action: 'modal:j-submit' },
      { label: 'Правила для авторов', action: 'modal:j-authors' },
      { label: 'Редакционная коллегия', action: 'modal:j-board' },
      { label: 'Порядок рецензирования', action: 'modal:j-review' },
      { label: 'Этика публикаций', action: 'modal:j-ethics' },
      { label: 'О журнале и учредителе', action: 'modal:j-about' }
    ],
    currentIssueLabel: 'Текущий выпуск',
    currentIssueTitle: 'Том 1, № 1 (2026)',
    currentIssueTheme: 'Политические институты, международные отношения и историческая память в XXI веке',
    sections: [
      {
        title: '5.5.2 · ПОЛИТИЧЕСКИЕ ИНСТИТУТЫ, ПРОЦЕССЫ, ТЕХНОЛОГИИ',
        articleIds: ['art-1']
      },
      {
        title: '5.5.4 · МЕЖДУНАРОДНЫЕ ОТНОШЕНИЯ, ГЛОБАЛЬНЫЕ И РЕГИОНАЛЬНЫЕ ИССЛЕДОВАНИЯ',
        articleIds: ['art-2']
      },
      {
        title: '5.6.1 · ОТЕЧЕСТВЕННАЯ ИСТОРИЯ И ОБРАЗОВАТЕЛЬНАЯ ПОЛИТИКА',
        articleIds: ['art-3']
      }
    ]
  },
  en: {
    name: 'Kontekst',
    subtitle: 'Electronic Peer-Reviewed Academic Journal',
    founder: 'Founder: Center for Socio-Political Forecasting',
    issn: 'ISSN (Online) — registration pending',
    smiReg: 'Mass Media Registration (Roskomnadzor) — pending · Quarterly (4 issues/year)',
    vakNote: 'Research Fields (VAK Nomenclature): 5.5.2. Political Institutions, Processes, Technologies; 5.5.4. International Relations, Global and Regional Studies; 5.6.1. Russian History · Open Access',
    nav: [
      { label: 'Home', action: 'screen:journal' },
      { label: 'About', action: 'modal:j-about' },
      { label: 'Current Issue', action: 'scroll:j-toc' },
      { label: 'Archives', action: 'modal:j-archives' },
      { label: 'Editorial Board', action: 'modal:j-board' },
      { label: 'For Authors', action: 'modal:j-authors' }
    ],
    sidebarLinks: [
      { label: 'Submit Manuscript', action: 'modal:j-submit' },
      { label: 'Author Guidelines', action: 'modal:j-authors' },
      { label: 'Editorial Board', action: 'modal:j-board' },
      { label: 'Peer Review Policy', action: 'modal:j-review' },
      { label: 'Publication Ethics', action: 'modal:j-ethics' },
      { label: 'About & Founder', action: 'modal:j-about' }
    ],
    currentIssueLabel: 'Current Issue',
    currentIssueTitle: 'Vol. 1, No. 1 (2026)',
    currentIssueTheme: 'Political Institutions, International Relations, and Historical Memory in the 21st Century',
    sections: [
      {
        title: '5.5.2 · POLITICAL INSTITUTIONS, PROCESSES, TECHNOLOGIES',
        articleIds: ['art-1']
      },
      {
        title: '5.5.4 · INTERNATIONAL RELATIONS, GLOBAL AND REGIONAL STUDIES',
        articleIds: ['art-2']
      },
      {
        title: '5.6.1 · RUSSIAN HISTORY & EDUCATIONAL POLICY',
        articleIds: ['art-3']
      }
    ]
  },
  articlesById: {
    'art-1': {
      views: 318,
      ru: {
        section: '5.5.2 · ПОЛИТИЧЕСКИЕ ИНСТИТУТЫ, ПРОЦЕССЫ, ТЕХНОЛОГИИ',
        specialty: '5.5.2',
        articleType: 'Научная статья (образец макета)',
        issue: 'Том 1, № 1 (2026)',
        pages: 'С. 6–22',
        udc: '321.01',
        doi: '10.xxxxx/kontekst.2026.1.01',
        edn: 'уточняется (РИНЦ)',
        received: '12.10.2026',
        accepted: '18.11.2026',
        published: '02.12.2026',
        authorsShort: 'Егоров В. Г., Штоль В. В.',
        title: 'Методологические основания социально-политологического прогнозирования в условиях институциональной трансформации',
        abstract: 'В статье рассматриваются методологические основания социально-политологического прогнозирования в контексте структурной перестройки политических и общественных институтов. На основе сравнительного институционального анализа выделены ключевые индикаторы общественной устойчивости, рассмотрена роль научно-аналитических центров в формировании долгосрочных сценариев развития и предложена матрица верификации политологических прогнозов.',
        keywords: ['политические институты', 'социально-политологическое прогнозирование', 'общественная устойчивость', 'экспертная аналитика'],
        authors: [
          {
            idx: 1,
            name: 'Егоров Владимир Георгиевич',
            degree: 'доктор исторических наук, доктор экономических наук, профессор',
            affiliation: 'Центр социально-политологического прогнозирования; Институт стран СНГ (Москва, Россия)',
            ids: 'ORCID / SPIN РИНЦ: уточняется',
            corresponding: 'redaction@journal-kontekst.ru'
          },
          {
            idx: 2,
            name: 'Штоль Владимир Владимирович',
            degree: 'доктор политических наук, профессор',
            affiliation: 'ИГСУ РАНХиГС; журнал «Обозреватель-Observer» (Москва, Россия)',
            ids: 'ORCID / SPIN РИНЦ: уточняется'
          }
        ],
        funding: 'Исследование выполнено без привлечения внешнего финансирования.',
        conflict: 'Авторы заявляют об отсутствии конфликта интересов.',
        contribution: 'В. Г. Егоров — концепция исследования, методология, написание текста; В. В. Штоль — сравнительный анализ, научное редактирование.',
        references: [
          'Егоров, В. Г. Глобализация: опыт концептуализации / В. Г. Егоров, В. В. Штоль // Обозреватель-Observer. – 2015. – № 9. – С. 5–18.',
          'Лавренов, С. Я. Молдавия под управлением Запада / С. Я. Лавренов // Обозреватель-Observer. – 2026. – № 2. – С. 93–103. – DOI 10.48137/2074-2975_2026_2_93.',
          'Актуальные проблемы патриотического воспитания молодёжи средствами преподавания истории в школе : сборник материалов / под ред. В. Г. Егорова. – Москва : ЦСПП, 2017. – 248 с.',
          '[Образец библиографического списка — при публикации заполняется реальным списком литературы статьи по ГОСТ Р 7.0.5–2008 / ГОСТ Р 7.0.100–2018].'
        ],
        citationGost: 'Егоров, В. Г. Методологические основания социально-политологического прогнозирования в условиях институциональной трансформации / В. Г. Егоров, В. В. Штоль // Контекст : электронный научный журнал. – 2026. – Т. 1, № 1. – С. 6–22. – DOI 10.xxxxx/kontekst.2026.1.01. – URL: https://journal-kontekst.ru/issues/2026-1/egorov-shtol/ (дата обращения: 02.12.2026). – Текст : электронный.',
        citationForEn: 'Egorov V. G., Shtol V. V. Methodological Foundations of Socio-Political Forecasting amid Institutional Transformation. Kontekst. 2026;1(1):6–22. (In Russ.) DOI: 10.xxxxx/kontekst.2026.1.01',
        citationApa: 'Egorov, V. G., & Shtol, V. V. (2026). Metodologicheskie osnovaniya sotsialno-politologicheskogo prognozirovaniya v usloviyakh institutsionalnoy transformatsii [Methodological foundations of socio-political forecasting amid institutional transformation]. Kontekst, 1(1), 6–22. https://doi.org/10.xxxxx/kontekst.2026.1.01 (In Russ.)',
        citationBibtex: `@article{egorov2026kontekst,\n  author   = {Egorov, V. G. and Shtol, V. V.},\n  title    = {Methodological Foundations of Socio-Political Forecasting amid Institutional Transformation},\n  journal  = {Kontekst},\n  year     = {2026},\n  volume   = {1},\n  number   = {1},\n  pages    = {6--22},\n  language = {russian},\n  doi      = {10.xxxxx/kontekst.2026.1.01}\n}`
      },
      en: {
        section: '5.5.2 · POLITICAL INSTITUTIONS, PROCESSES, TECHNOLOGIES',
        specialty: '5.5.2',
        articleType: 'Original Paper (Layout Sample)',
        issue: 'Vol. 1, No. 1 (2026)',
        pages: 'pp. 6–22',
        udc: '321.01',
        doi: '10.xxxxx/kontekst.2026.1.01',
        edn: 'pending (RSCI)',
        received: '2026-10-12',
        accepted: '2026-11-18',
        published: '2026-12-02',
        authorsShort: 'V. G. Egorov, V. V. Shtol',
        title: 'Methodological Foundations of Socio-Political Forecasting amid Institutional Transformation',
        abstract: 'The paper examines the methodological foundations of socio-political forecasting amid the structural restructuring of political and social institutions. Drawing on comparative institutional analysis, the authors identify core resilience indicators, assess the role of policy research centers in long-term scenario planning, and propose a verification matrix for political forecasts.',
        keywords: ['political institutions', 'socio-political forecasting', 'social resilience', 'policy analytics'],
        authors: [
          {
            idx: 1,
            name: 'Vladimir G. Egorov',
            degree: 'Doctor of Historical Sciences, Doctor of Economic Sciences, Professor',
            affiliation: 'Center for Socio-Political Forecasting; Institute of CIS Countries (Moscow, Russia)',
            ids: 'ORCID / SPIN RSCI: to be verified',
            corresponding: 'redaction@journal-kontekst.ru'
          },
          {
            idx: 2,
            name: 'Vladimir V. Shtol',
            degree: 'Doctor of Political Sciences, Professor',
            affiliation: 'RANEPA; Obozrevatel-Observer Journal (Moscow, Russia)',
            ids: 'ORCID / SPIN RSCI: to be verified'
          }
        ],
        funding: 'This research received no external funding.',
        conflict: 'The authors declare no conflict of interest.',
        contribution: 'V. G. Egorov — conceptualization, methodology, writing; V. V. Shtol — comparative analysis, supervision.',
        references: [
          'Egorov, V. G., & Shtol, V. V. (2015). Globalization: An experience of conceptualization. Obozrevatel-Observer, (9), 5–18. (In Russ.)',
          'Lavrenov, S. Ya. (2026). Moldova under Western governance. Obozrevatel-Observer, (2), 93–103. https://doi.org/10.48137/2074-2975_2026_2_93 (In Russ.)',
          'Egorov, V. G. (Ed.). (2017). Current issues of patriotic education through school history teaching. Moscow: CSPF. (In Russ.)'
        ],
        citationGost: 'Егоров, В. Г. Методологические основания социально-политологического прогнозирования в условиях институциональной трансформации / В. Г. Егоров, В. В. Штоль // Контекст : электронный научный журнал. – 2026. – Т. 1, № 1. – С. 6–22. – DOI 10.xxxxx/kontekst.2026.1.01. – URL: https://journal-kontekst.ru/issues/2026-1/egorov-shtol/ (дата обращения: 02.12.2026). – Текст : электронный.',
        citationForEn: 'Egorov V. G., Shtol V. V. Methodological Foundations of Socio-Political Forecasting amid Institutional Transformation. Kontekst. 2026;1(1):6–22. (In Russ.) DOI: 10.xxxxx/kontekst.2026.1.01',
        citationApa: 'Egorov, V. G., & Shtol, V. V. (2026). Methodological foundations of socio-political forecasting amid institutional transformation. Kontekst, 1(1), 6–22. https://doi.org/10.xxxxx/kontekst.2026.1.01 (In Russ.)',
        citationBibtex: `@article{egorov2026kontekst,\n  author   = {Egorov, V. G. and Shtol, V. V.},\n  title    = {Methodological Foundations of Socio-Political Forecasting amid Institutional Transformation},\n  journal  = {Kontekst},\n  year     = {2026},\n  volume   = {1},\n  number   = {1},\n  pages    = {6--22},\n  language = {russian},\n  doi      = {10.xxxxx/kontekst.2026.1.01}\n}`
      }
    },
    'art-2': {
      views: 241,
      ru: {
        section: '5.5.4 · МЕЖДУНАРОДНЫЕ ОТНОШЕНИЯ, ГЛОБАЛЬНЫЕ И РЕГИОНАЛЬНЫЕ ИССЛЕДОВАНИЯ',
        specialty: '5.5.4',
        articleType: 'Научная статья (образец макета)',
        issue: 'Том 1, № 1 (2026)',
        pages: 'С. 23–39',
        udc: '327.7',
        doi: '10.xxxxx/kontekst.2026.1.02',
        edn: 'уточняется (РИНЦ)',
        received: '19.10.2026',
        accepted: '21.11.2026',
        published: '02.12.2026',
        authorsShort: 'Лавренов С. Я.',
        title: 'Региональная интеграция на постсоветском пространстве: институциональные вызовы и сценарии развития',
        abstract: 'Проводится комплексный анализ эволюции интеграционных объединений на постсоветском пространстве, оценивается влияние внешнеэкономических и геополитических факторов и предлагается сценарная матрица развития межгосударственного взаимодействия на среднесрочную перспективу.',
        keywords: ['постсоветское пространство', 'региональная интеграция', 'международная безопасность', 'сценарный анализ'],
        authors: [
          {
            idx: 1,
            name: 'Лавренов Сергей Яковлевич',
            degree: 'доктор политических наук, профессор',
            affiliation: 'Институт стран СНГ; факультет мировой политики МГУ им. М. В. Ломоносова (Москва, Россия)',
            ids: 'ORCID / SPIN РИНЦ: уточняется',
            corresponding: 'redaction@journal-kontekst.ru'
          }
        ],
        funding: 'Исследование выполнено без привлечения внешнего финансирования.',
        conflict: 'Автор заявляет об отсутствии конфликта интересов.',
        contribution: 'Статья подготовлена автором единолично.',
        references: [
          'Лавренов, С. Я. Молдавия под управлением Запада / С. Я. Лавренов // Обозреватель-Observer. – 2026. – № 2. – С. 93–103. – DOI 10.48137/2074-2975_2026_2_93.',
          'Лавренов, С. Я. Советский Союз в локальных войнах и конфликтах / С. Я. Лавренов, И. М. Попов. – Москва : АСТ, 2003. – 778 с.'
        ],
        citationGost: 'Лавренов, С. Я. Региональная интеграция на постсоветском пространстве: институциональные вызовы и сценарии развития / С. Я. Лавренов // Контекст : электронный научный журнал. – 2026. – Т. 1, № 1. – С. 23–39. – DOI 10.xxxxx/kontekst.2026.1.02. – URL: https://journal-kontekst.ru/issues/2026-1/lavrenov/ (дата обращения: 02.12.2026). – Текст : электронный.',
        citationForEn: 'Lavrenov S. Ya. Regional Integration in the Post-Soviet Space: Institutional Challenges and Development Scenarios. Kontekst. 2026;1(1):23–39. (In Russ.) DOI: 10.xxxxx/kontekst.2026.1.02',
        citationApa: 'Lavrenov, S. Ya. (2026). Regional integration in the post-Soviet space: Institutional challenges and development scenarios. Kontekst, 1(1), 23–39. https://doi.org/10.xxxxx/kontekst.2026.1.02 (In Russ.)',
        citationBibtex: `@article{lavrenov2026kontekst,\n  author   = {Lavrenov, S. Ya.},\n  title    = {Regional Integration in the Post-Soviet Space: Institutional Challenges and Development Scenarios},\n  journal  = {Kontekst},\n  year     = {2026},\n  volume   = {1},\n  number   = {1},\n  pages    = {23--39},\n  language = {russian},\n  doi      = {10.xxxxx/kontekst.2026.1.02}\n}`
      },
      en: {
        section: '5.5.4 · INTERNATIONAL RELATIONS, GLOBAL AND REGIONAL STUDIES',
        specialty: '5.5.4',
        articleType: 'Original Paper (Layout Sample)',
        issue: 'Vol. 1, No. 1 (2026)',
        pages: 'pp. 23–39',
        udc: '327.7',
        doi: '10.xxxxx/kontekst.2026.1.02',
        edn: 'pending (RSCI)',
        received: '2026-10-19',
        accepted: '2026-11-21',
        published: '2026-12-02',
        authorsShort: 'S. Ya. Lavrenov',
        title: 'Regional Integration in the Post-Soviet Space: Institutional Challenges and Development Scenarios',
        abstract: 'A comprehensive review of integration frameworks across the post-Soviet space, evaluating external economic and geopolitical pressures and proposing a mid-term scenario matrix for interstate cooperation.',
        keywords: ['post-Soviet space', 'regional integration', 'international security', 'scenario analysis'],
        authors: [
          {
            idx: 1,
            name: 'Sergey Ya. Lavrenov',
            degree: 'Doctor of Political Sciences, Professor',
            affiliation: 'Institute of CIS Countries; Faculty of World Politics, Lomonosov Moscow State University (Moscow, Russia)',
            ids: 'ORCID / SPIN RSCI: to be verified',
            corresponding: 'redaction@journal-kontekst.ru'
          }
        ],
        funding: 'This research received no external funding.',
        conflict: 'The author declares no conflict of interest.',
        contribution: 'Sole-authored manuscript.',
        references: [
          'Lavrenov, S. Ya. (2026). Moldova under Western governance. Obozrevatel-Observer, (2), 93–103. https://doi.org/10.48137/2074-2975_2026_2_93 (In Russ.)'
        ],
        citationGost: 'Лавренов, С. Я. Региональная интеграция на постсоветском пространстве: институциональные вызовы и сценарии развития / С. Я. Лавренов // Контекст : электронный научный журнал. – 2026. – Т. 1, № 1. – С. 23–39. – DOI 10.xxxxx/kontekst.2026.1.02. – URL: https://journal-kontekst.ru/issues/2026-1/lavrenov/ (дата обращения: 02.12.2026). – Текст : электронный.',
        citationForEn: 'Lavrenov S. Ya. Regional Integration in the Post-Soviet Space: Institutional Challenges and Development Scenarios. Kontekst. 2026;1(1):23–39. (In Russ.) DOI: 10.xxxxx/kontekst.2026.1.02',
        citationApa: 'Lavrenov, S. Ya. (2026). Regional integration in the post-Soviet space: Institutional challenges and development scenarios. Kontekst, 1(1), 23–39. https://doi.org/10.xxxxx/kontekst.2026.1.02 (In Russ.)',
        citationBibtex: `@article{lavrenov2026kontekst,\n  author   = {Lavrenov, S. Ya.},\n  title    = {Regional Integration in the Post-Soviet Space: Institutional Challenges and Development Scenarios},\n  journal  = {Kontekst},\n  year     = {2026},\n  volume   = {1},\n  number   = {1},\n  pages    = {23--39},\n  language = {russian},\n  doi      = {10.xxxxx/kontekst.2026.1.02}\n}`
      }
    },
    'art-3': {
      views: 196,
      ru: {
        section: '5.6.1 · ОТЕЧЕСТВЕННАЯ ИСТОРИЯ И ОБРАЗОВАТЕЛЬНАЯ ПОЛИТИКА',
        specialty: '5.6.1',
        articleType: 'Научная статья (образец макета)',
        issue: 'Том 1, № 1 (2026)',
        pages: 'С. 40–55',
        udc: '930.1:37',
        doi: '10.xxxxx/kontekst.2026.1.03',
        edn: 'уточняется (РИНЦ)',
        received: '25.10.2026',
        accepted: '24.11.2026',
        published: '02.12.2026',
        authorsShort: 'Егоров В. Г.',
        title: 'Историческое образование и формирование гражданской идентичности молодёжи: современные методики преподавания',
        abstract: 'Обобщён многолетний опыт научно-образовательных и грантовых проектов Центра по совершенствованию преподавания отечественной истории, разработке методических рекомендаций и профессиональной переподготовке педагогических кадров.',
        keywords: ['отечественная история', 'историческое образование', 'гражданская идентичность', 'профессиональная переподготовка'],
        authors: [
          {
            idx: 1,
            name: 'Егоров Владимир Георгиевич',
            degree: 'доктор исторических наук, доктор экономических наук, профессор',
            affiliation: 'Центр социально-политологического прогнозирования (Москва, Россия)',
            ids: 'ORCID / SPIN РИНЦ: уточняется',
            corresponding: 'redaction@journal-kontekst.ru'
          }
        ],
        funding: 'Материал обобщает результаты научно-образовательных проектов ЦСПП.',
        conflict: 'Автор заявляет об отсутствии конфликта интересов.',
        contribution: 'Статья подготовлена автором единолично.',
        references: [
          'Актуальные проблемы патриотического воспитания молодёжи средствами преподавания истории в школе : сборник материалов / под ред. В. Г. Егорова. – Москва : ЦСПП, 2017. – 248 с.'
        ],
        citationGost: 'Егоров, В. Г. Историческое образование и формирование гражданской идентичности молодёжи: современные методики преподавания / В. Г. Егоров // Контекст : электронный научный журнал. – 2026. – Т. 1, № 1. – С. 40–55. – DOI 10.xxxxx/kontekst.2026.1.03. – URL: https://journal-kontekst.ru/issues/2026-1/egorov-history/ (дата обращения: 02.12.2026). – Текст : электронный.',
        citationForEn: 'Egorov V. G. Historical Education and Youth Civic Identity Formation: Contemporary Teaching Methodologies. Kontekst. 2026;1(1):40–55. (In Russ.) DOI: 10.xxxxx/kontekst.2026.1.03',
        citationApa: 'Egorov, V. G. (2026). Historical education and youth civic identity formation: Contemporary teaching methodologies. Kontekst, 1(1), 40–55. https://doi.org/10.xxxxx/kontekst.2026.1.03 (In Russ.)',
        citationBibtex: `@article{egorov2026history,\n  author   = {Egorov, V. G.},\n  title    = {Historical Education and Youth Civic Identity Formation: Contemporary Teaching Methodologies},\n  journal  = {Kontekst},\n  year     = {2026},\n  volume   = {1},\n  number   = {1},\n  pages    = {40--55},\n  language = {russian},\n  doi      = {10.xxxxx/kontekst.2026.1.03}\n}`
      },
      en: {
        section: '5.6.1 · RUSSIAN HISTORY & EDUCATIONAL POLICY',
        specialty: '5.6.1',
        articleType: 'Original Paper (Layout Sample)',
        issue: 'Vol. 1, No. 1 (2026)',
        pages: 'pp. 40–55',
        udc: '930.1:37',
        doi: '10.xxxxx/kontekst.2026.1.03',
        edn: 'pending (RSCI)',
        received: '2026-10-25',
        accepted: '2026-11-24',
        published: '2026-12-02',
        authorsShort: 'V. G. Egorov',
        title: 'Historical Education and Youth Civic Identity Formation: Contemporary Teaching Methodologies',
        abstract: 'Synthesizes longitudinal research and educational retraining outcomes of the Center in Russian history teaching, methodological guidelines, and teacher professional development.',
        keywords: ['Russian history', 'historical education', 'civic identity', 'professional retraining'],
        authors: [
          {
            idx: 1,
            name: 'Vladimir G. Egorov',
            degree: 'Doctor of Historical Sciences, Doctor of Economic Sciences, Professor',
            affiliation: 'Center for Socio-Political Forecasting (Moscow, Russia)',
            ids: 'ORCID / SPIN RSCI: to be verified',
            corresponding: 'redaction@journal-kontekst.ru'
          }
        ],
        funding: 'Synthesizes educational research projects of CSPF.',
        conflict: 'The author declares no conflict of interest.',
        contribution: 'Sole-authored manuscript.',
        references: [
          'Egorov, V. G. (Ed.). (2017). Current issues of patriotic education through school history teaching. Moscow: CSPF. (In Russ.)'
        ],
        citationGost: 'Егоров, В. Г. Историческое образование и формирование гражданской идентичности молодёжи: современные методики преподавания / В. Г. Егоров // Контекст : электронный научный журнал. – 2026. – Т. 1, № 1. – С. 40–55. – DOI 10.xxxxx/kontekst.2026.1.03. – URL: https://journal-kontekst.ru/issues/2026-1/egorov-history/ (дата обращения: 02.12.2026). – Текст : электронный.',
        citationForEn: 'Egorov V. G. Historical Education and Youth Civic Identity Formation: Contemporary Teaching Methodologies. Kontekst. 2026;1(1):40–55. (In Russ.) DOI: 10.xxxxx/kontekst.2026.1.03',
        citationApa: 'Egorov, V. G. (2026). Historical education and youth civic identity formation: Contemporary teaching methodologies. Kontekst, 1(1), 40–55. https://doi.org/10.xxxxx/kontekst.2026.1.03 (In Russ.)',
        citationBibtex: `@article{egorov2026history,\n  author   = {Egorov, V. G.},\n  title    = {Historical Education and Youth Civic Identity Formation: Contemporary Teaching Methodologies},\n  journal  = {Kontekst},\n  year     = {2026},\n  volume   = {1},\n  number   = {1},\n  pages    = {40--55},\n  language = {russian},\n  doi      = {10.xxxxx/kontekst.2026.1.03}\n}`
      }
    }
  }
};

export const INFO_MODALS = {
  'j-about': {
    eyebrow: 'О ЖУРНАЛЕ И ВЫХОДНЫЕ СВЕДЕНИЯ',
    title: 'Электронный научный журнал «Контекст»',
    body: `
      <p><strong>Учредитель и издатель:</strong> Центр социально-политологического прогнозирования (center-spp.ru).</p>
      <p><strong>Главный редактор:</strong> Егоров Владимир Георгиевич, д.и.н., д.э.н., профессор.</p>
      <p><strong>Периодичность:</strong> 4 выпуска в год (электронное сетевое издание, открытый доступ Open Access по лицензии CC BY 4.0).</p>
      <p><strong>Выходные сведения (ст. 27 Закона РФ «О СМИ»):</strong> домен <code>journal-kontekst.ru</code>, свидетельство о регистрации сетевого СМИ и ISSN (Online) — данные добавляются редакцией сразу после получения документов. Возрастная маркировка: <strong>16+</strong>.</p>
      <p><strong>Научные специальности:</strong> 5.5.2. Политические институты, процессы, технологии; 5.5.4. Международные отношения, глобальные и региональные исследования; 5.6.1. Отечественная история.</p>
    `
  },
  'j-board': {
    eyebrow: 'РЕДАКЦИОННАЯ КОЛЛЕГИЯ И СОВЕТ',
    title: 'Состав редакционной коллегии (макет)',
    body: `
      <p>В разделе указываются учёные степени, звания, аффилиации, город/страна, научная специальность и ссылки на ORCID / SPIN РИНЦ:</p>
      <ul>
        <li><strong>Егоров Владимир Георгиевич</strong> — главный редактор, д.и.н., д.э.н., профессор (Москва, Россия; специальности 5.6.1, 5.5.2).</li>
        <li><strong>Штоль Владимир Владимирович</strong> — член редакционного совета, д.п.н., профессор, ИГСУ РАНХиГС (Москва, Россия; специальность 5.5.4).</li>
        <li><strong>Лавренов Сергей Яковлевич</strong> — член редакционной коллегии, д.п.н., профессор, Институт стран СНГ / МГУ им. М. В. Ломоносова (Москва, Россия; специальность 5.5.4).</li>
      </ul>
      <p style="color:#59616E; font-size:13px;">Полный состав российских и зарубежных докторов наук дополняется редакцией перед публикацией.</p>
    `
  },
  'j-review': {
    eyebrow: 'СТАНДАРТЫ ВАК И РИНЦ',
    title: 'Порядок рецензирования рукописей',
    body: `
      <ul>
        <li><strong>Двойное слепое рецензирование (double-blind peer review):</strong> все поступающие рукописи проверяются на оригинальность (не ниже 75–80%) и направляются двум профильным рецензентам — докторам/кандидатам наук.</li>
        <li><strong>Срок рецензирования:</strong> от 14 до 30 календарных дней с момента поступления.</li>
        <li><strong>Хранение рецензий:</strong> в соответствии с требованиями ВАК оригиналы рецензий хранятся в редакции не менее <strong>5 лет</strong> и предоставляются по запросу в Минобрнауки РФ и экспертные советы ВАК.</li>
      </ul>
    `
  },
  'j-ethics': {
    eyebrow: 'СТАНДАРТЫ COPE И АНРИ',
    title: 'Этика научных публикаций',
    body: `
      <p>Редакция журнала «Контекст» придерживается принципов Комитета по этике научных публикаций (<strong>COPE</strong>) и Декларации Ассоциации научных редакторов и издателей (<strong>АНРИ / АСЭП</strong>).</p>
      <ul>
        <li>Недопустимость плагиата, фабрикации данных и дублирующих публикаций.</li>
        <li>Раскрытие конфликта интересов и источников финансирования в каждой статье.</li>
        <li>Прозрачная процедура исправления ошибок и отзыва (ретракции) публикаций.</li>
      </ul>
    `
  },
  'j-authors': {
    eyebrow: 'ТРЕБОВАНИЯ К РУКОПИСЯМ',
    title: 'Правила оформления для авторов',
    body: `
      <ul>
        <li><strong>Структура статьи (IMRAD):</strong> УДК, заголовок (RU/EN), сведения об авторах с аффилиациями и ORCID/SPIN (RU/EN), аннотация 150–250 слов (RU/EN), ключевые слова 5–10 терминов (RU/EN), основной текст, список литературы по ГОСТ и References на латинице.</li>
        <li><strong>Объём:</strong> от 15 000 до 30 000 знаков с пробелами (формат DOCX, шрифт Times New Roman 14 pt, интервал 1,5).</li>
        <li><strong>Плата за публикацию:</strong> рецензирование и публикация статей в журнале осуществляются на некоммерческой основе (или по регламенту редакции).</li>
      </ul>
    `
  },
  'j-submit': {
    eyebrow: 'ПОДАЧА РУКОПИСИ',
    title: 'Отправить статью в редакцию «Контекста»',
    body: `
      <p>Рукопись в формате <code>.docx</code> вместе с анкетой автора и сопроводительными документами направляется на электронную почту редакции:</p>
      <p style="padding:12px 14px; background:#F6F4F0; border-left:3px solid #7A1826;"><strong>redaction@journal-kontekst.ru</strong></p>
      <p style="font-size:13px; color:#59616E;">При необходимости на этом же месте может работать защищённая форма отправки файла <code>DOCX / PDF</code> (до 20 МБ) с согласием на обработку персональных данных — без сложной регистрации и личных кабинетов.</p>
    `
  },
  'j-archives': {
    eyebrow: 'АРХИВ ВЫПУСКОВ',
    title: 'Все выпуски журнала «Контекст»',
    body: `
      <p><strong>2026 год · Том 1</strong></p>
      <ul>
        <li><strong>Том 1, № 1 (2026)</strong> — «Политические институты, международные отношения и историческая память в XXI веке» (3 образца статей · PDF выпуска).</li>
      </ul>
      <p style="font-size:13px; color:#59616E;">Все последующие тома и выпуски автоматически группируются по годам с постатейным доступом и стабильными URL для Google Scholar и DOI.</p>
    `
  },
  'c-sveden': {
    eyebrow: 'ПРИКАЗ РОСОБРНАДЗОРА № 1493',
    title: 'Сведения об образовательной организации (/sveden/)',
    body: `
      <p>Готовый структурированный раздел сайта Центра (подключается при наличии образовательной лицензии ДПО). Содержит обязательные подразделы:</p>
      <ul style="columns:2; gap:24px;">
        <li>Основные сведения</li>
        <li>Структура и органы управления</li>
        <li>Документы и лицензия</li>
        <li>Образование и программы ДПО</li>
        <li>Руководство</li>
        <li>Педагогический состав</li>
        <li>Материально-техническое обеспечение</li>
        <li>Платные образовательные услуги</li>
        <li>Финансово-хозяйственная деятельность</li>
        <li>Вакантные места</li>
        <li>Доступная среда</li>
        <li>Международное сотрудничество</li>
      </ul>
    `
  },
  'legal-privacy': {
    eyebrow: 'КОМПЛАЕНС РФ · 152-ФЗ',
    title: 'Политика обработки персональных данных и Согласие',
    body: `
      <p>Первичный сбор и хранение персональных данных пользователей осуществляются исключительно на серверах, расположенных на территории Российской Федерации (ч. 5 ст. 18 Федерального закона № 152-ФЗ).</p>
      <p><strong>Отдельное согласие (ст. 9 № 152-ФЗ):</strong> в каждой форме (регистрация на конференцию, обратная связь) согласие оформляется отдельным документом с пустым чекбоксом и фиксацией даты и версии документа в журнале согласий.</p>
      <p>На сайте не используются зарубежные трекеры (Google Analytics, reCAPTCHA, внешние шрифты CDN), отсутствуют читательские аккаунты и рекомендательные алгоритмы.</p>
    `
  },
  'cookie-settings': {
    eyebrow: 'УПРАВЛЕНИЕ COOKIE · 152-ФЗ',
    title: 'Настройки файлов cookie',
    body: `
      <p><strong>Технические cookie (всегда активны):</strong> необходимы для корректной работы форм и выбора языка RU/EN.</p>
      <p><strong>Аналитика (Яндекс.Метрика — по согласию):</strong> загружается только после нажатия «Принять все» или явного включения в этом окне.</p>
    `
  }
};

export const INFO_MODALS_EN = {
  'j-about': {
    eyebrow: 'ABOUT & IMPRINT',
    title: 'Kontekst Electronic Academic Journal',
    body: `
      <p><strong>Founder & Publisher:</strong> Center for Socio-Political Forecasting (center-spp.ru).</p>
      <p><strong>Editor-in-Chief:</strong> Vladimir G. Egorov, Dr. Sci. (Hist.), Dr. Sci. (Econ.), Professor.</p>
      <p><strong>Frequency:</strong> Quarterly (4 issues per year), online Open Access under Creative Commons Attribution 4.0 (CC BY 4.0).</p>
      <p><strong>Imprint & Registration:</strong> domain <code>journal-kontekst.ru</code>; Mass Media registration certificate (Roskomnadzor) and ISSN (Online) will be published upon issuance.</p>
      <p><strong>Research Fields:</strong> 5.5.2. Political Institutions, Processes, Technologies; 5.5.4. International Relations, Global and Regional Studies; 5.6.1. Russian History.</p>
    `
  },
  'j-board': {
    eyebrow: 'EDITORIAL BOARD & ADVISORY COUNCIL',
    title: 'Editorial Board (Layout Sample)',
    body: `
      <p>Each member entry displays academic degrees, institutional affiliations, city/country, specialty codes, and ORCID / RSCI SPIN links:</p>
      <ul>
        <li><strong>Vladimir G. Egorov</strong> — Editor-in-Chief, Dr. Sci. (Hist.), Dr. Sci. (Econ.), Professor (Moscow, Russia; fields 5.6.1, 5.5.2).</li>
        <li><strong>Vladimir V. Shtol</strong> — Advisory Council Member, Dr. Sci. (Polit.), Professor, RANEPA (Moscow, Russia; field 5.5.4).</li>
        <li><strong>Sergey Ya. Lavrenov</strong> — Editorial Board Member, Dr. Sci. (Polit.), Professor, Institute of CIS Countries / Lomonosov MSU (Moscow, Russia; field 5.5.4).</li>
      </ul>
      <p style="color:#59616E; font-size:13px;">The complete roster of Russian and international Doctors of Science will be populated prior to launch.</p>
    `
  },
  'j-review': {
    eyebrow: 'PEER REVIEW STANDARDS',
    title: 'Peer Review Policy',
    body: `
      <ul>
        <li><strong>Double-blind peer review:</strong> all submitted manuscripts undergo similarity screening (at least 75–80% originality) and are evaluated by two domain reviewers holding Doctoral or PhD degrees.</li>
        <li><strong>Review timeline:</strong> 14 to 30 calendar days from submission receipt.</li>
        <li><strong>Archive retention:</strong> original peer reviews are archived by the editorial office for at least <strong>5 years</strong> and provided upon official request to the Ministry of Science and Higher Education / VAK expert councils.</li>
      </ul>
    `
  },
  'j-ethics': {
    eyebrow: 'COPE & ASEP STANDARDS',
    title: 'Publication Ethics & Malpractice Statement',
    body: `
      <p>The Editorial Board of <em>Kontekst</em> follows the guidelines of the Committee on Publication Ethics (<strong>COPE</strong>) and the Association of Science Editors and Publishers (<strong>ASEP</strong>).</p>
      <ul>
        <li>Zero tolerance for plagiarism, data fabrication, and duplicate submission.</li>
        <li>Mandatory disclosure of funding sources, author contributions, and conflicts of interest in every article.</li>
        <li>Transparent procedures for corrections, errata, and retractions.</li>
      </ul>
    `
  },
  'j-authors': {
    eyebrow: 'SUBMISSION GUIDELINES',
    title: 'Information for Authors',
    body: `
      <ul>
        <li><strong>Manuscript structure (IMRAD):</strong> UDC code, bilingual title (RU/EN), full author details with affiliations and ORCID/SPIN (RU/EN), abstract of 150–250 words (RU/EN), 5–10 keywords (RU/EN), main text, GOST bibliography, and Romanized References.</li>
        <li><strong>Length:</strong> 15,000–30,000 characters including spaces (DOCX, Times New Roman 14 pt, 1.5 line spacing).</li>
        <li><strong>Publication fee:</strong> peer review and Open Access publication are conducted on a non-commercial basis (or per editorial regulations).</li>
      </ul>
    `
  },
  'j-submit': {
    eyebrow: 'MANUSCRIPT SUBMISSION',
    title: 'Submit a Manuscript to Kontekst',
    body: `
      <p>Please send your manuscript in <code>.docx</code> format along with the author information sheet to the Editorial Office:</p>
      <p style="padding:12px 14px; background:#F6F4F0; border-left:3px solid #7A1826;"><strong>redaction@journal-kontekst.ru</strong></p>
      <p style="font-size:13px; color:#59616E;">Optionally, a direct secure file-upload form (<code>DOCX / PDF</code> up to 20 MB) can be enabled here without requiring reader/author account registration.</p>
    `
  },
  'j-archives': {
    eyebrow: 'ISSUE ARCHIVES',
    title: 'All Issues of Kontekst',
    body: `
      <p><strong>2026 · Volume 1</strong></p>
      <ul>
        <li><strong>Vol. 1, No. 1 (2026)</strong> — "Political Institutions, International Relations, and Historical Memory in the 21st Century" (3 sample papers · full-issue PDF).</li>
      </ul>
      <p style="font-size:13px; color:#59616E;">All future volumes and issues are grouped chronologically by year with stable article URLs for Google Scholar and CrossRef DOI indexing.</p>
    `
  },
  'legal-privacy': {
    eyebrow: 'PRIVACY & DATA COMPLIANCE',
    title: 'Privacy Policy & Personal Data Consent',
    body: `
      <p>Collection and storage of personal data are performed exclusively on servers located in the Russian Federation in compliance with Federal Law No. 152-FZ.</p>
      <p><strong>Explicit consent:</strong> every web form records a separate, opt-in user consent with timestamp and policy version.</p>
      <p>No third-party foreign trackers, external font CDNs, or algorithmic recommendation profiles are used on this website.</p>
    `
  },
  'cookie-settings': {
    eyebrow: 'COOKIE PREFERENCES',
    title: 'Cookie Settings',
    body: `
      <p><strong>Essential cookies (always active):</strong> required for form operation and RU/EN language selection.</p>
      <p><strong>Analytics (Yandex.Metrika — opt-in only):</strong> loaded only after clicking "Accept all" or enabling analytics here.</p>
    `
  }
};
