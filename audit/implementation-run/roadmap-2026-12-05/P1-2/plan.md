# P1-2 plan: Warn before the trial ends and show the block count during the trial

Lane worktree: `/home/claude/wt/L7` (HEAD b193791, P0-21). Edit only there.

## Goal and findings closed

Source: `journeys.json` / `journeys.md`, stage **Adoption (grade D)**, plus `pages/ext__popup.json`.

1. Adoption: "Value is invisible by default: silent mode is on during the trial so the toolbar badge shows no block count." Evidence: background.js:991 and :1223 `silentMode: true`; :2287-2288 empty badge in silent mode.
2. Adoption: "No pre-expiry warning: there is no day-5/6 notice; on day 8 blocking stops silently (adBlocking:false) and the user only learns when ads return." Evidence: background.js:1744 (revokeProState).
3. `ext__popup` aiTells **ext__popup-AT3** (popup.js:529 "Trial Expired — Upgrade to Pro") and **ext__popup-AT4** (popup.js:551 "Your 7-day Pro trial ended. Upgrade to restore YouTube Shield, ..."), which are the day-8 surfaces this action rewrites. Use the critic finals.

Action guardrails: `null` (no TR-id cited). General rules in ROLES.md still apply.

## Key facts found in the code (read before editing)

- An alarm named **`trialExpiryCheck` already exists**: it fires AT expiry and runs `enforceStoredSubscriptionIntegrity({force:true})` (background.js:865-872 `scheduleTrialExpiryAlarm`, handler at :2632). Tests assert it (tests/trial-and-cmp.test.mjs:600, :728). **Do NOT reuse or rename it.** The day-6 warning gets a NEW alarm: `trialEndingSoon`.
- Badge: `updateActionBadge()` (background.js ~:2259) sets a global badge. When `displayActionCountAsBadgeText` is true, Chrome's per-tab DNR count wins over a global badge text, so a 'D1' badge would be hidden on tabs with blocks. The plan therefore routes every `setExtensionActionOptions` call through one helper that turns the count off during the final 24 hours.
- Price: `PRICING_BY_CURRENCY` (server.js:243-250) gives the intro month as £1.99 / $1.99 / €1.99 but CA$2.99, A$2.99, NZ$2.99, ¥290. The extension does not know the user's currency, so **"Plans from £1.99" would be false for some users. Do not put a price in the extension copy.** Link to /pricing, which shows local prices.
- "Ads come back on day 8" / "tomorrow": the card shows inside a 24-hour window, so "tomorrow" can be wrong (it can end later today), and referral trials last 14 days, so "day 8" can be wrong. Use the live hours count instead.
- Popup test harness returns `null` for unknown element ids (tests/trial-and-cmp.test.mjs:439), so every new DOM lookup must be null-guarded.

## Exact changes

### 1. extension/background.js (1 file)

**1a. New constant** next to `TRIAL_DURATION_MS` (line ~14):
```js
const TRIAL_WARNING_WINDOW_MS = 24 * 60 * 60 * 1000;
```

**1b. Trial defaults show the count.** In `startAutomatic7DayTrial` locate
```js
  const trialSettings = {
    adBlocking: true,
    cookieAutoClose: true,
    trackerProtection: true,
    silentMode: true,
```
change `silentMode: true` to `silentMode: false`.

In `applyVerifiedLicenseActivation`, in the `: {` (not previously Pro) branch of `nextSettings` locate
```js
        adBlocking: true,
        silentMode: true,
        autoRamTamer: tabsDiscardSupported,
```
change `silentMode: true` to `silentMode: false`. (Product decision, per the audit: show the count by default; users can still switch on silent mode with the existing toggle. Do NOT auto-switch to silent after day 7: that would hide proof from paying users and silently override a setting.) The `priorState.proActive` branch (keeps the user's own settings) is unchanged.

**1c. Helpers.** Add directly after `scheduleTrialExpiryAlarm` (keep that function, extend it as below):
```js
function isInTrialFinalDay(store) {
  const st = store || {};
  if (!st.proActive) return false;
  const status = String(st.subscriptionStatus || '').toLowerCase();
  const plan = String(st.plan || '').toLowerCase();
  const isTrial = status === 'trialing' || plan === 'trial_7d' || plan === 'referral_trial_14d';
  const msLeft = Number(st.trialExpiresAt || 0) - Date.now();
  return isTrial && msLeft > 0 && msLeft <= TRIAL_WARNING_WINDOW_MS;
}

async function syncActionCountBadgeOption(passedSettings) {
  try {
    if (
      !chrome.declarativeNetRequest ||
      typeof chrome.declarativeNetRequest.setExtensionActionOptions !== 'function'
    ) {
      return;
    }
    const store = await chrome.storage.local.get(['settings', 'proActive', 'subscriptionStatus', 'plan', 'trialExpiresAt']);
    const settings = passedSettings || (store && store.settings) || DEFAULT_STATE.settings;
    const showCount = settings.silentMode === false && !isInTrialFinalDay(store);
    await chrome.declarativeNetRequest
      .setExtensionActionOptions({ displayActionCountAsBadgeText: showCount })
      .catch(() => {});
  } catch (e) {}
}
```
`DEFAULT_STATE` is defined at ~:540, before use at runtime; that is fine (functions are called later).

**1d. Schedule the warning alarm with the expiry alarm.** Replace the body of `scheduleTrialExpiryAlarm` so it also creates `trialEndingSoon`:
```js
function scheduleTrialExpiryAlarm(trialExpiresAt) {
  const expMs = Number(trialExpiresAt || 0);
  if (expMs > Date.now() && typeof chrome !== 'undefined' && chrome.alarms && chrome.alarms.create) {
    try {
      chrome.alarms.create('trialExpiryCheck', { when: expMs });
    } catch (e) {}
    try {
      // P1-2: warn in the last 24 hours (badge 'D1' + popup card). Chrome needs >= 30s ahead.
      const warnAt = Math.max(expMs - TRIAL_WARNING_WINDOW_MS, Date.now() + 30000);
      if (warnAt < expMs) chrome.alarms.create('trialEndingSoon', { when: warnAt });
    } catch (e) {}
  }
}
```
Every existing caller (lines ~951, 1026, 1284, 1972, 2019, 2051) then schedules both. No caller changes.

**1e. Clear it wherever `trialExpiryCheck` is cleared** (2 places):
- `applyVerifiedLicenseActivation`: `Promise.resolve(chrome.alarms.clear('trialExpiryCheck')).catch(() => {});` (the `!isTrialPlan` branch, ~:1282): add on the next line `Promise.resolve(chrome.alarms.clear('trialEndingSoon')).catch(() => {});`
- `revokeProState` (~:1759): same, add the `trialEndingSoon` clear after the `trialExpiryCheck` clear.

**1f. Alarm handler.** In `chrome.alarms.onAlarm.addListener`, directly after the `if (alarm.name === 'trialExpiryCheck') {...}` block add:
```js
  if (alarm.name === 'trialEndingSoon') {
    await updateActionBadge();
    await syncActionCountBadgeOption();
    return;
  }
```

**1g. 'D1' badge in `updateActionBadge`.**
- Extend the storage keys: `['stats', 'settings', 'pausedSites', 'proActive', 'hostPermissionsGranted', 'activationRescueBadge']` becomes `[... 'activationRescueBadge', 'subscriptionStatus', 'plan', 'trialExpiresAt']`.
- After the paused-site (`'OFF'`) block and BEFORE `const silentMode = settings.silentMode !== false;` insert:
```js
    if (isInTrialFinalDay(stored)) {
      chrome.action.setBadgeText({ text: 'D1' });
      chrome.action.setBadgeBackgroundColor({ color: '#b45309' });
      return;
    }
```
(#b45309 gives white badge text about 5:1 contrast; do not use #f59e0b, which fails.) Order stays: '!' (setup problem) > 'OFF' (paused site) > 'D1' > count.
- Update the comment above the function: add a line `// - Shows "D1" (amber #b45309) in the last 24 hours of a trial (P1-2)` and change "Otherwise stays completely empty in 100% Silent Mode" to "Otherwise stays empty in Silent Mode".

**1h. Route every count-badge toggle through the helper** (5 call sites; locate by content):
1. `startAutomatic7DayTrial`: the block calling `.setExtensionActionOptions({ displayActionCountAsBadgeText: false })` (~:1034-1041) -> replace the whole `if (chrome.declarativeNetRequest && ...) {...}` block with `await syncActionCountBadgeOption(trialSettings);`
2. `applyVerifiedLicenseActivation`: block with `displayActionCountAsBadgeText: nextSettings.silentMode === false` -> `await syncActionCountBadgeOption(nextSettings);`
3. `onInstalled`: block with `displayActionCountAsBadgeText: latestSettings?.silentMode === false` -> `await syncActionCountBadgeOption((refreshedState && refreshedState.settings) || merged.settings);`
4. `onStartup`: block with `displayActionCountAsBadgeText: Boolean(st?.settings && st.settings.silentMode === false)` -> `await syncActionCountBadgeOption(st && st.settings);` (keep the `const st = await chrome.storage.local.get(['settings']);` line or inline it; either is fine). Also add `await updateActionBadge();` right after it so a restart inside the final day redraws 'D1'.
5. `TOGGLE_SETTING` handler `if (key === 'silentMode') {...}`: block with `displayActionCountAsBadgeText: !current.silentMode` -> `await syncActionCountBadgeOption(current);` (keep the `updateActionBadge(...)` call above it).

After this, `grep -n "displayActionCountAsBadgeText" extension/background.js` must show exactly ONE hit (inside the helper).

### 2. extension/popup.html (1 file)

Directly after the closing `</div>` of `<div id="stepUpAndWinbackBanner" ...>` (~:994-1000), add a new card (same amber style as the A4 banner, accessible labels):
```html
  <!-- P1-2: last 24 hours of the trial -->
  <div id="trialEndingCard" role="status" style="display:none;margin-top:8px;padding:8px 10px;border-radius:10px;background:#fffbeb;border:1px solid #f59e0b;align-items:center;justify-content:space-between;gap:6px;">
    <span id="trialEndingText" style="font-size:10px;font-weight:700;color:#92400e;">Your free trial ends soon. After that, ads come back until you pick a plan.</span>
    <div style="display:flex;gap:4px;flex-shrink:0;">
      <button type="button" id="trialEndingPlansBtn" style="background:#b45309;color:#fff;border:none;border-radius:6px;padding:5px 8px;font-size:10px;font-weight:800;cursor:pointer;">See plans</button>
      <button type="button" id="trialEndingDismissBtn" aria-label="Hide this notice" style="background:transparent;color:#92400e;border:1px solid #fcd34d;border-radius:6px;padding:4px 6px;font-size:10px;font-weight:700;cursor:pointer;">✕</button>
    </div>
  </div>
```

### 3. extension/popup.js (1 file)

**3a. Final-day card in the promo chain.** In the "Promo banners" block (~:564-720):
- Add lookups next to the others (null-safe):
```js
    const trialEndingCard = document.getElementById('trialEndingCard');
    const trialEndingText = document.getElementById('trialEndingText');
    const trialEndingPlansBtn = document.getElementById('trialEndingPlansBtn');
    const trialEndingDismissBtn = document.getElementById('trialEndingDismissBtn');
```
- `const promoBanners = [stepUpAndWinbackBanner, ...]` -> put `trialEndingCard` first in the array.
- Add `'trialEndingDismissedAt'` to the `chrome.storage.local.get([...])` key list in that block.
- Update the priority comment to: `// Priority: expired-trial CTA > trial final day (P1-2) > step-up / win-back (A4) > milestone (A3) > review ask > cross-sell (A5).`
- Directly after `if (trialInfo.isTrialExpired) return;` insert:
```js
          // 1b. P1-2: last 24 hours of the trial. No price here: the intro price differs by currency.
          const trialMsLeft = trialInfo.isActiveTrial ? trialInfo.expiresAtMs - now : 0;
          if (
            trialEndingCard &&
            trialMsLeft > 0 &&
            trialMsLeft <= 24 * 3600 * 1000 &&
            !dismissedWithin(ps.trialEndingDismissedAt, 1)
          ) {
            const hoursLeft = Math.max(1, Math.ceil(trialMsLeft / 3600000));
            if (trialEndingText) {
              trialEndingText.textContent = `Your free trial ends in ${hoursLeft} hour${hoursLeft === 1 ? '' : 's'}. After that, ads come back until you pick a plan.`;
            }
            if (trialEndingPlansBtn) {
              trialEndingPlansBtn.onclick = () => {
                chrome.tabs.create({ url: 'https://sweeprdeepblock.com/pricing?src=popup' });
              };
            }
            if (trialEndingDismissBtn) {
              trialEndingDismissBtn.onclick = () => {
                chrome.storage.local.set({ trialEndingDismissedAt: Date.now() });
                trialEndingCard.style.display = 'none';
              };
            }
            trialEndingCard.style.display = 'flex';
            return;
          }
```
(Note `now` and `dismissedWithin` are already defined at the top of that callback.)

**3b. Day-8 copy (critic finals + action line).** Locate by content:
- `storeSafetySub.textContent = '7-day Pro trial ended — upgrade to restore protection';` -> `storeSafetySub.textContent = 'Blocking is paused. Pick a plan to turn it back on.';`
- `storeSafetyTitle.textContent = 'Trial Expired';` -> `storeSafetyTitle.textContent = 'Trial ended';` (storeSafetyPill 'Trial Expired' unchanged; it is a short pill.)
- `if (upgradeCtaTextEl) upgradeCtaTextEl.textContent = 'Trial Expired — Upgrade to Pro';` -> `'Trial ended. Get Pro to switch blocking back on'` (ext__popup-AT3 final, verbatim).
- In the `upgradeSubtitleEl` expired branch: `'Your 7-day Pro trial ended. Upgrade to restore YouTube Shield, Cookie Auto-Reject, OTA Delta, RAM Tamer & 5-device sync.'` -> `'Your 7-day trial has ended, so blocking is paused. Pro brings back YouTube ad blocking, cookie banner rejection and tab sleeping on up to 5 devices.'` (ext__popup-AT4 final with ", so blocking is paused" added to carry the action's day-8 message; record this small merge in exec.md).

**3c. Popup activation fallbacks match the new default** (3 places, locate by content; they build a fresh settings object after a key/QR activation):
- in `directVerifyFromPopup` (`const newSettings = {` before `const isTrialPlan = ...`, ~:1059-1066),
- the `currentState.settings = (finalRes && finalRes.settings) || {` fallback (~:1157-1165),
- the device-link poll `const newSettings = {` (~:1338-1345):
change `silentMode: true` to `silentMode: false` in each. Note: the popup-side direct write does not call the helper; background's `TOGGLE_SETTING` / next `updateActionBadge` cover the badge. Do not add new message types for this.

### 4. tests/trial-and-cmp.test.mjs (1 file, expectation update only)

- Line ~593: `assert.equal(online.localStore.settings.silentMode, true);` -> `assert.equal(online.localStore.settings.silentMode, false, 'trial shows the block count by default (P1-2)');`
- Add after the existing `trialExpiryCheck` assertion (~:600):
```js
    assert.ok(online.alarmsCreated.has('trialEndingSoon'), 'trialEndingSoon warning alarm must be scheduled (P1-2)');
    assert.equal(
      online.alarmsCreated.get('trialEndingSoon').when,
      online.localStore.trialExpiresAt - 24 * 60 * 60 * 1000,
      'warning fires 24 hours before the trial ends'
    );
```
Leave other `silentMode: true` fixtures in tests alone (they are inputs, not defaults). If any other assertion fails because of the new default, update it only if it asserts the trial/activation default, and list it in exec.md.

Total: 4 files (background.js, popup.js, popup.html, tests/trial-and-cmp.test.mjs).

## Guardrails and do-NOT-change list

- No TR guardrail is cited by this action. Respect ROLES.md rules: no em-dashes in new copy, plain UK English, brand name not needed in these strings, no hype.
- Do NOT rename, reuse or reschedule `trialExpiryCheck` (expiry enforcement; tested).
- Do NOT change any order/checkout URL or utm params in existing banners (TR-16 comment at popup.js:567 "Order URLs (plan=, winback=, utm_source=, utm_medium=) are unchanged"). `upgradeCtaBtn` keeps `https://sweeprdeepblock.com/order?utm_source=extension&utm_medium=popup`.
- New link uses `&src`-style param as given in the action: `/pricing?src=popup` (a new value, no existing param changed).
- Do NOT put a price in the extension copy (currency varies; see facts above). Do NOT claim scam/AI-slop features.
- Do NOT use `chrome.notifications` (needs a new manifest permission; out of scope, would trigger store re-review warnings). No manifest changes at all.
- Do NOT touch POST /api/trial/start, trial duration, revokeProState's settings object, or server.js.
- Do NOT change `_locales` files; these banner strings are English-only like the existing A3/A4/A5 banners.
- Not in scope (leave, mention in exec.md as leftovers): other em-dash expired strings at popup.js ~:316 ("🔒 Your 7-day Pro trial has expired..."), ~:329 ("Trial expired — upgrade to restore Site Shield"), ~:454, ~:496.

## Tests to run

1. `node --check extension/background.js && node --check extension/popup.js`
2. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 and the Safari packaging suite: Windows only). All must pass, including the two new assertions.
3. Targeted greps:
   - `grep -c "displayActionCountAsBadgeText" extension/background.js` -> 1
   - `grep -n "trialEndingSoon" extension/background.js` -> create (in scheduleTrialExpiryAlarm), 2 clears, 1 handler
   - `grep -n "silentMode: true" extension/background.js extension/popup.js` -> no hits
   - `grep -n "1.99" extension/popup.js extension/popup.html` -> no new hits from this change
   - New strings contain no "—": `grep -n "trialEnding" extension/popup.js extension/popup.html | grep "—"` -> none
4. Small node check (optional but recommended): load background.js in the existing test harness (as trial-and-cmp does), set `trialExpiresAt = now + 3h`, `proActive: true`, `subscriptionStatus: 'trialing'`, call `updateActionBadge()` and confirm `setBadgeText` received `'D1'`; with `trialExpiresAt = now + 3 days` it must not.
5. `node scripts/technical-seo-audit.mjs` not needed (no website files changed). e2e tiers not needed.

After tests: `git -C /home/claude/wt/L7 checkout -- data/ && rm -rf /home/claude/wt/L7/extension/_metadata` if tests touched them (reviewer does this before commit anyway).

## Owner steps

- Manual check in a real browser before release (cannot be done here): load the unpacked extension, set `trialExpiresAt` in chrome.storage.local to now + 2 hours via DevTools on the service worker, then (a) confirm the toolbar shows amber 'D1' on a page with ads, (b) open the popup and see "Your free trial ends in 2 hours..." with "See plans" opening /pricing?src=popup, (c) after expiry confirm the popup reads "Blocking is paused. Pick a plan to turn it back on." / "Trial ended. Get Pro to switch blocking back on". Note: the DevTools write may trip the storage tamper guard; if so, test with a fresh install and Chrome's clock moved forward 6 days instead.
- Ship as part of the next extension release (store re-upload is an owner step for all extension changes).

Action status for the reviewer: code part fully doable here, so "done" (the manual browser check is a release check, not a blocker). If the reviewer wants it strict, "partial" with the ownerStep above.

## Pages likely to change grade

- `ext__popup` (currently D): resolves ext__popup-AT3 and ext__popup-AT4 (day-8 copy), adds visible status in the trial. Many other D-level issues remain on that page (Fogg / cross-sell gating, AT8, AT10, other em-dash strings), so **grade stays D**; list AT3 and AT4 as "resolved".
- Journey "Adoption" (D) is not a page; the two Adoption findings above are closed by this action but no page grade moves because of them.
- No website page changes.
