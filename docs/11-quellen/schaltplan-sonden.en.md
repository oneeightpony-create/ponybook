# PonyBook – JC95: Wiring Diagram, Switched Positive and Exhaust Sensors

> **Source status:** Own research and working note; not a reproduction of a complete Honda document. Check model year and exact original instruction when carrying out work.
>
> [Original working note in the Library](https://chatgpt.com/library?file_id=libfile_1a25f7750d748191acec9d7ab77bd95c&account_id=personal) · incorporated 27.12.2026.
27.12.2026 · Honda MAPS checked live · CBF125NA model year 2024 ED

## Reference for the complete wiring diagram

MAPS > Model > CBF125NA 2024 > Service Manual: **PDF WIRING DIAGRAM, CBF125NA 2024 *, English, Europe, Honda document number 240424141110800**. Listed in portal, clicked; the PDF view is blocked by the browser environment. Content not read in full, no export/download. However, the separate 2024 PGM-FI diagram was read visually:
- Workshop manual 62K98500 > Electrical System > PGM-FI System > PGM-FI System Diagram > '24 model, chapter S2K98500B040003, image S2K98500H040083.
- Do not use an older JC91 diagram; the 2024 diagram has a second exhaust sensor.
- Further documents: Cable & Harness Routing S2K98500A010011; Battery/Charging System Diagram S2K98500B040026; Lighting System 2024 drawing S2K98500H040079; ABS Diagram S2K98500B040020.
- PDF output not saved, no further booking.

## 1. Switched positive

Branches visually verified from the 2024 original PGM-FI diagram. Colours on the vehicle side; do not connect based on colour alone.

| Code | Colour | Function |
|---|---|---|
| R | Red | Battery positive upstream of 20 A main fuse |
| R/W | Red/white | Supply to ignition switch downstream of main fuse |
| Bl/W | Black/white | Switched main branch directly downstream of ignition switch, upstream of branch circuit fuses |
| Bl/Bu | Black/blue | Downstream of IGN/FI ECU fuse 10 A; supplies e.g. injection and O2 heater |
| Br/Y | Brown/yellow | Downstream of 7.5 A Meter/Horn/T/L/W/L fuse; switched load branch |
| R/Bl | Red/black | Downstream of 7.5 A backup fuse; permanent/memory power to ECM pin 33 and instrument |
| W/Bl | White/black | Downstream of 7.5 A fuel pump fuse |
| G | Green | Vehicle ground in various circuits |
| G/Bl | Green/black | Logic/sensor ground in depicted circuits; do not use as accessory ground |

Ignition-switch output Bl/W is reliably traced in the wiring diagram. A tap under the passenger seat has not yet been physically identified; no specific connector number is approved for accessories. Br/Y is another switched circuit; given critical stock loads, never use it as a high-current supply. Do not tap IGN/FI, fuel-pump, ABS or sensor wiring. For heated clothing and Pony OS: use a suitable, professionally identified and fused ignition-signal tap exclusively as a control signal; separately fuse accessories and power them from the battery via a suitable switching/isolation solution. Check actual power balance and conductor cross-section.
Measurement plan for suspected accessory connector under seat: document connector shape, pin count, wire colours including stripe colours; measure voltage against battery negative with ignition off/on and kill switch states, without load or short circuit. Check manufacturer documentation/pinout before connecting.

## 2. Two different exhaust sensors

A/F sensor = Air/Fuel-Ratio sensor, primary mixture measurement; O2 sensor = secondary heated oxygen sensor, from model year 2024. The S2K98500H040083 diagram clearly shows different signal circuits with four wires each. Do not infer the precise sensor technology and characteristic of the A/F sensor from the connection count alone. The second sensor is located low on the exhaust toward the silencer/catalyst, clearly depicted in 2024 drawing S2K98500I040139. Primary sensor at the header; the associated installation diagram S2K98500I040021 expressly depicts an older variant; check the exact 2024 location on the vehicle. Primary/secondary roles and catalyst monitoring clearly follow from Honda diagnostics.

| Sensor/wire | Colour in diagram | ECM pin or connection | Signal code |
|---|---|---|---|
| A/F, signal | Black (Bl) | 38 | IPP |
| A/F, reference | Grey (Gr) | 37 | COM |
| A/F, heater/control | White (W) | 12 | VH |
| A/F, second heater wire | White (W), green/black (G/Bl) on vehicle side | Ground | – |
| Secondary O2, signal | Black (Bl) | 22 | SO2 |
| Secondary O2, signal reference | Grey (Gr) | 39 | SO2GND |
| Secondary O2, heater/control | White (W) | 9 | SO2HT |
| Secondary O2, second heater wire | White (W), black/blue (Bl/Bu) on vehicle side | IGN/FI 10 A branch | – |

ECM has a 48-pin connector; diagram shows numbering from ECM perspective, not wiring connector perspective. These are **ECM pins**, not verified physical pin positions on the four-pin sensor connectors. Both have the same basic colours – do not confuse them! Do not connect external 12 V voltage, test leads or accessories to signal/heater circuits. For measuring primary sensor heater resistance, Honda nominal value is 3.6–6.0 Ω at 25 °C (S2K98500B010009), only when disconnected and according to Honda test procedure. No verified resistance value for secondary sensor. O2 sensor tightening torque 25 Nm (2024 image); A/F sensor 25 Nm.

DTC index confirms:
- A/F P0131 / P0132 = low/high signal voltage; P0133 slow response; P0134 no activity.
- Secondary O2 P0137 / P0138 = low/high signal voltage; P0139 slow response; P0140 no activity; P0141 heater circuit; P2270 stuck signal.
- P0420 = catalyst system efficiency below threshold.
- This assignment shows the diagnostic scope; P0420 proves catalyst monitoring, but not the exact control strategies or specific signal thresholds. Exhaust modifications must preserve functioning and emissions compliance of both sensors/catalyst. Do not bypass diagnostics or emissions control.

## 3. Diagnostic connector – important clarification

For the DLC, the 2024 PGM-FI wiring diagram shows: green/black as ground, brown/yellow as SCS (ECM 40), red as CAN-H (ECM 4), brown as CAN-L (ECM 5), black/blue as positive supply downstream of IGN/FI fuse. The general Honda OBD2 section S2K98500B010011 specifies the ISO assignment with F = permanent battery positive and D = K-Line; in the specific 2024 PGM-FI circuit diagram, however, the positive branch is switched and K-Line is not depicted. Therefore check at the actual DLC instead of blindly using the generic pin supply. Do not power accessories via DLC, only use a suitable diagnostic adapter. Verify all signal/power wiring and connector orientation before connection.

## Sources
Honda MAPS 62K98500, 2024 ED, live on 27.12.2026: S2K98500B040003 (PGM-FI Diagram), S2K98500H040083 (2024 drawing), S2K98500B040001 (DTC Code Index), S2K98500B040007 (A/F sensor), S2K98500B040043 (O2 sensor), S2K98500I040139 (O2 drawing), S2K98500B010009 (Electrical system specs), S2K98500B010011 (OBD2). Complete wiring diagram PDF 240424141110800 – only reference confirmed. Own selected facts and diagnostic/planning notes; no original Honda drawing copied.
