@echo off
setlocal EnableExtensions
cd /d "%~dp0"

echo.
echo PonyBook Phase 2 - Design und Startseite
echo =========================================
echo.

if not exist ".git" (
    echo FEHLER: Diese Datei muss direkt in C:\Git\PonyBook liegen.
    pause
    exit /b 1
)

if exist "mkdocs.yml" copy /Y "mkdocs.yml" "mkdocs.yml.bak" >nul
if exist "docs\index.md" copy /Y "docs\index.md" "docs\index.md.bak" >nul
if not exist "docs\stylesheets" mkdir "docs\stylesheets"

>"mkdocs.yml" (
echo site_name: PonyBook
echo site_description: Digitales Werkstatt-, Umbau- und Reisehandbuch der Honda CB125R JC95
echo site_author: Martin Buchner
echo.
echo theme:
echo   name: material
echo   language: de
echo   logo: material/book-open-page-variant
echo   favicon: material/book-open-page-variant
echo   features:
echo     - navigation.sections
echo     - navigation.expand
echo     - navigation.top
echo     - navigation.footer
echo     - search.suggest
echo     - search.highlight
echo     - content.code.copy
echo   palette:
echo     - scheme: default
echo       primary: indigo
echo       accent: deep orange
echo       toggle:
echo         icon: material/weather-night
echo         name: Dunkles Design aktivieren
echo     - scheme: slate
echo       primary: indigo
echo       accent: deep orange
echo       toggle:
echo         icon: material/weather-sunny
echo         name: Helles Design aktivieren
echo.
echo extra_css:
echo   - stylesheets/extra.css
echo.
echo nav:
echo   - Start: index.md
echo   - Motorrad:
echo       - Übersicht: 01-motorrad/index.md
echo   - Werkstatt:
echo       - Drehmomente: 02-drehmomente/index.md
echo       - Wartung: 03-wartung/index.md
echo   - Umbauten:
echo       - Übersicht: 04-umbauten/index.md
echo       - Lenker: 04-umbauten/lenker/index.md
echo       - Reifen: 04-umbauten/reifen/index.md
echo       - Fahrwerk: 04-umbauten/fahrwerk/index.md
echo       - Schutz: 04-umbauten/schutz/index.md
echo       - Gepäck: 04-umbauten/gepaeck/index.md
echo       - Elektrik: 04-umbauten/elektrik/index.md
echo   - Teile: 05-teile/index.md
echo   - Reisen:
echo       - Camping: 06-camping/index.md
echo       - Navigation: 07-navigation/index.md
echo       - Touren: 08-touren/index.md
echo   - Kosten: 09-kosten/index.md
echo   - Probleme und Lösungen: 10-probleme-und-loesungen/index.md
echo   - Ideen: 99-ideen/index.md
echo.
echo markdown_extensions:
echo   - admonition
echo   - attr_list
echo   - md_in_html
echo   - tables
echo   - toc:
echo       permalink: true
echo   - pymdownx.details
echo   - pymdownx.superfences
echo   - pymdownx.emoji:
echo       emoji_index: !!python/name:material.extensions.emoji.twemoji
echo       emoji_generator: !!python/name:material.extensions.emoji.to_svg
echo.
echo extra:
echo   generator: false
echo   social:
echo     - icon: fontawesome/brands/github
echo       link: https://github.com/martinbuchnergmx/PonyBook
)

>"docs\index.md" (
echo ---
echo hide:
echo   - navigation
echo ---
echo.
echo ^<div class="hero" markdown^>
echo.
echo # PonyBook
echo.
echo ## Honda CB125R Adventure Build
echo.
echo **Build · Ride · Camp · Repeat**
echo.
echo Das digitale Werkstatt-, Umbau- und Reisehandbuch meiner Honda CB125R JC95.
echo.
echo ^</div^>
echo.
echo ^<div class="grid cards" markdown^>
echo.
echo -   :material-motorbike:{ .lg .middle } **Motorrad**
echo.
echo     ---
echo.
echo     Technische Daten, aktueller Zustand und Fahrzeughistorie.
echo.
echo     [Zum Motorrad](01-motorrad/index.md)
echo.
echo -   :material-wrench:{ .lg .middle } **Werkstatt**
echo.
echo     ---
echo.
echo     Drehmomente, Wartung und wiederkehrende Arbeiten.
echo.
echo     [Zur Werkstatt](02-drehmomente/index.md)
echo.
echo -   :material-tools:{ .lg .middle } **Umbauten**
echo.
echo     ---
echo.
echo     Teile, Einbau, Erfahrungen, Probleme und Lösungen.
echo.
echo     [Zu den Umbauten](04-umbauten/index.md)
echo.
echo -   :material-tent:{ .lg .middle } **Reisen**
echo.
echo     ---
echo.
echo     Camping, Navigation, Touren sowie TET- und ACT-Erfahrungen.
echo.
echo     [Zu den Reisen](06-camping/index.md)
echo.
echo ^</div^>
echo.
echo ## Projektidee
echo.
echo PonyBook dokumentiert den Weg von der serienmäßigen Honda CB125R
echo zu einem leichten, zuverlässigen Adventure-, Camping- und Reisemotorrad.
echo.
echo Im Mittelpunkt stehen nachvollziehbare Lösungen, verifizierte technische
echo Daten, reale Kosten und ehrliche Langzeiterfahrungen.
echo.
echo !!! quote "Leitgedanke"
echo     Nicht das größte Motorrad. Sondern möglichst viel Abenteuer mit möglichst wenig Motorrad.
echo.
echo ## Aktueller Stand
echo.
echo ^| Bereich ^| Status ^|
echo ^|---^|---^|
echo ^| Repository und Versionsverwaltung ^| :material-check-circle: eingerichtet ^|
echo ^| MkDocs Material ^| :material-check-circle: eingerichtet ^|
echo ^| Grundstruktur ^| :material-check-circle: eingerichtet ^|
echo ^| Motorradprofil ^| :material-progress-wrench: in Vorbereitung ^|
echo ^| Drehmomentdatenbank ^| :material-progress-wrench: in Vorbereitung ^|
echo ^| Umbau-Dokumentation ^| :material-progress-wrench: in Vorbereitung ^|
echo.
echo ## Geplante Etappen
echo.
echo - Alltag und Touren
echo - Camping-Setup
echo - ACT und TET
echo - Alpen und Europa
echo - langfristig größere Reisen
echo.
echo ## Version
echo.
echo **PonyBook v0.2 – First Ride**
)

>"docs\stylesheets\extra.css" (
echo .hero {
echo   text-align: center;
echo   padding: 2.5rem 1rem 2rem;
echo   margin-bottom: 1.5rem;
echo }
echo.
echo .hero h1 {
echo   font-size: 3rem;
echo   margin-bottom: 0.25rem;
echo }
echo.
echo .hero h2 {
echo   font-weight: 400;
echo   margin-top: 0;
echo }
echo.
echo .hero p {
echo   font-size: 1.05rem;
echo }
echo.
echo .md-typeset .grid.cards ^> ul ^> li,
echo .md-typeset .grid ^>.card {
echo   border-radius: 0.65rem;
echo }
)

echo.
echo Fertig.
echo MkDocs sollte die Aenderungen automatisch neu laden.
echo.
echo Commit Summary:
echo Create PonyBook homepage and project identity
echo.
pause
endlocal
