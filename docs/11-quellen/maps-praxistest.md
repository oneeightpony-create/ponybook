# PonyBook – Honda MAPS: Praxistest und Showa-Gabelvergleich

> **Quellenstatus:** Historischer Recherchebericht; die spätere Werkstattnotiz ergänzt das Lenkkopflager-Setzverfahren.
>
> [Originale Arbeitsnotiz in der Library](https://chatgpt.com/library?file_id=libfile_8053259389248191a2b0fe256d9456ce&account_id=personal) · übernommen 27.12.2026.
Stand: 27.12.2026 · Originaldaten-Recherche · keine Montagefreigabe

## 1. Ergebnis des 10-Euro-Tests

- Registrierung als Privatperson ohne USt-ID erfolgreich; Zugang über persönlichen Link aus Honda-E-Mail. Einmaliger Passwortwechsel erforderlich.
- Eine Stunde für 10,00 € gebucht; Honda-Rechnung eingegangen, Zugang im Extranet tatsächlich freigeschaltet. Keine weitere Buchung.
- Extranet-Menü: Abonnement Details, Abonnement verlängern, MAPS (Ersatz für MaRIS), ECU MC, WebEPC MC.
- MAPS ist in Chrome nutzbar. Auswahl nach FIN **oder** Kategorie, Hubraum, internem Verkaufsnamen, Modelljahr, Typ und Farbe. Die eigene FIN ist nicht an den weiteren Modellzugriff gebunden; mehrere fremde Modellfamilien wurden ohne FIN erfolgreich geöffnet.
- Handbücher überwiegend englisch bei den geprüften Treffern; HTML-Kapitel mit interaktivem Inhaltsbaum, Servicewerten, Drehmomenten, Zeichnungen; je nach Modell zusätzliche PDF-Schaltpläne, PDI und Setup Manuals. Portal besitzt außerdem Service-News, Historie und Lesezeichen.
- Interne Namen statt Marketingnamen auswählen: beispielsweise CBF125NA statt CB125R und CB500XA statt NX500. Erst Suchvorschlag auswählen, dann Modelljahr eingrenzen und Search.
- WebEPC MC wird angezeigt, aber die Seite blieb trotz zweier normaler Aufrufwege in Chrome leer (keine Fehlermeldung; HTTP 200). Keine Teileabfrage im WebEPC möglich. Honda nennt ältere Browseranforderungen bzw. Edge-IE-Kompatibilität; ein Test in Edge auf Windows steht aus.
- Detailzeichnungen besitzen eine eigene Druckvorschau-/Druckschaltfläche. Das Öffnen einer einzelnen Zeichnung und Anklicken des Drucksymbols wurde geprüft. Ein Betriebssystem-Druckdialog und ein tatsächliches Speichern als PDF konnten in diesem Browser nicht verifiziert werden. PDF-Schaltplan wurde gelistet und angeklickt; der Browser erlaubte die danach geladene Dokumentansicht nicht. Kein PDF-Export erfolgt.
- Nutzungsrechte: FAQ untersagt Downloads und allgemeine Vervielfältigung/Speicherung; Ausnahme für Kopien zur unmittelbaren Nutzung vor Ort. Kein vollständiges Archiv, keine Weitergabe, keine Übernahme der Herstellerzeichnungen ins PonyBook. Private Registrierung technisch möglich, daraus folgt keine gesonderte Privatnutzungslizenz. Für eine belastbare Weiterverwendung über die unmittelbare Werkstattnutzung hinaus wäre eine Genehmigung erforderlich. Dieses Blatt enthält eigene kurze technische Notizen und ausgewählte Datenpunkte, keine Handbuchkopie.

## 2. Modellabdeckung – im bezahlten Zugang tatsächlich geprüft

| Modell | Interner MAPS-Name / Jahr | Serviceunterlage | Status |
|---|---|---|---|
| CB125R JC95, Pony | CBF125NA 2024 ED | 62K98500 | FIN erkannt, Handbuch geöffnet, Daten und Drehmomente verifiziert |
| CB125R JC91 | CBF125NA 2021 ED | 62K98500 | Dasselbe Handbuch wie JC95 gelistet; Modellvarianten beachten |
| CB125R JC79 | CBF125NA 2018 ED | 62K98000 | Handbuch geöffnet, Gabeldaten verifiziert |
| CB300R | CBF300NA 2022 | 62K0A500 | Handbuch geöffnet, Gabeldaten verifiziert; 2024-Suche liefert nur PDI-Reiter |
| CB500X | CB500XA 2022 ED | 62MKP500 | Handbuch geöffnet, Gabelwerte verifiziert |
| CB500F | CB500FA 2022 | 62MKP500 | Im gemeinsamen 2022-Handbuch mit CB500X und CBR500R enthalten |
| CBR500R | CBR500RA 2022/2024 | 62MKP500 / 62MLR000 | In beiden geöffneten Gemeinschaftshandbüchern enthalten, Modellwerte ausdrücklich unterschieden |
| NX500 | CB500XA 2024 | 62MLR000 | Ohne FIN geöffnet, Gabelwerte und Drehmomente verifiziert |
| CB500 Hornet | CB500FA 2024 | 62MLR000 | Im gemeinsamen 2024-Handbuch enthalten |
| CRF300L | CRF300LA 2025 | 62K1T000 | Handbuch geöffnet, Gabeldaten verifiziert |

Pony-FIN-Suche liefert: CBF125NA, Modelljahr **2024**, Typ ED, PEARL COOL WHITE (NHA16). Erstzulassung 10.06.2025 laut Werkstattrechnung. Nicht das Erstzulassungsjahr zur Auswahl der technischen Daten verwenden.

## 3. JC95: Korrektur der bisherigen Drehmomente

Quelle: Honda MAPS, Handbuch 62K98500, General Information > Torque Value. Werte in Nm für Originalkonfiguration. Nicht auf eine geänderte Gabel/Fuß-/Brückenkombination übertragen.

| Bauteil | Honda-Wert (Nm) | Notiz |
|---|---:|---|
| Vorderachsmutter | 59 | 1 × M14 |
| Vorderachs-Halteschraube | 24 | 2 × M8 |
| Obere Gabelbrücken-Klemmschraube | 22 | 2 × M8 |
| Untere Gabelbrücken-Klemmschraube | 32 | 2 × M10 |
| Gabeldeckel | 35 | 2 Stück; Tabellen-DIA 45 |
| Kolbenstangenmutter | 18 | 2 Stück |
| Lenkerklemmung oben | 27 | 4 × M8 |
| Lenkerhalter unten, Mutter | 27 | 2 × M8, selbstsichernd |
| Zentralmutter Lenkkopf/Steuerrohr | 103 | M24 |
| Einstellmutter des Lenkkopflagers | Kein isolierter Tabellenwert | Honda verweist auf Verfahren im Kapitel Steering Stem |
| Vordere Bremsscheibenschrauben | 35 | 5 × M8; neue Schrauben |

Bisherige Recherchewerte von 27/27 Nm für obere/untere Brücke, 22 Nm für Lenkerhalter oben, 89 Nm Steuerkopfmutter und 22 Nm für Achsklemmung sind hiermit für die Serien-JC95 widerlegt. Nicht ungeprüft verwenden. Das gesonderte Einstellverfahren für das Lenkkopflager ist noch nicht erfasst. Montageabfolge und Erneuerungsvorgaben vor Ausführung jeweils im vollständigen Kapitel nachsehen.

## 4. Showa-Gabelvergleich – ausgewählte Herstellerdaten

Rechts/links immer aus Fahrersicht; Federlänge unbelastet, nicht gleich Gabelgesamtlänge oder Federweg. Ölstand (Luftkammer) nach dem modellspezifischen Messverfahren; Füllmenge je Holm in cm³ = ml. Alle aufgeführten Mengen mit ±2,5 ml Toleranz. Ölviskosität bei JC95, CB300R, 500er und CRF300L 10W (Herstellerempfehlungen beachten). Bei JC79 hier nicht separat geprüft.

| Modelljahr | Federlänge R/L (mm) | Verschleißgrenze Feder R/L (mm) | Ölstand R/L (mm) | Ölmenge R/L (ml) |
|---|---:|---:|---:|---:|
| CB125R JC95 2024 (Pony) | 294,8 / 312,0 | 288,9 / 305,8 | 121 / 70 | 486 / 447 |
| CB125R JC79 2018 | 306,7 / 366,9 | 300,6 / 359,6 | 93 / 106 | 516 / 431 |
| CB300R 2022 | 285,4 / 351,3 | 279,7 / 344,3 | 169 / 75 | 435 / 455 |
| CB500X 2022 | 437,1 / 437,1 | 428,4 / 428,4 | 77 / 173 | 521 / 517 |
| NX500 2024 | 437,1 / 437,1 | 428,4 / 428,4 | 76 / 196 | 522 / 500 |
| CB500F 2022 / CBR500R 2022 | 401,3 / 301,9 | 393,3 / 295,9 | 72 / 143 | 511 / 530 |
| CB500 Hornet 2024 / CBR500R 2024 | 401,3 / 301,9 | 393,3 / 295,9 | 72 / 143 | 511 / 530 |
| CRF300L 2025 (Standard, außer TH; linker Holm außer TH LD) | 536,1 / keine separate Federlänge genannt | 525,4 / – | 171 / 54 | 638 / 697 |

JC91 2021: Dasselbe Handbuch 62K98500 wie JC95; Modelljahr-Abweichungen in einzelnen Kapiteln sind möglich. Auf dem Gabel-Kapitel der JC95 ist für Modelljahr 2024 ein 41-mm-Deckelwerkzeug 070MA-K640100 genannt; für andere Modelljahre 070MA-MGP0100. Daher keine pauschale Gleichsetzung.

## 5. Original-NX500 vs. Original-Pony – Vorderbau

Aus den beiden jeweiligen Drehmomentkapiteln, Nm. Diese Daten zeigen konstruktive Unterschiede, NICHT eine Freigabe zur Kombination.

| Bauteil | Pony 2024 | NX500 2024 |
|---|---:|---:|
| Obere Brückenklemmung | 22, 2 × M8 | 22, 2 × M8 |
| Untere Brückenklemmung | 32, 2 × M10 | 22, 4 × M8 |
| Gabeldeckel | 35, DIA 45 | 35, DIA 44,5 |
| Kolbenstangen-/Kontermutter | 18 | 18 |
| Vorderachse | 59 (Mutter M14) | 59 (Achsschraube M12) |
| Achsklemmschrauben | 24, 2 × M8 | 22, 4 × M8 |
| Lenkerhalter oben | 27 | 27 |
| Zentralmutter Steuerrohr | 103 | 103 |

Die Gewinde-DIA-Angabe des Gabeldeckels ist nicht dessen Schlüsselweite oder der Nenndurchmesser des Innenrohres. Nicht aus ähnlichen Drehmomenten auf mechanische Passung schließen.

## 6. Schlussfolgerungen und nächste Arbeitsschritte

- NX500 und CB500X 2022: gleichlange unbelastete Federn, aber geänderte Luftkammer/Ölmenge, insbesondere linker Holm. Beide als potenzielle Spender separat betrachten.
- JC95 und CB300R haben unterschiedliche Ölfüllmengen und Federmaße trotz verwandter Technik. CB500F/Hornet/CBR500R sind stärker miteinander verwandt als mit CB500XA.
- CRF300L ist ein anderer Gabeltyp (laut früherer Honda-Recherche 43-mm-USD); als Enduro-Benchmark nützlich, nicht einfach als direkter Spender.
- Vor Beschaffung messen: Gesamt-/Einbaulänge voll ausgefedert, obere/untere Einspann-Durchmesser, Klemmzonenlängen, tatsächlicher Hub, Achsversatz, Achs- und Gewindedurchmesser sowie Brems-/ABS-Anbindung.
- Prüfen: Gabelbrücken und Gabelfuß als Baugruppen, Lagersitze, Befestigung, Material und Herstellerfreigabe; Gabelfüße nicht ohne nachgewiesene Servicefähigkeit trennen. Keine irreversible Änderung ohne Fachbetrieb bzw. erforderliche Prüfung/Freigabe. Unterschiedliche Fahrzeugmasse und notwendige Feder-/Dämpferabstimmung berücksichtigen.
- WebEPC in geeigneter Windows-Browserumgebung testen; Teilenummern aus dem vorigen Researchblatt noch nicht anhand WebEPC verifiziert.
- Im PonyBook die nicht verifizierten Drehmomente nach Tabelle in Abschnitt 3 korrigieren; Quellennachweis: Handbuch-ID und Modelljahr. Vor Montage vollständige Honda-Arbeitsanweisung mit den korrekten Bauteilen prüfen.

## 7. Preis-/Zugangsentscheidung

Gebucht: 1 Stunde 10 €. Weitere Optionen im Live-Checkout: 1 Tag 25 €, 7 Tage 80 €, 1 Monat 180 €, Jahr 1.285 €. Achtung: öffentliche FAQ zeigte abweichend 985 € für das Jahr; maßgeblich ist jeweils aktueller Checkout. Vier einzelne Tageszugänge kosten 100 €, eine Woche 80 €. Für geplante 1–3 Tage ist ein Tageszugang bzw. zwei/drei einzelne Tage rechnerisch günstiger. Die Stunde hat bewiesen, dass modellübergreifende Recherche möglich ist; für eine Woche besteht kein Bedarf allein zum Nachweis des Zugriffs. Keine weitere Buchung ohne ausdrückliche Projektfreigabe.

## 8. Quellennachweis

Live im bezahlten Honda MAPS geprüft am 27.12.2026:
- CBF125NA 2024 ED, 62K98500: General Information > Torque Value (S2K98500A010005), Specifications > Frame & Chassis (S2K98500B010008), Frame & Chassis > Fork (S2K98500A030005).
- CBF125NA 2018 ED, 62K98000: Specifications > Front Wheel/Suspension/Steering (S2K98000B010015).
- CBF300NA 2022, 62K0A500: Specifications > Frame & Chassis (S2K0A500B010008).
- CB500XA 2024, 62MLR000: Specifications > Front Wheel/Suspension/Steering (S2MLR000B010015), Torque Values > Engine & Frame (S2MLR000B010021), Fork (S2MLR000A160006).
- CB500XA 2022, 62MKP500: Specifications > Front Wheel/Suspension/Steering (S2MKP500B010015).
- CRF300LA 2025, 62K1T000: Specifications > Frame & Chassis (S2K1T000B010008).

Öffentliche FAQ, Tarifabweichung, Systemanforderungen und Nutzungsrechte: https://w3.techinfo.honda-eu.com/de/motorcycle/faq
Vorheriges Rechercheblatt: PonyBook_MaRIS_Showa_Recherche_2026-12-27.md, insbesondere öffentliche Teilenummern-Vergleichstabelle.
