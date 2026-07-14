# Lead attribution — leases credited to Cona in your own reports

Every renter Cona returns to your online-leasing site arrives with standard
UTM campaign parameters:

| Parameter | Value | Meaning |
| --- | --- | --- |
| `utm_source` | `cona` | The lead came from Cona |
| `utm_medium` | `partner` | Partner-site integration |
| `utm_campaign` | `<property-slug>` | Which property |
| `utm_content` | `<floorplan-slug>` | Which floorplan they previewed |
| `utm_term` | `<session-id>` | Unique per renter session (join key) |

Because these are ordinary UTMs on your own leasing URLs, your existing
marketing-source reporting picks them up — no engineering needed.

## Yardi RentCafe / Voyager setup (one-time, ~15 minutes)

1. **Add the lead source.** In Voyager, add **"Cona"** as a marketing/lead
   source, the same way Apartments.com or Zillow are configured.
2. **Map the UTMs.** In RentCafe's **Lead Attribution** settings (Site Manager →
   Lead Attribution / DNI), add a rule mapping `utm_source=cona` to the Cona
   lead source. Guest cards created from tagged sessions are stamped with it
   automatically.
3. **Read your existing reports.** Lead-to-lease conversion by source now shows
   Cona's leads, tours, and signed leases alongside every other source you pay
   for — measured by your system of record, not ours.

## What Cona sees (and shares with you)

On our side we measure the top of the funnel per floorplan: previews opened,
engagement in the 3D editor, and apply-clicks back to your leasing page. We
share these in a periodic report so you can compare them against the
lease-level numbers in Voyager.

The `utm_term` session id makes renter-level joins possible if you ever want
to reconcile an individual lease against the exact 3D session that produced
it — useful for auditing per-lease pricing models.

Questions or a hand with the RentCafe configuration:
[nikita@cona.design](mailto:nikita@cona.design).
