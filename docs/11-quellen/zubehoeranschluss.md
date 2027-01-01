# PonyBook – JC95: Zubehöranschluss, Heizgriffe und weitere Recherche

> **Quellenstatus:** Eigene Recherche- und Arbeitsnotiz; keine Wiedergabe einer vollständigen Honda-Unterlage. Modelljahr und genaue Originalanweisung bei Arbeiten prüfen.
>
> [Originale Arbeitsnotiz in der Library](https://chatgpt.com/library?file_id=libfile_e68e8cb5638c8191bfdbbe57705666db&account_id=personal) · übernommen 27.12.2026.
Stand: 27.12.2026 · CB125R CBF125NA-R, Modelljahr 2024, ED · Private Werkstatt-Arbeitsnotiz

## 1. Neue Befunde aus öffentlichen Quellen

Honda bietet für die europäische CB125R 2024 eine 12-V-Steckdose sowie Heizgriffe an. Das ist eine belastbare Grundlage für die Suche nach den vorgesehenen Zubehörsteckern. Der britische Teilekatalog für Modelljahr 2024 und eine österreichische Zubehörpreisliste 2025 stimmen in den Teilenummern überein.

| Bauteil | Honda-Teilenummer | Status |
|---|---|---|
| Anbausatz Heizgriffe / Zubehörsteckdose | 08T71-K98-J20 | Katalog 2024; physische Steckerbelegung offen |
| Heizgriffe | 08T72-MJP-G52 | Katalog 2024 |
| Heizgriff-Komplettset | 08ESY-K98-HG | Zubehörliste 2025 |
| Griffkleber | 08CRD-HGC-23GHO | Zubehörliste 2025 |
| 12-V-Zubehörsteckdose | 08U70-K98-J00 | Katalog 2024 |

Die japanische Zubehördokumentation zum gleichen Steckdosen-Artikel nennt eine Leistungsgrenze von 12 W (12 V/1 A). Das ist kein bestätigter Grenzwert des europäischen JC95-Kabelbaums, und aus der Teilegleichheit darf nicht auf dessen Stromtragfähigkeit geschlossen werden. Die Steckdose ist für die Mosko-Heizjacke keinesfalls als Hochlastversorgung auszulegen. Die EU-Modelljahr-2024-Presseinformation und die Zubehörliste 2025 unterscheiden sich zudem in der genannten Zahl der Heizstufen – für Anschluss und Verbrauch ist die konkrete Teilenummer und deren Montageanleitung maßgeblich.

## 2. Hinweise zur Suche am Fahrzeug

Der projektseitige Screenshot der geöffneten PDF CTFE60.pdf zeigt CBF125NA-R (ED, KO), den vollständigen farbigen Schaltplan auf einer Seite. Oben links sind im Optionsbereich die Zubehörsteckdose und Heizgriffe dargestellt. Wegen der Screenshot-Auflösung keine belastbare Pinbelegung oder Streifenfarbe ablesen. Das Original-PDF wurde in dieser Sitzung nicht als hochgeladene Datei gefunden.

Öffentliche Erfahrungsberichte zur CB125R führen als möglichen Ort für Zubehöranschlüsse die linke Seite unter der Tankverkleidung in der Nähe des Sicherungskastens bzw. einen transparenten Kabelschutz an. Einzelne Berichte nennen auch Anschlüsse unter dem Soziussitz. Kein dokumentierter Nachweis für exakte Lage, Farben, Steckertyp oder Belastbarkeit an der EU-JC95 2024 des Projekts. Ein roter abgedeckter Stecker im Heck kann ein Diagnoseanschluss sein; nicht als Zubehörversorgung behandeln. Keine Ableitung der Stromtragfähigkeit aus einem freien Sicherungsplatz. Zuerst Fotos und Typisierung, dann hochohmige Messung, dann Abgleich mit dem Originalschaltplan und ggf. der Zubehör-Montageanleitung. Kein Kabel durchtrennen oder kritische Serienkreise anzapfen.

## 3. Abgleich mit der vorherigen MAPS-Recherche

Diese Daten wurden bereits während des gebuchten Zugangs erfasst, keine erneute Verifizierung in einer abgelaufenen Sitzung:
- Werkstatthandbuch 62K98500, CBF125NA 2024 ED. PDF-Schaltplan 240424141110800. Gesamtschaltplan im Projektbrowser als CTFE60.pdf geöffnet.
- Generator-Nennleistung 180 W bei 5.000/min, keine bestätigte Zubehör-Leistungsreserve. Batterie YTZ6V, 12 V/5 Ah. Zündungsplus im PGM-FI-Plan Schwarz/Weiß am geschalteten Hauptzweig; nicht als Belegung des Heizgriffsteckers verstehen.
- Primäre A/F-Sonde und sekundäre O2-Sonde sind getrennte Kreise. P0420 bestätigt Katüberwachung; keine Umgehung.
- Showa-Gabeln 41 mm: reale Gesamtlängen, Klemmzonendurchmesser und Gabelfuß-Anschlussmaße fehlen nach wie vor; keine Freigabe zur Kombination. Originalteile und sicherheitskritische Montage nur nach Herstellervorgabe und fachlicher Prüfung.

## 4. Prioritäten für die Fortsetzung

1. Vollständigen Originalschaltplan aus dem lokalen Projektdownload bereitstellen, soweit die Nutzungsbedingungen die Analyse erlauben. Zubehörzweige und Sicherung, Steckerbezeichnung, Pinpositionen, Farben, Masse und Leitungsverlauf getrennt prüfen. Sonden und DLC anhand des konkreten Plans abgleichen.
2. Montageanleitung zum Anbausatz 08T71-K98-J20 suchen. Kataloge bestätigen Teilenummer, nicht dessen Anschlussplan. Passt der Stecker am Pony, dann einen geeigneten Gegenstecker statt Kabelmanipulation identifizieren.
3. Elektrische Leistungsbilanz bei Serienlast und typischen Motordrehzahlen messen; separates abgesichertes Zubehörnetz für Heizkleidung erst nach Auslegung. Keine Hochlast an Diagnose- oder Zubehörsteckdosen betreiben.
4. Gabel-Messprotokoll am realen Pony und geeigneten Spendern durchführen; Rad-/Bremse-/ABS-Geometrie getrennt verifizieren.
5. Bei künftig aktivem MAPS-Zugang gezielt weitere Herstellerkapitel für Kabelbaum-Verlegung, Steckerübersicht, Ladesystem-Prüfung, Sensor-Diagnose, Wartungsplan und Ein-/Ausbau abrufen. WebEPC und tatsächliche Originalteile-Ersetzungen prüfen. Kein pauschales Kopieren ganzer Handbücher.

## 5. Quellen (öffentlich recherchiert)
- Honda Presseinformation CB125R 2024: https://hondanews.eu/ch/de/motorcycles/media/pressreleases/472989/presskit-honda-cb125r-modelljahr-2024
- Fowlers CB125R 2024, Anbausatz: https://us.fowlersparts.co.uk/parts/6870689/cb125r/accessory---comfort---grip-heater-accessory-socket-attachment-kit
- Fowlers CB125R 2024, Heizgriffe: https://us.fowlersparts.co.uk/parts/6870690/cb125r/accessory---comfort---heated-grips
- Fowlers CB125R 2024, Steckdose: https://us.fowlersparts.co.uk/parts/6870691/cb125r/accessory---comfort---12v-accessory-socket-kit
- Honda-Händler Zubehörliste 2025 (AT): https://www.honda-grell.at/wp-content/uploads/CB125_2025.pdf
- Honda Japan, Katalog mit Zubehör: https://www.honda.co.jp/content/dam/site/www/CB125R/cq_img/pdf/cb125r_catalog.pdf
- Japanischer Händler, 12-W-Spezifikation: https://jdmyamato.com/products/r01-00035
- Erfahrungsberichte (nicht als Herstellerbelege verwenden): https://www.reddit.com/r/cb125r/comments/1wekruy ; https://www.reddit.com/r/MotoUK/comments/1eqh7qs ; https://www.125attitude.com/t26985-cb125r-prise-accessoire-ou-apres-contact
- Honda MAPS FAQ: https://w3.techinfo.honda-eu.com/de/motorcycle/faq

Private Arbeitsnotiz; keine Honda-Originalhandbuchkopie. Der angezeigte Abo-Endzeitpunkt war bereits abgelaufen. Keine weiteren kostenpflichtigen Buchungen, kein weiterer Abruf von abgelaufenen geschützten Inhalten.
