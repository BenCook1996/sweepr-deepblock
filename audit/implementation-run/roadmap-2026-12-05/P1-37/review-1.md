# P1-37 review 1

Verdict: CHANGES REQUESTED (3 issues)

What I checked: `git -C /home/claude/wt/L7 diff` (8 files), plan.md, exec.md. `node --check` on background.js, popup.js, welcome.js, build-aso-store-listings.mjs: all OK. `node --test` extension-fixes + security-20-pentest + trial-and-cmp: 47 tests, 46 pass, 1 fail (E20, Windows-only, ignored). Old-copy grep: 0. sr-compat: 0/0. Sub-12px font sizes: 0. TR-16 href/https diff: empty. The only added em-dash is the pre-existing milestone text where only the font size changed (out of scope). The copy, tiles and canonical numbers (36,019 / 160 / 229 / 5) match the plan and BRIEF. The install/startup change does what the plan says: no Google identity call without a click, and a paid key backed up to sync is still restored. Users who are already Pro are not affected (`enforceStoredSubscriptionIntegrity` runs first).

## Issues

1. Paid users who reinstall can no longer use the Google button to activate (regression for existing paid users).
   Before: at install, the silent Google check ran BEFORE the 7-day trial started, so a paid user signed into Chrome (with no sync backup) was activated and never got a trial. Now that check is gone, so every such user gets the install trial. The trial sets `proActive: true` and `licenseKey: <trial key>`, so:
   - background.js `attemptChromeProfileAutoActivation` exits early at `if ((verifiedSession.proActive && verifiedSession.licenseKey) || (localState.proActive && localState.licenseKey)) return { ok: true, valid: true, alreadyActive: true }`. It never asks Google and never applies the paid licence.
     I reproduced this with the test harness: install leaves `subscriptionStatus: 'trialing'` with key `SWEEPR-DB-7D01-...`. Sending `CHROME_GOOGLE_AUTO_ACTIVATE {interactive:true}` then returns `{"ok":true,"valid":true,"alreadyActive":true}` and calls `getAuthToken` 0 times.
   - welcome.js (trial branch) still shows `#welcomeChromeAutoVerifyBtn`. Pressing it takes the success path: `markProActivated(undefined, undefined)` and the banner "Pro verified". That is a false success: the user is still on the trial key and loses Pro on day 8.
   - popup.js hides `#popupChromeAutoVerifyBtn` (and the licence drawer) for any `proActive` user, trial included. So from the popup the user cannot reach the button for 7 days.
   Fix: when `interactive` is true, do not treat a local trial key as already active. Use `isLocalTrialKey(licenseKey)` or `plan === 'trial_7d'` / `subscriptionStatus === 'trialing'` to go on to the Google check, and let `applyVerifiedLicenseActivation` replace the trial key. Show the popup Google button (and note) during an active local trial, or at least make sure the welcome button works there. Keep `restoreLicenseFromChromeSync`'s early exit as it is (it runs before the trial starts).

2. The popup is clipped in the "all rows shown" state once the licence feedback line shows. That line is the one the new button turns on.
   Exec measured 599px with `#licenseFeedback` hidden. I re-ran the same state (Playwright + /usr/bin/google-chrome, 360x600: host banner, drawer open, Google button and note shown, unactivated) and got these heights:
   - feedback hidden: 599px
   - feedback "Verifying paid subscription via Google account..." (what pressing the button shows): 619px
   - two-line error feedback (device-limit message): 634px
   - with `extUpdateBanner` also shown: 669px
   - with `reviewMilestoneBanner` or `stepUpAndWinbackBanner` also shown: 689px
   The same states on HEAD measured 526 / 575 / 593 / 593px, so all of them fitted before. `body` is `overflow-y: hidden`, so the footer row (Settings & Tabs, Live Shield Test) is cut off at y=605 (screenshot: /tmp/p137/fb1.png). This happens on Chrome with site access set to "on click", which is exactly when both the banner and the Google button show.
   Fix: do not rely on 1px of spare room. Either let the popup scroll as a safety net (`max-height:600px; overflow-y:auto` on body or the main view), or hide the Google data note while `#licenseFeedback` is visible and shorten the AT10 banner to two lines. Then re-measure with the feedback line visible, including the longest error string. Do not lower font sizes below 12px.

3. The new regression test sidesteps the case that breaks. Step 5 uses a fresh non-Pro harness (`h2`) "because the install trial makes the user Pro", which hides issue 1. Add an assertion on the first harness: after install (trial active), pressing the button calls `getAuthToken` once. With a fetch stub for `chrome-auto-activate` that returns a valid paid licence, check that `licenseKey` becomes the paid key and `plan`/`subscriptionStatus` are no longer the trial values.

## Not issues (checked)
- `restoreLicenseFromChromeSync` returns the same shape as the sync step inside `attemptChromeProfileAutoActivation`. The trial gate (`autoRes.valid`) behaves the same for paid keys restored from sync.
- Message handler and both senders still pass `interactive: true`. Manifest permissions are unchanged.
- No changes to the TR-17 trial start, event names or funnel params.
- No Safari, privacy.html or other-locale edits (owner steps recorded).
