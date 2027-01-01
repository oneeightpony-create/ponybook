# PonyBook – Honda MAPS: Practical Test and Showa Fork Comparison

> **Source status:** Historical research report; the later workshop note supplements the steering-head bearing seating procedure.
>
> [Original working note in the Library](https://chatgpt.com/library?file_id=libfile_8053259389248191a2b0fe256d9456ce&account_id=personal) · incorporated 27.12.2026.
As of: 27.12.2026 · Original data research · no installation approval

## 1. Results of the €10 test

- Registration as a private individual without a VAT ID succeeded; access via the personal link in Honda's email. A one-time password change was required.
- One hour booked for €10.00; Honda invoice received, access actually activated in the extranet. No further booking.
- Extranet menu: Subscription Details, Extend Subscription, MAPS (replacement for MaRIS), ECU MC, WebEPC MC.
- MAPS works in Chrome. Selection by VIN **or** category, displacement, internal sales name, model year, type and colour. Further model access is not tied to the user's own VIN; several other model families were opened successfully without a VIN.
- Manuals predominantly in English for the results checked; HTML chapters with interactive contents tree, service specifications, torques, drawings; depending on model, additional PDF wiring diagrams, PDI and Setup Manuals. The portal also has service news, history and bookmarks.
- Select internal names rather than marketing names: for example CBF125NA rather than CB125R and CB500XA rather than NX500. Select the search suggestion first, then narrow by model year and Search.
- WebEPC MC is displayed, but the page remained blank in Chrome despite two normal access routes (no error message; HTTP 200). No parts lookup possible in WebEPC. Honda mentions older browser requirements and/or Edge IE compatibility; a test in Edge on Windows is pending.
- Detailed drawings have their own print preview/print button. Opening a single drawing and clicking the print icon was tested. An operating-system print dialogue and actually saving as PDF could not be verified in this browser. The PDF wiring diagram was listed and clicked; the browser did not permit the document view loaded afterwards. No PDF export was performed.
- Usage rights: the FAQ prohibits downloads and general reproduction/storage; exception for copies for immediate on-site use. No complete archive, no redistribution, no incorporation of manufacturer drawings into PonyBook. Private registration is technically possible, but does not confer a separate private-use licence. Reliable reuse beyond immediate workshop use would require permission. This sheet contains brief original technical notes and selected data points, not a copy of the manual.

## 2. Model coverage – actually checked with paid access

| Model | Internal MAPS name / year | Service document | Status |
|---|---|---|---|
| CB125R JC95, Pony | CBF125NA 2024 ED | 62K98500 | VIN recognised, manual opened, data and torques verified |
| CB125R JC91 | CBF125NA 2021 ED | 62K98500 | Same manual as JC95 listed; note model variants |
| CB125R JC79 | CBF125NA 2018 ED | 62K98000 | Manual opened, fork data verified |
| CB300R | CBF300NA 2022 | 62K0A500 | Manual opened, fork data verified; 2024 search returns PDI tab only |
| CB500X | CB500XA 2022 ED | 62MKP500 | Manual opened, fork values verified |
| CB500F | CB500FA 2022 | 62MKP500 | Included in shared 2022 manual with CB500X and CBR500R |
| CBR500R | CBR500RA 2022/2024 | 62MKP500 / 62MLR000 | Included in both shared manuals opened, model values expressly distinguished |
| NX500 | CB500XA 2024 | 62MLR000 | Opened without VIN, fork values and torques verified |
| CB500 Hornet | CB500FA 2024 | 62MLR000 | Included in shared 2024 manual |
| CRF300L | CRF300LA 2025 | 62K1T000 | Manual opened, fork data verified |

Pony VIN search returns: CBF125NA, model year **2024**, type ED, PEARL COOL WHITE (NHA16). First registered 10.06.2025 according to workshop invoice. Do not select technical data based on the year of first registration.

## 3. JC95: Correction of previous torque values

Source: Honda MAPS, manual 62K98500, General Information > Torque Value. Values in Nm for stock configuration. Do not transfer to a modified fork/fork foot/triple-clamp combination.

| Component | Honda value (Nm) | Note |
|---|---:|---|
| Front axle nut | 59 | 1 × M14 |
| Front axle retaining bolt | 24 | 2 × M8 |
| Upper fork bridge clamp bolt | 22 | 2 × M8 |
| Lower fork bridge clamp bolt | 32 | 2 × M10 |
| Fork cap | 35 | 2 pieces; table DIA 45 |
| Piston rod nut | 18 | 2 pieces |
| Upper handlebar clamp | 27 | 4 × M8 |
| Lower handlebar mount nut | 27 | 2 × M8, self-locking |
| Steering head/stem central nut | 103 | M24 |
| Steering-head bearing adjustment nut | No isolated table value | Honda refers to procedure in Steering Stem chapter |
| Front brake disc bolts | 35 | 5 × M8; new bolts |

Previous research values of 27/27 Nm for upper/lower fork bridge, 22 Nm for the upper handlebar mount, 89 Nm for steering head nut and 22 Nm for axle clamping are thereby disproved for the stock JC95. Do not use without verification. The separate steering-head bearing adjustment procedure is not yet recorded. Before carrying out work, consult the full chapter for assembly sequence and replacement requirements.

## 4. Showa fork comparison – selected manufacturer data

Right/left always from rider's perspective; spring length unloaded, not the same as overall fork length or travel. Oil level (air chamber) according to model-specific measurement procedure; fill quantity per leg in cm³ = ml. All quantities listed with ±2.5 ml tolerance. Oil viscosity for JC95, CB300R, 500 models and CRF300L is 10W (observe manufacturer recommendations). Not checked separately here for JC79.

| Model year | Spring length R/L (mm) | Spring wear limit R/L (mm) | Oil level R/L (mm) | Oil volume R/L (ml) |
|---|---:|---:|---:|---:|
| CB125R JC95 2024 (Pony) | 294.8 / 312.0 | 288.9 / 305.8 | 121 / 70 | 486 / 447 |
| CB125R JC79 2018 | 306.7 / 366.9 | 300.6 / 359.6 | 93 / 106 | 516 / 431 |
| CB300R 2022 | 285.4 / 351.3 | 279.7 / 344.3 | 169 / 75 | 435 / 455 |
| CB500X 2022 | 437.1 / 437.1 | 428.4 / 428.4 | 77 / 173 | 521 / 517 |
| NX500 2024 | 437.1 / 437.1 | 428.4 / 428.4 | 76 / 196 | 522 / 500 |
| CB500F 2022 / CBR500R 2022 | 401.3 / 301.9 | 393.3 / 295.9 | 72 / 143 | 511 / 530 |
| CB500 Hornet 2024 / CBR500R 2024 | 401.3 / 301.9 | 393.3 / 295.9 | 72 / 143 | 511 / 530 |
| CRF300L 2025 (standard, except TH; left leg except TH LD) | 536.1 / no separate spring length stated | 525.4 / – | 171 / 54 | 638 / 697 |

JC91 2021: same manual 62K98500 as JC95; model-year variations in individual chapters are possible. The JC95 fork chapter specifies a 41 mm cap tool 070MA-K640100 for model year 2024; 070MA-MGP0100 for other model years. Therefore, do not assume general equivalence.

## 5. Stock NX500 vs. stock Pony – front end

From the two respective torque chapters, Nm. These data show design differences, NOT approval for combining them.

| Component | Pony 2024 | NX500 2024 |
|---|---:|---:|
| Upper triple-clamp clamping | 22, 2 × M8 | 22, 2 × M8 |
| Lower triple-clamp clamping | 32, 2 × M10 | 22, 4 × M8 |
| Fork cap | 35, DIA 45 | 35, DIA 44.5 |
| Piston rod/locknut | 18 | 18 |
| Front axle | 59 (M14 nut) | 59 (M12 axle bolt) |
| Axle clamp bolts | 24, 2 × M8 | 22, 4 × M8 |
| Upper handlebar mount | 27 | 27 |
| Steering-stem central nut | 103 | 103 |

The fork cap thread DIA specification is not its wrench opening size or the nominal diameter of the inner tube. Do not infer mechanical fit from similar torques.

## 6. Conclusions and next steps

- NX500 and CB500X 2022: same unloaded spring lengths, but different air chamber/oil quantity, particularly in the left leg. Consider both separately as potential donors.
- JC95 and CB300R have different oil quantities and spring dimensions despite related technology. CB500F/Hornet/CBR500R are more closely related to each other than to CB500XA.
- CRF300L is a different fork type (43 mm USD according to earlier Honda research); useful as an enduro benchmark, not simply as a direct donor.
- Measure before purchase: fully extended overall/installed length, upper/lower clamping diameters, clamping zone lengths, actual travel, axle offset, axle and thread diameters and brake/ABS interfaces.
- Check: triple clamps and fork feet as assemblies, bearing seats, mounting, material and manufacturer approval; do not separate fork feet without evidence of serviceability. No irreversible modification without a specialist workshop and/or required inspection/approval. Consider different vehicle masses and the necessary spring/damper tuning.
- Test WebEPC in a suitable Windows browser environment; part numbers from the previous research sheet have not yet been verified using WebEPC.
- Correct the unverified torque values in PonyBook according to the table in section 3; source reference: manual ID and model year. Check the complete Honda work instruction with the correct components before installation.

## 7. Price/access decision

Booked: 1 hour €10. Further options in live checkout: 1 day €25, 7 days €80, 1 month €180, year €1,285. Note: the public FAQ showed a different annual price of €985; the current checkout is decisive in each case. Four individual day passes cost €100, a week €80. For a planned 1–3 days, a day pass or two/three separate days is mathematically cheaper. The hour proved that cross-model research is possible; a week is not needed merely to prove access. No further booking without explicit project approval.

## 8. Source references

Checked live in paid Honda MAPS on 27.12.2026:
- CBF125NA 2024 ED, 62K98500: General Information > Torque Value (S2K98500A010005), Specifications > Frame & Chassis (S2K98500B010008), Frame & Chassis > Fork (S2K98500A030005).
- CBF125NA 2018 ED, 62K98000: Specifications > Front Wheel/Suspension/Steering (S2K98000B010015).
- CBF300NA 2022, 62K0A500: Specifications > Frame & Chassis (S2K0A500B010008).
- CB500XA 2024, 62MLR000: Specifications > Front Wheel/Suspension/Steering (S2MLR000B010015), Torque Values > Engine & Frame (S2MLR000B010021), Fork (S2MLR000A160006).
- CB500XA 2022, 62MKP500: Specifications > Front Wheel/Suspension/Steering (S2MKP500B010015).
- CRF300LA 2025, 62K1T000: Specifications > Frame & Chassis (S2K1T000B010008).

Public FAQ, price discrepancy, system requirements and usage rights: https://w3.techinfo.honda-eu.com/de/motorcycle/faq
Previous research sheet: PonyBook_MaRIS_Showa_Recherche_2026-12-27.md, particularly the public part number comparison table.
