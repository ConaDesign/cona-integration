# Button gallery

The injected button is a plain `<a>` — style it three ways, in order of preference:

## 1. Your own classes (`data-btn-class`)

| Platform | Value |
| --- | --- |
| Yardi RentCafe (SPACES) | `spaces-button spaces-button-fill-brand` |
| RentCafe, outline look | `spaces-button spaces-button-outline-brand` |
| Bootstrap themes | `btn btn-primary` |
| Tailwind sites | your composed button classes |

## 2. Exact CSS (`data-btn-css`)

Base declarations `display:inline-block;text-align:center;text-decoration:none;cursor:pointer`
are always applied; add your look on top:

```text
Solid teal      background:#1a7f78;color:#fff;border-radius:4px;padding:12px 24px;font-weight:600
Solid navy      background:#1f2a44;color:#fff;border-radius:6px;padding:11px 22px;font-weight:700
Warm terracotta background:#b4541f;color:#fff;border-radius:999px;padding:10px 20px;font-weight:700
Outline dark    background:transparent;color:#1f2a44;border:2px solid #1f2a44;border-radius:6px;padding:10px 22px;font-weight:700
Uppercase boxy  background:#2c7873;color:#fff;border-radius:0;padding:14px 28px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;font-size:12px
```

We'll happily sample your existing button's computed styles and send you the
exact string — that's part of onboarding.

## 3. Nothing (default)

With neither attribute set you get a neutral dark button
(`#2A2422`, 6px radius) that sits reasonably on most light sites.

## Extras

- `data-label="View in 3D"` — change the text.
- `data-hint=""` — launch-week attention cue: a soft pulse on the buttons and
  a one-time "✨ New" callout, both gone at first click. Custom text:
  `data-hint="Try our new 3D preview"`.
