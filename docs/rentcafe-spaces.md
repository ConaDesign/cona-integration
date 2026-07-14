# Yardi RentCafe (SPACES WordPress) sites

Most PMC websites use the RentCafe "SPACES" WordPress plugin. Its floorplan
cards already carry Yardi plan IDs (`data-spaces-plan="8459"`), so the
integration needs **zero markup changes** — the snippet's `data-plan-map`
translates your Yardi plan IDs to Cona floorplans:

```html
<script async src="https://cona.design/pmc/embed.js"
        data-partner="redpeak"
        data-property="7s-denver-haus"
        data-plan-map="8459:the-wagner,8462:the-aviv,8463:the-wright"
        data-btn-class="spaces-button spaces-button-fill-brand"></script>
```

What you get:

- A **Preview in 3D** button beside "View Details" on every mapped floorplan
  card in the grid.
- The same button beside "View on Map" on plan-detail views
  (`?spaces_tab=plan-detail`).
- Buttons styled by your own `spaces-button` theme classes — they inherit your
  brand color automatically.
- Cards rendered later (filters, tabs) are decorated as they appear.

Floorplans not in the plan-map (e.g. unavailable units) simply get no button.

Install location: your theme's footer template, or any header/footer-injection
plugin. Adding a new floorplan later = we send you one updated `data-plan-map`
value.
