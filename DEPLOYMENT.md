# Deployment Guide — Rent Calculator & Receipt Generator

This repository is a zero-build static web app requiring no server-side runtime.

## Hosting Setup

Deploy the repository root directly to GitHub Pages, Netlify, Cloudflare Pages, or Vercel (no build command or output directory override).

## Runtime Notes

- **PNG Export Dependency:** `index.html` loads `html2canvas` (`1.4.1`) from `cdnjs.cloudflare.com`. An internet connection is required on first load for **Download Receipt** PNG exports.
- **Print / PDF Support:** `css/styles.css` includes `@media print` rules that hide the input form and preview controls so `Ctrl+P` / `Cmd+P` prints or saves `#receipt` cleanly.
- **Client-Side Persistence:** Custom charge names are stored locally in the browser under `localStorage` key `rent_calc_custom_charge_names_v1`; no data is sent to any backend server.

## Post-Deploy Checklist

- [ ] Confirm `index.html`, `css/styles.css`, and `js/main.js` load over HTTPS with zero console errors.
- [ ] Test adding/removing extra charges, negative deductions, water meter calculation, and toggling Motor/Maintenance.
- [ ] Verify both **Download Receipt** (PNG) and browser print preview (`Ctrl+P` / `Cmd+P`).
