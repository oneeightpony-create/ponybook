# PonyBook – JC95: Additional Workshop and Electrical Data

> **Source status:** The DLC table is a general OBD2 reference, not a confirmed physical JC95 pinout. The later wiring diagram report is decisive for the conflict.
>
> [Original working note in the Library](https://chatgpt.com/library?file_id=libfile_bebde44062048191ae45b008a0ec9e49&account_id=personal) · incorporated 27.12.2026.
27.12.2026 · Honda MAPS checked live · CBF125NA model year 2024, ED (Pony)
Supplement to the fork research and MAPS practical test. Own selected workshop notes, not a complete copy of the manual.

## 1. Suspension, steering head and brakes

Steering head bearing: M26 adjustment nut, seating torque 39 Nm, final adjustment torque 29 Nm after the Honda seating procedure (five lock-to-lock movements, completely loosen, adjust again). Central M24 nut separately 103 Nm. Check lock plate/locknut procedure and smooth steering according to the manual. Special tool 07916-3710101, 5.7 × 50. Upper bearing race installation tools 42 × 47 mm, lower 52 × 55 mm; driver for bearing on steering stem 30 mm I.D. Tool dimensions are not actual bearing race dimensions. Direct measurement and bearing part numbers are still open.
Front wheel bearing: Honda specifies a 15-mm puller and 15-mm guide shaft, confirming the bearing bore previously derived from 6302. No complete axle dimensions.

| Check point | Nominal | Limit |
|---|---:|---:|
| Front and rear rim runout radial/axial | – | 0.3 mm each |
| Front/rear axle runout | – | 0.2 mm |
| Balance weight per wheel | max. 60 g | – |
| Stock cold front tyre pressure | 2.00 bar | – |
| Stock cold rear tyre pressure | 2.25 bar | – |
| Front brake disc thickness | 4.5 ± 0.2 mm | 3.5 mm |
| Rear brake disc thickness | 5.0 ± 0.2 mm | 4.0 mm |
| Front/rear disc warpage | – | 0.30 mm |
| Front/rear master cylinder (I.D.) | 12.7 mm | – |
| Front brake caliper cylinder (I.D.) | 25.4 mm | – |
| Front brake piston (O.D.) | 25.318–25.368 mm | – |
| Rear brake caliper cylinder (I.D.) | 33.96 mm | – |

DOT 3 or DOT 4 according to Honda. Tyre specifications apply to the stock configuration, not generally to modified tyres or winter use.

### ABS and IMU during fork conversion
- Front: gap between sensor bracket on fork leg and pulse ring 0.58–1.10 mm; rear between brake caliper bracket and pulse ring 0.89–1.34 mm. Observe the precise measurement points: not just any air gap between sensor head and ring.
- The Honda IMU measures vertical and horizontal acceleration; ABS control uses this to reduce the tendency for the rear wheel to lift during heavy braking. Do not equate this with proof of cornering ABS.
- A specialist workshop and, where necessary, an inspection body must also assess changes in suspension height, wheel size, geometry, tyres or sensor arrangement regarding ABS/IMU. Calibration for modifications has not been demonstrated. Do not drop the IMU or use impact wrenches/subject it to shocks during removal.
- For further ABS/MCS diagnostics Honda refers to the Basic Shop Manual; model-specific DTC index and test chapters are provided.

### Selected additional tightening torques (stock configuration only)

| Connection | Nm | Note |
|---|---:|---|
| Front brake caliper mounting, 2 × M10 | 45 | new bolts; do not transfer the 500 model's 30 Nm |
| Front brake caliper body bolts 2024 | 37 | 2 × M10; thread locking according to Honda |
| Front 2024/rear brake pad retaining pin | 17 | M10 |
| Front/rear brake hose banjo bolt | 34 | M10 |
| Master cylinder mounting | 12 | M6 |
| Rear axle nut | 88 | M16, self-locking |
| Chain adjuster lock nuts | 21 | M8 |
| Front sprocket lock plate bolts | 10 | 2 × M6 |
| Rear sprocket nuts | 65 | 6 × M10, self-locking |
| Rear brake disc | 42 | 4 × M8; new bolts |
| Rear wheel pulse ring | 7 | 4 × M5; new bolts |
| Upper and lower shock absorber | 44 each | M10, self-locking |
| Swingarm pivot nut | 88 | M14, self-locking |
| Side stand pivot bolt / nut | 10 / 44 | M10; self-locking nut |
| Engine guard/lower fairing mount (stock under cowl, M6) | 10 | no approval for accessories |
| Front fender | 10 | 6 × M6 |
| Passenger footrest bracket | 27 | 4 × M8 |
| Footrest bracket | 35 | 2 × M8 |
| Exhaust header nuts | 18 | 2 × M8 |
| Silencer mounting | 27 | M8 |
| Engine drain plug | 24 | M12 |
| Spark plug | 16 | M10 |
| A/F sensor | 25 | M12 |
| Valve cover | 10 | 2 × M6 |

Check the precise component identification and complete manufacturer instructions (sequence, seals, bolt quality, replacement, lubrication/locking) before assembly. Front-end torques from the previous fork comparison remain valid for original parts; supplemented here.

## 2. On-board electrical system – heated clothing and Pony OS

| Item | Honda nominal value |
|---|---|
| Alternator output | 180 W at 5,000 min⁻¹ |
| Alternator | Single-phase |
| Regulator | SCR shunt regulator, single-phase full-wave rectification |
| Stator resistance at 20 °C | 0.2–1.0 Ω |
| Stock battery | YTZ6V, 12 V / 5 Ah (10 h) |
| Battery fully charged | At least 12.8 V |
| Recharge battery | Below 12.3 V |
| Quiescent current limit | 0.1 mA |
| Normal battery charge | 0.5 A for 5–10 h |
| Main fuse | 20 A |
| Branch/load fuses ED | 3 × 10 A; 5 × 7.5 A; 1 × 2 A |
| ABS motor / solenoid valves / main circuit | 20 A / 20 A / 7.5 A |

180 W alternator output corresponds mathematically to 12.9 A at 14 V, but NOT to 12.9 A available for accessories. ECU, fuel pump, ignition, lighting, fan, ABS and battery charging use power themselves; reserve power at low engine speeds is unknown. For Mosko, heated grips, insoles and tablet, measure actual net power balance, especially at idle, city speeds and 5,000 min⁻¹. Do not connect to the unrectified stator output; do not connect a lithium auxiliary battery in parallel with the vehicle battery without verification. Professionally design load shedding, fusing near the supply and a backfeed-safe charging/isolation solution. Charging circuit diagram available; exact accessory connector/switched positive wire colours and regulator charging voltage limits are not verified.

### OBD2 – interface for Pony OS
Honda confirms OBD2. A generic scan tester (GST) can read fault codes, freeze-frame data and current ECU values. DLC under the rider's seat, with blanking plug; suitable 6-pin to 16-pin adapter required. SCS special connector for OBD2: 070MZ-0010300 (not a replacement for the diagnostic adapter).

| Honda DLC 6P | 16-pin ISO pin | Signal |
|---|---:|---|
| A | 5 | Signal ground |
| B | 6 | CAN High |
| C | 9 | SCS / manufacturer-specific |
| D | 7 | K-Line |
| E | 14 | CAN Low |
| F | 16 | Permanent battery positive |

The electrical assignment is verified, not the orientation of the connector face through our own measurements. Check the connector and adapter before connecting; do not bridge pins or use them as accessory power. Supported live PIDs and sample rates not yet verified. Initially read-only diagnosis; no ECU coding or fault memory deletion.

## 3. Drive and sprocket project

- Original gearing 15/48, final drive ratio 3.200. Primary drive 75/23 = 3.260.
- DID 428VI3 chain, 134 links.
- Chain slack 55–60 mm; wear/limit specification 65 mm; use Honda measurement procedure.
- Gear ratios 1–6: 37/12 (3.083), 33/17 (1.941), 30/20 (1.500), 27/22 (1.227), 25/24 (1.041), 24/26 (0.923).
- 14/48 means +7.14% engine speed at the same road speed compared to 15/48; 13/48 +15.38%. Purely mathematical, all else being equal, not proof of mechanical clearance or admissibility. Do not again install a 13-tooth sprocket without verification because the project observed chain collision with the lock plate/bolts.

## 4. Maintenance and model-year changes
| Item | Specification |
|---|---|
| Oil change (after draining) | 1.4 l |
| Oil after engine disassembly | 1.5 l |
| Stock oil type | 10W-30, API SJ or higher, JASO MA, no friction-reducing Energy-/Resource-Conserving oils |
| Valve clearance intake / exhaust | 0.16 ± 0.03 / 0.25 ± 0.03 mm |
| Compression test nominal value at 800 min⁻¹ | 1,442 kPa (14.42 bar) |
| Spark plug | NGK MR9C-9N or Denso U27EPR-N9 |
| Electrode gap | 0.80–0.90 mm |
| Coolant change / after disassembly | 0.47 / 0.50 l |
| Coolant base | Ethylene glycol, silicate-free corrosion inhibitors, 1:1 distilled water |
| Thermostat begins opening / fully open | 80.5–83.5 °C / 95 °C |
| Idle | 1,500 ± 100 min⁻¹ |
| Throttle grip free play | 2–6 mm |
| Clutch lever free play | 10–20 mm |
| Clutch friction plate | 2.30–2.50 mm, limit 2.10 mm |
| Throttle body JC95 2024 | GQ18B, previously GQ10C |
| Fuel pressure at idle 2024 | 261–357 kPa, previously 267–326 kPa |
| Throttle bore | 30 mm |
| Injector resistance at 24 °C | 11–13 Ω |
| A/F sensor heater at 25 °C | 3.6–6.0 Ω |
| Coolant temperature sensor at 40 °C | 1.0–1.3 kΩ |
| Intake air temperature sensor at 40 °C | 1.04–1.23 kΩ |

Engine 57.3 × 48.4 mm, compression ratio 11.3:1. Model-specific timing changed at 1 mm valve lift: intake closes 35° after BDC in 2024 instead of 38°; exhaust opens 35° before BDC instead of 38°. Do not interpret as arbitrarily interchangeable camshafts.

Maintenance schedule: inspection at 1,000 km, then in 6,000-km steps; change oil at these intervals and annually. Check/lubricate chain every 1,000 km, more frequently in adverse conditions. Change brake fluid every two years; coolant every three years. Other interval-specific tasks: check the table assignment in the original or rider's manual (text representation did not reliably show empty columns). Do not guess different intervals.

## 5. Sources – live MAPS, Honda 62K98500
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

Collected factual data and calculations for the project's own workshop planning. No manufacturer drawings stored or reproduced. No further booking. Other open questions: actual fork dimensions, ABS conversion approval, electrical power balance and connector position/wire colours.
