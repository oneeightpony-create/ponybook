/* Optional OneEightPony-Hymne. Kein Autoplay, keine externen Dienste. */
(() => {
  "use strict";
  // Freigegebene 3:00-Fassung, weboptimierte Kopie aus Martins Original.
  // Auf "" setzen, um den Player vollständig und ohne Netzwerkanfrage abzuschalten.
  const AUDIO_ASSET = "../assets/audio/oneeightpony-hymne.mp3";
  const script = document.currentScript;
  // Kein DOM-Element und keine Netzwerkanfrage ohne freigegebene Konfiguration.
  if (!AUDIO_ASSET || !script?.src) return;

  const asset = new URL(AUDIO_ASSET, script.src);
  if (asset.origin !== location.origin) return;
  const key = "ponybook.hymne.v1";

  // GitHub Pages liefert auch für manche fehlende URLs HTML. Nur echte Audiodateien akzeptieren.
  fetch(asset.href, { method: "HEAD", credentials: "same-origin", cache: "no-cache" })
    .then((response) => {
      if (!response.ok || !/^audio\//i.test(response.headers.get("content-type") || "")) return;
      initialise(asset.href);
    })
    .catch(() => { /* Ohne verwendbare Datei bleibt die Oberfläche unverändert. */ });

  function initialise(url) {
    if (window.__ponybookHymn) return;
    window.__ponybookHymn = true;

    const audio = new Audio();
    audio.preload = "none";
    audio.loop = true;
    audio.src = url;
    let state = {};
    try { state = JSON.parse(sessionStorage.getItem(key) || "{}") || {}; } catch (_) {}
    let volume = Number.isFinite(state.volume) ? Math.min(1, Math.max(0, state.volume)) : 0.12;
    let resumeAt = Number.isFinite(state.time) ? Math.max(0, state.time) : 0;
    audio.volume = volume;
    let control = null;
    let button = null;
    let range = null;
    let status = null;
    let failed = false;
    let busy = false;
    let lastSaved = 0;

    function copy() {
      const en = document.documentElement.lang.toLowerCase().startsWith("en");
      return en ? {
        music: "Music", play: "Play the OneEightPony anthem", pause: "Pause the OneEightPony anthem",
        volume: "Music volume", error: "Playback could not start."
      } : {
        music: "Musik", play: "OneEightPony-Hymne abspielen", pause: "OneEightPony-Hymne pausieren",
        volume: "Musiklautstärke", error: "Wiedergabe konnte nicht gestartet werden."
      };
    }

    function save() {
      try {
        sessionStorage.setItem(key, JSON.stringify({
          volume,
          time: audio.currentTime > 0 ? audio.currentTime : resumeAt
        }));
      } catch (_) { /* Private/Safari-Speichermodus: keine zwingende Abhängigkeit. */ }
    }

    function render() {
      if (!control?.isConnected || !button) return;
      const t = copy();
      const playing = !audio.paused && !audio.ended;
      button.setAttribute("aria-label", playing ? t.pause : t.play);
      button.title = playing ? t.pause : t.play;
      button.setAttribute("aria-pressed", String(playing));
      button.disabled = busy;
      button.querySelector(".pb-hymn-icon").textContent = playing ? "Ⅱ" : "♪";
      button.querySelector(".pb-hymn-text").textContent = t.music;
      range.setAttribute("aria-label", t.volume);
      range.title = t.volume;
      range.value = String(Math.round(volume * 100));
    }

    function make(tag, className) {
      const el = document.createElement(tag);
      if (className) el.className = className;
      return el;
    }

    function mount() {
      if (failed) return;
      const header = document.querySelector(".md-header__inner");
      if (!header) return;
      if (control?.isConnected && control.parentNode === header) {
        render();
        return;
      }
      control?.remove();
      control = make("div", "pb-hymn");
      button = make("button", "pb-hymn-toggle");
      button.type = "button";
      const icon = make("span", "pb-hymn-icon");
      icon.setAttribute("aria-hidden", "true");
      const label = make("span", "pb-hymn-text");
      label.setAttribute("aria-hidden", "true");
      button.append(icon, label);
      range = make("input", "pb-hymn-volume");
      range.type = "range";
      range.min = "0";
      range.max = "100";
      range.step = "1";
      status = make("span", "pb-hymn-status");
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      control.append(button, range, status);
      const search = header.querySelector(".md-search");
      if (search?.parentNode === header) header.insertBefore(control, search);
      else header.append(control);

      range.addEventListener("input", () => {
        volume = Number(range.value) / 100;
        audio.volume = volume;
        save();
      });

      button.addEventListener("click", () => {
        if (busy) return;
        status.textContent = "";
        if (!audio.paused) {
          audio.pause();
          return;
        }
        // Nur dieser ausdrückliche Klick darf play() aufrufen.
        busy = true;
        if (resumeAt > 0) {
          try { audio.currentTime = resumeAt; } catch (_) {}
        }
        render();
        audio.play().then(() => {
          resumeAt = 0;
        }).catch(() => {
          status.textContent = copy().error;
        }).finally(() => {
          busy = false;
          render();
        });
      });
      render();
    }

    audio.addEventListener("play", render);
    audio.addEventListener("pause", () => { save(); render(); });
    audio.addEventListener("ended", render);
    audio.addEventListener("timeupdate", () => {
      if (Date.now() - lastSaved >= 5000) { lastSaved = Date.now(); save(); }
    });
    audio.addEventListener("error", () => {
      failed = true;
      control?.remove();
    });
    window.addEventListener("pagehide", () => { save(); audio.pause(); });

    // Material-Instant-Navigation: denselben Audio-Knoten im Speicher behalten,
    // ggf. Bedienelement in den aktualisierten Header setzen.
    if (typeof document$ !== "undefined" && document$?.subscribe) {
      document$.subscribe(mount);
    } else {
      mount();
    }
  }
})();
