# Freiwillige OneEightPony-Hymne

Die freigegebene 3:00-Fassung von „ONE / EIGHT – THE PONY BEAT“ (179,88 s) ist als Web-MP3 in `docs/assets/audio/oneeightpony-hymne.mp3` hinterlegt. Die weboptimierte Version verwendet 112 kbit/s und -8 dB Absenkung ohne Schnitt oder sonstige musikalische Änderungen. Das Original bleibt unverändert. 

- Keine automatisch gestartete Wiedergabe. Play/Pause und Lautstärke befinden sich in der Kopfzeile. Startlautstärke im Browser 12 %, sofern das Gerät programmatische Lautstärke erlaubt.
- Die integrierte DE/EN-Navigation verwendet normale Seitenwechsel, damit der kontextuelle Sprachumschalter von MkDocs zuverlässig arbeitet. Ein Seiten- oder Sprachwechsel stoppt deshalb die Wiedergabe. Nach erneutem ausdrücklichem Klick auf Play kann die letzte Position wiederhergestellt werden; kein Autoplay. Der Player selbst unterstützt auch Material-Instant-Navigation, diese ist hier bewusst deaktiviert.
- Nur lokale, ausdrücklich freigegebene Audiodateien; keine Drittanbieter-Abhängigkeit, kein Tracking. Bei fehlender Konfiguration/ungültiger Datei wird kein Schalter angezeigt. Zum Deaktivieren `AUDIO_ASSET` in `docs/javascripts/pony-hymne.js` auf leeren String setzen.
- Die UI ist deutsch/englisch vorbereitet. Weitere Sprachen können in `copy()` ergänzt werden.

## Prüfung vor Merge

`node --test tests/pony-hymne.test.cjs` prüft die Steuerungslogik, die fehlende/fehlerhafte Datei, Start nur nach Klick und Kapitelwechsel. Zusätzlich im echten Browser nach einem MkDocs-Build testen: Desktop, Smartphone/Safari, Lautstärke, Wiedergabe/Pause, Navigation, Dark Mode, Suchfeld und Sprachwechsel. Geräte-Lautstärke kann unabhängig vom Webplayer geregelt werden.
