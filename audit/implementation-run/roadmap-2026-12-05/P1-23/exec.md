# P1-23 exec notes

LANE: /home/claude/wt/L4 (base 14f7a67). Not committed.

## Files changed (7, +158 / -83)
- website/benchmarks.html: A1-A9 as planned. Hero lede replaced (AT1); h2 "1. Rule inventory (v1.4.1)"; inventory intro reworded; first table gets sr-only `<caption>`, `scope="col"` on 3 th, headers What / Count (v1.4.1) / What it covers; row "Built-in blocking rules" / "36,019 rules (5 rulesets)"; "Native DNR Evaluation Stage" row deleted; privacy row rewritten with /privacy link (AT5). New section `#measured-results` "2. Measured results: not published yet" (no numbers, says estimates only). Renumbered h2s 3/4/5; methodology lede (AT6); captures h2, sub-text and Task Manager caption (AT7); feeds lede "Download the data:" (AT8); CSV/JSON card text (AT9). Title, metas, canonical, JSON-LD, h1 untouched (diff starts at line 185).
- website/tools/browser-ram-calculator.html: B1-B7. h1, breadcrumb and JSON-LD BreadcrumbList name drop "Live" (TR-151); lede (AT2); grid -> 2 cols + aria-live="polite"; tile labels "Memory your tabs use now (estimate)" / "Memory Sweepr DeepBlock could free (estimate)"; saved value "x.xx GB"; RTB ad-calls tile and `auctions` JS deleted (AT4); in-card caveat paragraph linking /benchmarks#measured-results; methodology callout "How this estimate works" with plain body (no em-dash). Title/meta/CTA/upsell/FAQ/option values/ids untouched.
- scripts/build-interactive-tools.mjs: same changes mirrored in the browser-ram-calculator entry (h1, lead, grid, tiles, caveat, callout title/body, script). Generator not run in the lane.
- server.js: Accept: text/markdown /benchmarks body: "## Rule inventory (v1.4.1)" + new "## Measured results" (not published yet). CSV/JSON export block untouched (TR-5).
- scripts/ram-benchmark-harness.mjs: --tabs cap 50 with URL cycling; --per-site mode (each URL alone, off/on, medians; JSON + CSV `site,baseline_mb,deepblock_mb,baseline_requests,deepblock_requests,deepblock_blocked,baseline_load_ms,deepblock_load_ms`; `complete` flag + "Incomplete ... Do not publish (TR-5)" warning); per-tab page load time via Navigation Timing; `medianLoadMs` in run, summary and a trailing `median_load_ms` CSV column; header documents the two owner commands. Missing values stay null/blank, never guessed.
- tests/e2e-p0/tier2-boundaries.test.mjs (T2-P0-7.2) and tests/e2e-p0/tier4-scenarios.test.mjs (Scenario 2): removed the RTB/auctions parse and asserts; all GB and CTA assertions kept.

## Deviations
- None in substance. E2: added a guard `if (!list.length) throw` so an empty --urls file fails clearly instead of producing undefined URLs. E5: per-site `complete` checks every non-site field with Number.isFinite (same intent as plan).
- Left for P1-24 as planned: `testLabScore: '8/8'` / `test_lab_score` in /api/benchmarks.json and .csv.

## Tests
1. node --check: server.js, harness, generator, both e2e-p0 test files: all pass.
2. Inline scripts compile (calculator 2, benchmarks 1); all JSON-LD parses (1 + 1).
3. technical-seo-audit: PASS. schema-pricing-parity: 0 errors, 2 warnings (pre-existing /pricing). gsc guard --check --strict: Healthy, 0 conflicts.
4. node --test extension-fixes + security-20-pentest + trial-and-cmp: 45/46 pass; only E20 fails (Windows-only, ignore per ROLES).
5. e2e-seo-master tiers 1-4: 89/93 run pass, 1 skip. T1-18, T2-28, T4-05, T4-11 (benchmarks/calculator/markdown) pass. Failures: T1-28, T2-32, T3-18, T4-09 all need the :4173 dashboard server (ERR_CONNECTION_REFUSED, environment); T1-10 (LongTask on untouched /vs/total-adblock, 327ms) passed on rerun in the lane and in a HEAD baseline: timing flake.
6. e2e-p0 tier2 + tier4 (Chrome available): 38/51 pass; T2-P0-7.2 and Scenario 2 (calculator) pass. The 13 failures are identical by name in a HEAD baseline worktree (pre-existing: P0-1.3, P0-2.1, P0-4.1/4.2, R1 CRM db, etc.).
7. Targeted checks: "Live Browser RAM" 0; "ramAuctionsVal|RTB Calls|tabs * 140" 0; old benchmarks phrases 0; `id="measured-results"` 1; h2 numbering 1..5 in order (unnumbered captures section between 4 and 5, as before); calculator h1 = "Browser RAM & Tab Bloat Calculator", title/meta unchanged; no em-dash in added lines. Server on lane vs HEAD baseline worktree: /api/benchmarks.csv and .json identical (generatedAt excluded); text/markdown /benchmarks shows "## Rule inventory (v1.4.1)" and "## Measured results". FKGL: A5 5.5, B3 5.7, B5 2.2, B6 3.3.
8. Generator check (throwaway worktree with this patch): build-interactive-tools.mjs output `<main>` for the calculator is byte-identical to the edited page (shell/nav drift outside `<main>` is pre-existing and unrelated).
- data/ side effects discarded, extension/_metadata removed; no git stash used (baseline via `git worktree add /tmp/base-P1-23`, removed after).

## Owner step (blocks "done")
Run on a real machine with Chrome, same day: `node scripts/ram-benchmark-harness.mjs --tabs=50 --runs=3 --settle=40` and `node scripts/ram-benchmark-harness.mjs --per-site --runs=3 --settle=25`; check no "Incomplete" warning; commit data/benchmarks outputs; then a follow-up fills /benchmarks section 2 and the calculator constants from those files (TR-5/TR-7 rules in plan.md).
