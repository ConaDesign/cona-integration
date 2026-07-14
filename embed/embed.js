/**
 * Cona PMC embed — v1.0.0
 * One script tag on a property-management website adds "Preview in 3D"
 * buttons that open each floorplan in the Cona editor.
 *
 * Canonical URL: https://cona.design/pmc/embed.js
 * Public mirror + changelog: https://github.com/ConaDesign/cona-integration
 * (keep the mirror in sync on every change — bump the version here and there).
 *
 * Zero-markup mode (Yardi RentCafe "SPACES" WordPress plugin — floorplan
 * cards carry data-spaces-plan ids):
 *
 *   <script async src="https://cona.design/pmc/embed.js"
 *           data-partner="redpeak"
 *           data-property="7s-denver-haus"
 *           data-plan-map="8459:the-wagner,8462:the-aviv,8463:the-wright"
 *           data-btn-class="spaces-button spaces-button-fill-brand"></script>
 *
 * Buttons are injected next to each card's "View Details" and, on the
 * plan-detail view (?spaces_tab=plan-detail&detail=<id>), next to
 * "View on Map". With data-btn-class set, the button reuses the host
 * site's own button styling, so it matches their design system exactly.
 *
 * Generic mode (any CMS): tag elements yourself —
 *
 *   <div data-cona-floorplan="the-wagner" data-cona-property="...">…</div>
 *
 * Optional attributes: data-base (Cona origin), data-label (button text),
 * data-cona-furnished="0" per element for the unfurnished variant.
 */
(function () {
  var script =
    document.currentScript ||
    (function () {
      var s = document.getElementsByTagName("script");
      return s[s.length - 1];
    })();
  if (!script) return;

  var BASE = script.getAttribute("data-base") || "https://cona.design";
  var PARTNER = script.getAttribute("data-partner") || "";
  var PROPERTY = script.getAttribute("data-property") || "";
  var LABEL = script.getAttribute("data-label") || "Preview in 3D";
  var BTN_CLASS = script.getAttribute("data-btn-class") || "";
  // Full styling control for sites without borrowable button classes: a CSS
  // declaration string sampled from the host's own primary button (see the
  // pmc-onboard skill), e.g. "background:#1a7f78;color:#fff;border-radius:4px;…".
  var BTN_CSS = script.getAttribute("data-btn-css") || "";
  // Preview mode (the "try it on your site" bookmarklet): decorate every
  // floorplan card without needing a plan-map; buttons lead to the Cona
  // partners page instead of per-floorplan deep links.
  var PREVIEW = script.getAttribute("data-preview") === "1";
  // Opt-in attention cue (demo replicas set this; real sites stay clean unless
  // the PMC wants it): soft pulse on every button + a callout bubble on the
  // first one, both gone on first click.
  var HINT = script.getAttribute("data-hint"); // null = off; ""/text = on
  var hintAttached = false;
  var hintDismissed = false;
  if (!PARTNER && !PREVIEW) return;

  // "8459:the-wagner,8462:the-aviv" -> { "8459": "the-wagner", ... }
  var PLAN_MAP = {};
  (script.getAttribute("data-plan-map") || "").split(",").forEach(function (pair) {
    var kv = pair.split(":");
    if (kv.length === 2 && kv[0].trim() && kv[1].trim()) PLAN_MAP[kv[0].trim()] = kv[1].trim();
  });

  function buildUrl(property, floorplan, furnished) {
    return (
      BASE +
      "/p/" +
      encodeURIComponent(PARTNER) +
      "/" +
      encodeURIComponent(property) +
      "/" +
      encodeURIComponent(floorplan) +
      "?furnished=" +
      (furnished === "0" ? "0" : "1")
    );
  }

  function makeButton(url) {
    var a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("data-cona-button", "1");
    a.textContent = LABEL;
    if (!BTN_CLASS && PREVIEW && document.querySelector(".spaces-button")) {
      // Preview on a RentCafe SPACES site: borrow their classes automatically
      // so the bookmarklet demo looks native with zero configuration.
      BTN_CLASS = "spaces-button spaces-button-fill-brand";
    }
    if (BTN_CLASS) {
      // Borrow the host site's button classes so we match its design system.
      a.className = BTN_CLASS;
    }
    if (BTN_CSS) {
      // Sampled-style mode: exact declarations from the host's own primary
      // button. Sensible layout defaults first so the sample can stay minimal.
      a.style.cssText =
        "display:inline-block;text-align:center;text-decoration:none;cursor:pointer;" + BTN_CSS;
    } else if (!BTN_CLASS) {
      a.style.cssText = [
        "display:inline-block",
        "margin-top:8px",
        "padding:10px 18px",
        "border-radius:6px",
        "background:#2A2422",
        "color:#fff",
        "font-family:inherit",
        "font-size:14px",
        "font-weight:600",
        "line-height:1.2",
        "text-align:center",
        "text-decoration:none",
        "cursor:pointer",
      ].join(";");
    }
    return a;
  }

  // ---- Attention hint (data-hint) -----------------------------------------
  function ensureHintStyles(pulseColor) {
    if (document.getElementById("cona-hint-css")) return;
    var st = document.createElement("style");
    st.id = "cona-hint-css";
    st.textContent =
      "@keyframes cona-pulse{0%{box-shadow:0 0 0 0 " + pulseColor + "}" +
      "70%{box-shadow:0 0 0 12px rgba(0,0,0,0)}100%{box-shadow:0 0 0 0 rgba(0,0,0,0)}}" +
      ".cona-pulse{animation:cona-pulse 2.2s ease-out infinite}" +
      "#cona-hint-bubble{position:fixed;z-index:2147483000;background:#2A2422;color:#fff;" +
      "font-family:inherit;font-size:13px;font-weight:600;line-height:1.3;" +
      "padding:9px 14px;border-radius:10px;box-shadow:0 10px 30px -8px rgba(0,0,0,.45);" +
      "pointer-events:none;white-space:nowrap;opacity:0;transition:opacity .3s ease}" +
      "#cona-hint-bubble:after{content:'';position:absolute;top:100%;left:50%;" +
      "margin-left:-6px;border:6px solid transparent;border-top-color:#2A2422}";
    document.head.appendChild(st);
  }

  function toPulseColor(bg) {
    // "rgb(r, g, b)" -> "rgba(r, g, b, .55)"; anything else gets a neutral ring.
    var m = /^rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(bg || "");
    return m ? "rgba(" + m[1] + "," + m[2] + "," + m[3] + ",0.55)" : "rgba(42,36,34,0.45)";
  }

  function attachHint(firstBtn) {
    if (hintAttached) return;
    hintAttached = true;
    ensureHintStyles(toPulseColor(window.getComputedStyle(firstBtn).backgroundColor));

    var all = document.querySelectorAll("[data-cona-button]");
    for (var i = 0; i < all.length; i++) all[i].classList.add("cona-pulse");

    var bubble = document.createElement("div");
    bubble.id = "cona-hint-bubble";
    bubble.textContent = HINT || "✨ New — preview this floorplan in 3D";
    document.body.appendChild(bubble);

    function place() {
      var r = firstBtn.getBoundingClientRect();
      var visible = r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
      bubble.style.opacity = visible ? "1" : "0";
      if (!visible) return;
      bubble.style.left = Math.round(r.left + r.width / 2 - bubble.offsetWidth / 2) + "px";
      bubble.style.top = Math.round(r.top - bubble.offsetHeight - 10) + "px";
    }
    function dismiss() {
      hintDismissed = true;
      bubble.remove();
      var btns = document.querySelectorAll(".cona-pulse");
      for (var i = 0; i < btns.length; i++) btns[i].classList.remove("cona-pulse");
      window.removeEventListener("scroll", place, true);
      window.removeEventListener("resize", place);
      document.removeEventListener("click", onClick, true);
    }
    function onClick(e) {
      if (e.target && e.target.closest && e.target.closest("[data-cona-button]")) dismiss();
    }
    window.addEventListener("scroll", place, true);
    window.addEventListener("resize", place);
    document.addEventListener("click", onClick, true);
    setTimeout(place, 400); // let fonts/layout settle before first placement
  }
  // --------------------------------------------------------------------------

  /** Insert into `container` unless it already holds one of our buttons. */
  function inject(container, url) {
    if (!container || container.querySelector("[data-cona-button]")) return;
    var viewDetails = container.querySelector('[data-spaces-control="plan-detail-cta"]');
    var btn = makeButton(url);
    if (viewDetails) viewDetails.insertAdjacentElement("afterend", btn);
    else container.appendChild(btn);
    if (HINT !== null && !hintDismissed) {
      attachHint(btn); // first button gets the bubble…
      btn.classList.add("cona-pulse"); // …every button pulses until first click
    }
  }

  function scan() {
    if (PREVIEW) {
      // Preview: every SPACES card gets a button, destination = partners page
      // (the property isn't on Cona yet — the point is seeing the button live).
      var previewUrl =
        BASE +
        "/partners?utm_source=preview&utm_medium=bookmarklet&utm_content=" +
        encodeURIComponent(window.location.hostname);
      var previewCards = document.querySelectorAll("[data-spaces-plan]");
      for (var p = 0; p < previewCards.length; p++) {
        var pSlot = previewCards[p].querySelector(".spaces__plan__detail");
        if (pSlot) inject(pSlot, previewUrl);
      }
      var detailSlot = document.querySelector(".spaces__detail-controls__view");
      if (detailSlot) inject(detailSlot, previewUrl);
      return;
    }

    // Generic mode: explicitly tagged elements.
    var tagged = document.querySelectorAll("[data-cona-floorplan]");
    for (var i = 0; i < tagged.length; i++) {
      var el = tagged[i];
      var property = el.getAttribute("data-cona-property") || PROPERTY;
      var slug = el.getAttribute("data-cona-floorplan");
      if (!property || !slug) continue;
      var slot = el.querySelector(".spaces__plan__detail") || el;
      inject(slot, buildUrl(property, slug, el.getAttribute("data-cona-furnished")));
    }

    if (!PROPERTY) return;

    // SPACES plugin, grid cards: keyed by data-spaces-plan id.
    Object.keys(PLAN_MAP).forEach(function (planId) {
      var cards = document.querySelectorAll('[data-spaces-plan="' + planId + '"]');
      for (var j = 0; j < cards.length; j++) {
        var slot = cards[j].querySelector(".spaces__plan__detail");
        if (slot) inject(slot, buildUrl(PROPERTY, PLAN_MAP[planId]));
      }
    });

    // SPACES plugin, plan-detail view: the plan id lives in the URL.
    var params = new URLSearchParams(window.location.search);
    if (params.get("spaces_tab") === "plan-detail") {
      var detailSlug = PLAN_MAP[params.get("detail") || ""];
      if (detailSlug) {
        inject(
          document.querySelector(".spaces__detail-controls__view"),
          buildUrl(PROPERTY, detailSlug)
        );
      }
    }
  }

  function start() {
    scan();
    // Leasing sites render floorplan cards and tab views client-side —
    // keep decorating as they appear or change.
    if (typeof MutationObserver !== "undefined" && document.body) {
      var mo = new MutationObserver(function () {
        scan();
      });
      mo.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
