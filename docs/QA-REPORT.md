# Verification & QA report

## 1. Design and implementation

- Dark navy system built from the original navy/ice palette; italic serif reserved for one accent phrase per section.
- Experience is a filterable ledger by type, with statuses and roles preserved.
- Skills show relative durations as bars, derived from the durations stated in the original portfolio.
- Featured tool includes a coordinate-to-chunk preview, clearly labelled as a preview.
- Fonts are self-hosted; icons are inline SVG; the page makes no third-party requests on load.
- Metadata includes canonical URL, Open Graph, Twitter card, JSON-LD Person data, an OG image, robots.txt and sitemap.xml.

## 2. Verification results

| Check | Result |
| --- | --- |
| TypeScript (`tsc --noEmit`) | Pass |
| Oxlint on `src/` | 0 warnings / 0 errors |
| Production build | Pass (approximately 493 kB single file, approximately 237 kB gzip, includes fonts) |
| Distribution verification | Pass: 11 projects, copy, metadata, no third-party stylesheets |
| axe-core (WCAG 2 A/AA, best-practice) | 0 violations at 1440 px and 390 px |
| Console errors on load / interaction | None |
| Horizontal overflow at 320/390/768/820/1024/1440/1920 px | None |
| Mobile menu open/close/Escape/anchor navigation | Pass |
| Experience filter | Pass: All 11 / Servers 6 / Networks 3 / Hosting 2 |
| Chunk preview | Correct results and error messages for valid, invalid and out-of-range inputs |
| Copy-email button and status message | Pass |
| Internal anchors / external link security | No broken anchors; `_blank` links use `noopener noreferrer` |
| Reduced-motion preference | Reveal elements and hero remain visible; animations are disabled |
| Hero grid cursor | Cell snaps to grid and reports offset |

Tested with headless Chromium using Playwright; desktop, tablet and mobile screenshots were reviewed.

## 3. Known limitations

- Not tested in Safari or Firefox, or on physical devices.
- External profile links were carried over from the previous site. Chunk Calculator, X and Discord returned HTTP 200 during automated checks.
- NameMC, BuiltByBit and SpigotMC returned HTTP 403 to automated requests due to bot protection and should be checked in a browser.
- `og.png` is a static render; update it if the headline changes.
- Approximately 150 kB of fonts are inlined to avoid third-party requests; this trades a larger single HTML file for no layout-blocking external font fetches.
