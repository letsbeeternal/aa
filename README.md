# Be Eternal — Production-ready package

What's included
- `index.html` — homepage (links to `css/styles.css` and `js/app.js`)
- `css/styles.css` — prebuilt CSS (works out of the box)
- `src/input.css` — Tailwind input file (use with Tailwind CLI to build production CSS)
- `js/app.js` — interactions + GSAP initialization
- `assets/BE-LOGO.png` — logo (placeholder if your original isn't present)
- `package.json`, `tailwind.config.js`, `postcss.config.js` — optional build setup for Tailwind
- `vercel.json` — static route config

Quick deploy (immediate)
- You can deploy this folder as-is to Vercel (it will work). We include the Tailwind CDN for quick deploy convenience — but **this is not recommended for production**.

Recommended production build (small CSS)
1. Install dev tools: `npm install`
2. Build CSS: `npm run build:css`
3. Commit & deploy. This produces a minified `css/styles.css` generated from Tailwind utilities used in `src/input.css`.

Fixes applied in this package
- Fixed script path (`js/app.js`) so the "Unexpected token '<'" error is resolved.
- Included prebuilt `css/styles.css` so the site renders even without compiling Tailwind.
- Provided Tailwind/PostCSS config so you can generate a production CSS file and remove the CDN script tag.

Notes
- If you want me to run the Tailwind build and return a smaller compiled `css/styles.css`, upload access to run `npm install` isn't available here — but the instructions above are ready to run locally or in CI.
