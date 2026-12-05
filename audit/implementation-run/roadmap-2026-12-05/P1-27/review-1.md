# P1-27 review 1 (REVIEWER, lane L3)

Verdict: CHANGES REQUESTED (1 issue). Everything else checks out.

## What I checked and found correct
- Translations (de "Sie", fr "vous", es "tú"): nav, dropdown, drawer, footer (18 labels + heading + copyright), sticky bar, hero, consent bar. Accurate and natural; they match the plan's critic-approved finals. The 10-minute tab sleep, 7-day free trial and 14-day refund claims match BRIEF.md canonical facts. "Rund 50 % / Environ 50 % / cerca del 50 %" holds (34,99 vs 12 x 5,99 = 71,88, a 51% saving).
- Prices: every amount is from PRICING_BY_CURRENCY.eur (server.js:334: 3499, 2299, 199, 599, 9999, 18497; derived 2,92 / 3,83 / 8,33), formatted as Intl de/fr/es currency `N,NN&nbsp;€`. No prefix euro, no plain-space euro left. JSON-LD lowPrice/highPrice untouched. No `&currency=` (TR-44).
- Head: I compared independently against `git show HEAD:` for de/fr/es. `<head>` minus the added `<style>` block is byte-identical; title, h1, canonical, robots (`noindex, follow`), and the 5 hreflang tags are identical (TR-43).
- en-au/ca/ie/nz: still `noindex, follow`, hreflang count unchanged (4 before and after), diff is only the badge, the h2 and the deleted unproven paragraph. "Staged Geo Guide" gone. No Suite, no sitemap/IndexNow change.
- Consent bar (P0-6): rendered on all 3 hubs with localStorage cleared. Localised text; Ja/Nein, Oui/Non, Sí/No have identical background (white), weight 700, width 96px; `sweepr_consent` stays null until a click. Only label strings changed in nav.js; values `granted`/`denied`, href, GPC logic untouched. `node --check website/nav.js` passes. en-* stays English (lang slice to `en`).
- i18n.js only sets flag/code text, so it does not overwrite the translated chrome.
- Tests (run myself): verify script ALL PASS; technical-seo-audit PASS; gsc guard Healthy true (same counts); schema-pricing-parity 0 errors / 13 warnings (baseline); node --test 45/46 (only E20, Windows-only, same as baseline); 0 em-dashes added. data/ checked out and extension/_metadata removed afterwards.

## Issues

1. (Blocking, regression) Mobile sticky bar breaks at 320px, and the brand truncates at 320-360px on all 3 hubs.
   Measured with Playwright (/usr/bin/google-chrome), lane vs HEAD:
   - HEAD at 320px, all 3 hubs: button 138px, brand "Sweepr DeepBlock" 137/137px (not truncated), bar 69px.
   - Lane fr 320px: button 233px; subtitle box 43px wide, "Satisfait ou remboursé 14 jours" wraps to 5 lines and still overflows (scrollWidth 63 > clientWidth 43, "rembours" is visibly clipped); brand shows "Swe..." (43/112px); bar 117px tall. Screenshot confirms.
   - Lane fr 360px: brand truncated (83/112), subtitle 3 lines, bar 85px.
   - Lane de 320px: brand truncated (72/112). Lane es 320px: brand truncated (75/112), subtitle 3 lines.
   This is genuinely broken (clipped word, unreadable brand, a fixed bar eating ~17% of a 700px screen), not just tight. Cause: the translated sticky button labels (201-233px) leave too little room for the text column.
   Fix (CSS only, in the existing head `<style>` block of de/fr/es, so `<head>` changes stay limited to that block; keep the button text, href and id unchanged because TR-45's annotation row lists these labels): below ~390px let the sticky button label wrap and cap its width, e.g. give the button an id-scoped rule such as
   `@media (max-width: 389.98px) { #mobileStickyDownloadBtn { white-space: normal; height: auto !important; min-height: 44px; max-width: 55%; line-height: 1.2; text-align: center; padding-top: 6px; padding-bottom: 6px; } }`
   (or an equivalent you prove better). Check the `.btn` base styles for `white-space: nowrap`/fixed height and override as needed.
   Acceptance, at 320, 360 and 390px on de, fr and es: subtitle scrollWidth <= clientWidth and at most 3 lines; brand `.truncate` clientWidth == scrollWidth; button >= 44px tall and its label not clipped; bar height <= 85px; no horizontal page overflow. Re-run the verify script (head check must still pass with the enlarged `<style>` block) and the render check, and record the numbers in exec.md "Iteration 1".

## Non-blocking notes (no change required)
- de copyright "handelnd als Sweepr DeepBlock" is understandable; "tätig als" would read slightly more naturally. Native-speaker review is already an owner step before noindex is lifted.
- Pre-existing English fragments in body copy outside this action's scope remain (e.g. es amber h2 "Pay-or-Consent", "SWEEPR Deepblock" brand spelling). Leave for their own actions.
