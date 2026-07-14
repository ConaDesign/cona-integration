# Security overview (for IT review)

`https://cona.design/pmc/embed.js` is a small (~8 KB), dependency-free,
un-minified script. The readable source your site would execute is mirrored at
[`embed/embed.js`](../embed/embed.js) in this repo, with a version header and
[changelog](../CHANGELOG.md).

## What it does

- Finds your floorplan cards (via your Yardi `data-spaces-plan` attributes, or
  `data-cona-floorplan` attributes you add yourself).
- Inserts one `<a>` element per card — a normal link to
  `https://cona.design/p/<partner>/<property>/<floorplan>`, opened in a new tab.
- Optionally applies your site's existing button CSS classes
  (`data-btn-class`) or inline styles you specify (`data-btn-css`).
- Watches the DOM with a `MutationObserver` so cards rendered after page load
  (tabs, filters) also get buttons.

## What it does NOT do

- **No data collection on your site.** The script sets no cookies, uses no
  storage, sends no analytics, and makes **zero network requests** from your
  page (the only fetch is the browser loading the script file itself).
- **No reading of user input.** It never touches forms, keystrokes, or any
  personal data of your visitors.
- **No third-party dependencies.** Plain ES5, no frameworks, nothing else
  loaded.
- **No layout takeover.** It only appends anchor elements inside your
  floorplan cards; removing the script tag removes the integration completely.

Analytics (how many prospects opened a floorplan, clicked apply) are collected
**on cona.design**, after the renter has navigated to our site — governed by
our privacy policy, not embedded in yours.

## Content-Security-Policy

If your site enforces a CSP, allow the script origin:

```
script-src https://cona.design;
```

No other directives are needed (the script makes no XHR/fetch/WebSocket
connections and loads no other resources).

## Integrity and change control

- The canonical script is served only from `https://cona.design/pmc/embed.js`.
- Every behavioral change is versioned in this repo's mirror + changelog, so
  you can diff exactly what changed and when.
- Prefer pinned releases? Ask us about serving a versioned URL for your
  account.

Questions: [nikita@cona.design](mailto:nikita@cona.design).
