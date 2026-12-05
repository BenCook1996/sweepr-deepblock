# P1-25 exec notes (EXECUTOR)

LANE /home/claude/wt/L3. Not committed. Baseline was taken from a throwaway worktree (/tmp/base-P1-25, now removed). No git stash used.

## Files changed (5; diff stat 66 insertions, 64 deletions)
1. website/nav.js: added `detectedOs`, `cleanSrc`, `readInstallSrc` after `detectedPlatform`. In the install branch of the click listener, `isStore` now includes microsoftedge.microsoft.com and addons.opera.com, and the payload adds `os` and `src`. Measurement-change comment added. Event name, install_method values, other keys and the rewrite selectors are unchanged.
2. website/download.html:
   - Removed `onclick="handleAutoBrowserInstall()"` from #addToBrowserBtn.
   - Replaced `handleAutoBrowserInstall()` (it fired the event) with `showInstallStartedBanner()` (banner only, AT12/AT13-based copy per store), wired as `else showInstallStartedBanner();` in the existing click IIFE.
   - The ?install=1 / store=chrome load block now only focuses the button.
   - Static banner title: "✓ Installer Ready" changed to "Download started".
   - Android FAQ link now goes to /setup/mozilla-firefox-desktop-android.
   - Installer chips are collapsed behind "Other ways to install (Windows, Mac, Firefox, Android, ZIP)". The 5 chip <a> elements are byte-for-byte unchanged. See deviation 2.
3. website/tools/browser-ram-calculator.html: the trial link is now `/download?install=1&amp;src=ram_calculator`. The /order CTA and the header/sticky links are untouched.
4. scripts/technical-seo-audit.mjs: download.html funnel token changed to `addToBrowserBtn`, and a `duplicate_install_event` regression guard was added.
5. tests/extension-fixes.test.mjs: see deviation 3.

## Deviations from the plan
1. Comment wording: the plan's comment in download.html contained "extension_install_started", which broke the plan's own grep=0 check. I reworded it to "install-started event". The grep now returns 0.
2. `<details>` replaced with a disclosure button. The plan's `<details>` failed existing e2e guards T1-12 ("download.html <main> must have 0 <details>") and T3-08, which come from the earlier P1-4 "unfolded <details>" rule. I did not weaken those guards. Instead I used `<button id="otherInstallToggle" aria-expanded aria-controls="otherInstallList">` plus a small IIFE. It is progressive enhancement: with no JS the list stays open; with JS it starts folded and toggles the `hidden` class and aria-expanded. Same UX outcome (Choice Overload). All classes exist in sweepr-tailwind.min.css, and .hidden comes after .flex there.
3. Kiwi inlink kept. Repointing the Android link dropped /setup/kiwi-browser-android to 3 followed inlinks, which raised a new technical-seo-audit error (`weak_sitemap_inlinks`, minimum 4). I added a second sentence to the same FAQ answer: "Used Kiwi Browser before? Read my <a href=/setup/kiwi-browser-android>Kiwi move guide</a>." It is relevant because that page is the Kiwi discontinuation/migration guide. The audit is back to baseline (0 errors, 7 warnings).
4. E16 test marker. E16 required the old brand string "SWEEPR Deepblock" in the /download body. Its last occurrences were in the removed function. Putting the old brand back would break house style, so I changed the assertion to `/Sweepr DeepBlock|SWEEPR Deepblock/` plus `id="addToBrowserBtn"`. The test intent (the body is download.html, not a binary) is unchanged.

## Tests
- node --check website/nav.js: pass. Inline-script parse for download.html: ok (2 scripts). node --check on the audit script: pass.
- Greps: download.html has 0 hits for handleAutoBrowserInstall|extension_install_started|sweeprTrackEvent. nav.js has all 4 required tokens. Exactly 1 `sweeprTrackEvent('extension_install_started'` in website/. The calculator has both src=ram_calculator links.
- technical-seo-audit: exit 0, 0 errors / 7 warnings, the same as baseline (identical msg list). No missing_ga4_funnel_token, duplicate_install_event or missing_ga4_funnel_dispatcher.
- Unit suites: 45/46 pass. The only failure is E20 (Windows/Safari packaging), which also fails on baseline. E16, E17 and E18 pass.
- e2e tiers 1-4: 89 ok / 4 not ok, identical to baseline. All 4 failures are :4173 dashboard tests that also fail on baseline. When the baseline and new runs went in parallel, T1-10 and T4-02 failed on LongTask timing (204/219ms vs 200ms on /vs/total-adblock). Run alone, they pass.
- Playwright behaviour check (local server, all non-local requests aborted, navigation prevented): 15/15 PASS.
  - Edge /download?install=1&src=ram_calculator: 0 events on load, the banner is hidden and the button is focused. Installers are folded and the toggle works without firing an event. Click: exactly 1 event {official_store, os:windows, src:ram_calculator}. Banner title "Opening Edge Add-ons...".
  - Chrome calculator trial click: 1 event {direct_installer, src:ram_calculator}.
  - Opera setup page Opera Add-ons click: 1 event official_store.
  - Chrome /download: 0 events on load, 1 on click, title "Opening the Chrome Web Store...".
- Side effects discarded (git checkout -- data/, rm -rf extension/_metadata).

## Note for reviewer (out of scope, not changed)
On Opera, nav.js `detectedPlatform` reports browser_detected "chrome" (there is no OPR branch). This existed before. `os` and install_method are correct.

## Owner steps (unchanged from the plan)
GA4 + CRM annotation on ship day; register `os` and `src` as custom dimensions; check DebugView after deploy; ship before ~24 Dec.
