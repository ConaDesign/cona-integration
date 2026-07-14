# Quickstart

## 1. Get your configuration from Cona

Email [nikita@cona.design](mailto:nikita@cona.design) your property's
floorplans-page URL (or [open an onboarding request](../../../issues/new?template=onboarding-request.yml)).
We build your 3D floorplans and send back a snippet with your
`data-partner`, `data-property`, and `data-plan-map` values filled in.

## 2. Paste the snippet

Add it anywhere on the pages that show your floorplans (site-wide footer is fine):

```html
<script async src="https://cona.design/pmc/embed.js"
        data-partner="your-company"
        data-property="your-property"
        data-plan-map="…provided by Cona…"
        data-btn-class="spaces-button spaces-button-fill-brand"></script>
```

On Yardi RentCafe (SPACES) sites that's the whole install — buttons appear on
every floorplan card and on plan-detail views, styled with your site's own
button classes. Other platforms: see [any-cms.md](any-cms.md).

## 3. Configure lead attribution (marketing ops)

15 minutes in RentCafe/Voyager so leases show up credited to Cona in your own
reports: [lead-attribution.md](lead-attribution.md).

## Options reference

| Attribute | Purpose |
| --- | --- |
| `data-partner` / `data-property` | Your Cona identifiers (provided) |
| `data-plan-map` | Maps your floorplan IDs to Cona floorplans (provided) |
| `data-btn-class` | Style the button with your site's own CSS classes |
| `data-btn-css` | Or exact CSS declarations (see [button gallery](../examples/button-gallery.md)) |
| `data-label` | Button text (default: "Preview in 3D") |
| `data-hint` | Optional attention cue: soft pulse + one-time callout bubble |
| `data-cona-floorplan="<slug>"` | Manual per-card tagging on non-RentCafe sites |
