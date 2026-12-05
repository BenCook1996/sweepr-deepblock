# D3 plan: Suite download links that match the visitor's device (owner decision 7, closes the P1-5 app-link gap)

Worktree: `/home/claude/wt/DEC` (branch `owner-decisions`, HEAD c08c6f0). Only file edited: `server.js`. One new test file: `tests/d3-suite-downloads.test.mjs`.
No `git stash`. No push or deploy. Before commit: `git -C /home/claude/wt/DEC checkout -- data/ && rm -rf /home/claude/wt/DEC/extension/_metadata`.

## 1. Goal and the findings it closes

- **Owner decision 7 (DECISIONS.md):** "Suite VPN/Cleaner download buttons must detect the customer's device/OS and point at the right download."
- **P1-5, "Show receipt facts and Suite app links on the success page"** (page `ssr__checkout-success`, principle "Peak-End Rule; Zeigarnik Effect"). P1-5 is partial. Its owner step 2 reads: "Set SUITE_VPN_DOWNLOAD_URL and SUITE_CLEANER_DOWNLOAD_URL on Railway to the real download pages (until then no app links show)." Today `httpsUrlOrNull` returns null with no env value, so a Suite buyer sees **no** app links at all. After D3 the links always show, use verified hubs by default, and pick the right file for the device. That owner step is no longer needed.
- The page's `resolved` list already includes "Peak-End Rule". D3 finishes the Suite half of that fix.

## 2. Target URLs re-checked on 5 Dec 2026 (WebFetch of both hubs)

**https://sweeprvpn.com/download** (the page is now headed **v2.6.0**). Every URL in DECISIONS.md is still listed:
- Windows `.exe`: https://sweeprvpn.com/download/SWEEPRVPN.exe (listed)
- macOS 12+ `.dmg` (universal): https://sweeprvpn.com/download/SWEEPRVPN.dmg (listed)
- iPhone and iPad: https://sweeprvpn.com/download/SWEEPRVPN.mobileconfig (listed)
- Android, Google Play: the hub links `https://play.google.com/store/apps/details?id=com.sweepr.vpn&utm_source=sweeprvpn.com&utm_medium=download_hub&utm_campaign=storefront_cta`. The app id `com.sweepr.vpn` matches. We use the clean URL from DECISIONS.md, because those utm tags are the VPN site's own attribution, not ours.
- Linux: `.deb`, `.rpm` and `.AppImage` are all listed, so Linux goes to the hub, as decided.
- **New since DECISIONS.md:** (a) a Microsoft Store listing for Windows: `https://apps.microsoft.com/store/detail/XPFPBXXLLG7604`. We keep the direct `.exe`, as decided, and the hub still offers the Store. (b) A sideload `SWEEPRVPN.apk` that is labelled **v2.5.3**, older than the v2.6.0 page heading. We do not link it; Android goes to Play. (c) The hub does **not** mention signing in with the same email. It links a Customer Login and describes QR activation. See owner step 1.

**https://sweeprcleaner.com/download**: every URL in DECISIONS.md is still listed:
- `?platform=windows` (".exe", marked Recommended), `?platform=mac` (macOS 11+ .dmg), `?platform=linux` (.deb/.rpm/.AppImage), `?platform=ios` ("Safari Web Companion / TestFlight Beta").
- Android, Google Play: https://play.google.com/store/apps/details?id=com.sweepr.app. The id matches.
- **New since DECISIONS.md:** there is also `?platform=android` for an APK. We still use Play for Android, as decided.
- Caveat: WebFetch cannot show how the server handles `?platform=`. Each value appears as a link on the hub itself, so each is a URL the site publishes.

No target URL changed or broke. The mapping below is exactly the DECISIONS.md list.

## 3. UTM decision

Do not add utm params. The site has no convention for outbound utm tags. A grep of `website/` and `server.js` finds `utm_` only in inbound analytics reads (`website/nav.js:643-645`), the privacy text and the `No-Vary-Search` hints. No outbound link to sweeprvpn.com or sweeprcleaner.com exists anywhere today.

## 4. Exact changes (server.js only, located by quoted text)

### 4a. Replace the P1-5 URL constants

Current (around server.js:3713-3720):
```js
// P1-5: Suite app links on the success page. Links show only when the owner sets a real https URL in env;
// with no env value the link is left out (never a guessed URL).
function httpsUrlOrNull(value) {
  const v = String(value || '').trim();
  return /^https:\/\/[a-z0-9.-]+(\/[^\s"'<>]*)?$/i.test(v) ? v : null;
}
const SUITE_VPN_URL = httpsUrlOrNull(process.env.SUITE_VPN_DOWNLOAD_URL);
const SUITE_CLEANER_URL = httpsUrlOrNull(process.env.SUITE_CLEANER_DOWNLOAD_URL);
```
New (keep `httpsUrlOrNull` byte-identical):
```js
// P1-5 / D3 (owner decision 7): Suite app download links on the success page. The hub pages are the
// default and the no-JS fallback; SUITE_VPN_DOWNLOAD_URL / SUITE_CLEANER_DOWNLOAD_URL optionally override
// the hub (https only). Per-OS targets were checked on the live hubs on 5 Dec 2026. An OS with no entry
// (VPN on Linux, ChromeOS, unknown) keeps the hub link.
function httpsUrlOrNull(value) {
  const v = String(value || '').trim();
  return /^https:\/\/[a-z0-9.-]+(\/[^\s"'<>]*)?$/i.test(v) ? v : null;
}
const SUITE_VPN_URL = httpsUrlOrNull(process.env.SUITE_VPN_DOWNLOAD_URL) || 'https://sweeprvpn.com/download';
const SUITE_CLEANER_URL = httpsUrlOrNull(process.env.SUITE_CLEANER_DOWNLOAD_URL) || 'https://sweeprcleaner.com/download';
const SUITE_APP_OS_DOWNLOADS = {
  vpn: {
    windows: 'https://sweeprvpn.com/download/SWEEPRVPN.exe',
    mac: 'https://sweeprvpn.com/download/SWEEPRVPN.dmg',
    android: 'https://play.google.com/store/apps/details?id=com.sweepr.vpn',
    ios: 'https://sweeprvpn.com/download/SWEEPRVPN.mobileconfig'
  },
  cleaner: {
    windows: 'https://sweeprcleaner.com/download?platform=windows',
    mac: 'https://sweeprcleaner.com/download?platform=mac',
    linux: 'https://sweeprcleaner.com/download?platform=linux',
    android: 'https://play.google.com/store/apps/details?id=com.sweepr.app',
    ios: 'https://sweeprcleaner.com/download?platform=ios'
  }
};
```
Leave `PLACEHOLDER_ACCOUNT_EMAIL` on the next line unchanged.

### 4b. Replace the Suite links and block in `renderCheckoutSuccessPage`

Current (around server.js:3828-3845, from the `// P1-5: Suite fulfilment.` comment to the `: '';` that ends `suiteHtml`):
```js
  // P1-5: Suite fulfilment. App links appear only when SUITE_VPN_DOWNLOAD_URL / SUITE_CLEANER_DOWNLOAD_URL are set.
  const suiteLinks = [
    SUITE_VPN_URL ? `<a href="${escapeHtml(SUITE_VPN_URL)}" target="_blank" rel="noopener" class="btn no-underline">Get Sweepr VPN</a>` : '',
    SUITE_CLEANER_URL ? `<a href="${escapeHtml(SUITE_CLEANER_URL)}" target="_blank" rel="noopener" class="btn no-underline">Get Sweepr Cleaner</a>` : ''
  ].filter(Boolean);
  const suiteEmailText = realEmail ? ` (${realEmail})` : ' you used here';
  const suiteHtml = acc?.plan === 'suite_annual'
    ? `<div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-left space-y-2">
      <h2 class="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Your other 2 Suite apps</h2>
      <p class="text-sm text-gray-700">Your Suite includes Sweepr VPN and Sweepr Cleaner. Sign in to each app with the same email${suiteEmailText}.</p>${suiteLinks.length ? `
      <div class="flex flex-wrap gap-2 pt-1">
        ${suiteLinks.join('\n        ')}
      </div>` : ''}
    </div>`
    : '';
```
New:
```js
  // P1-5 / D3: Suite fulfilment. Buttons point at the hub (no-JS fallback); the inline script below swaps in
  // the file or store page for the visitor's OS (same detection order as website/nav.js detectedOs).
  const suiteVpnHub = escapeHtml(SUITE_VPN_URL);
  const suiteCleanerHub = escapeHtml(SUITE_CLEANER_URL);
  const suiteOsMapJson = JSON.stringify(SUITE_APP_OS_DOWNLOADS).replace(/</g, '\\u003c');
  const suiteEmailText = realEmail ? ` (${realEmail})` : ' you used here';
  const suiteHtml = acc?.plan === 'suite_annual'
    ? `<div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-left space-y-2">
      <h2 class="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Your other 2 Suite apps</h2>
      <p class="text-sm text-gray-700">Your Suite includes Sweepr VPN and Sweepr Cleaner. Sign in to each app with the same email${suiteEmailText}.</p>
      <div class="flex flex-wrap gap-2 pt-1">
        <a href="${suiteVpnHub}" data-suite-app="vpn" target="_blank" rel="noopener" class="btn no-underline">Download Sweepr VPN</a>
        <a href="${suiteCleanerHub}" data-suite-app="cleaner" target="_blank" rel="noopener" class="btn no-underline">Download Sweepr Cleaner</a>
      </div>
      <p class="text-sm text-gray-600">Setting up another device? See every download for <a href="${suiteVpnHub}" target="_blank" rel="noopener" class="text-emerald-700 underline">Sweepr VPN</a> and <a href="${suiteCleanerHub}" target="_blank" rel="noopener" class="text-emerald-700 underline">Sweepr Cleaner</a>.</p>
    </div>
    <script id="suiteDownloadPicker">
      (function () {
        try {
          var links = ${suiteOsMapJson};
          var ua = (navigator.userAgent || '').toLowerCase();
          var isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
          var os = (/iphone|ipad|ipod/.test(ua) || isIpadOs) ? 'ios'
            : (ua.indexOf('android') !== -1 || (ua.indexOf('linux') !== -1 && navigator.maxTouchPoints > 0)) ? 'android'
            : /windows/.test(ua) ? 'windows'
            : /cros/.test(ua) ? 'chromeos'
            : /macintosh|mac os x/.test(ua) ? 'mac'
            : /linux/.test(ua) ? 'linux'
            : 'other';
          var anchors = document.querySelectorAll('a[data-suite-app]');
          for (var i = 0; i < anchors.length; i++) {
            var app = links[anchors[i].getAttribute('data-suite-app')];
            if (app && Object.prototype.hasOwnProperty.call(app, os)) anchors[i].setAttribute('href', app[os]);
          }
        } catch (e) {}
      })();
    </script>`
    : '';
```
Notes for the executor:
- The script runs straight after the anchors, so they already exist. It is synchronous and needs no DOMContentLoaded.
- CSP: `sendHtml` already allows `script-src 'self' 'unsafe-inline'` (server.js `sendHtml`, Content-Security-Policy). No header change is needed.
- Only the two buttons carry `data-suite-app`. The "every download" links always stay on the hubs.
- No env value ever reaches the script. Only the fixed `SUITE_APP_OS_DOWNLOADS` constant is serialised. Env hubs go only into `href` through `escapeHtml`, after `httpsUrlOrNull` has already rejected quotes, `<`, `>` and whitespace.
- Detection copies the `detectedOs` order in `website/nav.js:536-542`. The bot regex is left out on purpose: this page needs a verified Stripe session and is noindex, and a bot falls through to the hub anyway.
- Every class used is already on the page or in the compiled CSS: `btn`, `no-underline`, `text-sm`, `text-gray-600`, `text-emerald-700`, `underline`, `flex-wrap`, `gap-2`, `pt-1`, `space-y-2` (checked: each is in `website/sweepr-tailwind.min.css` or `style.css`).

### 4c. Make the renderer reachable by tests (no runtime behaviour change)

After the last line `module.exports = server;`, add:
```js
// Test hook (D3): lets tests render the success page without a Stripe session. Not used at runtime.
module.exports.renderCheckoutSuccessPage = renderCheckoutSuccessPage;
```
This adds a property to the exported `http.Server` object and changes nothing else. If the reviewer objects, the alternative is the P2-9 approach: a temp copy of server.js with the line appended, made inside the test and deleted afterwards. Record whichever is used in exec.md.

### Copy check (house style)
- New strings: "Download Sweepr VPN", "Download Sweepr Cleaner" (the owner's labels), and "Setting up another device? See every download for Sweepr VPN and Sweepr Cleaner." Plain UK English, second person, no em-dashes, no hype, about FKGL 5. The copy is true with or without JS: the buttons always reach a real download, and the extra line always reaches the hubs.
- "Get Sweepr VPN" / "Get Sweepr Cleaner" are removed. No other file uses them (grep of tests, website, extension: none).

## 5. Must stay byte-identical (P0-22 / P1-5 / P2-9 / TR-139 / TR-140)

- **The whole `<head>`**, including the GA4 consent default, `gtag('config', 'G-01MNBQSL9K' ...)`, the `/metrics/js` loader and the `purchase` event block (event name, `transaction_id`, `value`, `currency`, `items` with `item_id`/`item_name`), plus the localStorage/cookie clean-up and `SWEEPR_AUTO_ACTIVATE` postMessage. TR-139: "keep event name purchase, currency and transaction_id". TR-140: keep GA4 on the success page. The `item_name` 'SWEEPR Deepblock Pro (...)' casing stays as it is (out of scope, analytics continuity).
- **P0-22:** the key slot, the no-key fallback `<p>`, the Copy button `onclick` (it says "Copied" only after the clipboard write resolves), and `#licenseKeyText` with its min-w-0 wrapper.
- **P1-5:** the receipt block (`receiptLines`, `receiptHtml`), the Suite h2 "Your other 2 Suite apps" and the sentence "Your Suite includes Sweepr VPN and Sweepr Cleaner. Sign in to each app with the same email…".
- **P2-9:** the title "Payment received | Sweepr DeepBlock Pro", the stylesheets, the nav, `lang="en-GB"`, the "Install the extension" CTA (`/download?install=1`), `/login`, `/tools/test-lab`, and the 404 for `/checkout/cancel`.
- Do not change the CSP, the route handler around `renderCheckoutSuccessPage(acc, paidInvoice, billing)`, `httpsUrlOrNull`, the funnel params (`?install=1`) or any other page.
- Do not touch sitemap.xml, IndexNow, noindex routes or protected pages.

**Byte-identity check (executor must run and record):** make a throwaway baseline with `git -C /home/claude/wt/DEC worktree add /tmp/base-D3 HEAD`. Append the same `module.exports.renderCheckoutSuccessPage = ...` line to `/tmp/base-D3/server.js` (that is a temp copy, which is fine). In child processes (`node -e`, `NODE_ENV=test`, `DISABLE_CMO_AUTOPILOT=1`, temp `DATA_DIR`, `process.exit(0)` after printing), render the same fixed inputs with both copies:
  1. monthly + key + paidInvoice 199 GBP + billing (unit 499, month, current_period_end 1799107200)
  2. annual, no key
  3. six_month + key
  4. suite_annual + key + paidInvoice 8999 + billing year
  (Set `stripe_subscription_id` so `txId` is deterministic.)
  - Renders 1-3 must match the baseline **byte for byte**.
  - Render 4: everything before `<body` must match byte for byte (the GA4 head). In the body, the only difference must be inside the Suite block: from `<div class="bg-emerald-50` through the end of `</script>` for `#suiteDownloadPicker`. Check this by cutting that region out of both renders and comparing the rest.
  Then `git worktree remove --force /tmp/base-D3`.

## 6. Tests

### New test file `tests/d3-suite-downloads.test.mjs` (node:test)
Render through a child process: `spawn(process.execPath, ['-e', <require('./server.js').renderCheckoutSuccessPage(...) → stdout; process.exit(0)>])` with `cwd` = repo root, `NODE_ENV=test`, `DISABLE_CMO_AUTOPILOT=1` and a temp `DATA_DIR` that is deleted in `after()`. This keeps server.js timers out of the test process. Take the inline `<script id="suiteDownloadPicker">` body from the rendered HTML and run it in `node:vm` with a stub `navigator` ({userAgent, platform, maxTouchPoints}) and a stub `document.querySelectorAll('a[data-suite-app]')` that returns two fake anchors with `getAttribute`/`setAttribute`. Cases (each must assert the VPN and Cleaner hrefs):

| Case | userAgent (abridged) | platform | maxTouchPoints | VPN href | Cleaner href |
|---|---|---|---|---|---|
| Windows Chrome | `Mozilla/5.0 (Windows NT 10.0; Win64; x64) ... Chrome/131.0.0.0 Safari/537.36` | Win32 | 0 | .../SWEEPRVPN.exe | ...?platform=windows |
| Windows Edge | `... (Windows NT 10.0; Win64; x64) ... Edg/131.0.0.0` | Win32 | 0 | .exe | ?platform=windows |
| macOS Safari | `Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ... Version/18.1 Safari/605.1.15` | MacIntel | 0 | .../SWEEPRVPN.dmg | ?platform=mac |
| iPhone | `Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) ... Mobile/15E148 Safari/604.1` | iPhone | 5 | .../SWEEPRVPN.mobileconfig | ?platform=ios |
| iPadOS (desktop UA) | Mac Safari UA above | MacIntel | 5 | .mobileconfig | ?platform=ios |
| Android Chrome | `Mozilla/5.0 (Linux; Android 14; Pixel 8) ... Mobile Safari/537.36` | Linux armv8l | 5 | play ...id=com.sweepr.vpn | play ...id=com.sweepr.app |
| Linux desktop Firefox | `Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0` | Linux x86_64 | 0 | https://sweeprvpn.com/download (hub) | ?platform=linux |
| ChromeOS | `Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) ... Chrome/131.0.0.0` | Linux x86_64 | 0 | hub | hub |
| Empty / unknown UA | `''` | `''` | 0 | hub | hub |

Plus these assertions on the rendered HTML:
1. No-JS fallback: the two `data-suite-app` anchors have `href="https://sweeprvpn.com/download"` and `href="https://sweeprcleaner.com/download"`, with `target="_blank" rel="noopener"` and the labels "Download Sweepr VPN" / "Download Sweepr Cleaner". The "Setting up another device?" line links both hubs.
2. Env override: with `SUITE_VPN_DOWNLOAD_URL=https://sweeprvpn.com/download/all` and `SUITE_CLEANER_DOWNLOAD_URL=https://sweeprcleaner.com/download/all` (passed to the child), the button hrefs and the hub links use the overrides. The script's map is unchanged, and Linux VPN keeps the override hub.
3. Invalid override: `javascript:alert(1)`, `http://sweeprvpn.com/x` and `https://x.com/"><script>` all fall back to the default hubs. No `javascript:` and no raw `"><script>` appear in the output.
4. Non-Suite plans (monthly, annual, six_month): no `suiteDownloadPicker`, no `data-suite-app`, no "Download Sweepr".
5. The old labels "Get Sweepr VPN" / "Get Sweepr Cleaner" do not appear.
6. Exactly one `purchase` gtag event, and the head still contains `/metrics/js?id=G-01MNBQSL9K` (a guard against accidental head edits).
7. Every URL in `SUITE_APP_OS_DOWNLOADS` (parsed from the script JSON) starts with `https://` and is on sweeprvpn.com, sweeprcleaner.com or play.google.com.

### Commands
1. `node --check server.js`
2. `node --test tests/d3-suite-downloads.test.mjs` (all pass)
3. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 is Windows-only and expected to fail. Compare with the P2-9 result: 46 tests, 45 pass.)
4. `node --test tests/p1-4-no-second-subscription.test.mjs tests/p0-23-billing-session.test.mjs tests/p1-3-portal-billing.test.mjs` (these spawn server.js, to show the exports hook changes nothing)
5. The byte-identity check in section 5 (record the result in exec.md)
6. `grep -n "Get Sweepr\|SUITE_VPN_URL ?\|SUITE_CLEANER_URL ?" server.js` → no hits
7. Optional, as the server route changed: `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`. Compare failures with baseline (T2-20 is known to fail already).
8. Clean up: `git -C /home/claude/wt/DEC checkout -- data/ && rm -rf /home/claude/wt/DEC/extension/_metadata`

## 7. Owner steps (none block D3)

1. Confirm that Complete Suite buyers can sign in to Sweepr VPN and Sweepr Cleaner with the same email. This is still in P1-5's owner step 1. The VPN hub talks about QR activation and does not mention email sign-in, so if the apps use QR or keys instead, the existing Suite sentence (unchanged, P1-5 approved copy) needs a follow-up.
2. Once deployed, open the success page for a Suite test purchase on Windows, macOS, an iPhone and an Android phone, and check that each button starts the right download (this is part of P1-5's owner step 3).
3. `SUITE_VPN_DOWNLOAD_URL` / `SUITE_CLEANER_DOWNLOAD_URL` are now optional. **Remove P1-5 owner step 2** ("Set SUITE_VPN_DOWNLOAD_URL and SUITE_CLEANER_DOWNLOAD_URL on Railway…"). The reviewer updates `impl/P1-5/result.json`: status stays "partial", and ownerStep keeps only step 1 (sign-in with the same email, and the CRM emails the key) and step 3 (Stripe test-mode buys, now including the Suite buttons on each OS). Then run `python3 .audit-cache/impl/apply.py P1-5`. Note for D6: `audit/implementation-run/roadmap-2026-12-05/OWNER-STEPS.md` and `.audit-cache/impl/OWNER-STEPS.md` still mention setting the env vars, so remove that line in D6, not here.
4. Watch-out (not an action): the VPN hub's Android APK is labelled v2.5.3 while the page says v2.6.0. That is a VPN-site issue outside this repo. We link Play, so it does not affect us.

## 8. Grades (conservative)

- `ssr__checkout-success` (currently **C**): stays **C**. D3 finishes the Suite links part of "Peak-End Rule" / P1-5, but the page still has template copy and a US "License" spelling, and it has never been rendered with real Stripe data. For result.json, add "Suite app links missing until env set" (P1-5 owner-step gap) to `resolved`, with `to` = "C".
- No other page changes.
