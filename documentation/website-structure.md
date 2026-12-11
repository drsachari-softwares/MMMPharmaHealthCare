# Website structure — MMM Pharma Health Care

## Page map

| Page | Purpose |
|---|---|
| index.html | Home: hero with instrument wall, services, equipment, calibration, AMC, CSV, products, industries, quality, FAQ, contact |
| about.html | Company overview, mission, vision, capabilities, quality commitment, lifecycle approach |
| services.html | All services grouped by calibration / maintenance / validation, full service index, process journeys |
| calibration.html | Balance, micropipette and analytical instrument calibration scope, parameters, journey |
| amc-maintenance.html | AMC activities, maintenance journey, instrument-specific maintenance |
| csv-validation.html | CSV deliverables, systems validated, validation journey |
| equipment.html | Equipment ecosystem + searchable / filterable catalogue |
| products.html | Searchable / filterable product catalogue |
| industries.html | Industries and departments served |
| contact.html | Contact details, enquiry form, map |
| quotation.html | Quotation request form (accepts ?item= and ?service= to prefill) |
| privacy-policy.html, terms.html, disclaimer.html | Legal pages |
| 404.html | Not-found page (wired in .htaccess) |

## Equipment detail pages (/equipment/)

- `analytical-balance.html` — Analytical Balance
- `micropipette.html` — Micropipette
- `temperature-bath.html` — Liquid Temperature Bath
- `hot-air-oven.html` — Hot Air Oven
- `autoclave.html` — Autoclave
- `freezer.html` — Laboratory Freezer
- `incubator.html` — Incubator
- `stability-chamber.html` — Stability Chamber

## Product pages (/products/)

- `k-type-thermocouple.html` — K Type Thermocouple
- `t-type-thermocouple.html` — T Type Thermocouple
- `data-logger.html` — Single Use Data Logger
- `thermo-hygrometer.html` — Thermo Hygrometer
- `particle-counter.html` — Particle Counter
- `aerosol-photometer.html` — Aerosol Photometer
- `lab-instruments.html` — Lab Master Instruments & Equipment
- `laboratory-glassware.html` — Laboratory Glassware
- `raw-materials-chemicals.html` — Raw Materials, Reagents & Chemicals
- `packaging-materials.html` — Packaging Materials

## Service pages (/services/)

- `instrument-calibration.html` — Analytical Instrument Calibration
- `balance-calibration.html` — Analytical Balance Calibration
- `pipette-calibration.html` — Micropipette Calibration
- `preventive-maintenance.html` — Preventive Maintenance
- `amc.html` — Annual Maintenance Contract (AMC)
- `thermography.html` — Thermography
- `equipment-validation.html` — Equipment Validation & Qualification
- `csv.html` — Computer System Validation (CSV)
- `data-integrity.html` — Data Integrity Assessment

## Assets

- `assets/css/style.css` — design tokens and components
- `assets/css/responsive.css` — breakpoints: 1600, 1280, 1180 (mobile nav), 1024, 920, 767, 400
- `assets/css/animations.css` — hero verification sweep, scroll reveal; honours prefers-reduced-motion
- `assets/js/main.js` — header, mega menus, mobile menu, tabs, dialogs, lightbox, reveal, back-to-top
- `assets/js/filters.js` — catalogue search & filters (supports ?q= and ?cat= deep links)
- `assets/js/forms.js` — validation and email hand-off / optional endpoint
- `assets/images/equipment/` — equipment photos (WebP) extracted from the supplied brochure
- `assets/logo/` — vector logo + brochure crop; `favicon/` — icons and web manifest

## Design tokens

| Token | Hex | Use |
|---|---|---|
| Navy | #0C2540 | Hero, dark sections, footer |
| Logo green | #0B6B36 | Primary actions, brand |
| Blue | #0078B8 | Calibration, links |
| Plum | #7E2E78 | Validation / CSV |
| Teal | #0E7C7E | Sales / products |
| Red | #9A1D14 | Thermography accent |

Typefaces: Archivo (headings), IBM Plex Sans (body).

## Content source rule

All company facts come from the supplied brochure and concept document. Where specifications were not supplied, pages show
"Specifications available on request". No statistics, clients, testimonials or certifications beyond ISO 9001:2015 were added.
