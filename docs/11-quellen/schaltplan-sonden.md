# PonyBook – JC95: Schaltplan, Zündungsplus und Abgassonden

> **Quellenstatus:** Eigene Recherche- und Arbeitsnotiz; keine Wiedergabe einer vollständigen Honda-Unterlage. Modelljahr und genaue Originalanweisung bei Arbeiten prüfen.
>
> [Originale Arbeitsnotiz in der Library](https://chatgpt.com/library?file_id=libfile_1a25f7750d748191acec9d7ab77bd95c&account_id=personal) · übernommen 27.12.2026.
27.12.2026 · Honda MAPS live geprüft · CBF125NA Modelljahr 2024 ED

## Fundstelle Gesamtschaltplan

MAPS > Model > CBF125NA 2024 > Service Manual: **PDF WIRING DIAGRAM, CBF125NA 2024 *, Englisch, Europa, Honda-Dokumentnummer 240424141110800**. Im Portal gelistet, angeklickt; die PDF-Ansicht wird von der Browserumgebung blockiert. Inhalt nicht vollständig gelesen, kein Export/Download. Der separate 2024-PGM-FI-Plan ist hingegen visuell ausgelesen worden:
- Werkstatthandbuch 62K98500 > Electrical System > PGM-FI System > PGM-FI System Diagram > '24 model, Kapitel S2K98500B040003, Bild S2K98500H040083.
- Kein älterer JC91-Plan verwenden; der 2024-Plan hat eine zweite Abgassonde.
- Weitere Unterlagen: Cable & Harness Routing S2K98500A010011; Battery/Charging System Diagram S2K98500B040026; Lighting System 2024 Zeichnung S2K98500H040079; ABS Diagram S2K98500B040020.
- PDF-Ausgabe nicht gespeichert, keine weitere Buchung.

## 1. Zündungsplus

Aus dem 2024-PGM-FI-Originalplan visuell überprüfte Verzweigungen. Farben fahrzeugseitig; nicht allein nach Farbe anschließen.

| Kürzel | Farbe | Funktion |
|---|---|---|
| R | Rot | Batterieplus vor Hauptsicherung 20 A |
| R/W | Rot/Weiß | Versorgung des Zündschlosses nach Hauptsicherung |
| Bl/W | Schwarz/Weiß | geschalteter Hauptzweig direkt hinter Zündschloss, vor den Unterkreissicherungen |
| Bl/Bu | Schwarz/Blau | hinter IGN/FI ECU-Sicherung 10 A; versorgt u. a. Einspritzung und O2-Heizung |
| Br/Y | Braun/Gelb | hinter 7,5-A-Sicherung Meter/Horn/T/L/W/L; geschalteter Verbraucherzweig |
| R/Bl | Rot/Schwarz | hinter Backup-Sicherung 7,5 A; Dauer-/Speicherstrom ECM-Pin 33 und Instrument |
| W/Bl | Weiß/Schwarz | hinter Kraftstoffpumpensicherung 7,5 A |
| G | Grün | Fahrzeugmasse in verschiedenen Stromkreisen |
| G/Bl | Grün/Schwarz | Logik-/Sensormasse in den dargestellten Kreisen; nicht als Zubehörmasse nutzen |

Zündschlossausgang Bl/W ist im Schaltplan gesichert nachvollzogen. Ein Abgriff unter dem Soziussitz ist bislang nicht physisch identifiziert, keine konkrete Steckernummer für Zubehör freigegeben. Br/Y ist ein weiterer geschalteter Kreis; angesichts kritischer Serienverbraucher keinesfalls als Hochlastversorgung nutzen. IGN/FI, Kraftstoffpumpen-, ABS- und Sensorleitungen nicht anzapfen. Für Heizkleidung und Pony OS: geeigneter, fachgerecht identifizierter und abgesicherter Zündsignalabgriff ausschließlich als Steuerimpuls; Zubehör separat abgesichert aus Batterie über passende Schalt-/Trennlösung. Tatsächliche Lastbilanz und Leitungsquerschnitt prüfen.
Messplan für vermuteten Zubehörstecker unter Sitz: Steckerform, Pinzahl, Kabelfarben einschließlich Streifenfarbe dokumentieren; Spannung gegen Batterie-Minus bei Zündung aus/an und Killschalterzuständen, ohne Last oder Kurzschluss messen. Herstellerunterlage/Steckerbelegung vor Anschluss prüfen.

## 2. Zwei unterschiedliche Abgassonden

A/F Sensor = Air/Fuel-Ratio-Sensor, primäre Gemischmessung; O2-Sensor = sekundäre geheizte Sauerstoffsonde, vom Modelljahr 2024 an. Aus S2K98500H040083 eindeutig unterschiedliche Signalkreise mit vier Leitungen jeweils. Die genaue Sensortechnologie und Kennlinie der A/F-Sonde nicht allein aus Anschlusszahl ableitbar. Die zweite Sonde sitzt unten am Abgasstrang in Richtung Schalldämpfer/Katalysator; in 2024-Zeichnung S2K98500I040139 eindeutig dargestellt. Primäre Sonde am Krümmer, zugehörige Einbaudarstellung S2K98500I040021 ist ausdrücklich für ältere Variante gezeichnet; genaue 2024-Lage am Fahrzeug kontrollieren. Primär-/Sekundärrolle und Katüberwachung aus Honda-Diagnose eindeutig ableitbar.

| Sonde/Leitung | Farbe im Plan | ECM-Pin bzw. Anschluss | Signal-Kürzel |
|---|---|---|---|
| A/F, Signal | Schwarz (Bl) | 38 | IPP |
| A/F, Bezug | Grau (Gr) | 37 | COM |
| A/F, Heizung/Ansteuerung | Weiß (W) | 12 | VH |
| A/F, zweite Heizleitung | Weiß (W), fahrzeugseitig Grün/Schwarz (G/Bl) | Masse | – |
| Sekundäre O2, Signal | Schwarz (Bl) | 22 | SO2 |
| Sekundäre O2, Signalbezug | Grau (Gr) | 39 | SO2GND |
| Sekundäre O2, Heizung/Ansteuerung | Weiß (W) | 9 | SO2HT |
| Sekundäre O2, zweite Heizleitung | Weiß (W), fahrzeugseitig Schwarz/Blau (Bl/Bu) | IGN/FI 10-A-Zweig | – |

ECM hat 48-poligen Stecker; Plan zeigt Nummerierung aus ECM-Sicht, nicht Kabelsteckersicht. Dies sind **ECM-Pins**, keine verifizierten physischen Pinpositionen an den vierpoligen Sondensteckern. Beide weisen gleiche Grundfarben auf – nicht verwechseln! Keine externe 12-V-Spannung, keine Prüfleitung oder Zubehör an Signal-/Heizkreise anschließen. Für Widerstandsmessung der Primärsondenheizung gilt Honda-Sollwert 3,6–6,0 Ω bei 25 °C (S2K98500B010009), ausschließlich getrennt und nach Honda-Prüfablauf. Für Sekundärsonde kein Widerstandswert verifiziert. Anzugsmoment der O2-Sonde 25 Nm (2024-Bild); A/F-Sonde 25 Nm.

DTC-Index bestätigt:
- A/F P0131 / P0132 = niedrige/hohe Signalspannung; P0133 langsame Reaktion; P0134 keine Aktivität.
- Sekundäre O2 P0137 / P0138 = niedrige/hohe Signalspannung; P0139 langsame Reaktion; P0140 keine Aktivität; P0141 Heizkreis; P2270 hängendes Signal.
- P0420 = Katalysatorsystem-Wirkungsgrad unter Grenzwert.
- Diese Zuordnung zeigt den Diagnoseumfang; P0420 beweist die Katüberwachung, aber nicht die exakten Regelstrategien oder konkreten Signalgrenzwerte. Auspuffumbau muss Funktion und Emissionskonformität beider Sonden/Katalysator erhalten. Keine Umgehung von Diagnose oder Abgasregelung.

## 3. Diagnoseanschluss – wichtige Präzisierung

Der 2024-PGM-FI-Schaltplan zeigt für DLC: Grün/Schwarz als Masse, Braun/Gelb als SCS (ECM 40), Rot als CAN-H (ECM 4), Braun als CAN-L (ECM 5), Schwarz/Blau als positive Versorgung hinter IGN/FI-Sicherung. Der allgemeine Honda-OBD2-Abschnitt S2K98500B010011 weist die ISO-Belegung mit F = Batterie-Dauerplus und D = K-Line aus; im konkreten 2024-PGM-FI-Schaltbild ist dagegen der Pluszweig geschaltet und eine K-Line nicht dargestellt. Daher am realen DLC prüfen, statt generische Pinversorgung blind zu übernehmen. Kein Zubehör über den DLC betreiben, nur passenden Diagnoseadapter. Alle Signal-/Versorgungskabel und Steckerausrichtung vor Anschluss überprüfen.

## Quellen
Honda MAPS 62K98500, 2024 ED, live am 27.12.2026: S2K98500B040003 (PGM-FI Diagram), S2K98500H040083 (2024-Zeichnung), S2K98500B040001 (DTC Code Index), S2K98500B040007 (A/F sensor), S2K98500B040043 (O2 sensor), S2K98500I040139 (O2-Zeichnung), S2K98500B010009 (Electrical system specs), S2K98500B010011 (OBD2). Gesamtschaltplan PDF 240424141110800 – nur Fundstelle bestätigt. Eigene ausgewählte Fakten und Diagnose-/Planungsnotizen; keine Honda-Originalzeichnung kopiert.
