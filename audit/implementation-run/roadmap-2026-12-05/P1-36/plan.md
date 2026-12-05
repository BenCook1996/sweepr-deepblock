# P1-36 plan: Make the companion apps say what they do and stop spending licence seats

LANE worktree: `/home/claude/wt/L7` (branch lane/L7). All edits there only.

## Goal and audit findings closed

Action fix (actions.json): "Android companion home headline: 'This app does not block ads. Use Firefox for Android with the Sweepr DeepBlock add-on.' with an AMO button; do not register the companion as one of the 5 device seats; Safari container: add 'Safari asks for access to all websites. That is how blocking works; nothing leaves your device.' at the permission step and a 'What next' line; add privacy and terms links; re-enable zoom."

`app__android-companion` (grade C), findings closed:
- UX law **Mental Model** (Fail): app filters nothing, home does not say so. Fixed by the new home headline + AMO button.
- Content **Front-Load Information** (Needs Work): honest line buried on secondary tabs. Fixed (headline on home).
- Privacy/pricing: "Activating Pro spends a licence seat on an app with no Pro feature (index.html:411-414)". Fixed by removing activation from the app (audit option 1: "Remove activation from the app").
- Privacy/pricing: "No privacy policy link in the app". Fixed (footer links: privacy + terms).
- Responsive (mobile): "Pinch-zoom disabled (index.html:5)". Fixed.
- Responsive (mobile): "10px uppercase labels (index.html:373)". Fixed as a side effect (that card is deleted).
- UX law **Visibility of System Status** (Needs Work): "proBadge set to 'PRO ACTIVE' ... before verification". Fixed as a side effect (badge and licence state removed).
- UX law **Occam's Razor** (Needs Work), partly: power orb deleted (deleteList item). Drawer and theme toggle stay (out of scope, see below).
- Lifecycle **Adoption**: "the app does not move the user to the place where blocking happens". Fixed (primary AMO button).
- aiTells applied: AT1 (title), AT3 (coverage row), AT4 (delete planned row), AT5 (DNS active message). AT2 adapted (its "links your phone to your Pro licence" is no longer true). AT6/AT7 are superseded: the activation card they rewrite is removed by this action.

`app__safari-container` (grade C), findings closed:
- Content **Provide Helpful Microcopy at Friction Points** (Needs Work): no reassurance at the all-websites permission. Fixed (AT3-style reassurance on iOS and macOS).
- UX law **Zeigarnik Effect** (Needs Work): no next step after the extension is on. Fixed ("What next" line).
- Privacy/pricing: "No link to the privacy policy or terms from the app". Fixed (footer links opening in the default browser, per verifier correction).
- Lifecycle **Onboarding** (partly): where to enter a key is now explained.
- "Re-enable zoom": Safari container viewport is already `width=device-width, initial-scale=1` (zoom allowed). No change needed there; the zoom fix is Android only.

## Decision taken (owner said: follow audit recommendation)

Seat fix = remove activation from the Android companion app entirely (audit option 1). Reason: the app has no Pro feature; seats are counted in 4 server paths (trial store, referral store, local accounts, `/api/device-link/redeem-token` which always registers a device, generating an id if none is sent) plus the central CRM via `crm.verifyKey(key, deviceId)` (sweepr-client.js:192), which this repo cannot change. A server-side `android_companion` exemption would not stop the CRM counting the seat. Removing the client call stops new seats with no server or CRM change. No server.js change in this action.

## Exact changes

### File 1: `mobile/android/assets/index.html` AND File 2: `scripts/deepblock-mobile-ui.mjs`

`scripts/build-android-apk.mjs:98` OVERWRITES `mobile/android/assets/index.html` with `DEEPBLOCK_ANDROID_HTML` from `scripts/deepblock-mobile-ui.mjs` at build time, so both must change identically. Today they are byte-identical (`DEEPBLOCK_ANDROID_HTML === readFileSync(index.html)` is true; the .mjs is `export const DEEPBLOCK_ANDROID_HTML = \`` + html + "`;\n", html has no trailing newline).

Procedure: edit `mobile/android/assets/index.html`, then regenerate the .mjs:
```
cd /home/claude/wt/L7 && node -e "const fs=require('fs');const h=fs.readFileSync('mobile/android/assets/index.html','utf8');if(/[\`\\\\]|\\$\\{/.test(h))throw new Error('backtick, backslash or \${ in html');fs.writeFileSync('scripts/deepblock-mobile-ui.mjs','export const DEEPBLOCK_ANDROID_HTML = \`'+h+'\`;\n')"
```
(Or write an equivalent tiny script in /tmp.) The new HTML must contain NO backtick, NO backslash and NO `${` (template literal safety). Then verify equality (see Tests).

Edits to `mobile/android/assets/index.html` (locate by content):

A1. Viewport (line ~5). Replace
`<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">`
with
`<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">`

A2. Title (line ~8). Replace `<title>SWEEPR Deepblock — Android Companion</title>` with `<title>Sweepr DeepBlock for Android</title>` (AT1 final).

A3. CSS. Delete these now-unused rule blocks: `.c3-orb-stage {...}`, `.c3-power-orb {...}`, `.c3-power-orb:active {...}`, `.c3-orb-label {...}`, `.c3-location-card {...}`, `.c3-change-pill {...}`, and the `.badge {...}` rule. (The `--orb-*` custom properties may stay; harmless.) Change `.c3-metrics-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }` to `.c3-metrics-row { display: grid; grid-template-columns: 1fr; gap: 10px; }`. Add before `</style>`:
```css
  .c3-cta { display: block; text-align: center; text-decoration: none; }
  .c3-help { font-size: 13px; color: var(--text-sub); line-height: 1.5; text-align: center; }
  .c3-help a { color: var(--text); font-weight: 700; text-decoration: underline; }
  .legal-links { display: flex; justify-content: center; gap: 20px; padding: 14px 0 4px; font-size: 13px; }
  .legal-links a { color: var(--text); font-weight: 700; text-decoration: underline; min-height: 44px; display: inline-flex; align-items: center; }
```

A4. Topbar brand. Replace `<span>SWEEPR <span style="color:var(--accent)">Deepblock</span></span>` with `<span>Sweepr <span style="color:var(--accent)">DeepBlock</span></span>`. Delete `<span id="proBadge" class="badge">Ready</span>` (the theme button stays inside `.topbar-right`).

A5. Drawer account item. Replace
`<button class="drawer-item" data-drawer="account" onclick="switchTab('account')"><span>Profile &amp; License</span><span style="font-size:11px;color:var(--muted)">5 Devices</span></button>`
with
`<button class="drawer-item" data-drawer="account" onclick="switchTab('account')"><span>Your licence</span><span style="font-size:11px;color:var(--muted)">Pro</span></button>`

A6. Home view. Replace the whole block from `<!-- TAB 1: MOBILE COMPANION STATUS HOME -->` through the closing `</main>` of `#view-home` with:
```html
  <!-- TAB 1: HOME -->
  <main id="view-home" class="view active">
    <div class="c3-status-header">
      <div class="c3-status-pill">Companion app</div>
      <h1 class="c3-headline">This app does not block ads.</h1>
      <p class="c3-subline">Use Firefox for Android with the Sweepr DeepBlock add-on.</p>
    </div>

    <a class="btn-primary c3-cta" href="https://addons.mozilla.org/firefox/addon/sweepr-deepblock/" rel="noopener">Get the Firefox add-on</a>
    <p class="c3-help">No Firefox yet? <a href="https://play.google.com/store/apps/details?id=org.mozilla.firefox" rel="noopener">Get Firefox from Google Play</a> first.</p>

    <div class="card">
      <p style="font-size:13px;color:var(--text-sub);line-height:1.5">This companion app only checks your phone's Private DNS setting. It has no Pro features, so it does not use one of your 5 Pro devices.</p>
      <div class="c3-metrics-row" style="margin-top:12px">
        <div class="c3-metric-box">
          <span style="color:var(--muted)">Private DNS</span>
          <span id="privateDnsValue" class="mono">Checking...</span>
        </div>
      </div>
      <div id="dnsMsg" style="font-size:12px;font-weight:700;margin-top:10px;line-height:1.45"></div>
    </div>
  </main>
```
Notes: AMO URL uses the form used by 21 site pages (`https://addons.mozilla.org/firefox/addon/sweepr-deepblock/`). No `target="_blank"`: in the WebView, MainActivity.shouldOverrideUrlLoading already sends every https URL outside `sweeprdeepblock.com/app/` to an external ACTION_VIEW intent (so AMO, Play, /privacy, /terms, /login open outside the app). `statusPill`, `statusHeadline`, `statusSubline`, `orbLabel` ids are gone; JS must not reference them (A10).

A7. Firefox view (`#view-filters`). Replace the whole `<div class="card">...</div>` inside it with:
```html
    <div class="card">
      <h2 style="font-size:17px;font-weight:900;margin-bottom:8px">Firefox add-on and this app</h2>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border);font-size:13.5px;font-weight:700"><span>Sweepr DeepBlock for Firefox for Android</span><a href="https://addons.mozilla.org/firefox/addon/sweepr-deepblock/" rel="noopener" style="color:var(--accent-fg);text-decoration:underline;min-height:44px;display:inline-flex;align-items:center">Get it</a></div>
      <div style="padding:12px 0;font-size:13.5px;font-weight:700">Private DNS check: available</div>
      <p style="font-size:12.5px;color:var(--muted);line-height:1.45;margin-top:10px">This companion app checks your Private DNS setting. It does not run a VPN and does not block ads in other apps. To block ads and cookie banners, add Sweepr DeepBlock to Firefox for Android.</p>
    </div>
```
(AT3 final row; AT4 "System-Wide VPN / DoH ... PLANNED" row deleted; :398 paragraph rewritten without em-dash, "lightweight", "APK", "MV3".)

A8. Licence view (`#view-account`). Replace the whole `<div class="card">...</div>` inside it (the "Activate Pro Device" card with both inputs, the button and `#actMsg`) with:
```html
    <div class="card">
      <h2 style="font-size:16px;font-weight:900">Your Pro licence</h2>
      <p style="font-size:13px;color:var(--text-sub);margin-top:6px;line-height:1.5">You do not need to add your licence here. This app has no Pro features, so it does not use one of your 5 Pro devices.</p>
      <p style="font-size:13px;color:var(--text-sub);margin-top:8px;line-height:1.5">To use Pro on this phone, open the Sweepr DeepBlock add-on in Firefox and add your licence key there.</p>
      <a class="btn-primary c3-cta" href="https://sweeprdeepblock.com/login" rel="noopener">Manage your devices</a>
    </div>
```

A9. Legal footer. Insert immediately before `<nav class="bottom-nav">`:
```html
  <footer class="legal-links">
    <a href="https://sweeprdeepblock.com/privacy" rel="noopener">Privacy policy</a>
    <a href="https://sweeprdeepblock.com/terms" rel="noopener">Terms</a>
  </footer>
```
And in the bottom nav, change the account tab label `<span>License</span>` to `<span>Licence</span>`.

A10. Script. Replace everything between `<script>` and `</script>` with (keep applyTheme / toggleTheme / toggleDrawer / closeDrawer / switchTab exactly as they are now):
```js
function applyTheme(theme) { /* unchanged */ }
function toggleTheme() { /* unchanged */ }
function toggleDrawer() { /* unchanged */ }
function closeDrawer() { /* unchanged */ }
function switchTab(tab) { /* unchanged */ }

function refreshAndroidDnsStatus(openSettings) {
  const dnsVal = document.getElementById('privateDnsValue');
  const msg = document.getElementById('dnsMsg');
  let status = { supported: false, active: false, host: '' };
  try {
    if (window.SweeprAndroid && typeof window.SweeprAndroid.getPrivateDnsStatus === 'function') {
      status = JSON.parse(window.SweeprAndroid.getPrivateDnsStatus() || '{}');
    }
  } catch (e) {}

  if (status && status.active) {
    if (dnsVal) {
      dnsVal.textContent = status.host || 'On';
      dnsVal.style.color = 'var(--accent-fg)';
    }
    if (msg) {
      msg.style.color = 'var(--accent-fg)';
      msg.textContent = (status.host ? 'Private DNS is on (' + status.host + ').' : 'Private DNS is on.') +
        ' For ad blocking in your browser, use Firefox with the Sweepr DeepBlock add-on.';
    }
  } else {
    if (dnsVal) {
      dnsVal.textContent = status && status.supported === false ? 'Needs Android 9 or newer' : 'Off or automatic';
      dnsVal.style.color = 'var(--muted)';
    }
    if (msg) {
      msg.style.color = 'var(--muted)';
      msg.textContent = window.SweeprAndroid
        ? 'Private DNS is off or set to automatic. This app does not run a VPN. To block ads and cookie banners, use Firefox for Android with the Sweepr DeepBlock add-on.'
        : 'Open this screen in the Sweepr DeepBlock Android app to check Private DNS.';
    }
  }
  if (openSettings && window.SweeprAndroid && typeof window.SweeprAndroid.openWirelessSettings === 'function') {
    window.SweeprAndroid.openWirelessSettings();
  }
}

// Earlier versions stored a licence key here. This app no longer uses one.
function clearOldLicenceData() {
  try {
    localStorage.removeItem('sweepr_db_key');
    localStorage.removeItem('sweepr_db_verified_at');
  } catch (e) {}
}

function init() {
  applyTheme(localStorage.getItem('sweepr_db_theme') || 'light');
  clearOldLicenceData();
  refreshAndroidDnsStatus(false);
}

init();
```
Removed: `API_BASE`, `FULL_LICENSE_KEY_RE`, `PAIRING_TOKEN_RE`, `OFFLINE_GRACE_MS`, `SESSION_RECHECK_MS`, `generateSecureHex`, `getDeviceId`, `activateDeepblock`, the async license re-verify in `init`. (Write the five unchanged functions out in full; the `/* unchanged */` above is shorthand for the plan only.) AT5 final applied to the active message.

Do NOT touch: `#view-dns` card (copy is honest and has no em-dash), drawer structure, theme toggle, CSS variables, the `SweeprAndroid` bridge method names.

### File 3: `mobile/android/src/com/sweepr/deepblock/MainActivity.java`

B1. Class Javadoc. Replace
```
 * SWEEPR Deepblock Android Companion App.
 * Provides Android Private DNS status checks and 5-device Pro license pairing alongside the
 * SWEEPR Deepblock Firefox for Android MV3 add-on (does not run a local VPN or system-wide adblock).
```
with
```
 * Sweepr DeepBlock Android companion app.
 * Checks Android Private DNS status and points people to the Sweepr DeepBlock add-on for
 * Firefox for Android. It does not block ads, run a local VPN or use a Pro licence seat.
```
(Tests T1-P0-7.2 need /Firefox\s+for\s+Android/ and /companion/ and must not match /system-wide\s+vpn\s+adblock/: all satisfied.)

B2. Fallback HTML string in `readAssetHtml` catch. Replace the returned string with:
`return "<!DOCTYPE html><html><body style='font-family:sans-serif;background:#070b14;color:#f8fafc;padding:24px'><h2>Sweepr DeepBlock companion app</h2><p>Could not load this screen. This app does not block ads. Use Firefox for Android with the Sweepr DeepBlock add-on.</p></body></html>";`

Do NOT change: package, BASE_APP_URL, WebView settings (tests T2-P0-7.x pin them), bridge, ClipData label, AndroidManifest.xml (label and versionName 1.4.1 are pinned by CL-v141 tests; versionCode bump is an owner build step).

### File 4: `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html`

C1. macOS panel. After the line `<p class="state-off">SWEEPR DeepBlock is currently <strong>disabled</strong>. Turn it on in Safari Settings &rarr; Extensions.</p>` and before the `<button ... class="open-preferences">`, insert:
```html
      <p class="note">Safari will ask for access to all websites. Allow it on every website. That is how blocking works. Ads are blocked on your device, and the pages you visit are not sent to me.</p>
      <p class="state-on next"><strong>What next:</strong> open a news site in Safari to see it work. To add a Pro key, click the Sweepr DeepBlock button in Safari's toolbar.</p>
```
C2. iOS step 4. Replace
`<li>Set website permissions to <strong>Allow</strong> for All Websites to enable ad, tracker, and cookie auto-reject protection.</li>`
with
`<li>Set <strong>All Websites</strong> to <strong>Allow</strong>.</li>`
and after the closing `</ol>` of the iOS panel insert:
```html
      <p class="note">Safari asks for access to all websites. That is how blocking works. Ads are blocked on your device, and the pages you visit are not sent to me.</p>
      <p class="next"><strong>What next:</strong> open a news site in Safari to see it work. To add a Pro key, open Sweepr DeepBlock from the extensions menu in Safari's address bar.</p>
```
C3. Legal links. Immediately before `<footer>` (inside `<main class="shell">`) insert:
```html
    <nav class="legal" aria-label="Legal">
      <a href="https://sweeprdeepblock.com/privacy">Privacy policy</a>
      <a href="https://sweeprdeepblock.com/terms">Terms</a>
    </nav>
```
Deviation from the action's wording, on purpose: the action text says "nothing leaves your device". That is false: the extension sends a persistent device_id in telemetry and licence checks (TR-99; extension/background.js:534-546, 664-690), so I use the accurate, critic-approved form "the pages you visit are not sent to me" (telemetry strips url/domain/hostname/query/path/referrer/history/title keys, background.js:670-674; no browsing URLs are sent). "Ads are blocked on your device" matches the canonical fact "filtering runs on-device". Semicolon dropped for plain style.

Do NOT change here: `<title>`, `<h1>`, badge "SWEEPR DeepBlock v1.4.1" (TR-4 guardrail; separate P2 work), subtitle (AT1, P2 action), state-on/state-off "Preferences/Settings" wording (AT2, P2 action), iOS step 3 "SWEEPR DeepBlock" (matches the name the user sees in iOS Settings), copyright footer text.

### File 5: `safari/SWEEPR DeepBlock/Shared (App)/Resources/Style.css`

D1. Change the existing `footer { margin-top: 22px; ... }` to `margin-top: 4px;` (the legal nav now carries the spacing).
D2. Append:
```css
.note {
  margin: 14px 0 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.5;
}

.next {
  margin: 12px 0 0;
  font-size: 14px;
  line-height: 1.5;
}

.legal {
  display: flex;
  gap: 20px;
  margin-top: 22px;
}

.legal a {
  color: var(--text);
  font-size: 14px;
  text-decoration: underline;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}
```
(`.state-on.next` is hidden by the existing `.state-on { display: none; }` and shown by `body.is-enabled .state-on { display: block; }`; no extra rule needed. Link colour is `--text`, not `--accent`, because #059669 on #ffffff is under 4.5:1 at 14px.)

### File 6: `safari/SWEEPR DeepBlock/Shared (App)/ViewController.swift`

E1. Without this, tapping the new links would load the website inside the container's WKWebView with no way back. Add this method inside `class ViewController`, after `webView(_:didFinish:)`:
```swift
    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        if navigationAction.navigationType == .linkActivated,
           let url = navigationAction.request.url,
           url.scheme?.lowercased() == "https" {
            #if os(iOS)
            UIApplication.shared.open(url)
            #elseif os(macOS)
            NSWorkspace.shared.open(url)
            #endif
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }
```
Do NOT change `loadFileURL(... allowingReadAccessTo: Bundle.main.resourceURL ...)` (pinned by tests/safari-and-packaging.test.mjs).

Script.js: no change.

### Files NOT to change (and why)
- `server.js`, `sweepr-client.js`: no seat-count change (see Decision).
- `website/SWEEPRDeepblock.apk`: binary; cannot be rebuilt here (build needs Windows aapt2.exe, Android SDK and the release keystore). Tests T1-P0-7.3 / T2-P0-7.4 / T3-10 read the old APK and still pass.
- `website/ios-app.html:423` says the Android Companion App "stores your 5-device license activation". That becomes false after this change, but `ios-app.html` belongs to another lane (P0-19 in L3; also P1-29). Do NOT edit it here; record it as a follow-up in exec.md (exact fix: "<strong>Android Companion App:</strong> Checks your phone's Private DNS setting. It does not block ads and does not use one of your 5 Pro devices.").
- No sitemap, IndexNow, noindex, analytics event or funnel-param change. No protected winner touched. Total files changed: 6.

## Guardrails to honour
- Hard rules 2-5 (ROLES.md): no protected winner touched; no sitemap/IndexNow; plain UK English ("licence" noun), no em-dashes, brand "Sweepr DeepBlock" in new copy; analytics/funnel params untouched (the companion has none).
- TR-4 (Approve with Guardrails): "Before removing the badge, grep tests/ for any assertion on the rendered 'v1.4.1' string ... App metadata and manifest stay at 1.4.1 (CL-v141)." This action does NOT remove the Safari badge, and keeps AndroidManifest versionName 1.4.1.
- TR-99: privacy claims must match payloads, hence "the pages you visit are not sent to me", not "nothing leaves your device".
- BRIEF canonical facts: 5 devices; Safari is in App Store review (new Safari copy makes no availability claim).

## Tests to run
1. Parity: `cd /home/claude/wt/L7 && node -e "import('./scripts/deepblock-mobile-ui.mjs').then(m=>{const d=require('fs').readFileSync('mobile/android/assets/index.html','utf8');if(m.DEEPBLOCK_ANDROID_HTML!==d)throw new Error('mismatch');console.log('parity ok')})"`
2. Script syntax: extract the inline `<script>` of the Android HTML to /tmp/android-inline.js and run `node --check /tmp/android-inline.js`. `node --check "safari/SWEEPR DeepBlock/Shared (App)/Resources/Script.js"` (unchanged, sanity).
3. Leftover greps (each must print 0 for the two Android files): `grep -c -E "—|maximum-scale|user-scalable|proBadge|activateDeepblock|license-verify|redeem-token|statusHeadline|orbLabel|PLANNED|addons.mozilla.org/en-US"`; and `grep -c '`' mobile/android/assets/index.html` = 0. In Main.html: `grep -c "—"` = 0; `grep -c "sweeprdeepblock.com/privacy"` = 1 and `/terms` = 1; `grep -c "What next"` = 2. In MainActivity.java: `grep -c "license pairing\|SWEEPR Deepblock Companion for"` = 0.
4. Required strings still present in `mobile/android/assets/index.html`: /companion\s+app/i, /Firefox\s+for\s+Android/i, /addons\.mozilla\.org/i (T1-P0-7.2).
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E15 reads deepblock-mobile-ui.mjs; must not contain dns.adguard-dns.com / enableAndroidDnsShield).
6. `node --test --test-name-pattern="P0-7|T3-10" tests/e2e-p0/tier1-p0-features.test.mjs tests/e2e-p0/tier2-boundaries.test.mjs tests/e2e-p0/tier3-combinations.test.mjs` (Android framing tests; if the pattern filter is awkward, run the files whole and report only failures that mention android/apk/companion, comparing against a baseline run with `git stash` if any fail).
7. `node --test tests/safari-and-packaging.test.mjs`: Windows-only parts may fail on Linux; compare with a baseline run on unmodified HEAD (`git stash`, run, `git stash pop`) and report only new failures (must be none).
8. FKGL spot check on the new copy (optional): `tests/e2e-seo-master/lib/master-harness.mjs` computeFkglFromHtml on the new home + licence text; expect <= 8.
9. Swift: cannot compile here (no Xcode). Reviewer checks by eye that the method signature matches WKNavigationDelegate exactly and uses only UIKit (iOS) / Cocoa (macOS), both already imported under the same `#if`.
Afterwards discard test side effects before handing back: `git -C /home/claude/wt/L7 checkout -- data/ && rm -rf /home/claude/wt/L7/extension/_metadata`.

## Owner steps (cannot be done here)
1. Android: on the Windows build machine run `node scripts/build-android-apk.mjs` (needs Android SDK build tools + `sweepr-deepblock-release.jks`), which re-embeds the new HTML and Java into `website/SWEEPRDeepblock.apk`. Bump `android:versionCode` (27 -> 28) in `mobile/android/AndroidManifest.xml` first so the update installs over the old APK; keep `versionName="1.4.1"` (CL-v141). Upload to Google Play too if the app is listed there. Until then `/download?platform=android` serves the old APK that still spends a seat.
2. Existing seats: people who used "Activate Pro on This Device" in the old APK keep a "Mobile Phone" (platform android) device on their licence. They can remove it at /login; optionally clear those rows in the CRM.
3. Safari: open the Xcode project (or run `.github/workflows/safari-build.yml`) to confirm `ViewController.swift` compiles on iOS and macOS, tap Privacy policy / Terms on both to confirm they open in the default browser, then include this build in the App Store submission (Safari is still in review).
4. Lane owning `website/ios-app.html` (P0-19 / P1-29): apply the ios-app.html:423 correction quoted above.

## Pages likely to change grade (conservative)
- `app__android-companion` (C): the Mental Model fail, Front-Load, seat cost, privacy link, zoom, badge timing, orb and 10px labels are fixed in source. Remaining: drawer duplicating bottom nav and theme toggle (Occam's Razor, partly open), "Private DNS" jargon (Use Plain, Everyday Language still Needs Work), no proof screenshot, and the shipped APK is unchanged until the owner rebuilds. Likely stays C until the APK ships; at most C -> B if the reviewer judges the source alone. List resolved issues either way.
- `app__safari-container` (C): microcopy at friction point, Zeigarnik and privacy/terms links fixed. Remaining: spec-list subtitle, Preferences/Settings mismatch, v1.4.1 badge, status text that can hang. Stays C.
