# P2-12 exec notes

Lane: /home/claude/wt/L6 (branch lane/L6, base 732e447). Not committed. No git stash used.

## Files changed (4)
- website/guides/index.html: -5/+1. Hero now has the trial button plus one text link "Test your browser first" (/tools/test-lab).
- website/solutions/index.html: -5/+1. Hero now has the trial button plus one text link "Test your current blocker" (/tools/test-lab). Badge, h1, intro, trial button untouched.
- website/faq/index.html: 3 lines. History card and uBOL card rewritten with the plan's byte-identical strings (L3 P0-5 / L5 P0-27); JSON-LD line 52 uBOL answer replaced by targeted substring swap only.
- website/deals.html: 4 lines (annual h2 + body, suite h2 + body), exactly as plan 2.4. Head, drawer (151), 154, 208, CTAs, hrefs and card order untouched.

## Deviations
None. All edits applied by exact-match string replace (each match count asserted == 1).

## Price check on /deals (vs PRICING_BY_CURRENCY.gbp in server.js)
Every £ figure in <main>: 29.99 (annualAmount 2999), 2.50 (2999/12), 59.88 (12 x monthlyAmount 499), 4.99 (monthlyAmount), 1.99 (introMonthlyAmount 199), 89.99 (suiteAnnualAmount 8999). Unmatched: 0.
TR-8: targeted edits only within 165-188, structure/voice kept. TR-9: title/h1/meta untouched. TR-10: no six_month link added.
No new savings claims: "Save 50%" became "about half the cost of paying monthly" with its visible base (£59.88); "Save 45%" removed outright (no £164.97 anchor added).

## Out of scope, still on the page (noted, not changed per plan)
- deals.html lines 15/25/30 and the JSON-LD on 32 still say "Save 50% ... bundle 4 apps" in this lane. Lane L1 (P0-17, d163eda) already fixed these; plan says do not touch the head. They must come in at merge.
- Drawer pill ">Save 50%<" at deals.html:151 (sitewide template item, nav.js:289) has no visible base. Needs a template-wide follow-up action.

## Tests
- technical-seo-audit: PASS (100% compliance).
- schema-pricing-parity-audit: 0 errors, 13 warnings (none on /deals, /faq, /guides, /solutions; all pre-existing on /pricing, /vs/total-adblock etc).
- gsc-consolidation-redirect-guard --check --strict: Healthy true, 0 broken/conflicts.
- node --test (3 suites): 45/46 pass; the 1 fail is E20 (Windows-only packaging, ignored per ROLES).
- faq JSON-LD parses: ok.
- Leftover greps: "Save 50%)|Save 45%" in deals = 0; "stores zero web history|only want Chrome ad blocking" in faq = 0; hero-button leftovers = 0 (only footer hits at guides:325, solutions:395, different markup); new em-dashes = 0.
- git status: only the 4 files above (no data/ side effects).
