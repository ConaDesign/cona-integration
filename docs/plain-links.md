# Plain links (no JavaScript at all)

If your site can't include third-party scripts, the integration degrades to
ordinary anchor tags — every Cona floorplan has a stable deep link:

```
https://cona.design/p/<partner>/<property>/<floorplan>
```

Example:

```html
<a href="https://cona.design/p/redpeak/7s-denver-haus/the-wagner"
   target="_blank" rel="noopener" class="btn btn-primary">
  Preview in 3D
</a>
```

Options: append `?furnished=0` to open the floorplan unfurnished.

Everything else works identically — the renter lands in the 3D editor with no
login, and the in-editor apply button returns them to your leasing page with
full lead attribution (see [lead-attribution.md](lead-attribution.md)).

Your per-floorplan URLs are listed in the onboarding summary Cona sends you.
