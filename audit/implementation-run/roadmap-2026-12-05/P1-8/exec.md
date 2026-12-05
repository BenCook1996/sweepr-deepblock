# P1-8 exec: homepage CTA above the 390px fold

LANE: /home/claude/wt/FINAL. Not committed.

## Files changed (1)
- `website/index.html` (5 insertions, 5 deletions):
  1. `#glueStatusCard` class gains `hidden sm:block` (card hidden below 640px, block at sm+; both classes already in sweepr-tailwind.min.css, `.sm\:block{display:block}` confirmed present).
  2. Device pill (`#heroDeviceBadgeText` wrapper) cut from above the `<h1>` and pasted after the day-8 microcopy paragraph, before `#permissionNote`, with `mb-5` replaced by `mt-3`. Text, ids and script untouched.

## Deviations from plan
None. `<title>`, `<h1>`, SVO subhead, `?install=1`, `#downloadBtn`, `#osDownloadText`, `#glueVerifiedText` and sticky bar are byte-identical (diff touches only the glue class line and the moved pill block).

## Tests
- verify-fold.py: baseline FAIL (CTA 871-919 vs sticky 775) -> after PASS. Mobile iOS/Android: h1 96-204, CTA 603-651, glue display none, pill after CTA. Tablet CTA 664-714 (glue block). Desktop CTA 781-831 (glue block).
- Byte checks: diff --stat only website/index.html; `id="heroDeviceBadgeText"` count 1; `id="glueStatusCard"` count 1.
- `node scripts/technical-seo-audit.mjs`: PASS (100% compliance line; the listed robots.txt /sweepr-vpn-concepts note is unrelated to this change).
- `node --test extension-fixes + security-20-pentest + trial-and-cmp`: 46/47 pass; only E20 fails (Windows-only, expected).
- Side effects cleaned: `git checkout -- data/`, `rm -rf extension/_metadata`; status shows only website/index.html.

## Iteration 1

Fixes for review-1:
1. (Blocking, fixed) Desktop layout restored. In `website/index.html`:
   - Restored the original device pill above the `<h1>` with class `hidden md:inline-flex ... mb-5`; its text span carries `data-hero-device-badge` (no id).
   - The below-CTA pill is now `md:hidden mt-3 inline-flex ...`; its span keeps `id="heroDeviceBadgeText"` and adds `data-hero-device-badge`. Ids stay unique.
   - Inline UA script now writes the mobile device text to every `[data-hero-device-badge]` (querySelectorAll), and also to `#heroDeviceBadgeText` if not already in that list (keeps the extension-fixes fake DOM, whose querySelectorAll only knows anchor selectors, working).
   - Only `hidden`, `md:hidden`, `md:inline-flex`, `inline-flex` used; all present in compiled `sweepr-tailwind.min.css`. No CSS rebuild.
   - Only one pill is ever displayed (the other is display:none), so screen readers get it once: aria snapshot of `<main>` shows "5 Devices" exactly once at 390 and 1440.
2. (Note) At 360x740 the secondary "Compare Pro Plans" button sits partly behind the sticky bar (top 671). Primary CTA is fully clear (603..651). No change made, as agreed.

Re-measure (headless Chrome, page-y px; baseline = throwaway worktree of HEAD, since removed):

| Viewport | Baseline h1 / CTA / pill | Lane h1 / CTA / visible pill |
|---|---|---|
| 360x740 Android (sticky 671) | 367 / 874..922 / 316..347 | 96 / 603..651 / 838..868 (below CTA) |
| 390x844 iOS (sticky 775) | 363 / 871..919 / 296..343 | 96 / 603..651 / 838..885 |
| 390x844 Android (sticky 775) | 347 / 854..902 / 296..327 | 96 / 603..651 / 838..868 |
| 768x1024 | 299 / 714..764 / 249..279 | identical to baseline |
| 1440x900 | 325 / 831..881 / 275..305, right col 435 | identical to baseline (325 / 831..881 / 275..305, right col 435) |

Glue card: hidden <640, block at 768 and 1440. No horizontal overflow, no page errors at any size. Mobile UA text ("Works in Firefox for Android" / iOS text) shows in the visible pill.

Tests: verify-fold.py PASS; technical-seo-audit 100% PASS; node --test extension-fixes + security-20-pentest + trial-and-cmp 46/47 (only E20, Windows-only). data/ checked out, extension/_metadata removed. Not committed.
