# FrosteddXD — Portfolio

Personal portfolio of **FrosteddXD**, an independent Minecraft server developer in Manila, Philippines.
Live site: <https://frosttedd.github.io/frosteddxd-portfolio/>

Built with React 19, Vite 7, TypeScript and Tailwind CSS 4. The production build is a single
self-contained `dist/index.html` (JS, CSS and fonts inlined), so it works on GitHub Pages under any
base path without extra configuration.

## Design

- **Direction:** editorial, technical, quiet. Deep navy ground, the original `#172f4a` brand navy as
  the raised surface, and the original ice-blue `#a9d5ff` as the single accent.
- **Type:** Schibsted Grotesk (UI and headlines), Newsreader italic (accent words only), Spline Sans
  Mono (labels and data). All self-hosted, latin subset, no third-party font requests.
- **Motif:** a 16×16-style chunk grid. In the hero, the cell under a mouse cursor lights up and
  reports its offset; the featured-tool section has a small working coordinate-to-chunk preview.
- **Motion:** short ease-out entrances (transform and opacity only), scroll-triggered reveals, hover and
  press feedback. Everything is disabled under `prefers-reduced-motion`.

## Project structure

```
src/
  components/   One file per section (Hero, Experience, Practice, …) plus small primitives
  data/         All content: site links, the 11 projects, skills. Edit copy here.
  hooks/        useInView, useActiveSection, useLocalTime
  lib/chunk.ts  Pure chunk maths + input parsing used by the preview widget
  assets/fonts/ Self-hosted woff2 subsets
public/         og.png, robots.txt, sitemap.xml, .nojekyll
scripts/        verify-dist.mjs — post-build content/metadata assertions
```

To update a project, role or status, edit `src/data/projects.ts`. Skills live in `src/data/skills.ts`.

## Getting started

Requires Node.js 20+ (22 recommended, matching CI).

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script              | What it does                                                          |
| ------------------- | --------------------------------------------------------------------- |
| `npm run dev`       | Vite dev server                                                       |
| `npm run build`     | Production build to `dist/`                                           |
| `npm run preview`   | Serve the production build locally                                    |
| `npm run typecheck` | `tsc --noEmit`                                                        |
| `npm run lint`      | Oxlint using the `@cloudflare/oxlint-config` preset                   |
| `npm run verify`    | Asserts `dist/` still contains all 11 projects, key copy and metadata |
| `npm run check`     | typecheck → lint → build → verify (what CI runs)                      |

## Deploying to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main`.

1. Push this repository to GitHub as `frosttedd/frosteddxd-portfolio` (or your own name).
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Push to `main`. The site appears at `https://<user>.github.io/<repo>/`.

Manual alternative: run `npm run build` and publish the contents of `dist/` to any static host.

If you rename the repository or use a custom domain, update the absolute URLs in `index.html`
(`canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD) and in `public/robots.txt` and
`public/sitemap.xml`. Social platforms require absolute URLs for previews.

## Accessibility and performance notes

- Semantic landmarks, one `h1`, skip link, visible focus states, labelled form fields with inline errors.
- Keyboard-operable mobile menu (Escape closes), `aria-pressed` filters, live regions for copy/filter feedback.
- External links use `rel="noopener noreferrer"` and announce "opens in a new tab".
- No runtime dependencies beyond React; no analytics; no third-party requests on load.

## Content notes

Project roles and statuses are carried over verbatim from the previous portfolio. The skill bars are
drawn from the durations stated there (approximate months, shared scale) and add no new claims.
The "chunk preview" uses standard Minecraft chunk maths (16 × 16 blocks) and is separate from the
full Chunk Calculator, which remains at its own URL.

See [`docs/QA-REPORT.md`](docs/QA-REPORT.md) for the verification record.
