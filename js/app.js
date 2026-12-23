'use strict';
(() => {
  const $ = (selector) => document.querySelector(selector);
  const features = window.AlbumFeatures || { videos: false, holds: false };
  const categories = ['all', 'Party', 'People', 'Group', 'Scenes', ...(features.videos ? ['Videos'] : []), '未分類'];
  const I=window.AlbumI18n, t=(key,vars)=>I.t(key,vars); const labels = new Proxy({ all: 'すべて', Party: 'Party / 交流', People: 'People / 人物', Group: 'Group / 集合', Scenes: 'Scenes / 風景', Videos: 'Videos / 動画', 未分類: '未分類' },{get:(obj,key)=>t(obj[key])});
  const priority = { Party: 0, People: 1, Group: 2, Scenes: 3, 未分類: 4, Videos: 5 };
  let album = null, items = [], category = 'all', chosenDate = 'all', includeHolds = false;
  let viewerItems = [], viewerIndex = 0, priorFocus = null, touchX = null;
  const state = window.albumState = { loaded: false, visibleCount: 0, date: 'all', category: 'all', error: null };
  const dayFormat = () => new Intl.DateTimeFormat(I.locale, { month: 'long', day: 'numeric', weekday: 'short', timeZone: 'UTC' });
  const shortDate = date => /^\d{4}-\d{2}-\d{2}$/.test(date||'') ? new Intl.DateTimeFormat(I.locale,{month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z')) : t('日付不明');
  const longDate = (date) => /^\d{4}-\d{2}-\d{2}$/.test(date || '') ? dayFormat().format(new Date(`${date}T12:00:00Z`)) : t('日付不明');
  const isPhoto = (item) => item.type === 'photo';
  const isPublished = (item) => item && (features.videos || item.type === 'photo') && (features.holds || item.status !== 'hold') && item.published !== false && !(album?.visibility?.excludedItemIds || []).includes(item.id) && item.date >= (album?.period?.start || '2026-08-27') && item.date <= (album?.period?.end || '2026-09-10');
  const normalCategory = (item) => item.type === 'video' ? 'Videos' : categories.includes(item.category) ? item.category : '未分類';
  const safePath = (value) => typeof value === 'string' && value && !/^(?:[a-z]+:|\/\/|\/)/i.test(value) && !value.split('/').includes('..') ? value : '';
  function element(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function thumbnail(item, eager = false) {
    const path = safePath(item.thumbnail) || (isPhoto(item) ? safePath(item.src) : '');
    if (!path) return element('div', 'image-empty', isPhoto(item) ? t('写真') : t('動画'));
    const image = element('img'); image.src = path; image.alt = `${longDate(item.date)} ${labels[normalCategory(item)]}`;
    image.loading = eager ? 'eager' : 'lazy'; image.decoding = 'async';
    image.addEventListener('error', () => image.replaceWith(element('div', 'image-empty', isPhoto(item) ? t('写真を表示できません') : t('動画'))), { once: true });
    return image;
  }
  function allowedItems() { return items.filter(item => includeHolds || item.status !== 'hold' || item.type === 'video'); }
  function filteredItems() { return allowedItems().filter(item => (category === 'all' || normalCategory(item) === category) && (chosenDate === 'all' || item.date === chosenDate)); }
  function byPreference(a, b) { return (priority[normalCategory(a)] ?? 4) - (priority[normalCategory(b)] ?? 4) || Number(Boolean(b.representative)) - Number(Boolean(a.representative)) || String(a.localDateTime || a.originalName).localeCompare(String(b.localDateTime || b.originalName)); }
  function dayCounts(set) { const photoCount = set.filter(isPhoto).length; return features.videos ? t('写真 {p}枚 · 動画 {v}本',{p:photoCount.toLocaleString(I.locale),v:(set.length-photoCount).toLocaleString(I.locale)}) : t('写真 {p}枚',{p:photoCount.toLocaleString(I.locale)}); }
  function allDates() {
    const days = [];
    let day = new Date(`${album.period?.start || '2026-08-27'}T12:00:00Z`);
    const end = new Date(`${album.period?.end || '2026-09-10'}T12:00:00Z`);
    for (let n = 0; n < 60 && day <= end; n++, day.setUTCDate(day.getUTCDate() + 1)) days.push(day.toISOString().slice(0, 10));
    return days;
  }
  function buildDateButtons() {
    const container = $('#date-buttons');
    for (const date of ['all', ...allDates()]) {
      const label = date === 'all' ? t('すべて') : new Intl.DateTimeFormat(I.locale,{month:'numeric',day:'numeric',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));
      const button = element('button', 'date-button', label);
      button.type = 'button'; button.dataset.date = date;
      button.setAttribute('aria-label', date === 'all' ? t('すべての日付の一覧を表示') : t('{date}を表示',{date:longDate(date)}));
      button.setAttribute('aria-pressed', 'false');
      container.append(button);
    }
  }
  function setDate(date, scroll = true) {
    date = date === 'all' || allDates().includes(date) ? date : album.period.start;
    chosenDate = date;
    if (date === 'all') history.replaceState(null, '', `${location.pathname}${location.search}#journey`);
    else history.replaceState(null, '', `${location.pathname}${location.search}#date=${encodeURIComponent(date)}`);
    render();
    if (scroll) $('#journey').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  }
  function renderCategories() {
    const container = $('#category-filters'); container.replaceChildren();
    const current = allowedItems().filter(item => chosenDate === 'all' || item.date === chosenDate);
    for (const value of categories) {
      const count = value === 'all' ? current.length : current.filter(item => normalCategory(item) === value).length;
      const button = element('button', 'category-button'); button.type = 'button'; button.dataset.category = value;
      button.setAttribute('aria-pressed', String(category === value)); button.append(document.createTextNode(labels[value]), element('span', '', count.toLocaleString()));
      button.addEventListener('click', () => { category = value; render(); }); container.append(button);
    }
  }
  function renderTimeline(set) {
    const container = $('#date-timeline'); container.replaceChildren();
    allDates().forEach((date) => {
      const dayItems = set.filter(item => item.date === date);
      const cover = [...dayItems].sort(byPreference).find(isPhoto) || dayItems[0];
      const button = element('button', 'date-card'); button.type = 'button'; button.dataset.date = date;
      button.setAttribute('aria-label', t('{date}、{counts}を見る',{date:longDate(date),counts:dayCounts(dayItems)}));
      const wrap = element('div', 'image-wrap'); wrap.append(cover ? thumbnail(cover) : element('div', 'image-empty', t('この日の表示対象はありません')));
      const outside = date < album.period?.start || date > album.period?.end;
      wrap.append(element('span', 'day-label', outside ? t('OTHER MEMORIES') : t('JOURNAL')));
      const title = element('h3', '', shortDate(date)); title.append(element('small', '', date?.slice(0, 4) || ''));
      button.append(wrap, title, element('p', '', dayCounts(dayItems)));
      const kinds = [...new Set(dayItems.map(normalCategory))].sort((a, b) => priority[a] - priority[b]);
      button.append(element('p', 'day-categories', kinds.length ? kinds.slice(0, 3).map(k=>labels[k]).join(' · ') : '—'));
      button.addEventListener('click', () => setDate(date)); container.append(button);
    });
  }
  function mediaCard(item, set) {
    const button = element('button', 'media-card'); button.type = 'button'; button.dataset.id = item.id;
    button.setAttribute('aria-label', `${longDate(item.date)}、${item.type === 'video' ? t('動画を再生') : t('写真を拡大')}`);
    button.append(thumbnail(item)); button.append(element('span', 'media-badge', labels[normalCategory(item)]));
    if (item.type === 'video') { const mark = element('span', 'video-mark'); mark.append(element('span', '', '▶')); button.append(mark); }
    if (item.status === 'hold') button.append(element('span', 'hold-badge', t('保留')));
    button.addEventListener('click', () => openViewer(item.id)); return button;
  }
  function renderGallery(set) {
    const container = $('#day-gallery'); container.replaceChildren();
    const heading = element('div', 'day-heading'), left = element('div');
    left.append(element('p', 'eyebrow', t('A DAY TO REMEMBER')), element('h3', '', longDate(chosenDate)), element('p', '', dayCounts(set)));
    heading.append(left, element('span', 'quiet-label', t('人物・交流の写真から、旅をたどる。')));
    const grid = element('div', 'photo-grid');
    const ordered = [...set].sort(byPreference); ordered.forEach(item => grid.append(mediaCard(item, ordered)));
    container.append(heading, grid);
  }
  function render() {
    if (!album) return;
    const set = filteredItems();
    state.visibleCount = set.length; state.date = chosenDate; state.category = category;
    $('#date-buttons').querySelectorAll('button[data-date]').forEach(button => {
      const active = button.dataset.date === chosenDate;
      button.setAttribute('aria-pressed', String(active));
      if (active) button.setAttribute('aria-current', 'date'); else button.removeAttribute('aria-current');
    });
    $('#include-holds').checked = includeHolds;
    $('#date-timeline').hidden = chosenDate !== 'all'; $('#day-gallery').hidden = chosenDate === 'all'; $('#back-timeline').hidden = chosenDate === 'all';
    $('#result-count').textContent = `${chosenDate === 'all' ? t('すべての日付') : longDate(chosenDate)} / ${labels[category]} — ${dayCounts(set)}${includeHolds && features.holds ? t('（保留を含む）') : ''}`;
    $('#empty-state').hidden = set.length > 0;
    renderCategories(); if (chosenDate === 'all') renderTimeline(set); else renderGallery(set);
  }
  function renderHighlights() {
    const requested = (album.highlights || []).map(id => items.find(item => String(item.id) === String(id))).filter(item => item && isPhoto(item));
    const fallback = [...items].filter(item => isPhoto(item) && item.status !== 'hold').sort(byPreference);
    const highlights = [...new Map([...requested, ...fallback].map(item => [item.id, item])).values()].slice(0, 5);
    const container = $('#highlight-grid'); container.replaceChildren();
    highlights.forEach((item, index) => {
      const button = element('button', 'highlight-card'); button.type = 'button'; button.dataset.id = item.id;
      button.setAttribute('aria-label', t('{date}のハイライト写真を拡大',{date:longDate(item.date)})); button.append(thumbnail(item, index === 0));
      const caption = element('span', 'highlight-caption'); caption.append(element('strong', '', shortDate(item.date)), element('span', '', labels[normalCategory(item)]));
      button.append(caption); button.addEventListener('click', () => openViewer(item.id)); container.append(button);
    });
    const hero = items.find(item => String(item.id) === String('P0627') && isPhoto(item)) || highlights[0];
    if (hero) { const image = $('#hero-image'); image.src = safePath(hero.src); image.alt = t('表紙：海を望む石畳のテラスを歩く人物'); image.onerror = () => { image.style.opacity = '0'; }; }
  }
  function openViewer(id) {
    // Keep the gallery's ordering within each day, but ignore its active filters.
    const sequence = items.filter(item => isPhoto(item) && item.status === 'selected' && isPublished(item))
      .sort((a, b) => a.date.localeCompare(b.date) || byPreference(a, b));
    const index = sequence.findIndex(item => String(item.id) === String(id));
    if (index < 0) return;
    viewerItems = sequence; viewerIndex = index;
    priorFocus = document.activeElement; showViewerItem();
    if (!$('#lightbox').open) $('#lightbox').showModal(); document.body.style.overflow = 'hidden'; document.documentElement.classList.add('viewer-open'); $('#close-lightbox').focus();
  }
  function showViewerItem() {
    const item = viewerItems[viewerIndex]; if (!isPublished(item)) return;
    if (chosenDate !== item.date) setDate(item.date, false);
    const media = $('#lightbox-media'); const playing = media.querySelector('video'); if (playing) playing.pause(); media.replaceChildren();
    const node = item.type === 'video' && features.videos ? window.AlbumVideo.create(item) : element('img'); node.src = safePath(item.src);
    if (item.type !== 'video') { node.alt = `${longDate(item.date)} ${labels[normalCategory(item)]}`; node.decoding = 'async'; }
    node.addEventListener('error', () => { if (node.parentElement !== media) return; media.replaceChildren(element('div', 'media-error', item.type === 'video' ? t('このブラウザーで動画を再生できません。ファイル形式や読み込み状態をご確認ください。') : t('写真を読み込めませんでした。'))); }, { once: true });
    media.append(node); $('#lightbox-title').textContent = longDate(item.date);
    $('#lightbox-meta').textContent = `${labels[normalCategory(item)]}${item.status === 'hold' ? t(' · 選別保留') : ''}`;
    $('#lightbox-position').textContent = `${viewerIndex + 1} / ${viewerItems.length}`;
    $('#prev-media').disabled = viewerItems.length < 2; $('#next-media').disabled = viewerItems.length < 2;
    $('#lightbox-file').textContent = item.originalName || item.id;
    $('#lightbox-note').textContent=t('撮影日時')+': '+(item.localDateTime||item.date||t('日付不明'))+' / '+t('日時情報源')+': '+t(item.dateSource?.startsWith('EXIF')?'EXIF撮影日時':item.type==='video'?'動画作成日時':item.dateSource?.includes('filename')?'ファイル名から推定':'記録された日時')+(item.similarGroup?t(' / 類似写真の候補あり'):'');
    $('.media-details').open = false; state.viewerId = item.id;
    state.viewerIndex = viewerIndex; state.viewerTotal = viewerItems.length; state.viewerDate = item.date;
  }
  function moveViewer(delta) {
    if (!$('#lightbox').open || !viewerItems.length) return;
    viewerIndex = ((viewerIndex + delta) % viewerItems.length + viewerItems.length) % viewerItems.length;
    showViewerItem();
  }
  function closeViewer() { $('#lightbox').close(); }
  $('#close-lightbox').addEventListener('click', closeViewer);
  $('#lightbox').addEventListener('close', () => {
    if ($('#lightbox').open) return; // Ignore a queued close event after a rapid reopen.
    const focus = $('#day-gallery [data-id="' + state.viewerId + '"]') ||
      (priorFocus?.isConnected ? priorFocus : $('#date-buttons [aria-current="date"]'));
    $('#lightbox-media').querySelector('video')?.pause(); $('#lightbox-media').replaceChildren();
    document.body.style.overflow = ''; document.documentElement.classList.remove('viewer-open'); state.viewerId = null; focus?.focus({ preventScroll: true });
  });
  $('#lightbox').addEventListener('click', event => { if (event.target === $('#lightbox')) closeViewer(); });
  $('#prev-media').addEventListener('click', () => moveViewer(-1)); $('#next-media').addEventListener('click', () => moveViewer(1));
  document.addEventListener('keydown', event => { if (!$('#lightbox').open || event.target.tagName === 'VIDEO') return; if (event.key === 'ArrowLeft') { event.preventDefault(); moveViewer(-1); } if (event.key === 'ArrowRight') { event.preventDefault(); moveViewer(1); } });
  $('#lightbox-media').addEventListener('touchstart', event => { touchX = event.touches.length === 1 && event.target.tagName !== 'VIDEO' ? event.touches[0].clientX : null; }, { passive: true });
  $('#lightbox-media').addEventListener('touchend', event => { if (touchX !== null) { const distance = event.changedTouches[0].clientX - touchX; if (Math.abs(distance) > 65) moveViewer(distance > 0 ? -1 : 1); } touchX = null; }, { passive: true });
  $('#lightbox-media').addEventListener('touchcancel', () => { touchX = null; }, { passive: true });
  $('#date-buttons').addEventListener('click', event => {
    const button = event.target.closest('button[data-date]');
    if (button) setDate(button.dataset.date, false);
  });
  $('#include-holds').addEventListener('change', event => { includeHolds = event.target.checked; render(); });
  $('#back-timeline').addEventListener('click', () => setDate('all'));
  $('#reset-filters').addEventListener('click', () => { category = 'all'; includeHolds = features.holds; setDate('all', false); });
  function dateFromHash() {
    const match = location.hash.match(/^#date=([^&]+)/);
    if (match) { try { return decodeURIComponent(match[1]); } catch { return album.period.start; } }
    return location.hash === '#journey' ? 'all' : album.period.start;
  }
  window.addEventListener('hashchange', () => { if (!album) return; setDate(dateFromHash(), false); if (chosenDate !== 'all') $('#journey').scrollIntoView(); });
  window.addEventListener('albumlanguagechange', () => {
    const y=scrollY, x=scrollX;
    const anchor=[...document.querySelectorAll('#day-gallery .media-card')].find(n=>n.getBoundingClientRect().bottom>0);
    const offset=anchor?.getBoundingClientRect().top, id=anchor?.dataset.id;
    $('#date-buttons').replaceChildren();
    if(album){buildDateButtons();renderHighlights();render();$('#album-totals').textContent=t('{p} PHOTOS',{p:items.filter(isPhoto).length.toLocaleString(I.locale),v:items.filter(i=>!isPhoto(i)).length.toLocaleString(I.locale)});}
    if($('#lightbox').open){
      const media=$('#lightbox-media').firstElementChild, item=viewerItems[viewerIndex];
      $('#lightbox-title').textContent=longDate(item.date);
      $('#lightbox-meta').textContent=labels[normalCategory(item)]+(item.status==='hold'?t(' · 選別保留'):'');
      document.querySelector("#lightbox-note").textContent=t('撮影日時')+': '+(item.localDateTime||item.date||t('日付不明'))+' / '+t('日時情報源')+': '+t(item.dateSource?.startsWith('EXIF')?'EXIF撮影日時':item.type==='video'?'動画作成日時':item.dateSource?.includes('filename')?'ファイル名から推定':'記録された日時')+(item.similarGroup?t(' / 類似写真の候補あり'):'');if(media?.tagName==='IMG')media.alt=longDate(item.date)+' '+labels[normalCategory(item)];
    }
    const node=id&&document.querySelector('#day-gallery [data-id="'+id+'"]');
    const top=node?scrollY+node.getBoundingClientRect().top-offset:y;
    const behavior=document.documentElement.style.scrollBehavior;document.documentElement.style.scrollBehavior='auto';scrollTo(x,top);document.documentElement.style.scrollBehavior=behavior;
  });
  window.albumQA = { setDate: date => setDate(date, false), setCategory: value => { category = categories.includes(value) ? value : 'all'; render(); }, includeHolds: value => { includeHolds = features.holds && Boolean(value); render(); }, open: id => openViewer(id), close: closeViewer, next: () => moveViewer(1), previous: () => moveViewer(-1), getItems: () => items, getState: () => ({ ...state }) };
  fetch('./data/album.json').then(response => { if (!response.ok) throw new Error(`Album HTTP ${response.status}`); return response.json(); }).then(data => {
    album = data; items = Array.isArray(data.items) ? data.items.filter(isPublished) : [];
    items.sort((a, b) => String(a.localDateTime || a.date || '').localeCompare(String(b.localDateTime || b.date || '')) || String(a.originalName || '').localeCompare(String(b.originalName || '')));
    items.forEach(item => { item.category = normalCategory(item); if (!item.date) item.date = 'unknown'; });
    const photos = items.filter(isPhoto).length, videos = items.length - photos;
    $('#album-totals').textContent=t('{p} PHOTOS',{p:photos.toLocaleString(I.locale),v:videos.toLocaleString(I.locale)});
    buildDateButtons();
    const requestedDateRoute = location.hash.startsWith('#date=');
    renderHighlights(); setDate(dateFromHash(), false); state.loaded = true; document.documentElement.dataset.albumReady = 'true';
    if (requestedDateRoute && chosenDate !== 'all') requestAnimationFrame(() => $('#journey').scrollIntoView({ behavior: 'auto' }));
  }).catch(error => { state.error = error.message; $('#load-error').hidden = false; $('#album-totals').textContent = t('アルバムの読み込みを確認してください'); console.error(error); });
})();




