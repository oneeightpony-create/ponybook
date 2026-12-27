# Freiwillige OneEightPony-Hymne

Die freigegebene 3:00-Fassung von „ONE / EIGHT – THE PONY BEAT“ (179,88 s) ist als Web-MP3 in `docs/assets/audio/oneeightpony-hymne.mp3` hinterlegt. Die weboptimierte Version verwendet 112 kbit/s und -8 dB Absenkung ohne Schnitt oder sonstige musikalische Änderungen. Das Original bleibt unverändert. 

- Keine automatisch gestartete Wiedergabe. Play/Pause und Lautstärke befinden sich in der Kopfzeile. Startlautstärke im Browser 12 %, sofern das Gerät programmatische Lautstärke erlaubt.
- Navigation innerhalb der Website behält dieselbe Audio-Instanz; ein vollständiges Neuladen (auch Sprachwechsel, je nach Implementierung) stoppt die Wiedergabe. Beim nächsten freiwilligen Start kann die Position wiederhergestellt werden.
- Nur lokale, ausdrücklich freigegebene Audiodateien; keine Drittanbieter-Abhängigkeit, kein Tracking. Bei fehlender Konfiguration/ungültiger Datei wird kein Schalter angezeigt. Zum Deaktivieren `AUDIO_ASSET` in `docs/javascripts/pony-hymne.js` auf leeren String setzen.
- Die UI ist deutsch/englisch vorbereitet. Weitere Sprachen können in `copy()` ergänzt werden.

## Prüfung vor Merge

`node --test tests/pony-hymne.test.cjs` prüft die Steuerungslogik, die fehlende/fehlerhafte Datei, Start nur nach Klick und Kapitelwechsel. Zusätzlich im echten Browser nach einem MkDocs-Build testen: Desktop, Smartphone/Safari, Lautstärke, Wiedergabe/Pause, Navigation, Dark Mode, Suchfeld und Sprachwechsel. Geräte-Lautstärke kann unabhängig vom Webplayer geregelt werden.
