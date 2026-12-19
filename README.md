# Thimi Road Connect

**SDG 11 — Sustainable Cities and Communities**

A one-page road-condition information website developed using HTML5, CSS3 and Vanilla JavaScript for BIT60124 Web Technology Assignment 1 at Phoenix College of Management.

## Project information

- **Project:** Thimi Road Connect
- **SDG:** Goal 11 — Sustainable Cities and Communities
- **Topic:** Road Conditions and Damaged Roads
- **Area:** Thimi Ward No. 3, Madhyapur Thimi Municipality, Bhaktapur, Bagmati Province, Nepal
- **Technologies:** HTML5, CSS3, JavaScript ES6+ and JSON
- **Faculty:** Er. Newton Shahi Thakuri
- **Session:** November 2026 – April 2027
- **Student:** [Romansha Bhattarai]

## Overview

Thimi Road Connect organizes locally observed information about road conditions in Thimi Ward 3. It is intended to help residents understand reported road damage, such as potholes, cracks and uneven surfaces, and identify locations that may need inspection or maintenance.

## Features

- Loads road records from `data.json` using `fetch()`.
- Renders cards dynamically using template literals and DOM methods.
- Live case-insensitive search.
- Road-condition filtering.
- Sorting by damaged length.
- Summary calculations using `reduce()`.
- Favourites saved in `localStorage`.
- Validated road-problem suggestion form.
- Event delegation for favourite actions.
- Responsive layout using Flexbox and CSS Grid.

## Data collection

The assignment requires at least 15 genuine records collected through field visits, observations, measurements or reliable enquiries. `data.json` is intentionally an empty array in this starter project. Replace it with verified field data and document each record in `sources.md`. Do not submit invented or assumed observations.

## Run locally

1. Open this folder in VS Code.
2. Use the Live Server extension.
3. Open `index.html` with Live Server.
4. Do not open the file directly with a `file://` URL because `fetch()` generally cannot load the JSON file that way.

## Files

- `index.html` — semantic page structure
- `style.css` — responsive styling
- `script.js` — data loading and interactions
- `data.json` — locally collected road records
- `sources.md` — field research log
- `NETWORK.md` — actual live-site network testing
- `AI_LOG.md` — AI assistance record
- `screenshots/` — assignment evidence

## GitHub Pages

Publish from the `main` branch and `/ (root)` in repository Settings → Pages. Add your actual repository and live website links after publishing.

- **Repository:** [https://github.com/romanshadevi433-ux/SDG-11-Connect-Road]
- **Live website:** [https://romanshadevi433-ux.github.io/SDG-11-Connect-Road/]


## Google Lighthouse Report

The following screenshot shows the Lighthouse performance and quality audit of the Thimi Road Connect website.

![Google Lighthouse Report](screenshots/lighthouse.png)


## Testing and submission checklist

- [ ] Add at least 15 genuine road-condition records.
- [ ] Document each record in `sources.md`.
- [ ] Add a real local statistic and cite its source in the About section.
- [ ] Test at 360px and 1280px.
- [ ] Check keyboard accessibility and Lighthouse Accessibility score (target 90+).
- [ ] Test search, filter, sort, summary, favourites and form validation.
- [ ] Publish to GitHub Pages over HTTPS.
- [ ] Complete `NETWORK.md` with actual DevTools and `nslookup` evidence.
- [ ] Keep at least 12 meaningful commits across at least five different days, as suggested by the assignment.
- [ ] Complete `AI_LOG.md` and practise explaining the code for the viva.



## Conclusion

Thimi Road Connect applies web technologies to a local infrastructure issue and supports SDG 11 by making verified road-condition information easier to find.
