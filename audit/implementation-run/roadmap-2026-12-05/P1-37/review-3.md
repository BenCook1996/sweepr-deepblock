# P1-37 review 3

Verdict: APPROVED

What I checked: `git -C /home/claude/wt/L7 diff` (8 files), exec.md "Iteration 2", review-2.md. No `git stash` used; baseline via throwaway worktree /tmp/base-p137r3 (removed). Scratch test file created in the lane and deleted.

## Round-2 issues

1. Trial key in sync backup short-circuited the Google button: FIXED. `restoreLicenseFromChromeSync({ allowOverTrial: true })` now returns `sync_backup_is_trial` (a) before verifying when the backup key equals the local key or is a trial by key/plan, and (b) after verifying when the server says trialing / trial plan. Both guards are gated on `allowOverTrial`, so the no-options install/startup calls are unchanged.
   Reproduced (scratch harness, verify stub answers `valid:true, status:'trialing', plan:'trial_7d'` for SWEEPR-DB-7D01-AAAA-BBBB):
   - before press: local key 7D01 trial, `sweeprLicenseBackup` = `{licenseKey: 7D01..., plan: 'trial_7d'}`
   - press: getAuthToken 1, chrome-auto-activate 1, result `ok/valid`, no `alreadyActive`/`restoredFromSync`; after: key SWEEPR-DB-PAID-CCCC-DDDD, status active, plan annual, sync backup now the paid key.
   Extra case: trial user whose sync backup holds a PAID key: the button restores the paid key from sync without asking Google (sensible).
2. Test did not model the verify endpoint: FIXED. The P1-37 test stubs license-verify/verify-key (trialing for 7D01, active for the paid key) and asserts the sync backup holds the trial key before the press. Fail-without-fix: in a throwaway worktree with the full diff applied minus only the two `sync_backup_is_trial` guards, the P1-37 test fails (pass 0 / fail 1, "expected 1, actual 0" on getAuthToken). With the fix it passes.

## Install/startup restore path (regression check)
Scratch harness, no Google stubs touched:
- install with `sweeprLicenseBackup` = paid key: key restored, status active, plan annual, proActive true; trial/start calls 0; getAuthToken 0, getProfileUserInfo 0, chrome-auto-activate 0.
- startup (local trial_expired, not Pro) with paid backup: key restored, active; Google calls 0.

## Tests
- node --check background.js, popup.js, welcome.js, build-aso-store-listings.mjs: OK; en messages.json parses.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 47 tests, 46 pass, 1 fail (E20, Windows-only, ignored).
- popup.html: 0 font sizes under 12px. Only added line with an em-dash is the pre-existing milestone banner (font size change only, copy out of scope).

## Issues
None.
