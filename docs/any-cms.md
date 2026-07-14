# Any other CMS (custom sites, Webflow, Squarespace, plain HTML)

Two extra steps compared to RentCafe sites: tag your floorplan elements, and
pick the button styling.

## 1. Tag each floorplan card

Add one attribute to the element that wraps each floorplan (the button is
appended inside it):

```html
<div class="floorplan-card" data-cona-floorplan="the-wagner">
  …your existing card markup…
</div>
```

The slug values come from Cona with your snippet. Optional per-card overrides:
`data-cona-property="other-property"`, `data-cona-furnished="0"` (open the
unfurnished variant).

## 2. Style the button to match your site

Preferred: reuse your own button classes —

```html
data-btn-class="btn btn-primary"
```

No suitable classes? Give exact CSS declarations instead (we're happy to
sample them from your existing buttons for you):

```html
data-btn-css="background:#1a7f78;color:#fff;border-radius:4px;padding:12px 24px;font-weight:600;text-transform:uppercase;letter-spacing:.05em"
```

Presets to start from: [button gallery](../examples/button-gallery.md).
Working example page: [examples/plain-html.html](../examples/plain-html.html).

## 3. The snippet

```html
<script async src="https://cona.design/pmc/embed.js"
        data-partner="your-company"
        data-property="your-property"
        data-btn-css="…"></script>
```
