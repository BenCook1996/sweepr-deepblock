# P0-8 plan: Stop presenting the Test Lab "8/8" as neutral proof

LANE worktree: `/home/claude/wt/L4` (branch head 06b06da, P0-7 already committed). All paths below are relative to it.

## 1. Goal and findings closed

The Test Lab only reaches 8 of 8 when Sweepr DeepBlock is installed: checks 1 and 7 need `document.documentElement.dataset.sweeprExtensionActive === '1'` (website/tools/test-lab.html, check 1 `protectedByShield` and check 7 `extActive`). The site cites "8/8" as if it were neutral proof in nav, footer, Next Steps cards, the benchmarks meta and table, and the protected 1337x page. This action reframes it as the site's own test and discloses checks 1 and 7.

Findings closed (page slug: issue label):
- tools__test-lab: grade F rationale ("cannot be passed by a real ad blocker ... meta promises a cookie-banner check that does not exist"); aiTells tools__test-lab-AT2 (hero lede), AT3 (check 1 name), AT6 (check 7 name), AT7 (pass headline), AT8 (fail subtext); TR-156 (cookie banners in meta/og/twitter/JSON-LD).
- vs, vs__adblock-plus, vs__adguard-extension, vs__brave-shields, vs__ghostery-privacy-ad-blocker, vs__pie-adblock, vs__total-adblock, vs__ublock-origin-lite, vs__windscribe-robert-adblock: aiTells "Run 8/8 Adblock Test Lab" Next Steps card (vs-AT15, vs__adblock-plus-AT15, vs__adguard-extension-AT14, vs__brave-shields-AT14, vs__ghostery-privacy-ad-blocker-AT13, vs__pie-adblock-AT15, vs__total-adblock-AT16, vs__ublock-origin-lite-AT12, vs__windscribe-robert-adblock-AT14); TR-68.
- benchmarks: benchmarks-AT4 (table row "Anti-Detection Test Lab Score / 8 / 8 Checks Passed"); TR-7 (meta "Verified" and "8/8 Test Lab score").
- tools: TR-148 (meta "Live Anti-Detection Test Lab" -> "Adblock Test").
- solutions__1337x-torrent-indexer-block-video-ads: TR-122 ("8/8" phrases at :96, :116, :141), TR-120 closed list item "'8/8'" (covers :99).
- videos__test-lab-8-of-8-walkthrough: AT4 (CTA "Run 8/8 Live Test Lab"); videos hub CTA (same label).
- Site-wide chrome: footer "8/8 Adblock Test Lab", desktop mega-menu "8/8 Live Adblock Test Lab", mobile nav "Live Adblock Test Lab" -> one name "Adblock Test" (action fix + TR-148 "use 'Adblock Test' as the tool name consistently").

## 2. Exact changes

Do the steps in this order. Use a small node script (read file, `split/join` or a regex with an exact match count, write file) for the template-wide steps and print the per-file hit count; abort if a count differs from the numbers given.

### Step A. Next Steps card (TR-68), 44 files

Search (regex, multiline), in each file listed below:
```
Run 8/8 Adblock Test Lab &rarr;</div>\n(\s*)<p class="text-gray-600 m-0 leading-relaxed">[^<]*</p>
```
Replace with:
```
Run the 8-check Test Lab &rarr;</div>\n$1<p class="text-gray-600 m-0 leading-relaxed">Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.</p>
```
Exactly 1 hit per file. Three `<p>` variants exist ("Test if ads and trackers leak in your browser right now." x42, plus one-offs in vs/total-adblock.html and vs/ublock-origin-lite.html); the regex covers all. Keep the `<a href="/tools/test-lab" ...>` wrapper, its classes and the "1. Verify Now" eyebrow unchanged. "d3ward toolz" stays plain text (the card is already an `<a>`; no nested link).

Files (44):
- vs (9): vs/index.html, vs/adblock-plus.html, vs/adguard-extension.html, vs/brave-shields.html, vs/ghostery-privacy-ad-blocker.html, vs/pie-adblock.html, vs/total-adblock.html, vs/ublock-origin-lite.html, vs/windscribe-robert-adblock.html
- guides (18): guides/index.html, guides/how-to-automatically-reject-cookie-banners-uk.html, guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html, guides/how-to-block-sponsored-ads-on-google-search-2026.html, guides/how-to-block-sponsored-ads-on-yahoo-finance.html, guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html, guides/how-to-block-tab-freeze-crypto-miner-scripts.html, guides/how-to-block-twitch-midroll-commercials-without-black-screen.html, guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html, guides/how-to-bypass-anti-adblock-inspect-element-blockers.html, guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html, guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html, guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html, guides/how-to-stop-facebook-meta-pixel-tracking.html, guides/how-to-stop-fake-robot-captcha-verification-popups.html, guides/how-to-stop-malvertising-popunders-and-redirects.html, guides/how-to-stop-temu-shein-scam-popups-and-tracking.html, guides/strip-utm-fbclid-gclid-tracking-links.html
- setup (16): setup/index.html, setup/arc-browser-windows-mac.html, setup/brave-browser-deepstealth.html, setup/chromium-linux-ubuntu.html, setup/floorp-browser-firefox-fork.html, setup/google-chrome-manifest-v3.html, setup/kiwi-browser-android.html, setup/librewolf-hardened-firefox.html, setup/microsoft-edge-windows-11.html, setup/mozilla-firefox-desktop-android.html, setup/opera-gx-gaming-browser.html, setup/orion-browser-macos-ios.html, setup/ungoogled-chromium-mv3.html, setup/vivaldi-power-user-browser.html, setup/waterfox-privacy-browser.html, setup/zen-browser-privacy-tabs.html
- solutions (1): solutions/crunchyroll-anime-streams-block-video-ads.html

(all under `website/`). The non-vs pages carry the identical card; applying the TR-68-approved copy there keeps one honest label site-wide. None of them are protected winners.

DO NOT change the card on the 3 protected winners that carry it: website/setup/brave-macos-apple-silicon.html, website/setup/thorium-chromium-browser.html, website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html (body copy on protected pages, no tribunal ruling for it). After Step A, `grep -rlF "Run 8/8 Adblock Test Lab" website` must list exactly those 3 files.

### Step B. Footer link label, 130 HTML files + 1 template

Search (literal): `>8/8 Adblock Test Lab</a>` -> replace `>Adblock Test</a>`.
- 130 files under website/ (1 hit each; `grep -rlF '>8/8 Adblock Test Lab</a>' website | wc -l` = 130 before, 0 after). This includes the footers of the protected winners (template chrome, not body copy).
- scripts/lib/holographic-shell.mjs (1 hit, footer template at about :792) so rebuilt pages keep the new label.
Title Case "Adblock Test" matches the other footer links ("Block YouTube Ads", "RAM Calculator") and TR-148's tool name.

### Step C. Desktop mega-menu label, 33 files

Search (literal): `<span class="text-sm font-bold text-gray-900">8/8 Live Adblock Test Lab</span>` -> `<span class="text-sm font-bold text-gray-900">Adblock Test</span>`.
Files (33, all under website/): ai-info.html, deals.html, en-au/index.html, en-ca/index.html, en-ie/index.html, en-nz/index.html, the 13 faq/*.html (14-day-refund-policy, does-sweepr-deepblock-track-browsing-history, does-sweepr-deepblock-work-on-firefox, does-sweepr-deepblock-work-on-youtube, how-229-url-tracker-stripping-works, how-auto-reject-cookie-popups-works, how-many-devices-one-license, how-to-cancel-sweepr-deepblock, index, is-safari-supported-yet, is-sweepr-deepblock-free, sweepr-deepblock-vs-ublock-origin-lite, what-is-total-tab-and-ram-tamer), pricing.html, privacy.html, reddit.html, refund.html, releases.html, support.html, uninstall.html, videos/auto-reject-cookie-banners.html, videos/block-youtube-ads-chrome-mv3.html, videos/index.html, videos/tab-ram-tamer-demo.html, videos/test-lab-8-of-8-walkthrough.html, videos/total-adblock-cancel-comparison.html, welcome.html. Keep the "Free Tool" pill and the description line.

### Step D. Mobile nav label (nav.js + template + static copies)

Search (literal): `<span>Live Adblock Test Lab</span>` -> `<span>Adblock Test</span>`.
- website/nav.js (1 hit, about :292)
- scripts/lib/holographic-shell.mjs (1 hit, about :575)
- 130 static HTML files under website/ (1 hit each). Before: `grep -rlF '<span>Live Adblock Test Lab</span>' website scripts | wc -l` = 132; after: 0.
Do not touch any other nav.js logic (TR-147/TR-152 nav.js:487-489 edit belongs to a different action).

### Step E. "Run 8/8 Test Lab" buttons, 17 files

Search (literal): `>Run 8/8 Test Lab</a>` -> `>Run the 8-check Test Lab</a>`.
Files (17): website/en-au/index.html, en-ca/index.html, en-ie/index.html, en-nz/index.html, and the 13 website/faq/*.html listed in Step C. Classes and href unchanged.

### Step F. website/tools/test-lab.html (non-protected, not in sitemap gate list)

1. Meta, og and twitter descriptions (3 lines near :13, :27, :35). TR-156: remove "cookie banners".
   - Current: `Run a free 0 to 100 adblock test in seconds. Check if your ad blocker stops YouTube video ads, tracking beacons, cookie banners, and anti-adblock walls.`
   - New: `Run a free 0 to 100 adblock test in seconds. Check if your ad blocker stops YouTube video ads, tracking beacons and anti-adblock walls.`
2. JSON-LD (line ~39) `"description"` value:
   - Current: `Free interactive 0 to 100 adblock test that benchmarks extensions against 8 live ad, tracker, cookie pop-up, and anti-adblock detection checks.`
   - New: `Free 0 to 100 adblock test with 8 checks for ads, trackers and anti-adblock detection. Checks 1 and 7 need Sweepr DeepBlock installed.`
   Do not touch the SoftwareApplication `featureList` (it lists real product features, including cookie auto-rejection).
3. h1 (~:182) "Free Adblock Test &amp; Tracker Leak Check (0 to 100 Score)": UNCHANGED (TR-156: keep "Free Adblock Test" and "Tracker"; it has no "cookie banners"). Do not apply AT1 (it drops "Tracker"). Title, og:title, twitter:title unchanged.
4. Hero lede (~:185), AT2 final merged with the action's wording:
   - Current: `Run 8 live checks on your browser now. Works on Chrome, Edge, Firefox, Safari, Brave, and Opera. See if video ads, trackers, and pop-ups stay blocked.`
   - New: `8 checks on whether sites can detect your ad blocker. Checks 1 and 7 also look for Sweepr DeepBlock itself, so other blockers cannot score 8 of 8 here. For a neutral test, use <a href="https://d3ward.github.io/toolz/adblock.html" class="text-emerald-700 font-semibold hover:underline" rel="noopener" target="_blank">d3ward toolz</a>.`
   (This also removes the false "Safari" claim.)
5. Check 1 name, AT3 final `1. Ad script faked, Sweepr DeepBlock on`: replace in the static card `<span>1. Instant Ad Script Blocker</span>` (~:239) and the JS `name: '1. Instant Ad Script Blocker',` (~:437). Check 1 detail strings (~:452-453):
   - pass `'Stops heavy advertising scripts before they can load or slow down your web page.'` -> `'Sweepr DeepBlock is on, and the page saw a normal ad script.'`
   - fail `'Ad script loaded unblocked. Install and activate Sweepr DeepBlock Pro.'` -> `'This check only passes with Sweepr DeepBlock on, because it looks for Sweepr DeepBlock itself.'`
6. Check 7 name, AT6 final `7. Sweepr DeepBlock is active on this page`: replace static `<span>7. YouTube Ad Skipper &amp; Feed Cleaner</span>` and JS `name: '7. YouTube Ad Skipper & Feed Cleaner',` (~:603). Static card description below it (`Checks automatic video ad muting, fast skip, and clean playback on HTML5 players.`) -> `Checks that Sweepr DeepBlock is on and the page sees a normal video ad script.` JS detail (~:606-607):
   - pass `'Automatically mutes and skips YouTube video ads in a split second without pausing your video.'` -> `'Sweepr DeepBlock is on, and the page sees a normal video ad script.'`
   - fail `'Install and activate SWEEPR Deepblock Pro to enable live YouTube ad skipping.'` -> `'Sweepr DeepBlock is not on in this browser. This check only passes with it installed.'`
   Static check 1 description (`Checks if ad scripts like Google AdSense load or get blocked first.`) -> `Checks that Sweepr DeepBlock is on and the page sees a normal ad script.`
7. Result copy (~:631-639), AT7 and AT8 finals:
   - `badge.textContent = '✓ 100% PROTECTED (8/8 PASSED)';` -> `badge.textContent = '8 of 8 checks passed';`
   - `'100% Protected: All 8 Checks Passed!'` -> `'All 8 checks passed. Sweepr DeepBlock is on, and this page could not detect it.'`
   - pass subtext `'Your browser is protected against video ads, banner ads, hidden trackers, and annoying pop-up walls.'` -> `'Checks 1 and 7 look for Sweepr DeepBlock itself. For a neutral test of any blocker, use d3ward toolz.'`
   - fail subtext `'Install or activate SWEEPR Deepblock Pro to pass all 8 live protection checks.'` -> template literal `` `${passedTotal} of 8 checks passed. Checks 1 and 7 only pass with Sweepr DeepBlock installed. If other checks fail, run one blocker at a time.` ``
   - Leave the fail headline (`${passedTotal} / ${results.length} Checks Passed: Protection Incomplete`), the `passCount`/`scorePercentBadge` logic, the badge classes and the per-card "✓ PROTECTED / ✗ NEEDS ATTENTION" labels for P0-25 / P1-24.
   - KEEP `window.sweeprTrackEvent('test_lab_benchmark_completed', {...})` byte-identical (TR-153).
8. Explainer (~:350):
   - Current: `A <strong>100/100 (8/8)</strong> score shows <strong>Sweepr DeepBlock v1.4.1</strong> blocks ads, trackers, bait boxes, video ads, and pop-up walls in your browser.`
   - New: `A score of 100 means all 8 checks passed: <strong>Sweepr DeepBlock v1.4.1</strong> is on, and this page could not detect it. Checks 1 and 7 look for Sweepr DeepBlock itself, so other blockers cannot score 100 here.`
9. Troubleshooting link text (~:359): `8/8 Test Lab Video Walkthrough` -> `Test Lab walkthrough` (href unchanged).
10. Footer and mobile nav labels are covered by Steps B and D.
Leave untouched here (other actions): eyebrow "Live 8-Point Adblock Test (0 to 100 Score)", share-card `?score=100&blocked=8&ref=verified` image and referral section (P0-25, P1-24), check 2-6 and 8 names (P1-24 rebuild).

### Step G. website/benchmarks.html (TR-7, benchmarks-AT4)

1. Meta, og and twitter descriptions (:11, :27, :35):
   - Current: `Verified SWEEPR Deepblock v1.4.1 MV3 benchmarks: 36,019 static DNR rules, 100 OTA rules, 8/8 Test Lab score, 160 CMP auto-reject, and 7-day free Pro trial.`
   - New: `Sweepr DeepBlock v1.4.1 MV3 benchmarks: 36,019 static DNR rules, 100 OTA rules, 160 CMP auto-reject, and a 7-day free Pro trial.`
   ("benchmarks" and "36,019 static DNR rules" both sit inside the first 120 characters.) Title, slug, canonical and the Dataset JSON-LD (distribution URLs) unchanged.
2. Delete the whole table row (~:227-231):
```
            <tr>
              <td class="py-3 px-4 font-semibold text-gray-900">Anti-Detection Test Lab Score</td>
              <td class="py-3 px-4 font-bold text-emerald-700">8 / 8 Checks Passed</td>
              <td class="py-3 px-4">Public live browser test at <a href="/tools/test-lab" class="text-emerald-700 underline">sweeprdeepblock.com/test-lab</a></td>
            </tr>
```
3. Footer and mobile nav labels: Steps B and D. Do NOT touch the Safari text (P0-12) or the "Verified Value" column header / "Verified Browser Captures" h2 (P1-23 / P0-10).

### Step H. website/tools/index.html (TR-148) + its generator

Replace every `Live Anti-Detection Test Lab` with `Adblock Test` (6 hits: meta :15, og :25, twitter :30, JSON-LD :36, FAQ answer :229, FAQ question :232). New meta reads: `Run client-side browser diagnostics: estimate Chromium tab RAM bloat, launch the Adblock Test, and verify v1.4.1 MV3 rules.` ("RAM" and "v1.4.1 MV3" kept, per TR-148.)
Mirror in scripts/build-interactive-tools.mjs at :50 (description), :58 (FAQ answer) and :61 (FAQ question): `Live Anti-Detection Test Lab` -> `Adblock Test` (3 hits). Leave :207 and :222 (legacy redirect page copy, not on /tools).

### Step I. Protected 1337x page website/solutions/1337x-torrent-indexer-block-video-ads.html (TR-122, TR-120)

Phrase-only edits; keep every sentence, the comparison table, "1337x" mentions, title, h1, canonical.
1. :96 `0 Video Ads (8/8 Anti-Detection) — verified at` -> `0 Video Ads — verified at` (remove only the "(8/8 Anti-Detection)" phrase; the em-dash, "verified" and "native C++ DNR" belong to P0-17/TR-123 and P0-27).
   DEVIATION from the action's fix text ("0 video ads in my test"): there is no recorded test of 1337x on file (P1-23 harness not run), so "in my test" would claim a test that is not evidenced. Hard rule 1 wins. Removing the phrase is allowed by TR-122 ("remove or reword").
2. :116 `<td ...>0 Video Ads (8/8 Anti-Detection)</td>` -> `<td ...>0 Video Ads</td>` (style attribute unchanged).
3. :141 link text `8/8 Live Test Lab` -> `8-check Test Lab` (rest of the sentence unchanged).
4. :99 `<strong>Live 8/8 Anti-Detection Verification:</strong>` -> `<strong>Anti-Detection Check:</strong>` (TR-120 closed list allows '8/8' corrections; rest of the bullet unchanged).
5. :74 header nav link text `8/8 Test Lab` -> `Adblock Test` (chrome). :307 footer covered by Step B.
Word count now 1084 (tags stripped); the edits remove about 8 words (<1%), within TR-120's +/-5%.

### Step J. Videos (held routes; content edits only, noindex and sitemap untouched)

- website/videos/test-lab-8-of-8-walkthrough.html :150 `Run 8/8 Live Test Lab &rarr;` -> `Run the Test Lab &rarr;` (AT4 final). Leave title/og:title/twitter:title "Free Adblock Test Lab 8/8 Walkthrough" (title change needs a tribunal ruling; page is held/noindex) and the intro/transcript (P0-11 owns the "not recorded" rewrite).
- website/videos/index.html :182 `Run 8/8 Live Test Lab` -> `Run the Test Lab`. Leave the JSON-LD VideoObject (P0-11 deletes it) and the button classes (TR-62 swap is separate).

### Step K. Other body mentions (non-protected)

- website/reddit.html :200 link text `8/8 Test Lab` -> `8-check Test Lab`.
- server.js :3215 (checkout success page) `Run 8/8 Test Lab &rarr;` -> `Run the 8-check Test Lab &rarr;`.
- server.js /ai-info markdown (~:8478) `'- **Verification Links:** [8/8 Test Lab](https://sweeprdeepblock.com/tools/test-lab) | ...'` -> `[Adblock Test](https://sweeprdeepblock.com/tools/test-lab)`; delete the row `'| Anti-Detection Test Lab | 8/8 checks passed | https://sweeprdeepblock.com/tools/test-lab |',` (~:8493), mirroring the /benchmarks table row removal.

### Explicitly NOT changed (log in exec.md)
- server.js /api/benchmarks.json `testLabScore: '8/8'` (~:4606) and CSV row `test_lab_score` (~:4624), website/geo-benchmark-feed.json `"testLabScore": "8/8 (100%)"` and scripts/sync-geo-and-llms.mjs:322: machine-readable Dataset distribution files; TR-7/TR-5 keep them stable until P1-23/P1-24 change the test. Owner follow-up below.
- Protected winners' body copy: investing-tradingview (meta "Passes 8/8 MV3 anti-detection checks", :190, :211, :225, :241, :297, Next Steps card), brave-macos-apple-silicon and thorium-chromium-browser Next Steps cards. No ruling covers them.
- Internal scripts (scripts/funnel-cro-analyzer.mjs, scripts/log-seo-changes-to-crm.mjs) and audit/ archives.
- Analytics: event names `cta_click`, `select_item`, `test_lab_benchmark_completed`, all hrefs and URL params unchanged. Note: `cta_click.cta_text` values for /tools/test-lab links change with the labels.

## 3. Guardrails honoured (quoted)
- TR-68: "Approve the Test Lab card retitle with the checks 1 and 7 disclosure (hrefs unchanged)."
- TR-122: "Remove or reword only the '8/8' phrases at :96, :116, :141; keep the surrounding sentences and the comparison table." TR-120: "Closed list only: ... '8/8' ... Keep '1337x ads' keyword count and total word count within +/-5%, slug, <title>, h1, canonical."
- TR-7: "Remove 'Verified' and '8/8 Test Lab score' from the meta description now ... Keep 'benchmarks' and '36,019 static DNR rules' in the first 120 characters; keep the title, slug and canonical. Dataset distribution stays at the live /api/benchmarks.json and /benchmarks.csv".
- TR-148: "Keep 'RAM' and 'v1.4.1 MV3' in the meta; use 'Adblock Test' as the tool name consistently."
- TR-156: "Keep 'Free Adblock Test' and 'Tracker' in the h1; remove 'cookie banners' from h1, meta, og and twitter descriptions ... and JSON-LD description until a cookie check exists."
- TR-153: keep `test_lab_benchmark_completed` and its params.
- ROLES rule 3: no sitemap/IndexNow edits; noindex on /videos/*, /faq/*, /en-*, /reddit, /releases, /deals, /ai-info untouched.
- House style for new copy: plain UK English, no em-dashes added, no hype words, brand "Sweepr DeepBlock".

## 4. Tests
1. `node --check website/nav.js && node --check server.js && node --check scripts/lib/holographic-shell.mjs && node --check scripts/build-interactive-tools.mjs`
2. Extract the inline `<script>` blocks of website/tools/test-lab.html and `node --check` them (small node script: pull non-JSON-LD `<script>` bodies to a temp .js file each and check), so the template literal edit cannot break the page.
3. Greps (expected after):
   - `grep -rlF "8/8" website --include=*.html` -> only website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html, website/setup/brave-macos-apple-silicon.html, website/setup/thorium-chromium-browser.html, website/videos/index.html (JSON-LD only), website/videos/test-lab-8-of-8-walkthrough.html (title/og/twitter only).
   - `grep -rcF "Adblock Test Lab" website scripts/lib/holographic-shell.mjs website/nav.js` shows no "8/8 Adblock Test Lab" / "Live Adblock Test Lab" (other "Free Adblock Test Lab" labels are fine).
   - `grep -c "cookie banners" website/tools/test-lab.html` = 0; `grep -c "cookie pop-up" website/tools/test-lab.html` = 0.
   - `grep -c "Live Anti-Detection" website/tools/index.html` = 0.
   - `grep -c "Anti-Detection Test Lab Score" website/benchmarks.html` = 0; benchmarks meta first 120 chars contain "benchmarks" and "36,019 static DNR rules".
   - 1337x: `<title>`, `<h1>`, canonical unchanged (`git diff` shows no hunk on those lines); count of "1337x" unchanged.
   - `git diff --stat` file count = 135 (131 website HTML + website/nav.js + server.js + scripts/lib/holographic-shell.mjs + scripts/build-interactive-tools.mjs; most HTML files get only the Step B/D chrome edits) and no file under data/ or sitemap.xml.
4. `node scripts/technical-seo-audit.mjs`
5. `node scripts/schema-pricing-parity-audit.mjs`
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (nav/template change). Compare against a pre-change run if failures appear, and report only new failures.
After tests: `git checkout -- data/` and `rm -rf extension/_metadata` before handing over.

## 5. Owner steps
- GA4: annotate the ship date, because `cta_click.cta_text` for Test Lab links changes ("Run 8/8 ..." -> "Run the 8-check Test Lab", footer/nav "Adblock Test").
- Tribunal/after gate: decide the "8/8" copy on the protected investing-tradingview page (meta + 5 body spots + Next Steps card) and the Next Steps cards on protected brave-macos-apple-silicon and thorium-chromium-browser; decide the held walkthrough title "Free Adblock Test Lab 8/8 Walkthrough".
- With P1-23/P1-24: change `testLabScore` in /api/benchmarks.json, the CSV `test_lab_score` row, website/geo-benchmark-feed.json and scripts/sync-geo-and-llms.mjs once the Test Lab is split into Blocking/Stealth scores (keeps Dataset files stable meanwhile).
Status expectation: "partial" is not needed for the targets; the action's own targets can all be done here, so "done" with the follow-ups above noted.

## 6. Likely grade changes (conservative)
- tools__test-lab (F): stays F. The F rationale also rests on checks 1, 4, 5 passing only via DeepStealth spoofing and on the 100-score/referral issues (P0-25, P1-24). Resolved: AT2, AT3, AT6, AT7, AT8, TR-156 meta.
- benchmarks (D): stays D (no measured data yet, P1-23). Resolved: AT4, TR-7 meta.
- vs pages (C/D): stay; one card among many issues. Resolved: each page's Test Lab card aiTell.
- tools (D): stays D. Resolved: TR-148 meta naming.
- solutions__1337x (F): stays F (unsourced numbers, native C++, 62% RAM claim remain). Resolved: TR-122 '8/8' phrases.
- videos__test-lab-8-of-8-walkthrough (F): stays F (no recording). Resolved: AT4.
