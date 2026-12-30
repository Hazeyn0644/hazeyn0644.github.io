/* ==========================================================================
   Hazeyn.net — F7.2 Kagumi's Interactive Workshop
   Üç tamamen kurgusal/eğitici mini simülasyon:
   1. BIOS Diagnostic Center
   2. Hardware Lab
   3. CRT Calibration Center
   Sıfır inline stil, sıfır eval, sıfır innerHTML.
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  var biosTimers = [];
  var biosRunning = false;
  var biosStatusKey = 'ws.bios.idle';
  var biosStatusFallback = 'Başlatmaya hazır.';
  var kagumiExpression = 'neutral';
  var kagumiDialogueKey = 'ws.kagumi.welcome';
  var kagumiFallback = '“Demek atölyemi buldun. Pekâlâ… Şu eski bilgisayarı birlikte çalıştıralım.”';
  var kagumiShiftTimer = null;

  function setKagumi(expression, dialogueKey, fallbackText) {
    kagumiExpression = expression;
    kagumiDialogueKey = dialogueKey;
    kagumiFallback = fallbackText;
    var portrait = document.getElementById('kagumi-portrait');
    var dialogue = document.getElementById('kagumi-dialogue');
    if (portrait) {
      var changed = portrait.getAttribute('data-expression') !== expression;
      portrait.setAttribute('data-expression', expression);
      if (changed && root.classList.contains('motion-on')) {
        if (kagumiShiftTimer) {
          window.clearTimeout(kagumiShiftTimer);
        }
        portrait.classList.remove('is-shifting');
        void portrait.offsetWidth;
        portrait.classList.add('is-shifting');
        kagumiShiftTimer = window.setTimeout(function () {
          portrait.classList.remove('is-shifting');
          kagumiShiftTimer = null;
        }, 280);
      }
    }
    if (dialogue) {
      dialogue.textContent = t(dialogueKey, fallbackText);
    }
  }

  function t(key, fallback) {
    if (window.HazeynI18n && typeof window.HazeynI18n.t === 'function') {
      return window.HazeynI18n.t(key);
    }
    return fallback;
  }

  /* ------------------------------------------------------------------------
     1. BIOS Diagnostic Center (Kurgusal POST Simülasyonu)
     ------------------------------------------------------------------------ */
  function clearBiosTimers() {
    biosTimers.forEach(function (id) {
      window.clearTimeout(id);
    });
    biosTimers = [];
    biosRunning = false;
  }

  function setBiosStep(step, statusKey, fallbackStatus) {
    biosStatusKey = statusKey;
    biosStatusFallback = fallbackStatus;
    var screen = document.getElementById('bios-screen');
    var statusEl = document.getElementById('bios-status');
    var ramEl = document.getElementById('bios-ram-state');
    var vgaEl = document.getElementById('bios-vga-state');
    var drvEl = document.getElementById('bios-drv-state');
    var startBtn = document.getElementById('bios-start-btn');

    if (!screen) {
      return;
    }

    screen.setAttribute('data-bios-step', String(step));
    screen.classList.toggle('is-booted', step === 4);

    if (ramEl) {
      ramEl.textContent = step >= 1 ? 'OK' : '--';
      ramEl.parentNode.classList.toggle('is-ok', step >= 1);
    }
    if (vgaEl) {
      vgaEl.textContent = step >= 2 ? 'OK' : '--';
      vgaEl.parentNode.classList.toggle('is-ok', step >= 2);
    }
    if (drvEl) {
      drvEl.textContent = step >= 3 ? 'OK' : '--';
      drvEl.parentNode.classList.toggle('is-ok', step >= 3);
    }
    if (statusEl) {
      statusEl.textContent = t(statusKey, fallbackStatus);
    }
    if (startBtn) {
      startBtn.disabled = biosRunning;
    }
  }

  function startBios() {
    if (biosRunning) {
      return;
    }
    clearBiosTimers();

    if (root.classList.contains('motion-off')) {
      setBiosStep(4, 'ws.bios.done', 'POST tamamlandı! Kurgusal sistem hazır.');
      setKagumi('happy', 'ws.kagumi.biosDone', '“Güzel. Yeniden çalışıyor.”');
      return;
    }

    biosRunning = true;
    setKagumi('focused', 'ws.kagumi.scan', '“Bir dakika. Önce bileşenleri kontrol edelim.”');
    setBiosStep(1, 'ws.bios.checkRam', 'Bellek denetleniyor...');

    biosTimers.push(window.setTimeout(function () {
      setBiosStep(2, 'ws.bios.checkVga', 'Görüntü adaptörü doğrulanıyor...');
    }, 420));

    biosTimers.push(window.setTimeout(function () {
      setBiosStep(3, 'ws.bios.checkDrv', 'Depolama ve disket taranıyor...');
    }, 840));

    biosTimers.push(window.setTimeout(function () {
      biosRunning = false;
      setBiosStep(4, 'ws.bios.done', 'POST tamamlandı! Kurgusal sistem hazır.');
      setKagumi('happy', 'ws.kagumi.biosDone', '“Güzel. Yeniden çalışıyor.”');
    }, 1260));
  }

  function resetBios() {
    clearBiosTimers();
    setBiosStep(0, 'ws.bios.idle', 'Başlatmaya hazır.');
    setKagumi('neutral', 'ws.kagumi.welcome', '“Demek atölyemi buldun. Pekâlâ… Şu eski bilgisayarı birlikte çalıştıralım.”');
  }

  function initBios() {
    var startBtn = document.getElementById('bios-start-btn');
    var resetBtn = document.getElementById('bios-reset-btn');
    if (!startBtn || !resetBtn) {
      return;
    }
    startBtn.addEventListener('click', startBios);
    resetBtn.addEventListener('click', resetBios);
  }

  /* ------------------------------------------------------------------------
     2. Hardware Lab (CPU, RAM, Depolama, GPU Bilgi Oyunu)
     ------------------------------------------------------------------------ */
  var HW_QUESTIONS = [
    { qKey: 'ws.hw.q1', answer: 'CPU', expKey: 'ws.hw.exp1' },
    { qKey: 'ws.hw.q2', answer: 'RAM', expKey: 'ws.hw.exp2' },
    { qKey: 'ws.hw.q3', answer: 'HDD/SSD', expKey: 'ws.hw.exp3' },
    { qKey: 'ws.hw.q4', answer: 'GPU', expKey: 'ws.hw.exp4' }
  ];
  var HW_CHOICES = ['CPU', 'RAM', 'HDD/SSD', 'GPU'];
  var hwIndex = 0;
  var hwScore = 0;
  var hwAnswered = false;
  var hwLastCorrect = false;
  var hwSelectedChoice = null;
  var hwFinished = false;

  function renderHardwareLab(focusTarget) {
    var scoreEl = document.getElementById('hw-score');
    var stepEl = document.getElementById('hw-step');
    var questionEl = document.getElementById('hw-question');
    var optionsEl = document.getElementById('hw-options');
    var feedbackEl = document.getElementById('hw-feedback');
    var nextBtn = document.getElementById('hw-next-btn');
    var replayBtn = document.getElementById('hw-replay-btn');
    if (!questionEl || !optionsEl) {
      return;
    }

    if (scoreEl) {
      scoreEl.textContent = t('ws.hw.scoreLabel', 'Puan: ') + hwScore + ' / ' + HW_QUESTIONS.length;
    }

    if (hwFinished) {
      if (stepEl) {
        stepEl.textContent = t('ws.hw.finishedTag', 'Tamamlandı');
      }
      questionEl.textContent = t('ws.hw.finishMsg', 'Test tamamlandı! Tekrar oynayarak bilgilerini pekiştirebilirsin.');
      while (optionsEl.firstChild) {
        optionsEl.removeChild(optionsEl.firstChild);
      }
      if (feedbackEl) {
        feedbackEl.textContent = '';
      }
      if (nextBtn) nextBtn.hidden = true;
      if (replayBtn) {
        replayBtn.hidden = false;
        if (focusTarget === 'replay') {
          replayBtn.focus();
        }
      }
      return;
    }

    var current = HW_QUESTIONS[hwIndex];
    if (stepEl) {
      stepEl.textContent = (hwIndex + 1) + ' / ' + HW_QUESTIONS.length;
    }
    questionEl.textContent = t(current.qKey, '');

    while (optionsEl.firstChild) {
      optionsEl.removeChild(optionsEl.firstChild);
    }

    var firstOptionBtn = null;
    HW_CHOICES.forEach(function (choice) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hw-option-btn';
      btn.textContent = choice;
      btn.disabled = hwAnswered;
      if (!firstOptionBtn) {
        firstOptionBtn = btn;
      }
      if (hwAnswered) {
        if (choice === current.answer) {
          btn.classList.add('is-correct');
        } else if (choice === hwSelectedChoice && !hwLastCorrect) {
          btn.classList.add('is-wrong');
        }
      }
      btn.addEventListener('click', function () {
        if (hwAnswered) {
          return;
        }
        hwAnswered = true;
        hwSelectedChoice = choice;
        hwLastCorrect = choice === current.answer;
        if (hwLastCorrect) {
          hwScore += 1;
          setKagumi('happy', 'ws.kagumi.hwCorrect', '“Doğru. Temelleri biliyorsun.”');
        } else {
          setKagumi('focused', 'ws.kagumi.hwWrong', '“Sorun değil. Bir kez daha düşünelim.”');
        }
        renderHardwareLab('next');
      });
      optionsEl.appendChild(btn);
    });

    if (feedbackEl) {
      if (!hwAnswered) {
        feedbackEl.textContent = '';
      } else {
        feedbackEl.textContent =
          (hwLastCorrect ? t('ws.hw.correct', 'Doğru! ') : t('ws.hw.wrong', 'Yanlış. ')) +
          t(current.expKey, '');
      }
    }
    if (nextBtn) {
      nextBtn.hidden = !hwAnswered;
      nextBtn.textContent =
        hwIndex === HW_QUESTIONS.length - 1
          ? t('ws.hw.finishBtn', 'Sonucu Gör')
          : t('ws.hw.nextBtn', 'Sonraki');
      if (focusTarget === 'next' && !nextBtn.hidden) {
        nextBtn.focus();
      }
    }
    if (replayBtn) {
      replayBtn.hidden = true;
    }
    if (focusTarget === 'first-option' && firstOptionBtn) {
      firstOptionBtn.focus();
    }
  }

  function resetHardwareLab(focusFirst) {
    hwIndex = 0;
    hwScore = 0;
    hwAnswered = false;
    hwLastCorrect = false;
    hwSelectedChoice = null;
    hwFinished = false;
    renderHardwareLab(focusFirst ? 'first-option' : null);
  }

  function initHardwareLab() {
    var nextBtn = document.getElementById('hw-next-btn');
    var replayBtn = document.getElementById('hw-replay-btn');
    if (!nextBtn || !replayBtn) {
      return;
    }
    nextBtn.addEventListener('click', function () {
      if (hwIndex < HW_QUESTIONS.length - 1) {
        hwIndex += 1;
        hwAnswered = false;
        hwSelectedChoice = null;
        renderHardwareLab('first-option');
      } else {
        hwFinished = true;
        renderHardwareLab('replay');
      }
    });
    replayBtn.addEventListener('click', function () {
      resetHardwareLab(true);
      setKagumi('neutral', 'ws.kagumi.welcome', '“Demek atölyemi buldun. Pekâlâ… Şu eski bilgisayarı birlikte çalıştıralım.”');
    });
    renderHardwareLab(null);
  }

  /* ------------------------------------------------------------------------
     3. CRT Calibration Center (Saf CSS data-nitelikleri)
     ------------------------------------------------------------------------ */
  function syncCrtButtons() {
    var screen = document.getElementById('crt-screen');
    if (!screen) {
      return;
    }
    var brightness = screen.getAttribute('data-brightness');
    var scanlines = screen.getAttribute('data-scanlines');
    var mode = screen.getAttribute('data-mode');

    document.querySelectorAll('[data-crt-brightness]').forEach(function (btn) {
      var active = btn.getAttribute('data-crt-brightness') === brightness;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-crt-scanlines]').forEach(function (btn) {
      var active = btn.getAttribute('data-crt-scanlines') === scanlines;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    document.querySelectorAll('[data-crt-mode]').forEach(function (btn) {
      var active = btn.getAttribute('data-crt-mode') === mode;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function initCrtCalibration() {
    var screen = document.getElementById('crt-screen');
    var controls = document.getElementById('crt-controls');
    var resetBtn = document.getElementById('crt-reset-btn');
    if (!screen || !controls) {
      return;
    }

    controls.addEventListener('click', function (event) {
      var bBtn = event.target.closest('[data-crt-brightness]');
      if (bBtn) {
        screen.setAttribute('data-brightness', bBtn.getAttribute('data-crt-brightness'));
        syncCrtButtons();
        return;
      }
      var sBtn = event.target.closest('[data-crt-scanlines]');
      if (sBtn) {
        screen.setAttribute('data-scanlines', sBtn.getAttribute('data-crt-scanlines'));
        syncCrtButtons();
        return;
      }
      var mBtn = event.target.closest('[data-crt-mode]');
      if (mBtn) {
        screen.setAttribute('data-mode', mBtn.getAttribute('data-crt-mode'));
        syncCrtButtons();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        screen.setAttribute('data-brightness', 'normal');
        screen.setAttribute('data-scanlines', 'on');
        screen.setAttribute('data-mode', 'color');
        syncCrtButtons();
        setKagumi('neutral', 'ws.kagumi.welcome', '“Demek atölyemi buldun. Pekâlâ… Şu eski bilgisayarı birlikte çalıştıralım.”');
      });
    }

    syncCrtButtons();
  }

  initBios();
  initHardwareLab();
  initCrtCalibration();

  function resetCrt() {
    var screen = document.getElementById('crt-screen');
    if (!screen) {
      return;
    }
    screen.setAttribute('data-brightness', 'normal');
    screen.setAttribute('data-scanlines', 'on');
    screen.setAttribute('data-mode', 'color');
    syncCrtButtons();
  }

  document.addEventListener('hazeyn:pageleave', function () {
    clearBiosTimers();
    if (kagumiShiftTimer) { window.clearTimeout(kagumiShiftTimer); kagumiShiftTimer = null; }
    resetBios();
    resetHardwareLab(false);
    resetCrt();
  });

  document.addEventListener('hazeyn:pagechange', function () {
    initBios();
    initHardwareLab();
    initCrtCalibration();
  });

  document.addEventListener('hazeyn:languagechange', function () {
    renderHardwareLab(null);
    var screen = document.getElementById('crt-screen');
    if (screen) {
      syncCrtButtons();
    }
    var biosScreen = document.getElementById('bios-screen');
    if (biosScreen) {
      var step = Number(biosScreen.getAttribute('data-bios-step')) || 0;
      setBiosStep(step, biosStatusKey, biosStatusFallback);
    }
    setKagumi(kagumiExpression, kagumiDialogueKey, kagumiFallback);
  });

  document.addEventListener('hazeyn:discoveriesreset', function () {
    resetBios();
    resetHardwareLab(false);
    resetCrt();
    setKagumi('neutral', 'ws.kagumi.welcome', '“Demek atölyemi buldun. Pekâlâ… Şu eski bilgisayarı birlikte çalıştıralım.”');
  });
})();
