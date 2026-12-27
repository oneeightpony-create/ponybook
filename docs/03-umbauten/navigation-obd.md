# Pony OS – Navigation und OBD2

Das geplante Cockpit soll Navigation und lesende Fahrzeugdiagnose zusammenführen. Honda bestätigt laut MAPS-Notiz einen 6-poligen Diagnoseanschluss; ein geeigneter Adapter auf 16-poliges OBD ist erforderlich. Generische Diagnose kann DTC, Freeze Frame und aktuelle ECU-Werte lesen.

**Widerspruch:** Die allgemeine Honda-OBD2-Tabelle nennt Dauerplus und K-Line; der konkrete 2024-PGM-FI-Plan zeigt geschaltetes Plus und keine dargestellte K-Line. Daher keine physische Steckerbelegung als bestätigt ausgeben. Adapter, Steckergesicht und Versorgung am Fahrzeug prüfen; keine Pins brücken oder als Zubehörversorgung verwenden. Unterstützte Live-PIDs und Abtastraten sind offen. Keine Steuergeräte-Codierung oder Fehlerlöschung.

- [Konkreter 2024-Schaltplanbericht und Diagnosehinweise](../11-quellen/schaltplan-sonden.md)
- [Allgemeine OBD2-Referenz mit Warnhinweis](../11-quellen/werkstatt-elektrik.md)

Pony OS bleibt ein Entwicklungsprojekt, keine Fahrzeugintegration mit Freigabe.
