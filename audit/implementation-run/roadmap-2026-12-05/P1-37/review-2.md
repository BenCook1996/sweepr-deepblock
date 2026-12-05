# P1-37 review 2

Verdict: CHANGES REQUESTED (2 issues)

What I checked: `git -C /home/claude/wt/L7 diff` (8 files), exec.md "Iteration 1", review-1.md. `node --check` on background.js, popup.js, welcome.js, build-aso-store-listings.mjs: all OK. `node --test` extension-fixes + security-20-pentest + trial-and-cmp: 47 tests, 46 pass, 1 fail (E20, Windows-only, ignored). No stash used; scratch test file created and deleted; `git status` shows only the 8 planned files.

## Round-1 issues

- R1-1 (trial user cannot link a paid plan with the Google button): PARTLY fixed. The `alreadyActive` short-circuit in `attemptChromeProfileAutoActivation` now skips trial entitlements on a click, the popup shows the drawer and button during the trial (`trial-link-mode`), and welcome.js no longer claims "Pro verified" on `alreadyActive`. But the realistic case still fails. See issue 1 below.
- R1-2 (popup clipped with feedback line visible): FIXED. body is now `overflow-y: auto`, which carries over to the viewport, so the popup scrolls at Chrome's 600px cap. I measured it myself (Playwright + /usr/bin/google-chrome, 360x600, host banner, drawer open, Google button shown; script /tmp/p137r2/m.py), scrolled to the bottom each time and checked the footer row (Settings & Tabs, Live Shield Test):
  | mode | feedback | extra banners | height | footer reachable |
  |---|---|---|---|---|
  | unactivated | none | - | 599 | yes, no scroll |
  | unactivated | "Verifying paid subscription via Google account..." (note hidden) | - | 585 | yes, no scroll |
  | unactivated | 2-line device-limit / no-paid / network error | - | 600 | yes, no scroll |
  | unactivated | on-load device-limit ("Paid account found (5/5 ...") | - | 600 | yes, no scroll |
  | unactivated | 2-line error | update | 650 | yes, scrolls |
  | unactivated | 2-line error | update + milestone + step-up | 756 | yes, scrolls |
  | trial (pro-mode) | none / verifying / 2-line error | - | 651 / 637 / 652 | yes, scrolls |
  | trial | 2-line error | update + milestone + step-up | 808 | yes, scrolls |
  All states: scrollWidth 360, no page errors, no font under 12px. Screenshot: /tmp/p137r2/unact-devlimit.png. Nothing is cut off any more.
- R1-3 (test sidesteps the broken case): PARTLY fixed. The test now presses the button on the first harness, but its fetch stub returns 404 for the licence-verify endpoint, which hides issue 1. See issue 2.

## Issues

1. A trial user's Google button press still never reaches Google, and reports a false success, once the trial has synced with the server (the normal case).
   At install, the trial-start sync (background.js ~line 985) calls `syncLicenseBackupToChromeSync({ licenseKey: <server trial key SWEEPR-DB-7D01-...>, plan: 'trial_7d' })`. `syncLicenseBackupToChromeSync` only skips local `SWEEPR-TRIAL-*` keys, so the server trial key is saved as `sweeprLicenseBackup`. When the user then presses the button, `attemptChromeProfileAutoActivation({interactive:true})` correctly passes the `alreadyActive` check, but then calls `restoreLicenseFromChromeSync({ allowOverTrial: true })`. That reads the backup (the trial key), `verifyLicenseWithServer` accepts it (status `trialing`), and the function returns `{ok:true, valid:true, restoredFromSync:true, plan:'trial_7d'}` before any Google call.
   Reproduced in the test harness, with the existing P1-37 test plus a verify stub that answers `valid:true, status:'trialing'` for the 7D01 key:
   - before press: key `SWEEPR-DB-7D01-AAAA-BBBB`, plan `trial_7d`, sync backup = the same trial key
   - press result: `{"ok":true,"valid":true,"restoredFromSync":true,"status":"trialing","plan":"trial_7d","licenseKey":"SWEEPR-DB-7D01-AAAA-BBBB"}`, `getAuthToken` calls: 0, chrome-auto-activate calls: 0, state still trialing.
   User-visible effect: popup shows "✓ Pro Activated via Chrome account!" and welcome.js takes the success path (`markProActivated` + "Pro verified" banner) because `alreadyActive` is not set. The paid user stays on the trial key and loses Pro on day 8. This is the round-1 issue 1 in its most common form.
   Fix: when `allowOverTrial` is true, do not treat a trial backup as a restore. For example, in `restoreLicenseFromChromeSync`, skip the backup if `isTrialOnlyEntitlement({ licenseKey: backupKey, plan: syncRes.sweeprLicenseBackup.plan })` is true or `backupKey === localState.licenseKey`; and/or after `verifyLicenseWithServer`, if `allowOverTrial` and the verified result is a trial (`status === 'trialing'` or plan `trial_7d`/`referral_trial_14d`), return `{ ok:false, reason:'sync_backup_is_trial' }` so the Google check runs. Keep the no-options install/startup path unchanged (it must still restore a backed-up key as before).

2. The P1-37 regression test does not model the real verify endpoint, so it passes while issue 1 is live. Add a `license-verify` / `verify-key` stub to `trialFetch` that returns `{ valid:true, status:'trialing', plan:'trial_7d' }` for the 7D01 trial key, and assert the sync backup holds the trial key before the press. The existing assertions (1 `getAuthToken`, 1 chrome-auto-activate call, paid key replaces trial, `subscriptionStatus` 'active', plan 'annual') must then still pass. Confirm it fails without the fix.

## Not issues (checked)
- Failure on the button during the trial (no paid plan, device limit, cancel, network) does not revoke the trial: the failure paths only write `chromeAutoActivateResult` and return.
- Install/startup call `restoreLicenseFromChromeSync()` with no options; its early exit for an active local entitlement is unchanged.
- welcome.js `alreadyActive` branch now shows "Pro is already on in this browser." instead of a false "Pro verified".
- Paid Pro users and browsers without `chrome.identity` do not get `trial-link-mode`.
