/* ==========================================================================
   Hazeyn.net — F9.1 Hazeyn Sound System
   Yerel, özgün MP3 döngüleri ve isteğe bağlı arayüz sesi. Ses varsayılan
   olarak kapalıdır; kayıtlı müzik tercihi ancak kullanıcı etkileşimi ile sürer.
   ========================================================================== */

(function () {
  'use strict';

  var POSITION_KEY = 'hazeyn-audio-position';
  var STORAGE_KEY = 'hazeyn-audio';
  var AUDIO_MANIFEST = {
    tracks: {
      '1998': { title: 'Dial-Up Dreams', src: 'assets/audio/music/dial-up-dreams.mp3' },
      '2007': { title: 'Digital Paradise', src: 'assets/audio/music/digital-paradise.mp3' },
      '2014': { title: 'Tokyo Afterglow', src: 'assets/audio/music/tokyo-afterglow.mp3' }
    },
    sfx: { src: 'assets/audio/sfx/glass-click.mp3' }
  };
  var DEFAULT_STATE = { music: false, sfx: false, muted: false, volume: 50 };
  var root = document.documentElement;
  var panel = document.getElementById('sound-panel');
  var toggleButtons = document.querySelectorAll('.sound-btn');
  var musicAudio = null;
  var clickAudio = null;
  var state = readState();
  var musicStatus = state.music ? 'waiting' : 'idle';
  var sfxFailed = false;
  var playRequest = 0;
  var clickRequest = 0;
  var resume = readResumePosition();

  function clampVolume(value) {
    var num = Number(value);
    return Number.isFinite(num) ? Math.max(0, Math.min(100, Math.round(num))) : DEFAULT_STATE.volume;
  }

  function readState() {
    try {
      var parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
      if (parsed && typeof parsed === 'object') {
        return {
          music: parsed.music === true,
          sfx: parsed.sfx === true,
          muted: parsed.muted === true,
          volume: typeof parsed.volume === 'number' ? clampVolume(parsed.volume) : DEFAULT_STATE.volume
        };
      }
    } catch (error) {
      /* Depolama kullanılamıyorsa varsayılan kapalı durumla devam et. */
    }
    return { music: false, sfx: false, muted: false, volume: DEFAULT_STATE.volume };
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* Sessiz geri dönüş. */
    }
  }

  function t(key, fallback) {
    if (window.HazeynI18n && typeof window.HazeynI18n.t === 'function') {
      return window.HazeynI18n.t(key);
    }
    return fallback;
  }

  function getTrack() {
    var theme = root.getAttribute('data-theme');
    if (!Object.prototype.hasOwnProperty.call(AUDIO_MANIFEST.tracks, theme)) {
      theme = '2007';
    }
    return { theme: theme, track: AUDIO_MANIFEST.tracks[theme] };
  }

  // Only restore an actively playing, explicitly opted-in session after a real
  // reload. Normal portal navigation keeps the original Audio object untouched.
  function readResumePosition() {
    try {
      var raw = window.sessionStorage.getItem(POSITION_KEY);
      window.sessionStorage.removeItem(POSITION_KEY);
      var saved = JSON.parse(raw);
      if (state.music && !state.muted && state.volume > 0 && saved &&
          saved.theme === getTrack().theme && Number.isFinite(saved.time) &&
          saved.time >= 0 && saved.time <= 30 && Number.isFinite(saved.stamp) &&
          Date.now() >= saved.stamp && Date.now() - saved.stamp < 120000) {
        return saved;
      }
    } catch (error) {
      /* file:// and private browsing may isolate or disable session storage. */
    }
    return null;
  }

  function saveResumePosition() {
    try {
      if (state.music && musicAudio && !musicAudio.paused &&
          musicAudio.getAttribute('src') === getTrack().track.src &&
          Number.isFinite(musicAudio.currentTime)) {
        window.sessionStorage.setItem(POSITION_KEY, JSON.stringify({
          theme: getTrack().theme, time: musicAudio.currentTime, stamp: Date.now()
        }));
      } else {
        window.sessionStorage.removeItem(POSITION_KEY);
      }
    } catch (error) {
      /* No storage means a regular opt-in resume is still available. */
    }
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && el.textContent !== value) {
      el.textContent = value;
    }
  }

  function setPill(id, active, label) {
    var pill = document.getElementById(id);
    if (pill) {
      pill.classList.toggle('is-on', active);
      if (pill.textContent !== label) {
        pill.textContent = label;
      }
    }
  }

  function updateControls() {
    var musicToggle = document.getElementById('sound-music-toggle');
    var sfxToggle = document.getElementById('sound-sfx-toggle');
    var muteBtn = document.getElementById('sound-mute-btn');
    var volumeSlider = document.getElementById('sound-volume-slider');
    var active = getTrack();
    var musicLabel = state.music ? t('sound.on', 'Açık') : t('sound.off', 'Kapalı');
    var sfxLabel = state.sfx ? t('sound.on', 'Açık') : t('sound.off', 'Kapalı');
    var status = t('sound.statusReady', 'Müzik ve efektler isteğe bağlıdır.');
    var musicPill = musicLabel;

    if (state.music && !state.muted && state.volume > 0) {
      if (musicStatus === 'waiting') {
        musicPill = t('sound.waiting', 'Bekliyor');
        status = t('sound.statusWaiting', 'Müziği sürdürmek için sayfayla etkileşim kurun.');
      } else if (musicStatus === 'loading') {
        musicPill = t('sound.loading', 'Yükleniyor');
        status = t('sound.statusLoading', 'Parça yükleniyor...');
      } else if (musicStatus === 'playing') {
        musicPill = t('sound.playing', 'Çalıyor');
        status = t('sound.statusPlaying', 'Ortam müziği döngüde çalıyor.');
      }
    }
    if (state.muted || state.volume === 0) {
      status = t('sound.statusMuted', 'Ses şu anda sessiz.');
    }
    if (musicStatus === 'error') {
      status = t('sound.statusMusicError', 'Müzik oynatılamadı. Yeniden açmayı deneyin.');
    } else if (sfxFailed) {
      status = t('sound.statusSfxError', 'Efekt oynatılamadı. Yeniden açmayı deneyin.');
    }

    if (musicToggle) {
      musicToggle.disabled = false;
      musicToggle.setAttribute('aria-pressed', String(state.music));
      musicToggle.textContent = musicLabel;
    }
    if (sfxToggle) {
      sfxToggle.disabled = false;
      sfxToggle.setAttribute('aria-pressed', String(state.sfx));
      sfxToggle.textContent = sfxLabel;
    }
    if (muteBtn) {
      muteBtn.setAttribute('aria-pressed', String(state.muted));
      muteBtn.classList.toggle('is-muted', state.muted);
      muteBtn.textContent = state.muted ? t('sound.unmute', 'Sesi Aç') : t('sound.mute', 'Sessize Al');
    }
    if (volumeSlider) {
      volumeSlider.value = String(state.volume);
    }

    setPill('sound-music-state', state.music, musicPill);
    setPill('sound-sfx-state', state.sfx, sfxLabel);
    setText('sound-status', status);
    setText('sound-volume-value', state.muted ? '0%' : state.volume + '%');
    setText('sound-track-name', active.track.title);
    setText('sound-track-era', active.theme + ' • MP3');
  }

  function setPanelOpen(isOpen, returnFocus) {
    if (!panel) {
      return;
    }
    panel.hidden = !isOpen;
    toggleButtons.forEach(function (btn) {
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.classList.toggle('is-panel-open', isOpen);
    });
    if (!isOpen && returnFocus && toggleButtons.length > 0) {
      toggleButtons[0].focus();
    }
  }

  function applyAudioLevels() {
    var effectiveVolume = state.muted ? 0 : state.volume / 100;
    if (musicAudio) {
      musicAudio.volume = effectiveVolume;
      musicAudio.muted = state.muted;
    }
    if (clickAudio) {
      clickAudio.volume = effectiveVolume * 0.55;
      clickAudio.muted = state.muted;
    }
  }

  function handleMusicFailure(error, request) {
    if (request !== playRequest || !state.music) {
      return;
    }
    if (error && error.name === 'NotAllowedError') {
      musicStatus = 'waiting';
    } else if (error && error.name === 'AbortError') {
      musicStatus = 'waiting';
    } else {
      musicStatus = 'error';
      if (musicAudio) musicAudio.pause();
      musicAudio = null;
      resume = null;
      state.music = false;
      saveState();
    }
    updateControls();
  }

  function syncMusicPlayback() {
    var active = getTrack().track;
    if (!state.music || state.muted || state.volume === 0) {
      playRequest += 1;
      if (musicAudio) {
        musicAudio.pause();
      }
      if (musicStatus !== 'error') {
        musicStatus = state.music ? 'waiting' : 'idle';
      }
      updateControls();
      return;
    }
    if (!musicAudio) {
      musicAudio = new window.Audio();
      musicAudio.loop = true;
      musicAudio.preload = 'none';
    }
    var changed = musicAudio.getAttribute('src') !== active.src;
    if (changed) {
      playRequest += 1;
      musicAudio.pause();
      musicAudio.setAttribute('src', active.src);
      if (resume && resume.theme === getTrack().theme) {
        try { musicAudio.currentTime = resume.time; } catch (error) { /* Start normally. */ }
      }
      resume = null;
    } else if (musicStatus === 'loading' || (musicStatus === 'playing' && !musicAudio.paused)) {
      applyAudioLevels();
      return;
    }

    var request = ++playRequest;
    musicStatus = 'loading';
    applyAudioLevels();
    updateControls();

    try {
      var promise = musicAudio.play();
      if (promise && typeof promise.then === 'function') {
        promise.then(function () {
          if (request === playRequest && state.music) {
            musicStatus = 'playing';
            updateControls();
          }
        }).catch(function (error) {
          handleMusicFailure(error, request);
        });
      } else {
        musicStatus = 'playing';
        updateControls();
      }
    } catch (error) {
      handleMusicFailure(error, request);
    }
  }

  function playClick() {
    if (!state.sfx || state.muted || state.volume === 0) {
      return;
    }
    if (!clickAudio) {
      clickAudio = new window.Audio();
      clickAudio.preload = 'none';
      clickAudio.setAttribute('src', AUDIO_MANIFEST.sfx.src);
    }

    var request = ++clickRequest;
    function fail(error) {
      if (request !== clickRequest || !state.sfx || (error && (error.name === 'AbortError' || error.name === 'NotAllowedError'))) {
        return;
      }
      state.sfx = false;
      clickAudio = null;
      sfxFailed = true;
      saveState();
      updateControls();
    }

    applyAudioLevels();
    try {
      clickAudio.currentTime = 0;
      var promise = clickAudio.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(fail);
      }
    } catch (error) {
      fail(error);
    }
  }

  function updateSoundButtons() {
    toggleButtons.forEach(function (btn) {
      btn.disabled = false;
      btn.setAttribute('aria-controls', 'sound-panel');
      btn.setAttribute('aria-label', t('sound.togglePanelAria', 'Ses panelini aç veya kapat'));
      btn.setAttribute('title', t('sound.panelTitle', 'Ses Ayarları'));
    });
  }

  updateSoundButtons();
  updateControls();
  window.addEventListener('pagehide', saveResumePosition);
  if (resume) syncMusicPlayback();

  document.addEventListener('click', function (event) {
    if (!event.target || typeof event.target.closest !== 'function') {
      return;
    }
    var target = event.target;
    var openBtn = target.closest('.sound-btn');
    var interactive = target.closest('button:not(:disabled), a[href], input[type="radio"]:not(:disabled), input[type="checkbox"]:not(:disabled)');

    if (openBtn && panel) {
      setPanelOpen(panel.hidden, false);
    } else if (target.closest('#sound-close-btn')) {
      setPanelOpen(false, true);
    } else if (target.closest('#sound-music-toggle')) {
      state.music = !state.music;
      musicStatus = state.music ? 'waiting' : 'idle';
      saveState();
      syncMusicPlayback();
    } else if (target.closest('#sound-sfx-toggle')) {
      state.sfx = !state.sfx;
      sfxFailed = false;
      if (!state.sfx && clickAudio) {
        clickRequest += 1;
        clickAudio.pause();
      }
      saveState();
    } else if (target.closest('#sound-mute-btn')) {
      state.muted = !state.muted;
      saveState();
      applyAudioLevels();
      syncMusicPlayback();
    } else if (panel && !panel.hidden && !target.closest('#sound-panel')) {
      setPanelOpen(false, false);
    }

    if (event.isTrusted && state.music && musicStatus === 'waiting') {
      syncMusicPlayback();
    }
    if (event.isTrusted && interactive) {
      playClick();
    }
    updateControls();
  });

  document.addEventListener('input', function (event) {
    if (event.target && event.target.id === 'sound-volume-slider') {
      state.volume = clampVolume(event.target.value);
      if (state.volume > 0 && state.muted) {
        state.muted = false;
      }
      saveState();
      applyAudioLevels();
      if (state.volume === 0 || (state.music && musicStatus === 'waiting')) {
        syncMusicPlayback();
      }
      updateControls();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && panel && !panel.hidden) {
      setPanelOpen(false, true);
    }
  });

  document.addEventListener('hazeyn:themechange', function () {
    if (state.music) {
      musicStatus = 'waiting';
      syncMusicPlayback();
    }
    updateControls();
  });

  document.addEventListener('hazeyn:languagechange', function () {
    updateSoundButtons();
    updateControls();
  });
})();
