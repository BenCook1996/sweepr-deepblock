# P1-2 exec notes

Lane: /home/claude/wt/L7. Not committed.

## Files changed (4)

- extension/background.js (+~60/-~40): `TRIAL_WARNING_WINDOW_MS`; trial and new-activation defaults `silentMode: false` (2 places); `scheduleTrialExpiryAlarm` now also creates `trialEndingSoon` (expiry - 24h, min now+30s); new helpers `isInTrialFinalDay` and `syncActionCountBadgeOption`; `trialEndingSoon` cleared next to `trialExpiryCheck` (2 places); `trialEndingSoon` alarm handler; amber `D1` badge (#b45309) in `updateActionBadge` after '!' and 'OFF', with extra storage keys and updated comment; all 5 `setExtensionActionOptions` call sites routed through the helper (onStartup also redraws the badge). `displayActionCountAsBadgeText` now appears once.
- extension/popup.html (+9): `#trialEndingCard` (role="status", See plans button, dismiss button with aria-label) after the A4 banner.
- extension/popup.js (+~40/-~10): final-day card first in the promo chain (hours-left copy, /pricing?src=popup, 1-day dismiss via `trialEndingDismissedAt`, null-guarded); priority comment updated; day-8 copy: storeSafetyTitle "Trial ended", storeSafetySub "Blocking is paused. Pick a plan to turn it back on.", upgrade CTA "Trial ended. Get Pro to switch blocking back on" (ext__popup-AT3 final verbatim), subtitle "Your 7-day trial has ended, so blocking is paused. Pro brings back YouTube ad blocking, cookie banner rejection and tab sleeping on up to 5 devices." (ext__popup-AT4 final plus ", so blocking is paused", as the plan specified); 3 popup activation fallbacks `silentMode: false`.
- tests/trial-and-cmp.test.mjs (+8/-2): trial default `silentMode` now asserts false; new `trialEndingSoon` assertions (exists, fires exactly 24h before `trialExpiresAt`); expired-popup CTA assertion updated (see deviation).

## Deviations from the plan

1. tests/trial-and-cmp.test.mjs line ~869: `assert.match(upgradeCtaText, /Trial Expired/)` failed because the plan rewrites that exact string (AT3). It asserts the expired-state copy, not a default, so it was outside the plan's literal "update only defaults" rule, but the plan itself changes the string. Updated to `/^Trial ended\. Get Pro to switch blocking back on$/`. The tierBadge and storeSafetyPill 'Trial Expired' assertions are unchanged and still pass (those strings were not changed, per plan).
No other deviations.

## Tests

- `node --check` background.js and popup.js: pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail = E20 (build-store-packages, Windows-only, ignored per ROLES). Before the CTA assertion update, M2 subtest 4 also failed (deviation 1).
- Greps: `displayActionCountAsBadgeText` count 1; `trialEndingSoon` = 1 create, 2 clears, 1 handler; no `silentMode: true` in background.js/popup.js; no added lines with "—" or "1.99".
- Temporary harness check (file created in tests/ and deleted afterwards): with trial expiring in 3h, `updateActionBadge` sets 'D1' and the helper sets `displayActionCountAsBadgeText:false`; with 3 days left, badge shows the count and the option is true. Popup: 5h left shows the card "Your free trial ends in 5 hours. After that, ads come back until you pick a plan."; 3 days left hides it; dismissed 1h ago hides it.
  Note: in the background harness the tamper guard revokes an unverified local trial asynchronously after load, so the helper check used a fixed storage stub.
- No data/ or extension/_metadata side effects in git status.

## Leftovers (out of scope, per plan)

Other expired strings with em-dashes remain in popup.js (~:316 "Your 7-day Pro trial has expired...", ~:329 "Trial expired — upgrade to restore Site Shield", ~:454, ~:496). Popup `deriveTrialState.isActiveTrial` only matches status 'trialing' or plan 'trial_7d' (referral trials rely on status 'trialing'), unchanged.

## Owner steps

Manual browser check and store re-upload as listed in plan.md.

## Iteration 1
Fixes for review-1.md (1 issue raised, 1 fixed).
1. extension/welcome.js: changed `silentMode: true` to `silentMode: false` in all 3 activation settings objects (token ptk_ activation ~:61, key verify active/trialing branch ~:113, markProActivated fallback ~:831), matching popup.js step 3c. `grep -n "silentMode: true" extension/*.js` now returns nothing.

Tests: `node --check extension/welcome.js` OK. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail (E20, Windows-only packaging, ignored per ROLES). git status: only the 5 intended files modified (no data/ or extension/_metadata changes). Not committed.
