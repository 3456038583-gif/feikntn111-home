import { SITE_CONFIG } from './site.config.js';

const CONTACT_ICONS = {
  gmail: 'M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z',
  github: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  x: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  telegram: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
  instagram: 'M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z',
  bilibili: 'M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373Z',
  youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function createBrandIcon(iconKey) {
  const d = CONTACT_ICONS[iconKey];
  if (!d) return null;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('class', 'contact-item__icon');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-hidden', 'true');
  const p = document.createElementNS(ns, 'path');
  p.setAttribute('d', d);
  svg.appendChild(p);
  return svg;
}

/* 1. Hydrate simple text bindings */
function hydrateBindings() {
  if (SITE_CONFIG.title) document.title = SITE_CONFIG.title;
  const map = {
    brandMain: SITE_CONFIG.brandMain,
    brandSub: SITE_CONFIG.brandSub,
    heroBadge: SITE_CONFIG.heroBadge,
    heroGreeting: SITE_CONFIG.heroGreeting,
    heroName: SITE_CONFIG.heroName,
    heroLead: SITE_CONFIG.heroLead,
    primaryCta: SITE_CONFIG.primaryCta,
    secondaryCta: SITE_CONFIG.secondaryCta,
    nowHeadline: SITE_CONFIG.nowHeadline,
    photoTag: SITE_CONFIG.profilePhoto?.tag,
    photoCaption: SITE_CONFIG.profilePhoto?.caption,
    bioLine1: SITE_CONFIG.bio?.line1,
    bioLine2: SITE_CONFIG.bio?.line2,
    footerStatement: SITE_CONFIG.footerStatement,
  };
  Object.entries(map).forEach(([k, v]) => {
    if (!v) return;
    document.querySelectorAll(`[data-bind="${k}"]`).forEach((n) => {
      n.textContent = v;
    });
  });

  const photo = document.getElementById('profile-photo');
  if (photo && SITE_CONFIG.profilePhoto?.src) {
    photo.src = SITE_CONFIG.profilePhoto.src;
    photo.alt = SITE_CONFIG.profilePhoto.alt || '';
  }

  const statsWrap = document.getElementById('hero-stats');
  if (statsWrap && Array.isArray(SITE_CONFIG.heroStats)) {
    statsWrap.innerHTML = '';
    SITE_CONFIG.heroStats.forEach((s) => {
      const box = el('div');
      box.appendChild(el('span', 'hero-stat__val num', s.value));
      box.appendChild(el('span', 'hero-stat__label', s.label));
      statsWrap.appendChild(box);
    });
  }
}

/* 2. Theme toggle (Liquid Light / Ink Dark) */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!btn || !icon) return;

  const SUN = '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>';
  const MOON = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>';

  function syncIcon() {
    const isDark = document.documentElement.dataset.theme === 'ink';
    icon.innerHTML = isDark ? SUN : MOON;
    if (meta) meta.setAttribute('content', isDark ? '#0b0f19' : '#f2f4f8');
  }

  syncIcon();
  btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'ink' ? 'liquid' : 'ink';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('feikntnTheme', next);
    } catch (_) {}
    syncIcon();
  });
}

/* 3. Kinetic typing headline */
function initTyping() {
  const target = document.getElementById('typing-text');
  const lines = SITE_CONFIG.heroTypingLines;
  if (!target || !Array.isArray(lines) || !lines.length) return;
  if (reducedMotion || lines.length === 1) {
    target.textContent = lines[0];
    return;
  }

  let lineIdx = 0;
  let charIdx = lines[0].length;
  let deleting = false;

  function tick() {
    const current = lines[lineIdx];
    if (!deleting) {
      if (charIdx < current.length) {
        charIdx += 1;
        target.textContent = current.slice(0, charIdx);
        setTimeout(tick, 58);
      } else {
        deleting = true;
        setTimeout(tick, 2400);
      }
    } else if (charIdx > 0) {
      charIdx -= 1;
      target.textContent = current.slice(0, charIdx);
      setTimeout(tick, 32);
    } else {
      deleting = false;
      lineIdx = (lineIdx + 1) % lines.length;
      setTimeout(tick, 320);
    }
  }

  setTimeout(() => {
    deleting = true;
    tick();
  }, 2400);
}

/* 4. 3D Parallax Desk Stage + Card Spotlight */
function initKineticSurfaces() {
  if (reducedMotion) return;

  const stage = document.getElementById('desk-stage');
  const canvas = document.getElementById('desk-canvas');
  if (stage && canvas) {
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      canvas.style.transform = `rotateY(${nx * 10}deg) rotateX(${-ny * 8}deg)`;
    });
    stage.addEventListener('pointerleave', () => {
      canvas.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  document.querySelectorAll('[data-spotlight]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}

/* 5. Shared accessible tab binder */
function bindTabs(tablistEl, panelsEl, onSelect) {
  const tabs = Array.from(tablistEl.querySelectorAll('[role="tab"]'));
  const panels = Array.from(panelsEl.querySelectorAll('[role="tabpanel"]'));

  function activate(index, moveFocus = false) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && moveFocus) tab.focus();
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
    });
    if (onSelect) onSelect(index);
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activate(idx, false));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        activate((idx + 1) % tabs.length, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        activate((idx - 1 + tabs.length) % tabs.length, true);
      }
    });
  });
}

/* 6. Render AI & Workflow / Data & SQL / Life tabs */
function renderInterests() {
  const tabsEl = document.getElementById('specimen-tabs');
  const panelsEl = document.getElementById('specimen-panels');
  if (!tabsEl || !panelsEl || !Array.isArray(SITE_CONFIG.interests)) return;

  tabsEl.innerHTML = '';
  panelsEl.innerHTML = '';

  SITE_CONFIG.interests.forEach((group, idx) => {
    const tab = el('button', 'seg-tab', group.category);
    tab.type = 'button';
    tab.role = 'tab';
    tab.id = `spec-tab-${idx}`;
    tab.setAttribute('aria-controls', `spec-panel-${idx}`);
    tab.setAttribute('aria-selected', String(idx === 0));
    if (idx !== 0) tab.tabIndex = -1;
    tabsEl.appendChild(tab);

    const panel = el('div', 'specimen-panel');
    panel.role = 'tabpanel';
    panel.id = `spec-panel-${idx}`;
    panel.setAttribute('aria-labelledby', tab.id);
    if (idx !== 0) panel.hidden = true;

    panel.appendChild(el('p', 'specimen-summary', group.summary));
    const list = el('ul', 'tag-cloud');
    group.tags.forEach((tag) => list.appendChild(el('li', 'tag-chip', tag)));
    panel.appendChild(list);
    panelsEl.appendChild(panel);
  });

  bindTabs(tabsEl, panelsEl);
}

/* 7. Render Featured Live Sites & More Repos */
function renderSites() {
  const gridEl = document.getElementById('sites-grid');
  const reposEl = document.getElementById('more-repos');
  const filterBar = document.getElementById('site-filters');

  if (gridEl && Array.isArray(SITE_CONFIG.featuredSites)) {
    gridEl.innerHTML = '';
    SITE_CONFIG.featuredSites.forEach((site) => {
      const card = el('article', 'glass-card spotlight-surface site-card');
      card.dataset.kind = site.kind || 'site';
      card.setAttribute('data-spotlight', '');

      const media = el('div', 'site-card__media');
      const img = el('img');
      img.src = site.image;
      img.alt = `${site.name} 预览图`;
      img.width = 1280;
      img.height = 800;
      img.loading = 'lazy';
      media.appendChild(img);

      if (site.status) {
        media.appendChild(el('span', 'site-card__badge', site.status));
      }
      card.appendChild(media);

      const body = el('div', 'site-card__body');
      const top = el('div', 'site-card__top');
      top.appendChild(el('span', 'site-card__kind', site.kindLabel));
      const stackWrap = el('div', 'site-card__stack');
      (site.stack || []).forEach((st) => stackWrap.appendChild(el('span', 'stack-pill', st)));
      top.appendChild(stackWrap);
      body.appendChild(top);

      body.appendChild(el('h3', 'site-card__title', site.name));
      body.appendChild(el('p', 'site-card__desc', site.desc));

      const actions = el('div', 'site-card__actions');
      const primary = el('a', 'card-btn card-btn--primary', site.linkText || '打开');
      primary.href = site.url;
      primary.target = '_blank';
      primary.rel = 'noopener noreferrer';
      actions.appendChild(primary);

      if (site.repoUrl) {
        const repoLink = el('a', 'card-btn card-btn--subtle', 'GitHub');
        repoLink.href = site.repoUrl;
        repoLink.target = '_blank';
        repoLink.rel = 'noopener noreferrer';
        actions.appendChild(repoLink);
      }

      body.appendChild(actions);
      card.appendChild(body);
      gridEl.appendChild(card);
    });
  }

  if (reposEl && Array.isArray(SITE_CONFIG.moreRepos)) {
    reposEl.innerHTML = '';
    SITE_CONFIG.moreRepos.forEach((repo) => {
      const li = el('li', 'repo-row');
      li.dataset.kind = repo.kind || 'project';

      const nameWrap = el('div');
      nameWrap.appendChild(el('span', 'repo-row__name', repo.name));
      nameWrap.appendChild(el('span', 'repo-row__tag', repo.kindLabel));
      li.appendChild(nameWrap);

      li.appendChild(el('p', 'repo-row__desc', repo.desc));

      const link = el('a', 'repo-row__link', 'GitHub ↗');
      link.href = repo.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      li.appendChild(link);
      reposEl.appendChild(li);
    });
  }

  if (filterBar) {
    const btns = Array.from(filterBar.querySelectorAll('.filter-pill'));
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const kind = btn.dataset.filter;
        btns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        document.querySelectorAll('#sites-grid .site-card, #more-repos .repo-row').forEach((node) => {
          node.hidden = kind !== 'all' && node.dataset.kind !== kind;
        });
      });
    });
  }
}

/* 8. Render Now & Toolbox */
function renderNowPanels() {
  const tabsEl = document.getElementById('now-tabs');
  const panelsEl = document.getElementById('now-panels');
  const codeEl = document.getElementById('now-code');
  const subEl = document.getElementById('now-subtitle');
  if (!tabsEl || !panelsEl || !Array.isArray(SITE_CONFIG.nowPanels)) return;

  tabsEl.innerHTML = '';
  panelsEl.innerHTML = '';

  SITE_CONFIG.nowPanels.forEach((entry, idx) => {
    const tab = el('button', 'seg-tab', entry.tab);
    tab.type = 'button';
    tab.role = 'tab';
    tab.id = `now-tab-${idx}`;
    tab.setAttribute('aria-controls', `now-panel-${idx}`);
    tab.setAttribute('aria-selected', String(idx === 0));
    if (idx !== 0) tab.tabIndex = -1;
    tabsEl.appendChild(tab);

    const ul = el('ul', 'now-items');
    ul.role = 'tabpanel';
    ul.id = `now-panel-${idx}`;
    ul.setAttribute('aria-labelledby', tab.id);
    if (idx !== 0) ul.hidden = true;

    entry.items.forEach((item) => {
      const li = el('li', 'now-item');
      li.appendChild(el('span', 'now-item__k', item.key));
      li.appendChild(el('span', 'now-item__v', item.value));
      ul.appendChild(li);
    });
    panelsEl.appendChild(ul);
  });

  bindTabs(tabsEl, panelsEl, (idx) => {
    const active = SITE_CONFIG.nowPanels[idx];
    if (codeEl) codeEl.textContent = active.code;
    if (subEl) subEl.textContent = active.subtitle;
  });
}

/* 9. Render Friends */
function renderFriends() {
  const grid = document.getElementById('friends-grid');
  if (!grid || !Array.isArray(SITE_CONFIG.friends)) return;
  grid.innerHTML = '';

  SITE_CONFIG.friends.forEach((f) => {
    const li = el('li', 'glass-card spotlight-surface friend-card');
    li.setAttribute('data-spotlight', '');

    const head = el('div');
    head.appendChild(el('h3', 'friend-card__name', f.name));
    head.appendChild(el('p', 'friend-card__desc', f.desc));
    li.appendChild(head);

    const link = el('a', 'friend-card__link', `${f.linkText || '访问'} ↗`);
    link.href = f.url || '#contact';
    if (/^https?:\/\//.test(link.href)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    li.appendChild(link);
    grid.appendChild(li);
  });
}

/* 10. Render Contacts with all 6 SVG Brand Icons */
function renderContacts() {
  const listEl = document.getElementById('contact-list');
  if (!listEl || !Array.isArray(SITE_CONFIG.contacts)) return;
  listEl.innerHTML = '';

  SITE_CONFIG.contacts.forEach((item) => {
    const li = el('li', 'contact-item');
    const label = el('span', 'contact-item__label');
    const icon = createBrandIcon(item.icon);
    if (icon) label.appendChild(icon);
    label.appendChild(el('span', '', item.label));
    li.appendChild(label);

    const actions = el('div', 'contact-item__actions');
    const link = el('a', 'contact-item__value', item.text);
    link.href = item.href;
    if (item.external || /^https?:\/\//.test(link.href)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    actions.appendChild(link);

    if (item.copyValue) {
      const btn = el('button', 'copy-btn', '复制邮箱');
      btn.type = 'button';
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(item.copyValue).then(() => {
          btn.textContent = '已复制 ✓';
          setTimeout(() => { btn.textContent = '复制邮箱'; }, 1800);
        }).catch(() => {
          btn.textContent = '请手动复制';
        });
      });
      actions.appendChild(btn);
    }

    li.appendChild(actions);
    listEl.appendChild(li);
  });
}

/* 11. Scroll progress bar, blueprint Y ruler, ScrollSpy, and reveal */
function initScrollEffects() {
  const readout = document.getElementById('scroll-readout');
  const navLinks = Array.from(document.querySelectorAll('#nav-links a[data-section]'));
  const sections = navLinks.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);

  function updateScroll() {
    const y = Math.round(window.scrollY);
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    document.documentElement.style.setProperty('--scroll-progress', String(Math.min(1, y / max)));
    if (readout) readout.textContent = `Y ${y} / ${max}`;

    let activeId = sections[0]?.id;
    sections.forEach((sec) => {
      if (sec.getBoundingClientRect().top <= 180) activeId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('is-active', a.dataset.section === activeId);
    });
  }

  window.addEventListener('scroll', updateScroll, { passive: true });
  window.addEventListener('resize', updateScroll, { passive: true });
  updateScroll();

  const reveals = document.querySelectorAll('[data-reveal]');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
  );
  reveals.forEach((n) => io.observe(n));
}

/* 12. Quick Command Palette (⌘K) */
function initCommandPalette() {
  const backdrop = document.getElementById('cmd-backdrop');
  const openBtn = document.getElementById('cmd-open');
  const closeBtn = document.getElementById('cmd-close');
  const input = document.getElementById('cmd-input');
  const listEl = document.getElementById('cmd-list');
  if (!backdrop || !input || !listEl) return;

  const entries = [
    { label: 'AI 与效率流 · 个人简介', hint: '#profile', href: '#profile' },
    { label: '在线站点与开源项目', hint: '#sites', href: '#sites' },
    { label: '近期动态与常用工具', hint: '#now', href: '#now' },
    { label: '友情链接', hint: '#links', href: '#links' },
    { label: '联系方式（含 B站 / X / Telegram）', hint: '#contact', href: '#contact' },
    ...SITE_CONFIG.featuredSites.map((s) => ({
      label: s.name,
      hint: s.kindLabel,
      href: s.url,
      external: true,
    })),
    {
      label: '复制 Gmail：feikntn111@gmail.com',
      hint: 'Copy',
      action: () => navigator.clipboard?.writeText('feikntn111@gmail.com'),
    },
  ];

  function renderList(query = '') {
    const q = query.trim().toLowerCase();
    listEl.innerHTML = '';
    const filtered = entries.filter((item) =>
      !q || item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q)
    );
    filtered.forEach((item) => {
      const li = el('li', 'cmd-item');
      if (item.action) {
        const btn = el('button');
        btn.type = 'button';
        btn.appendChild(el('span', '', item.label));
        btn.appendChild(el('span', 'cmd-item__hint', item.hint));
        btn.addEventListener('click', () => {
          item.action();
          close();
        });
        li.appendChild(btn);
      } else {
        const a = el('a');
        a.href = item.href;
        if (item.external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        }
        a.appendChild(el('span', '', item.label));
        a.appendChild(el('span', 'cmd-item__hint', item.hint));
        a.addEventListener('click', () => close());
        li.appendChild(a);
      }
      listEl.appendChild(li);
    });
  }

  function open() {
    backdrop.hidden = false;
    input.value = '';
    renderList('');
    input.focus();
  }

  function close() {
    backdrop.hidden = true;
  }

  openBtn?.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
  input.addEventListener('input', () => renderList(input.value));
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      backdrop.hidden ? open() : close();
    } else if (e.key === 'Escape' && !backdrop.hidden) {
      close();
    }
  });
}

hydrateBindings();
initThemeToggle();
initTyping();
renderInterests();
renderSites();
renderNowPanels();
renderFriends();
renderContacts();
initKineticSurfaces();
initScrollEffects();
initCommandPalette();
