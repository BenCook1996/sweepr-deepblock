# P1-24 review 1

Verdict: CHANGES REQUESTED (3 issues: 1 fairness bug in scoring, 2 leftover false descriptions of the old checks).

Scope reviewed: `git -C /home/claude/wt/L4 diff` (47 files), plan.md, exec.md, and `extension/content/deepstealth-main.js` (to see how Sweepr DeepBlock itself answers each check).

## What is right

- No scored check reads `dataset.sweeprExtensionActive`, a DeepStealth global (`canRunAds`, `googletag`, `google.ima`, `fuckAdBlock`) or the old postMessage counter. The flag is only in the `extension_active` analytics param (TR-153 allows it). Old checks 1, 2, 3, 6, 7 are gone; `#movie_player`, the eyebrow, the 4 off-task referral buttons and "Ads & Trackers Stopped" are gone.
- Checks 1 to 4 (blocking), 5 (bait geometry), 7 (same-origin ad-named file, server sets `window.__testLabUnblockedProbe`; nothing in `extension/` special-cases it) and 8 (`.fc-ab-root` hidden) use criteria any blocker can meet. Stealth is gated on at least 1 blocking pass, so a browser with no blocker scores 0.
- Timeouts: 3000 ms network, 1000 ms DOM waits, separate "Timed out" / "Could not run" states that never score.
- CSP is scoped correctly. Lane server on :3473: `/tools/test-lab` and `/tools/test-lab?ref=abc` get the 4 probe origins in connect-src only; `/pricing`, `/order` (own strict CSP), `/` and other pages unchanged; `/tools/test-lab/`, `/tools/test-lab.html`, `/test-lab?ref=x` all 301 to `/tools/test-lab`. No other CSP source (no meta CSP, no `_headers`).
- 44 Next Steps cards: base had the old sentence in exactly 45 files (44 cards + test-lab.html); all 44 now read "4 blocking and 4 stealth checks. None look for Sweepr DeepBlock itself. For a second opinion, try d3ward toolz." That is true for the new page. No protected winner touched.
- Referral card: 2 actions, 14-day trial and 180-day cap disclosed (TR-155), code made on click with no-code fallback (TR-154). Alt+Shift+S matches `extension/manifest.json`.
- Tests (run by me): `node --check server.js` OK; inline script `node --check` OK; technical-seo-audit PASS; gsc guard Healthy; schema parity 0 errors / 2 old warnings; node --test 45/46 (E20 Windows-only); e2e tiers 1-4: 27/28, 31/32, 17/18, 13/15 (+1 skip), every failure is the :4173 dashboard (connection refused), same as exec; T5-01.2/.3/.4 pass, T5-01.1 fails only on `/site/bbcgoodfood-com` 410. Em-dashes in added lines: 0.

## Issues

1. **Check 6 rewards a detectable stand-in, which in practice only Sweepr DeepBlock Pro produces (fairness, must fix).** `website/tools/test-lab.html` around line 540: when check 1's fetch resolves with a non-opaque response (`blocked_hidden`), check 6 is scored pass with "Not detected. The page got a normal-looking reply to its ad request." But the page detected it: the probe's own comment says this is "a reply no real cross-site no-cors request can give", and check 1 on the same screen tells the user "gave the page a stand-in reply". Any anti-adblock script can run the same `resp.type !== 'opaque'` test. In `extension/content/deepstealth-main.js:696-724` DeepStealth (Pro) returns a `new Response` with `type` set to `'basic'` for `googlesyndication.com`, so on this page Sweepr DeepBlock Pro is the only blocker that reaches this path by default; DNR-only blockers (uBlock Origin Lite, AdGuard, AdBlock Plus) get a rejected fetch and check 6 "Detected". Result: one stealth point that a real detector could take away, credited only to my own product, with copy that contradicts check 1.
   Fix: for `req === 'blocked_hidden'`, score check 6 as `fail` with honest copy, e.g. "Detected. The page got a stand-in reply. A real reply from another site is hidden from the page, so a site can spot the difference." Keep `reached` -> pass and `blocked` -> fail as they are. Update the check 6 card text if needed so the pre-run text still matches ("It passes if the page sees no error or stand-in reply."). Re-run T5-01.2 and the inline-script `node --check`.

2. **The shared result page still says two checks need Sweepr DeepBlock (false after this rebuild).** `server.js:3392` (`/test-lab/results/:slug` HTML): "Its 8 checks cover ad-script detection, bait ad boxes and anti-adblock walls. Two of them need Sweepr DeepBlock installed." Every referral/share result link lands here. Replace with e.g. "Its 8 checks test if a blocker stops 4 ad and tracker servers, and if a page can tell it is on. None look for Sweepr DeepBlock itself." (Keep everything else on that route unchanged; no test asserts this sentence.)

3. **Two other pages still describe checks the Test Lab does not run.**
   - `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:222`: "Verify IMA &amp; VAST resilience in Test Lab: ... to confirm Google IMA SDK and ad-probe surrogates respond cleanly." The IMA check was removed (and was DeepStealth-only). Suggested: "<strong ...>Check your blocker in the Test Lab:</strong> Run my <a ...>Free Adblock Test Lab</a> to see if it stops ad and tracker requests, and if a page can tell it is on."
   - `website/benchmarks.html:378`: "Interactive ad, beacon, scroll-lock &amp; anti-adblock wall verification." No check tests scroll-lock. Suggested: "8 checks: 4 for ad and tracker requests, 4 for anti-adblock detection."
   Neither page is a protected winner or a held route.

## Notes (no change required)

- A fetch that fails for a non-blocker reason (offline, DNS failure, corporate firewall) is scored "Blocked". This does not favour Sweepr DeepBlock and DNS sinkholes are real blockers, so I accept it; the owner's comparison run should be on a normal connection.
- Owner step 2 (purge the Cloudflare cache for `/tools/test-lab` after deploy) matters for fairness too: with a stale CSP the other blockers' checks 1 to 4 show "Could not run", while DeepStealth's in-page stand-in for checks 1 to 3 never reaches the network. The 4-blocker run must happen after the purge.
