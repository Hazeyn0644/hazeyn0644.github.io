/* ==========================================================================
   Hazeyn.net — F9.1b Portal Navigation
   HTTP(S) üzerinde yalnızca ana içerik değiştirilir. Gerçek HTML sayfaları,
   adres çubuğu ve tarayıcı geçmişi korunur; ses motoru yeniden başlatılmaz.
   Fetch kullanılamazsa normal bağlantı gezinmesine dönülür.
   ========================================================================== */
(function () {
  'use strict';

  if (!/^https?:$/.test(window.location.protocol) ||
      typeof window.fetch !== 'function' ||
      typeof window.DOMParser !== 'function' ||
      typeof window.AbortController !== 'function' ||
      !window.history || typeof window.history.pushState !== 'function') {
    return;
  }

  var allowed = {
    'index.html': 'index', 'about.html': 'about', 'projects.html': 'projects',
    'museum.html': 'museum', 'cafe.html': 'cafe', 'contact.html': 'contact',
    '404.html': '404'
  };
  var base = new URL('.', window.location.href);
  var current = new URL(window.location.href);
  var activeController = null;
  var scrollPositions = new Map();

  function describe(url) {
    if (url.origin !== base.origin || url.search) return null;
    if (url.pathname.indexOf(base.pathname) !== 0) return null;
    var name = url.pathname.slice(base.pathname.length) || 'index.html';
    if (!Object.prototype.hasOwnProperty.call(allowed, name)) return null;
    return { name: name, page: allowed[name] };
  }

  function emit(name, detail) {
    document.dispatchEvent(new CustomEvent(name, { detail: detail }));
  }

  function pageKey(url) {
    var page = describe(url);
    return page ? page.name : url.pathname;
  }

  function markNavigation(page) {
    document.querySelectorAll('#primary-nav .nav-link').forEach(function (a) {
      var info = describe(new URL(a.getAttribute('href'), base));
      var selected = !!info && info.page === page;
      a.classList.toggle('is-active', selected);
      if (selected) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function showPagePosition(url, fromHistory) {
    var target = null;
    if (url.hash) {
      try { target = document.getElementById(decodeURIComponent(url.hash.slice(1))); }
      catch (error) { /* An invalid fragment should not break navigation. */ }
    }
    var main = document.getElementById('main-content');
    if (target) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else {
      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: true });
      var y = fromHistory ? (scrollPositions.get(pageKey(url)) || 0) : 0;
      window.scrollTo({ top: y, left: 0, behavior: 'instant' });
    }
  }

  function fallback(url, fromHistory) {
    if (fromHistory) window.location.reload();
    else window.location.assign(url.href);
  }

  async function navigate(url, fromHistory) {
    var info = describe(url);
    if (!info) { fallback(url, fromHistory); return; }

    scrollPositions.set(pageKey(current), window.scrollY);
    if (activeController) activeController.abort();
    var controller = new AbortController();
    activeController = controller;
    var previousMain = document.getElementById('main-content');
    if (!previousMain) { fallback(url, fromHistory); return; }
    previousMain.setAttribute('aria-busy', 'true');

    try {
      var response = await window.fetch(new URL(info.name, base).href, {
        signal: controller.signal, credentials: 'same-origin'
      });
      if (!response.ok || new URL(response.url).origin !== base.origin) throw new Error('Navigation response');
      var source = new DOMParser().parseFromString(await response.text(), 'text/html');
      if (activeController !== controller) return;
      var sourceMain = source.getElementById('main-content');
      if (!sourceMain || source.documentElement.getAttribute('data-page') !== info.page ||
          sourceMain.querySelector('script, style, link, base, iframe, object, embed')) {
        throw new Error('Unexpected portal document');
      }
      var newMain = document.importNode(sourceMain, true);

      // Change the address before activating the new page; all page paths share one directory.
      if (!fromHistory) window.history.pushState({ hazeynPage: info.page }, '', url.href);
      emit('hazeyn:pageleave', { page: document.documentElement.getAttribute('data-page') });
      document.documentElement.setAttribute('data-page', info.page);
      previousMain.replaceWith(newMain);
      current = new URL(window.location.href);
      markNavigation(info.page);
      var meta = document.querySelector('meta[name="description"]');
      var nextMeta = source.querySelector('meta[name="description"]');
      if (meta && nextMeta) meta.setAttribute('content', nextMeta.getAttribute('content') || '');
      document.title = source.title;
      showPagePosition(url, fromHistory);
      emit('hazeyn:pagechange', { page: info.page });
      if (document.documentElement.classList.contains('motion-on')) {
        newMain.classList.add('portal-page-enter');
      }
    } catch (error) {
      if (activeController !== controller || controller.signal.aborted) return;
      previousMain.removeAttribute('aria-busy');
      fallback(url, fromHistory);
    } finally {
      if (activeController === controller) activeController = null;
    }
  }

  document.addEventListener('click', function (event) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || !event.target || !event.target.closest) return;
    var link = event.target.closest('a[href]');
    if (!link || link.hasAttribute('download') ||
        (link.target && link.target !== '_self')) return;
    var url = new URL(link.href, window.location.href);
    if (!describe(url)) return;
    // Same-page anchors keep their native, accessible behavior.
    if (pageKey(url) === pageKey(current) && url.hash) return;
    event.preventDefault();
    if (pageKey(url) === pageKey(current) && !activeController && !url.hash) {
      if (window.location.href !== url.href) window.history.pushState({ hazeynPage: describe(url).page }, '', url.href);
      current = new URL(window.location.href);
      showPagePosition(url, false);
      return;
    }
    navigate(url, false);
  });

  window.addEventListener('popstate', function () {
    var url = new URL(window.location.href);
    if (pageKey(url) === pageKey(current)) {
      if (activeController) {
        activeController.abort();
        activeController = null;
        var main = document.getElementById('main-content');
        if (main) main.removeAttribute('aria-busy');
      }
      current = url;
      return;
    }
    navigate(url, true);
  });
})();
