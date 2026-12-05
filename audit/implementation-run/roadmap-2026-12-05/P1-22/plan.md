# P1-22 plan: Fix accessibility blockers (clipped checkout h1, contrast, mobile overflow, tablet nav)

LANE: /home/claude/wt/FINAL (HEAD 87d01cb, clean). All paths below are relative to the lane.
Helpers in this folder: `measure.py` (contrast / overflow / sr-only h1 / nav overlap at 390, 768, 1024, 1440), `sweep.py` (overflow at any list of widths), `baseline.txt` (site-wide baseline on 87d01cb, 133 pages).

## 1. Goal and the findings it closes

Baseline re-measured on the current FINAL tree (the audit's line numbers and some findings are stale):

| Page (slug) | Audit issue label | State on 87d01cb |
|---|---|---|
| order | technicalSeo "Visible headline is a <p> (323); h1 is sr-only (336)" (render h1Clipped=true) | Still open: `<h1 class="sr-only">Complete Your Sweepr DeepBlock Order</h1>` is the only h1. The "clipped" h1 is the sr-only clip (1px box, overflow hidden). |
| order | responsive "5 contrast fails at 11-12px (e.g. '1-CLICK EXPRESS CHECKOUT 2.54:1')"; uxLaw "Aesthetic-Usability Effect" (8 contrast fails) | 7 fails remain: "Covers Up to 5 Devices", "Annual Plan Savings (Save 50%)", "- £29.89" (all #059669 on white, 3.77:1), "OR", "(For instant license key)", footer "© 2026 ..." (all #9ca3af, 2.54:1), software-box badge "2026" (white on #10b981, 2.54:1). P2-7 already removed "1-CLICK EXPRESS CHECKOUT", "Instant Activation" and "Pal". |
| solutions__1337x-torrent-indexer-block-video-ads (protected winner) | responsive "Three link elements fail contrast at 2.07:1 (default link blue on #090d16)"; action "Fix link contrast (2.07:1)" | Still open (3 links at 2.07:1) plus footer copyright div at 4.08:1 @12.8px. |
| welcome | responsive "Trial badge contrast 3.77:1 at 12px" | Still open. ("Horizontal overflow of 20px ..." was already fixed by P2-11: 0px at 320-1000.) |
| benchmarks | responsive "Page scrolls sideways by 20px: the 6-column competitor table is wider than the 390px viewport"; action "Fix 390px overflow" | Changed shape: tables now sit in `.overflow-x-auto`, but long `<code>` file names stick out 15px at 390 (section overflows 37px at 390, 4px at 768) and the two tables need 88px / 308px of sideways scrolling at 390. |
| solutions__investing-tradingview-charts-filter-ai-slop-and-scams (protected winner) | responsive "83px horizontal overflow at 768px: the 3-button CTA row sits beside the copy because the section switches to row at md"; action "Fix the 83px tablet overflow" | Still open: 83px at 768 (section +108 at 768, +56 at 820). |
| pricing (and every page with the shared nav) | responsive "Desktop nav links collide with the logo and language switcher at 768px"; action "Fix tablet nav collision" | Still open on all 127 standard-nav pages: "Compare & Guides" overlaps the EN language button at 768. No overlap at 1024+. |
| "13 site contrast pairs" (render digest: order, ios-app, 1337x, welcome) | | ios-app is already clean (P1-29 rebuild). The welcome badge is the shared `.badge` class (white on #059669, 3.77:1), which also fails on ai-info, deals, reddit, refund, releases, support, terms. |

Two extra mobile overflows found by the site-wide baseline (not in the audit render, introduced since; same blocker type, tiny fixes, included):
- refund.html at 390: the "Cancel or manage my plan" + "Contact Support" button row sticks out 10px.
- tools/browser-ram-calculator.html at 390: the "Get Sweepr DeepBlock Pro (£29.99/yr) →" button sticks out 26px.
(tools/test-lab.html shows an `.adsbox` at left:-10000px: that is the intentional ad-bait element. Ignore it.)

## 2. Key decision: no Tailwind rebuild, no site-wide CSS cache bump

- `website/sweepr-tailwind.min.css` has no `.lg\:flex` and no `.lg\:w-auto`. It is also stale against the current markup (a rebuild in a throwaway worktree on 87d01cb changes 48 lines: adds bg-gray-900, text-amber-950, mb-0, sm:col-span-6, sm:grid-cols-5, md:col-span-2 and drops ~40 unused rules). A rebuild would change rendering on pages outside this action. Do NOT run `scripts/build-static-tailwind.mjs` and do NOT edit sweepr-tailwind.min.css. (Reported to the owner as a note, not fixed here.)
- Versioned CSS is served `immutable` for a year (server.js "Cache-Control strategy"). So every fix below uses either utility classes that already exist in the shipped Tailwind file, a page-level `<style>` block, or a style.css change paired with a version bump on exactly the pages that need it (the P1-20 pattern: `style.css?v=20261205`, not yet in production).
- Tablet nav therefore uses a wrapper (`hidden lg:block` outer, `flex items-center gap-2` inner) instead of `hidden lg:flex`. `.hidden`, `.lg\:block`, `.lg\:hidden` all exist in the shipped CSS, so a stale cache can never leave a page with neither nav links nor a hamburger. (Prototype verified: at 768 links hidden, hamburger shown, no overlap; at 1024 and 1440 links shown, hamburger hidden; right edge 1000px at 1024.)

## 3. Exact changes

### 3.1 Tablet nav: md -> lg (130 HTML pages + 2 templates)

A. Standard nav link group, 127 files (every `*.html` under `website/` containing the exact string `<div class="hidden md:flex items-center gap-2">`; count with `grep -rlF '<div class="hidden md:flex items-center gap-2">' --include=*.html website | wc -l` = 127, one occurrence per file).
B. Locale nav link group, 3 files: `website/de/index.html`, `website/es/index.html`, `website/fr/index.html`, string `<div id="localeNavLinks" class="hidden md:flex items-center gap-2">`.

For each A/B match: replace the opening tag with
- A: `<div class="hidden lg:block"><div class="flex items-center gap-2">`
- B: `<div id="localeNavLinks" class="hidden lg:block"><div class="flex items-center gap-2">` (keep the id on the outer div)
and insert one extra `</div>` immediately after that group's own matching `</div>` (find it with a balanced `<div`/`</div>` scan from the end of the opening tag). Script to use (run from the lane root; it asserts exactly one group per file):

```python
import re, glob, sys
OPEN = re.compile(r'<div (id="localeNavLinks" )?class="hidden md:flex items-center gap-2">')
def wrap(s, path):
    ms = list(OPEN.finditer(s)); assert len(ms) == 1, (path, len(ms))
    m = ms[0]; i = m.end(); depth = 1
    for t in re.finditer(r'<div\b|</div>', s[i:]):
        depth += 1 if t.group(0) == '<div' else -1
        if depth == 0: end = i + t.start(); break
    new_open = f'<div {m.group(1) or ""}class="hidden lg:block"><div class="flex items-center gap-2">'
    return s[:m.start()] + new_open + s[m.end():end] + '</div>' + s[end:]
files = [f for f in glob.glob('website/**/*.html', recursive=True) if OPEN.search(open(f).read())]
print(len(files))  # expect 130
for f in files:
    s = open(f).read(); s = wrap(s, f)
    s = s.replace('id="mobileMenuBtn" class="md:hidden ', 'id="mobileMenuBtn" class="lg:hidden ')
    s = s.replace('id="mobileNavDrawer" class="hidden md:hidden ', 'id="mobileNavDrawer" class="hidden lg:hidden ')
    open(f, 'w').write(s)
```

C. Hamburger, 130 files: `id="mobileMenuBtn" class="md:hidden ` -> `id="mobileMenuBtn" class="lg:hidden ` (done by the script; verify count 130, and 0 left: `grep -rl 'id="mobileMenuBtn" class="md:hidden' website --include=*.html`).
D. Drawer, 130 files: `id="mobileNavDrawer" class="hidden md:hidden ` -> `id="mobileNavDrawer" class="hidden lg:hidden ` (same script; verify 130 / 0 left).
E. Leave alone: the header CTA `hidden md:inline-flex btn btn-go` (it fits at 768: right edge 744px) and the sticky bottom bar `... md:hidden shadow-2xl` (header CTA covers 768+). Leave `navDropdownMenu`'s `md:left-1/2 md:-translate-x-1/2` (only shown at lg now; harmless). Leave the 3 pages without the shared nav (order, ios-app, 1337x).

F. `website/nav.js` (template used when a page lacks the nav containers):
- line ~325 `        <div class="hidden md:flex items-center gap-2">` -> `        <div class="hidden lg:block"><div class="flex items-center gap-2">`, and add `</div>` after that group's matching closing `</div>` (the one directly before `      </div>\n      <div class="flex gap-1.5 sm:gap-2 md:gap-3 items-center shrink-0">`). Use the same balanced scan on the template text.
- line ~410 `mobileBtn.className = 'md:hidden inline-flex ...` -> `'lg:hidden inline-flex ...` (rest unchanged).
- line ~427 `drawer.className = 'hidden md:hidden fixed ...` -> `'hidden lg:hidden fixed ...` (rest unchanged).
- Do not touch anything else in nav.js (consent, GA4, paywall A/B, CTA label code, event names). No nav.js `?v=` bump needed: pages already load `nav.js?v=20261205`, which is not in production yet.

G. `scripts/lib/holographic-shell.mjs` (generator for many pages; keeps regenerated pages in step): same three edits at line ~503 (wrapper + extra `</div>` after the group's closing div, before `\n    </div>\n\n    <div class="flex gap-1.5 sm:gap-2 md:gap-3 items-center shrink-0">`), ~574 (`mobileMenuBtn` `md:hidden` -> `lg:hidden`), ~580 (`mobileNavDrawer` `hidden md:hidden` -> `hidden lg:hidden`). Do not change ASSET_VERSION or anything else.

### 3.2 order.html (not a protected winner; noindex)

1. h1 (currently `    <h1 class="sr-only">Complete Your Sweepr DeepBlock Order</h1>` at the top of `<main>`): make it visible and wrapping:
   `    <h1 class="text-xl sm:text-2xl font-black text-gray-900 tracking-tight leading-snug mb-4">Complete Your Sweepr DeepBlock Order</h1>`
   Text and <title> unchanged. Do NOT touch `#bannerTitle` / `data-ab-paywall-headline`, `#bannerSubtitle`, `data-ab-paywall-badge` (TR-85 governs that copy through new A/B arms; out of scope).
2. Contrast (tailwind classes already shipped):
   - `<span class="inline-flex items-center gap-1 text-emerald-600 font-semibold">` (wraps "Covers Up to 5 Devices") -> `text-emerald-700`.
   - `<div id="savingsSummaryRow" class="flex flex-col gap-0.5 text-emerald-600 font-medium ...` -> `text-emerald-700`.
   - `<div id="discountSummaryRow" class="hidden flex flex-col gap-0.5 text-emerald-600 font-medium ...` -> `text-emerald-700` (hidden by default, same pattern).
   - `<span class="flex-shrink mx-4 text-xs uppercase font-bold text-gray-400 tracking-wider">OR</span>` -> `text-gray-600`.
   - `<span class="font-normal text-gray-400">(For instant license key)</span>` -> `text-gray-600` (copy unchanged; order-AT11 wording is not in this action).
   - footer `<p class="text-gray-400">&copy; 2026 Benjamin Cook ...` -> `<p class="text-gray-600">`.
   - inline `<style>` rule `.box-badge {` (software-box mock): add `color: #022c22;` after `background: #10b981;` (6:1). The box itself is P2-2's to delete; do not delete it here.
   - Leave the disabled discount modal (P0-18) markup alone.

### 3.3 solutions/1337x-torrent-indexer-block-video-ads.html (protected winner, TR-118)

CSS only. Insert immediately before `</head>` (no other change; `<link rel="stylesheet" href="/style.css" />` stays as is):
```html
  <style>
    /* P1-22 (TR-118): CSS-only link contrast fix on this dark page. Copy and markup unchanged. */
    main a:not([style]) { color: #34d399; }
    main footer > div:not([style]) { color: #94a3b8; }
  </style>
```
(#34d399 on #090d16 ~10:1; #94a3b8 ~7.5:1. The action text's "#0f5132 on white" assumes a light page; the page is dark, so use the page audit's #34d399.) Verified in a prototype: 0 contrast fails at all 4 widths. Title, h1, meta, canonical, robots, body markup, slug: byte-identical. No template port (deferred by TR-118 until after the gate).

### 3.4 .badge contrast (welcome + 7 other pages)

- `website/style.css`, rule `.badge {`: `background-color: #059669;` -> `background-color: #047857;` and `border: 1px solid #047857;` -> `border: 1px solid #065f46;` (white text 5.5:1).
- Bump `style.css?v=20261122` -> `style.css?v=20261205` in exactly these 5 files: `website/welcome.html`, `website/deals.html`, `website/ai-info.html`, `website/releases.html`, `website/reddit.html` (refund, support, terms already load `?v=20261205` from P1-20). Do not bump other pages (they do not use `.badge`). ai-info's `<main>` is generated by build-ai-info.mjs; the head link is not, so `node --test tests/fact-sheet.test.mjs` must still pass.

### 3.5 benchmarks.html (P1-23 is blocked on owner measurements; layout only, no copy)

Insert before `</head>`:
```html
  <style>
    /* P1-22: no sideways overflow at 320-639px. File names wrap; both tables become one card per row. Desktop keeps the tables. */
    main code { overflow-wrap: anywhere; }
    @media (max-width: 639px) {
      section[aria-labelledby="engine-telemetry"] table, section[aria-labelledby="engine-telemetry"] tbody, section[aria-labelledby="engine-telemetry"] tr,
      section[aria-labelledby="competitor-matrix"] table, section[aria-labelledby="competitor-matrix"] tbody, section[aria-labelledby="competitor-matrix"] tr { display: block; width: 100%; }
      section[aria-labelledby="engine-telemetry"] thead, section[aria-labelledby="competitor-matrix"] thead { display: none; }
      section[aria-labelledby="engine-telemetry"] tbody tr, section[aria-labelledby="competitor-matrix"] tbody tr { display: grid; gap: 10px; padding: 16px 0; }
      section[aria-labelledby="engine-telemetry"] td, section[aria-labelledby="competitor-matrix"] td { display: block; padding: 0; font-size: 15px; line-height: 1.5; }
      section[aria-labelledby="engine-telemetry"] td:first-child, section[aria-labelledby="competitor-matrix"] td:first-child { font-size: 16px; font-weight: 700; color: #111827; }
      section[aria-labelledby="engine-telemetry"] td:not(:first-child)::before, section[aria-labelledby="competitor-matrix"] td:not(:first-child)::before { display: block; margin-bottom: 2px; font-size: 13px; font-weight: 700; color: #4b5563; }
      section[aria-labelledby="engine-telemetry"] td:nth-child(2)::before { content: "Count (v1.4.1)"; }
      section[aria-labelledby="engine-telemetry"] td:nth-child(3)::before { content: "What it covers"; }
      section[aria-labelledby="competitor-matrix"] td:nth-child(2)::before { content: "Sweepr DeepBlock v1.4.1"; }
      section[aria-labelledby="competitor-matrix"] td:nth-child(3)::before { content: "uBlock Origin Lite"; }
      section[aria-labelledby="competitor-matrix"] td:nth-child(4)::before { content: "AdGuard Extension"; }
      section[aria-labelledby="competitor-matrix"] td:nth-child(5)::before { content: "Total Adblock"; }
      section[aria-labelledby="competitor-matrix"] td:nth-child(6)::before { content: "Ghostery"; }
    }
  </style>
```
Labels are the existing `<th>` texts verbatim (re-check against the thead before inserting; if a header was reworded, use the current text). Every tbody row has 3 (engine) / 6 (competitor) `<td>` and no `<th>` (checked). Same pattern as P2-6 on /vs. Prototype: 0 overflow and 0 in-table scroll at 320/360/390/639; tablet section overflow gone.

### 3.6 solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html (protected winner; layout classes only)

- `<section class="glass-card p-6 sm:p-8 bg-white border border-emerald-200 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">` -> replace `md:flex-row items-start md:items-center` with `lg:flex-row items-start lg:items-center` (rest of the class list unchanged).
- Its button group `<div class="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">` -> `<div class="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full md:w-auto">`.
No copy, href, title, h1 or meta change. Prototype: 0 overflow at 640-1100.

### 3.7 Extra overflows

- `website/refund.html`: the row `        <div class="flex items-center gap-3">` that holds "Cancel or manage my plan" and "Contact Support" (directly after `<p class="text-gray-600 m-0">Need billing help right now?</p>`) -> `        <div class="flex flex-wrap items-center justify-center gap-3">`.
- `website/tools/browser-ram-calculator.html`: the `<a data-cta-text="Get Deepblock Pro (£29.99/yr) →" href="/order?plan=annual&amp;src=ram_calculator" ... class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm no-underline shrink-0">` -> add `max-w-full text-center` to the class list and `style="white-space:normal"` (the welcome.html P2-11 pattern). Keep data-cta-text, href and `src=` param unchanged.

## 4. Guardrails (quote) and do-not-change list

- TR-118: "Do the CSS-only link contrast fix (>= 4.5:1) now. Defer the template port until after the Prune-Before-Launch Gate (~24 Dec) and a 14-day rank and CTR baseline for '1337x ads'. When ported, keep main content byte-identical, slug, <title>, h1, canonical and index,follow." -> only the head `<style>` block on 1337x.
- TR-85 (order): "Do not overwrite existing arms. ... keep event name paywall_ab_impression and its params unchanged." -> do not touch the data-ab-paywall-* elements or nav.js initPaywallAbTest.
- Protected winners (1337x, investing-tradingview, plus brave-macos, thorium, fandom, geeksforgeeks which only get the nav class change): keep slug, `<title>`, `<h1>`, meta, primary keyword and body copy. The nav change is template chrome identical on every page (no link added or removed).
- No sitemap/IndexNow/robots/noindex changes. Held routes (/ai-info, /deals, /reddit, /releases, /videos/*, /faq/*, /en-*) get only the nav class change and (ai-info, deals, reddit, releases) the style.css version bump; noindex stays.
- Keep all analytics event names, data-cta-text values and ?plan=/?install=/?ref=/&src= params byte-identical.
- Do NOT rebuild or edit sweepr-tailwind.min.css; do NOT change the Tailwind `?v=`; do NOT bump style.css on pages other than the 5 listed.
- No copy changes anywhere (this is a layout/contrast action).

## 5. Tests

1. `node --check website/nav.js && node --check scripts/lib/holographic-shell.mjs`
2. Counts: 130 files with `hidden lg:block"><div class="flex items-center gap-2">` (127 + 3 locale); 0 files with `class="hidden md:flex items-center gap-2"`; 130 `id="mobileMenuBtn" class="lg:hidden`; 130 `id="mobileNavDrawer" class="hidden lg:hidden`; 0 of the md versions. Tag balance: in every nav-changed HTML file (and nav.js, holographic-shell.mjs) the `<div` count and the `</div>` count each go up by exactly 1 versus HEAD, and nothing else in the file changes except the 3 class strings.
3. `git diff --stat` touches only: 130 nav pages (plus order, 1337x which are not nav pages), nav.js, holographic-shell.mjs, style.css; no sweepr-tailwind.min.css, no sitemap, no data/.
4. Measurement (from /tmp, Python with Playwright and /usr/bin/google-chrome):
   `python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-22/measure.py /home/claude/wt/FINAL/website order.html "order.html?plan=monthly" "order.html?plan=six_month" "order.html?plan=suite_annual" solutions/1337x-torrent-indexer-block-video-ads.html welcome.html benchmarks.html solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html pricing.html index.html de/index.html refund.html tools/browser-ram-calculator.html ai-info.html deals.html reddit.html releases.html support.html terms.html`
   Expect: no contrast fails, no overflow, no sectionOverflow, no sr-only h1, no navOverlap on any of them at 390/768/1024/1440. (The headless 1024 viewport has a scrollbar, so some pages show the tablet layout there; that is expected.)
   Then a full-site run in the background (~9 min, longer than the 10-min foreground cap with startup): `python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-22/measure.py /home/claude/wt/FINAL/website > /tmp/p1-22-after.txt` and compare with `baseline.txt`: navOverlap 127 -> 0; every remaining line must be the test-lab adsbox bait only.
   `python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-22/sweep.py /home/claude/wt/FINAL/website solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html,benchmarks.html,refund.html,tools/browser-ram-calculator.html 320,360,390,639,640,768,820,900,1024,1100` -> all `o` 0 and `sec` [].
   Also check at 768 with the drawer open (click #mobileMenuBtn) that the first drawer link is fully visible below the 81px nav (drawer is `top-[72px]`; its 16px padding should absorb the 9px). If it is clipped, report it; do not add new Tailwind classes to fix it.
5. `node scripts/technical-seo-audit.mjs` (PASS), `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`, `node scripts/schema-pricing-parity-audit.mjs` (0 errors; 1 pre-existing £89.97 warning).
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs tests/fact-sheet.test.mjs tests/download-permissions-table.test.mjs` (E20 is Windows-only).
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template change; ~5 min). Known environmental failures on base: T1-28, T2-32, T3-18, T4-09 (:4173 dashboard). Anything else new is a regression. T1/T2 check #mobileMenuBtn at 360 and nav at 1440: both still hold.
8. Afterwards: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata` (test side effects). Never `git stash`.

## 6. Owner steps

None required for this action. Notes for the owner (not blocking):
- sweepr-tailwind.min.css is stale against current markup (a rebuild adds ~6 utilities that lanes used, e.g. bg-gray-900, sm:grid-cols-5, md:col-span-2, and drops ~40 unused). Rebuild it in a separate change, bump its `?v=` on all pages and server.js, and check the pages that use those classes.
- 1337x template port stays deferred per TR-118 (after the ~24 Dec gate and a 14-day rank baseline).

## 7. Expected grade changes (conservative)

No letter changes expected; each page keeps other open issues. Record as resolved with the grade unchanged:
- order (F): "Visible headline is a <p> (323); h1 is sr-only (336)" (h1 now visible; the promo headline stays a <p> under TR-85), "5 contrast fails at 11-12px (e.g. '1-CLICK EXPRESS CHECKOUT 2.54:1')". Stays F (pre-ticked/ CRM capture, price promises, decoration, etc.).
- solutions__1337x-torrent-indexer-block-video-ads (F): "Three link elements fail contrast at 2.07:1 (default link blue on #090d16)", "Fix link contrast (2.07:1)". Stays F (unsourced numbers, legacy template).
- welcome (D): "Trial badge contrast 3.77:1 at 12px". Stays D (orphaned page, static trial claim).
- benchmarks (D): "Page scrolls sideways by 20px: the 6-column competitor table is wider than the 390px viewport", "Fix 390px overflow". Stays D (no runtime measurements; P1-23 blocked).
- solutions__investing-tradingview-charts-filter-ai-slop-and-scams (F): "83px horizontal overflow at 768px: the 3-button CTA row sits beside the copy because the section switches to row at md", "Fix the 83px tablet overflow". Stays F.
- pricing (D): "Desktop nav links collide with the logo and language switcher at 768px ('Pricing' pill over logo, 'Compare & Guides' over EN)", "Fix tablet nav collision". Stays D.
