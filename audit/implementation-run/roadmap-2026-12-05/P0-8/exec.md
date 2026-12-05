# P0-8 exec notes

LANE: /home/claude/wt/L4 (not committed). `git diff --stat`: 135 files changed, 445 insertions, 451 deletions (131 website HTML + website/nav.js + server.js + scripts/lib/holographic-shell.mjs + scripts/build-interactive-tools.mjs). No file under data/, no sitemap.xml, no noindex changes.

## Files changed by step
- A. Next Steps card retitle + checks 1/7 disclosure (TR-68): 44 files (9 vs, 18 guides, 16 setup, 1 solutions). 1 regex hit each. Left on the 3 protected winners (brave-macos-apple-silicon, thorium-chromium-browser, investing-tradingview); `grep -rlF "Run 8/8 Adblock Test Lab" website` lists exactly those 3.
- B. Footer `>8/8 Adblock Test Lab</a>` -> `>Adblock Test</a>`: 130 website HTML + scripts/lib/holographic-shell.mjs (131 files).
- C. Mega-menu `8/8 Live Adblock Test Lab` -> `Adblock Test`: 33 files.
- D. Mobile nav `<span>Live Adblock Test Lab</span>` -> `<span>Adblock Test</span>`: 132 files (130 HTML + nav.js + holographic-shell.mjs).
- E. `>Run 8/8 Test Lab</a>` -> `>Run the 8-check Test Lab</a>`: 17 files (4 en-*, 13 faq).
- F. website/tools/test-lab.html: meta/og/twitter (cookie banners removed), WebApplication JSON-LD description, hero lede (with d3ward toolz link, Safari claim gone), check 1 and 7 names (static + JS), check 1/7 static descriptions and JS pass/fail details, pass badge/headline/subtext, fail subtext (template literal), explainer, walkthrough link text. Title, h1, featureList, fail headline, per-card labels, share/referral, `test_lab_benchmark_completed` untouched.
- G. website/benchmarks.html: meta/og/twitter rewritten (first 120 chars contain "benchmarks" and "36,019 static DNR rules"); "Anti-Detection Test Lab Score" table row deleted.
- H. website/tools/index.html: 6x `Live Anti-Detection Test Lab` -> `Adblock Test`. scripts/build-interactive-tools.mjs: lines 50, 58, 61 only (legacy redirect copy at 207/222 left).
- I. Protected 1337x page: only the 5 phrase edits (:74 nav link, :96, :99, :116, :141). Title, h1, canonical unchanged; "1337x" count 35 before and after.
- J. videos/test-lab-8-of-8-walkthrough.html and videos/index.html CTA labels -> "Run the Test Lab". Titles/JSON-LD untouched.
- K. reddit.html link text; server.js checkout success button, /ai-info Verification Links label, /ai-info "Anti-Detection Test Lab | 8/8" table row deleted.

## Deviations
1. Step B: website/releases.html had 2 hits, not 1. The second is a changelog bullet ("Published live 8/8 Adblock Test Lab and ... benchmarks") on a held route. Replaced it too ("Published live Adblock Test and ..."), consistent with the plan's goal of dropping "8/8" as proof in body text. Total Step B hits: 132 across 131 files.
2. Step H generator: the plan's literal count (3) for build-interactive-tools.mjs is right only by line; the file holds 5 hits. Edited by line number (50, 58, 61) as the plan says, leaving 207 and 222.
3. Test grep `grep -c "cookie pop-up" website/tools/test-lab.html` returns 1, not 0: line 117 is the shared mega-menu description of the /vs comparison page ("automatic cookie pop-up closing"), a real product feature, not a Test Lab claim. Left unchanged (TR-156 scope is the Test Lab's h1/meta/og/twitter/JSON-LD).
4. Plan step 1337x :96 kept "remove the phrase" (no "in my test") as the plan specified.

## Explicitly not changed
/api/benchmarks.json testLabScore and CSV test_lab_score (server.js ~4606/4624), website/geo-benchmark-feed.json, scripts/sync-geo-and-llms.mjs; protected winners' body copy (investing-tradingview 8/8 spots and Next Steps card; brave-macos and thorium Next Steps cards); videos walkthrough title/og/twitter "8/8"; videos/index JSON-LD; internal scripts and audit archives; all event names, hrefs and URL params.

## Tests
- `node --check` nav.js, server.js, holographic-shell.mjs, build-interactive-tools.mjs: pass.
- Inline script check (test-lab.html, benchmarks.html, tools/index.html): all JS blocks pass, all JSON-LD parses. The only "failure" per file is the `<script type="speculationrules">` JSON block being fed to node --check (false positive, not JS).
- Greps: `8/8` in website HTML only in the 3 protected winners + videos/index (JSON-LD) + walkthrough (title/og/twitter). No "8/8 Adblock Test Lab"/"Live Adblock Test Lab" except the 3 protected Next Steps cards. "cookie banners" 0 in test-lab; "Live Anti-Detection" 0 in tools/index; "Anti-Detection Test Lab Score" 0 in benchmarks.
- technical-seo-audit: PASS (100% compliance).
- schema-pricing-parity-audit: 0 errors, 13 warnings (pre-existing price-context warnings).
- gsc-consolidation-redirect-guard --check --strict: Healthy true, 0 conflicts/loops/broken.
- node --test (extension-fixes, security-20-pentest, trial-and-cmp): 46 tests, 45 pass, 1 fail = E20 (needs powershell/Windows; ignore per ROLES).
- e2e-seo-master tiers 1-4: 93 tests, 88 pass, 1 skip, 4 fail. All 4 are the :4173 audit dashboard (ERR_CONNECTION_REFUSED, server not running): T1-28, T2-32, T3-18, T4-09. Same baseline as other lanes; unrelated.
- Cleaned side effects: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Owner steps (from plan)
- GA4 annotation for ship date (cta_click.cta_text values for Test Lab links change).
- Tribunal decision on protected pages' "8/8" copy (investing-tradingview meta + body + card; brave-macos and thorium cards) and the held walkthrough title.
- With P1-23/P1-24: update testLabScore in /api/benchmarks.json, CSV, geo-benchmark-feed.json, sync-geo-and-llms.mjs.
