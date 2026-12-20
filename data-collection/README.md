# Data Collection — Thimi Road Connect

## Project information
- **Project title:** Thimi Road Connect
- **SDG:** SDG 11 — Sustainable Cities and Communities
- **Topic:** Road Conditions and Damaged Roads
- **Study area:** Thimi Ward No. 3, Madhyapur Thimi Municipality, Bhaktapur, Bagmati Province, Nepal
- **Course:** BIT60124 Web Technology — Assignment 1
- **College:** Phoenix College of Management
- **Student:** Romansha Bhattarai

## Purpose
This folder organizes the road-condition information supplied for the Thimi Road Connect website. The supplied `data.json` contains 15 entries for locations around Thimi and nearby areas. The entries are transcribed into `field-log.csv` to make them easier to review.

## Folder contents
- `README.md` — project and data-collection notes.
- `field-log.csv` — the 15 road-condition entries supplied in the project's `data.json`.
- `filled-form-F01.md` — a record sheet populated from dataset entry 1 (Naya Basti).
- `questionnaire.md` — resident questionnaire prepared for the project, with project details filled in and response fields left blank.

## Important note about the supplied records
The 15 entries are taken from the user's supplied `data.json`; this folder does not independently establish how or when the observations were collected. Treat them as **provided project records pending field verification**, not as independently verified field findings. Confirm each location, damage description, severity, damaged length, maintenance status and date before presenting the entries as verified research.

The dataset includes locations such as Naya Basti, Madhyapur Hospital, Tarkari Bazar, Chakhu Phaat, Balkot, Chardobato and other named landmarks. Some entries may be outside the exact boundary of Thimi Ward No. 3. Confirm the ward boundary and retain only locations that fit the study area, or explain why an adjacent comparison location is included.

## Data fields
The existing website dataset uses:
- `id` — record number.
- `tole` — location / tole name as supplied.
- `damage` — reported road condition or damage description.
- `severity` — supplied severity label (Low, Medium or High).
- `damagedLength` — supplied damaged length in metres.
- `maintenance` — supplied maintenance status.
- `lastChecked` — date supplied with the record.

The CSV also includes a source/verification note. The uploaded JSON does not provide observer names, exact road coordinates, measurement methods, photographs, interview details or independent verification. Those details have therefore not been guessed.

## Recommended verification procedure
1. Visit each listed location safely and confirm that it is within the chosen study area.
2. Record the exact road section or nearby landmark.
3. Check the damage type and severity against what is visible.
4. Re-measure damaged length if possible and record the measurement method.
5. Confirm whether maintenance is required, pending, completed or unknown.
6. Record the actual inspection date and evidence reference.
7. If interviewing residents, use the questionnaire and record only voluntary, non-identifying responses.
8. Update `data.json` only after the relevant entry has been checked.

## Privacy and research ethics
Participation in resident interviews should be voluntary. Do not record names, phone numbers or other identifying details unless necessary and appropriately consented to. Avoid photographs that identify people, vehicle number plates or private property unnecessarily.

## Relationship to the website
The website loads road-condition records from the root-level `data.json`. The field log in this folder is a research record and does not automatically update the website. After verifying or correcting entries, update the root-level `data.json` so that the website displays the reviewed information.
