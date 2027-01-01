# PonyBook – JC95: Accessory Connector, Heated Grips and Further Research

> **Source status:** Own research and working note; not a reproduction of a complete Honda document. Check model year and exact original instruction when carrying out work.
>
> [Original working note in the Library](https://chatgpt.com/library?file_id=libfile_e68e8cb5638c8191bfdbbe57705666db&account_id=personal) · incorporated 27.12.2026.
As of: 27.12.2026 · CB125R CBF125NA-R, model year 2024, ED · Private workshop working note

## 1. New findings from public sources

Honda offers a 12 V socket and heated grips for the European 2024 CB125R. This is a reliable basis for locating the designated accessory connectors. The UK parts catalogue for model year 2024 and an Austrian accessory price list for 2025 agree on the part numbers.

| Component | Honda part number | Status |
|---|---|---|
| Attachment kit for heated grips / accessory socket | 08T71-K98-J20 | 2024 catalogue; physical connector pinout open |
| Heated grips | 08T72-MJP-G52 | 2024 catalogue |
| Complete heated grip kit | 08ESY-K98-HG | 2025 accessories list |
| Grip adhesive | 08CRD-HGC-23GHO | 2025 accessories list |
| 12 V accessory socket | 08U70-K98-J00 | 2024 catalogue |

Japanese accessory documentation for the same socket part specifies a power limit of 12 W (12 V/1 A). This is not a confirmed limit of the European JC95 wiring harness, and its current-carrying capacity cannot be inferred from identical parts. The socket must not be designed as a high-current supply for the Mosko heated jacket. The EU model-year 2024 press release and the accessories list for 2025 also differ in the stated number of heat settings; for connection and consumption, the specific part number and its fitting instructions are decisive.

## 2. Clues for searching on the vehicle

The project screenshot of the opened PDF CTFE60.pdf shows CBF125NA-R (ED, KO), the complete coloured wiring diagram on one page. The accessory socket and heated grips are shown in the options area at upper left. The screenshot resolution does not allow reliable reading of the pinout or stripe colour. The original PDF was not found as an uploaded file in this session.

Public CB125R experience reports suggest possible accessory connector locations on the left side under the tank trim near the fuse box or in a transparent cable cover. Some reports also mention connectors under the passenger seat. No documented evidence of the exact location, colours, plug type or load capacity on the project's EU-JC95 2024. A red capped connector at the rear may be a diagnostic connector; do not treat it as an accessory supply. Do not infer current-carrying capacity from an empty fuse position. First take photos and identify the connector type, then perform high-impedance measurements, then compare with the original wiring diagram and, if necessary, the accessory fitting instructions. Do not cut any wire or tap critical factory circuits.

## 3. Comparison with previous MAPS research

These data were previously recorded during the booked access period, no re-verification in an expired session:
- Workshop manual 62K98500, CBF125NA 2024 ED. PDF wiring diagram 240424141110800. Complete wiring diagram opened as CTFE60.pdf in the project browser.
- Rated alternator power 180 W at 5,000/min, no confirmed power reserve for accessories. Battery YTZ6V, 12 V/5 Ah. Switched positive in the PGM-FI diagram is black/white on the switched main branch; do not interpret as the heated-grip connector pinout.
- Primary A/F sensor and secondary O2 sensor are separate circuits. P0420 confirms catalyst monitoring; no bypass.
- Showa 41 mm forks: actual overall lengths, clamping-zone diameters and fork-foot connection dimensions are still missing; no approval to combine them. Original parts and safety-critical installation only according to manufacturer specifications and professional assessment.

## 4. Priorities for continuation

1. Provide the complete original wiring diagram from the local project download insofar as the terms of use allow analysis. Separately check accessory branches and fuse, connector designation, pin positions, colours, ground and wiring route. Compare sensors and DLC against the specific diagram.
2. Find installation instructions for attachment kit 08T71-K98-J20. Catalogues confirm part number, not its connection diagram. If the connector fits Pony, identify a suitable mating connector instead of manipulating wiring.
3. Measure electrical power balance under standard loads and typical engine speeds; separate fused accessory network for heated clothing only after design. Do not operate high-current loads on diagnostic or accessory sockets.
4. Perform fork measurement protocol on the actual Pony and suitable donors; separately verify wheel/brake/ABS geometry.
5. During future active MAPS access, specifically retrieve further manufacturer chapters for wiring harness routing, connector overview, charging system testing, sensor diagnostics, service schedule and removal/installation. Check WebEPC and actual OE part supersessions. Do not copy entire manuals indiscriminately.

## 5. Sources (public research)
- Honda CB125R 2024 press release: https://hondanews.eu/ch/de/motorcycles/media/pressreleases/472989/presskit-honda-cb125r-modelljahr-2024
- Fowlers CB125R 2024, attachment kit: https://us.fowlersparts.co.uk/parts/6870689/cb125r/accessory---comfort---grip-heater-accessory-socket-attachment-kit
- Fowlers CB125R 2024, heated grips: https://us.fowlersparts.co.uk/parts/6870690/cb125r/accessory---comfort---heated-grips
- Fowlers CB125R 2024, socket: https://us.fowlersparts.co.uk/parts/6870691/cb125r/accessory---comfort---12v-accessory-socket-kit
- Honda dealer accessory list 2025 (AT): https://www.honda-grell.at/wp-content/uploads/CB125_2025.pdf
- Honda Japan, catalogue with accessories: https://www.honda.co.jp/content/dam/site/www/CB125R/cq_img/pdf/cb125r_catalog.pdf
- Japanese dealer, 12 W specification: https://jdmyamato.com/products/r01-00035
- Experience reports (do not use as manufacturer evidence): https://www.reddit.com/r/cb125r/comments/1wekruy ; https://www.reddit.com/r/MotoUK/comments/1eqh7qs ; https://www.125attitude.com/t26985-cb125r-prise-accessoire-ou-apres-contact
- Honda MAPS FAQ: https://w3.techinfo.honda-eu.com/de/motorcycle/faq

Private working note; no copy of an original Honda manual. The displayed subscription end time had already expired. No further paid bookings, no further retrieval of expired protected content.
