/* ==========================================================================
   Hazeyn.net — F5.2 Web Zaman Makinesi (Tema Kontrol Katmanı)
   data-theme niteliği ve localStorage üzerinden 1998 / 2007 / 2014 dönemlerini
   tüm sayfalarda senkronize eder. Inline stil veya .style yazımı içermez.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'hazeyn-theme';
  var VALID_THEMES = {
    '1998': true,
    '2007': true,
    '2014': true
  };
  var DEFAULT_THEME = '2007';
  var root = document.documentElement;
  var switchTimer = null;

  function isValidTheme(value) {
    return typeof value === 'string' && Object.prototype.hasOwnProperty.call(VALID_THEMES, value);
  }

  function readSavedTheme() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (isValidTheme(saved)) {
        return saved;
      }
    } catch (error) {
      /* Depolama kullanılamıyorsa varsayılan 2007 temasıyla devam et */
    }
    return DEFAULT_THEME;
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* Yerel dosya veya gizli mod kısıtlamasında hata verme */
    }
  }

  function enableThemeRadios() {
    var radios = document.querySelectorAll('.era-radio');
    radios.forEach(function (radio) {
      radio.disabled = false;
      var option = radio.closest('.era-option');
      if (option) {
        option.classList.remove('is-disabled');
        option.removeAttribute('title');
      }
    });
  }

  function syncControls(theme) {
    var radios = document.querySelectorAll('.era-radio');
    radios.forEach(function (radio) {
      var isActive = radio.value === theme;
      radio.checked = isActive;
      var option = radio.closest('.era-option');
      if (option) {
        option.classList.toggle('is-active', isActive);
      }
    });

    var eraSelect = document.getElementById('desk-era-select');
    if (eraSelect) eraSelect.value = theme;

    var chips = document.querySelectorAll('button[data-theme-select]');
    chips.forEach(function (chip) {
      var isActive = chip.getAttribute('data-theme-select') === theme;
      chip.classList.toggle('is-active', isActive);
      chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function triggerSwitchAnimation() {
    if (!root.classList.contains('motion-on')) {
      return;
    }
    if (switchTimer) {
      window.clearTimeout(switchTimer);
      switchTimer = null;
    }
    root.classList.remove('theme-switching');
    /* Yeniden başlatma için kısa reflow */
    void root.offsetWidth;
    root.classList.add('theme-switching');
    switchTimer = window.setTimeout(function () {
      root.classList.remove('theme-switching');
      switchTimer = null;
    }, 280);
  }

  function applyTheme(theme, animate) {
    var nextTheme = isValidTheme(theme) ? theme : DEFAULT_THEME;
    var prevTheme = root.getAttribute('data-theme');
    root.setAttribute('data-theme', nextTheme);
    syncControls(nextTheme);
    if (animate && prevTheme !== nextTheme) {
      triggerSwitchAnimation();
    }
    if (prevTheme !== nextTheme && typeof window.CustomEvent === 'function') {
      document.dispatchEvent(new window.CustomEvent('hazeyn:themechange', { detail: { theme: nextTheme } }));
    }
  }

  enableThemeRadios();
  applyTheme(readSavedTheme(), false);

  document.addEventListener('hazeyn:pagechange', function () {
    enableThemeRadios();
    syncControls(root.getAttribute('data-theme'));
  });

  document.addEventListener('change', function (event) {
    var radio = event.target.closest('.era-radio, #desk-era-select');
    if (!radio || !isValidTheme(radio.value)) {
      return;
    }
    saveTheme(radio.value);
    applyTheme(radio.value, true);
  });

  document.addEventListener('click', function (event) {
    var chip = event.target.closest('button[data-theme-select]');
    if (!chip) {
      return;
    }
    var theme = chip.getAttribute('data-theme-select');
    if (!isValidTheme(theme)) {
      return;
    }
    saveTheme(theme);
    applyTheme(theme, true);
  });
})();
