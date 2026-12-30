/* F12 — localized diary archive, optional decoration, and badge sharing. */
(function () {
  'use strict';
  var root = document.documentElement;
  var seasonKey = 'hazeyn-diary-season';
  var seasons = ['auto','spring','summer','autumn','winter','off'];
  var preference = 'auto';
  var category = 'all', month = 'all';
  try {
    var stored = window.localStorage.getItem(seasonKey);
    if (seasons.includes(stored)) preference = stored;
  } catch (error) { /* Works without storage as well. */ }
  function $(id) { return document.getElementById(id); }
  function t(key) { return window.HazeynI18n ? window.HazeynI18n.t(key) : key; }
  function locale() { return {tr:'tr-TR',en:'en-GB',ja:'ja-JP'}[root.lang] || 'tr-TR'; }
  function allEntries() { return Array.from(document.querySelectorAll('#tech-journal .diary-entry')); }
  function selectValid(select, value) {
    return Array.from(select.options).some(function (option) { return option.value === value; }) ? value : 'all';
  }
  function dateLabel(iso, monthOnly) {
    var date = new Date(iso + (monthOnly ? '-01' : '') + 'T12:00:00');
    if (!Number.isFinite(date.getTime())) return iso;
    return new Intl.DateTimeFormat(locale(), monthOnly ? {year:'numeric',month:'long'} : {year:'numeric',month:'short',day:'numeric'}).format(date);
  }
  function renderArchive() {
    var select = $('diary-month');
    if (!select) return;
    var groups = new Map();
    allEntries().forEach(function (entry) {
      var key = entry.dataset.diaryMonth;
      if (/^\d{4}-(0[1-9]|1[0-2])$/.test(key)) groups.set(key,(groups.get(key) || 0)+1);
    });
    var fragment = document.createDocumentFragment();
    var all = document.createElement('option');
    all.value = 'all'; all.textContent = t('diary.all'); fragment.appendChild(all);
    Array.from(groups.keys()).sort().reverse().forEach(function (key) {
      var option = document.createElement('option');
      option.value = key; option.textContent = dateLabel(key,true)+' · '+groups.get(key);
      fragment.appendChild(option);
    });
    select.replaceChildren(fragment);
    month = selectValid(select,month); select.value = month;
    document.querySelectorAll('[data-diary-date]').forEach(function (time) {
      time.textContent = dateLabel(time.dateTime,false);
    });
  }
  function filterEntries() {
    var select = $('diary-category'), period = $('diary-month'), result = $('diary-result-count');
    if (!select || !period || !result) return;
    category = selectValid(select,category); month = selectValid(period,month);
    select.value = category; period.value = month;
    var items = allEntries(), count = 0;
    items.forEach(function (item) {
      var visible = (category === 'all' || category === item.dataset.diaryCategory) &&
        (month === 'all' || month === item.dataset.diaryMonth);
      item.hidden = !visible; if (visible) count++;
    });
    result.textContent = count+' / '+items.length+' '+t('diary.count');
    $('diary-empty').hidden = count !== 0;
    $('diary-reset').disabled = category === 'all' && month === 'all';
  }
  function revealHash() {
    if (root.dataset.page !== 'cafe') return;
    var item = $(location.hash.slice(1));
    if (!item || !item.matches('.diary-entry')) return;
    if (item.hidden) {
      category = 'all'; month = 'all'; filterEntries();
    }
    item.open = true;
    window.requestAnimationFrame(function () {
      if (!item.isConnected || item.hidden) return;
      var summary = item.querySelector('summary');
      if (summary) summary.focus({preventScroll:true});
      item.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function currentSeason(now) {
    var m = now.getMonth()+1;
    return m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter';
  }
  function renderSeason() {
    var banner = document.querySelector('.diary-masthead'), select = $('diary-season');
    if (!banner || !select) return;
    var now = new Date(), actual = preference === 'auto' ? currentSeason(now) : preference;
    select.value = preference;
    banner.dataset.season = actual;
    $('diary-season-current').textContent = t('diary.season.'+actual);
    var day = Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
    $('diary-daily-note').textContent = t('diary.note.'+((day%7+7)%7));
  }
  function escapeAttribute(value) {
    return value.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }
  function renderEmbed() {
    var field = $('diary-embed-code'), note = $('diary-embed-note');
    if (!field || !note) return;
    var local = !/^https?:$/.test(location.protocol) ||
      ['localhost','127.0.0.1','::1','[::1]','0.0.0.0'].includes(location.hostname);
    var base = local ? 'SITE_URL/' : new URL('.',location.href).href;
    var address = escapeAttribute(base);
    field.value = '<a href="'+address+'"><img src="'+address+'assets/branding/hazeyn-diary-badge.png" width="88" height="31" alt="Hazeyn.net"></a>';
    note.textContent = t(local?'diary.link.local':'diary.link.live');
  }
  function copyCode() {
    var field = $('diary-embed-code'), status = $('diary-copy-status');
    if (!field || !status) return;
    function fallback() { if (field.isConnected) { field.focus(); field.select(); status.textContent = t('diary.link.select'); } }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(field.value).then(function () {
        if (status.isConnected) status.textContent = t('diary.link.copied');
      }).catch(fallback);
    } else fallback();
  }
  function refresh() {
    if (!$('tech-journal')) return;
    renderArchive(); filterEntries(); renderSeason(); renderEmbed();
  }
  document.addEventListener('change',function (event) {
    var target = event.target;
    if (target.id === 'diary-category') { category = target.value; filterEntries(); }
    else if (target.id === 'diary-month') { month = target.value; filterEntries(); }
    else if (target.id === 'diary-season' && seasons.includes(target.value)) {
      preference = target.value;
      try { window.localStorage.setItem(seasonKey,preference); } catch (error) { /* session-only */ }
      renderSeason();
    }
  });
  document.addEventListener('click',function (event) {
    if (!event.target.closest) return;
    if (event.target.closest('#diary-reset')) { category='all'; month='all'; filterEntries(); $('diary-category').focus(); }
    else if (event.target.closest('#diary-copy-code')) copyCode();
  });
  document.addEventListener('hazeyn:languagechange',function () {
    refresh(); if ($('diary-copy-status')) $('diary-copy-status').textContent='';
  });
  document.addEventListener('hazeyn:pagechange',function () { refresh(); revealHash(); });
  window.addEventListener('hashchange',revealHash);
  document.addEventListener('visibilitychange',function () { if (!document.hidden) renderSeason(); });
  window.setInterval(function () { if (!document.hidden) renderSeason(); },60000);
  refresh(); revealHash();
})();
