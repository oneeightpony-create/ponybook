# Electrical systems – on-board network and accessories

As of 27.12.2026, stock CBF125NA 2024 ED.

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

## Accessory connectors

Honda parts catalogues list mounting kit 08T71-K98-J20, heated grips 08T72-MJP-G52 and 12 V socket 08U70-K98-J00. Exact position, connector pinout, fusing and permitted load on Pony are still open. A Japanese power specification (12 W) must not be used as a confirmed European load limit.

The wiring diagram report identifies black/white as the switched main branch; this is not an approved accessory tapping point. Do not tap critical factory circuits.

## EREMIT auxiliary battery – data sheet ELF217074L, V1.2

| Parameter | Manufacturer specification / calculation |
|---|---|
| Nominal voltage, capacity | 12.8 V; 2 Ah |
| Nominal energy (calculated) | 25.6 Wh |
| Charging voltage | 14.65 V max. according to data sheet; standard profile 14.6 V |
| Standard/max. charging current | 1 A / 2 A |
| Standard/max. continuous discharge | 6 A / 10 A according to data sheet |
| Short pulse | 16 A, under 1 s |
| Charging temperature | 0–45 °C (data sheet); recommended 10–34 °C |
| Dimensions / mass | max. 21 × 70 × 74 mm / 185 g |
| BMS overcurrent cut-off | 20 A, 10–15 ms; not a permitted continuous load |

At 60 W the capacity gives an idealised runtime of approximately 26 min; actual runtime is shorter. No direct parallel connection with the starter battery or backfeeding. Check suitable CC/CV charging system, reverse current blocking, temperature limits and appropriate fuse against manufacturer's specifications. Do not charge in freezing conditions. No test setup is considered approved.

**Sources:** [Electrical system research](../11-quellen/werkstatt-elektrik.md), [Accessory connector](../11-quellen/zubehoeranschluss.md), [Wiring diagram/sensors](../11-quellen/schaltplan-sonden.md), [EREMIT data sheet, pp. 2, 5–6](https://chatgpt.com/library?file_id=libfile_f34156becab0819198ced805f0ae4508&account_id=personal).
