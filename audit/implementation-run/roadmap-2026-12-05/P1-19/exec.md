# P1-19 exec: Source and date every competitor price claim

Lane: `/home/claude/wt/L4`. Not committed (reviewer commits).

## Files changed (9) and edit counts

| File | Edits |
|---|---|
| `website/vs/total-adblock.html` | 3 (lede 2nd sentence deleted; trial cell and price cell -> "Not checked yet") |
| `website/videos/total-adblock-cancel-comparison.html` | 1 (00:00 transcript line, critic final AT6) |
| `website/vs/index.html` | 8 cell/card strings (Total Adblock 2 cells, ABP 1 cell, Pie 3 cells, 2 cards) |
| `website/vs/adblock-plus.html` | 5 (lede with linked/dated ABP Premium source, list item, cookie cell, pricing cell with link, CTA band) |
| `website/vs/pie-adblock.html` | 4 meta/JSON-LD descriptions (TR-75) + 8 body edits (hero, Choose Pie li, revenue cell, founder row label + cell, opt-in cell, permissions cell, skepticism para, incentive sentence) |
| `website/pricing.html` | 3 (h2, intro, "Typical Competitor" `<tr>` deleted) |
| `website/benchmarks.html` | 2 (matrix lede, Total Adblock price cell) |
| `website/reddit.html` | 1 (:192 body) |
| `server.js` | 2 (`renewalAnchor` const removed; `renewal_transparency` headline now "No Year-2 Renewal Shock. Locked-In ...") |

All replacements were exact-match with asserted occurrence counts (script `/tmp/p119_edit.py`). Variant ids, `legacyAlias`, experiment name, ctaLabel, defaultPlan unchanged. No `<title>`, `<h1>`, og/twitter title, slug or canonical touched.

## Deviations from the plan

None. Copy applied verbatim as written in plan.md.

## Competitor-fact source check (caller instruction)

The new Pie claims ("Rewards for ads ended in Dec 2025", rewards moved to Pie Shopping, citing blog.pie.org 3 Dec 2025; "The People's Internet Experiment, Los Angeles (per pie.org)"; "allow ads on sites you choose") and the ABP Premium cookie pop-up claim were added because plan.md explicitly records that the planner fetched and read those sources on 5 Dec 2026 ("Where a public source exists and I checked it today"; owner step 3 "The planner fetched them on 5 Dec 2026"). The executor did not re-fetch them. Owner step 3 (re-check the three URLs before merge) still stands. No other new competitor facts were introduced; all Total Adblock figures were removed without replacement.

Notes for the reviewer:
- Pie meta description still says "ad-reward model". Left as is: TR-75 / plan scope is only the "Honey-founder background" swap ("Nothing else in the meta"). With rewards-for-ads ended, this phrase is arguably dated; flag for a later meta action.
- /reddit `<a>` count drops by 1 (the inline /login link at :192 was removed per plan; /login still linked at :184).

## Test results

1. `node --check server.js`: PASS. `grep renewalAnchor server.js`: no matches.
2. Leftover sweep (plan pattern over vs/, pricing, benchmarks, reddit, video page, server.js): 0 matches. `Hudson|Honey` on pie-adblock and vs/index: 0.
3. FKGL / em-dash (master-harness), before -> after:
   - vs/total-adblock 5.24 -> 5.32 (<= 8.5, TR-69 ok), em 0 -> 0
   - reddit 5.44 -> 5.18 (<= 8.5, TR-102 ok), em 0 -> 0
   - video 7.96 -> 7.19; vs/index 11.57 -> 11.04; adblock-plus 11.0 -> 10.23 (em 3 -> 2); pie-adblock 12.73 -> 9.9 (em 4 -> 4); pricing 4.22 -> 4.19; benchmarks 12.13 -> 11.57. No em-dash count rose.
4. `node scripts/technical-seo-audit.mjs`: PASS (100% compliance). Only issue touching a changed file: "/reddit 0 incoming internal links" (pre-existing, held noindex route, not caused by this change).
5. `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 2 warnings (/pricing £89.97 and £269.97, the Sweepr 3-year totals in untouched rows; pre-existing).
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy: true, 0 conflicts/broken.
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass; 1 fail = E20 (Windows-only packaging, ignored per ROLES).
8. Markup balance: `<tr>`/`</tr>`, `<p>`/`</p>`, `<a`/`</a>` balanced in all 8 HTML files. pricing `<tr>` 10 -> 9 (exactly 1 removed). `<a>` deltas: adblock-plus +2, pie-adblock +3 (new source links), reddit -1 (planned).
9. Side effects: no `data/` changes, no `extension/_metadata`.

## Owner steps remaining (from plan)

1. Total Adblock: dated UK checkout screenshot at `website/img/proof/total-adblock-checkout-YYYY-MM-DD.png`, then one GBP figure in all TR-66 places at once (cells currently say "Not checked yet").
2. Total Adblock trial limit ("top-15k"): only re-add with a linked, dated quote from Total Adblock's own FAQ.
3. Re-check adblockplus.org/premium, pie.org and the blog.pie.org rewards update before merge; update "checked 5 Dec 2026" if checked later.
4. Generator scripts still contain "£99-£119 renewal" text (not served); fix before re-running them.

## Iteration 1

Fixed review-1 issue 1 (unsupported "ended in Dec 2025" date claim, 2 places), using the reviewer's exact replacement copy:
- `website/vs/index.html` Pie "Primary Trade-off" cell: now "Pie said in Dec 2025 that rewards for ads are leaving Pie Adblock; cash back moved to its separate Pie Shopping extension".
- `website/vs/pie-adblock.html` Revenue row Pie cell: now "Free. You can allow ads on sites you choose. In Dec 2025 Pie said rewards are moving to its Pie Shopping extension."

Tests: `grep -rn "ended in Dec 2025" website` prints nothing; `node scripts/technical-seo-audit.mjs` PASS. data/ and extension/_metadata side effects discarded. Not committed. Reviewer's non-blocking note (pie-adblock meta "ad-reward model") left for a later meta action, as advised.
