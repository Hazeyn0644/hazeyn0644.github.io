/* ==========================================================================
   Hazeyn.net — F5.1 Hazeyn Motion System (Kontrol Katmanı)
   Inline stil veya dinamik CSS yazımı yapmadan yalnızca sınıflar ve ARIA
   nitelikleri üzerinden çalışır. localStorage yoksa hata vermez.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'hazeyn-motion';
  var root = document.documentElement;
  var reducedMotionQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;

  var observer = null;

  function readSavedPreference() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      if (value === 'on' || value === 'off') {
        return value;
      }
    } catch (error) {
      /* Depolama kullanılamıyorsa sessizce varsayılana dön */
    }
    return null;
  }

  function savePreference(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch (error) {
      /* Depolama engelliyse arayüz çalışmaya devam eder */
    }
  }

  function getInitialMotionState() {
    var saved = readSavedPreference();
    if (saved !== null) {
      return saved === 'on';
    }
    return !(reducedMotionQuery && reducedMotionQuery.matches);
  }

  function clearRevealPending() {
    var pending = document.querySelectorAll('.reveal-pending');
    pending.forEach(function (el) {
      el.classList.remove('reveal-pending', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3');
      el.classList.add('is-revealed');
    });
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function setupScrollReveal() {
    if (!('IntersectionObserver' in window)) {
      return;
    }

    var targets = document.querySelectorAll('.aero-panel, .subpage-hero');
    var delayIndex = 0;

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending');
            entry.target.classList.add('is-revealed');
            if (observer) {
              observer.unobserve(entry.target);
            }
          }
        });
      },
      {
        rootMargin: '0px 0px -6% 0px',
        threshold: 0.08
      }
    );

    targets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.92) {
        delayIndex = (delayIndex % 3) + 1;
        el.classList.add('reveal-pending', 'reveal-delay-' + delayIndex);
        observer.observe(el);
      }
    });
  }

  function translateMotion(key, fallback) {
    if (window.HazeynI18n && typeof window.HazeynI18n.t === 'function') {
      return window.HazeynI18n.t(key);
    }
    return fallback;
  }

  function updateToggleButtons(isEnabled) {
    var buttons = document.querySelectorAll('.motion-btn');
    var titleText = isEnabled
      ? translateMotion('common.motionCloseTitle', 'Animasyonları kapat')
      : translateMotion('common.motionOpenTitle', 'Animasyonları aç');
    var labelText = isEnabled
      ? translateMotion('common.motionOn', 'Animasyon: Açık')
      : translateMotion('common.motionOff', 'Animasyon: Kapalı');

    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', isEnabled ? 'true' : 'false');
      btn.classList.toggle('is-motion-active', isEnabled);
      btn.setAttribute('title', titleText);
      btn.setAttribute('aria-label', labelText);
      var label = btn.querySelector('.motion-btn-label');
      if (label) {
        label.textContent = labelText;
      }
    });
  }

  function applyMotionState(isEnabled) {
    root.classList.toggle('motion-on', isEnabled);
    root.classList.toggle('motion-off', !isEnabled);
    updateToggleButtons(isEnabled);

    if (!isEnabled) {
      clearRevealPending();
    }
  }

  var motionEnabled = getInitialMotionState();
  applyMotionState(motionEnabled);

  if (motionEnabled) {
    setupScrollReveal();
  }

  document.addEventListener('hazeyn:pageleave', clearRevealPending);

  document.addEventListener('hazeyn:pagechange', function () {
    if (motionEnabled) setupScrollReveal();
  });

  document.addEventListener('hazeyn:languagechange', function () {
    updateToggleButtons(motionEnabled);
  });

  document.addEventListener('click', function (event) {
    var button = event.target.closest('.motion-btn');
    if (!button) {
      return;
    }
    motionEnabled = !motionEnabled;
    savePreference(motionEnabled ? 'on' : 'off');
    applyMotionState(motionEnabled);
  });

  /* Klavye odağı henüz görünür olmayan bir scroll-reveal paneline ulaşırsa hemen göster */
  document.addEventListener('focusin', function (event) {
    var panel = event.target.closest('.reveal-pending');
    if (!panel) {
      return;
    }
    panel.classList.remove('reveal-pending', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3');
    panel.classList.add('is-revealed');
    if (observer) {
      observer.unobserve(panel);
    }
  });

  if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', function (event) {
      if (readSavedPreference() === null) {
        motionEnabled = !event.matches;
        applyMotionState(motionEnabled);
      }
    });
  }
})();
