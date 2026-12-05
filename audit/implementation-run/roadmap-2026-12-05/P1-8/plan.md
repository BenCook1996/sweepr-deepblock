# P1-8 plan: Get the homepage CTA above the 390px fold

LANE: /home/claude/wt/FINAL (HEAD 58f7dde, all lanes merged). Target: `website/index.html` only (1 file).

## Goal and findings closed

Page `home` (current grade C):
- contentIssues "Front-Load Information" (Fail): "index.html:228-238 glue card and device badge sit above the h1; mobile fold (screenshots/home.mobile.fold.jpg) shows no CTA except the sticky bar".
- responsive mobile "Hero CTA is below the fold; first screen is the glue card, badge, h1 and bullets" (render/home.json mobile.aboveFoldCtas = EN, Login, Install Now).
- home actions[] P1 "Get the CTA above the mobile fold".

Baseline measured now on the merged worktree (headless Chrome, `verify-fold.py`, 390x844): glue card 96-280px, pill 296-343, h1 starts 363, `#downloadBtn` 871-919. The sticky bar starts at 775, so the hero CTA is off screen.
Simulated fix (same DOM change as below, applied in the browser): h1 96-204, `#downloadBtn` 603-651 on iPhone and Android UA, well above the sticky bar at 775. Desktop 1440x900: CTA moves up from 831-881 to 781-831. Tablet 768x1024: 714-764 to 664-714.

## What the merged lanes already changed here (do not undo)
- P0-14 added the day-8 microcopy `<p class="mt-3 ...">Every Pro tool is free for 7 days, no card. <strong ...>On day 8 blocking pauses until you add a key.</strong> ...` directly under the CTA row. Keep it directly under the CTA row (friction-point microcopy).
- P1-13 added `<p id="permissionNote" ...>` after it. Keep.
- P0-12/P0-31/P1-32 edited the pill text (`Safari in review`), the inline UA script that rewrites `#heroDeviceBadgeText`, the resume banner and the features band. Leave all text as is; the script finds the pill by id, so moving it is safe.
- No other file references `glueStatusCard`/`heroDeviceBadgeText` for the homepage (tier4 T4-10 checks `glueStatusCard` only on /setup and /solutions pages; pricing.html and guides have their own glue cards, out of scope).

## Exact changes (website/index.html, 2 edits)

### Edit 1: hide the glue card below 640px
Current (one line, inside `<div class="lg:col-span-5 w-full">`):
```
      <div id="glueStatusCard" class="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm text-gray-800">
```
New:
```
      <div id="glueStatusCard" class="hidden sm:block mb-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm text-gray-800">
```
Both classes exist in `website/sweepr-tailwind.min.css` (`.hidden{display:none}` at the top, `.sm\:block{display:block}` inside `@media (min-width: 640px)` later in the file, so the cascade is correct). No CSS rebuild needed. Do not change the card's text (its "8-point adblock test lab" wording belongs to other actions).

### Edit 2: move the device pill below the CTA row and its day-8 line
Cut this block (currently between the glue card and the `<h1>`):
```
      <div class="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-emerald-900 bg-emerald-100/90 border border-emerald-200 mb-5">
        <span class="w-2 h-2 rounded-full bg-emerald-600 shrink-0"></span>
        <span id="heroDeviceBadgeText">Chrome, Edge, Firefox, Brave &amp; Opera (Safari in review) &middot; 5 Devices</span>
      </div>
```
(and the blank line after the glue card's closing `</div>`, so the `<h1>` follows the glue card with one blank line).

Paste it, with `mb-5` replaced by `mt-3`, immediately AFTER the day-8 microcopy paragraph (the `<p class="mt-3 text-gray-600 leading-relaxed">` that ends `... then £4.99 a month. 14-day refund.\n      </p>`) and BEFORE `<p id="permissionNote" ...>`:
```
      <div class="mt-3 inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold text-emerald-900 bg-emerald-100/90 border border-emerald-200">
        <span class="w-2 h-2 rounded-full bg-emerald-600 shrink-0"></span>
        <span id="heroDeviceBadgeText">Chrome, Edge, Firefox, Brave &amp; Opera (Safari in review) &middot; 5 Devices</span>
      </div>
```
Resulting hero order: [glue card, sm+ only] -> h1 -> SVO subhead -> 3 bullets -> CTA row (Start 7-Day Free Pro Trial / Compare Pro Plans) -> day-8 microcopy -> device pill -> permission note -> trust row -> benchmark links -> UA script.

Why after the microcopy rather than straight after the CTA row: the action says "under the CTA row"; this still is, and it keeps the trial terms (day 8, £1.99 then £4.99, 14-day refund) touching the button, which is what P0-14 and the "Provide Helpful Microcopy at Friction Points" principle need. The CTA position is the same either way (the pill is below it).

Nothing else changes: no copy, no ids, no hrefs, no analytics, no script edits.

## Guardrails
- TR-81: "Keep the notes.md SVO sentence verbatim as the subhead. ... h1 and title unchanged." -> `<title>`, `<h1>` (`Watch YouTube &amp; Browse <span ...>Without Ads or Cookie Pop-Ups.</span>`) and the SVO subhead `Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs.` stay byte-identical. Home is not one of the 6 protected winners.
- Keep `?install=1`, `id="downloadBtn"`, `id="osDownloadText"`, `id="heroDeviceBadgeText"`, `id="glueVerifiedText"` and the sticky bar unchanged (nav.js and the inline script rewrite these).
- Do NOT: touch de/es/fr/en-* homepages (none has the glue card; action targets index.html only), the pricing/guides glue cards, the compiled CSS, sitemap/IndexNow, or the resume-order banner.

## Tests
1. Fold check (written for this action): `python3 /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-8/verify-fold.py /home/claude/wt/FINAL/website` -> must print PASS (exit 0). Baseline before the edit: FAIL (CTA 871-919 vs fold 775). Expected after: mobile `cta` about [603, 651], `glueDisplay` none, `pillAfterCta` true; tablet/desktop glue `block`, CTA inside the viewport. This is the "render/home.json mobile aboveFoldCtas contains the hero CTA" check from the action (the cached render/home.json itself is audit data; do not edit it).
2. Byte checks: `git -C /home/claude/wt/FINAL diff --stat` shows only `website/index.html`; `git diff -U0 website/index.html` touches only the glue-card class line and the moved pill block (+ mb-5 -> mt-3); `grep -c 'id="heroDeviceBadgeText"' website/index.html` = 1; `grep -c 'id="glueStatusCard"' website/index.html` = 1; the `<title>`, `<h1>` and SVO lines are unchanged in the diff.
3. `node scripts/technical-seo-audit.mjs` (PASS).
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (only E20 may fail, Windows-only).
5. Optional (single-page markup move, no template/server change): e2e tiers not required. Afterwards: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata`.

## Owner steps
None. (Caveat for the owner, not a step: if the hidden-by-default resume-order banner shows for a returning visitor it adds about 60px above the hero; the CTA still clears the 775px sticky-bar line with roughly 120px to spare.)

## Pages likely to change grade
- `home` stays C. This fixes "Front-Load Information" and the mobile "Hero CTA is below the fold" responsive issue, but C is held by other open issues: Choice Overload (many above-fold CTAs on desktop), Fitts's Law/tablet tap targets under 24px, Selective Attention (decorative status dots), trial repetition (Eliminate Redundancy), Peak-End (obsidian upsell end), sticky "Install Now" on iOS, desktop h1 wrapping, and the step 2/6 demo captures still pending (P1-32). Regrade: `{"slug":"home","to":"C","resolved":["Front-Load Information","Hero CTA is below the fold; first screen is the glue card, badge, h1 and bullets","Get the CTA above the mobile fold"]}`.
