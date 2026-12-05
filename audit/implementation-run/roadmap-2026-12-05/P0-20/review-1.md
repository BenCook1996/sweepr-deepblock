# P0-20 review 1

Verdict: CHANGES REQUESTED (2 issues, both small). The core work is sound and nearly ready.

## What I checked
- `git -C /home/claude/wt/L7 diff`: 5 files (background.js, welcome.html, welcome.js, notes.md, tests/trial-and-cmp.test.mjs). Nothing in safari/, dist/, website/, data/.
- `node --check` background.js and welcome.js: pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46, only E20 fails (Windows-only packaging, pre-existing, ignored per ROLES).
- No em-dashes in added lines. No `trial/start` in welcome.js.
- TR-17: the install block (trial start before tab open) is untouched. welcome.js adds no trial message types. `welcome_tab_choice` keeps its name and is still on the allowlist (background.js:589). It fires only on a real tab click, once per choice, through the existing `SEND_TELEMETRY_EVENT` path. Props `{choice, welcome_flow}` hold no URL or personal data, and both the client and server filters allow them. Ship-date row in notes.md is `PENDING` for the owner. `website/welcome.html` is untouched.
- TR-161: the link goes to `https://sweeprdeepblock.com/welcome?...#welcomeFrictionForm`. That anchor exists (website/welcome.html:175). No 301, no robots change.
- Findings closed: the tab opens in front (`active: details.reason === 'install'`), the Buy tab is no longer the default (setup until 3 days or less are left; Buy when expired), there is a checklist with a live counter (Goal-Gradient), the access step stays "Not done yet" (Zeigarnik), and the first catch ticks step 3 (first value). AT6 copy matches the critic-approved final word for word.
- Canon: "Day 8: blocking pauses unless you subscribe" matches BRIEF ("7-day full Pro trial ... day 8 gates Pro features"). "It never sends me the pages you visit" is the AT6 final that the critic approved after checking it against the code.
- Accessibility: the tabs gain `aria-selected`, `aria-controls` and tab panels with `aria-labelledby`. The counter is a polite live region. Ticks are `aria-hidden`, and the status text carries the state.
- Null-safety in the unit harness holds: the tests run cleanly.

## Executor deviation (4c fixture start date): JUSTIFIED, not a weakening
The old fixture used `trialStartedAt = now - 3d` with `trialExpiresAt = now + 4d5h`, so the trial ran 7d 5h with no bonus days. background.js itself rejects that state as invalid: `isTrialStateValid` caps a trial at `TRIAL_DURATION_MS + bonusDays` with a 60s tolerance (background.js:773, 783-784). The old fixture was therefore an impossible state. It only passed before because the old badge did not check the trial length. The new fixture (`start = expFuture - 7d`) is a real 7-day trial. The "4 days, 5 hours remaining" banner assertion is unchanged, and the badge assertion is now stricter: exact text instead of `/7-Day Pro Trial/`. One side effect: the non-standard-length fallback badge (bonus-day trials) now has no test. See issue 2.

## Issues
1. **Step order does not match the critic-approved AT5 final.** The final reads "1. Allow site access 2. Pin the icon 3. Open a site you use". ROLES rule 4 says to prefer the finals, and plan section 1 quotes this order. But welcome.html lists Pin first and Access second. Site access is also the real dependency: without it nothing is blocked, while pinning is cosmetic. Fix: in `extension/welcome.html`, move `<li id="welcomeStepAccess" ...>` above `<li id="welcomeStepPin" ...>`. Optionally, put `setupState.access` first in the `steps` array in `renderSetupChecklist` (welcome.js) for consistency. The counter maths does not change. ("Open YouTube to see it work" in place of "Open a site you use" is fine. It is more concrete, and the step text stays accurate because any ad or cookie banner ticks it.)
2. **Add a test for the fallback badge that the fixture change left untested.** In `tests/trial-and-cmp.test.mjs`, after 4c, add a harness run for a bonus-day trial. For example: `trialStartedAt: nowMs - 2 * DAY_MS`, `trialExpiresAt: nowMs + 7 * DAY_MS` (9 days, `bonusProDaysEarned: 2`). Assert that the badge matches `/^Your Pro trial is on\. Blocking pauses on \d{1,2} [A-Z][a-z]+ unless you subscribe\.$/` and does NOT contain "Day 8". Also assert that the Set up tab is active (more than 3 days left). This keeps the coverage the old fixture was really giving, and it proves the badge never states a wrong day for extended trials.

## Non-blocking notes (no change needed for approval)
- A 14-day referral trial goes through `markProActivated` and lands on the Key panel, not Set up. This was already the case before (it was Key before as well), and a referral trial does not exist at install time. It is out of scope.
- The tablist still has no arrow-key roving tabindex (the full ARIA tabs pattern). This gap existed before. It could be a P1-37 or a11y follow-up.
- The 60s re-render can switch the default to Buy as the trial crosses the 3-day mark. It never overrides a tab the user picked (`userPickedWelcomeTab`). That behaviour is correct.
