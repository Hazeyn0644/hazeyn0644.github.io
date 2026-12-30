/* ==========================================================================
   Hazeyn.net — F7.1 The Hidden Web (Hazeyn Discovery System)
   Keşif durumlarını localStorage ('hazeyn-discoveries') içinde güvenle saklar.
   eval, innerHTML, inline stil veya harici takip/analiz içermez.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'hazeyn-discoveries';
  var VALID_ERAS = { '1998': true, '2007': true, '2014': true };
  var root = document.documentElement;
  var toastTimer = null;
  var scanCompleted = false;

  function hasOwn(obj, key) {
    return typeof key === 'string' && Object.prototype.hasOwnProperty.call(obj, key);
  }

  function createEmptyState() {
    return {
      visitedEras: [],
      found: {
        floppy: false,
        timeTraveler: false,
        rescue: false
      }
    };
  }

  function readState() {
    var clean = createEmptyState();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return clean;
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') {
        return clean;
      }
      if (Array.isArray(parsed.visitedEras)) {
        parsed.visitedEras.forEach(function (era) {
          if (hasOwn(VALID_ERAS, era) && clean.visitedEras.indexOf(era) === -1) {
            clean.visitedEras.push(era);
          }
        });
      }
      if (parsed.found && typeof parsed.found === 'object') {
        clean.found.floppy = parsed.found.floppy === true;
        clean.found.timeTraveler = parsed.found.timeTraveler === true;
        clean.found.rescue = parsed.found.rescue === true;
      }
    } catch (error) {
      return createEmptyState();
    }
    return clean;
  }

  function saveState(nextState) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    } catch (error) {
      /* Depolama kullanılamıyorsa bellek içi durumla devam et */
    }
  }

  function t(key, fallback) {
    if (window.HazeynI18n && typeof window.HazeynI18n.t === 'function') {
      return window.HazeynI18n.t(key);
    }
    return fallback;
  }

  var state = readState();

  function countDiscoveries() {
    var total = 0;
    if (state.found.floppy) total += 1;
    if (state.found.timeTraveler) total += 1;
    if (state.found.rescue) total += 1;
    return total;
  }

  function showToast(message) {
    var toast = document.getElementById('discovery-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'discovery-toast';
      toast.className = 'discovery-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.setAttribute('aria-atomic', 'true');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.hidden = false;
    toast.classList.add('is-visible');

    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function () {
      toast.hidden = true;
      toast.classList.remove('is-visible');
      toastTimer = null;
    }, 4200);
  }

  function unlockDiscovery(key, toastTitleKey, fallbackTitle) {
    if (!hasOwn(state.found, key) || state.found[key]) {
      return false;
    }
    state.found[key] = true;
    saveState(state);
    renderDiscoveryUI();
    showToast(t('egg.toastPrefix', 'Keşif açıldı: ') + t(toastTitleKey, fallbackTitle));
    return true;
  }

  function recordVisitedEra(era) {
    if (!hasOwn(VALID_ERAS, era)) {
      return;
    }
    if (state.visitedEras.indexOf(era) === -1) {
      state.visitedEras.push(era);
      saveState(state);
      publishDiscoveryProgress();
    }
    if (
      state.visitedEras.indexOf('1998') !== -1 &&
      state.visitedEras.indexOf('2007') !== -1 &&
      state.visitedEras.indexOf('2014') !== -1
    ) {
      unlockDiscovery('timeTraveler', 'egg.time.title', 'Zaman Yolcusu');
    }
  }

  function renderFloppyUI() {
    var btn = document.getElementById('floppy-trigger');
    var status = document.getElementById('floppy-status');
    var hint = document.getElementById('error-hint');
    if (!btn || !status) {
      return;
    }
    if (state.found.floppy) {
      btn.classList.add('is-found');
      status.textContent = t('egg.floppy.foundMsg', 'Kayıp disket bulundu! Keşif günlüğüne eklendi.');
      status.hidden = false;
      if (hint) {
        hint.textContent = t('egg.floppy.restoredHint', 'Durum: OK_FLOPPY_DISK_RESTORED (A:\\HAZEYN_98.IMG)');
      }
    } else if (hint) {
      hint.textContent = t('error.hint', 'Durum: ERR_FLOPPY_DISK_NOT_FOUND (2007 Edition)');
    }
  }

  function loadWorkshopBannerIfNeeded(unlocked) {
    var img = document.getElementById('workshop-banner-img');
    if (img && unlocked) {
      var targetSrc = img.getAttribute('data-src');
      if (targetSrc && !img.getAttribute('src')) {
        img.setAttribute('src', targetSrc);
      }
    }
    var portrait = document.getElementById('kagumi-portrait');
    if (portrait && unlocked && !portrait.classList.contains('is-loaded')) {
      portrait.classList.add('is-loaded');
    }
  }

  function publishDiscoveryProgress() {
    var count = countDiscoveries();
    root.setAttribute('data-discovery-count', String(count));
    root.setAttribute('data-visited-eras', state.visitedEras.join(','));
    document.dispatchEvent(new CustomEvent('hazeyn:discoverychange', { detail: { count: count } }));
  }

  function renderDiscoveryUI() {
    renderFloppyUI();

    var logPanel = document.getElementById('discovery-log');
    var workshopPanel = document.getElementById('kagumis-workshop');
    var progressEl = document.getElementById('discovery-progress');
    var count = countDiscoveries();

    if (logPanel) {
      logPanel.hidden = count < 1;
    }
    if (progressEl) {
      progressEl.textContent = t('egg.log.progressPrefix', 'Bulunan keşifler: ') + count + ' / 3';
    }

    var map = [
      { id: 'badge-floppy', unlocked: state.found.floppy, descKey: 'egg.log.floppyDesc', hintKey: 'egg.log.floppyHint' },
      { id: 'badge-time', unlocked: state.found.timeTraveler, descKey: 'egg.log.timeDesc', hintKey: 'egg.log.timeHint' },
      { id: 'badge-rescue', unlocked: state.found.rescue, descKey: 'egg.log.rescueDesc', hintKey: 'egg.log.rescueHint' }
    ];
    map.forEach(function (item) {
      var card = document.getElementById(item.id);
      if (!card) {
        return;
      }
      card.classList.toggle('is-unlocked', item.unlocked);
      var stateEl = card.querySelector('.discovery-state');
      if (stateEl) {
        stateEl.textContent = item.unlocked
          ? t('egg.log.found', 'Keşfedildi')
          : t('egg.log.locked', 'Gizli');
      }
      var descEl = card.querySelector('.discovery-card-text');
      if (descEl) {
        descEl.textContent = item.unlocked ? t(item.descKey, '') : t(item.hintKey, '');
      }
    });

    var workshopUnlocked = count >= 3;
    if (workshopPanel) {
      workshopPanel.hidden = !workshopUnlocked;
    }
    loadWorkshopBannerIfNeeded(workshopUnlocked);
    publishDiscoveryProgress();
  }

  function initDiscoveryReset() {
    var resetBtn = document.getElementById('discovery-reset-btn');
    var confirmBox = document.getElementById('discovery-reset-confirm');
    var yesBtn = document.getElementById('discovery-reset-yes');
    var noBtn = document.getElementById('discovery-reset-no');
    if (!resetBtn || !confirmBox || !yesBtn || !noBtn) {
      return;
    }
    resetBtn.addEventListener('click', function () {
      confirmBox.hidden = false;
      yesBtn.focus();
    });
    noBtn.addEventListener('click', function () {
      confirmBox.hidden = true;
      resetBtn.focus();
    });
    yesBtn.addEventListener('click', function () {
      state = createEmptyState();
      scanCompleted = false;
      recordVisitedEra(root.getAttribute('data-theme'));
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        /* Sessiz geri dönüş */
      }
      confirmBox.hidden = true;
      renderDiscoveryUI();
      if (typeof window.CustomEvent === 'function') {
        document.dispatchEvent(new window.CustomEvent('hazeyn:discoveriesreset'));
      }
      var terminalInput = document.getElementById('terminal-input');
      if (terminalInput) {
        terminalInput.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     404: Kayıp Disket
     ------------------------------------------------------------------------ */
  function initFloppy() {
    var btn = document.getElementById('floppy-trigger');
    if (!btn) {
      return;
    }
    btn.addEventListener('click', function () {
      var isNew = unlockDiscovery('floppy', 'egg.floppy.title', 'Kayıp Disket');
      var status = document.getElementById('floppy-status');
      btn.classList.add('is-found');
      if (status) {
        status.textContent = isNew
          ? t('egg.floppy.foundMsg', 'Kayıp disket bulundu! Koleksiyon notları güncellendi.')
          : t('egg.floppy.alreadyMsg', 'Bu disket zaten keşif günlüğüne eklendi.');
        status.hidden = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     Internet Café: Kagu Rescue Terminal
     ------------------------------------------------------------------------ */
  function appendTerminalLine(output, text, className) {
    var line = document.createElement('p');
    line.className = 'terminal-line ' + (className || 'terminal-line-sys');
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  function runTerminalCommand(rawInput, output) {
    var command = String(rawInput || '').trim().toLowerCase();
    if (!command) {
      return;
    }

    appendTerminalLine(output, '> ' + command, 'terminal-line-cmd');

    if (command === 'help') {
      appendTerminalLine(output, t('egg.term.help', 'Komutlar: help, scan, restore, about, clear'), 'terminal-line-sys');
      return;
    }

    if (command === 'about') {
      appendTerminalLine(output, t('egg.term.about', 'Kagu Rescue Kit: Retro bilgisayar bakım senaryoları için kurgusal teşhis ve onarım terminali.'), 'terminal-line-sys');
      appendTerminalLine(output, t('personal.bonus.recovery.hintline', 'kagura-recovery'), 'terminal-line-warn');
      return;
    }

    if (command === 'kagura-recovery') {
      appendTerminalLine(output, t('personal.bonus.recovery.message', 'Kagura Recovery Disk bulundu.'), 'terminal-line-ok');
      document.dispatchEvent(new CustomEvent('hazeyn:bonusfound', { detail: { key: 'recovery' } }));
      return;
    }

    if (command === 'clear') {
      while (output.firstChild) {
        output.removeChild(output.firstChild);
      }
      appendTerminalLine(output, t('egg.term.cleared', 'Terminal geçmişi temizlendi.'), 'terminal-line-sys');
      return;
    }

    if (command === 'scan') {
      scanCompleted = true;
      appendTerminalLine(output, t('egg.term.scan1', 'Teşhis başlatılıyor: RETRO-PC-2007'), 'terminal-line-warn');
      appendTerminalLine(output, t('egg.term.scan2', 'Sistem belleği OK | Ekran sürücüsü eksik | Başlatma kaydı düzeltilmeli'), 'terminal-line-sys');
      appendTerminalLine(output, t('egg.term.scan3', 'Onarım için "restore" komutunu çalıştırın.'), 'terminal-line-ok');
      return;
    }

    if (command === 'restore') {
      if (!scanCompleted) {
        appendTerminalLine(output, t('egg.term.restoreNeedScan', 'Önce "scan" komutuyla teşhis tamamlanmalıdır.'), 'terminal-line-warn');
        return;
      }
      appendTerminalLine(output, t('egg.term.restoreDone', 'Onarım tamamlandı! Kurgusal sistem başarıyla yeniden başlatıldı.'), 'terminal-line-ok');
      unlockDiscovery('rescue', 'egg.rescue.title', 'Kagu Rescue');
      return;
    }

    appendTerminalLine(output, t('egg.term.unknown', 'Bilinmeyen komut. Yardım için "help" yazın: ') + command, 'terminal-line-warn');
  }

  function initRescueTerminal() {
    var form = document.getElementById('terminal-form');
    var input = document.getElementById('terminal-input');
    var output = document.getElementById('terminal-output');
    var quickBar = document.querySelector('.terminal-quick-bar');
    if (!form || !input || !output) {
      return;
    }

    appendTerminalLine(output, t('egg.term.welcome', 'Kagu Rescue Kit hazır. Başlamak için "help" yazın veya komut düğmelerini kullanın.'), 'terminal-line-ok');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var value = input.value;
      input.value = '';
      runTerminalCommand(value, output);
    });

    if (quickBar) {
      quickBar.addEventListener('click', function (event) {
        var btn = event.target.closest('.terminal-cmd-btn[data-cmd]');
        if (!btn) {
          return;
        }
        runTerminalCommand(btn.getAttribute('data-cmd'), output);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Başlatma ve Tema / Dil Olayları
     ------------------------------------------------------------------------ */
  recordVisitedEra(root.getAttribute('data-theme'));
  initFloppy();
  initRescueTerminal();
  initDiscoveryReset();
  renderDiscoveryUI();

  document.addEventListener('hazeyn:pagechange', function () {
    scanCompleted = false;
    initFloppy();
    initRescueTerminal();
    initDiscoveryReset();
    renderDiscoveryUI();
  });

  document.addEventListener('hazeyn:themechange', function (event) {
    var theme = event && event.detail ? event.detail.theme : root.getAttribute('data-theme');
    recordVisitedEra(theme);
  });

  document.addEventListener('hazeyn:languagechange', function () {
    renderDiscoveryUI();
  });
})();
