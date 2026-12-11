const english = document.documentElement.lang === 'en';
const t = (zh, en) => english ? en : zh;
const normalize = (value) => String(value).normalize('NFKC').toLocaleLowerCase();
const words = (value) => normalize(value).trim().split(/\s+/).filter(Boolean);
const initialParams = new URLSearchParams(location.search);
const mobileNavigation = matchMedia('(width < 840px)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const jsonData = (id) => JSON.parse(document.getElementById(id).textContent);
const mailtoHref = email => `mailto:${encodeURIComponent(email).replace('%40', '@')}`;
const siteBase = new URL('../', document.currentScript.src);
const staticConfig = document.getElementById('static-website-config');
const websiteConfig = staticConfig
  ? Promise.resolve(JSON.parse(staticConfig.textContent))
  : fetch(new URL('api/website-config', siteBase), {cache:'no-store', signal:AbortSignal.timeout(8000)})
    .then(response => response.ok ? response.json() : null)
    .catch(() => null);

function setupHeaderScroll() {
  const masthead = document.querySelector('.masthead');
  const responseTime = 110;
  let distance;
  let progress = 0;
  let target = 0;
  let frame = 0;
  let lastFrame = 0;
  let navigationTimer = 0;
  const scrollKeys = new Set(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ']);

  function easeUnit(value) {
    const fraction = Math.max(0, Math.min(1, value));
    return fraction ** 2 * (3 - 2 * fraction);
  }
  function measureDistance() {
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    const collapseDistance = Math.max(280, Math.min(440, innerHeight * .48));
    distance = Math.max(1, Math.min(scrollable, collapseDistance));
  }
  function updateTarget() {
    const fraction = window.scrollY / distance;
    target = reduceMotion.matches ? Number(fraction >= .45) : easeUnit(fraction);
  }
  function paint() {
    const merge = easeUnit(progress / .68);
    masthead.style.setProperty('--header-collapse', progress.toFixed(4));
    masthead.style.setProperty('--header-merge', merge.toFixed(4));
  }
  function settle() {
    cancelAnimationFrame(frame);
    frame = 0;
    progress = target;
    paint();
  }
  function releaseNavigationHold() {
    window.clearTimeout(navigationTimer);
    navigationTimer = 0;
  }
  function holdForNavigation() {
    target = progress;
    settle();
    window.clearTimeout(navigationTimer);
    navigationTimer = window.setTimeout(releaseNavigationHold, 140);
  }
  function animate(now) {
    const elapsed = Math.max(0, now - lastFrame);
    lastFrame = now;
    progress += (target - progress) * (1 - Math.exp(-elapsed / responseTime));
    if (Math.abs(target - progress) < .002) {
      settle();
      return;
    }
    paint();
    frame = requestAnimationFrame(animate);
  }
  function update() {
    if (navigationTimer) {
      // Keep the current header while native anchor or history scrolling settles.
      holdForNavigation();
      return;
    }
    updateTarget();
    if (reduceMotion.matches) {
      if (progress !== target) settle();
    } else if (!frame && progress !== target) {
      lastFrame = performance.now();
      frame = requestAnimationFrame(animate);
    }
  }
  function restore() {
    measureDistance();
    holdForNavigation();
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measureDistance, { passive: true });
  window.addEventListener('pageshow', restore);
  window.addEventListener('hashchange', holdForNavigation);
  window.addEventListener('wheel', releaseNavigationHold, { passive: true });
  window.addEventListener('touchmove', releaseNavigationHold, { passive: true });
  window.addEventListener('keydown', event => {
    if (scrollKeys.has(event.key) && !event.target.closest?.('input, textarea, select, [contenteditable]')) releaseNavigationHold();
  });
  reduceMotion.addEventListener('change', update);
  restore();
  return holdForNavigation;
}

function setupNavigation() {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('site-nav');
  const toggle = header.querySelector('[data-menu-toggle]');
  const backdrop = header.querySelector('.navigation-backdrop');
  const groups = [...nav.querySelectorAll('.nav-group')];

  function isNavigationOpen() {
    return nav.classList.contains('is-open') || groups.some(group => group.open);
  }
  function openGroup(active) {
    for (const group of groups) group.open = group === active;
  }
  function setMobile(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? t('关闭菜单','Close menu') : t('打开菜单','Open menu'));
    backdrop.hidden = !open;
  }
  function dismiss(restoreFocus = false) {
    const open = groups.find(group => group.open);
    const wasMobile = nav.classList.contains('is-open');
    openGroup(null);
    setMobile(false);
    if (restoreFocus) (wasMobile ? toggle : open?.querySelector('summary'))?.focus();
  }
  toggle.addEventListener('click', () => nav.classList.contains('is-open') ? dismiss() : setMobile(true));
  backdrop.addEventListener('click', () => dismiss(true));
  mobileNavigation.addEventListener('change', () => dismiss());
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isNavigationOpen()) return;
    event.preventDefault();
    dismiss(true);
  });
  function dismissOutside(event) {
    if (isNavigationOpen() && !header.contains(event.target)) dismiss();
  }
  document.addEventListener('focusin', dismissOutside);
  document.addEventListener('click', dismissOutside);
  nav.addEventListener('click', (event) => {
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && event.target.closest('a')) dismiss();
  });
  header.querySelectorAll('[data-open], [data-contact-trigger]').forEach(button => button.addEventListener('click', () => dismiss()));

  for (const group of groups) {
    const summary = group.querySelector('summary');
    summary.addEventListener('click', (event) => {
      event.preventDefault();
      openGroup(group.open ? null : group);
    });
  }
}

function setupSectionScroll(holdHeader) {
  const root = document.documentElement;
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href]:not(.skip):not([download])');
    if (!link?.hash || (link.target && link.target !== '_self')) return;
    if (link.origin !== location.origin || link.pathname !== location.pathname || link.search !== location.search) return;
    holdHeader();
    if (reduceMotion.matches) return;
    root.classList.add('scroll-to-section');
    requestAnimationFrame(() => root.classList.remove('scroll-to-section'));
  });
}

function setupDialogs() {
  document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
    document.getElementById(button.dataset.open)?.showModal();
  }));
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      dialog.close();
    });
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  }
}

function setupLabPhotos() {
  const dialog = document.getElementById('lab-photo-dialog');
  if (!dialog) return;

  const title = dialog.querySelector('h2');
  const image = dialog.querySelector('img');
  let opener;

  for (const link of document.querySelectorAll('.lab-equipment-image')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.closest('figure').querySelector('h3').textContent;
      dialog.style.removeProperty('--lab-photo-max-edge');
      const maxEdge = Number(link.dataset.photoMaxEdge);
      if (maxEdge) {
        const thumbnail = link.querySelector('img');
        const {naturalWidth, naturalHeight, clientWidth, clientHeight} = thumbnail;
        const style = getComputedStyle(thumbnail);
        const width = clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        const height = clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
        const ratio = naturalWidth && naturalHeight
          ? Math.min(width / naturalWidth, height / naturalHeight, style.objectFit === 'scale-down' ? 1 : Infinity)
          : 0;
        const minimumEdge = Math.ceil(Math.max(naturalWidth, naturalHeight) * ratio * 1.2);
        dialog.style.setProperty('--lab-photo-max-edge', `clamp(${minimumEdge}px, 82vw, ${maxEdge}px)`);
      }
      image.src = link.href;
      dialog.showModal();
    });
  }

  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
}

function setupContact() {
  const dialog = document.getElementById('contact-dialog');
  const triggers = [...document.querySelectorAll('[data-contact-trigger]')];
  const telephone = dialog.querySelector('.contact-telephone');
  const call = dialog.querySelector('.contact-call');
  const number = telephone.querySelector('bdi');
  const emailAddress = dialog.querySelector('.contact-email');
  const sendMail = dialog.querySelector('.contact-mail');
  const compact = matchMedia('(max-width: 650px)');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  let opener;

  function position() {
    if (!dialog.open || compact.matches) return;
    const {clientWidth, clientHeight} = document.documentElement;
    const anchor = opener?.getBoundingClientRect();
    const {width, height} = dialog.getBoundingClientRect();
    const edge = 16;
    const gap = 10;
    const left = (anchor?.right ?? clientWidth) - width;
    const below = (anchor?.bottom ?? edge) + gap;
    const top = below + height <= clientHeight - edge ? below : (anchor?.top ?? clientHeight) - gap - height;
    dialog.style.setProperty('--contact-left', `${Math.max(edge, Math.min(left, clientWidth - width - edge))}px`);
    dialog.style.setProperty('--contact-top', `${Math.max(edge, Math.min(top, clientHeight - height - edge))}px`);
  }

  function open(trigger) {
    if (dialog.open || (call.hidden && sendMail.hidden)) return;
    opener = trigger?.getClientRects().length ? trigger : menuToggle;
    dialog.showModal();
    position();
  }

  triggers.forEach(trigger => trigger.addEventListener('click', () => open(trigger)));
  dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
  window.addEventListener('resize', position);

  function loadContact(config) {
    if (!config) return;
    const {phone, email} = config;
    if (phone) {
      const domestic = phone[0] !== '+';
      const href = `tel:${domestic ? '+86' : ''}${phone}`;
      telephone.href = href;
      call.href = href;
      number.textContent = domestic
        ? phone.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1 $2 $3')
        : phone.replace(/^\+1(\d{3})(\d{3})(\d{4})$/, '+1 $1 $2 $3');
    } else {
      telephone.removeAttribute('href');
      call.removeAttribute('href');
      number.textContent = '';
    }
    if (email) {
      const href = mailtoHref(email);
      emailAddress.href = href;
      sendMail.href = href;
    } else {
      emailAddress.removeAttribute('href');
      sendMail.removeAttribute('href');
    }
    emailAddress.querySelector('bdi').textContent = email;
    dialog.querySelector('[data-contact-phone]').hidden = call.hidden = !phone;
    dialog.querySelector('[data-contact-email]').hidden = sendMail.hidden = !email;
    const available = Boolean(phone || email);
    if (!available && dialog.open) dialog.close();
    if (available && dialog.open) position();
    triggers.forEach(trigger => { (trigger.closest('.footer-nav li') ?? trigger).hidden = !available; });
    if (available && location.hash === '#contact') {
      open(triggers.find(trigger => trigger.getClientRects().length));
      history.replaceState(null, '', location.pathname + location.search);
    }
  }

  websiteConfig.then(loadContact);
}

function setupSearch() {
  const input = document.getElementById('site-search');
  const resultList = document.querySelector('.site-search-results');
  const status = document.querySelector('.search-status');
  const index = jsonData('search-index').map(item => ({
    ...item, searchText:normalize(item.title + ' ' + item.description + ' ' + item.keywords),
  }));
  input.addEventListener('input', () => {
    const query = words(input.value);
    resultList.replaceChildren();
    if (!query.length) {
      status.textContent = '';
      return;
    }
    const matched = index.filter(item => query.every(term => item.searchText.includes(term)));
    const shown = matched.slice(0, 12);
    status.textContent = shown.length
      ? t(`显示 ${shown.length} / ${matched.length} 项结果`, `Showing ${shown.length} of ${matched.length} results`)
      : t('未找到相关内容。请试试其他关键词。','No matches. Try a different search term.');
    for (const item of shown) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      const description = document.createElement('span');
      a.href = item.href;
      a.textContent = item.title;
      description.textContent = item.description;
      a.append(description);
      li.append(a);
      resultList.append(li);
    }
  });
}

function setupHero() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.hero-slide')];
  const status = hero.querySelector('.hero-status');
  const indicators = [...hero.querySelectorAll('[data-select-slide]')];
  const play = hero.querySelector('[data-play]');
  let index = 0;
  let progress;
  let running = !reduceMotion.matches;
  let pointer = false;
  let focused = false;
  let visible = true;

  function select(next) {
    progress?.cancel();
    progress = undefined;
    slides[index].inert = true;
    slides[index].classList.remove('is-active');
    indicators[index].removeAttribute('aria-current');
    index = (next + slides.length) % slides.length;
    slides[index].inert = false;
    slides[index].classList.add('is-active');
    indicators[index].setAttribute('aria-current', 'true');
    status.textContent = t(`第 ${index + 1} 张，共 ${slides.length} 张`, `Slide ${index + 1} of ${slides.length}`);
    schedule();
  }
  function schedule() {
    const auto = running && !pointer && !focused && visible && !document.hidden;
    status.setAttribute('aria-live', auto ? 'off' : 'polite');
    if (!auto) {
      if (progress?.playState === 'running') progress.pause();
      return;
    }
    if (progress) {
      progress.play();
      return;
    }
    progress = indicators[index].querySelector('i').animate(
      [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
      { duration: 8200, fill: 'both' }
    );
    progress.onfinish = () => select(index + 1);
  }
  function setPlaying(active) {
    running = active;
    play.setAttribute('aria-pressed', String(active));
    play.setAttribute('aria-label', active ? t('暂停轮播','Pause carousel') : t('播放轮播','Play carousel'));
    schedule();
  }
  hero.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => select(index + Number(button.dataset.slide))));
  indicators.forEach(button => button.addEventListener('click', () => select(Number(button.dataset.selectSlide))));
  play.addEventListener('click', () => setPlaying(!running));
  hero.querySelectorAll('.hero-content').forEach(content => {
    content.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { pointer = true; schedule(); } });
    content.addEventListener('pointerleave', () => { pointer = false; schedule(); });
  });
  function updateFocus(target) {
    focused = hero.contains(target) && !play.contains(target);
    schedule();
  }
  hero.addEventListener('focusin', event => updateFocus(event.target));
  hero.addEventListener('focusout', event => updateFocus(event.relatedTarget));
  reduceMotion.addEventListener('change', () => {
    progress?.cancel();
    progress = undefined;
    setPlaying(!reduceMotion.matches);
  });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .35;
    schedule();
  }, { threshold: .35 }).observe(hero);
  setPlaying(running);
}

function setupReveal() {
  if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
  requestAnimationFrame(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('reveal-in');
        observer.unobserve(entry.target);
      }
    }, { threshold: .08 });
    document.querySelectorAll('[data-reveal]').forEach(item => {
      if (item.getBoundingClientRect().top > innerHeight) observer.observe(item);
    });
  });
}

function setupCatalogCombobox(select, template) {
  const combo = template.content.firstElementChild.cloneNode(true);
  const label = select.labels[0];
  const input = combo.querySelector('input');
  const clear = combo.querySelector('.catalog-field-clear');
  const toggle = combo.querySelector('.filter-combo-toggle');
  const menu = combo.querySelector('.filter-combo-menu');
  const list = menu.querySelector('[role=listbox]');
  const empty = menu.querySelector('.filter-combo-empty');
  input.id = select.id + '-search';
  list.id = select.id + '-options';
  input.setAttribute('aria-controls', list.id);
  clear.setAttribute('aria-label', t(`清除${label.textContent}`, `Clear ${label.textContent}`));
  toggle.setAttribute('aria-controls', list.id);
  toggle.setAttribute('aria-label', t(`显示${label.textContent}选项`, `Show options for ${label.textContent}`));
  list.setAttribute('aria-labelledby', label.id);
  label.htmlFor = input.id;
  select.after(combo);
  select.hidden = true;

  let query = select.value ? '' : (initialParams.get(select.name + '-text') || '').trim();
  let editing = false;
  const matchesTerms = (choice, terms) => terms.every(term => choice.searchText.includes(term));

  function commit(value, text = '') {
    query = text;
    select.value = value;
    input.focus({preventScroll:true});
    select.dispatchEvent(new Event('input',{bubbles:true}));
    input.select();
  }

  const choices = Array.from(select.options, (option, index) => {
    const item = document.createElement('li');
    item.id = list.id + '-' + index;
    item.setAttribute('role', 'option');
    item.textContent = option.label;
    item.addEventListener('click', () => commit(option.value));
    const labels = option.dataset.searchLabels || option.label;
    return {item, value:option.value, searchText:normalize(labels + ' ' + option.value)};
  });
  list.append(...choices.map(choice => choice.item));
  let visible = choices;
  let activeIndex = -1;

  function highlight(index) {
    visible[activeIndex]?.item.removeAttribute('data-active');
    activeIndex = index;
    const item = visible[index]?.item;
    if (!item) {
      input.removeAttribute('aria-activedescendant');
      return;
    }
    item.setAttribute('data-active', '');
    input.setAttribute('aria-activedescendant', item.id);
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop;
    if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight;
    }
  }

  function setExpanded(open) {
    menu.hidden = !open;
    input.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-expanded', String(open));
  }

  function show(query = '') {
    const terms = words(query);
    highlight(-1);
    visible = choices.filter(choice => {
      const matches = matchesTerms(choice, terms);
      choice.item.hidden = !matches;
      return matches;
    });
    empty.hidden = visible.length > 0;
    list.scrollTop = 0;
    setExpanded(true);
  }

  function sync() {
    input.value = query || (select.value ? select.selectedOptions[0].label : '');
    clear.hidden = !input.value;
    editing = false;
    highlight(-1);
    setExpanded(false);
    for (const choice of choices) choice.item.setAttribute('aria-selected', String(choice.value === select.value));
  }

  input.addEventListener('focus', () => input.select());
  input.addEventListener('click', () => {
    if (!menu.hidden) return;
    input.select();
    show();
  });
  function edit() {
    editing = true;
    show(input.value);
  }
  input.addEventListener('input', event => {
    clear.hidden = !input.value;
    if (!event.isComposing) edit();
  });
  input.addEventListener('compositionend', edit);
  input.addEventListener('keydown', event => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (menu.hidden) show();
      if (!visible.length) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = activeIndex === -1 && step < 0 ? visible.length - 1 : activeIndex + step;
      highlight(Math.max(0, Math.min(next, visible.length - 1)));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (activeIndex >= 0) commit(visible[activeIndex].value);
      else if (editing) {
        const text = input.value.trim();
        const any = normalize(choices[0].item.textContent);
        commit('', normalize(text) === any ? '' : text);
      } else if (menu.hidden) show();
    } else if (event.key === 'Escape' && !menu.hidden) {
      event.preventDefault();
      sync();
    }
  });
  clear.addEventListener('click', () => commit(''));
  toggle.addEventListener('mousedown', event => event.preventDefault());
  toggle.addEventListener('click', () => {
    input.focus({preventScroll:true});
    if (menu.hidden) {
      input.select();
      show();
    } else sync();
  });
  list.addEventListener('mousedown', event => {
    if (event.target.closest('[role=option]')) event.preventDefault();
  });
  combo.addEventListener('focusout', event => {
    if (!combo.contains(event.relatedTarget)) sync();
  });
  return {
    sync,
    clearQuery() { query = ''; },
    textFilter() {
      if (!query) return null;
      const terms = words(query);
      const matching = choices.filter(choice => choice.value && matchesTerms(choice, terms));
      return {query, optionValues:new Set(matching.map(choice => choice.value))};
    },
  };
}

function setupCatalogue() {
  const form = document.getElementById('product-filters');
  if (!form) return;
  const controls = [...form.elements];
  const filters = new Map(controls.filter(control => control.name).map(control => [control.name, control]));
  const keyword = filters.get('q');
  const materialCodes = new Set([...filters.get('material').options]
    .map(option => option.value).filter(value => /^[a-z]{2,3}$/.test(value)));
  const clearKeyword = form.querySelector('.filter-keyword .catalog-field-clear');
  const moreFilters = form.querySelector('.more-filters');
  const rows = [...document.querySelectorAll('[data-product]')];
  const resultsTitle = document.getElementById('results-title');
  const count = document.querySelector('[data-result-count]');
  const previewLimit = Number(document.getElementById('material-selection').dataset.previewLimit) || Infinity;
  const resultsLink = document.querySelector('[data-results-link]');
  const filterSummary = form.querySelector('[data-filter-summary]');
  const activeFilters = document.querySelector('[data-active-filters]');
  const empty = document.querySelector('[data-no-products]');
  const compareButton = document.querySelector('.compare-open');
  const compareCount = compareButton.querySelector('[data-compare-count]');
  const compareStatus = document.querySelector('[data-compare-status]');
  const compareTable = document.querySelector('#compare-dialog table');
  const compareControls = [...document.querySelectorAll('.product-list [data-compare]')];
  const catalog = Object.fromEntries(jsonData('catalog-data').map(item => [item.id, item]));

  for (const [name, control] of filters) {
    const value = initialParams.get(name) || '';
    if (control.type === 'checkbox') control.checked = value === control.value;
    else {
      control.value = value;
      if (control.type === 'select-one' && control.selectedIndex === -1) control.value = '';
    }
  }
  const comboTemplate = document.getElementById('catalog-combobox');
  const comboboxes = new Map(controls.filter(control => control.type === 'select-one')
    .map(select => [select.name, setupCatalogCombobox(select, comboTemplate)]));
  if (moreFilters) moreFilters.open = controls.some(control => moreFilters.contains(control) && (
    control.type === 'checkbox' ? control.checked : control.value || comboboxes.get(control.name)?.textFilter()
  ));

  function showActiveFilters(values) {
    const items = values.map(({name, label}) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      const mark = document.createElement('span');
      button.type = 'button';
      button.dataset.clearFilter = name;
      button.setAttribute('aria-label', t(`移除筛选：${label}`, `Remove filter: ${label}`));
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = '×';
      button.append(label, mark);
      item.append(button);
      return item;
    });
    activeFilters.replaceChildren(...items);
    filterSummary.hidden = items.length === 0;
  }
  function updateComparison() {
    const selected = compareControls.filter(control => control.checked).map(control => catalog[control.dataset.compare]);
    compareCount.textContent = selected.length;
    compareCount.hidden = selected.length === 0;
    compareButton.disabled = selected.length < 2;
    compareStatus.textContent = selected.length === 3 ? t('已选 3 项，可取消其中一项再添加。','Three options selected. Deselect one before adding another.') : '';
    compareControls.forEach(control => { control.disabled = selected.length >= 3 && !control.checked; });
    const headings = compareTable.tHead;
    const body = compareTable.tBodies[0];
    headings.replaceChildren();
    body.replaceChildren();
    const header = headings.insertRow();
    function heading(row, value, scope) {
      const th = document.createElement('th');
      th.textContent = value;
      th.scope = scope;
      row.append(th);
      return th;
    }
    heading(header, t('选型项目','Selection criteria'), 'col');
    for (const item of selected) {
      const a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.name;
      heading(header, '', 'col').append(a);
    }
    const fields = [
      ['code', t('编号','Code')], ['category', t('类别','Category')], ['material', t('基材','Material')],
      ['process', t('加工方式','Processing method')], ['use', t('应用','Application')],
      ['property', t('性能方向','Selection property')], ['adhesion',t('粘性','Adhesion')],
    ];
    for (const [key, label] of fields) {
      if (key === 'code' && selected.every(item => !item.code)) continue;
      const row = body.insertRow();
      heading(row, label, 'row');
      for (const item of selected) row.insertCell().textContent = item[key] || '—';
    }
  }
  function filter(updateUrl = true) {
    clearKeyword.hidden = !keyword.value;
    const formValues = [];
    for (const [name, control] of filters) {
      const combo = comboboxes.get(name);
      combo?.sync();
      const text = combo?.textFilter();
      if (text) {
        formValues.push({name, parameter:name + '-text', value:text.query, label:text.query, optionValues:text.optionValues});
        continue;
      }
      if (!control.value.trim() || (control.type === 'checkbox' && !control.checked)) continue;
      const value = control.value.trim();
      const label = control.type === 'select-one' ? control.selectedOptions[0].label
        : control.type === 'checkbox' ? control.labels[0].textContent.trim() : value;
      formValues.push({name, parameter:name, value, label});
    }
    let matches = 0;
    for (const row of rows) {
      const isMatch = formValues.every(({name,value,optionValues}) => {
        if (name === 'q') {
          const searchText = normalize(row.dataset.q);
          return words(value).every(term => materialCodes.has(term) ? row.dataset.material === term : searchText.includes(term));
        }
        const rowValues = row.dataset[name].split(' ');
        return optionValues ? rowValues.some(option => optionValues.has(option)) : rowValues.includes(value);
      });
      const control = row.querySelector('[data-compare]');
      if (isMatch && control) matches++;
      row.hidden = !isMatch || Boolean(control && matches > previewLimit);
      if (row.hidden && control) control.checked = false;
    }
    const shortened = matches > previewLimit;
    empty.hidden = matches > 0;
    count.textContent = shortened
      ? t(`显示 ${previewLimit} 项，共 ${matches} 项`, `Showing ${previewLimit} of ${matches}`)
      : t(`${matches} 项`, `${matches} ${matches === 1 ? 'option' : 'options'}`);
    showActiveFilters(formValues);
    updateComparison();
    const search = new URLSearchParams(formValues.map(({parameter,value}) => [parameter,value])).toString();
    if (resultsLink) {
      const destination = new URL(resultsLink.href);
      destination.search = search;
      resultsLink.href = destination.href;
      resultsLink.hidden = Number.isFinite(previewLimit) && !shortened;
    }
    if (updateUrl) {
      const url = new URL(location.href);
      url.search = search;
      try { history.replaceState(null, '', url); } catch {
        // Some file viewers disallow history updates. Filters remain usable.
      }
    }
  }
  form.addEventListener('input', event => {
    if (filters.get(event.target.name) === event.target) filter();
  });
  clearKeyword.addEventListener('click', () => {
    keyword.value = '';
    keyword.focus({preventScroll:true});
    filter();
  });
  form.addEventListener('submit', event => { event.preventDefault(); filter(); });
  form.addEventListener('reset', () => {
    for (const combo of comboboxes.values()) combo.clearQuery();
    const trigger = document.activeElement;
    const restoreFocus = trigger?.matches('.catalog-reset, [data-no-products] button');
    requestAnimationFrame(() => {
      filter();
      if (restoreFocus && [trigger, document.body].includes(document.activeElement)) keyword.focus({preventScroll:true});
    });
  });
  activeFilters.addEventListener('click', event => {
    const button = event.target.closest('[data-clear-filter]');
    if (!button) return;
    const control = filters.get(button.dataset.clearFilter);
    const index = [...activeFilters.children].indexOf(button.parentElement);
    const restoreFocus = document.activeElement === button;
    if (control.type === 'checkbox') control.checked = false;
    else control.value = '';
    comboboxes.get(control.name)?.clearQuery();
    filter();
    if (restoreFocus) {
      const remaining = activeFilters.children[Math.min(index, activeFilters.children.length - 1)];
      (remaining?.firstElementChild || resultsTitle).focus({preventScroll:true});
    }
  });
  for (const control of compareControls) control.addEventListener('change', updateComparison);
  filter(false);
}

function setupDisclosures() {
  const buttons = [...document.querySelectorAll('.disclosure-toggle')];
  const sectionSelector = '.manufacturing-overview-section, .manufacturing-resource';
  const hasLinkedSections = document.querySelector(sectionSelector);
  if (!buttons.length && !hasLinkedSections) return;
  const compact = matchMedia('(max-width: 760px)');
  const disclosures = buttons.map(button => ({
    button,
    label: button.previousElementSibling,
    panel: document.getElementById(button.getAttribute('aria-controls')),
    always: button.closest('[data-disclosure]').dataset.disclosure === 'always',
  }));
  function updateLayout() {
    for (const {button, label, panel, always} of disclosures) {
      const collapsible = always || compact.matches;
      button.hidden = !collapsible;
      label.hidden = collapsible;
      panel.hidden = collapsible && button.getAttribute('aria-expanded') !== 'true';
    }
  }
  for (const {button, panel} of disclosures) {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') !== 'true';
      button.setAttribute('aria-expanded', String(expanded));
      panel.hidden = !expanded;
    });
  }
  function revealLinkedDisclosure() {
    const target = document.getElementById(location.hash.slice(1));
    const section = target?.closest(sectionSelector)
      ?? target?.closest('.manufacturing-stage')?.querySelector('.manufacturing-overview-section');
    const linked = section && disclosures.find(({button,panel}) => panel.contains(target) || button.closest('[data-disclosure]') === target);
    const needsScroll = section && (!section.open || linked?.panel.hidden);
    if (section) section.open = true;
    linked?.button.setAttribute('aria-expanded','true');
    updateLayout();
    if (needsScroll) requestAnimationFrame(() => target.scrollIntoView());
  }
  compact.addEventListener('change', updateLayout);
  window.addEventListener('hashchange', revealLinkedDisclosure);
  if (hasLinkedSections) {
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (link?.hash && link.hash === location.hash) revealLinkedDisclosure();
    });
  }
  revealLinkedDisclosure();
}

function setupJobs() {
  const search = document.getElementById('career-search');
  if (!search) return;
  const keyword = search.elements.q;
  const clear = search.querySelector('[data-job-clear]');
  const results = document.getElementById('roles');
  const resultsTitle = document.getElementById('career-results-title');
  const count = results.querySelector('[data-job-count]');
  const empty = results.querySelector('[data-job-empty]');
  const areas = [...results.querySelectorAll('.career-area')].map(button => ({
    button,
    panel: document.getElementById(button.getAttribute('aria-controls')),
  }));
  const jobs = [...results.querySelectorAll('[data-job]')];
  const searchable = jobs.map(job => {
    const area = document.getElementById(job.closest('.career-panel').getAttribute('aria-labelledby'));
    const category = area.querySelector('.career-area-name').textContent;
    const discipline = job.closest('.career-discipline').querySelector('h3').textContent;
    const title = job.querySelector('.job-summary').textContent;
    const details = [...job.querySelectorAll('.job-detail li')].map(item => item.textContent);
    return [job, normalize([category, discipline, title, ...details, job.dataset.jobKeywords].join(' '))];
  });
  let hadQuery = false;

  function setExpanded(area, expanded) {
    area.button.setAttribute('aria-expanded', String(expanded));
    area.panel.hidden = !expanded;
  }

  for (const area of areas) {
    setExpanded(area, false);
    area.button.addEventListener('click', () => {
      const expand = area.panel.hidden;
      for (const entry of areas) setExpanded(entry, entry === area && expand);
    });
  }

  function updateResults() {
    const terms = words(keyword.value);
    const hasQuery = terms.length > 0;
    let matches = 0;
    for (const [job, text] of searchable) {
      const visible = terms.every(term => text.includes(term));
      job.hidden = !visible;
      matches += Number(visible);
    }
    for (const area of areas) {
      const hasMatches = Boolean(area.panel.querySelector('[data-job]:not([hidden])'));
      area.button.hidden = !hasMatches;
      if (hasQuery || hadQuery) setExpanded(area, hasQuery && hasMatches);
      for (const group of area.panel.querySelectorAll('.career-discipline')) {
        group.hidden = !group.querySelector('[data-job]:not([hidden])');
      }
    }
    hadQuery = hasQuery;
    clear.hidden = !keyword.value;
    empty.hidden = matches > 0;
    const summary = hasQuery
      ? t(`找到 ${matches} 个匹配岗位`, `${matches} matching ${matches === 1 ? 'role' : 'roles'}`)
      : '';
    if (count.textContent !== summary) count.textContent = summary;
  }

  keyword.addEventListener('input', event => { if (!event.isComposing) updateResults(); });
  keyword.addEventListener('compositionend', updateResults);
  search.addEventListener('submit', event => {
    event.preventDefault();
    updateResults();
    resultsTitle.focus({preventScroll:true});
    results.scrollIntoView({behavior:reduceMotion.matches?'instant':'smooth'});
  });
  clear.addEventListener('click', () => {
    keyword.value = '';
    keyword.focus();
    updateResults();
  });
  empty.querySelector('[data-job-reset]').addEventListener('click', () => {
    keyword.value = '';
    resultsTitle.focus({preventScroll:true});
    updateResults();
  });
  search.hidden = false;
  updateResults();

  function showTarget() {
    const targetId = location.hash.slice(1);
    const target = jobs.find(job => job.id === targetId);
    const panelId = target?.closest('.career-panel')?.id ?? targetId;
    const area = areas.find(entry => entry.panel.id === panelId);
    if (!area) return;
    keyword.value = '';
    updateResults();
    for (const entry of areas) setExpanded(entry, entry === area);
    if (target) target.open = true;
    (target ?? area.button).scrollIntoView({behavior:'instant', block:'start'});
  }
  window.addEventListener('hashchange', showTarget);
  showTarget();
}

function isResumePhoneNumber(value) {
  const number = value.normalize('NFKC').replace(/[\s()-]/g, '').replace(/^00/, '+');
  if (number.startsWith('+86')) {
    const national = number.slice(3);
    return /^1[3-9]\d{9}$/.test(national) || /^0?(?:10|2\d|[3-9]\d{2})[2-9]\d{6,7}$/.test(national);
  }
  if (number.startsWith('+')) return /^\+[1-9]\d{6,14}$/.test(number);
  return /^1[3-9]\d{9}$/.test(number) || /^(?:0(?:10|2\d|[3-9]\d{2}))?[2-9]\d{6,7}$/.test(number);
}

function setResumeFieldError(field, error, message) {
  field.setCustomValidity(message);
  field.setAttribute('aria-invalid', String(Boolean(message)));
  if (error.textContent !== message) error.textContent = message;
}

function setupResumeContactField(form, field, {emptyMessage, formatMessage, isValid}) {
  const error = document.getElementById(field.getAttribute('aria-describedby'));

  function validate() {
    let message = '';
    if (!field.value.trim()) message = emptyMessage;
    else if (!isValid(field)) message = formatMessage;
    setResumeFieldError(field, error, message);
    return !message;
  }

  field.addEventListener('blur', () => {
    if (field.value || error.textContent) validate();
  });
  field.addEventListener('input', () => {
    if (error.textContent) validate();
  });
  field.addEventListener('invalid', event => {
    event.preventDefault();
    validate();
    if (form.querySelector('input:invalid, select:invalid, textarea:invalid') === field) field.focus();
  });
  form.addEventListener('reset', () => setResumeFieldError(field, error, ''));

  return function validateForSubmit() {
    if (validate()) return true;
    field.focus();
    return false;
  };
}

function setupResumeAttachmentDrop(panel, attachment, onDrop) {
  panel.addEventListener('dragover', event => {
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = attachment.disabled ? 'none' : 'copy';
    panel.classList.toggle('is-dragging', !attachment.disabled);
  });
  panel.addEventListener('dragleave', event => {
    if (!panel.contains(event.relatedTarget)) panel.classList.remove('is-dragging');
  });
  panel.addEventListener('drop', event => {
    panel.classList.remove('is-dragging');
    if (!event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    if (attachment.disabled) return;
    const {files} = event.dataTransfer;
    if (files.length) onDrop(files);
  });
}

function validateResumeDateRange(range) {
  const [start, end] = range.querySelectorAll('input');
  const error = range.querySelector('.resume-field-error');
  const reversed = start.value && end.value &&
    Number(end.value.replace('-', '')) < Number(start.value.replace('-', ''));
  const message = reversed ? t('结束月份不能早于开始月份。','The end month cannot be before the start month.') : '';
  setResumeFieldError(end, error, message);
  return reversed ? end : null;
}

function setupResumeManual(form, panel) {
  const manualError = panel.querySelector('#resume-manual-error');
  for (const section of panel.querySelectorAll('.resume-record-section')) {
    const list = section.querySelector('.resume-record-list');
    const template = section.querySelector('template');
    const title = section.querySelector('legend').textContent.trim();
    let nextRecord = 2;
    list.addEventListener('click', event => {
      if (!event.target.closest('[data-add-resume-record]')) return;
      const record = template.content.firstElementChild.cloneNode(true);
      const fields = record.querySelectorAll('input, select, textarea');
      const error = record.querySelector('.resume-field-error');
      error.id += '-' + nextRecord;
      record.querySelector('input[aria-describedby]').setAttribute('aria-describedby', error.id);
      for (const field of fields) field.name += '-' + nextRecord;
      record.setAttribute('aria-label', `${title} ${nextRecord}`);
      nextRecord += 1;
      list.append(record);
      fields[0].focus();
    });
    list.addEventListener('click', event => {
      const remove = event.target.closest('[data-remove-resume-record]');
      if (!remove) return;
      remove.closest('[data-resume-extra]').remove();
      list.lastElementChild.querySelector('[data-add-resume-record]').focus();
    });
    form.addEventListener('reset', () => {
      for (const record of list.querySelectorAll('[data-resume-extra]')) record.remove();
      nextRecord = 2;
    });
  }

  panel.addEventListener('input', event => {
    manualError.textContent = '';
    if (event.target.matches('input[type=month]')) validateResumeDateRange(event.target.closest('.resume-date-range'));
  });
  panel.addEventListener('invalid', event => {
    const field = event.target;
    if (!field.matches('input[type=month]') || !field.validity.customError) return;
    event.preventDefault();
    if (form.querySelector('input:invalid, select:invalid, textarea:invalid') === field) field.focus();
  }, true);
  form.addEventListener('reset', () => {
    for (const range of panel.querySelectorAll('.resume-date-range')) {
      setResumeFieldError(range.querySelector('input[aria-describedby]'), range.querySelector('.resume-field-error'), '');
    }
  });

  return function validateManual() {
    if (panel.disabled) return true;
    const fields = [...panel.querySelectorAll('input, select, textarea')];
    if (!fields.some(field => field.value.trim())) {
      manualError.textContent = t('请至少填写一项简历内容。','Fill in at least one résumé field.');
      fields[0].focus();
      return false;
    }
    for (const range of panel.querySelectorAll('.resume-date-range')) {
      const invalid = validateResumeDateRange(range);
      if (invalid) {
        invalid.focus();
        return false;
      }
    }
    return true;
  };
}

function setupResume() {
  const form = document.getElementById('resume-form');
  if (!form) return;
  const notice = document.getElementById('resume-notice');
  const status = form.querySelector('.resume-status');
  const submit = form.querySelector('button[type=submit]');
  let available = false;
  let sending = false;
  const role = form.elements.role;
  const name = form.elements.name;
  const attachment = form.elements.attachment;
  const attachmentError = document.getElementById('resume-attachment-error');
  const attachmentName = document.getElementById('resume-file-name');
  const attachmentPicker = form.querySelector('[data-choose-label]');
  const methods = form.elements.resumeMethod;
  const attachmentPanel = form.querySelector('.resume-attachment');
  const filePanel = attachmentPanel.querySelector('.resume-file-panel');
  const manualPanel = form.querySelector('.resume-manual');
  const manualError = document.getElementById('resume-manual-error');
  const validateManual = setupResumeManual(form, manualPanel);
  const removeAttachment = form.querySelector('[data-remove-attachment]');
  const selectedRole = initialParams.get('role');
  if ([...role.options].some(option => option.value === selectedRole)) role.value = selectedRole;
  const requestedMethod = initialParams.get('method');
  const matchingMethod = [...methods].find(method => method.value === requestedMethod);
  if (matchingMethod) matchingMethod.checked = true;

  const validateEmail = setupResumeContactField(form, form.elements.email, {
    emptyMessage: t('请输入电子邮箱。','Enter your email address.'),
    formatMessage: t('请输入有效的电子邮箱地址。','Enter a valid email address.'),
    isValid(field) {
      const [local, domain] = field.value.split('@');
      return !field.validity.typeMismatch && domain?.includes('.') &&
        !local.startsWith('.') && !local.endsWith('.') && !local.includes('..');
    },
  });
  const validatePhone = setupResumeContactField(form, form.elements.phone, {
    emptyMessage: t('请输入联系电话。','Enter your phone number.'),
    formatMessage: t('请输入有效的手机号或带区号的座机号。','Enter a valid mobile or landline number. Include a country code for numbers outside mainland China.'),
    isValid: field => isResumePhoneNumber(field.value),
  });

  function updateMethod() {
    const manual = methods.value === 'manual';
    attachmentPanel.hidden = manual;
    manualPanel.hidden = !manual;
    attachment.disabled = manual;
    manualPanel.disabled = !manual;
    manualError.textContent = '';
    clearFeedback();
  }

  function clearFeedback() {
    if (!available || sending) return;
    status.textContent = '';
    delete status.dataset.state;
    submit.disabled = false;
  }

  function updateAttachment() {
    const file = attachment.files[0];
    let message = '';
    if (file && !/\.(pdf|docx?)$/i.test(file.name)) {
      message = t('请选择 PDF、DOC 或 DOCX 文件。','Choose a PDF, DOC or DOCX file.');
    } else if (file && file.size === 0) {
      message = t('附件为空，请选择其他文件。','This file is empty. Choose another file.');
    } else if (file && file.size > 5 * 1024 * 1024) {
      message = t('简历附件不能超过 5 MB。','The résumé file must be 5 MB or smaller.');
    }
    setResumeFieldError(attachment, attachmentError, message);
    attachmentName.textContent = file?.name ?? '';
    attachmentName.title = attachmentName.textContent;
    attachmentPicker.textContent = file ? attachmentPicker.dataset.replaceLabel : attachmentPicker.dataset.chooseLabel;
    filePanel.classList.toggle('has-file', Boolean(file));
    removeAttachment.hidden = !file;
    clearFeedback();
  }

  for (const method of methods) method.addEventListener('change', updateMethod);
  attachment.addEventListener('change', updateAttachment);
  setupResumeAttachmentDrop(filePanel, attachment, files => {
    if (files.length !== 1) {
      setResumeFieldError(attachment, attachmentError, t('请一次添加一份简历。','Add one résumé at a time.'));
      clearFeedback();
      return;
    }
    attachment.files = files;
    updateAttachment();
  });
  attachment.addEventListener('invalid', event => {
    if (!attachment.validity.customError) return;
    event.preventDefault();
    if (form.querySelector('input:invalid, select:invalid, textarea:invalid') === attachment) attachment.focus();
  });
  removeAttachment.addEventListener('click', () => {
    attachment.value = '';
    updateAttachment();
    attachment.focus();
  });
  form.addEventListener('input', clearFeedback);
  name.addEventListener('input', () => name.setCustomValidity(''));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!available || sending || submit.disabled) return;
    if (!validateEmail() || !validatePhone()) return;
    if (!name.value.trim()) {
      name.setCustomValidity(t('请输入姓名。','Enter your name.'));
      name.reportValidity();
      return;
    }
    if (!validateManual()) return;
    const payload = new FormData(form);
    sending = submit.disabled = true;
    delete status.dataset.state;
    status.textContent = t('正在投递简历…','Submitting your application…');
    try {
      const response = await fetch(new URL('api/website-resume', siteBase), {
        method:'POST', body:payload, signal:AbortSignal.timeout(45000),
      });
      const result = await response.json();
      if (response.ok && result.ok) {
        status.dataset.state = 'success';
        status.textContent = t('简历已提交','Your application has been submitted');
        status.focus({preventScroll:true});
      } else {
        status.dataset.state = 'error';
        status.textContent = response.status === 429
          ? t('投递请求较多，请稍后重试。','Too many submissions. Please try again later.')
          : response.status === 400
            ? t('请检查填写内容和日期后重新投递。','Check your details and dates and submit again.')
            : t('暂未确认投递成功，填写内容已保留。请稍后重试。','We could not confirm delivery. Your entries are saved on this page. Please try again later.');
        if (methods.value === 'attachment' && (result.error === 'size' || result.error === 'file')) {
          const message = result.error === 'size'
            ? t('简历附件不能超过 5 MB。','The résumé file must be 5 MB or smaller.')
            : t('文件格式无法识别，请重新选择 PDF 或 Word 简历。','Choose a valid PDF or Word résumé.');
          setResumeFieldError(attachment, attachmentError, message);
          status.textContent = '';
          attachment.focus();
        }
      }
    } catch {
      status.dataset.state = 'error';
      status.textContent = t('暂未确认投递成功，填写内容已保留。请稍后重试。','We could not confirm delivery. Your entries are saved on this page. Please try again later.');
    } finally {
      sending = false;
      submit.disabled = status.dataset.state === 'success';
    }
  });
  updateMethod();
  updateAttachment();
  form.hidden = false;
  websiteConfig.then(config => {
    if (!config?.resumeEnabled) {
      if (notice) {
        const emailLine = notice.querySelector('.resume-notice-email');
        const emailLink = emailLine.querySelector('a');
        if (config?.email) {
          emailLink.href = mailtoHref(config.email);
          emailLink.textContent = config.email;
          emailLine.hidden = false;
        }
        notice.hidden = false;
      } else {
        // Keep the email available if an older résumé page is still cached.
        status.textContent = t('在线投递暂未开放。','Online applications are currently closed.');
        if (config?.email) {
          const emailLink = document.createElement('a');
          emailLink.href = mailtoHref(config.email);
          emailLink.textContent = config.email;
          status.append(' ', emailLink);
        }
      }
      return;
    }
    available = true;
    submit.disabled = false;
  });
}

document.querySelector('[data-locale]').addEventListener('click', event => {
  const link = event.currentTarget;
  const url = new URL(link.href);
  url.search = location.search;
  url.hash = location.hash;
  link.href = url.href;
});
const holdHeaderForNavigation = setupHeaderScroll();
setupNavigation();
setupSectionScroll(holdHeaderForNavigation);
setupDialogs();
setupLabPhotos();
setupContact();
setupSearch();
setupHero();
setupReveal();
setupCatalogue();
setupDisclosures();
setupJobs();
setupResume();
