# P1-24 review 3

Verdict: APPROVED. The round-2 issue (check 6 was the mirror of check 1, so 8 of 8 could not be reached) is fixed by the new check 6 (built-in function integrity). No new issues. Status: blocked until the owner's real 4-blocker run after a Cloudflare purge.

## Round-2 issue: verified fixed

1. **8/8 is reachable.** I ran it myself in headless Chrome against a lane server on :3479. With no network, checks 1 to 4 block:
   - nothing injected: 7/8, 88/100 (check 6 "Not detected", check 8 "Not hidden")
   - style rule hiding `.fc-ab-root`: **8/8, 100/100, "All 8 checks passed. Your blocker stopped every test request, and this page could not detect it."**
   - `window.getComputedStyle` swapped at document start (plus the wall hidden): 7/8, check 6 "Detected. An add-on changed 1 of the page's built-in tools, and a site can check for that."
   - the same swap with `Function.prototype.toString` masked: 8/8.
   0 console errors or exceptions in each run. So a blocker that only blocks at network level and hides the wall gets 8/8, and so does one that hides its changes.
2. **Check 6 does not depend on check 1.** `checkIntegrity()` reads `Function.prototype.toString` of 11 built-ins (fetch, XHR open/send, getComputedStyle, getBoundingClientRect, the offsetHeight/offsetWidth/offsetParent getters, appendChild, addEventListener, setTimeout). It does not read `blockingRaw` anywhere. Checks 1 and 6 both passed in the 8/8 run above.
3. **The same rule applies to every add-on.** Nothing checks for an extension ID, a Sweepr flag or a DeepStealth global. The regex `\{\s*\[native code\]\s*\}\s*$` matches the native output format in Chrome, Firefox and Safari, including getters (`function get offsetHeight() { [native code] }`). A `typeof !== 'function'` target counts as changed. A thrown error gives "Could not run", which never scores.
4. **No third-party script is loaded.** The diff adds no `<script src>` to an outside host, and server.js `script-src` is the same as base. The only CSP change is still the 4 probe origins in `connect-src`, and only on `/tools/test-lab`. Check 6 makes no request, so the press-Run disclosure ("with no cookies") is still true.
5. **The copy is true.**
   - h1 "Free Adblock Test & Tracker Leak Check (0 to 100 Score)" is the same as base (TR-156 keeps it). 100 can now be reached.
   - meta, og and twitter text "Run a free 0 to 100 adblock test...": true.
   - Card 6 title "6. The page's built-in tools look untouched" and its text ("...like the ones it uses to load files and measure boxes. It passes if they all look untouched."): match the targets (fetch/XHR/appendChild load files, getBoundingClientRect/offset* measure boxes).
   - Explainer "Check 6 can also spot other add-ons that change the page, as a real site could.": true, and it discloses the limit.
   - "No check looks for Sweepr DeepBlock itself": true.
   - The "All 8 checks passed" headline can now be reached.
   - "How other blockers score" publishes no numbers. 0 em-dashes in added lines.

## Owner and product notes (no change needed in this action)

- **Sweepr DeepBlock currently scores "Detected" on check 6, on free and Pro.** In `extension/content/deepstealth-main.js` (lines ~548 to 620), DeepStealth sets the `offsetHeight`/`offsetWidth`/`offsetParent` getters, `Element.prototype.getBoundingClientRect` and `window.getComputedStyle`, but never runs them through `markNative`. `background.js:388` registers that script for every user, in MAIN world at document_start. fetch, XHR open/send and the timers are masked. Expected totals: free 6/8, Pro 7/8. Masking those 5 wrappers with the existing `markNative` helper would fix this. That is an extension change and needs its own action. Do not change the test to hide it.
- **1337x:141 wording needs a tribunal decision.** `website/solutions/1337x-torrent-indexer-block-video-ads.html:141` says "run the 8-check Test Lab to confirm full DeepStealth protection". The Test Lab no longer measures "DeepStealth protection". The page is a protected winner, and TR-120/TR-122 only allow the "8/8" phrase to be removed or reworded, so the executor rightly left it alone. Ask the tribunal to approve a token-level change, for example "to check your blocker".
- **Not tested here: whether the site's own analytics changes a built-in in production.** gtag.js loads through `/metrics/js` on pointerdown, so it is present when Run is pressed. In the sandbox `/metrics/js` returns the fallback stub, and googletagmanager.com is blocked by the proxy. I could not confirm that the live gtag.js (or any script Cloudflare injects, such as Rocket Loader or Web Analytics) leaves these 11 functions native. If one of them wraps a built-in, check 6 fails for every blocker. In the 4-blocker run, the uBlock Origin Lite and AdGuard profiles should show check 6 "Not detected". If every profile shows "Detected", look at the page's own scripts first.
- Still applies from rounds 1 and 2: run the 4-blocker test only after the Cloudflare purge. Rule 539 (allow-all for sweeprdeepblock.com) is a note for the comparison write-up.

## Tests run (by me)

- `node --check server.js` OK. Inline test-lab scripts `node --check` OK.
- technical-seo-audit PASS.
- gsc guard: Healthy, 0 conflicts.
- schema parity: 0 errors, 2 old /pricing warnings.
- `node --test` (3 suites): 45 pass, 1 fail (E20, Windows-only).
- Headless Chrome: the 4 runs above, 0 console errors.
- The lane server's data/ side effects were discarded before commit. No git stash used.
