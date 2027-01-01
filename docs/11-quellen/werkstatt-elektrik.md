# PonyBook – JC95: zusätzliche Werkstatt- und Elektrikdaten

> **Quellenstatus:** Die DLC-Tabelle ist eine allgemeine OBD2-Referenz, keine bestätigte physische JC95-Belegung. Maßgeblich für den Konflikt ist der spätere Schaltplanbericht.
>
> [Originale Arbeitsnotiz in der Library](https://chatgpt.com/library?file_id=libfile_bebde44062048191ae45b008a0ec9e49&account_id=personal) · übernommen 27.12.2026.
27.12.2026 · Honda MAPS live geprüft · CBF125NA Modelljahr 2024, ED (Pony)
Ergänzung der Gabelrecherche und des MAPS-Praxistests. Eigene ausgewählte Werkstattnotizen, keine vollständige Handbuchkopie.

## 1. Fahrwerk, Lenkkopf und Bremse

Lenkkopflager: Einstellmutter M26, Setzmoment 39 Nm, endgültiges Einstellmoment 29 Nm nach dem Honda-Setzverfahren (fünf Anschlagwechsel, vollständig lösen, neu einstellen). Zentralmutter M24 separat 103 Nm. Sicherungsblech-/Kontermutterverfahren und leichtgängige Lenkung gemäß Handbuch kontrollieren. Spezialwerkzeug 07916-3710101, 5,7 × 50. Einpresswerkzeuge obere Lagerschale 42 × 47 mm, untere 52 × 55 mm; Treiber für Lager am Steuerrohr 30 mm I.D. Werkzeugmaße sind nicht die tatsächlichen Lagerringmaße. Direkte Vermessung und Lagerteilenummern bleiben offen.
Vorderradlager: Honda nennt 15-mm-Auszieher und 15-mm-Führungsdorn, bestätigt damit den zuvor aus 6302 abgeleiteten Lagerinnendurchmesser. Keine vollständigen Achsabmessungen.

| Prüfstelle | Soll | Grenze |
|---|---:|---:|
| Felgenschlag vorn und hinten radial/axial | – | je 0,3 mm |
| Achs-Rundlauf vorn/hinten | – | 0,2 mm |
| Auswuchtgewicht je Rad | max. 60 g | – |
| Serienreifendruck kalt vorn | 2,00 bar | – |
| Serienreifendruck kalt hinten | 2,25 bar | – |
| Bremsscheibendicke vorn | 4,5 ± 0,2 mm | 3,5 mm |
| Bremsscheibendicke hinten | 5,0 ± 0,2 mm | 4,0 mm |
| Scheibenverzug vorn/hinten | – | 0,30 mm |
| Hauptbremszylinder vorn/hinten (I.D.) | 12,7 mm | – |
| Bremssattelzylinder vorn (I.D.) | 25,4 mm | – |
| Bremskolben vorn (O.D.) | 25,318–25,368 mm | – |
| Bremssattelzylinder hinten (I.D.) | 33,96 mm | – |

DOT 3 oder DOT 4 laut Honda. Reifenangaben gelten für Serienkonfiguration, nicht pauschal für geänderte Reifen oder Winterbetrieb.

### ABS und IMU bei Gabelumbau
- Vorn: Abstand zwischen Sensorhalter am Holm und Impulsring 0,58–1,10 mm; hinten zwischen Bremssattelhalter und Impulsring 0,89–1,34 mm. Exakte Messstellen beachten: nicht einfach beliebiger Luftspalt zwischen Sensorkopf und Ring.
- Die Honda-IMU erfasst vertikale und horizontale Beschleunigungen; die ABS-Regelung nutzt das zur Reduktion der Hinterrad-Abhebetendenz bei starker Bremsung. Nicht mit einem Nachweis für Kurven-ABS gleichsetzen.
- Änderung der Fahrwerkshöhe, Radgröße, Geometrie, Reifen oder Sensoranordnung muss auch hinsichtlich ABS/IMU durch Fachbetrieb und ggf. Prüfstelle beurteilt werden. Eine Kalibrierung für Umbauten ist nicht nachgewiesen. IMU nicht fallenlassen, keine Schlagschrauber/Stöße bei Ausbau.
- Honda verweist für weitergehende ABS-/MCS-Diagnose auf Basic Shop Manual; modellspezifische DTC-Index- und Prüfkapitel vorhanden.

### Ausgewählte zusätzliche Drehmomente (nur Serienkonfiguration)

| Verbindung | Nm | Hinweis |
|---|---:|---|
| Bremssattelbefestigung vorn, 2 × M10 | 45 | neue Schrauben; 500er 30 Nm nicht übertragen |
| Vordere Bremssattel-Gehäuseschrauben 2024 | 37 | 2 × M10; Schraubensicherung nach Honda |
| Belaghaltebolzen vorn 2024/hinten | 17 | M10 |
| Bremsschlauch-Hohlschraube vorn/hinten | 34 | M10 |
| Bremspumpenbefestigung | 12 | M6 |
| Hinterachsmutter | 88 | M16, selbstsichernd |
| Kettenspanner-Kontermuttern | 21 | M8 |
| Ritzel-Sicherungsblechschrauben | 10 | 2 × M6 |
| Kettenradmuttern | 65 | 6 × M10, selbstsichernd |
| Hintere Bremsscheibe | 42 | 4 × M8; neue Schrauben |
| Hinterrad-Impulsring | 7 | 4 × M5; neue Schrauben |
| Stoßdämpfer oben und unten | je 44 | M10, selbstsichernd |
| Schwingenachsmutter | 88 | M14, selbstsichernd |
| Seitenständer-Drehbolzen / Mutter | 10 / 44 | M10; selbstsichernde Mutter |
| Motorschutz-/Unterverkleidungsbefestigung (Serien-Under cowl, M6) | 10 | keine Freigabe für Zubehör |
| Vorderkotflügel | 10 | 6 × M6 |
| Soziusfußrastenträger | 27 | 4 × M8 |
| Fußrastenträger | 35 | 2 × M8 |
| Auspuff-Krümmermuttern | 18 | 2 × M8 |
| Endschalldämpferbefestigung | 27 | M8 |
| Motorablassschraube | 24 | M12 |
| Zündkerze | 16 | M10 |
| A/F-Sensor | 25 | M12 |
| Ventildeckel | 10 | 2 × M6 |

Die genaue Bauteilidentifikation und vollständige Herstelleranweisung (Reihenfolge, Dichtungen, Schraubenqualität, Erneuerung, Schmierung/Sicherung) vor Montage prüfen. Vorderbau-Drehmomente aus dem vorherigen Gabelvergleich bleiben gültig für Originalteile; hier ergänzt.

## 2. Bordnetz – Heizkleidung und Pony OS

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

### OBD2 – Schnittstelle für Pony OS
Honda bestätigt OBD2. Generischer Scan-Tester (GST) kann Fehlercodes, Freeze-Frame-Daten und aktuelle ECU-Werte lesen. DLC unter Einzelsitz, mit Blindstecker; geeigneter 6-polig-auf-16-polig-Adapter nötig. SCS-Spezialstecker für OBD2: 070MZ-0010300 (kein Ersatz für Diagnoseadapter).

| Honda DLC 6P | 16-pol. ISO-Pin | Signal |
|---|---:|---|
| A | 5 | Signalmasse |
| B | 6 | CAN High |
| C | 9 | SCS / herstellerspezifisch |
| D | 7 | K-Line |
| E | 14 | CAN Low |
| F | 16 | Batterie-Dauerplus |

Die elektrische Belegung ist verifiziert, nicht die Steckergesicht-Orientierung aus eigener Messung. Vor Anschluss Stecker und Adapter prüfen; keine Pins brücken oder als Zubehörversorgung verwenden. Unterstützte Live-PIDs und Abtastraten noch nicht verifiziert. Diagnose zunächst ausschließlich lesend; keine Steuergeräte-Codierung oder Fehlerspeicherlöschung.

## 3. Antrieb und Ritzelprojekt
- Originalübersetzung 15/48, sekundär 3,200. Primärtrieb 75/23 = 3,260.
- Kette DID 428VI3, 134 Glieder.
- Kettendurchhang 55–60 mm; Verschleiß-/Grenzangabe 65 mm; Honda-Messmethode verwenden.
- Gangstufen 1–6: 37/12 (3,083), 33/17 (1,941), 30/20 (1,500), 27/22 (1,227), 25/24 (1,041), 24/26 (0,923).
- 14/48 bedeutet +7,14 % Motordrehzahl bei gleicher Geschwindigkeit gegenüber 15/48; 13/48 +15,38 %. Rein rechnerisch, bei sonst gleichen Bedingungen, kein Nachweis der mechanischen Freigängigkeit oder Zulässigkeit. 13er Ritzel wegen der am Pony beobachteten Kettenkollision mit Sicherungsblech/Schrauben nicht erneut ungeprüft montieren.

## 4. Wartung und Modelljahränderungen
| Wert | Angabe |
|---|---|
| Ölwechsel (nach Ablassen) | 1,4 l |
| Öl nach Motorzerlegung | 1,5 l |
| Öltyp Serie | 10W-30, API SJ oder höher, JASO MA, keine reibungsmindernden Energy-/Resource-Conserving-Öle |
| Ventilspiel Einlass / Auslass | 0,16 ± 0,03 / 0,25 ± 0,03 mm |
| Kompressionsprüf-Sollwert bei 800 min⁻¹ | 1.442 kPa (14,42 bar) |
| Zündkerze | NGK MR9C-9N oder Denso U27EPR-N9 |
| Elektrodenabstand | 0,80–0,90 mm |
| Kühlmittel bei Wechsel / nach Zerlegung | 0,47 / 0,50 l |
| Kühlmittelbasis | Ethylenglykol, silikatfreie Korrosionsinhibitoren, 1:1 destilliertes Wasser |
| Thermostat Öffnungsbeginn / vollständig offen | 80,5–83,5 °C / 95 °C |
| Leerlauf | 1.500 ± 100 min⁻¹ |
| Gasgriffspiel | 2–6 mm |
| Kupplungshebelspiel | 10–20 mm |
| Kupplungsreibscheibe | 2,30–2,50 mm, Grenze 2,10 mm |
| Drosselklappengehäuse JC95 2024 | GQ18B, vorher GQ10C |
| Kraftstoffdruck Leerlauf 2024 | 261–357 kPa, zuvor 267–326 kPa |
| Drosselklappenbohrung | 30 mm |
| Einspritzventil-Widerstand 24 °C | 11–13 Ω |
| A/F-Sensor-Heizung bei 25 °C | 3,6–6,0 Ω |
| Kühlmitteltemperatursensor bei 40 °C | 1,0–1,3 kΩ |
| Ansauglufttemperatursensor bei 40 °C | 1,04–1,23 kΩ |

Motor 57,3 × 48,4 mm, Verdichtung 11,3:1. Steuerzeiten bei 1 mm Ventilhub modellspezifisch geändert: Einlass schließt 2024 35° nach UT statt 38°; Auslass öffnet 35° vor UT statt 38°. Keine Interpretation als beliebig austauschbare Nockenwellen.

Wartungsplan: Inspektion 1.000, dann 6.000-km-Schritte; Ölwechsel ebenfalls an diesen Intervallen und jährlich. Kette alle 1.000 km prüfen/schmieren, bei erschwerten Bedingungen häufiger. Bremsflüssigkeitswechsel alle zwei Jahre; Kühlmittel alle drei Jahre. Weitere intervallspezifische Arbeiten: Tabellenzuordnung im Original bzw. Fahrerhandbuch prüfen (Textdarstellung ließ leere Spalten nicht zuverlässig erkennen). Keine abweichenden Intervalle raten.

## 5. Quellen – Live-MAPS, Honda 62K98500
- General Specifications: S2K98500B010006
- Fuel & Engine Specifications: S2K98500B010007
- Frame & Chassis Specifications: S2K98500B010008
- Electrical System Specifications: S2K98500B010009
- Technical Feature ABS with IMU: S2K98500B010010
- Technical Feature OBD2: S2K98500B010011
- Torque Value: S2K98500A010005
- Maintenance Schedule: S2K98500A010009
- Front Wheel: S2K98500A030004
- Steering Stem: S2K98500A030007
- Wheel Speed Sensor: S2K98500B040022
- IMU: S2K98500B040023
- Battery/Charging System Diagram: S2K98500B040026

Erhobene Faktendaten und Ableitungen für die eigene Werkstattplanung des Projekts. Keine Herstellerzeichnungen gespeichert oder vervielfältigt. Keine weitere Buchung. Weitere offene Fragen: reale Gabelmaße, ABS-Umbaufreigabe, elektrische Lastbilanz und Steckerlage/Kabelfarben.
