# FrosteddXD Portfolio

A custom-coded, responsive portfolio redesign inspired by the anti-slop design principles in [Hallmark](https://github.com/nutlope/hallmark).

## Files
- `index.html` — semantic page content and metadata
- `styles.css` — visual system, responsive layout, and motion/accessibility rules
- `script.js` — accessible mobile navigation and current copyright year

## Preview locally
Open `index.html` in a browser. For a local server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy
This is a static site. It can be deployed to GitHub Pages, Cloudflare Pages, Netlify, or any static hosting provider. Upload the three site files (or the contents of this folder) to the host's publish directory.

## Important content notes
The content was transcribed from the currently accessible Carrd portfolio. Some older and newer social/contact destinations differed on that page; this build uses the dedicated contact destinations listed in the portfolio footer. The legacy top-of-page X/email links should be verified before launch.

Project roles and statuses are preserved from the source page, with the Pinoy Nodes status phrased neutrally as "Former role". The website owner should verify project statuses, role descriptions, and experience durations before publishing.

## Hallmark quality notes
- Centralized CSS tokens for all colors and fonts.
- No `transition: all`.
- No layout-property animation.
- No invented statistics, testimonials, client logos, or achievements.
- Visible keyboard focus.
- Reduced-motion fallback.
- Mobile navigation has keyboard support and Escape-to-close.
- `html` and `body` use `overflow-x: clip`.
- No stock photography or mood-only imagery.
- Hero headline, summary, and actions fit within a desktop first screen at 1280 × 800 under normal font loading.

## Next steps
1. Verify the project list, role titles, statuses, and durations.
2. Confirm the preferred email and X profile.
3. Add a custom domain or deploy to static hosting.
4. Run Hallmark's `sloplint.mjs` against the final source if the Hallmark skill is installed.


## Icon library

The interface and social-profile icons use Font Awesome Free 6.7.2 via cdnjs. An internet connection is required for the icon font stylesheet to load. The icons are decorative where adjacent text already names the destination, and are hidden from assistive technology.
