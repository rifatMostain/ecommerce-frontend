# MyStore Static Demo Frontend

Modern, fully static e‑commerce demo: dynamic product rendering, local cart, theme toggle, and simulated auth – all without a backend.

## Overview
The project showcases a clean architecture for a static storefront using only vanilla HTML/CSS/JS. Products are defined in a JavaScript array and rendered at runtime. State (cart + user + theme) persists in `localStorage`.

## Key Features
- Dynamic product grid (rendered from an in‑memory array)
- Search filtering (client-side, instant updates)
- Local cart with add/remove/clear and running total
- Theme toggle (light/dark) persisted across sessions
- Simulated login & logout (no password validation, demonstration only)
- Accessible markup (ARIA live regions, descriptive labels, buttons vs links)
- Responsive layout (mobile nav drawer at < 800px)

## File Structure
- `index.html` – Main storefront, search bar, products & cart sections.
- `login.html` – Login form with show/hide password & demo register link.
- `styles.css` – Theming variables, components, responsive utilities.
- `script.js` – Rendering, search, cart logic, theme & auth state.
- `.gitignore` – Common frontend + OS + tooling ignores.

## Quick Start
Open `index.html` directly OR run a lightweight server:

```powershell
python -m http.server 5500
```

Then visit: `http://localhost:5500/index.html`

Or with Node (optional):
```powershell
npx serve .
```

## Customization
Edit the `products` array in `script.js` to change products. Replace placeholder image URLs with your assets or a CDN. Integrate a real backend by replacing the auth/cart logic with API calls.

## Extending
1. Replace localStorage cart with synced server cart.
2. Add pagination and categories.
3. Introduce product detail modal or page.
4. Swap alert() preview with a custom dialog component.
5. Add Service Worker for offline caching.

## Disclaimer
All interactions are client-side only; do not use the simulated authentication in production. Prices and items are mock data.

## License
Add a license of your choice (MIT, Apache-2.0, etc.) if you publish publicly.

---
Happy hacking!
