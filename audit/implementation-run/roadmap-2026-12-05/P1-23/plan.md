# P1-23 plan: Publish real measurements on /benchmarks or relabel it

LANE: /home/claude/wt/L4 (branch HEAD 14f7a67). All edits there only.

## Goal
No measured RAM, request or page-load figure exists anywhere (no `data/benchmarks/`, the harness has never been run). Real measurements need a run on a real machine with Chrome and a home connection (owner step, see below), and TR-5 forbids shipping the CSV/JSON columns until every row is harness-measured. So this action does the "until then" half now, honestly, and gets the harness ready so the owner can produce the exact data the action asks for (50 tabs, extension off/on, same day, RAM MB + requests blocked + page load ms per site, with date and Chrome version).

Expected status: **blocked** (relabel + harness prep done; measurement run is the owner step).

Findings closed or reduced:
- `benchmarks`: "Information Scent (Fail): Page title/H1 'Benchmarks' but no measured benchmark exists" (relabelled: section renamed "Rule inventory" + an explicit "Measured results: not published yet" section; full fix needs the owner run). Also benchmarks-AT1 (lede), AT2 (row label), AT3 (deleted row), AT5 (privacy row), AT6 (methodology lede), AT7 (caption), AT8 (feeds lede), AT9 (CSV card); "Keep Voice Consistent" ('We publish', 'our counts'); "Use Plain, Everyday Language" (:203 'Bundled C++'); deleteList "Native DNR Evaluation Stage" row; "Tables lack <caption> and th scope" (first table only).
- `tools__browser-ram-calculator`: TR-151 h1 'Live'; AT1 (h1, per tribunal wording), AT2 (lede), AT3 (result label), AT4 (delete the invented ad-calls tile), AT7 (em-dash methodology body); "Provide Helpful Microcopy at Friction Points (Fail): the only caveat is inside the methodology box below the results"; "Use Plain, Everyday Language" ('Unshielded', 'RTB Calls'); "Visibility of System Status" (aria-live); proofOfWork item 3 ("label every figure ... in the card itself").

## Guardrails (binding, quoted)
- TR-5: "Append new columns at the end of /benchmarks.csv and /api/benchmarks.json rows only; keep both URLs and all existing headers byte-identical. Ship only when the harness has produced measured values for every row; no blank, estimated or placeholder cells." -> **Do not touch the CSV/JSON payload block in server.js (lines ~4558-4678) in this action.** No measured data exists, so adding columns now would break TR-5.
- TR-7: "Keep 'benchmarks' and '36,019 static DNR rules' in the first 120 characters; keep the title, slug and canonical. Dataset distribution stays at the live /api/benchmarks.json and /benchmarks.csv until a harness JSON is published at a URL that returns 200." -> Do not change benchmarks.html `<title>`, meta/og/twitter descriptions (already compliant: "Sweepr DeepBlock v1.4.1 MV3 benchmarks: 36,019 static DNR rules, ..."), canonical, slug, or any JSON-LD on that page.
- TR-151: "'Live' is false for fixed estimates; removing one word keeps the keywords." -> calculator h1 becomes exactly `Browser RAM &amp; Tab Bloat Calculator`. Keep `<title>`, meta description, slug, canonical.
- ROLES rule 3: nothing to sitemap/IndexNow; no noindex changes.
- ROLES rule 5: keep `&src=ram_calculator`, `?plan=annual`, `?install=1` and all analytics.

## Explicitly NOT to change
- Calculator upsell box and CTA (`/order?plan=annual&amp;src=ram_calculator`, "Get Deepblock Pro (£29.99/yr)"), the "Block Ads, Trackers & Idle Tab Bloat Automatically" band, FAQs, `<option value="125|165|210">` values, slider range/ids (`ramTabCount`, `ramMixSelect`, `ramTabCountVal`, `ramUnprotectedVal`, `ramSavedVal`), select option labels. (CTA/trial-first and other copy belong to other actions; e2e-p0 tests pin the annual CTA.)
- benchmarks.html h1, badge, competitor matrix table content, screenshots/images/alt text, the "Chrome Task Manager: 41,924K Footprint" card title (it describes the screenshot), links, footer, nav.
- server.js `/api/benchmarks.json` `testLabScore: '8/8'` and CSV `test_lab_score` row: P0-8 deferred these "with P1-23/P1-24"; they describe the Test Lab, which P1-24 rebuilds into Blocking/Stealth scores. Leave for P1-24 (note it in exec.md).
- No edits to the 6 protected winners.

## Exact changes

### A. website/benchmarks.html (locate by quoted text)

A1. Hero lede `<p class="text-base sm:text-lg ...">` (currently starts `Objective, verifiable metrics for <strong>SWEEPR Deepblock v1.4.1</strong>` ... ends `Free Adblock Test Lab</a>.`). Replace the inner content with (critic final benchmarks-AT1):
`What is inside Sweepr DeepBlock v1.4.1, and how you can check it yourself. It runs on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review.`

A2. `<h2 id="engine-telemetry" ...>1. Manifest V3 Filter Engine &amp; Rule Inventory (v1.4.1)</h2>` -> `<h2 id="engine-telemetry" ...>1. Rule inventory (v1.4.1)</h2>` (keep id and classes).

A3. Paragraph under it: replace the opening words `Rule counts verified directly from the v1.4.1 extension rules directory across 5 enabled DNR rulesets (` with `Counted from the rules folder of the v1.4.1 extension: 5 enabled rulesets (`. Rest of the paragraph (file-name `<code>` list) unchanged.

A4. First table:
- Add as first child of that `<table>`: `<caption class="sr-only">What is inside Sweepr DeepBlock v1.4.1</caption>`
- Headers: `Component / Metric` -> `What`; `Verified Value (v1.4.1)` -> `Count (v1.4.1)`; `Verification Scope` -> `What it covers`. Add `scope="col"` to these three `<th>`.
- Row 1 label `Bundled C++ Static DNR Rules` -> `Built-in blocking rules`; value `36,019 native rules (5 rulesets)` -> `36,019 rules (5 rulesets)`. Third cell unchanged.
- Delete the whole `<tr>` whose label is `Native DNR Evaluation Stage` (value `Native C++ Stack (Pre-DOM)`).
- Privacy row: label `Privacy &amp; Telemetry Pledge` -> `What leaves your device`; value `Zero Browsing History Collected` -> `No browsing history`; third cell `All filtering, cookie rejection &amp; tab hibernation run 100% locally in-browser` -> `Filtering runs in your browser. The extension sends a random install ID, a few feature events with no URLs, and a Google sign-in check when it restores your licence. Full list in the <a href="/privacy" class="text-emerald-700 font-semibold underline">privacy policy</a>.` (critic final AT5).

A5. Insert a NEW section immediately after the closing `</section>` of the rule-inventory section and before `<section aria-labelledby="competitor-matrix"`:
```html
    <section aria-labelledby="measured-results" class="glass-card bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-4">
      <h2 id="measured-results" class="text-xl font-extrabold text-gray-900">2. Measured results: not published yet</h2>
      <p class="text-sm text-gray-700 leading-relaxed">The table above counts what is inside the extension. It does not measure speed or memory. I have not yet published measured memory use, blocked requests or page load times.</p>
      <p class="text-sm text-gray-700 leading-relaxed">Here is the test I will run. I open the same 50 news and video tabs in Chrome twice on the same day: once without Sweepr DeepBlock and once with it. For each site I record memory in MB, requests blocked and page load time in milliseconds. I will post the results here with the date, the Chrome version and the raw files.</p>
      <p class="text-sm text-gray-700 leading-relaxed">Until then, the figures in the <a href="/tools/browser-ram-calculator" class="text-emerald-700 font-semibold underline">RAM calculator</a> are estimates, not measurements.</p>
    </section>
```

A6. Renumber the following h2 text only (keep ids/classes):
- `2. Side-by-Side Architecture &amp; Pricing Matrix (2026)` -> `3. Side-by-Side Architecture &amp; Pricing Matrix (2026)`
- `3. Reproducible Test Methodology &amp; Real-World Scope` -> `4. How to check these numbers yourself`
- `4. Machine-Readable Audit Feeds, Dataset Exports &amp; Video Walkthrough` -> `5. Download the data`

A7. Methodology lede `We publish exact instructions so any developer or reviewer can verify our counts and runtime behavior in a clean browser profile without trusting marketing claims:` -> `Check my numbers yourself in a clean browser profile. The tab-sleep check takes at least 10 minutes.` (critic final AT6). Methodology cards unchanged.

A8. Screenshots section: h2 `Verified Browser Captures (v1.4.1)` -> `Browser captures (v1.4.1)`; sub-paragraph `Unaltered local captures from Chrome DevTools Network, Chrome Task Manager (Shift+Esc), and the live extension popup.` -> `Captures from Chrome DevTools Network, Chrome Task Manager (Shift+Esc) and the extension popup.`; Task Manager caption `Lightweight extension process memory measured in Chrome <code ...>Shift+Esc</code> Task Manager.` -> `The extension's own process in Chrome Task Manager (Shift+Esc).` (critic final AT7; drop the `<code>`).

A9. Feeds section: lede `Independent researchers, security auditors, and AI answer engines can verify ... and walkthrough page:` -> `Download the data:` (AT8). CSV card text `Raw spreadsheet export with 36,019 rules, 160 CMPs, and 229 stripped parameters.` -> `Rule counts, cookie-system count and prices, as a CSV file.` (AT9). JSON card text `Structured v1.4.1 engineering benchmark dataset for scripts and citations.` -> `The same counts as JSON, for scripts.` Card titles/hrefs unchanged.

### B. website/tools/browser-ram-calculator.html

B1. h1 `Live Browser RAM &amp; Tab Bloat Calculator` -> `Browser RAM &amp; Tab Bloat Calculator` (TR-151).
B2. Breadcrumb visible `<span class="text-gray-700 font-semibold">Live Browser RAM &amp; Tab Bloat Calculator</span>` -> drop `Live `; JSON-LD BreadcrumbList position 3 `"name":"Live Browser RAM & Tab Bloat Calculator"` -> `"name":"Browser RAM & Tab Bloat Calculator"` (generator builds this from h1, so it must match). No other JSON-LD change.
B3. Lede (`Adjust your open tab count ...idle background tabs.`) -> `Set your tab count and the kind of sites you keep open to get a rough memory estimate. The saving shown is a fixed guess until I publish measured test runs.` (critic final AT2).
B4. Results grid `<div class="grid grid-cols-1 sm:grid-cols-3 gap-4">` -> `<div class="grid grid-cols-1 sm:grid-cols-2 gap-4" aria-live="polite">`.
- Label `Estimated Unshielded RAM` -> `Memory your tabs use now (estimate)`.
- Label `Estimated RAM Reclaimed (v1.4.1)` -> `Memory Sweepr DeepBlock could free (estimate)`; initial text `2.22 GB Reclaimed` -> `2.22 GB`.
- Delete the third tile entirely (the `<div ...>` containing `Estimated Background Ad Calls / Hr` and `#ramAuctionsVal`) (critic final AT4: tabs x 140 is made up).
B5. Directly after the results grid's closing `</div>`, insert:
```html
        <p class="text-sm text-gray-700 leading-relaxed m-0">Estimate based on fixed guesses, not on your browser: 125, 165 or 210 MB a tab by site type, and 55% of that freed. I have not measured these yet. <a href="/benchmarks#measured-results" class="underline text-emerald-700 font-semibold">See how I will test it</a>.</p>
```
B6. Methodology callout: h2 `Estimation Methodology &amp; v1.4.1 Tab Tamer Mechanics` -> `How this estimate works`. Body div (starts `Estimates model Chromium’s multi-process ...`, contains an em-dash) -> 
`The first number is your tab count times a fixed MB figure for the site type you pick. The second is a fixed 55% of it. Real use depends on your computer, the sites and any video playing. Tab &amp; RAM Tamer uses Chrome's own tab discard to sleep a tab after 10 minutes unused. It skips the tab you are on, pinned tabs, tabs playing sound and sites you mark Keep Site Awake. Press Alt+Shift+Z to sleep tabs now. Desktop only.` (second half = critic final AT7; "Keep Site Awake" verified in extension/popup.js:383).
B7. Inline script `recalcBrowserRam`: delete `var auctions = tabs * 140;` and the `ramAuctionsVal` line; change the saved line to `... = (savedMb / 1024).toFixed(2) + ' GB';`. Keep everything else (ids, `tabs + ' Tabs'`, 0.55, DOMContentLoaded).

### C. scripts/build-interactive-tools.mjs (generator for the calculator; mirror B so a rebuild does not revert it)
In the `slug: 'browser-ram-calculator'` entry (~:111-197): `h1: 'Browser RAM & Tab Bloat Calculator'`; `lead:` = B3 text; in `renderToolInteractive` apply B4, B5, B7 identically; `renderCallout({ title: 'How this estimate works', bodyHtml: <B6 text, using &amp; for &> })`. Do NOT run the generator (it rewrites other tool pages). Leave `title`, `description`, `appName`, `faqs`, upsell and CTA unchanged.

### D. server.js: Accept: text/markdown body for /benchmarks (~:8503-8520, raw HTML parity)
- `'## Verified Benchmarks (v1.4.1)',` -> `'## Rule inventory (v1.4.1)',`
- After the `| Pricing & Devices | ... |` line and its following `'',`, insert:
  `'## Measured results',`, `'Not published yet. Measured memory (MB), requests blocked and page load time (ms) per site, extension off and on, will be added with the date and Chrome version.',`, `'',`
- Do not touch the CSV/JSON export block (TR-5) or the /ai-info branch.

### E. scripts/ram-benchmark-harness.mjs (prepare the measurement the action asks for; measures only, never invents)
E1. `parseArgs`: tabs cap `Math.min(40, ...)` -> `Math.min(50, ...)`; add flag `--per-site` (`o.perSite = true`). Update the usage comment accordingly (`[--tabs=50] ... [--per-site]`).
E2. In `main`, build the tab list by cycling when more tabs than URLs are asked: `const list = (opts.urls ? ...file... : DEFAULT_URLS); urls = Array.from({ length: Math.min(opts.tabs, opts.perSite ? list.length : opts.tabs) }, (_, i) => list[i % list.length]);` (per-site mode uses each unique URL once). So `--tabs=50` opens 50 tabs from the 12 default sites (or a 50-line `--urls` file).
E3. Page load time per tab: in `measureRun`, after the settle sleep and before memory read, for each `[sessionId, s]` of `perTab` run `cdp.send('Runtime.evaluate', { expression: "(() => { const n = performance.getEntriesByType('navigation')[0]; return n && n.loadEventEnd > 0 ? Math.round(n.loadEventEnd - n.startTime) : null; })()", returnByValue: true }, sessionId)` inside try/catch; store `s.loadMs = r?.result?.value ?? null`. Initialise `loadMs: null` in the perTab entry. Add `medianLoadMs` (median of non-null loadMs; null if none) to the run result.
E4. Summary per mode: add `medianLoadMs: median(non-null run.medianLoadMs)` (null if none). Harness CSV: append column `median_load_ms` at the END of the header and rows (`run,mode,tabs,total_private_mb,per_tab_mb,requests,blocked,median_load_ms`).
E5. `--per-site` mode: for each run r and each URL and each mode, call `measureRun(bin, mode, [url], opts)`; collect rows `{ site: url, run, mode, totalPrivateMb, requests: requestsTotal, blocked: requestsBlockedTotal, loadMs: medianLoadMs }`. Build `perSite` = one object per URL with medians across runs: `baselineMb, deepblockMb, baselineRequests, deepblockRequests, deepblockBlocked, baselineLoadMs, deepblockLoadMs`. Set `complete = perSite.every(row => Object.values(numeric fields).every(Number.isFinite))` (TR-5 gate: no blank cells). Write `ram-benchmark-per-site-<stamp>.json` (environment incl. `chromeVersion`, `generatedAt`, settings, `complete`, `perSite`, raw `rows`) and `.csv` with header `site,baseline_mb,deepblock_mb,baseline_requests,deepblock_requests,deepblock_blocked,baseline_load_ms,deepblock_load_ms`. Print a warning line if `complete` is false: `[RAM-BENCH] Incomplete: some sites have missing values. Do not publish (TR-5).`
E6. Header comment: add the two owner commands from the Owner steps section. `node --check` must pass.

### F. Tests that pin the deleted tile (update so they do not fail on the removed `#ramAuctionsVal`)
- tests/e2e-p0/tier2-boundaries.test.mjs T2-P0-7.2 (~:502-551): remove the `auctions` field from the evaluated object, the `rtbMatch` parse/assert, the `rtb` variable/assert, `rtb` in `results.push`, and the `curr.rtb > prev.rtb` monotonic assert. Keep all GB assertions.
- tests/e2e-p0/tier4-scenarios.test.mjs Scenario 2 (~:158-187): remove `auctions` field, the `rtb` parse and assert, `rtb` in the return, and `&& mid.rtb > low.rtb` from the comparison (message: '60 tabs must exceed 5 tabs on both memory figures'). Keep the CTA assertions.

## Tests to run
1. `node --check server.js && node --check scripts/ram-benchmark-harness.mjs && node --check scripts/build-interactive-tools.mjs && node --check tests/e2e-p0/tier2-boundaries.test.mjs && node --check tests/e2e-p0/tier4-scenarios.test.mjs`
2. Extract and `node --check` the inline `<script>` (non-JSON) block of website/tools/browser-ram-calculator.html; `JSON.parse` every `application/ld+json` block in both HTML files.
3. `node scripts/technical-seo-audit.mjs` (0 errors); `node scripts/schema-pricing-parity-audit.mjs` (0 errors); `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`.
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (T1-18, T2-28, T4-05, T4-11 cover these routes and the markdown negotiation).
6. If Chrome is available: `node --test tests/e2e-p0/tier2-boundaries.test.mjs tests/e2e-p0/tier4-scenarios.test.mjs` (else note skipped).
7. Targeted greps / node checks (all must hold):
   - `grep -c "Live Browser RAM" website/tools/browser-ram-calculator.html scripts/build-interactive-tools.mjs` = 0; `grep -c "ramAuctionsVal\|RTB Calls\|tabs \* 140" website/tools/browser-ram-calculator.html scripts/build-interactive-tools.mjs` = 0.
   - Calculator `<h1>` text = `Browser RAM & Tab Bloat Calculator`; `<title>` and meta description byte-identical to HEAD.
   - benchmarks.html: `<title>`, meta/og/twitter descriptions, canonical and the JSON-LD block byte-identical to HEAD (`git diff` shows no change on lines 7-39); first 120 chars of meta contain "benchmarks" and "36,019 static DNR rules".
   - `grep -c "Bundled C++\|Native DNR Evaluation\|Verified Value\|Verified Browser Captures\|We publish\|Unaltered" website/benchmarks.html` = 0; `grep -c 'id="measured-results"' website/benchmarks.html` = 1; h2 numbering 1..5 in order.
   - With the server running: `curl -s localhost:<port>/api/benchmarks.csv` and `/api/benchmarks.json` identical to a baseline from HEAD apart from `generatedAt` (use a throwaway worktree for the baseline, never git stash); `curl -s -H 'Accept: text/markdown' .../benchmarks` contains `## Rule inventory` and `## Measured results`.
   - No em-dash (U+2014) in any added copy; FKGL of new benchmarks section A5 and calculator B3/B5/B6 copy <= 8 (use computeFkglFromHtml from tests/e2e-seo-master/lib/master-harness.mjs or a quick count).
   - `git diff --stat` touches only: website/benchmarks.html, website/tools/browser-ram-calculator.html, scripts/build-interactive-tools.mjs, scripts/ram-benchmark-harness.mjs, server.js, tests/e2e-p0/tier2-boundaries.test.mjs, tests/e2e-p0/tier4-scenarios.test.mjs (7 files). Discard data/ side effects before review.

## Owner steps (remaining, blocks "done")
1. On a real machine with Chrome (plugged in, other heavy apps closed), same day, run from the repo root:
   - `node scripts/ram-benchmark-harness.mjs --tabs=50 --runs=3 --settle=40`
   - `node scripts/ram-benchmark-harness.mjs --per-site --runs=3 --settle=25`
   Review the outputs in `data/benchmarks/` (the per-site file must print no "Incomplete" warning), then commit them.
2. Then a follow-up change (planner/executor can do it once the files exist): fill the "/benchmarks 2. Measured results" section from the per-site file (date, Chrome version, links to raw files); append the measured fields at the END of /api/benchmarks.json and /benchmarks.csv per TR-5 (existing header and rows byte-identical; note the CSV is long-format `metric,value,unit,notes`, so confirm with the tribunal whether "append columns" means appending new metric rows after the existing ones or publishing a separate per-site CSV); replace the calculator's 125/165/210 and 0.55 with the measured constants and change the B5 source line to cite the run; point the Dataset distribution at a harness JSON only once that URL returns 200 (TR-7).
3. (With P1-24) change `testLabScore` / `test_lab_score` in the JSON/CSV and geo-benchmark-feed.json.

## Grade outlook (conservative)
- `benchmarks` (D): stays **D**. Copy and honesty improve (AT1-AT9 except AT4 already fixed, voice, plain language, rule-inventory relabel), but the page still has no measured data, the 390px table overflow (P1-22), unsourced rival cells and the Test Lab 8/8 in the CSV. List resolved issues only.
- `tools__browser-ram-calculator` (D): stays **D**. 'Live' gone, figures labelled as guesses in the cards, invented ad-calls tile removed, but the constants are still uncalibrated, the CTA still skips the trial (Fogg), no number input (Postel), sticky bar covers results on mobile, 16px slider (Fitts).
