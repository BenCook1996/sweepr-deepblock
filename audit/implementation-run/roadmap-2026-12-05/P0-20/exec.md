# P0-20 exec notes

LANE: `/home/claude/wt/L7` (branch `lane/L7`, base 471d209). Not committed.

## Files changed (5; `git diff --stat`: 470 insertions, 55 deletions)
1. `extension/background.js` (+3/-1): welcome tab now `active: details.reason === 'install'` with a TR-17 comment. Trial start block, `startAutomatic7DayTrial`, `registerTrialWithServer`, `TRIAL_START_ENDPOINTS`, telemetry allowlist untouched.
2. `extension/welcome.html` (+184): CSS (3-col seg bar, seg-btn centring, badge 13px/12px radius/1.4 line-height, new `.setup-*` rules); host-permission banner copy to AT6 final and button "Allow on all sites" (dropped `data-i18n="uiGrantPermissions"`); new tab bar Set up / Get Pro / Already paid? with `aria-selected`/`aria-controls` (existing SVGs kept, `data-i18n="uiHaveKey"` dropped); new `welcomePanelSetup` (3 steps, live counter, link to `https://sweeprdeepblock.com/welcome?utm_source=extension&utm_medium=welcome_tab#welcomeFrictionForm`, anchor exists in website/welcome.html:175); `role="tabpanel"` + `aria-labelledby` on key/buy panels; Buy panel now starts `hidden`. All existing IDs kept.
3. `extension/welcome.js` (+278/-? ): new element refs + `WELCOME_FLOW_VERSION='setup_first_v1'`; host-permission helpers (`refreshHostPermBanner`, `applyHostAccess`, `readHostAccess`, `requestSiteAccess`, onAdded/onRemoved listeners; same `CHECK_HOST_PERMISSIONS` message as before); setup checklist (pin via `chrome.action.getUserSettings` / `onUserSettingsChanged` / 3s poll fallback / manual "I have pinned it" with localStorage; access; first catch from `stats.adsBlocked + stats.cookiePromptsDetected`); 3-way `setActiveWelcomeTab`, `applyDefaultWelcomeTab` (never overrides a user pick), `welcome_tab_choice` sent only on explicit tab click via existing `SEND_TELEMETRY_EVENT` with `{choice, welcome_flow}` and a per-choice onceKey; active-trial badge text + default tab rule (Buy only when <=3 days left); expired -> Buy; no-trial -> Setup (Key if a key/draft exists); no-storage fallback -> Setup; `stats` read on load + onChanged; poll timer cleared in `stopWelcomeInterval`. `markProActivated` still forces Key. No `trial/start` anywhere.
4. `tests/trial-and-cmp.test.mjs` (+58): harness IDs; 1a asserts one foreground welcome tab and that an `update` event neither restarts the trial nor opens a second tab; 4c badge exact text, Setup default, no trial message; new 4e (day 5 -> Buy), 4f (expired -> Buy), 4g (source guards: no `trial/start`, `'welcome_tab_choice'` present, `/welcome` link present).
5. `notes.md` (+1): ship-date row in section 5 with `PENDING` date for the owner.

## Deviations from plan
- 4c fixture: `trialStartedAt` changed from `nowMs - 3 * DAY_MS` to `expFuture - 7 * DAY_MS`. The old fixture described a 7d 5h trial (start -3d, expiry +4d5h), which correctly falls into the plan's non-standard-length fallback badge ("Blocking pauses on 9 November ..."), so the plan's exact-text assertion could not pass with it. The new fixture is a real 7-day trial; the "4 days, 5 hours remaining" banner assertion is unchanged and still passes. Assertion message says "day 3" accordingly.
- `onUserSettingsChanged` branch: added the `typeof chrome !== 'undefined'` guard to the first `if` as well (plan asked for it in the listener block).
- Nothing else.

## Tests
- `node --check extension/background.js` and `extension/welcome.js`: pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: baseline (clean HEAD export) 45/46, after 45/46. Only failure both times: E20 (Windows-only packaging, ignored per plan). trial-and-cmp alone: 10/10.
- `node --test tests/e2e-p0/tier1..tier3`: baseline 72/105, after 72/105; failure lists identical (pre-existing, unrelated).
- Greps: `active: details.reason === 'install'` 1 hit; `welcome.html'), active: false` 0; `trial/start` in welcome.js 0; `'welcome_tab_choice'` 1 in background.js and 1 in welcome.js; `sweeprdeepblock.com/welcome` in welcome.html 1 line (href + link text); em-dashes in added lines 0; diff touches only the 5 planned files (no safari/, dist/, website/, data/).
- Headless Chrome (Playwright, file://, no extension APIs) at 1280 and 390 px: 0 console/page errors; Set up panel visible by default, Buy and Key hidden; counter "0 of 3 done"; manual pin button shown (no `chrome.action`); no horizontal overflow; clicking Get Pro switches panel and sets `aria-selected="true"`.

## Owner steps (unchanged from plan section 6)
Fresh-profile install check (TR-17/TR-161), rebuild packages with `scripts/build-store-packages.mjs` and upload to stores, then replace `PENDING` in notes.md and annotate GA4/CRM.

## Iteration 1 (fixes for review-1.md)
1. Step order now matches the AT5 final: in `extension/welcome.html` the `welcomeStepAccess` item moved above `welcomeStepPin` (order: Allow site access, Pin the icon, Open YouTube). In `extension/welcome.js` `renderSetupChecklist` the `steps` array now lists `setupState.access` first (counter maths unchanged).
2. Added test 4c2 in `tests/trial-and-cmp.test.mjs`: a 9-day bonus trial (`bonusProDaysEarned: 2`, started 2 days ago, 7 days left). Asserts the badge matches `/^Your Pro trial is on\. Blocking pauses on \d{1,2} [A-Z][a-z]+ unless you subscribe\.$/`, does not contain "Day 8", and that the Set up tab is the default.

Tests: `node --check` welcome.js and background.js pass. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass, only E20 fails (Windows-only packaging, pre-existing, ignored per ROLES). No commit.
