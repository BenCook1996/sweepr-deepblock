# P1-37 exec notes

Lane: /home/claude/wt/L7 (not committed).

## Files changed (8)
- extension/background.js: onInstalled and onStartup now call `restoreLicenseFromChromeSync()` instead of `attemptChromeProfileAutoActivation({ interactive: false })` (2 call sites). `grep "attemptChromeProfileAutoActivation("` = 2 (definition + CHROME_GOOGLE_AUTO_ACTIVATE handler); `interactive: false` = 0. Trial-start condition byte-identical.
- extension/welcome.html: h1 (id="welcomeTitle") "Sweepr DeepBlock is on and blocking with 36,019 rules"; 4 metric tiles (36,019 / 160 / 229 / 5); static badge "Installed. Add your licence key to turn on Pro."; Google button "Find my paid plan with my Google email" + new `#welcomeChromeAutoVerifyNote` data sub-line.
- extension/welcome.js: title helper (setWelcomeTitle) wired into trial / expired / pro / free branches; "remaining" -> "left" (4 strings, no comma); active-trial banner title "Pro trial: ..." and plain-language desc with conditional browser-sync sentence; free badge copy; "Pro verified" (no "automatically"); note shown with the button.
- extension/popup.html: AT10 banner text + button "Allow on all sites"; AT11 button text + `#popupChromeAutoVerifyNote`; 12 sr-compat nodes + comment + `.sr-compat` CSS rule removed; 26 CSS + 20 inline font sizes raised to 12px (0 left under 12px).
- extension/popup.js: removed 11 dead element lookups and all their uses (renderStoreSafety title/sub, renderState ads/sessions/RAM bar/auto-pilot/desc, keep-awake + auto-RAM listeners, reclaim handler leftovers, activateKeyBtn, openDashboard/openFullSessions); added note lookup + show/hide in step with the button; button reset text; QR placeholder 12px. `cloudTabSyncEnabled: true` fallback untouched.
- extension/_locales/en/messages.json: uiGrantPermissions -> "Allow on all sites".
- scripts/build-aso-store-listings.mjs: en uiGrantPermissions -> "Allow on all sites" (script not run).
- tests/trial-and-cmp.test.mjs: new test "P1-37: install and browser start never call Google identity; the button does"; updated one old-copy assertion in test 4 (`/4 days, 5 hours remaining/` -> `/^Pro trial: 4 days 5 hours left$/`).

Diff: 8 files, 174 insertions, 244 deletions.

## Deviations from the plan
1. popup.js: also deleted `const hasBonus` in renderStoreSafety (only used by the removed storeSafetySub ternary; left it would be dead code).
2. welcome.js: `markProActivated` also hides `#welcomeChromeAutoVerifyNote` when it hides the button (otherwise the note would stay visible on its own after activation).
3. New test step 5 uses a second fresh (non-Pro) harness: on the first harness the install trial makes the user Pro, so `attemptChromeProfileAutoActivation` short-circuits with alreadyActive and never reaches getAuthToken. Verified the new test FAILS against the old background.js (pass 0 / fail 1) and passes with the change.
4. Test 4 assertion updated for the planned "left" wording (expected break, copy change only).
5. Render check: with every optional row forced on (host banner + license drawer open + Google button + note) the popup measured 615px > 600. Per plan, trimmed spacing only (no font sizes): `.host-perm-banner` padding 8->6px vertical, margin-bottom 8->6px, line-height 1.3; note margin-top 4->2px, line-height 1.4->1.3; `.footer-links` margin-top 10->6px; `.telemetry-pill-row` padding 8->6px vertical. Result 599px. (Realistic states are smaller: Firefox shows the banner but has no Google button; Chrome normally has host access.)
6. Grep "OTA Delta, RAM Tamer, and 5-device" still matches welcome.js expired-branch `welcomeBuyDesc` string; the plan explicitly puts expired-branch strings out of scope, so left. The one added line containing an em-dash is the pre-existing milestone banner text where only font-size changed (AT1-AT9 copy is out of scope).

## Test results
- node --check: background.js, popup.js, welcome.js, build-aso-store-listings.mjs all OK; en messages.json parses.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 47 tests, 46 pass, 1 fail = E20 (Windows-only packaging, ignored per plan).
- Greps: attemptChromeProfileAutoActivation( = 2; interactive: false = 0; sr-compat = 0/0; sub-12px font-size in popup.html = 0; fontSize '10px' in popup.js = 0; TR-16 href/https diff check = empty; old-copy grep = only the out-of-scope expired string above.
- FKGL (computeFkglFromHtml): h1 3.65, tiles 3.03, trial banner 3.16, badge 0.59, AT10 3.26, AT11 2.77, expired title -0.74 (all <= 8).
- Render (Playwright + /usr/bin/google-chrome, 360x600): default 418px body, all-on 599px, scrollWidth 360, min visible font 12px, no page errors. Welcome 1280x800: tiles fit (no overflow), no page errors; free-state h1 "Sweepr DeepBlock is installed". Screenshots: popup-after.png, popup-after-drawer.png, welcome-after.png.
- data/ side effects discarded; extension/_metadata removed.

## Owner steps (from plan, unchanged)
1. Fresh Chrome profile test: no Google consent/`chrome-auto-activate` call at install or restart; button still activates a paid account. Rebuild and ship; port copy to Safari after review.
2. After L3 (P0-5) + L7 merge: update website/privacy.html Google-check row and bullet, and the Chrome Web Store privacy answer.
3. Optional: re-translate the 8 non-English uiGrantPermissions strings.

## Iteration 1 (fixes for review-1.md, 3/3)

1. Paid users on the install trial can use the Google button again.
   - background.js: new `isTrialOnlyEntitlement(state)` (local `SWEEPR-TRIAL-*` key, plan `trial_7d`/`referral_trial_14d`, or status `trialing`; covers the server-issued `SWEEPR-DB-7D01-*` trial key too). In `attemptChromeProfileAutoActivation`, when `interactive` is true a trial no longer counts as "already active", so the Google check runs and `applyVerifiedLicenseActivation` replaces the trial key (and clears the trial alarms). The sync step inside it is called with `{ allowOverTrial: interactive }`; `restoreLicenseFromChromeSync()` with no options (install/startup) keeps its early exit exactly as before. Non-interactive behaviour is unchanged.
   - popup.js: during an active trial with Chrome identity, the body gets `trial-link-mode`, the "Have a Pro License Key?" toggle, the Google button and its note show; the drawer is no longer force-closed for that state. popup.html: `body.pro-mode.trial-link-mode .license-disclosure-wrap { display: block !important; }`. Paid Pro users and Firefox/Safari (no identity) are unchanged.
   - welcome.js: if the background answers `alreadyActive`, the page says "Pro is already on in this browser." and re-renders from storage instead of calling `markProActivated` and showing "Pro verified" (no false success).
2. Popup clipping.
   - popup.html body `overflow-y: hidden` -> `overflow-y: auto` (+ `scrollbar-width: thin`). Because html is `overflow: visible`, this value carries over to the popup window, so Chrome scrolls at its 600px cap instead of cutting off the footer.
   - popup.js: the Google data note is hidden once the button is pressed and in the on-load device-limit state (both mean the user already pressed it), so the feedback line has room.
   - `#licenseFeedback`: margin-top 5px -> 3px, line-height 1.3. No font sizes changed (still 0 under 12px).
   - Measured (Playwright + /usr/bin/google-chrome, 360px wide; host banner + drawer open + Google button forced on; script /tmp/p137iter/measure.py; true content height = body rect):
     | state | height | scrolls | footer reachable |
     |---|---|---|---|
     | button + note, no feedback | 599 | no | yes |
     | pressed: "Verifying paid subscription via Google account..." | 585 | no | yes |
     | pressed: 2-line device-limit error | 600 | no | yes |
     | on-load device-limit (note now hidden) | 600 | no | yes |
     | 2-line error + extUpdateBanner | 650 | yes | yes (scrolls) |
     | 2-line error + update + milestone banner | 700 | yes | yes (scrolls) |
     | device-limit + update + milestone + step-up banners | 789 | yes | yes (scrolls) |
     | trial (pro-mode) drawer + button + note | 651 | yes | yes (scrolls) |
     | trial: 2-line error + extUpdateBanner | 702 | yes | yes (scrolls) |
     All states: scrollWidth 360, no page errors. The common states still fit in 600px without scrolling; the stacked-banner and trial-drawer states now scroll and nothing is cut off. The AT10 banner copy was left as the critic-approved final in pages/ext__popup.json.
3. Test: the P1-37 test now presses the button on the FIRST harness (on the install trial). It asserts 1 `getAuthToken` call, 1 `chrome-auto-activate` call, no `alreadyActive`, `licenseKey` = paid key, `subscriptionStatus` 'active', `plan` 'annual'; then a second press is a no-op with no new token request. Checked that it fails (0/1) with the trial short-circuit restored and passes with the fix.

Tests: node --check background.js/popup.js/welcome.js OK. extension-fixes + security-20-pentest + trial-and-cmp: 47 tests, 46 pass, 1 fail (E20, Windows-only, ignored). Sub-12px font sizes in popup.html: 0. No new em-dashes. No data/ side effects. Not committed.

## Iteration 2 (fixes review-2.md: 2/2 issues)

1. Trial backup no longer counts as a restore on a button press (review-2 issue 1).
   `extension/background.js` `restoreLicenseFromChromeSync`: when `allowOverTrial` is true (only the interactive button path), it now returns `{ ok:false, reason:'sync_backup_is_trial' }`:
   - before verifying, if the sync backup key equals the local key or `isTrialOnlyEntitlement({ licenseKey, plan })` says the backup is a trial; and
   - after verifying, if the server says the backup is a trial (`status` trialing or plan `trial_7d`/`referral_trial_14d`).
   `attemptChromeProfileAutoActivation` then goes on to the Google token and chrome-auto-activate call as intended. The no-options install/startup calls (`restoreLicenseFromChromeSync()`) are unchanged: they still restore a backed-up key as before.
2. Regression test now models the real verify endpoint (review-2 issue 2).
   `tests/trial-and-cmp.test.mjs` P1-37 test: `trialFetch` answers `license-verify` / `verify-key` with `{ valid:true, status:'trialing', plan:'trial_7d' }` for `SWEEPR-DB-7D01-AAAA-BBBB` (and `active`/`annual` for the paid key, 404 otherwise). New assertions before the press: local key is the 7D01 trial key and `syncStore.sweeprLicenseBackup.licenseKey` holds that same trial key. Existing assertions kept (1 `getAuthToken`, 1 chrome-auto-activate call, paid key replaces trial, `subscriptionStatus` 'active', plan 'annual', second press is `alreadyActive` with no extra Google call).

Fail-before / pass-after:
- With the new test and WITHOUT the background.js fix: P1-37 test FAILS at "pressing the button during the trial requests a Google token once" (expected 1, actual 0). The backup assertions pass, so the stub reproduces the realistic state.
- With the fix: P1-37 test passes.
- Scratch check (temporary file, deleted): backup without `plan` and a different local trial key, server says trialing, so the post-verify guard is the one that fires. Passes (Google is asked, paid key replaces trial).

Tests: `node --check extension/background.js` OK. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 47 tests, 46 pass, 1 fail (E20, Windows-only, ignored). data/ reset and extension/_metadata removed after tests; `git status` shows only the 8 planned files. No stash used.
