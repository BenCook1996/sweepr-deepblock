# P2-1 review 1 (independent reviewer)

Verdict: APPROVED (0 blocking issues; 3 non-blocking notes below).

Lane: /home/claude/wt/FINAL at HEAD c84534e plus the uncommitted diff (123 files: website/style.css, 120 HTML `?v=` bumps + order.html tooltip, server.js, scripts/lib/holographic-shell.mjs). Baseline: throwaway worktree /tmp/base-P2-1-rev (no git stash used).

## What I checked
1. Diff matches the plan. style.css: 72ch -> 68ch, footer/breadcrumb `justify-content:center; min-width:24px` (48px min-height kept), `.kbd-*` to 12px, the appended `:where()` block (0 specificity, no `!important`), the `text-[9|10|11|11.5px]` + `sm:text-[11px]` -> 12px override with `.laptop-screen` exceptions, and the `#copyInstallLinkHint` wrap rule (deviation 1, justified). Every HTML file's diff is the single `?v=` line, except order.html (+ inline tooltip 11px -> 12px).
2. `?v=` coverage. 131 of 133 website/*.html now link `/style.css?v=20261205`; `website/solutions/1337x-...` (unversioned `/style.css`, TR-118, diff empty) and `website/ios-app.html` (no style.css) are the planned exclusions. 0 `style.css?v=20261122` left in website/, server.js or code. server.js: all 3 SSR templates (404, 410, checkout success) bumped; tailwind links and preload header untouched. holographic-shell.mjs: new `STYLE_CSS_VERSION='20261205'` exported and used; `ASSET_VERSION` still 20261122. Remaining old-version strings are only `scripts/faq-next-steps.mjs` CSS_OLD (harmless) and docs/audit copies, as planned.
3. Responsive regression probe (my own script, /tmp/p21rev/probe.py), 45 pages x 320/360/390/768/1440 = 225 cases, base vs lane. Pages: all 18 /setup (incl. the 12 P1-14 copy-link pages), de/fr/es/en-au, /vs hub + 3 vs pages, /order, /pricing, home, download, benchmarks, glossary, faq, guides, uninstall, welcome, ai-info, deals, 2 faq, 2 guides, 3 solutions pages.
   - Horizontal overflow: 0 cases before, 0 after.
   - New clipping/ellipsis/line-clamp cut-off: 0. Cut-offs removed: 9 (the P1-14 `#copyInstallLinkHint` ellipsis at 320px on 9 setup pages).
   - New elements past the right edge: 0.
   - Text under 12px (all visible text nodes): 1,612 -> 20; small targets in main/breadcrumb: 929 -> 70 (all 14 radio/checkbox inputs, 20x20 inside 48px labels, x5 widths).
   - P1-14 bar: 69px on all 12 pages at 320/360/390; hint fully inside the bar, never overlaps the 48px button (hint right edge 149-199px vs button left 165-235px).
   - No inline link with a background or border picks up the new padding (0 across 133 pages at 390px).
   - Screenshots (setup/librewolf 320, de #preise 320, order 320, pricing 360) look right and match base apart from the larger small text.
4. Full-site re-measure with measure.py (133 pages): 1440px tap<24 = 14 (inputs only), small = 0, >90ch = 2 (footer lines on es and order, outside main); 390px: 14 / 0 / 0. Matches exec.md.
5. Tests: `node --check` server.js + holographic-shell.mjs PASS; technical-seo-audit 100%; gsc guard Healthy, 0 conflicts; schema parity 0 errors, 1 known £89.97 warning; node --test 46/47 (E20 Windows-only); e2e tiers 1-4: 27/28, 31/32, 17/18, 13/15 (1 skipped), only the 4 known :4173 dashboard failures; T2-20 passes.
6. Guardrails: no copy, title, h1, slug, href, analytics or noindex changes; 5 protected winners only change the `?v=` line; 1337x untouched; no sitemap/IndexNow change. Responsive-variant conflict check: the only breakpoint classes paired with the overridden sizes are `sm:text-xs` (12px) and `sm:text-[11px]`, so the override cannot shrink any larger breakpoint text.

## Non-blocking notes (no change needed for approval)
1. exec.md says "text under 12px = 0" on /order. measure.py only counts a few tags; the /order software-box illustration (`.box-face` "PRO EDITION", "ALL-IN-ONE", 6.5-8.5px, set by inline style and page CSS) still renders under 12px at every width. It is a decorative product-box picture like the laptop mock, so treat it the same way; it is not a regression.
2. Pre-existing, not caused by P2-1 (identical on base): at 320px the injected language flag overlaps the "Sweepr DeepBlock" wordmark on /setup pages; on de/fr/es the long plan CTA labels ("Komplett-Paket wählen ->", "Choisir la Suite Complète ->") are horizontally clipped by their buttons at 320/360px. Worth a later ticket.
3. `renderHead({ assetVersion })` overrides now affect only the tailwind link, not style.css. No caller passes assetVersion, so there is no effect today.

## Not marked resolved (kept open on purpose)
44px-specific labels (deals, videos*, tools__test-lab), compound "under 12px ... and 28 under 14px" labels (setup__* and tools__browser-ram-calculator), page-height labels, and order "Line length up to 184ch" (it is the footer line, still 184ch).
