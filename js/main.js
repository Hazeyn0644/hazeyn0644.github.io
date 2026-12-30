/* ==========================================================================
   Hazeyn.net — F4.1 Ana Sayfa Progressive Enhancement
   Yalnızca mobil navigasyon aç/kapa ve erişilebilir odak yönetimi içerir.
   Çoklu dil, diğer dönem temaları, ses ve easter egg'ler sonraki aşamadadır.
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  var navToggle = document.querySelector('.nav-toggle');
  var primaryNav = document.getElementById('primary-nav');
  var closeTimer = null;

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) {
      return;
    }

    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }

    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    if (isOpen) {
      primaryNav.classList.remove('is-closing');
      primaryNav.classList.add('is-open');
      return;
    }

    var motionActive = document.documentElement.classList.contains('motion-on');
    if (motionActive && primaryNav.classList.contains('is-open')) {
      primaryNav.classList.remove('is-open');
      primaryNav.classList.add('is-closing');
      closeTimer = window.setTimeout(function () {
        primaryNav.classList.remove('is-closing');
        closeTimer = null;
      }, 170);
    } else {
      primaryNav.classList.remove('is-open', 'is-closing');
    }
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    primaryNav.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link && window.matchMedia('(max-width: 767px)').matches) {
        setMenuOpen(false);
      }
    });
  }

  /* Sayfa içi bağlantılarda hedef bölüme erişilebilir odak aktarımı */
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link) return;
    var targetId = link.getAttribute('href').slice(1);
    if (!targetId) return;
    var target = document.getElementById(targetId);
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    window.setTimeout(function () {
      if (target.isConnected) target.focus({ preventScroll: true });
    }, 60);
  });

  document.addEventListener('hazeyn:pageleave', function () {
    setMenuOpen(false);
  });
})();
