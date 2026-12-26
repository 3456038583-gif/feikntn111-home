import { SITE_CONFIG } from './site.config.js';

function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function hydrateSimpleBindings() {
  if (SITE_CONFIG.title) {
    document.title = SITE_CONFIG.title;
  }

  const map = {
    brandMain: SITE_CONFIG.brandMain,
    brandSub: SITE_CONFIG.brandSub,
    heroTitle: SITE_CONFIG.heroTitle,
    heroLead: SITE_CONFIG.heroLead,
    primaryCta: SITE_CONFIG.primaryCta,
    secondaryCta: SITE_CONFIG.secondaryCta,
    heroYear: SITE_CONFIG.heroYear,
    heroNowTitle: SITE_CONFIG.heroNowTitle,
    heroNowDesc: SITE_CONFIG.heroNowDesc,
    heroLocation: SITE_CONFIG.heroLocation,
    heroHandle: SITE_CONFIG.heroHandle,
    photoCaption: SITE_CONFIG.profilePhoto?.caption,
    bioLine2: SITE_CONFIG.bio?.line2,
    footerStatement: SITE_CONFIG.footerStatement,
  };

  Object.entries(map).forEach(([key, value]) => {
    if (!value) return;
    document.querySelectorAll(`[data-bind="${key}"]`).forEach((node) => {
      node.textContent = value;
    });
  });

  if (SITE_CONFIG.bio) {
    const citySlot = document.querySelector('[data-fill="city"]');
    const idSlot = document.querySelector('[data-fill="identity"]');
    if (citySlot && SITE_CONFIG.bio.city) citySlot.textContent = SITE_CONFIG.bio.city;
    if (idSlot && SITE_CONFIG.bio.identity) idSlot.textContent = SITE_CONFIG.bio.identity;
  }

  if (SITE_CONFIG.profilePhoto?.src && typeof window.hallmarkSlots === 'function') {
    window.hallmarkSlots({
      profile: {
        src: SITE_CONFIG.profilePhoto.src,
        alt: SITE_CONFIG.profilePhoto.alt || '',
      },
    });
  }
}

function bindTabs(tablistSelector, panelContainerSelector) {
  const tablist = document.querySelector(tablistSelector);
  const panelContainer = document.querySelector(panelContainerSelector);
  if (!tablist || !panelContainer) return;

  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = Array.from(panelContainer.querySelectorAll('[role="tabpanel"]'));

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
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index, false));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        activate((index + 1) % tabs.length, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        activate((index - 1 + tabs.length) % tabs.length, true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        activate(0, true);
      } else if (e.key === 'End') {
        e.preventDefault();
        activate(tabs.length - 1, true);
      }
    });
  });
}

function renderInterests() {
  const tabsEl = document.getElementById('specimen-tabs');
  const panelsEl = document.getElementById('specimen-panels');
  if (!tabsEl || !panelsEl || !Array.isArray(SITE_CONFIG.interests)) return;

  tabsEl.innerHTML = '';
  panelsEl.innerHTML = '';

  SITE_CONFIG.interests.forEach((group, idx) => {
    const tab = createEl('button', 'specimen__tab', group.category);
    tab.type = 'button';
    tab.role = 'tab';
    tab.id = `spec-tab-${idx}`;
    tab.setAttribute('aria-controls', `spec-panel-${idx}`);
    tab.setAttribute('aria-selected', String(idx === 0));
    if (idx !== 0) tab.tabIndex = -1;
    tabsEl.appendChild(tab);

    const panel = createEl('div', 'specimen__panel');
    panel.role = 'tabpanel';
    panel.id = `spec-panel-${idx}`;
    panel.setAttribute('aria-labelledby', tab.id);
    if (idx !== 0) panel.hidden = true;

    panel.appendChild(createEl('p', 'specimen__summary', group.summary));
    const list = createEl('ul', 'specimen__tags');
    group.tags.forEach((tagText) => {
      list.appendChild(createEl('li', '', tagText));
    });
    panel.appendChild(list);
    panelsEl.appendChild(panel);
  });

  bindTabs('#specimen-tabs', '#specimen-panels');
}

function renderSites() {
  const listEl = document.getElementById('sites-list');
  const filterBar = document.getElementById('site-filters');
  if (!listEl || !Array.isArray(SITE_CONFIG.sites)) return;

  listEl.innerHTML = '';
  SITE_CONFIG.sites.forEach((site) => {
    const li = createEl('li', 'site-row');
    li.dataset.kind = site.kind || 'site';

    li.appendChild(createEl('h3', 'site-row__name', site.name));
    li.appendChild(createEl('span', 'site-row__kind', site.kindLabel || '站点'));
    li.appendChild(createEl('p', 'site-row__desc', site.desc));

    const link = createEl('a', 'site-row__link', site.linkText || '访问链接');
    link.href = site.url || '#contact';
    if (/^https?:\/\//.test(link.href)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    li.appendChild(link);
    listEl.appendChild(li);
  });

  if (!filterBar) return;
  const buttons = Array.from(filterBar.querySelectorAll('.filter-btn'));
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      listEl.querySelectorAll('.site-row').forEach((row) => {
        row.hidden = target !== 'all' && row.dataset.kind !== target;
      });
    });
  });
}

function renderNowPanels() {
  const tabsEl = document.getElementById('now-tabs');
  const panelsEl = document.getElementById('now-panels');
  if (!tabsEl || !panelsEl || !Array.isArray(SITE_CONFIG.nowPanels)) return;

  tabsEl.innerHTML = '';
  panelsEl.innerHTML = '';

  SITE_CONFIG.nowPanels.forEach((entry, idx) => {
    const tab = createEl('button', 'field-tab', entry.tab);
    tab.type = 'button';
    tab.role = 'tab';
    tab.id = `now-tab-${idx}`;
    tab.setAttribute('aria-controls', `now-panel-${idx}`);
    tab.setAttribute('aria-selected', String(idx === 0));
    if (idx !== 0) tab.tabIndex = -1;
    tabsEl.appendChild(tab);

    const panel = createEl('div');
    panel.role = 'tabpanel';
    panel.id = `now-panel-${idx}`;
    panel.setAttribute('aria-labelledby', tab.id);
    if (idx !== 0) panel.hidden = true;

    panel.appendChild(createEl('div', 'field-band__display num', entry.display));
    const list = createEl('ul', 'field-list');
    entry.items.forEach((item) => {
      const li = createEl('li');
      li.appendChild(createEl('span', 'field-list__k', item.key));
      li.appendChild(createEl('span', 'field-list__v', item.value));
      list.appendChild(li);
    });
    panel.appendChild(list);
    panelsEl.appendChild(panel);
  });

  bindTabs('#now-tabs', '#now-panels');
}

function renderFriends() {
  const gridEl = document.getElementById('friends-grid');
  if (!gridEl || !Array.isArray(SITE_CONFIG.friends)) return;

  gridEl.innerHTML = '';
  SITE_CONFIG.friends.forEach((friend) => {
    const li = createEl('li', 'friend-well');
    const head = createEl('div', 'friend-well__head');
    head.appendChild(createEl('h3', 'friend-well__name', friend.name));
    head.appendChild(createEl('p', 'friend-well__desc', friend.desc));
    li.appendChild(head);

    const link = createEl('a', 'friend-well__link', friend.linkText || '访问主页');
    link.href = friend.url || '#contact';
    if (/^https?:\/\//.test(link.href)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    li.appendChild(link);
    gridEl.appendChild(li);
  });
}

function renderContacts() {
  const listEl = document.getElementById('contact-list');
  if (!listEl || !Array.isArray(SITE_CONFIG.contacts)) return;

  listEl.innerHTML = '';
  SITE_CONFIG.contacts.forEach((item) => {
    const li = createEl('li', 'contact-item');
    li.appendChild(createEl('span', 'contact-item__label', item.label));

    const actions = createEl('div', 'contact-item__actions');
    const link = createEl('a', 'contact-item__value', item.text);
    link.href = item.href || '#contact';
    if (item.external || /^https?:\/\//.test(link.href)) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    actions.appendChild(link);

    if (item.copyValue) {
      const copyBtn = createEl('button', 'copy-btn', '复制邮箱');
      copyBtn.type = 'button';
      copyBtn.addEventListener('click', () => {
        navigator.clipboard?.writeText(item.copyValue).then(() => {
          copyBtn.textContent = '已复制';
          setTimeout(() => {
            copyBtn.textContent = '复制邮箱';
          }, 1800);
        }).catch(() => {
          copyBtn.textContent = '请手动复制';
        });
      });
      actions.appendChild(copyBtn);
    }

    li.appendChild(actions);
    listEl.appendChild(li);
  });
}

hydrateSimpleBindings();
renderInterests();
renderSites();
renderNowPanels();
renderFriends();
renderContacts();
