# NobleBTC — Forex Website (Static)
A clean, responsive one-page site for **account management** and **copy signals**.

## Quick Start
1. Download and unzip the project.
2. Replace `assets/logo.png` with your real logo (same filename).
3. Open `index.html` in a browser to preview.
4. Update:
   - Signal link: search `your-signal-link` in `index.html`.
   - Contact form: replace Formspree action URL in the `<form>` tag.
   - Phone/Email/WhatsApp: update in the Contact section.
   - Performance data: edit `js/performance.json`.
   - Gallery images: drop JPG/PNG files into `/assets` and update the `<img>` src paths.
5. Deploy to Netlify, Vercel, or GitHub Pages by dragging the folder or pushing to a repo.

## Files
- `index.html` — Main page with sections: Hero, About, Performance, Copy Signals, Risk, Contact.
- `css/styles.css` — Tailwind utility composition and custom classes.
- `js/app.js` — Interactions, mobile menu, sample equity chart.
- `js/performance.json` — Monthly stats (replace with real data).
- `js/performance.js` — Renders table from JSON.
- `assets/` — Place your logo & snapshots here.

## Notes
- Tailwind and Chart.js are loaded via CDN for simplicity.
- For a custom domain, connect your hosting provider (e.g., Netlify) and map DNS.
- If you later want a React/Next.js or backend (email, authentication, payment), you can migrate this layout into a framework.
