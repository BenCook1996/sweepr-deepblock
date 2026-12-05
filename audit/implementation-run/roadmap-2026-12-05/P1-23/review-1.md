# P1-23 review 1

Verdict: APPROVED (status: blocked pending the owner's real harness run).

## What I checked
- Diff of all 7 files in /home/claude/wt/L4 against plan.md A-F: matches the plan, no stray edits. benchmarks.html diff starts at line 182 (title, metas, canonical, JSON-LD untouched; TR-7 meta still has "benchmarks" and "36,019 static DNR rules" in the first 120 chars). Calculator title, meta, slug, canonical, CTA (`/order?plan=annual&src=ram_calculator`), option values and ids untouched.
- No invented measurements:
  - /benchmarks: no RAM, request or load-time figure anywhere. The new "2. Measured results: not published yet" section says plainly that nothing is measured yet. The only memory figure left is "41,924K" on the Task Manager screenshot card, which describes a real capture (screenshots/chrome-task-manager-ram-real.*). Remaining numbers are rule/CMP/parameter counts and prices. JSON-LD has no performance figures.
  - Calculator: the invented "tabs x 140 RTB calls" tile and its JS are gone. The two remaining outputs are labelled "(estimate)" in the tile label itself, the in-card caveat states the fixed 125/165/210 MB and 55% guesses and says they are not measured, and the lede and "How this estimate works" callout say the same. The h1 drops "Live" (TR-151), in breadcrumb and BreadcrumbList too. Generator mirrors the page so a rebuild will not revert it.
  - Harness: measures only; missing values stay null/blank; per-site output carries a `complete` flag and an "Incomplete ... Do not publish (TR-5)" warning.
- TR-5: started the lane server and a HEAD baseline (throwaway worktree, no git stash) side by side. /api/benchmarks.csv and /benchmarks.csv are byte-identical; /api/benchmarks.json differs only in generatedAt. Only the text/markdown /benchmarks body changed (heading rename + "Measured results: not published yet").
- Leftovers: `git grep` for "Live Browser RAM|ramAuctionsVal|RTB Calls|GB Reclaimed|Unshielded RAM" finds only audit artefacts. Old benchmarks phrases (Bundled C++, Native DNR Evaluation, Verified Value, We publish, Unaltered) = 0. h2 numbering 1-5 in order.
- House style: no em-dash on either page; first-person voice; plain wording.
- Accessibility: sr-only caption and scope="col" on the inventory table; results grid aria-live="polite"; /privacy and /benchmarks#measured-results links resolve (privacy 200, anchor present).

## Tests (run by me)
- node --check on server.js, harness, generator and both e2e-p0 files: pass. Inline scripts and all JSON/JSON-LD blocks on both pages parse.
- technical-seo-audit: PASS. gsc guard --check --strict: Healthy, 0 conflicts. schema-pricing-parity: 0 errors, 2 pre-existing /pricing warnings.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 45/46, only E20 (Windows-only) fails.
- e2e-seo-master tiers 1-4: T1-18, T2-28, T4-05, T4-11 (benchmarks, exports, calculator, markdown) pass. Only failures are T1-28, T2-32, T3-18, T4-09, all ERR_CONNECTION_REFUSED on the :4173 dashboard (environment).

## Notes (non-blocking, for the owner follow-up)
1. The "Measured results" copy promises "the same 50 news and video tabs". The harness default list is 12 news/reference sites (no video sites), cycled to 50 tabs. For the owner run, pass a `--urls` file of 50 distinct news and video URLs, or adjust the copy when the results are filled in, so the published method matches the promise.
2. `testLabScore: '8/8'` / `test_lab_score` in the exports is intentionally left for P1-24 (not a measurement this action can change under TR-5).
