# P0-20 review 2

Verdict: APPROVED.

## Round-1 issues
1. Step order: FIXED. `extension/welcome.html` now lists `welcomeStepAccess` (Allow site access), then `welcomeStepPin` (Pin the icon), then `welcomeStepSee` (Open YouTube to see it work). This matches the AT5 final order. `renderSetupChecklist` in `extension/welcome.js:337` now builds `steps` as `[setupState.access, setupState.pinned, setupState.seen]`, or without the pin step when pin is hidden. The counter maths is unchanged.
2. Fallback badge test: FIXED. The new 4c2 in `tests/trial-and-cmp.test.mjs` is a 9-day bonus trial (`bonusProDaysEarned: 2`, started 2 days ago, 7 days left). It asserts that the badge matches the "Blocking pauses on <date> unless you subscribe." regex, that it does not contain "Day 8", and that Set up is the default tab. It runs and passes.

## Re-run checks
- `node --check` on extension/background.js and extension/welcome.js: pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46. The one failure is E20, which needs Windows for packaging. It failed before this change too, and ROLES says to ignore it.
- Em-dashes in added lines: 0. `git status` shows only the 5 planned files, with nothing in data/, safari/, dist/ or website/.
- TR-17 and TR-161 still hold, and nothing in the iteration touches the install/trial block, the telemetry or the /welcome link.

## New issues
None.
