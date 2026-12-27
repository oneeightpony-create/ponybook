@echo off
setlocal EnableExtensions

REM ============================================================
REM PonyBook Grundstruktur anlegen
REM Dieses Skript im Hauptordner C:\Git\PonyBook ausfuehren.
REM Vorhandene Dateien werden NICHT ueberschrieben.
REM ============================================================

cd /d "%~dp0"

if not exist ".git" (
    echo.
    echo FEHLER: In diesem Ordner wurde kein Git-Repository gefunden.
    echo Lege diese BAT-Datei bitte direkt in C:\Git\PonyBook ab.
    echo.
    pause
    exit /b 1
)

echo.
echo PonyBook-Struktur wird angelegt ...
echo.

REM MkDocs-Inhaltsstruktur
for %%D in (
    "docs"
    "docs\assets"
    "docs\assets\images"
    "docs\assets\files"
    "docs\00-home"
    "docs\01-motorrad"
    "docs\02-drehmomente"
    "docs\03-wartung"
    "docs\04-umbauten"
    "docs\04-umbauten\lenker"
    "docs\04-umbauten\reifen"
    "docs\04-umbauten\fahrwerk"
    "docs\04-umbauten\schutz"
    "docs\04-umbauten\gepaeck"
    "docs\04-umbauten\elektrik"
    "docs\05-teile"
    "docs\06-camping"
    "docs\07-navigation"
    "docs\08-touren"
    "docs\09-kosten"
    "docs\10-probleme-und-loesungen"
    "docs\99-ideen"
    "downloads"
    "downloads\abe-und-gutachten"
    "downloads\anleitungen"
    "gpx"
    "cad"
    "templates"
    "scripts"
    "archive"
) do (
    if not exist "%%~D" mkdir "%%~D"
)

REM Leere Ordner fuer Git sichtbar machen
for /d /r %%D in (*) do (
    if not exist "%%D\*" (
        if not exist "%%D\.gitkeep" type nul > "%%D\.gitkeep"
    )
)

REM Startseite
if not exist "docs\index.md" (
    >"docs\index.md" (
        echo # PonyBook
        echo.
        echo Das digitale Werkstatt- und Reisehandbuch meiner Honda CB125R JC95.
        echo.
        echo **Motto:** Build. Ride. Camp. Repeat.
        echo.
        echo ## Ziel
        echo.
        echo Dokumentation von Wartung, Drehmomenten, Umbauten, Teilen, Kosten,
        echo Touren, Camping-Setup und Erfahrungen.
        echo.
        echo ## Status
        echo.
        echo Dieses Nachschlagewerk befindet sich im Aufbau.
    )
)

REM Erste Drehmomentseite
if not exist "docs\02-drehmomente\index.md" (
    >"docs\02-drehmomente\index.md" (
        echo # Drehmomente
        echo.
        echo ^> **Wichtig:** Werte nur aus verifizierten Honda-Unterlagen,
        echo ^> Werkstatthandbuch oder belastbaren Herstellerangaben eintragen.
        echo.
        echo ^| Baugruppe ^| Schraube / Bauteil ^| Drehmoment ^| Quelle ^| Geprueft am ^|
        echo ^|---^|---^|---:^|---^|---^|
        echo ^| Beispiel ^| Noch nicht eingetragen ^| -- Nm ^| -- ^| -- ^|
    )
)

REM Vorlage fuer Umbauten
if not exist "templates\umbau-vorlage.md" (
    >"templates\umbau-vorlage.md" (
        echo # Titel des Umbaus
        echo.
        echo ## Kurzuebersicht
        echo.
        echo - **Status:** geplant / bestellt / montiert / getestet
        echo - **Einbaudatum:**
        echo - **Kilometerstand:**
        echo - **Arbeitszeit:**
        echo - **Schwierigkeit:**
        echo.
        echo ## Ziel des Umbaus
        echo.
        echo ## Verwendete Teile
        echo.
        echo ^| Hersteller ^| Bezeichnung ^| Artikelnummer ^| Preis ^| Bezugsquelle ^|
        echo ^|---^|---^|---^|---:^|---^|
        echo.
        echo ## Werkzeug
        echo.
        echo ## Drehmomente
        echo.
        echo ^| Schraube / Bauteil ^| Drehmoment ^| Quelle ^|
        echo ^|---^|---:^|---^|
        echo.
        echo ## Arbeitsschritte
        echo.
        echo 1. 
        echo 2. 
        echo 3. 
        echo.
        echo ## Probleme und Loesungen
        echo.
        echo ## Ergebnis und Fahrtest
        echo.
        echo ## Fazit
        echo.
        echo ## Bilder
    )
)

REM MkDocs-Konfiguration
if not exist "mkdocs.yml" (
    >"mkdocs.yml" (
        echo site_name: PonyBook
        echo site_description: Digitales Werkstatt- und Reisehandbuch der Honda CB125R JC95
        echo site_author: Martin Buchner
        echo.
        echo theme:
        echo   name: material
        echo   language: de
        echo   features:
        echo     - navigation.sections
        echo     - navigation.top
        echo     - search.suggest
        echo     - search.highlight
        echo.
        echo nav:
        echo   - Start: index.md
        echo   - Motorrad:
        echo       - Uebersicht: 01-motorrad/index.md
        echo   - Drehmomente: 02-drehmomente/index.md
        echo   - Wartung: 03-wartung/index.md
        echo   - Umbauten:
        echo       - Uebersicht: 04-umbauten/index.md
        echo       - Lenker: 04-umbauten/lenker/index.md
        echo       - Reifen: 04-umbauten/reifen/index.md
        echo       - Fahrwerk: 04-umbauten/fahrwerk/index.md
        echo       - Schutz: 04-umbauten/schutz/index.md
        echo       - Gepaeck: 04-umbauten/gepaeck/index.md
        echo       - Elektrik: 04-umbauten/elektrik/index.md
        echo   - Teile: 05-teile/index.md
        echo   - Camping: 06-camping/index.md
        echo   - Navigation: 07-navigation/index.md
        echo   - Touren: 08-touren/index.md
        echo   - Kosten: 09-kosten/index.md
        echo   - Probleme und Loesungen: 10-probleme-und-loesungen/index.md
        echo   - Ideen: 99-ideen/index.md
        echo.
        echo markdown_extensions:
        echo   - admonition
        echo   - tables
        echo   - toc:
        echo       permalink: true
    )
)

REM Fehlende Bereichs-Startseiten erzeugen
for %%F in (
    "docs\01-motorrad\index.md"
    "docs\03-wartung\index.md"
    "docs\04-umbauten\index.md"
    "docs\04-umbauten\lenker\index.md"
    "docs\04-umbauten\reifen\index.md"
    "docs\04-umbauten\fahrwerk\index.md"
    "docs\04-umbauten\schutz\index.md"
    "docs\04-umbauten\gepaeck\index.md"
    "docs\04-umbauten\elektrik\index.md"
    "docs\05-teile\index.md"
    "docs\06-camping\index.md"
    "docs\07-navigation\index.md"
    "docs\08-touren\index.md"
    "docs\09-kosten\index.md"
    "docs\10-probleme-und-loesungen\index.md"
    "docs\99-ideen\index.md"
) do (
    if not exist "%%~F" (
        >"%%~F" (
            echo # Noch im Aufbau
            echo.
            echo Inhalte folgen.
        )
    )
)

REM Python-Abhaengigkeiten fuer MkDocs
if not exist "requirements.txt" (
    >"requirements.txt" (
        echo mkdocs
        echo mkdocs-material
    )
)

REM Git-Empfehlungen
if not exist ".gitignore" (
    >".gitignore" (
        echo site/
        echo .venv/
        echo __pycache__/
        echo *.tmp
        echo Thumbs.db
        echo Desktop.ini
    )
)

echo.
echo Fertig. Die PonyBook-Grundstruktur wurde angelegt.
echo.
echo Naechster Schritt:
echo   1. GitHub Desktop oeffnen
echo   2. Aenderungen pruefen
echo   3. Commit-Text: "PonyBook Grundstruktur angelegt"
echo.
pause
endlocal
