# P1-27 exec (EXECUTOR, lane L3, /home/claude/wt/L3, not committed)

## Files changed (9)
- website/de/index.html, website/fr/index.html, website/es/index.html: plan 3.1 A-L (style block, nav + dropdown, drawer, footer 18 labels + heading + copyright, sticky bar, 2-CTA hero + price anchor id, badge deleted, amber note moved up, second section + browser matrix wrapped in one <details>, body number formats, price formats, fr K edits). ~145 lines diff each.
- website/en-au, en-ca, en-ie, en-nz /index.html: badge "Made by Benjamin Cook, UK sole trader", h2 "Prices in AUD|CAD|EUR|NZD", local paragraph deleted (5 diff lines each). noindex kept, no hreflang/sitemap/IndexNow/&currency=/Suite changes.
- website/nav.js: consentCopy table (en/de/fr/es) keyed on <html lang>; only aria-label, ask text, link text and Yes/No labels read from it. Consent logic, data-consent values, styles, href, GPC handling untouched.
- notes.md: TR-45 PENDING row appended to section 5 table.
Total: 9 files changed, 259 insertions(+), 214 deletions(-).
Not touched: sitemap*, indexing-queue.json, scripts/build-localized-eu-hubs.mjs (not run), <head> (apart from the added <style>), titles, h1, canonicals, hreflang, robots, JSON-LD.

## Deviations from the plan
1. Sticky bar subtitle (3.1.E): plan raised it to text-xs and kept `truncate`, with an es-only fallback copy if it clipped at 390px. Render check: at 390px fr ("Satisfait ou remboursé 14 jours", 179px in 113px) and es (approved copy and ALSO the critic fallback "14 días para pedir reembolso", 167px in 145px) both clipped, because the translated button is 200-233px wide. The fallback did not fix it, so instead I replaced `truncate` with `leading-tight` on the subtitle in all 3 hubs (lets it wrap to 2 lines). es keeps the critic-approved final "Garantía de reembolso de 14 días". At 390px: no clipping on any hub, bar height 69px (same as 1-line case since the 44px button sets the height), no horizontal overflow.
   Residual (reviewer to judge): at 320px the fr subtitle gets only 43px and wraps to 5 lines (bar 117px tall) and "remboursé" is wider than its box; the brand title line ("Sweepr DeepBlock") truncates at 320px on all 3 hubs (not measured at HEAD, so not known whether that is new). 360px+ is fine (fr 3 lines, bar 85px).
2. Verification script assertion tweaks only (not code): en-* diff is 5 changed lines (badge -/+, h2 -/+, paragraph -), and /de /fr /es robots tag is the self-closing `<meta name="robots" content="noindex, follow" />` form (unchanged, head byte-identical check passes).
No other deviations. The "8/8"-less Test Lab labels were used as the plan said (P0-8).

## Tests
Baseline taken in a throwaway worktree (/tmp/base-P1-27, removed afterwards; no git stash). data/ checked out and extension/_metadata removed after runs.
1. node --check website/nav.js: PASS.
2. node --test extension-fixes + security-20-pentest + trial-and-cmp: lane 45/46, baseline 45/46 (only E20, Windows-only). Note: one earlier lane run showed 22 failures; a rerun passed 45/46 with no code change between, so it was a transient (most likely a port clash with another lane's concurrent server).
3. node scripts/technical-seo-audit.mjs: output identical to baseline (PASS line; same 7 pre-existing messages), rerun after the sticky change: identical.
4. node scripts/gsc-consolidation-redirect-guard.mjs --check --strict: Healthy true, identical counts to baseline.
   node scripts/schema-pricing-parity-audit.mjs: 0 errors, 13 warnings (same as baseline).
5. node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4: lane = baseline: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skip); the same 4 failures in both (all the :4173 audit dashboard tests T1-28, T2-32, T3-18, T4-09). Ran before deviation 1 (a class swap only).
6. /tmp/p127-verify.mjs: 130/130 checks pass (head byte-identical minus <style>; nav/drawer/footer/sticky href lists identical to HEAD; 18 banned English strings gone; no English thousands, no prefix euro, no plain-space euro in body outside the L5-owned fr lede; all &nbsp;€ amounts in {34,99 22,99 1,99 5,99 99,99 184,97 2,92 3,83 8,33} derived from server.js PRICING_BY_CURRENCY.eur; hero = [/download?install=1, #preise|#tarifs|#precios], anchor id once; one <details>/<summary>; eu-browser-matrix once; section/div balanced, details +1; no &currency= in 7 pages; en-* noindex, no "Staged Geo Guide", new h2; sitemaps/indexing-queue unchanged; 0 em-dashes added).
7. Playwright render (/usr/bin/google-chrome, http.server :4571): de/fr/es at 320/360/390/768/1024/1279/1280/1440: no horizontal overflow, brand >= 156px, no overlapping nav controls, menu button visible < 1280, desktop links + CTA visible >= 1280, drawer opens (display block) at 768 and 1024; sticky subtitle not clipped at 390 (after deviation 1). Consent bar (localStorage cleared): de "Darf ich Ihren Besuch mit Google Analytics zählen? So nutze ich es (Englisch)" Ja/Nein; fr Oui/Non; es Sí/No; en-au stays English. P0-6 kept: both buttons same background, weight 700, width 96px; sweepr_consent stays null (nothing granted until a click). Server killed.
8. Tag balance: covered in 6.

## Merge notes
- de/es/fr hero block: L5 P0-13 changed the install line; L3 sets the identical P0-13 text and replaces the other 3 lines with one #anchor link. Resolve: take L3's 2-link hero.
- fr :164 lede, fr first-section h2 and its first <p>: untouched here; take L5 (P0-27). L3 only deleted the adjacent "36,019 Static Rules" badge line: keep that deletion.
- de/es/fr drawer + footer Test Lab lines: L4 P0-8 set "Adblock Test"; take L3's localised labels.
- en-*: L3 edits badge/h2/paragraph only; L4 edits the hero buttons and dropdown card; should merge cleanly.
- notes.md: both-sides append with L5's P0-13 row: keep both rows.
- nav.js: only the consent-bar hunk changed; L1/L4 hunks are elsewhere.
- Do not run scripts/build-localized-eu-hubs.mjs (npm run seo:build-eu / cmo:sync-all): stale, would set index,follow and wipe these strings.

## Iteration 1 (fixes review-1, 1/1 issues)

### Fix: sticky bar at 320-389px (review-1 issue 1)
CSS only, added to the existing head `<style>` block of website/de, fr, es/index.html (no other `<head>` change; button text, href, id and classes unchanged per TR-45):
```
/* Translated sticky button labels are long: let them wrap on narrow phones so the brand and subtitle keep room. */
@media (max-width: 389.98px) {
  #mobileStickyDownloadBtn { white-space: normal; height: auto !important; min-height: 44px; max-width: 55%; line-height: 1.2; text-align: center; padding-top: 6px; padding-bottom: 6px; }
}
```
(`.btn` in style.css sets `white-space: nowrap`; Tailwind `!h-11` sets a fixed height, hence `height:auto !important`.) The reviewer's suggested rule worked as written, so it was used unchanged.

### Acceptance measurements (Playwright, /usr/bin/google-chrome, http.server :4571, script /tmp/p127/accept.py)
sub = subtitle scrollWidth/clientWidth/lines; brand = scrollWidth/clientWidth; label = button span scrollWidth/clientWidth, inside button box.

| hub | width | sub sW/cW, lines | brand sW/cW | button h x w | label sW/cW, in box | bar h | page overflow | result |
|---|---|---|---|---|---|---|---|---|
| de | 320 | 117/117, 1 | 117/117 | 52 x 158 | 108/108, yes | 73 | no | PASS |
| de | 360 | 117/117, 1 | 117/117 | 52 x 180 | 128/128, yes | 73 | no | PASS |
| de | 390 | 117/117, 1 | 117/117 | 48 x 204 | 150/150, yes | 69 | no | PASS |
| fr | 320 | 118/118, 2 | 118/118 | 52 x 158 | 110/110, yes | 73 | no | PASS |
| fr | 360 | 136/136, 2 | 136/136 | 52 x 180 | 130/130, yes | 73 | no | PASS |
| fr | 390 | 113/113, 2 | 113/113 | 48 x 233 | 179/179, yes | 69 | no | PASS |
| es | 320 | 118/118, 3 | 118/118 | 52 x 158 | 108/108, yes | 85 | no | PASS |
| es | 360 | 136/136, 2 | 136/136 | 52 x 180 | 128/128, yes | 73 | no | PASS |
| es | 390 | 145/145, 2 | 145/145 | 48 x 201 | 147/147, yes | 69 | no | PASS |
(414px also checked: all PASS, rule not active, bar 69px.)
Before (review-1): fr 320 subtitle 63>43 over 5 lines, brand 43/112, bar 117px; fr 360 brand 83/112, bar 85; de/es 320 brand truncated.
Note: es at 320px sits exactly on the limits (subtitle 3 lines, bar 85px). Screenshots /tmp/p127/it1-{de,fr,es}-{320,390}.png checked by eye: no clipped words, button labels wrap to 2 centred lines ("Essayer 7 / jours gratuits", "Probar gratis / 7 días").

### Tests re-run
- /tmp/p127-verify.mjs: ALL PASS (head byte-identical minus the enlarged `<style>` block; still noindex; sitemaps/IndexNow unchanged; 0 em-dashes added).
- /tmp/p127/render.py (de/fr/es at 320-1440 + consent bar): FAILS [] (brand 156px in header at all mobile widths, consent bar localised, Ja/Nein etc. equal styling, sweepr_consent null).
- node --check website/nav.js: PASS. technical-seo-audit: PASS, output identical to previous lane run. gsc guard: Healthy true, same counts. schema-pricing-parity: 0 errors, 13 warnings (baseline).
- data/ checked out, extension/_metadata removed. No git stash used. Not committed.
