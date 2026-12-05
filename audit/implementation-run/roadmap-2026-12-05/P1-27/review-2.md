# P1-27 review 2 (REVIEWER, lane L3)

Verdict: APPROVED. Review-1 issue 1 (sticky bar at narrow widths) is fixed. No new issues.

## Fix inspected
CSS only, inside the existing head `<style>` block of website/de, fr, es/index.html: `@media (max-width: 389.98px) { #mobileStickyDownloadBtn { white-space: normal; height: auto !important; min-height: 44px; max-width: 55%; ... } }`. Button text, href, id and classes are unchanged (TR-45). `<head>` vs `git show HEAD:` has only added lines (15 per hub, the style block) and nothing removed or changed: title, canonical, robots, hreflang and JSON-LD are untouched (TR-43).

## Independent re-measure (my own script /tmp/rv2-p127/measure.py, Playwright + /usr/bin/google-chrome, viewport height 700, DPR 2, lane served on :4602, HEAD baseline in a throwaway worktree on :4603)
sub = subtitle scrollWidth/clientWidth, lines; brand = scrollWidth/clientWidth; label = span sW/cW, inside button box, lines.

| hub | width | sub | brand | button h x w | label | bar h | page overflow | result |
|---|---|---|---|---|---|---|---|---|
| de | 320 | 117/117, 1 | 117/117 | 52 x 158 | 108/108, yes, 2 | 73 | no | PASS |
| de | 360 | 117/117, 1 | 117/117 | 52 x 180 | 128/128, yes, 2 | 73 | no | PASS |
| de | 390 | 117/117, 1 | 117/117 | 48 x 204 | 150/150, yes, 1 | 69 | no | PASS |
| fr | 320 | 118/118, 2 | 118/118 | 52 x 158 | 110/110, yes, 2 | 73 | no | PASS |
| fr | 360 | 136/136, 2 | 136/136 | 52 x 180 | 130/130, yes, 2 | 73 | no | PASS |
| fr | 390 | 113/113, 2 | 113/113 | 48 x 233 | 179/179, yes, 1 | 69 | no | PASS |
| es | 320 | 118/118, 3 | 118/118 | 52 x 158 | 108/108, yes, 2 | 85 | no | PASS |
| es | 360 | 136/136, 2 | 136/136 | 52 x 180 | 128/128, yes, 2 | 73 | no | PASS |
| es | 390 | 145/145, 2 | 145/145 | 48 x 201 | 147/147, yes, 1 | 69 | no | PASS |

All 9 cells meet every round-1 acceptance criterion and match the executor's Iteration 1 table exactly. es at 320px sits right on the limits (3 subtitle lines, 85px bar) but passes. HEAD baseline for comparison: bar 69px everywhere; at 320px its English subtitle was ellipsis-truncated (166/137), so the lane is no worse than HEAD. Screenshots checked by eye (/tmp/rv2-p127/grid-lane.png): no clipped words, brand in full, button labels centred on 2 lines below 390px.

## Tests (run myself)
- node --check website/nav.js: PASS.
- /tmp/p127-verify.mjs: ALL PASS (still noindex, sitemaps/IndexNow unchanged, 0 em-dashes added).
- /tmp/p127/render.py: FAILS [] (consent bar localised, equal Yes/No styling, sweepr_consent null).
- technical-seo-audit: PASS. gsc guard: Healthy true, same counts. schema-pricing-parity: 0 errors / 13 warnings (baseline).
- node --test (3 suites): 45/46, only E20 (Windows-only, baseline).
- data/ checked out, extension/_metadata removed. No git stash used.

## Non-blocking notes
- Below 390px a few wraps split a number from its noun ("Probar gratis 7 / días" at 360, "Essayer 7 / jours gratuits" at 320, "de 14 / días" in the es subtitle at 320). Readable, so not blocking. A `&nbsp;` between number and noun would tidy this, but it changes the `cta_text` string that GA4 groups on (TR-45), so leave it to the deploy-day annotation if done at all.
- Round-1 notes still apply (de "tätig als" wording; out-of-scope English fragments in body copy).
