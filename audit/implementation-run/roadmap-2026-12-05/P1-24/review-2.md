# P1-24 review 2

Verdict: CHANGES REQUESTED (1 issue). All 3 round-1 issues are fixed, but the check 6 fix made check 6 the exact opposite of check 1, so no blocker can ever score 8 of 8 or 100 out of 100.

## Round-1 issues: verified fixed (read in the files)

1. Check 6 no longer rewards a stand-in. `website/tools/test-lab.html` script: `req === 'blocked' || req === 'blocked_hidden'` -> `fail`, `reached` -> `pass`; `blocked_hidden` copy is "Detected. The page got a stand-in reply. A real reply from another site is hidden from the page, so a site can spot the difference." Card 6 pre-run text (line 273) ends "It passes if the page sees no error or stand-in reply." Fixed.
2. `server.js:3392` shared result page now reads "Its 8 checks test if a blocker stops 4 ad and tracker servers, and if a page can tell it is on. None look for Sweepr DeepBlock itself." Fixed.
3. `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:222` now "Check your blocker in the Test Lab: Run my Free Adblock Test Lab to see if it stops ad and tracker requests, and if a page can tell it is on."; `website/benchmarks.html:378` now "8 checks: 4 for ad and tracker requests, 4 for anti-adblock detection." Fixed. Grep for "need Sweepr DeepBlock installed", "Checks 1 and 7", "IMA &amp; VAST resilience", "Ads & Trackers Stopped" across website/ and server.js: 0 hits.

## Fairness re-check, all 8 checks

How Sweepr DeepBlock behaves (read in `extension/`): DNR static rulesets are on for free and Pro (`manifest.json` rule_resources enabled; `background.js` updateEnabledRulesets). For free users `deepblock-content.js` (~line 1593) removes the cosmetic CSS and sends `_ds_cfg {p:true}`, so every DeepStealth layer in `deepstealth-main.js` is off (`isProEntitled()` returns false). Free is therefore a plain DNR blocker. Pro adds cosmetic CSS, the bait geometry/getComputedStyle spoof (lines 520-650), the fetch stand-in for `AD_PROBE_URL_REGEX` (lines 690-724) and the script onerror-to-load swap (lines 138-190). The only own-site special case in content scripts is `dataset.sweeprExtensionActive` (line 1615), which no scored check reads.

| Check | Free | Pro | Other blocker that just blocks | Fair? |
|---|---|---|---|---|
| 1-4 blocking fetch | DNR rejects (rules 2, 1, 21, 45 / 9716) -> pass | DeepStealth stand-in for 1-3 (`blocked_hidden`), DNR for 4 -> pass | reject -> pass; not in its list -> fail | Yes. Same outcome (request never reaches the server) gives the same score. |
| 5 bait box | no cosmetic CSS -> box normal -> pass | cosmetic may hide, spoof makes it look normal -> pass | generic hide of `.adsbox` -> fail; no cosmetics -> pass | Yes. Scored on what a detector would read; any blocker that leaves or spoofs the box gets the same point. |
| 6 failed ad request | fetch rejected -> fail | stand-in -> fail | reject -> fail | Equal, but see issue 1. |
| 7 own ad-named file | runs -> pass | runs -> pass (flag is set only by the real server file, so the onerror swap cannot fake it) | pass unless it blocks a same-origin `adsbygoogle.js` | Yes. Sweepr has no generic `adsbygoogle.js` path rule, so the result matches what it does on other sites. |
| 8 wall hidden | no cosmetic -> fail | `.fc-ab-root` in wall selectors -> pass | pass if its lists hide `.fc-ab-root` | Yes. |

Stealth only counts once 1 blocking check passes, so no blocker gives 0 of 8 for everyone. No scored check reads a Sweepr-only global, flag or message. Neither Sweepr DeepBlock (free or Pro) nor another blocker is advantaged for the same real-world result.

## Issues

1. **Check 6 is now the inverse of check 1, so the top score is 7 of 8 (88/100) for every blocker.** In the script, check 6 uses `req = blockingRaw[0]`: `blocked`/`blocked_hidden` -> fail, `reached` -> pass, timeout/error -> same as check 1. So check 1 pass always means check 6 fail, and check 6 can only pass when check 1 failed. Effects: the `passedTotal === 8` branch ("All 8 checks passed...") can never run; the meta, og/twitter descriptions and h1 area promise a "0 to 100 adblock test" that no blocker can reach; check 6 adds no information of its own; the owner's 4-blocker table would show every blocker capped at 88, which reads as a broken test. It is equal for all blockers (no fairness bias), but it is a false promise and a dead check.
   Required outcome: a blocker can pass check 1 and check 6 together, using the same rule for every blocker, and "8 of 8" is reachable.
   Recommended fix: make check 6 a script-tag test, the trick most anti-adblock scripts use (`<script src>` + `onerror`), which is independent of check 1's fetch (DNR treats `script` and `xmlhttprequest` as separate resource types).
   - Only run it when check 1 was blocked (`blocked` or `blocked_hidden`); if check 1 `reached`, keep the current pass with "Not detected. Check 1 was not blocked, so there was no failed request to see." This avoids loading Google's live script into a browser with no blocker.
   - Create `<script src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?run=<ts>" referrerpolicy="no-referrer">`, append to head, 3000 ms timeout. `load` -> pass ("Not detected. The page's ad script loaded as normal, so the page saw no error."), `error` -> fail ("Detected. The page's ad script failed to load, and a site can check for that."), timeout -> Timed out, CSP violation for that host -> Could not run. Remove the element afterwards.
   - `server.js`: on `/tools/test-lab` only, also add `https://pagead2.googlesyndication.com` to `script-src` (same pattern as the existing connect-src replace).
   - Fairness: a blocker that redirects this script to a stand-in file (Sweepr DeepBlock rule 10 -> `rules/surrogates/adsbygoogle.js`; uBlock-family lists also ship a redirect for this file) or suppresses the error passes; one that hard-blocks it fails; same rule for all, and it matches what a real detector sees.
   - Update: card 6 pre-run text (e.g. "Anti-adblock scripts load an ad script and watch for an error. It passes if the page sees no error."), the press-Run disclosure (it now says "with no cookies"; a script tag may send Google's cookies, so say so or drop that claim for this one request), and the BLOCKING/STEALTH explainer if it describes check 6.
   - Re-run: inline `node --check`, `node --check server.js`, T5-01.2 (0 CSP violations after `runAllFieldTests()`), technical-seo-audit.
   If the script approach cannot be done safely, the fallback is to drop the 0-to-100 promise honestly: say on card 6 and in the explainer that checks 1 and 6 trade off, so the top score is 7 of 8, and replace the unreachable "All 8 checks passed" headline. The recommended fix is better.

## Notes (no change required)

- `extension/rules/static_ads_and_trackers.json` rule 539 allows every request to `sweeprdeepblock.com`. Today it changes no Test Lab result (Sweepr has no generic rule that would hit `/api/test-lab/probe/*`), but if a generic `adsbygoogle.js` or `/adblock-detect` path rule is added later, check 7 on this site would no longer match Sweepr's behaviour elsewhere. Worth a line in the owner's comparison notes; out of scope for this action.
- `website/solutions/1337x-torrent-indexer-block-video-ads.html:141` ("run the 8-check Test Lab to confirm full DeepStealth protection") predates this action and is not a false description of a check, but the Test Lab no longer measures "DeepStealth protection". Optional tidy.
- The Cloudflare purge note from review 1 still applies: the 4-blocker run must be after the purge.

## Tests run (by me)

`node --check server.js` OK; inline test-lab script `node --check` OK; technical-seo-audit PASS; gsc guard Healthy (0 conflicts); schema parity 0 errors / 2 old warnings; `node --test` 45 pass / 1 fail (E20, Windows-only). Em-dashes in added lines: 0. No data/ side effects in the worktree.
