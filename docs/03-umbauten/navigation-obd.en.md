# Pony OS – navigation and OBD2

The planned cockpit is intended to combine navigation and read-only vehicle diagnostics. According to the MAPS note, Honda confirms a 6-pin diagnostic connector; a suitable adapter to 16-pin OBD is required. Generic diagnostics can read DTCs, Freeze Frame and current ECU values.

**Contradiction:** Honda's general OBD2 table lists permanent positive supply and K-Line; the specific 2024 PGM-FI diagram shows switched positive supply and no depicted K-Line. Therefore, do not present any physical pinout as confirmed. Verify adapter, connector face and power supply on the vehicle; do not bridge pins or use them as accessory power. Supported live PIDs and sample rates are open. No ECU coding or fault deletion.

- [Specific 2024 wiring diagram report and diagnostic notes](../11-quellen/schaltplan-sonden.md)
- [General OBD2 reference with warning](../11-quellen/werkstatt-elektrik.md)

Pony OS remains a development project, not an approved vehicle integration.
