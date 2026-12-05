# P1-24 exec notes

Lane: /home/claude/wt/L4 (base 2e3f6ba). Not committed. No git stash used.

## Files changed (47)
- website/tools/test-lab.html: plan 3.1 A to J done. Meta x3, JSON-LD WebApplication description, eyebrow, hero lede, new score card (Blocking / Stealth / Checks Passed / Test Score boxes, Run button, privacy note; "Ads & Trackers Stopped" + #stealthEventsCount removed), visible off-screen 300x250 #ad-tester bait, #movie_player deleted, #simulatedAdblockWall unchanged, visible h2 + legend + 8 static cards in one #testGrid, referral section (2 actions: Copy link, Share; 14-day / 30 days / 180-day cap disclosed; claim card and share image kept as they were), explainer + "How other blockers score" sections, full new inline script (run on click; 3000 ms network timeouts, 1000 ms bait waits; timeout / could-not-run states; stealth only scored once a blocking check passes; analytics keep test_lab_benchmark_completed params and add blocking_score / stealth_score; referral code made on Copy/Share click per TR-154; "Getting your 14-day key...").
- server.js (3 edits): TEST_LAB_PROBE_ORIGINS const (4 origins) after MAX_REFERRAL_BONUS_DAYS; CSP connect-src gets those 4 origins only when `isHtml && !isSensitiveAuthOrCheckout && selfPath === '/tools/test-lab'`; share-card subtitle now "Test score N/100. 4 blocking and 4 stealth checks."
- 44 Next Steps card files (18 guides, 16 setup, 1 solutions, 9 vs): exact-string replace done, 44 changed, 0 old strings left. No protected winner touched.
- website/tools/index.html: hub card copy replaced (1).

## Deviations from the plan
- None in substance. The plan left placeholders in the script (TEST_ICON_PATHS entries, referral helpers, copy button, claim block). I filled them by copying the old code unchanged, with only the edits the plan listed (linkFor / hintFor / scoreForEvent, and the AT13 loading text). Kept the old copy-button success text ("✓ Copied your link (CODE)", "✓ Copied the test link") as the plan said to keep the body.

## Tests
1. Syntax: `node --check server.js` OK; extracted inline script `node --check` OK. HTML tag balance check: 0 errors.
2. technical-seo-audit.mjs: PASS (exit 0).
3. gsc-consolidation-redirect-guard --check --strict: Healthy, exit 0.
4. schema-pricing-parity-audit: 0 errors, 2 warnings (existing /pricing warnings), exit 0.
5. node --test extension-fixes / security-20-pentest / trial-and-cmp: 45/46 pass; the 1 fail is E20 (Windows-only, ignored per plan).
6. e2e-seo-master tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skip, LIVE_PROD gated). All 4 failures are the :4173 audit dashboard (ERR_CONNECTION_REFUSED / fetch failed), not served in this sandbox; unrelated to this change. T1-05/T2-13/T3-07 share-card asserts pass.
7. Headless Chrome T5-01: T5-01.2 PASS (runAllFieldTests: 0 CSP violations, 8 cards, n / 8, n / 100); T5-01.3, T5-01.4 PASS. T5-01.1 FAIL only on /site/bbcgoodfood-com (410 Gone log error, unrelated route); /test-lab rendered with 0 errors at both viewports.
8. Greps: "hecks 1 and 7" in website + server.js: 0 files. sweeprExtensionActive in test-lab.html: 1 (event param only). All required strings present; all banned strings absent (movie_player, copyEmbedBadgeBtn, stealthEventsCount, Minting, MV3 Challenge, deepstealth ok, fuckAdBlock, google.ima, googletag, setTimeout(runAllFieldTests). New card copy in 44 files. Em-dashes in added lines: 0.
9. CSP (lane server on :3471, own PID only): /tools/test-lab connect-src = 'self' + the 4 probe origins + the existing list; /pricing connect-src unchanged (no probe origins). /test-lab?ref=abc 301s to /tools/test-lab?ref=abc (so referral links get the scoped CSP). Share card SVG shows the new subtitle.
10. FKGL (computeFkglFromHtml): before 4.43, after 2.77.
11. Side effects discarded: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Owner steps (unchanged from plan section 6)
Real 4-blocker dated comparison run with screenshots, then fill "How other blockers score" and update testLabScore exports; purge Cloudflare cache for /tools/test-lab after deploy; GA4 annotation; optional privacy-policy note.

## Iteration 1

Fixed all 3 issues from review-1.md.

1. Check 6 fairness (`website/tools/test-lab.html`): `blocked_hidden` now scores check 6 as `fail` with "Detected. The page got a stand-in reply. A real reply from another site is hidden from the page, so a site can spot the difference." `reached` -> pass and `blocked` -> fail unchanged. Stealth card text now reads "It passes if the page sees no error or stand-in reply." So DeepStealth's detectable stand-in no longer earns a point that DNR-only blockers cannot.
2. `server.js` `/test-lab/results/:slug`: "Two of them need Sweepr DeepBlock installed." sentence replaced with "Its 8 checks test if a blocker stops 4 ad and tracker servers, and if a page can tell it is on. None look for Sweepr DeepBlock itself."
3. `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html`: IMA/VAST line replaced with "Check your blocker in the Test Lab: Run my Free Adblock Test Lab to see if it stops ad and tracker requests, and if a page can tell it is on." `website/benchmarks.html`: scroll-lock line replaced with "8 checks: 4 for ad and tracker requests, 4 for anti-adblock detection."

Tests: `node --check server.js` OK; inline executable scripts of test-lab.html `node --check` OK; technical-seo-audit PASS; tier 5 T5-01.2/.3/.4 and 5A.3 pass, T5-01.1 fails only on `/site/bbcgoodfood-com` 410 (unrelated, same as before). Em-dashes in new copy: 0. data/ and extension/_metadata side effects discarded. Not committed.

## Iteration 2

Review 2 raised 1 issue: check 6 was the mirror of check 1, so 8 of 8 (100/100) was out of reach for every blocker. Fixed by redesign (not the fallback).

Choice and reasoning
- Orchestrator rule: no live adsbygoogle.js or any other third-party script tag (it would break the consent-first analytics from P0-6 and the "no cookies" promise). So the reviewer's script-tag fix was not used, and server.js CSP script-src is unchanged.
- Any fetch-based check 6 is bound to mirror check 1: with a no-cors fetch the page can only see "rejected" or "opaque", and a block hidden well enough to look opaque is the same thing check 1 scores as "not blocked". So no honest fetch or probe-based check 6 exists.
- New check 6 is a first-party, no-network integrity check, a real anti-adblock trick (the extension's own code cites Ad-Shield-style integrity checks): read the source text of 11 built-ins the page's other checks rely on (fetch, XMLHttpRequest open/send, getComputedStyle, getBoundingClientRect, the offsetHeight/offsetWidth/offsetParent getters, appendChild, addEventListener, setTimeout) with Function.prototype.toString, and pass only if every one still reads "[native code]". Same rule for every add-on. It is independent of check 1: a pure network blocker passes both.
- Fairness/outcome, read from extension/content/deepstealth-main.js: DeepStealth is registered for free and Pro users and replaces getComputedStyle and getBoundingClientRect (and the offset getters) without masking their toString, so Sweepr DeepBlock currently scores "Detected" on check 6 (free and Pro). Its expected totals do not change from round 2 (free 6/8, Pro 7/8), but a blocker that only blocks at network level and hides the wall can now reach 8/8. I did not tune the function list to help or hurt any blocker, and did not edit the extension (out of scope). Owner note: masking those wrappers with the existing markNative helper would let Sweepr DeepBlock pass; that is a product change for a separate action.
- Check 6 may also flag a non-blocker add-on that changes those built-ins. That is what a real site would see; the explainer now says so.

Changes (website/tools/test-lab.html only)
- Card 6 title: "6. The page's built-in tools look untouched" (static card and STEALTH_NAMES).
- Card 6 text: "Stealth. Some anti-adblock scripts check if an add-on has changed the page's built-in tools, like the ones it uses to load files and measure boxes. It passes if they all look untouched."
- Script: new INTEGRITY_TARGETS + checkIntegrity() (runs after the network checks settle); check 6 no longer reads blockingRaw[0]. Results: pass "Not detected. The page's built-in tools look untouched."; fail "Detected. An add-on changed N of the page's built-in tools, and a site can check for that."; exception -> "Could not run" with the support line.
- Explainer: added "Check 6 can also spot other add-ons that change the page, as a real site could."
- The "All 8 checks passed" headline, meta/og/twitter "0 to 100" copy and h1 are now reachable and true, so left as they were. Press-Run disclosure unchanged (check 6 makes no request).

1337x line 141 ("run the 8-check Test Lab to confirm full DeepStealth protection"): NOT changed. TR-122 allows only removing or rewording the "8/8" phrase on this protected winner, and that phrase is already "8-check". Rewording "confirm full DeepStealth protection" goes past the closed list (TR-120/122). Owner/tribunal step: approve a token-level change such as "to check your blocker" on line 141.

Tests
- Inline test-lab script `node --check` OK; `node --check server.js` OK. Em-dashes in added lines: 0.
- Headless Chrome (ephemeral lane server): checkIntegrity() = pass with nothing patched; fail (1 changed) when getComputedStyle is swapped; pass when a swap also masks toString. Full run in the sandbox (no network, so 1 to 4 block): 7/8 with wall visible; with a style rule hiding .fc-ab-root, 8/8, "All 8 checks passed..." and 100 / 100. So checks 1 and 6 pass together and 8/8 is reachable.
- T5-01.2 PASS (0 CSP violations, 8 cards, n / 8, n / 100); T5-01.3, T5-01.4 PASS; T5-01.1 fails only on /site/bbcgoodfood-com 410 (unrelated, same as before).
- technical-seo-audit PASS.
- data/ and extension/_metadata side effects discarded. Not committed. No git stash used.
