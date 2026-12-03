import { CONCEPTS, CENTER_DATA, JOURNAL_DATA, UI_TEXT, INFO_MODALS, INFO_MODALS_EN } from './data.js';

const params = new URLSearchParams(window.location.search);
const initialClientMode = params.get('mode') === 'client';
const validConceptIds = CONCEPTS.map(c => c.id);
const finalistIds = CONCEPTS.filter(c => c.isFinalist).map(c => c.id);

const state = {
  clientMode: initialClientMode,
  concept: validConceptIds.includes(params.get('c')) ? params.get('c') : 'c1',
  screen: ['center', 'journal', 'article'].includes(params.get('s')) ? params.get('s') : 'center',
  viewport: 'desktop',
  lang: params.get('lang') === 'en' ? 'en' : 'ru',
  activeArticleId: JOURNAL_DATA.articlesById[params.get('art')] ? params.get('art') : 'art-1',
  activeCenterNav: 'scroll:sec-0',
  articleTab: 'abstract',
  citeFmt: 'gost',
  openAbstracts: new Set(['art-1']),
  cookieHandled: Boolean(window.sessionStorage?.getItem('spf_cookie_choice')),
  lastFocusedEl: null
};

if (state.clientMode && !finalistIds.includes(state.concept)) {
  state.concept = finalistIds[0];
}

const appEl = document.getElementById('app');
const stageEl = document.getElementById('stage');
const studioBar = document.getElementById('studio-bar');
const studioTitle = document.getElementById('studio-title');
const studioSub = document.getElementById('studio-sub');
const conceptSwitcher = document.getElementById('concept-switcher');
const conceptMeta = document.getElementById('concept-meta');
const screenSwitcher = document.getElementById('screen-switcher');
const viewportSwitcher = document.getElementById('viewport-switcher');
const clientModeBtn = document.getElementById('toggle-client-mode');
const restoreBtn = document.getElementById('studio-restore-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const modalRoot = document.getElementById('modal-root');
const secondaryModalRoot = document.getElementById('secondary-modal-root');
const cookieBanner = document.getElementById('cookie-banner');
const toastEl = document.getElementById('toast');

function syncUrl() {
  try {
    const p = new URLSearchParams();
    if (state.clientMode) p.set('mode', 'client');
    p.set('c', state.concept);
    p.set('s', state.screen);
    if (state.screen !== 'center' && state.lang !== 'ru') p.set('lang', state.lang);
    if (state.screen === 'article' && state.activeArticleId !== 'art-1') p.set('art', state.activeArticleId);
    window.history.replaceState(null, '', '?' + p.toString());
  } catch { /* ignore */ }
}

let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-open'), 2600);
}

async function copyToClipboard(text) {
  const t = UI_TEXT[state.screen === 'center' ? 'ru' : state.lang];
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    }
  } catch { /* fallback below */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(ok ? t.copied : t.copyFallbackFail);
  } catch {
    showToast(t.copyFallbackFail);
  }
}

/* Inline Crisp SVG Icons (zero raw emoji / unicode UI chrome) */
const ICONS = {
  menu: `<svg class="icon-inline" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><line x1="2" y1="4" x2="14" y2="4"/><line x1="2" y1="8" x2="14" y2="8"/><line x1="2" y1="12" x2="14" y2="12"/></svg>`,
  eye: `<svg class="icon-inline" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1.5 8s2.4-4 6.5-4 6.5 4 6.5 4-2.4 4-6.5 4S1.5 8 1.5 8Z"/><circle cx="8" cy="8" r="1.8"/></svg>`
};

/* ==========================================================================
   BESPOKE PAIRED SVG LOGOS (DISTINCT CENTER + KONTEKST PER CONCEPT)
   ========================================================================== */
function renderLogoMark(concept, site) {
  const accent = 'var(--accent)';
  const ink = 'var(--ink)';
  if (concept === 'c1') {
    // Architectural monolith sliced by upward forecasting vector (Center) / framed K-wedge (Journal)
    return site === 'center'
      ? `<svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <rect x="3" y="4" width="13" height="30" fill="${ink}"/>
          <polygon points="10,34 35,4 35,16 20,34" fill="${accent}"/>
          <rect x="26" y="23" width="9" height="11" fill="${ink}"/>
        </svg>`
      : `<svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <rect x="2" y="2" width="34" height="34" fill="none" stroke="${ink}" stroke-width="2.2"/>
          <rect x="8" y="8" width="5" height="22" fill="${ink}"/>
          <polygon points="13,19 29,8 29,15 18,22" fill="${accent}"/>
          <polygon points="15,19 29,30 22,30 13,22" fill="${accent}"/>
        </svg>`;
  }
  if (concept === 'c2') {
    // Oxford double-rule cartouche (claret Center / ivory framed Journal)
    return site === 'center'
      ? `<svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <rect x="1" y="1" width="36" height="36" fill="${accent}"/>
          <rect x="4.5" y="4.5" width="29" height="29" fill="none" stroke="#FAF6F0" stroke-width="1"/>
          <path d="M11 27 V11 H15 V27 M19 27 A11 11 0 0 1 28 16" fill="none" stroke="#FAF6F0" stroke-width="1.8"/>
          <circle cx="25" cy="13" r="2.2" fill="#FAF6F0"/>
        </svg>`
      : `<svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <rect x="1.5" y="1.5" width="35" height="35" fill="#FAF6F0" stroke="${accent}" stroke-width="1.6"/>
          <rect x="5" y="5" width="28" height="28" fill="none" stroke="${accent}" stroke-width="0.8" opacity="0.6"/>
          <line x1="13" y1="10" x2="13" y2="28" stroke="${ink}" stroke-width="2.2"/>
          <path d="M14 19 L25 10 M14 19 L26 28" stroke="${accent}" stroke-width="2.2"/>
        </svg>`;
  }
  if (concept === 'c6') {
    // Vector path-drawn colophon monograms (no live font baseline drift!)
    return site === 'center'
      ? `<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
          <rect x="0" y="0" width="40" height="40" fill="${ink}"/>
          <rect x="0" y="0" width="8" height="40" fill="${accent}"/>
          <path d="M15 10 H18.5 V26 H27.5 V10 H31 V26 H33.5 V32 H30.5 V29 H15 Z" fill="#FAF9F6"/>
        </svg>`
      : `<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
          <rect x="0" y="0" width="40" height="40" fill="${accent}"/>
          <rect x="0" y="0" width="8" height="40" fill="${ink}"/>
          <path d="M15 10 H18.8 V18.5 L27.5 10 H32.2 L23 19.2 L32.8 30 H27.8 L18.8 20.5 V30 H15 Z" fill="#FAF9F6"/>
        </svg>`;
  }
  if (concept === 'c3') {
    return site === 'center'
      ? `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
          <rect x="2" y="3" width="6" height="30" fill="${accent}"/>
          <rect x="12" y="3" width="20" height="7" fill="${ink}"/>
          <rect x="12" y="14" width="14" height="7" fill="${ink}" opacity="0.78"/>
          <rect x="12" y="25" width="20" height="8" fill="${accent}"/>
        </svg>`
      : `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
          <rect x="2" y="3" width="6" height="30" fill="${ink}"/>
          <polygon points="12,18 30,3 34,3 17,18 34,33 30,33" fill="${accent}"/>
        </svg>`;
  }
  if (concept === 'c4') {
    // Bold faceted hexagon (homage to legacy mark)
    return site === 'center'
      ? `<svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <polygon points="19,2 34,10.5 34,27.5 19,36 4,27.5 4,10.5" fill="${accent}"/>
          <polygon points="19,7 29,12.5 29,25.5 19,31 9,25.5 9,12.5" fill="none" stroke="#fff" stroke-width="1.6"/>
          <line x1="19" y1="7" x2="19" y2="31" stroke="#fff" stroke-width="1.6"/>
        </svg>`
      : `<svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <polygon points="19,2 34,10.5 34,27.5 19,36 4,27.5 4,10.5" fill="none" stroke="${accent}" stroke-width="2.4"/>
          <path d="M14 11 H17 V18 L24 11 H27.5 L20.5 18.5 L28 27 H24.2 L17 19.5 V27 H14 Z" fill="${ink}"/>
        </svg>`;
  }
  // C5 VAK portal crest
  return site === 'center'
    ? `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect x="3" y="3" width="30" height="30" fill="none" stroke="${accent}" stroke-width="2.2"/>
        <line x1="10" y1="11" x2="26" y2="11" stroke="${ink}" stroke-width="2"/>
        <line x1="10" y1="18" x2="22" y2="18" stroke="${accent}" stroke-width="2"/>
        <line x1="10" y1="25" x2="26" y2="25" stroke="${ink}" stroke-width="2"/>
      </svg>`
    : `<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <path d="M4 7h11c2 0 3 1 3 3v19c0-1.5-1.5-2.5-3-2.5H4V7zm28 0H21c-2 0-3 1-3 3v19c0-1.5 1.5-2.5 3-2.5h11V7z" fill="none" stroke="${accent}" stroke-width="2"/>
        <line x1="18" y1="10" x2="18" y2="29" stroke="${ink}" stroke-width="1.8"/>
      </svg>`;
}

/* ==========================================================================
   ECOSYSTEM BAR & HEADER
   ========================================================================== */
function getUiLang() {
  return state.screen === 'center' ? 'ru' : state.lang;
}

function renderEcoBar(site) {
  const isJournal = site !== 'center';
  const ui = UI_TEXT[getUiLang()];
  return `
    <div class="eco-bar">
      <div class="wrap eco-bar-inner">
        <div class="eco-tabs">
          <button type="button" class="eco-tab ${site === 'center' ? 'is-active' : ''}" data-go-screen="center">
            ${ui.ecoCenter}
          </button>
          <button type="button" class="eco-tab ${isJournal ? 'is-active' : ''}" data-go-screen="journal">
            ${ui.ecoJournal}
          </button>
        </div>
        <div class="eco-right">
          <span class="eco-motto">${isJournal ? JOURNAL_DATA[state.lang].issn : ui.foundedShort}</span>
          ${isJournal ? `
            <span class="lang-switch" role="group" aria-label="Language">
              <button type="button" class="lang-btn ${state.lang === 'ru' ? 'is-active' : ''}" aria-pressed="${state.lang === 'ru'}" data-lang="ru">РУС</button>
              <button type="button" class="lang-btn ${state.lang === 'en' ? 'is-active' : ''}" aria-pressed="${state.lang === 'en'}" data-lang="en">ENG</button>
            </span>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

const CENTER_NAV = [
  { label: 'О центре', action: 'scroll:sec-0' },
  { label: 'Структура', action: 'scroll:sec-1' },
  { label: 'Новости', action: 'scroll:sec-2' },
  { label: 'Издания', action: 'scroll:sec-3' },
  { label: 'Исследования и ДПО', action: 'scroll:sec-4' },
  { label: 'Контакты', action: 'scroll:sec-5' }
];

function renderNavLinks(items, site) {
  const activeAction = site === 'center'
    ? state.activeCenterNav
    : state.screen === 'article'
      ? 'scroll:j-toc'
      : 'screen:journal';
  return items.map((item) => `
    <button type="button" class="nav-link-btn ${item.action === activeAction ? 'is-active' : ''}" data-action="${item.action}">
      ${item.label}
    </button>
  `).join('');
}

function renderHeader(site) {
  const isJournal = site !== 'center';
  const lang = getUiLang();
  const ui = UI_TEXT[lang];
  const j = JOURNAL_DATA[state.lang];
  const navItems = isJournal ? j.nav : CENTER_NAV;
  const navLabel = lang === 'en' ? 'Main navigation' : 'Основная навигация';

  if (state.concept === 'c6') {
    return `
      <header class="c6-masthead">
        <div class="wrap">
          <div class="c6-masthead-row">
            <button type="button" class="brand-lockup" data-go-screen="${isJournal ? 'journal' : 'center'}">
              ${renderLogoMark('c6', isJournal ? 'journal' : 'center')}
              <div>
                <div class="c6-masthead-title">${isJournal ? j.name : CENTER_DATA.shortTitle}</div>
                <div class="brand-text-sub mono">${isJournal ? j.subtitle + ' · ' + j.founder : CENTER_DATA.title}</div>
              </div>
            </button>
            <div style="display:flex; gap:10px; align-items:center;">
              ${isJournal
                ? `<button type="button" class="btn btn-primary btn-sm" data-action="modal:j-submit">${ui.submitCta}</button>`
                : `<button type="button" class="btn btn-primary btn-sm" data-open-reg>Конференция 2026</button>`}
              <button type="button" class="mobile-burger" data-open-drawer aria-label="${ui.menu}">${ICONS.menu} ${ui.menu}</button>
            </div>
          </div>
          <nav class="c6-masthead-nav main-nav" aria-label="${navLabel}">
            ${renderNavLinks(navItems, site)}
          </nav>
        </div>
      </header>
    `;
  }

  return `
    <header class="site-header">
      <div class="wrap header-inner">
        <button type="button" class="brand-lockup" data-go-screen="${isJournal ? 'journal' : 'center'}">
          ${renderLogoMark(state.concept, isJournal ? 'journal' : 'center')}
          <div>
            ${isJournal
              ? `<div class="brand-text-serif">${j.name}</div><div class="brand-text-sub">${j.subtitle}</div>`
              : `<div class="brand-text-main">${CENTER_DATA.title}</div>`}
          </div>
        </button>
        <nav class="main-nav" aria-label="${navLabel}">
          ${renderNavLinks(navItems, site)}
          ${isJournal
            ? `<button type="button" class="btn btn-primary btn-sm" data-action="modal:j-submit">${ui.submitCta}</button>`
            : `<button type="button" class="btn btn-primary btn-sm" data-open-reg>Конференция 2026</button>`}
        </nav>
        <button type="button" class="mobile-burger" data-open-drawer aria-label="${ui.menu}">
          ${ICONS.menu} ${ui.menu}
        </button>
      </div>
    </header>
  `;
}

/* ==========================================================================
   SCREEN 1: CENTER HOMEPAGE (ALL 6 SECTIONS PRESENT & LINKED!)
   ========================================================================== */
function renderCenterHero() {
  const c = state.concept;
  if (c === 'c1') {
    return `
      <section class="hero-c1">
        <div class="wrap hero-c1-grid">
          <div class="hero-c1-left">
            <div class="eyebrow">${CENTER_DATA.heroKicker}</div>
            <h1>${CENTER_DATA.heroHeadline}</h1>
            <div class="hero-c1-rule"></div>
            <p>${CENTER_DATA.heroLead}</p>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" data-open-reg>Регистрация на конференцию →</button>
              <button type="button" class="btn btn-outline" data-go-screen="journal">Журнал «Контекст»</button>
            </div>
          </div>
          <div class="hero-c1-right">
            <img src="./assets/img/hero-architecture.jpg" alt="Научный центр в Москве" class="bw-photo" />
            <div class="hero-c1-slash"></div>
            <div class="hero-c1-slash-hairline"></div>
          </div>
        </div>
      </section>
    `;
  }
  if (c === 'c2') {
    return `
      <section class="hero-c2">
        <div class="wrap">
          <div class="hero-c2-outer">
            <div class="hero-c2-box">
              <div class="hero-c2-panel">
                <div>
                  <div class="mono" style="font-size:11px; letter-spacing:0.1em; opacity:0.88;">${CENTER_DATA.heroKicker}</div>
                  <h1>${CENTER_DATA.heroHeadline}</h1>
                  <p>${CENTER_DATA.heroLead}</p>
                  <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-light" data-open-reg>Конференция 2026 →</button>
                    <button type="button" class="btn btn-ghost-white" data-go-screen="journal">Журнал «Контекст»</button>
                  </div>
                </div>
                <div class="hero-c2-panel-foot">
                  <span class="mono" style="font-size:11px; opacity:0.85;">ОСНОВАН В 2008 ГОДУ<br/>МОСКВА · CENTER-SPP.RU</span>
                  <span class="hero-c2-bigyear">2026</span>
                </div>
              </div>
              <div class="hero-c2-media">
                <img src="./assets/img/hero-architecture.jpg" alt="Классическая университетская архитектура" />
                <div class="hero-c2-arc"></div>
                <div class="hero-c2-ring"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
  if (c === 'c3') {
    return `
      <section>
        <div class="hero-c3-banner">
          <img src="./assets/img/hero-architecture.jpg" alt="Центр" class="bw-photo" />
          <div class="hero-c3-overlay">
            <div class="wrap">
              <div class="hero-c3-plaque">
                <div class="mono" style="font-size:11px; opacity:0.88;">ЦЕНТР СОЦИАЛЬНО-ПОЛИТОЛОГИЧЕСКОГО ПРОГНОЗИРОВАНИЯ</div>
                <h1>${CENTER_DATA.heroHeadline}</h1>
                <p>Научные исследования, профессиональная переподготовка и аналитические издания с 2008 года.</p>
                <button type="button" class="btn btn-light btn-sm" data-open-reg>Зарегистрироваться на конференцию →</button>
              </div>
            </div>
          </div>
        </div>
        <div class="wrap c3-digest">
          <div class="c3-digest-col">
            <div class="eyebrow">О ЦЕНТРЕ</div>
            <h3>Миссия и статус</h3>
            <p style="font-size:13.5px; color:var(--ink-2); margin:0;">${CENTER_DATA.heroLead}</p>
          </div>
          <div class="c3-digest-col">
            <div class="eyebrow">НАУЧНЫЕ ИЗДАНИЯ</div>
            <h3>Публикации и сборники</h3>
            <ul class="c3-digest-list">
              ${CENTER_DATA.publications.slice(0, 3).map(p => `<li><span class="c3-digest-title">${p.title}</span><strong class="mono" style="flex-shrink:0;">${p.year}</strong></li>`).join('')}
            </ul>
          </div>
          <div class="c3-digest-col">
            <div class="eyebrow">НОВОСТИ И СОБЫТИЯ</div>
            <h3>Актуальная повестка</h3>
            <ul class="c3-digest-list">
              ${CENTER_DATA.news.slice(0, 3).map(n => `<li><span class="c3-digest-title">${n.title}</span><span class="mono" style="color:var(--accent); flex-shrink:0;">${n.date.slice(0,6)}</span></li>`).join('')}
            </ul>
          </div>
        </div>
        <div class="stats-band">
          <div class="wrap stats-grid">
            ${CENTER_DATA.stats.map(s => `<div class="stat-item"><div class="stat-val">${s.value}</div><div class="stat-lbl">${s.label}</div></div>`).join('')}
          </div>
        </div>
      </section>
    `;
  }
  if (c === 'c4') {
    return `
      <section>
        <div class="hero-c4">
          <img src="./assets/img/hero-architecture.jpg" alt="Центр" class="hero-c4-bg" />
          <div class="hero-c4-scrim"></div>
          <div class="wrap">
            <div class="hero-c4-inner">
              <div class="mono" style="font-size:11px; letter-spacing:0.12em; color:#F5B8C1;">${CENTER_DATA.heroKicker}</div>
              <h1>${CENTER_DATA.heroHeadline}</h1>
              <p>${CENTER_DATA.heroLead}</p>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button type="button" class="btn btn-light" data-open-reg>Регистрация на конференцию</button>
                <button type="button" class="btn btn-ghost-white" data-go-screen="journal">Перейти в журнал «Контекст» →</button>
              </div>
            </div>
          </div>
        </div>
        <div class="stats-band">
          <div class="wrap stats-grid">
            ${CENTER_DATA.stats.map(s => `<div class="stat-item"><div class="stat-val">${s.value}</div><div class="stat-lbl">${s.label}</div></div>`).join('')}
          </div>
        </div>
      </section>
    `;
  }
  if (c === 'c6') {
    return `
      <section class="hero-c6">
        <div class="wrap hero-c6-grid">
          <div class="hero-c6-main">
            <div class="eyebrow">${CENTER_DATA.heroKicker}</div>
            <h1>${CENTER_DATA.heroHeadline}</h1>
            <p style="font-size:16px; color:var(--ink-2); max-width:52ch; margin:0 0 26px;">${CENTER_DATA.heroLead}</p>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" data-open-reg>Регистрация на конференцию →</button>
              <button type="button" class="btn btn-outline" data-go-screen="journal">Журнал «Контекст»</button>
            </div>
          </div>
          <div class="hero-c6-aside">
            <div class="hero-c6-photo-wrap">
              <img src="./assets/img/hero-architecture.jpg" alt="Архитектура" class="bw-photo" />
              <div class="hero-c6-photo-bar"></div>
            </div>
            <div style="border-top:1px solid var(--ink); padding-top:14px; display:grid; grid-template-columns:1fr 1fr; gap:14px;">
              <div><div class="serif" style="font-size:28px; font-weight:700; color:var(--accent);">2008</div><div class="mono" style="font-size:11px;">ГОД ОСНОВАНИЯ</div></div>
              <div><div class="serif" style="font-size:28px; font-weight:700; color:var(--accent);">2026</div><div class="mono" style="font-size:11px;">ЖУРНАЛ «КОНТЕКСТ»</div></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
  return '';
}

function renderExpertsBlock() {
  return `
    <div class="experts-grid">
      ${CENTER_DATA.experts.map(e => `
        <article class="expert-card">
          <div class="expert-head">
            <div class="portrait-frame expert-avatar">
              <img src="${e.img}" alt="${e.name}" class="${e.imgClass}" />
            </div>
            <div class="expert-head-info">
              <div class="expert-group">${e.group}</div>
              <h3>${e.name}</h3>
              <div class="expert-degree">${e.degree}</div>
            </div>
          </div>
          <p class="expert-bio">${e.bio}</p>
          <div class="expert-ids">${e.ids}</div>
        </article>
      `).join('')}
    </div>
  `;
}

function renderContactsSection() {
  return `
    <section class="section" id="sec-5">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow">КОНТАКТЫ И РЕКВИЗИТЫ</div>
            <h2>Связаться с Центром</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-open-reg>Запись на мероприятия</button>
        </div>
        <div class="contacts-grid">
          <div class="contact-card">
            <h3>Адрес и приёмная</h3>
            <p style="margin:0 0 8px; font-size:14px;">${CENTER_DATA.contacts.address}</p>
            <p style="margin:0; font-size:13px; color:var(--ink-3);">${CENTER_DATA.contacts.hours}</p>
          </div>
          <div class="contact-card">
            <h3>Связь для СМИ и партнёров</h3>
            <p style="margin:0 0 6px; font-size:14px;"><a href="mailto:${CENTER_DATA.contacts.email}" style="color:var(--accent); font-weight:600;">${CENTER_DATA.contacts.email}</a></p>
            <p style="margin:0; font-size:13.5px; color:var(--ink-2);">${CENTER_DATA.contacts.phone}</p>
          </div>
          <div class="contact-card">
            <h3>Реквизиты и лицензия</h3>
            <p style="margin:0 0 10px; font-size:13px; color:var(--ink-2);">${CENTER_DATA.contacts.requisites}</p>
            <button type="button" class="section-link" data-action="modal:c-sveden">Сведения об образовательной организации →</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCenterScreen() {
  if (state.concept === 'c5') {
    return `
      ${renderEcoBar('center')}
      ${renderHeader('center')}
      <div class="wrap c5-layout">
        <div>
          <section class="c5-card c5-hero-card" id="sec-0">
            <div>
              <div class="eyebrow">О ЦЕНТРЕ · ОСНОВАН 28 НОЯБРЯ 2008</div>
              <h1>${CENTER_DATA.heroHeadline}</h1>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 18px;">${CENTER_DATA.aboutText}</p>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" data-open-reg>Запись на конференцию</button>
                <button type="button" class="btn btn-outline btn-sm" data-go-screen="journal">Журнал «Контекст» →</button>
              </div>
            </div>
            <img src="./assets/img/hero-architecture.jpg" alt="Центр" class="bw-photo" style="border:1px solid var(--border); aspect-ratio:16/10; max-height:220px; width:100%; object-fit:cover; object-position:75% center;" />
          </section>

          <section class="c5-card" id="sec-4">
            <div class="section-head" style="margin-bottom:18px;">
              <div><div class="eyebrow">НАУЧНО-ИССЛЕДОВАТЕЛЬСКАЯ И ОБРАЗОВАТЕЛЬНАЯ ДЕЯТЕЛЬНОСТЬ</div><h2 style="font-size:24px;">Направления и профпереподготовка</h2></div>
            </div>
            <div class="c5-dir-grid">
              ${CENTER_DATA.directions.map(d => `
                <div class="dir-card"><div class="dir-num">${d.num}</div><h3>${d.title}</h3><p>${d.desc}</p></div>
              `).join('')}
            </div>
            <div class="dpo-strip">
              <div><strong>Образовательная деятельность (ДПО и практика студентов)</strong><div style="font-size:13px; color:var(--ink-2);">Обязательный раздел по Приказу Рособрнадзора № 1493 (при наличии лицензии).</div></div>
              <button type="button" class="btn btn-outline btn-sm" data-action="modal:c-sveden">Сведения об ОО (/sveden/) →</button>
            </div>
          </section>

          <section class="c5-card" id="sec-2">
            <div class="section-head" style="margin-bottom:18px;">
              <div><div class="eyebrow">НОВОСТИ И МЕРОПРИЯТИЯ</div><h2 style="font-size:24px;">Актуальная лента Центра</h2></div>
              <button type="button" class="btn btn-primary btn-sm" data-open-reg>Регистрация на конференцию</button>
            </div>
            <div class="news-list">
              ${CENTER_DATA.news.map(n => `
                <article class="news-row" style="border-left:3px solid ${n.isEvent ? 'var(--accent)' : 'var(--border)'};">
                  <div class="news-row-meta"><span>${n.date}</span><span class="tag">${n.tag}</span></div>
                  <h3>${n.title}</h3>
                  <p>${n.excerpt}</p>
                  ${n.isEvent ? `<div><button type="button" class="btn btn-primary btn-sm" style="margin-top:6px;" data-open-reg>Зарегистрироваться →</button></div>` : ''}
                </article>
              `).join('')}
            </div>
          </section>

          <section class="c5-card" id="sec-1">
            <div class="section-head" style="margin-bottom:18px;">
              <div><div class="eyebrow">СТРУКТУРА ЦЕНТРА</div><h2 style="font-size:24px;">Директор, сотрудники и эксперты</h2></div>
            </div>
            ${renderExpertsBlock()}
          </section>

          <section class="c5-card" id="sec-3">
            <div class="section-head" style="margin-bottom:14px;">
              <div><div class="eyebrow">НАУЧНЫЕ ИЗДАНИЯ И ЛИТЕРАТУРА</div><h2 style="font-size:24px;">Сборники и публикации (PDF)</h2></div>
            </div>
            <div class="pub-list">
              ${CENTER_DATA.publications.map(p => `
                <div class="pub-row">
                  <div class="pub-year">${p.year}</div>
                  <div><div class="mono" style="font-size:11px; color:var(--ink-3);">${p.type}</div><h3>${p.title}</h3><div class="pub-meta">${p.authors} · ${p.meta}</div></div>
                  <button type="button" class="btn btn-outline btn-sm" data-pdf-preview="${escapeAttr(p.title)}|${escapeAttr(p.pdfFile)}">PDF ↓</button>
                </div>
              `).join('')}
            </div>
          </section>
        </div>

        <aside>
          <div class="c5-sidebar-box" style="border-top:3px solid var(--accent);">
            <h3 class="c5-sidebar-title">Навигация Центра</h3>
            <ul class="c5-side-links">
              ${CENTER_NAV.map(i => `<li><button type="button" data-action="${i.action}"><span>${i.label}</span><span>→</span></button></li>`).join('')}
              <li><button type="button" data-action="modal:c-sveden"><span>Сведения об обр. организации</span><span>→</span></button></li>
            </ul>
          </div>
          <div class="c5-sidebar-box" style="background:var(--accent); color:#fff; border-color:var(--accent);">
            <div class="mono" style="font-size:10px; opacity:0.88;">УЧРЕДИТЕЛЬ ИЗДАНИЯ</div>
            <h3 class="serif" style="font-size:24px; margin:6px 0 8px;">Журнал «Контекст»</h3>
            <p style="font-size:13px; color:rgba(255,255,255,0.9); margin:0 0 14px;">Электронный рецензируемый научный журнал (стандарты ВАК и РИНЦ). Вышел Том 1, № 1 (2026).</p>
            <button type="button" class="btn btn-light btn-sm" data-go-screen="journal">Открыть сайт журнала →</button>
          </div>
        </aside>
      </div>
      ${renderContactsSection()}
      ${renderFooter('center')}
    `;
  }

  const showContrastSplit = state.concept === 'c1';

  return `
    ${renderEcoBar('center')}
    ${renderHeader('center')}
    ${renderCenterHero()}

    <section class="section" id="sec-0">
      <div class="wrap about-grid">
        <div>
          <div class="eyebrow">О ЦЕНТРЕ · ОСНОВАН 28 НОЯБРЯ 2008 ГОДА</div>
          <h2 class="serif" style="font-size:clamp(24px,2.7vw,34px); margin:8px 0 14px; line-height:1.15;">Научная экспертиза, проекты и образовательная миссия</h2>
          <p style="font-size:15px; color:var(--ink-2); margin:0 0 18px; line-height:1.65;">${CENTER_DATA.aboutText}</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" data-action="modal:c-sveden">Сведения об образовательной организации →</button>
            <button type="button" class="btn btn-primary btn-sm" data-go-screen="journal">Учреждённый журнал «Контекст»</button>
          </div>
        </div>
        <figure class="about-figure">
          <div class="about-photo">
            <img src="./assets/img/conf-2018-2.jpg" alt="Научная конференция Центра в Дипломатической академии МИД России" class="editorial-photo" />
          </div>
          <figcaption class="about-caption">Международная научно-практическая конференция · Москва</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section-alt" id="sec-4">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow">НАУЧНО-ИССЛЕДОВАТЕЛЬСКАЯ И ОБРАЗОВАТЕЛЬНАЯ ДЕЯТЕЛЬНОСТЬ</div>
            <h2>Основные направления, проекты и переподготовка</h2>
          </div>
          <button type="button" class="section-link" data-action="modal:c-sveden">Сведения об обр. организации (/sveden/) →</button>
        </div>
        <div class="dir-grid">
          ${CENTER_DATA.directions.map(d => `
            <article class="dir-card">
              <div class="dir-num">${d.num}</div>
              <h3>${d.title}</h3>
              <p>${d.desc}</p>
            </article>
          `).join('')}
        </div>
      </div>
    </section>

    ${showContrastSplit ? `
      <section class="section" id="sec-2">
        <div class="wrap">
          <div class="split-contrast">
            <div class="split-burgundy">
              <div class="mono" style="font-size:11px; letter-spacing:0.1em; opacity:0.86;">НОВОСТИ И МЕРОПРИЯТИЯ</div>
              <h3>Конференции, практика и события</h3>
              ${CENTER_DATA.news.map(n => `
                <div style="padding:13px 0; border-top:1px solid rgba(255,255,255,0.22);">
                  <div class="mono" style="font-size:11px; opacity:0.84;">${n.date} · ${n.tag}</div>
                  <div style="font-size:15px; font-weight:600; margin:4px 0 4px;">${n.title}</div>
                  <p style="font-size:13px; color:rgba(255,255,255,0.84); margin:0 0 8px;">${n.excerpt}</p>
                  ${n.isEvent ? `<button type="button" class="btn btn-light btn-sm" data-open-reg>Зарегистрироваться →</button>` : ''}
                </div>
              `).join('')}
            </div>
            <div class="split-light">
              <div>
                <div class="eyebrow">УЧРЕДИТЕЛЬ ЖУРНАЛА · JOURNAL-KONTEKST.RU</div>
                <h3>Электронный научный журнал «Контекст»</h3>
                <p style="font-size:14.5px; color:var(--ink-2); margin:0 0 22px;">
                  Центр социально-политологического прогнозирования выступает учредителем самостоятельного электронного научного журнала «Контекст» (стандарты ВАК и РИНЦ, двуязычные метаданные RU/EN, открытый архив).
                </p>
                <div style="margin:10px 0 24px;">
                  ${renderIssueCover(true)}
                </div>
              </div>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-go-screen="journal">Открыть сайт «Контекста» →</button>
                <button type="button" class="btn btn-outline" data-go-screen="article">Пример статьи</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    ` : `
      <section class="section" id="sec-2">
        <div class="wrap">
          <div class="section-head">
            <div>
              <div class="eyebrow">НОВОСТИ, КОНФЕРЕНЦИИ, ПРАКТИКА СТУДЕНТОВ</div>
              <h2>Актуальные события и анонсы</h2>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-open-reg>Записаться на конференцию</button>
          </div>
          <div class="news-grid">
            <article class="news-featured">
              <div class="news-featured-img">
                <img src="${CENTER_DATA.news[0].img}" alt="Конференция Центра" class="editorial-photo" />
                <span class="news-badge">${CENTER_DATA.news[0].date} · РЕГИСТРАЦИЯ ОТКРЫТА</span>
              </div>
              <div class="news-featured-body">
                <div class="mono" style="font-size:11px; color:var(--accent);">${CENTER_DATA.news[0].location}</div>
                <h3>${CENTER_DATA.news[0].title}</h3>
                <p style="font-size:14px; color:var(--ink-2); margin:0;">${CENTER_DATA.news[0].excerpt}</p>
                <div style="margin-top:auto; padding-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary btn-sm" data-open-reg>Зарегистрироваться →</button>
                  <button type="button" class="btn btn-outline btn-sm" data-toast="Событие подготовлено к экспорту в календарь (.ics)">В календарь (.ics)</button>
                </div>
              </div>
            </article>
            <div class="news-list">
              ${CENTER_DATA.news.slice(1).map(n => `
                <article class="news-row">
                  <div class="news-row-meta"><span>${n.date}</span><span class="tag">${n.tag}</span></div>
                  <h3>${n.title}</h3>
                  <p>${n.excerpt}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `}

    <section class="section section-alt" id="sec-1">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow">СТРУКТУРА ЦЕНТРА</div>
            <h2>Директор, сотрудники и экспертный состав</h2>
          </div>
          <button type="button" class="section-link" data-action="modal:j-board">Редакционный совет «Контекста» →</button>
        </div>
        ${renderExpertsBlock()}
      </div>
    </section>

    <section class="section ${state.concept === 'c4' ? 'section-dark' : ''}" id="sec-3">
      <div class="wrap">
        <div class="section-head">
          <div>
            <div class="eyebrow" style="${state.concept === 'c4' ? 'color:#F5B8C1;' : ''}">НАУЧНЫЕ ИЗДАНИЯ И ЛИТЕРАТУРА</div>
            <h2>Сборники, материалы конференций и публикации 2026 года</h2>
          </div>
        </div>
        <div class="pub-list" style="${state.concept === 'c4' ? 'border-color:rgba(255,255,255,0.18);' : ''}">
          ${CENTER_DATA.publications.map(p => `
            <div class="pub-row" style="${state.concept === 'c4' ? 'border-color:rgba(255,255,255,0.18);' : ''}">
              <div class="pub-year" style="${state.concept === 'c4' ? 'color:#F5B8C1;' : ''}">${p.year}</div>
              <div>
                <div class="mono" style="font-size:11px; color:${state.concept === 'c4' ? 'rgba(255,255,255,0.75)' : 'var(--ink-3)'};">${p.type}</div>
                <h3>${p.title}</h3>
                <div class="pub-meta" style="${state.concept === 'c4' ? 'color:rgba(255,255,255,0.78);' : ''}">${p.authors} · ${p.meta}</div>
              </div>
              <div>
                <button type="button" class="btn ${state.concept === 'c4' ? 'btn-light' : 'btn-outline'} btn-sm" data-pdf-preview="${escapeAttr(p.title)}|${escapeAttr(p.pdfFile)}">PDF ↓</button>
              </div>
            </div>
          `).join('')}
        </div>

        ${!showContrastSplit ? `
          <div class="kontekst-promo">
            <div class="kontekst-promo-accent"></div>
            <div class="kontekst-promo-left">
              <div class="mono" style="font-size:11px; letter-spacing:0.1em; color:${state.concept === 'c6' ? 'var(--accent)' : '#F5B8C1'};">УЧРЕДИТЕЛЬ ИЗДАНИЯ · JOURNAL-KONTEKST.RU</div>
              <h3>Электронный научный журнал «Контекст»</h3>
              <p>Самостоятельное рецензируемое сетевое научное издание, учреждённое Центром. Двуязычные метаданные RU/EN, открытый архив выпусков, цитирование по ГОСТ Р 7.0.100–2018 и подготовка к индексации в РИНЦ и ВАК.</p>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button type="button" class="btn ${state.concept === 'c6' ? 'btn-primary' : 'btn-light'}" data-go-screen="journal">Перейти на сайт «Контекста» →</button>
                <button type="button" class="btn ${state.concept === 'c6' ? 'btn-outline' : 'btn-ghost-white'}" data-go-screen="article">Открыть пример статьи</button>
              </div>
            </div>
            <div class="kontekst-promo-right">
              ${renderIssueCover(true)}
            </div>
          </div>
        ` : ''}
      </div>
    </section>

    ${renderContactsSection()}
    ${renderFooter('center')}
  `;
}

/* ==========================================================================
   SCREEN 2: JOURNAL «KONTEKST» (DISTINCT HERO & COVERS PER FINALIST)
   ========================================================================== */
function renderIssueCover(compact = false) {
  const lang = getUiLang();
  const j = JOURNAL_DATA[lang];
  const c = state.concept;
  const coverMod = c === 'c2' || c === 'c4' ? 'issue-cover-c2' : c === 'c6' ? 'issue-cover-c6' : '';
  return `
    <div class="issue-cover ${coverMod}" style="${compact ? 'width:190px;' : ''}">
      ${c === 'c1' ? `<div class="issue-cover-c1-slice"></div>` : ''}
      <div class="issue-cover-top">
        <div class="issue-cover-name">${j.name}</div>
        <div class="issue-cover-sub">${j.subtitle}</div>
      </div>
      <div class="issue-cover-img">
        <img src="./assets/img/hero-architecture.jpg" alt="${j.name} ${j.currentIssueTitle}" />
      </div>
      <div class="issue-cover-foot">
        <span>${j.currentIssueTitle}</span>
        <span>${lang === 'ru' ? 'ЦСПП · МОСКВА' : 'CSPF · MOSCOW'}</span>
      </div>
    </div>
  `;
}

function renderJournalHero(j, ui) {
  const c = state.concept;
  const issuePdfLabel = state.lang === 'en' ? 'kontekst_2026_1.pdf (4.8 MB)' : 'kontekst_2026_1.pdf (4,8 МБ)';
  if (c === 'c2') {
    return `
      <section class="journal-hero">
        <div class="wrap">
          <div class="hero-c2-outer">
            <div class="journal-hero-c2">
              <div class="journal-hero-c2-left">
                <div>
                  <div class="mono" style="font-size:11px; letter-spacing:0.1em; opacity:0.86;">${j.subtitle} · ${j.issn}</div>
                  <h1 class="journal-hero-title" style="color:#FAF6F0;">${j.name}</h1>
                  <p style="font-family:var(--font-serif); font-style:italic; font-size:16px; color:rgba(250,246,240,0.92); margin:0 0 12px;">${j.founder}</p>
                  <p style="font-size:13px; color:rgba(250,246,240,0.82); margin:0 0 22px;">${j.vakNote}</p>
                </div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-light" data-go-screen="article">${ui.articlePage} →</button>
                  <button type="button" class="btn btn-ghost-white" data-action="modal:j-submit">${ui.submitCta}</button>
                </div>
              </div>
              <div class="journal-hero-c2-right">
                ${renderIssueCover(false)}
                <div>
                  <div class="eyebrow">${j.currentIssueLabel} · ${j.currentIssueTitle}</div>
                  <div style="margin-top:10px;">
                    <button type="button" class="btn btn-primary btn-sm" data-pdf-preview="${escapeAttr(j.name + ' — ' + j.currentIssueTitle)}|${issuePdfLabel}">${ui.downloadFullPdf}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  if (c === 'c6') {
    return `
      <section class="journal-hero">
        <div class="wrap journal-hero-c6">
          <div>
            <div class="eyebrow">${j.subtitle}</div>
            <h1 class="journal-hero-title">${j.name}</h1>
            <p style="font-size:14.5px; color:var(--ink-2); margin:0 0 10px;"><strong>${j.founder}</strong></p>
            <p style="font-size:12.5px; color:var(--ink-3); margin:0 0 20px;">${j.vakNote}</p>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" data-go-screen="article">${ui.articlePage} →</button>
              <button type="button" class="btn btn-outline btn-sm" data-go-screen="center">${ui.ecoCenter}</button>
            </div>
          </div>
          <div style="display:flex; align-items:center; justify-content:center;">
            ${renderIssueCover(false)}
          </div>
          <div style="display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div class="eyebrow">${j.currentIssueLabel}</div>
              <h2 class="serif" style="font-size:26px; margin:8px 0;">${j.currentIssueTitle}</h2>
              <p style="font-size:13.5px; color:var(--ink-2); margin:0 0 14px;">${j.currentIssueTheme}</p>
              <p class="mono" style="font-size:11px; color:var(--ink-3); margin:0 0 18px;">${j.smiReg}</p>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              <button type="button" class="btn btn-primary btn-sm" data-pdf-preview="${escapeAttr(j.name + ' — ' + j.currentIssueTitle)}|${issuePdfLabel}">${ui.downloadFullPdf}</button>
              <button type="button" class="btn btn-outline btn-sm" data-action="modal:j-about">${state.lang === 'ru' ? 'Выходные сведения и СМИ' : 'Imprint & Media Info'}</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // C1, C3, C4 Journal Hero (C1 has right-only contrast-safe diagonal slash!)
  return `
    <section class="journal-hero">
      ${c === 'c1' ? `<div class="journal-hero-slash"></div>` : ''}
      <div class="wrap journal-hero-grid">
        <div>
          <div class="eyebrow">${j.subtitle}</div>
          <h1 class="journal-hero-title">${j.name}</h1>
          <p style="font-size:14.5px; color:var(--ink-2); margin:0 0 10px;"><strong>${j.founder}</strong></p>
          <p style="font-size:13px; color:var(--ink-3); margin:0 0 18px;">${j.vakNote}</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-go-screen="article">${ui.articlePage} →</button>
            <button type="button" class="btn btn-outline" data-action="modal:j-about">${state.lang === 'ru' ? 'О журнале' : 'About'}</button>
          </div>
        </div>

        <div>${renderIssueCover(false)}</div>

        <div class="issue-card-box">
          <div class="eyebrow">${j.currentIssueLabel}</div>
          <h2 class="serif" style="font-size:24px; margin:6px 0 8px;">${j.currentIssueTitle}</h2>
          <p style="font-size:13.5px; color:var(--ink-2); margin:0 0 16px;">${j.currentIssueTheme}</p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            <button type="button" class="btn btn-primary btn-sm" data-pdf-preview="${escapeAttr(j.name + ' — ' + j.currentIssueTitle)}|${issuePdfLabel}">${ui.downloadFullPdf}</button>
            <button type="button" class="btn btn-outline btn-sm" data-action="modal:j-archives">${state.lang === 'ru' ? 'Архив выпусков' : 'Issue Archive'}</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderJournalArticlesList(j, ui) {
  return j.sections.map(sec => `
    <div>
      <div class="issue-section-title">${sec.title}</div>
      ${sec.articleIds.map(id => {
        const entry = JOURNAL_DATA.articlesById[id];
        const art = entry[state.lang];
        const isOpen = state.openAbstracts.has(id);
        return `
          <article class="article-row">
            <h3>
              <button type="button" class="article-row-title-btn" data-open-article="${id}">${art.title}</button>
            </h3>
            <div class="article-row-authors">${art.authorsShort}</div>
            <div class="article-row-meta">
              <span>${art.pages}</span>
              <span>${ui.articleDetails.udc} ${art.udc}</span>
              <span>DOI ${art.doi}</span>
              <span>${ICONS.eye} ${entry.views} <span class="sr-only">${ui.viewsLabel}</span></span>
            </div>
            <div class="article-row-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-article="${id}">${ui.articlePage} →</button>
              <button type="button" class="btn btn-outline btn-sm" data-pdf-preview="${escapeAttr(art.title)}|${id}_${state.lang}.pdf (${state.lang === 'en' ? '1.2 MB' : '1,2 МБ'})">${ui.openPdf} (${state.lang.toUpperCase()})</button>
              <button type="button" class="btn btn-outline btn-sm" aria-expanded="${isOpen}" data-toggle-abs="${id}">
                ${isOpen ? ui.hideAbstract : ui.readAbstract}
              </button>
            </div>
            ${isOpen ? `<div class="article-abstract-drawer">${art.abstract}</div>` : ''}
          </article>
        `;
      }).join('')}
    </div>
  `).join('');
}

function renderJournalSidebar(j, ui) {
  return `
    <aside>
      <div class="c5-sidebar-box">
        <h3 class="c5-sidebar-title">${ui.authorsBoardTitle}</h3>
        <button type="button" class="btn btn-primary" style="width:100%; margin-bottom:12px;" data-action="modal:j-submit">
          ${ui.submitCta}
        </button>
        <ul class="c5-side-links">
          ${j.sidebarLinks.map(l => `<li><button type="button" data-action="${l.action}"><span>${l.label}</span><span>→</span></button></li>`).join('')}
        </ul>
      </div>

      <div class="c5-sidebar-box">
        <h3 class="c5-sidebar-title">${ui.editorInChief}</h3>
        <div style="display:flex; gap:12px; align-items:center;">
          <div class="portrait-frame" style="width:62px; height:78px; flex-shrink:0;">
            <img src="./assets/img/egoroff.jpg" alt="${state.lang === 'ru' ? 'Егоров В. Г.' : 'V. G. Egorov'}" class="portrait-egoroff" />
          </div>
          <div>
            <div class="serif" style="font-weight:700; font-size:15.5px;">${state.lang === 'ru' ? 'Егоров В. Г.' : 'V. G. Egorov'}</div>
            <div style="font-size:12px; color:var(--ink-2);">${state.lang === 'ru' ? 'Д.и.н., д.э.н., профессор' : 'Dr. Sci. (Hist.), Dr. Sci. (Econ.), Prof.'}</div>
            <div class="mono" style="font-size:10.5px; color:var(--ink-3); margin-top:4px;">${state.lang === 'ru' ? 'Москва · ЦСПП' : 'Moscow · CSPF'}</div>
          </div>
        </div>
      </div>

      <div class="c5-sidebar-box">
        <h3 class="c5-sidebar-title">${ui.indexingTitle}</h3>
        <div class="c5-badges">
          ${ui.badges.map(b => `<span class="c5-badge">${b}</span>`).join('')}
        </div>
        <div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border);">
          <button type="button" class="section-link" style="text-align:left; display:inline;" data-go-screen="center">
            ${ui.aboutCenterLink}&nbsp;→
          </button>
        </div>
      </div>
    </aside>
  `;
}

function renderJournalScreen() {
  const j = JOURNAL_DATA[state.lang];
  const ui = UI_TEXT[state.lang];

  return `
    ${renderEcoBar('journal')}
    ${renderHeader('journal')}
    ${state.concept !== 'c5' ? renderJournalHero(j, ui) : ''}

    <div class="wrap c5-layout">
      <div id="j-toc" style="scroll-margin-top:96px;">
        ${state.concept === 'c5' ? `
          <div class="c5-card c5-journal-hero">
            ${renderIssueCover(true)}
            <div>
              <div class="eyebrow">${j.currentIssueLabel} · ${j.issn}</div>
              <h1 class="serif" style="font-size:30px; margin:6px 0 8px;">${j.name} — ${j.currentIssueTitle}</h1>
              <p style="font-size:14px; color:var(--ink-2); margin:0 0 8px;"><strong>${j.founder}</strong></p>
              <p style="font-size:13px; color:var(--ink-3); margin:0 0 16px;">${j.vakNote}</p>
              <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" data-pdf-preview="${escapeAttr(j.name + ' — ' + j.currentIssueTitle)}|${state.lang === 'en' ? 'kontekst_2026_1.pdf (4.8 MB)' : 'kontekst_2026_1.pdf (4,8 МБ)'}">${ui.downloadFullPdf}</button>
                <button type="button" class="btn btn-outline btn-sm" data-go-screen="article">${ui.articlePage}</button>
              </div>
            </div>
          </div>
        ` : ''}

        <div class="${state.concept === 'c5' ? 'c5-card' : ''}">
          <div class="section-head" style="margin-bottom:10px;">
            <div>
              <div class="eyebrow">${j.currentIssueLabel}</div>
              <h2>${state.lang === 'ru' ? 'Содержание выпуска' : 'Table of Contents'} — ${j.currentIssueTitle}</h2>
            </div>
          </div>
          ${renderJournalArticlesList(j, ui)}
        </div>
      </div>

      ${renderJournalSidebar(j, ui)}
    </div>

    ${renderFooter('journal')}
  `;
}

/* ==========================================================================
   SCREEN 3: VAK ARTICLE PAGE (REAL ROUTING + CONCEPT-SPECIFIC STYLING)
   ========================================================================== */
function renderArticleScreen() {
  const j = JOURNAL_DATA[state.lang];
  const ui = UI_TEXT[state.lang];
  const entry = JOURNAL_DATA.articlesById[state.activeArticleId] || JOURNAL_DATA.articlesById['art-1'];
  const a = entry[state.lang];
  const citeValue =
    state.citeFmt === 'gost' ? a.citationGost :
    state.citeFmt === 'forEn' ? a.citationForEn :
    state.citeFmt === 'apa' ? a.citationApa :
    a.citationBibtex;

  const topStrip = state.concept === 'c1'
    ? `<div class="article-banner-c1"><div class="wrap">
        <div class="breadcrumbs"><button type="button" class="nav-link-btn" data-go-screen="journal">${j.name}</button><span>/</span><span>${a.issue}</span><span>/</span><span>${a.articleType}</span></div>
      </div></div>`
    : state.concept === 'c2'
    ? `<div class="article-banner-c2"><div class="wrap">
        <div class="breadcrumbs" style="margin:0;"><button type="button" class="nav-link-btn" data-go-screen="journal">${j.name}</button><span>·</span><span>${a.issue}</span><span>·</span><span>${a.section}</span></div>
      </div></div>`
    : '';

  return `
    ${renderEcoBar('article')}
    ${renderHeader('journal')}
    ${topStrip}

    <div class="wrap article-page-grid">
      <article>
        ${!topStrip ? `
          <div class="breadcrumbs">
            <button type="button" class="nav-link-btn" data-go-screen="journal">${j.name}</button>
            <span>/</span>
            <button type="button" class="nav-link-btn" data-go-screen="journal">${a.issue}</button>
            <span>/</span>
            <span>${a.articleType}</span>
          </div>
        ` : ''}

        <div class="eyebrow">${a.section} · ${a.pages}</div>
        <h1 class="article-h1">${a.title}</h1>

        <div class="article-authors-strip">
          ${a.authors.map(au => `
            <span class="author-chip">
              <span>${au.name}<sup>${au.idx}</sup></span>
              <span class="orcid-pill"><span class="orcid-dot" aria-hidden="true"></span>ORCID</span>
            </span>
          `).join('')}
        </div>

        <ul class="author-affils-inline">
          ${a.authors.map(au => `<li><sup>${au.idx}</sup> ${au.affiliation}</li>`).join('')}
        </ul>

        <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
          <button type="button" class="btn btn-primary" data-pdf-preview="${escapeAttr(a.title)}|${state.activeArticleId}_${state.lang}.pdf (${state.lang === 'en' ? '1.2 MB' : '1,2 МБ'})">
            ${ui.downloadArticlePdf}
          </button>
          <button type="button" class="btn btn-outline btn-sm" data-action="scroll:cite-box">${ui.howToCite} ↓</button>
          <button type="button" class="btn btn-outline btn-sm" data-copy-text="${escapeAttr(a.doi)}">DOI ${a.doi}</button>
          <button type="button" class="btn btn-outline btn-sm" data-go-screen="journal">← ${ui.backToIssue}</button>
        </div>

        <div class="article-tabs" role="tablist" aria-label="${state.lang === 'en' ? 'Article sections' : 'Разделы статьи'}">
          <button type="button" role="tab" aria-selected="${state.articleTab === 'abstract'}" class="article-tab ${state.articleTab === 'abstract' ? 'is-active' : ''}" data-art-tab="abstract">
            ${ui.tabAbstract}
          </button>
          <button type="button" role="tab" aria-selected="${state.articleTab === 'authors'}" class="article-tab ${state.articleTab === 'authors' ? 'is-active' : ''}" data-art-tab="authors">
            ${ui.tabAuthors}
          </button>
          <button type="button" role="tab" aria-selected="${state.articleTab === 'references'}" class="article-tab ${state.articleTab === 'references' ? 'is-active' : ''}" data-art-tab="references">
            ${ui.tabRefs} (${a.references.length})
          </button>
        </div>

        <div class="article-tab-panel" role="tabpanel">
          ${state.articleTab === 'abstract' ? `
            <p style="margin:0;">${a.abstract}</p>
            <div class="kw-list">
              ${a.keywords.map(k => `<span class="kw-tag">${k}</span>`).join('')}
            </div>
            <div class="article-disclosures">
              <div><strong>${state.lang === 'ru' ? 'Вклад авторов:' : 'Author contributions:'}</strong> ${a.contribution}</div>
              <div><strong>${state.lang === 'ru' ? 'Финансирование:' : 'Funding:'}</strong> ${a.funding}</div>
              <div><strong>${state.lang === 'ru' ? 'Конфликт интересов:' : 'Conflict of interest:'}</strong> ${a.conflict}</div>
            </div>
          ` : ''}

          ${state.articleTab === 'authors' ? `
            <div style="display:flex; flex-direction:column; gap:14px;">
              ${a.authors.map(au => `
                <div style="padding:16px; background:var(--surface); border:1px solid var(--border); font-family:var(--font-sans);">
                  <div class="serif" style="font-size:19px; font-weight:700;">${au.name}</div>
                  <div style="font-size:13.5px; color:var(--accent); margin:3px 0; ${state.concept === 'c2' ? 'font-family:var(--font-serif); font-style:italic;' : ''}">${au.degree}</div>
                  <div style="font-size:13.5px; color:var(--ink-2); margin-bottom:8px;">${au.affiliation}</div>
                  <div class="mono" style="font-size:11.5px; color:var(--ink-3);">${au.ids}${au.corresponding ? ` · ${au.corresponding}` : ''}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          ${state.articleTab === 'references' ? `
            <ol style="margin:0; padding-left:20px; display:flex; flex-direction:column; gap:10px; font-family:var(--font-sans); font-size:14px; line-height:1.58;">
              ${a.references.map(r => `<li>${r}</li>`).join('')}
            </ol>
          ` : ''}
        </div>

        <div class="cite-box" id="cite-box">
          ${state.concept === 'c1' ? `
            <div class="cite-box-c1-bar">
              <span class="mono" style="font-size:11px; letter-spacing:0.08em; text-transform:uppercase;">${ui.howToCite}</span>
              <div class="cite-tabs" role="group" aria-label="${state.lang === 'en' ? 'Citation format' : 'Формат цитирования'}">
                <button type="button" class="cite-tab ${state.citeFmt === 'gost' ? 'is-active' : ''}" aria-pressed="${state.citeFmt === 'gost'}" data-cite-fmt="gost">${ui.gostTab}</button>
                <button type="button" class="cite-tab ${state.citeFmt === 'forEn' ? 'is-active' : ''}" aria-pressed="${state.citeFmt === 'forEn'}" data-cite-fmt="forEn">${ui.forCiteTab}</button>
                <button type="button" class="cite-tab ${state.citeFmt === 'apa' ? 'is-active' : ''}" aria-pressed="${state.citeFmt === 'apa'}" data-cite-fmt="apa">${ui.apaTab}</button>
                <button type="button" class="cite-tab ${state.citeFmt === 'bibtex' ? 'is-active' : ''}" aria-pressed="${state.citeFmt === 'bibtex'}" data-cite-fmt="bibtex">${ui.bibtexTab}</button>
              </div>
            </div>
            <div style="padding:18px;">
              <pre class="cite-text">${escapeHtml(citeValue)}</pre>
              <button type="button" class="btn btn-primary btn-sm" data-copy-text="${escapeAttr(citeValue)}">${ui.copyCite}</button>
            </div>
          ` : `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:12px;">
              <div class="eyebrow">${ui.howToCite}</div>
              <div class="cite-tabs" role="group" aria-label="${state.lang === 'en' ? 'Citation format' : 'Формат цитирования'}">
                <button type="button" class="cite-tab ${state.citeFmt === 'gost' ? 'is-active' : ''}" aria-pressed="${state.citeFmt === 'gost'}" data-cite-fmt="gost">${ui.gostTab}</button>
                <button type="button" class="cite-tab ${state.citeFmt === 'forEn' ? 'is-active' : ''}" aria-pressed="${state.citeFmt === 'forEn'}" data-cite-fmt="forEn">${ui.forCiteTab}</button>
                <button type="button" class="cite-tab ${state.citeFmt === 'apa' ? 'is-active' : ''}" aria-pressed="${state.citeFmt === 'apa'}" data-cite-fmt="apa">${ui.apaTab}</button>
                <button type="button" class="cite-tab ${state.citeFmt === 'bibtex' ? 'is-active' : ''}" aria-pressed="${state.citeFmt === 'bibtex'}" data-cite-fmt="bibtex">${ui.bibtexTab}</button>
              </div>
            </div>
            <pre class="cite-text">${escapeHtml(citeValue)}</pre>
            <button type="button" class="btn btn-primary btn-sm" data-copy-text="${escapeAttr(citeValue)}">${ui.copyCite}</button>
          `}
        </div>
      </article>

      <aside>
        <div class="article-sidebar-box">
          <div class="eyebrow">${ui.passportTitle}</div>
          <dl class="meta-kv">
            <dt>${ui.articleDetails.type}</dt><dd>${a.articleType}</dd>
            <dt>${ui.articleDetails.specialty}</dt><dd class="mono">${a.specialty}</dd>
            <dt>${ui.articleDetails.issue}</dt><dd>${a.issue}</dd>
            <dt>${ui.articleDetails.pages}</dt><dd>${a.pages}</dd>
            <dt>${ui.articleDetails.udc}</dt><dd class="mono">${a.udc}</dd>
            <dt>${ui.articleDetails.doi}</dt><dd class="mono doi-dd">${a.doi}</dd>
            <dt>${ui.articleDetails.edn}</dt><dd>${a.edn}</dd>
            <dt>${ui.articleDetails.received}</dt><dd class="mono">${a.received}</dd>
            <dt>${ui.articleDetails.accepted}</dt><dd class="mono">${a.accepted}</dd>
            <dt>${ui.articleDetails.published}</dt><dd class="mono">${a.published}</dd>
            <dt>${ui.articleDetails.license}</dt><dd>CC BY 4.0 (Open Access)</dd>
          </dl>
        </div>
        ${renderJournalSidebar(j, ui)}
      </aside>
    </div>

    ${renderFooter('journal')}
  `;
}

/* ==========================================================================
   LOCALIZED FOOTER (ZERO DEAD "#" LINKS!)
   ========================================================================== */
function renderFooter(site) {
  const isJournal = site !== 'center';
  const ui = UI_TEXT[getUiLang()];
  const j = JOURNAL_DATA[state.lang];

  return `
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-grid">
          <div>
            <div class="serif" style="font-size:20px; color:#fff; font-weight:700; margin-bottom:8px;">
              ${isJournal ? (state.lang === 'ru' ? 'Научный журнал «Контекст»' : 'Kontekst Academic Journal') : CENTER_DATA.title}
            </div>
            <p style="margin:0; font-size:12.5px; line-height:1.58;">
              ${isJournal
                ? `${j.founder}. ${j.smiReg}.`
                : 'Научно-исследовательская и образовательная организация. Основан 28 ноября 2008 года. Учредитель электронного научного журнала «Контекст».'}
            </p>
          </div>
          <div>
            <h3>${ui.footerSections}</h3>
            <ul class="footer-links">
              ${isJournal
                ? `<li><button type="button" data-action="scroll:j-toc">${j.currentIssueLabel}</button></li>
                   <li><button type="button" data-action="modal:j-archives">${state.lang === 'ru' ? 'Архив выпусков' : 'Issue Archive'}</button></li>
                   <li><button type="button" data-action="modal:j-board">${state.lang === 'ru' ? 'Редакционная коллегия' : 'Editorial Board'}</button></li>
                   <li><button type="button" data-action="modal:j-ethics">${state.lang === 'ru' ? 'Этика публикаций' : 'Publication Ethics'}</button></li>`
                : `<li><button type="button" data-action="scroll:sec-0">О центре</button></li>
                   <li><button type="button" data-action="scroll:sec-1">Структура и эксперты</button></li>
                   <li><button type="button" data-action="scroll:sec-3">Научные издания (PDF)</button></li>
                   <li><button type="button" data-action="modal:c-sveden">Сведения об образовательной организации</button></li>`}
            </ul>
          </div>
          <div>
            <h3>${ui.footerEco}</h3>
            <ul class="footer-links">
              <li><button type="button" data-go-screen="center">${ui.ecoCenter}</button></li>
              <li><button type="button" data-go-screen="journal">${ui.ecoJournal}</button></li>
              <li><button type="button" data-go-screen="article">${ui.articlePage}</button></li>
            </ul>
          </div>
          <div>
            <h3>${ui.footerDocs}</h3>
            <ul class="footer-links">
              <li><button type="button" data-action="modal:legal-privacy">${ui.footerPolicy}</button></li>
              <li><button type="button" data-action="modal:cookie-settings">${ui.footerCookie}</button></li>
              <li><a href="mailto:${isJournal ? 'redaction@journal-kontekst.ru' : CENTER_DATA.contacts.email}">${isJournal ? 'redaction@journal-kontekst.ru' : CENTER_DATA.contacts.email}</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>${isJournal ? ui.footerCopyJournal : ui.footerCopyCenter}</span>
          <span class="mono">${ui.footerRf}</span>
        </div>
      </div>
    </footer>
  `;
}

/* ==========================================================================
   MOBILE DRAWER, ACCESSIBLE MODALS & 152-FZ COOKIE BANNER
   ========================================================================== */
function openMobileDrawer() {
  const isJournal = state.screen !== 'center';
  const lang = getUiLang();
  const ui = UI_TEXT[lang];
  const items = isJournal ? JOURNAL_DATA[state.lang].nav : CENTER_NAV;
  if (mobileDrawer.hidden) state.lastFocusedEl = document.activeElement;
  document.body.classList.add('modal-open');
  mobileDrawer.hidden = false;
  mobileDrawer.innerHTML = `
    <div class="drawer-panel" role="dialog" aria-modal="true" aria-label="${ui.menu}">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <strong class="serif" style="font-size:20px;">${isJournal ? JOURNAL_DATA[state.lang].name : CENTER_DATA.shortTitle}</strong>
        <button type="button" class="modal-close" id="close-drawer" aria-label="${ui.close}">×</button>
      </div>
      <div style="display:flex; gap:6px;">
        <button type="button" class="btn ${!isJournal ? 'btn-primary' : 'btn-outline'} btn-sm" style="flex:1;" data-drawer-screen="center">${lang === 'en' ? 'Center' : 'Центр'}</button>
        <button type="button" class="btn ${isJournal ? 'btn-primary' : 'btn-outline'} btn-sm" style="flex:1;" data-drawer-screen="journal">${lang === 'en' ? 'Kontekst' : 'Контекст'}</button>
      </div>
      ${isJournal ? `
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn ${state.lang === 'ru' ? 'btn-primary' : 'btn-outline'} btn-sm" style="flex:1;" data-drawer-lang="ru">РУС</button>
          <button type="button" class="btn ${state.lang === 'en' ? 'btn-primary' : 'btn-outline'} btn-sm" style="flex:1;" data-drawer-lang="en">ENG</button>
        </div>
      ` : ''}
      <ul class="drawer-nav">
        ${items.map(i => `<li><button type="button" data-drawer-action="${i.action}">${i.label}</button></li>`).join('')}
        ${!isJournal ? `<li><button type="button" data-drawer-action="modal:c-sveden">Сведения об обр. организации</button></li>` : ''}
      </ul>
      <div style="margin-top:auto;">
        ${isJournal
          ? `<button type="button" class="btn btn-primary" style="width:100%;" data-drawer-action="modal:j-submit">${ui.submitCta}</button>`
          : `<button type="button" class="btn btn-primary" style="width:100%;" data-drawer-reg>Регистрация на конференцию</button>`}
      </div>
    </div>
  `;
  mobileDrawer.querySelector('#close-drawer').focus();
}

function closeMobileDrawer() {
  mobileDrawer.hidden = true;
  mobileDrawer.innerHTML = '';
  if (modalRoot.hidden && secondaryModalRoot.hidden) document.body.classList.remove('modal-open');
  state.lastFocusedEl?.focus?.();
}

function openInfoModal(key, stacked = false) {
  const lang = getUiLang();
  const data = (lang === 'en' && INFO_MODALS_EN[key]) ? INFO_MODALS_EN[key] : INFO_MODALS[key];
  if (!data) return;
  const host = stacked ? secondaryModalRoot : modalRoot;
  if (!stacked) state.lastFocusedEl = document.activeElement;
  document.body.classList.add('modal-open');
  host.hidden = false;
  const isCookie = key === 'cookie-settings';
  const closeLbl = lang === 'en' ? 'Close' : 'Закрыть';
  host.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="info-modal-title">
      <div class="modal-head">
        <div>
          <div class="eyebrow">${data.eyebrow}</div>
          <h3 id="info-modal-title">${data.title}</h3>
        </div>
        <button type="button" class="modal-close" data-close-modal="${stacked ? 'secondary' : 'primary'}" aria-label="${closeLbl}">×</button>
      </div>
      <div class="modal-body">${data.body}</div>
      ${isCookie ? `
        <div style="margin-top:16px; padding-top:14px; border-top:1px solid #E5E8EE; display:flex; gap:10px; flex-wrap:wrap; justify-content:flex-end;">
          <button type="button" class="btn btn-outline btn-sm" data-cookie-choice="essential">${lang === 'en' ? 'Essential only' : 'Только необходимые'}</button>
          <button type="button" class="btn btn-primary btn-sm" data-cookie-choice="all">${lang === 'en' ? 'Accept all (with analytics)' : 'Принять все (с Метрикой)'}</button>
        </div>
      ` : `
        <div style="margin-top:18px; display:flex; justify-content:flex-end;">
          <button type="button" class="btn btn-primary btn-sm" data-close-modal="${stacked ? 'secondary' : 'primary'}">${lang === 'en' ? 'Got it' : 'Понятно'}</button>
        </div>
      `}
    </div>
  `;
  host.querySelector('.modal-close').focus();
}

function openPdfPreviewModal(title, fileLabel) {
  const lang = getUiLang();
  state.lastFocusedEl = document.activeElement;
  document.body.classList.add('modal-open');
  modalRoot.hidden = false;
  modalRoot.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="pdf-modal-title">
      <div class="modal-head">
        <div>
          <div class="eyebrow">${lang === 'en' ? 'DOCUMENT PREVIEW · PDF' : 'ПРЕДПРОСМОТР ДОКУМЕНТА · PDF'}</div>
          <h3 id="pdf-modal-title">${escapeHtml(title)}</h3>
        </div>
        <button type="button" class="modal-close" data-close-modal="primary" aria-label="${lang === 'en' ? 'Close' : 'Закрыть'}">×</button>
      </div>
      <div class="modal-body">
        <div style="padding:20px; background:#F6F4F0; border:1px solid #D8D3CA; margin-bottom:14px;">
          <div class="mono" style="font-size:12px; color:#7A1826; margin-bottom:6px;">${escapeHtml(fileLabel)}</div>
          <p style="margin:0; font-size:13.5px; color:#424954;">${lang === 'en'
            ? 'On the live website, desktop browsers open the PDF in an inline reader with streaming HTTP Range support, while mobile devices open it directly in the native PDF viewer.'
            : 'На боевом сайте на десктопе файл открывается во встроенном просмотрщике браузера с поддержкой потокового чтения (HTTP Range), а на смартфоне — напрямую в системном просмотрщике PDF без подвисаний.'}</p>
        </div>
      </div>
      <div style="display:flex; justify-content:flex-end; gap:10px;">
        <button type="button" class="btn btn-outline btn-sm" data-close-modal="primary">${lang === 'en' ? 'Close' : 'Закрыть'}</button>
        <button type="button" class="btn btn-primary btn-sm" data-close-modal="primary" data-toast="${escapeAttr(lang === 'en' ? 'In production, download starts: ' + fileLabel : 'В боевой версии начнётся загрузка ' + fileLabel)}">${lang === 'en' ? 'Download PDF ↓' : 'Скачать PDF ↓'}</button>
      </div>
    </div>
  `;
  modalRoot.querySelector('.modal-close').focus();
}

function openRegistrationModal() {
  state.lastFocusedEl = document.activeElement;
  document.body.classList.add('modal-open');
  modalRoot.hidden = false;
  modalRoot.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="reg-modal-title">
      <div class="modal-head">
        <div>
          <div class="eyebrow">14 ДЕКАБРЯ 2026 · МОСКВА / ОНЛАЙН</div>
          <h3 id="reg-modal-title">Регистрация на конференцию</h3>
        </div>
        <button type="button" class="modal-close" data-close-modal="primary" aria-label="Закрыть">×</button>
      </div>
      <form id="reg-form">
        <div class="form-grid">
          <div class="form-field full">
            <label for="reg-name">ФИО полностью *</label>
            <input id="reg-name" type="text" autocomplete="name" required placeholder="Иванов Иван Иванович" />
          </div>
          <div class="form-field">
            <label for="reg-org">Организация / вуз *</label>
            <input id="reg-org" type="text" autocomplete="organization" required placeholder="МГУ им. М. В. Ломоносова" />
          </div>
          <div class="form-field">
            <label for="reg-degree">Учёная степень, должность *</label>
            <input id="reg-degree" type="text" required placeholder="К.п.н., доцент / Аспирант" />
          </div>
          <div class="form-field">
            <label for="reg-email">Email *</label>
            <input id="reg-email" type="email" autocomplete="email" required placeholder="name@university.ru" />
          </div>
          <div class="form-field">
            <label for="reg-phone">Телефон *</label>
            <input id="reg-phone" type="tel" autocomplete="tel" required placeholder="+7 (999) 000-00-00" />
          </div>
          <div class="form-field">
            <label for="reg-format">Формат участия</label>
            <select id="reg-format">
              <option>Очное участие с докладом</option>
              <option>Онлайн-участие с докладом</option>
              <option>Слушатель</option>
              <option>СМИ / Пресса</option>
            </select>
          </div>
          <div class="form-field">
            <label for="reg-section">Секция конференции</label>
            <select id="reg-section">
              <option>Политические институты (5.5.2)</option>
              <option>Международные отношения (5.5.4)</option>
              <option>Отечественная история (5.6.1)</option>
              <option>Образование и методика</option>
            </select>
          </div>
          <div class="form-field full">
            <label for="reg-topic">Тема доклада (при участии с докладом)</label>
            <input id="reg-topic" type="text" placeholder="Укажите предварительную тему выступления" />
          </div>
          <div class="form-field full">
            <label for="reg-advisor">Научный руководитель (для студентов и аспирантов)</label>
            <input id="reg-advisor" type="text" placeholder="ФИО, степень (если применимо)" />
          </div>
          <div class="form-field full">
            <label for="reg-file">Файл тезисов (DOCX / PDF, до 20 МБ)</label>
            <input id="reg-file" type="file" accept=".pdf,.docx" />
          </div>
        </div>
        <label class="form-consent">
          <input type="checkbox" required />
          <span>Даю отдельное <button type="button" data-stacked-modal="legal-privacy" style="background:none; border:0; padding:0; color:#7A1826; text-decoration:underline; cursor:pointer; font-size:inherit;">согласие на обработку персональных данных</button> в соответствии с Политикой конфиденциальности (152-ФЗ) для регистрации на мероприятие.</span>
        </label>
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button type="button" class="btn btn-outline btn-sm" data-close-modal="primary">Отмена</button>
          <button type="submit" class="btn btn-primary btn-sm">Отправить заявку →</button>
        </div>
      </form>
    </div>
  `;
  modalRoot.querySelector('#reg-name').focus();
  modalRoot.querySelector('#reg-form').onsubmit = (e) => {
    e.preventDefault();
    closeModal('primary');
    showToast('Заявка принята (предпросмотр формы). Подтверждение отправляется на указанный email.');
  };
}

function closeModal(which = 'primary') {
  const host = which === 'secondary' ? secondaryModalRoot : modalRoot;
  host.hidden = true;
  host.innerHTML = '';
  if (modalRoot.hidden && secondaryModalRoot.hidden && mobileDrawer.hidden) {
    document.body.classList.remove('modal-open');
    state.lastFocusedEl?.focus?.();
  }
}

function renderCookieBanner() {
  if (state.cookieHandled) {
    cookieBanner.hidden = true;
    return;
  }
  const lang = getUiLang();
  cookieBanner.hidden = false;
  cookieBanner.innerHTML = lang === 'en'
    ? `
      <p>We use essential cookies for core website operation and, only with your opt-in consent, visit analytics (Yandex.Metrika, 152-FZ).</p>
      <div class="cookie-actions">
        <button type="button" class="btn btn-ghost-white btn-sm" data-cookie-choice="essential">Essential only</button>
        <button type="button" class="btn btn-ghost-white btn-sm" data-action="modal:cookie-settings">Customize</button>
        <button type="button" class="btn btn-light btn-sm" data-cookie-choice="all">Accept all</button>
      </div>
    `
    : `
      <p>Мы используем технические cookie для работы сайта и, только с вашего согласия, статистику посещений (Яндекс.Метрика, 152-ФЗ).</p>
      <div class="cookie-actions">
        <button type="button" class="btn btn-ghost-white btn-sm" data-cookie-choice="essential">Только необходимые</button>
        <button type="button" class="btn btn-ghost-white btn-sm" data-action="modal:cookie-settings">Настроить</button>
        <button type="button" class="btn btn-light btn-sm" data-cookie-choice="all">Принять все</button>
      </div>
    `;
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/"/g, '&quot;');
}

/* ==========================================================================
   DISPATCH ACTIONS & RENDER
   ========================================================================== */
function handleAction(action) {
  if (!action) return;
  const [kind, target] = action.split(':');
  if (kind === 'screen') {
    state.screen = target;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (kind === 'scroll') {
    if (target.startsWith('sec-')) {
      state.activeCenterNav = action;
      if (state.screen !== 'center') {
        state.screen = 'center';
        render();
      } else {
        appEl.querySelectorAll('.main-nav .nav-link-btn').forEach(btn => {
          btn.classList.toggle('is-active', btn.dataset.action === action);
        });
      }
      requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }
    const el = document.getElementById(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (target === 'j-toc') {
      state.screen = 'journal';
      render();
      requestAnimationFrame(() => {
        document.getElementById('j-toc')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  } else if (kind === 'modal') {
    openInfoModal(target, false);
  }
}

function renderStudioBar() {
  const list = state.clientMode ? CONCEPTS.filter(c => c.isFinalist) : CONCEPTS;
  studioTitle.textContent = state.clientMode ? 'Презентация концептов · ЦСПП и «Контекст»' : 'Дизайн-студия концептов';
  studioSub.textContent = state.clientMode ? '3 финалиста · выберите стиль и посмотрите все 3 экрана' : '6 направлений (3 финалиста + 3 доп.)';

  clientModeBtn.hidden = initialClientMode;
  clientModeBtn.textContent = state.clientMode ? 'Все 6 (студия)' : 'Режим для Риты (Топ-3)';
  clientModeBtn.classList.toggle('is-client-active', state.clientMode);

  conceptSwitcher.innerHTML = list.map((c, idx) => `
    <button type="button" class="concept-pill ${state.concept === c.id ? 'is-active' : ''}" aria-pressed="${state.concept === c.id}" data-concept="${c.id}">
      <span class="pill-num">0${idx + 1}</span>
      <span>${state.clientMode ? c.clientName.replace(/^Вариант \d · /, '') : c.name}</span>
    </button>
  `).join('');

  const curIdx = Math.max(0, list.findIndex(c => c.id === state.concept));
  const cur = list[curIdx] || list[0];
  conceptMeta.innerHTML = `
    <strong>${state.clientMode ? cur.clientName : `Концепт 0${curIdx + 1} — ${cur.name}`}</strong>
    <span class="meta-tag">${state.clientMode ? cur.clientTag : cur.tag}</span>
    <span>${state.clientMode ? cur.clientSummary : cur.summary}</span>
  `;

  screenSwitcher.querySelectorAll('button').forEach(b => {
    const active = b.dataset.screen === state.screen;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  viewportSwitcher.querySelectorAll('button').forEach(b => {
    const active = b.dataset.vp === state.viewport;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  stageEl.classList.toggle('is-mobile', state.viewport === 'mobile');

  // Dynamic sticky offset based on actual studio bar height
  requestAnimationFrame(() => {
    const h = studioBar.hidden ? 20 : studioBar.offsetHeight + 18;
    document.documentElement.style.setProperty('--sticky-top', h + 'px');
  });
}

function render() {
  document.documentElement.lang = getUiLang();
  renderStudioBar();
  syncUrl();
  appEl.setAttribute('data-concept', state.concept);
  if (state.screen === 'center') {
    appEl.innerHTML = renderCenterScreen();
  } else if (state.screen === 'journal') {
    appEl.innerHTML = renderJournalScreen();
  } else {
    appEl.innerHTML = renderArticleScreen();
  }
  renderCookieBanner();
}

/* ==========================================================================
   EVENT LISTENERS
   ========================================================================== */
conceptSwitcher.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-concept]');
  if (!btn) return;
  state.concept = btn.dataset.concept;
  render();
});

screenSwitcher.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-screen]');
  if (!btn) return;
  state.screen = btn.dataset.screen;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

viewportSwitcher.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-vp]');
  if (!btn) return;
  state.viewport = btn.dataset.vp;
  render();
});

clientModeBtn.addEventListener('click', () => {
  state.clientMode = !state.clientMode;
  if (state.clientMode && !finalistIds.includes(state.concept)) {
    state.concept = finalistIds[0];
  }
  render();
});

document.getElementById('toggle-studio-hide').addEventListener('click', () => {
  studioBar.hidden = true;
  restoreBtn.hidden = false;
  document.documentElement.style.setProperty('--sticky-top', '20px');
});

restoreBtn.addEventListener('click', () => {
  studioBar.hidden = false;
  restoreBtn.hidden = true;
  renderStudioBar();
});

appEl.addEventListener('click', (e) => {
  const drawerBtn = e.target.closest('[data-open-drawer]');
  if (drawerBtn) { openMobileDrawer(); return; }

  const openArt = e.target.closest('[data-open-article]');
  if (openArt) {
    state.activeArticleId = openArt.dataset.openArticle;
    state.screen = 'article';
    state.articleTab = 'abstract';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const go = e.target.closest('[data-go-screen]');
  if (go) {
    e.preventDefault();
    state.screen = go.dataset.goScreen;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const actionBtn = e.target.closest('[data-action]');
  if (actionBtn) {
    e.preventDefault();
    handleAction(actionBtn.dataset.action);
    return;
  }

  const pdfBtn = e.target.closest('[data-pdf-preview]');
  if (pdfBtn) {
    const [title, fileLabel] = pdfBtn.dataset.pdfPreview.split('|');
    openPdfPreviewModal(title, fileLabel);
    return;
  }

  const langBtn = e.target.closest('[data-lang]');
  if (langBtn) {
    state.lang = langBtn.dataset.lang;
    render();
    return;
  }

  const absBtn = e.target.closest('[data-toggle-abs]');
  if (absBtn) {
    const id = absBtn.dataset.toggleAbs;
    if (state.openAbstracts.has(id)) state.openAbstracts.delete(id);
    else state.openAbstracts.add(id);
    render();
    appEl.querySelector(`[data-toggle-abs="${id}"]`)?.focus();
    return;
  }

  const artTab = e.target.closest('[data-art-tab]');
  if (artTab) {
    const tab = artTab.dataset.artTab;
    state.articleTab = tab;
    render();
    appEl.querySelector(`[data-art-tab="${tab}"]`)?.focus();
    return;
  }

  const citeTab = e.target.closest('[data-cite-fmt]');
  if (citeTab) {
    const fmt = citeTab.dataset.citeFmt;
    state.citeFmt = fmt;
    render();
    appEl.querySelector(`[data-cite-fmt="${fmt}"]`)?.focus();
    return;
  }

  const copyBtn = e.target.closest('[data-copy-text]');
  if (copyBtn) {
    copyToClipboard(copyBtn.dataset.copyText);
    return;
  }

  const regBtn = e.target.closest('[data-open-reg]');
  if (regBtn) { openRegistrationModal(); return; }

  const toastBtn = e.target.closest('[data-toast]');
  if (toastBtn) { showToast(toastBtn.dataset.toast); }
});

mobileDrawer.addEventListener('click', (e) => {
  if (e.target === mobileDrawer || e.target.closest('#close-drawer')) {
    closeMobileDrawer();
    return;
  }
  const scr = e.target.closest('[data-drawer-screen]');
  if (scr) {
    closeMobileDrawer();
    state.screen = scr.dataset.drawerScreen;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const lng = e.target.closest('[data-drawer-lang]');
  if (lng) {
    state.lang = lng.dataset.drawerLang;
    render();
    openMobileDrawer();
    return;
  }
  const reg = e.target.closest('[data-drawer-reg]');
  if (reg) {
    closeMobileDrawer();
    openRegistrationModal();
    return;
  }
  const act = e.target.closest('[data-drawer-action]');
  if (act) {
    closeMobileDrawer();
    handleAction(act.dataset.drawerAction);
  }
});

function handleModalClick(e, which) {
  if (e.target === (which === 'secondary' ? secondaryModalRoot : modalRoot)) {
    closeModal(which);
    return;
  }
  const closeBtn = e.target.closest('[data-close-modal]');
  if (closeBtn) {
    const toastMsg = closeBtn.dataset.toast;
    closeModal(closeBtn.dataset.closeModal);
    if (toastMsg) showToast(toastMsg);
    return;
  }
  const stacked = e.target.closest('[data-stacked-modal]');
  if (stacked) {
    openInfoModal(stacked.dataset.stackedModal, true);
    return;
  }
  const cookieBtn = e.target.closest('[data-cookie-choice]');
  if (cookieBtn) {
    const lang = getUiLang();
    state.cookieHandled = true;
    window.sessionStorage?.setItem('spf_cookie_choice', cookieBtn.dataset.cookieChoice);
    closeModal('primary');
    renderCookieBanner();
    showToast(cookieBtn.dataset.cookieChoice === 'all'
      ? (lang === 'en' ? 'Cookie preferences saved (analytics enabled)' : 'Настройки cookie сохранены (аналитика включена)')
      : (lang === 'en' ? 'Essential cookies only saved' : 'Сохранены только технические cookie'));
  }
}

modalRoot.addEventListener('click', (e) => handleModalClick(e, 'primary'));
secondaryModalRoot.addEventListener('click', (e) => handleModalClick(e, 'secondary'));

cookieBanner.addEventListener('click', (e) => {
  const choice = e.target.closest('[data-cookie-choice]');
  if (choice) {
    const lang = getUiLang();
    state.cookieHandled = true;
    window.sessionStorage?.setItem('spf_cookie_choice', choice.dataset.cookieChoice);
    renderCookieBanner();
    showToast(choice.dataset.cookieChoice === 'all'
      ? (lang === 'en' ? 'All cookies accepted' : 'Приняты все cookie')
      : (lang === 'en' ? 'Essential cookies only selected' : 'Оставлены только технические cookie'));
    return;
  }
  const act = e.target.closest('[data-action]');
  if (act) handleAction(act.dataset.action);
});

// Keyboard shortcuts (Escape closes top modal/drawer; 1..3/1..6 switches concept)
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!secondaryModalRoot.hidden) { closeModal('secondary'); return; }
    if (!modalRoot.hidden) { closeModal('primary'); return; }
    if (!mobileDrawer.hidden) { closeMobileDrawer(); return; }
  }
  if (!modalRoot.hidden || !secondaryModalRoot.hidden || !mobileDrawer.hidden) return;
  if (e.target.matches('input, textarea, select')) return;
  const list = state.clientMode ? CONCEPTS.filter(c => c.isFinalist) : CONCEPTS;
  const idx = Number(e.key) - 1;
  if (idx >= 0 && idx < list.length) {
    state.concept = list[idx].id;
    render();
  }
});

render();
