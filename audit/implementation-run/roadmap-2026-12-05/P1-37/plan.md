# P1-37 plan: Rewrite extension welcome and popup copy; make Google identity checks user-initiated

LANE: /home/claude/wt/L7 (branch already contains P0-20, P0-21, P1-2, P1-36). All paths below are relative to the lane root.

## 1. Goal and the findings it closes

- ext__welcome (grade D): AT1 h1 Swap Test fail ("Complete Browser Privacy & Speed"), AT2 metric tiles ("Auto", "MV3"), AT3 em-dash trial banner with jargon ("OTA Delta", "CMP"), AT4 em-dash no-trial badge ("Extension installed — activate Pro"); content issues "Front-Load Information", "Focus on User Outcomes, Not Features", "Use Plain, Everyday Language" (welcome.js trial copy); privacyPricing "Google identity check wording gives no data statement" (AT7 + sub-line).
- ext__popup (grade D): AT10 host permission banner, AT11 Chrome identity button; content issue "Provide Helpful Microcopy at Friction Points" (popup.html:883, 965); "Eliminate Redundancy" (dead sr-compat nodes); UX law "Fitts's Law" (text under 12px); privacyPricing "Google identity auto-check runs at install without a click; the popup button implies it only happens on request" (background.js interactive:false calls).

## 2. Exact changes

### 2.1 extension/background.js: no Google identity call without a click

Keep `attemptChromeProfileAutoActivation` itself unchanged (tests in tests/extension-fixes.test.mjs 3a-3c call it directly with `{ interactive: false }`). Only change the two automatic call sites so they keep the non-identity Chrome Sync licence-backup restore but never touch `chrome.identity`.

a. In `chrome.runtime.onInstalled.addListener` (locate `const autoRes = await attemptChromeProfileAutoActivation({ interactive: false });`, ~line 2193) replace that line with:
```js
    // P1-37: no Google identity call at install. Only restore a paid key the user backed up to browser sync;
    // the Google check runs only when the user presses "Find my paid plan with my Google email".
    const autoRes = await restoreLicenseFromChromeSync();
```
Everything after it (the `startAutomatic7DayTrial` condition using `autoRes.valid`) stays byte-identical. `restoreLicenseFromChromeSync` returns `{ ok, valid, ... }` exactly like the sync step inside `attemptChromeProfileAutoActivation`, so the trial gate behaves the same for synced paid keys.

b. In `chrome.runtime.onStartup.addListener` (locate `await attemptChromeProfileAutoActivation({ interactive: false });`, ~line 2255) replace with:
```js
    // P1-37: no Google identity call at browser start; sync-backup restore only.
    await restoreLicenseFromChromeSync();
```

c. Leave the `CHROME_GOOGLE_AUTO_ACTIVATE` message handler (`interactive: msg.interactive !== false`) unchanged; both senders (popup.js, welcome.js) pass `interactive: true`.

Result check: `grep -n "attemptChromeProfileAutoActivation(" extension/background.js` must show only the function definition and the CHROME_GOOGLE_AUTO_ACTIVATE handler (2 lines).

Do NOT change manifest permissions (`identity`, `identity.email` are asserted by tests/extension-fixes.test.mjs:1335 and tests/e2e-seo-master tier1/tier2; `getProfileUserInfo` is still used by the function's non-interactive branch).

### 2.2 extension/welcome.html

a. h1 (AT1 critic final). Locate:
```html
          <h1 class="obsidian-title">
            Complete Browser Privacy &amp; Speed
          </h1>
```
Replace with:
```html
          <h1 class="obsidian-title" id="welcomeTitle">
            Sweepr DeepBlock is on and blocking with 36,019 rules
          </h1>
```
Keep the `.obsidian-sub` line ("One Pro key for Chrome, Edge, Firefox &amp; Opera. Safari is in App Store review.") unchanged.

b. Metric tiles (AT2 critic final). Replace the four `.metric-card` blocks inside `<div class="metrics-grid">` with:
```html
            <div class="metric-card">
              <div class="metric-val">36,019</div>
              <div class="metric-lbl">blocking rules</div>
            </div>
            <div class="metric-card">
              <div class="metric-val">160</div>
              <div class="metric-lbl">cookie banner types rejected</div>
            </div>
            <div class="metric-card">
              <div class="metric-val">229</div>
              <div class="metric-lbl">tracking tags stripped from links</div>
            </div>
            <div class="metric-card">
              <div class="metric-val">5</div>
              <div class="metric-lbl">devices per licence</div>
            </div>
```
(All four numbers are canonical facts in BRIEF.md: 36,019 static rules, 160 named CMP frameworks, 229 URL params, 5 devices.)

c. Static badge (AT4). Locate `<div class="badge" id="welcomeStatusBadge">Extension installed — activate Pro</div>` and change the text to `Installed. Add your licence key to turn on Pro.`

d. Google identity button (AT7 critic final, plus data sub-line). Locate `<span>Verify Pro with Chrome Google account</span>` inside `#welcomeChromeAutoVerifyBtn` and change to `<span>Find my paid plan with my Google email</span>`. Directly after the closing `</button>` of `#welcomeChromeAutoVerifyBtn` insert:
```html
            <p id="welcomeChromeAutoVerifyNote" style="display:none;margin:6px 0 0;font-size:12px;line-height:1.45;color:#475569;text-align:center;">Runs only when you press it. My licence server gets your Google email to look up your plan.</p>
```

### 2.3 extension/welcome.js

a. Element refs: next to `const welcomeChromeAutoVerifyBtn = document.getElementById('welcomeChromeAutoVerifyBtn');` add:
```js
  const welcomeChromeAutoVerifyNote = document.getElementById('welcomeChromeAutoVerifyNote');
  const welcomeTitleEl = document.getElementById('welcomeTitle');
  const WELCOME_TITLE_DEFAULT = welcomeTitleEl ? welcomeTitleEl.textContent.trim() : '';
  function setWelcomeTitle(text) {
    if (welcomeTitleEl) welcomeTitleEl.textContent = text || WELCOME_TITLE_DEFAULT;
  }
```
(Place it before `renderWelcomeState` is first called; null-guarded because the UI test harness only fakes listed ids.)

b. `formatRemainingVerbose` (locate `function formatRemainingVerbose(expMs)`): change the four return strings so the banner reads "6 days 23 hours left":
- `'0 hours remaining'` -> `'0 hours left'`
- `` `${days} day${days === 1 ? '' : 's'}, ${hours} hour${hours === 1 ? '' : 's'} remaining` `` -> `` `${days} day${days === 1 ? '' : 's'} ${hours} hour${hours === 1 ? '' : 's'} left` ``
- `` `${hours} hour${hours === 1 ? '' : 's'} remaining` `` -> `` `${hours} hour${hours === 1 ? '' : 's'} left` ``
- `'Less than 1 hour remaining'` -> `'Less than 1 hour left'`
(Only caller is `deriveWelcomeTrialState` -> `info.remainingText`, used only in the trial banner title.)

c. Active-trial branch of `renderWelcomeState` (AT3 critic final, with the sync sentence made conditional). Replace:
```js
        welcomeTrialBannerTitle.textContent = info.remainingText
          ? `7-Day Full Pro Trial Active — ${info.remainingText}`
          : '7-Day Full Pro Trial Active';
        welcomeTrialBannerDesc.textContent =
          'No card required. YouTube Shield, 160+ CMP Cookie Auto-Reject + Scroll Unlock, OTA Delta, RAM Tamer, and 5-device sync are active now.';
```
with:
```js
        welcomeTrialBannerTitle.textContent = info.remainingText
          ? `Pro trial: ${info.remainingText}`
          : 'Pro trial is on';
        const tabSyncOn = Boolean(dashboardState.settings && dashboardState.settings.cloudTabSyncEnabled === true);
        welcomeTrialBannerDesc.textContent =
          'No card needed. Sweepr DeepBlock blocks YouTube ads, rejects cookie banners from 160 consent tools and puts idle tabs to sleep.' +
          (tabSyncOn
            ? ' It also saves your recent tabs to your browser sync. Turn that off in the popup under Sync Saved Tab Sessions.'
            : '');
```
Why conditional and "browser sync" (deviation from the critic final's "Chrome Sync"): P0-5 (lane L3, already approved) makes tab sync off by default; this lane still has it on for trials. The disclosure must be true in both states, and the popup row it points to says "Backs up saved tabs to browser sync" (also correct on Edge/Firefox/Opera). Make sure `settings` is in `WELCOME_STATE_KEYS` (it is read as `dashboardState.settings` elsewhere; if missing, add `'settings'`).
Also in this branch, before `applyDefaultWelcomeTab(...)`, add `setWelcomeTitle();` (restores the default h1).

d. Trial-expired branch: add as its first line inside `if (info.isTrialExpired) {` :
```js
      setWelcomeTitle('Your trial has ended. Blocking is paused.');
```
(Reason: the AT1 h1 "is on and blocking" is false after day 8; the badge and P1-2 copy already say blocking pauses. Do not otherwise touch this branch; its em-dash strings are out of scope for this action.)

e. Pro-active branch (`if (dashboardState.proActive && dashboardState.licenseKey) {`): add `setWelcomeTitle();` as its first line.

f. Final free/no-trial branch: replace `badge.textContent = 'Extension installed — activate Pro';` with `badge.textContent = 'Installed. Add your licence key to turn on Pro.';` and add `setWelcomeTitle('Sweepr DeepBlock is installed');` just before it (free installs have no rulesets on, so "blocking" would be false).

g. `renderChromeAutoBanner` activated text: change `` `✓ Pro automatically verified${whoText}${slotsText}${expText}.` `` to `` `✓ Pro verified${whoText}${slotsText}${expText}.` `` (it is no longer automatic).

h. Show the data note with the button: in `if (welcomeChromeAutoVerifyBtn) { if (hasChromeIdentity) { welcomeChromeAutoVerifyBtn.style.display = 'flex'; } ...` add inside the `hasChromeIdentity` block: `if (welcomeChromeAutoVerifyNote) welcomeChromeAutoVerifyNote.style.display = 'block';`

### 2.4 extension/popup.html

a. Host permission banner (AT10 critic final). Replace:
```html
    <span>Site access needed for page ad &amp; cookie blocking</span>
    <button type="button" id="grantHostPermBtn" class="host-perm-btn" data-i18n="uiGrantPermissions">Grant Site Access</button>
```
with:
```html
    <span>Sweepr DeepBlock needs access to websites to block ads and cookie banners. It never sends me the pages you visit.</span>
    <button type="button" id="grantHostPermBtn" class="host-perm-btn" data-i18n="uiGrantPermissions">Allow on all sites</button>
```
`data-i18n` overrides the button text at runtime, so also change:
- `extension/_locales/en/messages.json` `"uiGrantPermissions": { "message": "Grant Site Access to Activate Shield" }` -> `"Allow on all sites"`.
- `scripts/build-aso-store-listings.mjs` en `uiStrings.uiGrantPermissions: 'Grant Site Access to Activate Shield'` -> `'Allow on all sites'` (the script rewrites _locales; keep them in step). Do NOT run that script. Leave the other 8 locales as they are (they already say "allow access to sites" in plain words).

b. Google identity button (AT11 critic final + sub-line). Replace
`<button type="button" id="popupChromeAutoVerifyBtn" class="popup-qr-toggle-btn" style="display:none;color:#047857;">Verify with Chrome Google account</button>`
with:
```html
        <button type="button" id="popupChromeAutoVerifyBtn" class="popup-qr-toggle-btn" style="display:none;color:#047857;">Find my paid plan with my Google email</button>
        <div id="popupChromeAutoVerifyNote" style="display:none;margin-top:4px;font-size:12px;line-height:1.4;color:var(--muted);text-align:center;">Runs only when you press it. My licence server gets your Google email to look up your plan.</div>
```

c. Delete the dead sr-compat nodes (12) and the rule:
- Inside `#storeSafetyCard`: delete the comment `<!-- Hidden compatibility nodes -->` and the 9 lines with ids storeSafetyTitle, storeSafetySub, adsBlockedText, ramBarFill, ramDescriptionText, autoRamToggleBtn, keepSiteAwakeBtn, savedTabsCount, savedTabsList.
- In `.license-input-row`: delete `<button type="button" id="activateKeyBtn" class="sr-compat">Unlock</button>`.
- In `.footer-links`: delete `openDashboardBtn` and `openFullSessionsBtn` sr-compat buttons.
- CSS: delete the block `/* Hidden compatibility nodes so popup.js telemetry/hooks never fail */ .sr-compat { display: none !important; }`.
Check: `grep -c "sr-compat" extension/popup.html extension/popup.js` = 0.

d. Raise all popup text to at least 12px. In the `<style>` block change every `font-size` below 12px to `12px`. Current list (26 rules, locate by selector): `.status-pill` 9px; `.site-status-sub` 10.5px; `.switch-btn.pro-lock` 9.5px; `.btn-chip` 11.5px; `.kbd-tooltip` 10px; `.kbd-badge` 9px; `.telemetry-pill-row` 11px; `.store-pill` 10px; `.license-disclosure-btn` 11px; `.license-input-label` 10px; `.license-auto-hint` 9.5px; `.license-input` 11.5px; `.paste-unlock-btn` 11px; `.link-btn` 11.5px; `.popup-help-btn` 11px; `.popup-seg-btn` 11px; `.popup-engine-title` 11.5px; `.popup-engine-sub` 10px; `.popup-list-tab` 10.5px; `.popup-list-row` 11px; `.popup-mini-btn` 10px; `.popup-list-empty` 11px; `.host-perm-banner` 10.5px; `.host-perm-btn` 10px; `.upgrade-subtitle` 10.5px; `.popup-qr-toggle-btn` 10.5px.
Inline styles: change all 19 `font-size:10px` and the 1 `font-size:11.5px` (`#extForceUpdateDesc`) to `font-size:12px` (licenseFeedback, popupQrStatus, milestone/step-up/trial-ending/cross-sell/review/update banner texts and their buttons).
Search pattern for the check: `grep -nE "font-size: ?([0-9]|1[01])(\.[0-9]+)?px" extension/popup.html` must return 0 lines.
If the render check (section 4, test 7) shows vertical clipping, reduce padding/margins (not font sizes) on the affected rows, and record it in exec.md.

### 2.5 extension/popup.js

a. Remove JS for the deleted nodes:
- Delete the const lookups for `adsBlockedTextEl`, `ramDescEl`, `ramBarFillEl`, `keepSiteAwakeBtn`, `autoRamToggleBtn`, `savedTabsCountEl`, `storeSafetyTitle`, `storeSafetySub`, `activateKeyBtn`, `openDashboardBtn`, `openFullSessionsBtn` (lines 6, 11, 12, 14, 15, 16, 24, 25, 30, 33, 34).
- `renderStoreSafety`: change guard to `if (!storeSafetyCard || !storeSafetyPill) return;` and delete every `storeSafetyTitle.textContent = ...` and `storeSafetySub.textContent = ...` statement (including the multi-line ternaries). The `storeSafetyPill` lines stay byte-identical.
- In `renderState`: delete the `if (adsBlockedTextEl) {...}` block, the `if (savedTabsCountEl) ...` line (keep `const sessions = ...` only if still used elsewhere in the function; otherwise delete it too), the `ramBarFillEl.style.transform = ...` line and the `scaleRatio` const if then unused, the whole `if (autoRamToggleBtn) {...}` block, the `const autoOn = ...` line if then unused, and the whole `ramDescEl.textContent = ...` statement.
- `updateSiteBarState` (or wherever, ~line 378): delete the `if (keepSiteAwakeBtn) {...}` block (and any variable used only by it).
- Delete the `// 1-Click "Keep Site Awake"` listener block and the `// 1-Click Auto-Pilot Background RAM Tamer Toggle` listener block.
- In the `reclaimRamBtn` click handler: delete `ramBarFillEl.style.transform = 'scaleX(0.18)';`, the `if (autoRamToggleBtn) {...}` block and the `if (res.sessions && savedTabsCountEl) {...}` block; replace the last with `if (res.sessions) currentState.cloudTabSessions = res.sessions;` so state stays in sync.
- `handlePopupActivate`: delete the 4 `activateKeyBtn.textContent/disabled` lines; delete `activateKeyBtn.addEventListener('click', handlePopupActivate);` (paste button and Enter key still call `handlePopupActivate`). Do NOT touch the `cloudTabSyncEnabled: true` fallback object there (P0-5 changes it in lane L3; avoid a merge conflict).
- Delete `if (openDashboardBtn) ...` and the `if (openFullSessionsBtn) {...}` block.
After edits, `grep -nE "adsBlockedTextEl|ramDescEl|ramBarFillEl|keepSiteAwakeBtn|autoRamToggleBtn|savedTabsCountEl|storeSafetyTitle|storeSafetySub|activateKeyBtn|openDashboardBtn|openFullSessionsBtn" extension/popup.js` = 0.
Leave the id list in tests/trial-and-cmp.test.mjs (harness fakes ids; extra ids are harmless). The 7b assertion that clicking `keepSiteAwakeBtn` sends no TOGGLE_NEVER_SNOOZE_SITE still passes (no listener). Optionally replace that click with a comment-free assertion that `popup.js` source has no `TOGGLE_NEVER_SNOOZE_SITE` from the main popup; do not delete other assertions.

b. AT11 button reset text: `popupChromeAutoVerifyBtn.textContent = 'Verify with Chrome Google account';` -> `'Find my paid plan with my Google email'`.

c. Show the data note with the button: add `const popupChromeAutoVerifyNote = document.getElementById('popupChromeAutoVerifyNote');` beside the button lookup. Where the button is hidden (`if (popupChromeAutoVerifyBtn) popupChromeAutoVerifyBtn.style.display = 'none';`, ~line 521) also hide the note; where it is shown (`popupChromeAutoVerifyBtn.style.display = hasChromeIdentity ? 'block' : 'none';`, ~line 538) set the note to the same value.

d. `setPopupQrPlaceholder`: `span.style.fontSize = '10px';` -> `'12px'`.

### 2.6 tests/trial-and-cmp.test.mjs (new regression test)

Add one test (same style as the existing install test near the `welcome tab opens in the foreground on install (P0-20 / TR-17)` assertion) that:
1. creates `createBackgroundHarness()` with an online fetchHandler (reuse the pattern of the existing install test),
2. wraps `h.ctx.chrome.identity.getProfileUserInfo` and `getAuthToken` with call counters (keep the original callbacks),
3. fires every `h.listeners.onInstalled` with `{ reason: 'install' }`, then every `h.listeners.onStartup`,
4. asserts both counters are 0, no fetch URL contains `chrome-auto-activate`, and the trial still started (as the existing test checks),
5. then sends `{ type: 'CHROME_GOOGLE_AUTO_ACTIVATE', interactive: true }` via `h.sendPopupMessage` and asserts `getAuthToken` was called once (user-initiated path still works).
Name: `P1-37: install and browser start never call Google identity; the button does`.

## 3. Guardrails (quote) and what NOT to change

- TR-17 (CRM-welcome): "POST /api/trial/start must still fire only on the explicit user action. ... Keep the event names welcome_tab_choice and welcome_friction_survey". This plan does not touch trial start, tab switching or any tracked event; `startAutomatic7DayTrial` and its condition stay byte-identical.
- TR-16 (CRM-checkout-plan-param): "Change only the visible text. A diff of every href in A3/A4/A5 (plan=, winback=, utm_source values) must be byte-identical." Only inline font sizes change on those banners; no href or JS URL may change. Check: `git diff extension/popup.html extension/popup.js | grep -E "^[-+].*(href=|https://)"` shows nothing.
- TR-15: do not touch the paywall variant subtitle (`variant_b_risk_free_14d`, popup.js ~line 555).
- TR-161: keep the /welcome link and `welcomeSiteSurveyLink` as is.
- Hard rules: no em-dashes in new copy; brand "Sweepr DeepBlock"; first person "my licence server"; UK spelling "licence" (noun). Do not claim AI-slop/scam/fake-shop features.
- Do NOT change: manifest.json / other manifests or permissions; `safari/**` copies of popup/welcome (Safari build is in App Store review); website/privacy.html (P0-5 rewrites it in lane L3; see owner step 2); the other 8 locale files; the `cloudTabSyncEnabled: true` fallback objects in popup.js/welcome.js (P0-5 owns them); welcome.js expired-branch em-dash strings, popup AT1-AT9/AT12-AT14 copy (other actions).
- No analytics event names or funnel params change.

## 4. Tests to run

1. `node --check extension/background.js extension/popup.js extension/welcome.js` (run one file per call) and `node --check scripts/build-aso-store-listings.mjs`.
2. `node -e "JSON.parse(require('fs').readFileSync('extension/_locales/en/messages.json','utf8'))"`.
3. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging failures that need Windows; report counts and compare with a run on `git stash` baseline if anything else fails).
4. Greps (each must hold):
   - `grep -n "attemptChromeProfileAutoActivation(" extension/background.js` -> exactly 2 lines (definition + message handler).
   - `grep -n "interactive: false" extension/background.js` -> 0.
   - `grep -c "sr-compat" extension/popup.html extension/popup.js` -> 0 each.
   - `grep -nE "font-size: ?([0-9]|1[01])(\.[0-9]+)?px" extension/popup.html` -> 0; `grep -n "fontSize = '10px'" extension/popup.js` -> 0.
   - `grep -n "Complete Browser Privacy\|Extension installed\|Trial Active —\|OTA Delta, RAM Tamer, and 5-device\|Verify Pro with Chrome\|Verify with Chrome\|Grant Site Access\|automatically verified" extension/welcome.html extension/welcome.js extension/popup.html extension/popup.js extension/_locales/en/messages.json` -> 0.
   - New copy contains no "—" : `git diff -U0 | grep "^+" | grep -c "—"` -> 0.
   - TR-16 href check above -> empty.
5. Copy check: FKGL of the new strings (h1, tiles, banner, badge, AT10, AT11 note) with `computeFkglFromHtml` from tests/e2e-seo-master/lib/master-harness.mjs on a small HTML wrapper; target <= 8.
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` is NOT needed (no website/nav/server change); skip unless a tier test reads popup/welcome text.
7. Render check (popup clipping, since body is `overflow-y:hidden` at 360px): with python Playwright and `/usr/bin/google-chrome` (`executable_path`), open `file://<lane>/extension/popup.html` at viewport 360x600 with an init script that stubs `window.chrome = { runtime: { sendMessage(){}, onMessage:{addListener(){}}, getURL:(p)=>p, getManifest:()=>({version:'1.4.1'}) }, storage:{ local:{ get:async()=>({}), set:async()=>{} }, onChanged:{addListener(){}} }, tabs:{ query:async()=>[], create(){} }, i18n:{ getMessage:()=>'' }, permissions:{ contains:(o,cb)=>cb&&cb(true) } }`. Force-show `#hostPermBanner` (display:flex) and `#popupChromeAutoVerifyBtn` + note; report `document.documentElement.scrollHeight` (must be <= 600), `scrollWidth <= 360`, and the smallest computed font-size of visible text nodes (must be >= 12). Screenshot to `.audit-cache/impl/P1-37/popup-after.png`. Do the same for welcome.html at 1280x800 (`welcome-after.png`) to confirm the tiles fit. Discard any data/ side effects (`git checkout -- data/`).

## 5. Owner steps (cannot be done here)

1. Load the unpacked build in a fresh Chrome profile signed into Chrome: confirm no Google consent prompt or `chrome-auto-activate` request at install or browser restart, and that pressing "Find my paid plan with my Google email" still activates a paid account. Then rebuild (`node scripts/build-store-packages.mjs`) and ship to the stores; port to the Safari build after App Store review (Safari has no identity permission, copy only).
2. When lanes L3 (P0-5) and L7 are merged: in website/privacy.html change the "Google account check" row's "When" cell from "At install and when the browser starts, only if you are signed into Chrome and do not have Pro" to "Only when you press Find my paid plan with my Google email in the extension", and the identity bullet's first sentence from "When you install, and each time the browser starts without Pro, the extension asks Chrome for a Google sign-in token." to "When you press Find my paid plan with my Google email, the extension asks Chrome for a Google sign-in token." Update the Chrome Web Store privacy-practices answer to match.
3. Optional: the 8 non-English `uiGrantPermissions` strings still say "allow site access" in their own words; re-translate "Allow on all sites" if you want exact parity.

## 6. Pages likely to change grade (conservative)

- ext__welcome (D): closes AT1-AT4, the AT7 data statement and "Front-Load Information"/"Focus on User Outcomes" for the hero. Remaining: context-free support payload (Tesler's Law), 11.5-12px labels, Write Conversationally ("we'll reply"), QR card, support fallback to Railway. Likely stays D (possibly C- territory but the rubric caps templated work at C; reviewer to judge). Expected: "to": "D" with resolved list.
- ext__popup (D): closes AT10, AT11, "Provide Helpful Microcopy at Friction Points", "Eliminate Redundancy", "Fitts's Law" (text size part; dismiss targets remain) and the install-time Google check privacy issue. Remaining: AT1-AT5/AT9/AT12-AT14 copy, emoji in promos, tenure gating, 'threats spotted', Information Scent, Visibility of System Status. Likely stays D.
- privacy (D after P0-5): not edited here; after owner step 2 the "install-time Google check" remainder is gone. No regrade in this action.
