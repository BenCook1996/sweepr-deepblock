# P2-4 exec (FINAL lane, /home/claude/wt/FINAL, base 19698a6)

## Files changed
66 files, `66 files changed, 97 insertions(+), 97 deletions(-)` (exactly as the planner dry run):
- 13 faq (FAQPage node removed, BreadcrumbList kept)
- 20 TR-59 solutions (SoftwareApplication.url -> homepage; monthly Offer description added)
- 17 guides (dateModified + "Last updated" card; 13 at 5 Dec 2026, 4 at 26 Nov 2026; strip-utm JSON-LD byte-identical, card line only)
- 15 setup (dateModified 2026-12-05 + card; single Offer per TR-51)
- 1 pricing (monthly priceSpecification SalePrice 1.99 / ListPrice 4.99)
Implemented by running the plan's apply.mjs from /tmp (scripts not copied into the repo). No commit.

## Deviations
None. scripts/build-glossary-hub.mjs and other site generators were not run. No git stash used.

## Tests
1. apply.mjs: "P2-4: 66 files written"; shortstat as above.
2. check.mjs: PASS (133 JSON-LD blocks parse; 13 faq, 20 solutions, 32 guide/setup, pricing, glossary OK; 66 files). Re-run after cleanup: PASS.
3. grep: FAQPage 0 and BreadcrumbList 1 on all 13 faq pages.
4. schema-pricing-parity-audit: 0 errors, 1 warning (pre-existing £89.97 on /pricing).
5. technical-seo-audit: PASS.
6. gsc-consolidation-redirect-guard --check --strict: Healthy: true.
7. node --test (extension-fixes, security-20-pentest, trial-and-cmp, fact-sheet): 52 pass / 1 fail (E20, Windows-only).
8. e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip). Failures only T1-28, T2-32, T3-18, T4-09 (all the :4173 dashboard, known environmental). T2-20 passed. No new failures.

After tests: `git checkout -- data/` and `rm -rf extension/_metadata`. `git status --short` shows exactly 66 modified website/ files, nothing else; diff byte-identical to the post-apply diff.
