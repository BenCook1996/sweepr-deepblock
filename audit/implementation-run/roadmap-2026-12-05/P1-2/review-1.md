# P1-2 review 1

Verdict: CHANGES REQUESTED (1 issue)

## What I checked
- `git -C /home/claude/wt/L7 diff` (4 files: background.js, popup.html, popup.js, tests/trial-and-cmp.test.mjs) against plan.md and exec.md.
- `node --check` background.js and popup.js: pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail = E20 (Windows-only packaging, ignored per ROLES).
- Greps: `displayActionCountAsBadgeText` appears once (inside `syncActionCountBadgeOption`); `trialEndingSoon` = 1 create, 2 clears, 1 handler; `trialExpiryCheck` untouched; no price, no em-dash in new copy; TR-16 order URLs unchanged; no manifest, server.js, sitemap or _locales changes; git status clean of data/ and extension/_metadata.
- Copy: AT3 matches the critic final verbatim. AT4 is the critic final plus ", so blocking is paused" (plan-sanctioned, true per revokeProState: adBlocking:false). Card copy uses live hours, so no false "tomorrow"/"day 8"; no "£1.99" (correct: intro price varies by currency, server.js PRICING_BY_CURRENCY). Plain UK English, short sentences.
- Accessibility: card has role="status"; dismiss "✕" has aria-label; badge #b45309 with white text and card text #92400e on #fffbeb have adequate contrast.
- Regressions: post-expiry badge behaviour unchanged (revokeProState already wrote silentMode:false before this change). D1 check sits before the silentMode check, so users upgrading mid-trial with a stored silentMode:true still get the D1 warning.

## Extra test-assertion change (exec deviation 1): JUSTIFIED, not a weakening
`assert.match(upgradeCtaText, /Trial Expired/)` -> `assert.match(..., /^Trial ended\. Get Pro to switch blocking back on$/)`. The plan itself rewrites that exact string (ext__popup-AT3), so the old assertion had to change. The new assertion is stricter (anchored, full-string match instead of a loose substring) and still checks the expired state. The neighbouring `tierBadge` and `storeSafetyPill` 'Trial Expired' assertions are kept and still pass. The other test edits (`silentMode` default now false, plus two new `trialEndingSoon` assertions including the exact 24h offset) add coverage, not remove it.

## Issues
1. Missed file: extension/welcome.js still builds activation settings with `silentMode: true` in 3 places, the same pattern the plan changed in popup.js (step 3c):
   - ~:57-64 token (ptk_) activation `const settings = { ... silentMode: true ... }`, written straight to storage; this path can be a trialing licence.
   - ~:102-109 key verify branch for `subStatus === 'active' || subStatus === 'trialing'`, `const settings = { ... silentMode: true ... }` (explicitly covers trials).
   - ~:827-834 `markProActivated(..., finalRes.settings || { ... silentMode: true ... })` fallback.
   Effect: a user who activates a trial from the welcome page still gets silent mode, so the block count stays hidden, which is the Adoption finding "Value is invisible by default" this action closes. Fix: change `silentMode: true` to `silentMode: false` in all 3 (inputs to a fresh settings object, same as popup 3c); afterwards `grep -n "silentMode: true" extension/*.js` must return nothing. Re-run `node --check extension/welcome.js` and the three test files.

## Notes (not blocking, no change requested)
- AT4 final says "Your 7-day trial" also for 14-day referral trials. This is the critic-approved final and the old string had the same wording; leave it.
- Owner step stands: manual browser check of D1/card/day-8 copy and store re-upload with the next extension release.
