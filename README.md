# Cona integration kit

Add an interactive **3D preview** to every floorplan on your property website —
with one script tag.

[Cona](https://cona.design) turns your floorplans into accurate, furnishable 3D
homes. Prospects open the exact unit from your floorplan cards, walk through it,
furnish it with real products — and come back to **your** online-leasing page to
apply, with campaign tags your lead-attribution reports already understand.

**[See a live property demo →](https://cona.design/demo/redpeak/7s-denver-haus/)**

## Install (2 lines, no markup changes on RentCafe sites)

```html
<script async src="https://cona.design/pmc/embed.js"
        data-partner="your-company"
        data-property="your-property"
        data-plan-map="…provided by Cona…"
        data-btn-class="spaces-button spaces-button-fill-brand"></script>
```

Your `data-partner`, `data-property`, and `data-plan-map` values are generated
by Cona when your floorplans are onboarded —
[request onboarding](../../issues/new?template=onboarding-request.yml) or email
[nikita@cona.design](mailto:nikita@cona.design) with your floorplans page URL.
That URL is the entire submission.

## Docs

| Guide | For |
| --- | --- |
| [Quickstart](docs/quickstart.md) | Anyone — the 5-minute version |
| [RentCafe / SPACES sites](docs/rentcafe-spaces.md) | Yardi RentCafe WordPress sites (zero markup changes) |
| [Any other CMS](docs/any-cms.md) | Custom sites, Webflow, Squarespace, plain HTML |
| [Plain links (no JavaScript)](docs/plain-links.md) | Sites that can't add third-party scripts |
| [Lead attribution](docs/lead-attribution.md) | Marketing ops — leases attributed to Cona in Yardi |
| [Security overview](docs/security.md) | IT review — what the script does and doesn't do |
| [Button gallery](examples/button-gallery.md) | Styling the button to match your site |

## Try it on your site right now

Drag the **[Preview Cona on my site](https://cona.design/partners)** bookmarklet
(on our partners page) to your bookmarks bar, open your floorplans page, click
it — the buttons appear on your live site, styled like your own.

## How the renter flow works

1. A prospect clicks **Preview in 3D** on one of your floorplan cards.
2. The exact unit opens in Cona's editor — furnished, walkable, no login.
3. A persistent **Check availability & apply** button returns them to your
   online-leasing page, tagged `utm_source=cona` for attribution.

## Support

- Onboarding / new properties: [open an issue](../../issues/new?template=onboarding-request.yml) or [nikita@cona.design](mailto:nikita@cona.design)
- The canonical script is always served from `https://cona.design/pmc/embed.js`
  (never hotlink this repo); [`embed/embed.js`](embed/embed.js) is a readable,
  versioned mirror for review. See [CHANGELOG.md](CHANGELOG.md).

MIT licensed.
