/* OneEightPony-Hymne: leiser Autoplay-Versuch, echter Frequenzmesser, lokale Audiodatei. */
(() => {
  "use strict";
  const AUDIO_ASSET = "../assets/audio/oneeightpony-hymne.mp3";
  const script = document.currentScript;
  if (!AUDIO_ASSET || !script?.src) return;
  const asset = new URL(AUDIO_ASSET, script.src);
  if (asset.origin !== location.origin) return;
  const key = "ponybook.hymne.v1";
  const preferenceKey = "ponybook.hymne.preferences.v2";
  fetch(asset.href, { method: "HEAD", credentials: "same-origin", cache: "no-cache" })
    .then(response => {
      if (response.ok && /^audio\//i.test(response.headers.get("content-type") || "")) initialise(asset.href);
    }).catch(() => {});

  function initialise(url) {
    if (window.__ponybookHymn) return;
    window.__ponybookHymn = true;
    const audio = new Audio();
    audio.preload = "none";
    audio.loop = true;
    audio.src = url;
    let state = {}, prefs = {};
    try { state = JSON.parse(sessionStorage.getItem(key) || "{}") || {}; } catch (_) {}
    try { prefs = JSON.parse(localStorage.getItem(preferenceKey) || "{}") || {}; } catch (_) {}
    let volume = Number.isFinite(prefs.volume) ? Math.min(1, Math.max(0, prefs.volume)) : 0.08;
    // New visits start enabled; mute persists within this browser tab/session.
    let enabled = state.enabled !== false;
    let resumeAt = Number.isFinite(state.time) ? Math.max(0, state.time) : 0;
    audio.volume = volume;
    if (enabled) audio.preload = "auto";
    let control, button, range, status, bars = [];
    let failed = false, busy = false, blocked = false, hidden = false;
    let lastSaved = 0, reel = null;
    let context, analyser, gain, bins, frame = 0, lastMeterUpdate = 0;
    const rest = [0.26, 0.55, 0.85, 0.43, 0.65];

    function copy() {
      const en = document.documentElement.lang.toLowerCase().startsWith("en");
      return en ? {
        music: "Music", play: "Unmute music", pause: "Mute music",
        volume: "Music volume", error: "Playback could not start.",
        blocked: "Music starts after your first interaction. Click to play now."
      } : {
        music: "Musik", play: "Musik einschalten", pause: "Musik stummschalten",
        volume: "Musiklautstärke", error: "Wiedergabe konnte nicht gestartet werden.",
        blocked: "Musik startet nach deiner ersten Interaktion. Jetzt klicken zum Abspielen."
      };
    }

    function save() {
      try { sessionStorage.setItem(key, JSON.stringify({
        time: audio.currentTime > 0 ? audio.currentTime : resumeAt, enabled
      })); } catch (_) {}
      try { localStorage.setItem(preferenceKey, JSON.stringify({ volume })); } catch (_) {}
    }

    function setVolume() {
      if (gain) { gain.gain.value = volume; audio.volume = 1; }
      else audio.volume = volume;
    }

    function render() {
      if (!control?.isConnected || !button) return;
      const t = copy(), playing = !audio.paused && !audio.ended;
      button.setAttribute("aria-label", playing ? t.pause : t.play);
      button.title = playing ? t.pause : blocked && enabled ? t.blocked : t.play;
      button.setAttribute("aria-pressed", String(playing));
      button.setAttribute("data-state", playing ? "playing" : blocked && enabled ? "ready" : "paused");
      const speaker = button.querySelector(".pb-hymn-speaker");
      speaker.innerHTML = playing && volume > 0
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15 9a4 4 0 0 1 0 6M18 5a9 9 0 0 1 0 14"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 6 6m0-6-6 6"/></svg>';
      range.setAttribute("aria-label", t.volume);
      range.title = t.volume;
      range.value = String(Math.round(volume * 100));
      updateMeter();
    }

    function make(tag, className) {
      const el = document.createElement(tag);
      if (className) el.className = className;
      return el;
    }

    function meterStep() {
      frame = 0;
      if (!analyser || audio.paused || volume === 0 || hidden || !control?.isConnected) return;
      // In reduced-motion mode, show real audio activity with responsive discrete updates.
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
      const now = Date.now();
      if (reduced && now - lastMeterUpdate < 50) {
        frame = requestAnimationFrame(meterStep);
        return;
      }
      lastMeterUpdate = now;
      analyser.getByteFrequencyData(bins);
      // Five logarithmically spaced bands: bass through upper midrange.
      const edges = [45, 180, 400, 900, 2200, 7000];
      const boost = [1.32, 1.48, 1.68, 2.0, 2.4];
      const hzPerBin = context.sampleRate / analyser.fftSize;
      bars.forEach((bar, i) => {
        const first = Math.max(1, Math.floor(edges[i] / hzPerBin));
        const last = Math.min(bins.length, Math.max(first + 1, Math.ceil(edges[i + 1] / hzPerBin)));
        let total = 0, peak = 0;
        for (let bin = first; bin < last; bin++) {
          total += bins[bin]; peak = Math.max(peak, bins[bin]);
        }
        const energy = .62 * (total / Math.max(1, last-first)) + .38 * peak;
        const level = Math.min(1, Math.max(.07, (energy - 14) / 190 * boost[i]));
        bar.style.setProperty("--pb-level", String(level));
      });
      frame = requestAnimationFrame(meterStep);
    }

    function updateMeter() {
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      if (!audio.paused && analyser && volume > 0 && !hidden) {
        frame = requestAnimationFrame(meterStep);
      } else {
        bars.forEach((bar, i) => bar.style.setProperty("--pb-level", String(rest[i])));
      }
    }

    // Only connect a running audio context: a suspended context would mute media.
    function enableAnalyser() {
      if (analyser || failed) return;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      try {
        context ||= new AudioContext();
        const connect = () => {
          if (analyser || context.state !== "running" || failed) return;
          const source = context.createMediaElementSource(audio);
          analyser = context.createAnalyser();
          analyser.fftSize = 1024;
          analyser.smoothingTimeConstant = .18;
          gain = context.createGain();
          bins = new Uint8Array(analyser.frequencyBinCount);
          source.connect(analyser);
          analyser.connect(gain);
          gain.connect(context.destination);
          setVolume();
          updateMeter();
        };
        if (context.state === "running") connect();
        else context.resume().then(connect).catch(() => {});
      } catch (_) { /* Native media playback remains available with a static icon. */ }
    }

    function start(fromGesture = false) {
      if (failed || hidden || !enabled || busy || reel || !audio.paused) return;
      if (fromGesture) enableAnalyser();
      busy = true;
      if (resumeAt > 0) { try { audio.currentTime = resumeAt; } catch (_) {} }
      audio.play().then(() => {
        blocked = false;
        resumeAt = 0;
        if (!enabled || reel || hidden) { audio.pause(); return; }
        enableAnalyser();
      }).catch(() => {
        blocked = true;
        if (fromGesture && status) status.textContent = copy().error;
      }).finally(() => { busy = false; render(); });
    }

    function mount() {
      if (failed) return;
      const header = document.querySelector(".md-header__inner");
      if (!header) return;
      if (control?.isConnected && control.parentNode === header) { render(); return; }
      control?.remove();
      control = make("div", "pb-hymn");
      button = make("button", "pb-hymn-toggle");
      button.type = "button";
      const speaker = make("span", "pb-hymn-speaker");
      speaker.setAttribute("aria-hidden", "true");
      const icon = make("span", "pb-hymn-icon");
      icon.setAttribute("aria-hidden", "true");
      bars = rest.map((level) => {
        const bar = make("span", "pb-hymn-bar");
        bar.style.setProperty("--pb-level", String(level));
        return bar;
      });
      icon.append(...bars);
      button.append(speaker, icon);
      range = make("input", "pb-hymn-volume");
      range.type = "range"; range.min = "0"; range.max = "100"; range.step = "1";
      status = make("span", "pb-hymn-status");
      status.setAttribute("role", "status"); status.setAttribute("aria-live", "polite");
      control.append(button, range, status);
      const search = header.querySelector(".md-search");
      if (search?.parentNode === header) header.insertBefore(control, search);
      else header.append(control);

      range.addEventListener("input", () => {
        volume = Number(range.value) / 100;
        setVolume(); save(); render();
      });
      button.addEventListener("click", () => {
        status.textContent = "";
        if (!audio.paused || (enabled && busy)) {
          enabled = false; blocked = false; audio.pause(); save(); render();
        } else {
          enabled = true; save(); start(true);
        }
      });
      render();
    }

    function interaction(event) {
      if (event.target?.closest?.(".pb-hymn-toggle, video:not(.pb-hero-ride-video), audio")) return;
      if (!enabled || reel || hidden || failed) return;
      if (audio.paused) start(true);
      else enableAnalyser();
    }
    // Normal browser gesture fallback, no autoplay-policy workaround.
    document.addEventListener("pointerup", interaction, true);
    document.addEventListener("touchend", interaction, true);
    document.addEventListener("click", interaction, true);
    document.addEventListener("keydown", interaction, true);
    // Pause soundtrack over any video; restore only if the visitor allowed music.
    document.addEventListener("play", event => {
      if (event.target?.tagName !== "VIDEO" || event.target.classList?.contains("pb-hero-ride-video")) return;
      reel = event.target; audio.pause();
    }, true);
    function videoStopped(event) {
      if (event.target !== reel) return;
      reel = null; start();
    }
    document.addEventListener("pause", videoStopped, true);
    document.addEventListener("ended", videoStopped, true);
    audio.addEventListener("play", render);
    audio.addEventListener("pause", () => { save(); render(); });
    audio.addEventListener("ended", render);
    audio.addEventListener("timeupdate", () => {
      if (Date.now() - lastSaved >= 5000) { lastSaved = Date.now(); save(); }
    });
    audio.addEventListener("error", () => { failed = true; control?.remove(); updateMeter(); });
    window.addEventListener("pagehide", () => { hidden = true; save(); audio.pause(); });
    window.addEventListener("pageshow", () => { if (hidden) { hidden = false; start(); } });
    if (typeof document$ !== "undefined" && document$?.subscribe) document$.subscribe(mount);
    else mount();
    start();
  }
})();
