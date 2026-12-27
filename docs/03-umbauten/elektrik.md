# Elektrik – Bordnetz und Zubehör

Stand 27.12.2026, Originalfahrzeug CBF125NA 2024 ED.

| Größe | Honda-Sollwert |
|---|---|
| Generatorleistung | 180 W bei 5.000 min⁻¹ |
| Generator | einphasig |
| Regler | SCR-Kurzschlussregler, einphasige Vollweggleichrichtung |
| Statorwiderstand bei 20 °C | 0,2–1,0 Ω |
| Serienbatterie | YTZ6V, 12 V / 5 Ah (10 h) |
| Batterie voll | mindestens 12,8 V |
| Batterie nachladen | unter 12,3 V |
| Ruhestromgrenze | 0,1 mA |
| Normale Batterieladung | 0,5 A für 5–10 h |
| Hauptsicherung | 20 A |
| Unter-/Verbrauchersicherungen ED | 3 × 10 A; 5 × 7,5 A; 1 × 2 A |
| ABS-Motor / Magnetventile / Hauptkreis | 20 A / 20 A / 7,5 A |

180 W Generatorleistung entspricht rechnerisch 12,9 A bei 14 V, aber NICHT 12,9 A verfügbar für Zubehör. ECU, Kraftstoffpumpe, Zündung, Licht, Lüfter, ABS und Batterieladung benötigen selbst Leistung; Leistungsreserve bei niedrigen Drehzahlen unbekannt. Für Mosko, Heizgriffe, Einlegesohlen und Tablet tatsächliche Nettobilanz messen, insbesondere Leerlauf, Stadt und 5.000 min⁻¹. Kein Anschluss an ungleichgerichteten Statorausgang, nicht ungeprüft Lithiumzusatzakku parallel zur Fahrzeugbatterie. Lastabwurf, Sicherung nahe Versorgung und rückspeisesichere Lade-/Trennlösung fachgerecht auslegen. Ladeschaltbild vorhanden; exakte Zubehörstecker-/Zündungsplus-Leitungsfarben und Regler-Ladespannungsgrenzen nicht verifiziert.

## Zubehöranschlüsse

Honda-Teilekataloge nennen Anbausatz 08T71-K98-J20, Heizgriffe 08T72-MJP-G52 und 12-V-Steckdose 08U70-K98-J00. Exakte Position, Steckerbelegung, Absicherung und zulässige Last am Pony sind noch offen. Eine japanische Leistungsangabe (12 W) darf nicht als bestätigte europäische Belastungsgrenze verwendet werden.

Der Schaltplanbericht identifiziert Schwarz/Weiß als geschalteten Hauptzweig; das ist keine freigegebene Zubehör-Abgriffstelle. Kritische Serienkreise nicht anzapfen.

## EREMIT-Zusatzakku – Datenblatt ELF217074L, V1.2

| Kenngröße | Herstellerangabe / Ableitung |
|---|---|
| Nennspannung, Kapazität | 12,8 V; 2 Ah |
| Nennenergie (gerechnet) | 25,6 Wh |
| Ladespannung | 14,65 V max. laut Datenblatt; Standardprofil 14,6 V |
| Standard-Ladestrom / max. | 1 A / 2 A |
| Standard-/max. Dauerentladung | 6 A / 10 A laut Datenblatt |
| Kurzimpuls | 16 A, unter 1 s |
| Ladetemperatur | 0–45 °C (Datenblatt); empfohlen 10–34 °C |
| Abmessung / Masse | max. 21 × 70 × 74 mm / 185 g |
| Überstromabschaltung BMS | 20 A, 10–15 ms; keine zulässige Dauerlast |

Die Kapazität ergibt bei 60 W idealisiert ca. 26 min; reale Dauer geringer. Keine direkte Parallelschaltung mit der Starterbatterie oder Rückspeisung. Passendes CC/CV-Ladesystem, Rückstromsperre, Temperaturgrenzen und geeignete Sicherung nach Herstellerdaten prüfen. Bei Frost nicht laden. Kein Versuchsaufbau gilt als freigegeben.

**Quellen:** [Bordnetz-Recherche](../11-quellen/werkstatt-elektrik.md), [Zubehöranschluss](../11-quellen/zubehoeranschluss.md), [Schaltplan/Sonden](../11-quellen/schaltplan-sonden.md), [EREMIT-Datenblatt, S. 2, 5–6](https://chatgpt.com/library?file_id=libfile_f34156becab0819198ced805f0ae4508&account_id=personal).
