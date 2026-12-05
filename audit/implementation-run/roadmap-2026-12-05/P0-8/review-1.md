# P0-8 review 1

Verdict: APPROVED (no blocking issues; 4 non-blocking notes for later actions).

## What I checked
- `git -C /home/claude/wt/L4 diff`: 135 files (131 website HTML, nav.js, server.js, scripts/lib/holographic-shell.mjs, scripts/build-interactive-tools.mjs), 445+/451-. Nothing under data/, no sitemap.xml, no robots/noindex lines touched.
- Sampled: tools/test-lab.html (full diff), benchmarks.html, tools/index.html, server.js, nav.js, holographic-shell.mjs, build-interactive-tools.mjs, releases.html, reddit.html, videos/index.html, videos/test-lab-8-of-8-walkthrough.html, vs/total-adblock.html, guides/index.html, and the diffs of all 6 protected winners.
- Copy matches the critic-approved finals: test-lab AT2 (plus the action's "8 of 8" wording), AT3, AT6, AT7, AT8; vs-AT15 card (TR-68); walkthrough AT4 ("Run the Test Lab"); benchmarks AT4 (row removed). No em-dashes or hype words added; brand spelled "Sweepr DeepBlock" in all new strings; the test-lab result strings no longer mix "SWEEPR Deepblock".
- `passedTotal` is in scope where the new AT8 template literal uses it (test-lab.html:624 defines, :639 uses). `test_lab_benchmark_completed` and its params unchanged (TR-153). All hrefs and URL params unchanged.

## Protected winners (slug / title / h1 / primary keyword)
- brave-macos-apple-silicon, thorium-chromium-browser, fandom-game-wikis-reduce-browser-ram-usage, geeksforgeeks-dev-portals-block-video-ads, investing-tradingview-charts-filter-ai-slop-and-scams: only the shared mobile-nav and footer link labels changed (template chrome). No title, h1, meta, canonical or body line in the diff. Their body "8/8" copy and Next Steps cards were left alone, correctly.
- 1337x-torrent-indexer-block-video-ads: title, h1, canonical untouched; "1337x" count 24 before and after; the comparison table and every sentence kept. Edits are the three TR-122 phrases (:96, :116, :141), the TR-120 closed-list '8/8' item at :99, and the page's own header/footer link labels.

## The two deviations
1. 1337x :96 "0 Video Ads (8/8 Anti-Detection)" -> "0 Video Ads" instead of the action's "0 video ads in my test". Agree. There is no recorded 1337x test on file (P1-23 not run), so "in my test" would assert evidence that does not exist; hard rule 1 wins and TR-122 explicitly allows "remove or reword".
2. releases.html second hit (changelog bullet "Published live 8/8 Adblock Test Lab") relabelled to "Adblock Test". Agree. Held route (noindex kept), link text only, the history it records (the Test Lab was published) stays true, and it keeps one tool name. The build-interactive-tools.mjs line-scoped edit (207/222 legacy redirect copy left) is also fine.

## Tests (run by me)
- node --check: nav.js, server.js, holographic-shell.mjs, build-interactive-tools.mjs pass. Inline scripts of test-lab, benchmarks, tools/index and 1337x: all JS blocks pass `node --check`, all JSON-LD parses.
- technical-seo-audit: PASS (100%). schema-pricing-parity: 0 errors, 13 pre-existing warnings. gsc-consolidation-redirect-guard --check --strict: Healthy true, 0 conflicts/loops/broken.
- node --test (3 suites): 46 tests, 45 pass, 1 fail = E20 (Windows/powershell only; ignored per ROLES).
- e2e-seo-master tiers 1-4: only the 4 known :4173 dashboard failures (T1-28, T2-32, T3-18, T4-09, ERR_CONNECTION_REFUSED); same as baseline.
- Leftover grep: "8/8" in website HTML only on the 3 protected winners, videos/index JSON-LD and the held walkthrough title/og/twitter (all documented as out of scope). server.js /api/benchmarks.json and CSV `testLabScore` kept for Dataset stability (TR-7), documented.

## Non-blocking notes (no change needed for P0-8)
1. 1337x :99 "Live 8/8 Anti-Detection Verification:" -> "Anti-Detection Check:" changes two words besides '8/8'. Still inside TR-120's closed-list intent and word-count limit (about 2 words of 1084), and removes a self-certifying "Verification"; acceptable, but note it in the owner's attribution log for the 1337x rank watch.
2. 16 setup pages still say "verify ... at Live Anti-Detection Test Lab" (e.g. setup/google-chrome-manifest-v3.html:225 "Verify network, cookie, and tracker rules at Live Anti-Detection Test Lab"), and ~20 guide/setup pages say "Tested against live ad scripts, cookie pop-ups ... Run the 8-point adblock test lab". No "8/8", so outside this action, but the tool name is now inconsistent with the chrome ("Adblock Test") and "cookie" implies a check that does not exist (same issue as TR-156). Hand to P1-24 / a TR-148 naming follow-up.
3. holographic-shell.mjs:60 desktop nav label is still "Free Adblock Test Lab" (no "8/8"; fine for now, same naming follow-up).
4. test-lab hero lede link to d3ward opens in a new tab with no visual/aria hint. Minor accessibility nit for the P1-24 rebuild.
