# E-commerce Frontend (Demo)

This folder contains a minimal static frontend for a demo e-commerce store: a home page with a navbar and a login page with simple client‑side authentication simulation.

## Files
- `index.html` – Home page with hero section and sample product grid.
- `login.html` – Login form (username/password). On success, stores the user in `localStorage` and redirects to home.
- `styles.css` – Shared styling, responsive navbar, layout and form styles.
- `script.js` – Handles mobile nav toggle, simulated login/logout, cart additions (localStorage only).

## Features
- Responsive navbar (collapses into toggle under 760px).
- Simple product cards with Add to Cart animation (localStorage only).
- Simulated login (no backend; credentials are not validated server-side).
- Logout link replaces Login when a user is stored.

## Usage
Just open `index.html` (double-click or serve locally). For login, navigate to `login.html`.

To run a lightweight local server (optional), from the repo root you can use:
```powershell
python -m http.server 8000
```
Then browse to: `http://localhost:8000/ecommerce-frontend/index.html`

## Notes
This is purely frontend static content. Replace the simulated auth with real API calls when you add a backend.
