# P0-7 exec notes

LANE: /home/claude/wt/L4 (branch lane/L4). Not committed. 32 files changed (+168 / -254). No data/ or extension/_metadata side effects left in the tree.

## Files changed

- 2a `website/index.html` (1): heading/counter "5 Steps"/"Step 1 of 5", grid sm:grid-cols-5, "4. AI Slop" button deleted, RAM/Links buttons renumbered (data-step 3/4, labels 4./5.), AI-slop step object removed, `stepIndex` 1,2,3,5,6 added, `DEMO_VERSION = '5step-2026-12'`, event sends `step_index: s.stepIndex, step_title, demo_version`.
- 2b `website/vs/*.html` (9): same block edits; counter now `' of ' + steps.length`; event `step_index: s.stepIndex, step_name, demo_version: '5step-2026-12'`. total-adblock heading "Walk Through ... in 5 Steps". img/desc strings untouched.
- 2c `website/pricing.html` (1): alt, card title "Clean Links", body "Strips 229 tracking tags from the links you click." Picture kept.
- 2d `website/solutions/*` (10): slide-4 AI-slop figure deleted; grid -> `lg:grid-cols-3` on 9 pages (3 figures left each); anime left at md:grid-cols-2 (4 figures left).
- 2e investing protected winner (1): :190 slop clause removed + v1.4.0 -> v1.4.1 in that sentence; :196, :208 bullet, :224 cell, :254 alt, :256 caption reworded exactly as planned. Title/h1/slug/canonical/robots/JSON-LD/meta untouched.
- 2f roblox + mangadex metas: 3 meta tags each replaced (same files as 2d).
- 2g `website/ai-info.html` (1) "Not in v1.4.1" row; `server.js` (1) matching markdown line in /ai-info route.
- 2h `notes.md` (1) section 1 bullet.
- 2i `scripts/technical-seo-audit.mjs` (1) regex extended with the 5 retired phrases.
- 2j tests (6): tier1 T1-11, tier2 T2-21, tier4 T4-01, e2e-tier4-browser (393-396), e2e-tier5-adversarial (712-713) per plan.

## Deviations from plan

1. `tests/e2e-seo-master/tier3-combinations.test.mjs` T3-09: title only, "6-step demo" -> "5-step demo" (found by the plan's pre-edit grep; demo-related, no assertion change).
2. `tests/e2e-tier4-browser.test.mjs` M5-P2 test title "steps 1-6" -> "steps 1-5" (title only, for consistency).
3. tier1 T1-11 failure message "Expected 6 demo steps" -> "Expected 5 demo steps" (listed in plan; noted because it was on a separate line from the length check).
No copy deviations.

## Test results

1. Leftover grep: 0 hits.
2. Demo structure script: `10 files, bad=0`.
3. slide-4 in solutions: only investing (2 hits).
4. `node --check` server.js, technical-seo-audit.mjs and the 6 edited test files: all OK.
5. `node scripts/technical-seo-audit.mjs`: [PASS] (new regex trips nothing).
6. `gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy: true.
7. `schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (pre-existing price-context warnings, none from this change).
8. `node --test extension-fixes + security-20-pentest + trial-and-cmp`: 45/46 pass; only fail E20 (Windows packaging, ignored per ROLES).
9. `run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip LIVE_PROD_CHECK). The 4 fails are all the :4173 dashboard tests (T1-28, T2-32, T3-18, T4-09: ERR_CONNECTION_REFUSED, dashboard not served here). T1-11, T2-21, T3-09, T4-01 pass with 5-step values.
10. `node --test e2e-tier4-browser + e2e-tier5-adversarial`: 19/33 pass, 14 fail. Baseline (git archive of HEAD 471d209) gives the identical 19/14 and identical failing-test set, so no regressions. The demo assertions pass (M5-P2 fails later at :456 exportBtn, as at baseline; T5-03.3 demo passes).
11. Em-dashes added: 0.

## Owner steps (unchanged from plan section 5)
GA4/CRM annotation + demo_version dimension (TR-72); Railway CRM changelog entry (TR-33); investing meta rewrite to tribunal after gate; Roblox/MangaDex slug 301 decision after gate + 28 days.
