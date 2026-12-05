# P0-24 review 2

Verdict: APPROVED (0 issues).

## Round-1 issues, re-checked by reading website/uninstall.html
1. Redundant link: FIXED. `#billingWarning` now reads "...cancel in the <strong>Customer Portal</strong>." with no `<a>`. `href="/login"` count is 4 (was 5). The "Cancel my renewal" button keeps `href="/login"` and `aria-describedby="billingWarning"`.
2. Live regions: FIXED. `#uninstallAck` and `#uninstallTicketMsg` no longer carry `role="status"`; both sit inside an always-rendered `<div role="status" aria-live="polite" style="margin-top:0">`. Ids and `hidden` toggling unchanged. Spacing check: the form's `space-y-4` rule (`> :not([hidden]) ~ :not([hidden]){margin-top:1rem}`) would give the empty wrapper a 1rem gap; the inline `margin-top:0` overrides it (inline beats class specificity), and CSP allows `style-src 'unsafe-inline'`. Each `<p>` has `m-0 mt-4`, so shown messages keep a 1rem gap as before.

## No new regressions
- Diff still touches only website/uninstall.html. noindex kept; event name and `{ reason }` payload unchanged; no `site:` param; 0 em-dashes.

## Tests (run by me)
- Inline JS parse (2 non-JSON-LD scripts): ok.
- technical-seo-audit.mjs: PASS.
- e2e tier 1: 27/28 (T1-13 ok; only T1-28 :4173 dashboard, no server here). Tier 4: 13/14 (T4-06 ok; only T4-09 :4173 dashboard).
