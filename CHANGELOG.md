# embed.js changelog

Canonical runtime: `https://cona.design/pmc/embed.js`. This repo mirrors it.

## 1.0.0 — 2026-07-14

Initial public release.

- Zero-markup mode for Yardi RentCafe SPACES sites (`data-plan-map`), grid +
  plan-detail views.
- Generic mode via `data-cona-floorplan` attributes.
- Styling: `data-btn-class` (borrow site classes) / `data-btn-css` (exact
  declarations) / neutral default.
- Optional launch attention cue (`data-hint`): button pulse + one-time callout.
- Preview mode (`data-preview`) used by the try-it bookmarklet.
- No cookies, no storage, no network requests, no dependencies.
