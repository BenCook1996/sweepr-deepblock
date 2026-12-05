# P0-15 plan: Stop serving an APK from buttons labelled Firefox for Android

LANE: /home/claude/wt/L3 (branch already has P0-4, P0-5, P0-6 commits). Locate everything by quoted text, not line numbers.

## Goal and findings closed

Phone visitors on Android who tap a button labelled "Install on Firefox for Android" must land on a page that tells them how to install in Firefox for Android (or on Mozilla Add-ons itself when they are already in Firefox). They must never get an `.apk` file download from that button.

Findings:
- Report pillar E / pillar D systemic pattern: "Android Chrome visitors get an APK from a button labelled Firefox" and "'Install on Firefox for Android' that serves an APK" (Information Scent; Journey 3: F).
- `home` technicalSeo[0]: "Two near-identical inline UA/mobile scripts plus nav.js do the same CTA rewrite three times, with conflicting labels ('Install for Firefox on Android' vs 'Install on Firefox for Android')" (evidence index.html:293-327, 542-561, nav.js:409-419).
- Action text: "fixes the sticky 'Install Now' that served the APK on Firefox Android".

## Why the action text alone is not enough (read this, executor)

The action says: Android non-Firefox -> `/download?platform=android` "(no &direct=1)". That assumes the APK is only served because of `&direct=1`. It is not. In `server.js` the `/download` handler has:

```js
    const wantsAndroidBinary =
      !isBot && (reqPlat === 'android' || reqPlat === 'apk' || (isDirect && isAndroidReq));
```

So **any** human request for `/download?platform=android` gets the APK today, with or without `&direct=1`. Meanwhile `website/download.html` already has client logic that treats `?platform=android` as "show the Firefox for Android steps" (`} else if (reqPlat === 'android' || reqPlat === 'apk') {` -> `id: 'firefox-android'`, `downloadHref: OFFICIAL_STORE_URLS.firefox`). The server and the page disagree. To keep the action's guardrail ("Keep the /download?platform=android param") AND stop the APK, the server must serve the download page HTML for bare `?platform=android`. The APK stays reachable through the explicit routes: `?platform=apk`, `?direct=1` on an Android UA, and `/download/SWEEPRDeepblock.apk` (the visible "Android app (.apk)" link on /download). This is the minimum server change; it is part of the action, not scope creep.

## Exact changes

### 1. `website/nav.js` (1 file, 1 block)

Locate the mobile branch:

```js
    } else if (!isBot && isMobile) {
      const targetHref = isIos ? '/download?platform=ios' : '/download?platform=android&direct=1';
```

Replace those two lines with:

```js
    } else if (!isBot && isMobile) {
      // Android in Firefox goes straight to Mozilla Add-ons. Other Android browsers go to the
      // download page (Firefox for Android steps), never to the .apk file.
      const amoUrl = 'https://addons.mozilla.org/firefox/addon/sweepr-deepblock/';
      const targetHref = isIos ? '/download?platform=ios' : isFirefox ? amoUrl : '/download?platform=android';
```

In the same branch, locate:

```js
        osBtnLbl.textContent = isIos ? 'Safari (iOS Status) & Downloads' : 'Install on Firefox for Android';
```

Replace with:

```js
        osBtnLbl.textContent = isIos ? 'Safari (iOS Status) & Downloads' : isFirefox ? 'Add to Firefox (7-Day Pro Trial)' : 'Install on Firefox for Android';
```

Notes:
- `isFirefox` is already defined above (`const isFirefox = !isBot && !isIos && /firefox\//.test(ua);`). Firefox on Android only reaches this branch on `/download` (the first `isFirefox` branch excludes `/download`), which is exactly where the sticky bar served the APK to Firefox Android users.
- Leave the selector `'a[href="/download?install=1"], a#downloadBtn, a#mobileStickyDownloadBtn'` and the `if (!a.getAttribute('download'))` guard unchanged.
- Do not touch the first (desktop/any Firefox) branch or the Chrome branch.
- Do not bump `nav.js?v=20261205` (131 pages already carry today's version; changing it creates merge conflicts with other lanes). Owner purges the Cloudflare cache on deploy (see Owner steps).

### 2. `website/index.html` (1 file, 2 script edits)

a) **Delete the bottom inline script entirely.** Locate the `<script>` that starts immediately after the sticky bar's closing `</div>` (after `<a href="/download?install=1" id="mobileStickyDownloadBtn" ...>...</a>\n  </div>`) and contains:

```js
          var targetHref = isIos ? '/download?platform=ios' : '/download?platform=android&direct=1';
```

Delete from that `  <script>` line through its matching `  </script>` (the one right before `</body>`). Nothing else in that script is needed; nav.js now owns all CTA rewriting. Keep the sticky bar markup itself (`href="/download?install=1"`, `id="mobileStickyDownloadBtn"`, label "Install Now") unchanged: nav.js rewrites it.

b) **Strip CTA rewriting from the hero inline script** (the one containing `var badgeEl = document.getElementById('heroDeviceBadgeText');`). This removes the conflicting label "Install for Firefox on Android". Replace this block:

```js
            var el = document.getElementById('osDownloadText');
            var btn = document.getElementById('downloadBtn');
            var badgeEl = document.getElementById('heroDeviceBadgeText');
            if (isMobile) {
              if (badgeEl) {
                badgeEl.textContent = isIos
                  ? 'Chrome, Edge, Firefox, Brave & Opera (Safari in review) · 5 Devices'
                  : 'Built for Android · Install on Firefox for Android (5 Devices)';
              }
              if (el) {
                el.textContent = isIos ? 'Safari (iOS Status) & Downloads' : 'Install for Firefox on Android';
              }
              if (btn) {
                btn.setAttribute('href', isIos ? '/download?platform=ios' : '/download?platform=android');
              }
            }
```

with:

```js
            var badgeEl = document.getElementById('heroDeviceBadgeText');
            if (isMobile && badgeEl) {
              badgeEl.textContent = isIos
                ? 'Chrome, Edge, Firefox, Brave & Opera (Safari in review) · 5 Devices'
                : 'Works in Firefox for Android · 5 Devices';
            }
```

Rationale for the badge copy: "Built for Android" told Android Chrome users the product runs in their browser; canonical fact (BRIEF.md) is "Live: Chrome, Edge, Brave, Opera, Firefox (desktop + Android)", and on Android only Firefox runs extensions. Keep the iOS string exactly as is (TR-80 territory). Keep the rest of the hero script (bot check, `isIpadOs`/`isIos`/`isAndroid`/`isMobile` vars, the `setTimeout` that sets `heroScannerStatusText`, the try/catch) unchanged.

After edit: `grep -c "direct=1" website/index.html website/nav.js` must print 0 for both; `grep -c "Install for Firefox on Android" website/index.html` must be 0.

### 3. `server.js` (1 file, 1 line + comment)

Locate:

```js
    const wantsAndroidBinary =
      !isBot && (reqPlat === 'android' || reqPlat === 'apk' || (isDirect && isAndroidReq));
```

Replace with:

```js
    // ?platform=android shows the download page (Firefox for Android steps; download.html handles it).
    // The .apk is only sent for ?platform=apk, ?direct=1 on Android, or /download/SWEEPRDeepblock.apk.
    const wantsAndroidBinary =
      !isBot && (reqPlat === 'apk' || (isDirect && isAndroidReq));
```

Nothing else in server.js changes. Effects: `/download?platform=android` (any UA) -> 200 text/html download page; `/download?platform=android&direct=1` on Android -> still APK (now unused by the site); `/download?install=1&platform=android` on any human UA -> HTML (was APK); `?store=firefox` / `?store=chrome` precedence unchanged; bots unchanged (HTML).

### 4. Tests that lock the old "platform=android = APK" contract (update, do not delete coverage)

Total: 8 test files. For every APK assertion that used bare `?platform=android`, switch that URL to `?platform=apk` (keeps APK coverage) and add an assertion that bare `?platform=android` returns 200 `text/html` and not a PK/zip body.

1. `tests/extension-fixes.test.mjs`
   - E16 HTML matrix (the `htmlCases` array containing `['/download?platform=android&direct=1', SMARTPHONE_GOOGLEBOT]`): add `['/download?platform=android', ANDROID_CHROME],`.
   - E17 loop (the array containing `['/download?platform=apk', 'GET'],`): delete the row `['/download?platform=android', 'GET']`. Update the test title only if it names platform=android.
   - Home CTA test, Android Chrome block: change both expectations `'/download?platform=android&direct=1'` to `'/download?platform=android'` (for `downloadBtn` and `mobileStickyDownloadBtn`), and add `assert.equal(byId.get('osDownloadText').textContent, 'Install on Firefox for Android');`.
   - Add a Firefox-on-Android block after it, with `const FIREFOX_ANDROID = 'Mozilla/5.0 (Android 14; Mobile; rv:132.0) Gecko/132.0 Firefox/132.0';`:
     - `runPageScripts(indexHtml, { userAgent: FIREFOX_ANDROID, extraScripts: [navJs] })` -> `downloadBtn` and `mobileStickyDownloadBtn` href both equal `'https://addons.mozilla.org/firefox/addon/sweepr-deepblock/'`.
     - `runPageScripts('<a href="/download?install=1" id="mobileStickyDownloadBtn"><span>Install Now</span></a>', { userAgent: FIREFOX_ANDROID, pathname: '/download', extraScripts: [navJs] })` -> sticky href equals the AMO URL (this is the /download-page case that served the APK).
   - Add static guards: `assert.ok(!indexHtml.includes('direct=1'))`, `assert.ok(!navJs.includes('direct=1'))`, `assert.ok(!indexHtml.includes('Install for Firefox on Android'))`.
   - If `runPageScripts` cannot run with the minimal HTML string (e.g. it needs other ids), use `pathname: '/download'` with `indexHtml` minus nothing (index has the sticky) and record the deviation.
2. `tests/e2e-seo/tier1-download-and-core.test.mjs` F2.1 (`'F2.1: GET /download?platform=android and ?platform=apk serve .apk binary for non-bot UAs'`): change the androidChrome row to `['/download?platform=apk', 'androidChrome', HUMAN_USER_AGENTS.androidChrome]`; retitle to `F2.1: GET /download?platform=apk serves .apk for non-bot UAs; ?platform=android serves the download page`; add an androidChrome `/download?platform=android` request asserting 200, `/^text\/html\b/i`, `isPkZipBuffer(...) === false`. Leave F2.2 (`platform=android&direct=1`) unchanged.
3. `tests/e2e-seo/tier2-boundaries.test.mjs` F2.B3 (`'?install=1&platform=android precedence serves APK to human and HTML to bot'`): human desktopChrome now expects 200 `text/html` and not PK; retitle to `F2.B3: ?install=1&platform=android serves HTML (download page) to humans and bots`. Add a human `/download?install=1&platform=apk` -> APK assertion to keep binary coverage.
4. `tests/e2e-seo/tier3-combinations.test.mjs` T3-2 matrix: row `{ ua: HUMAN_USER_AGENTS.androidChrome, path: '/download?platform=android', ... pk: true }` becomes `{ ua: HUMAN_USER_AGENTS.androidChrome, path: '/download?platform=android', status: 200, type: /^text\/html\b/i, pk: false }`.
5. `tests/e2e-seo/tier4-scenarios.test.mjs`: loop `for (const androidUrl of ['/download?platform=android', '/download?direct=1'])` becomes `['/download?platform=apk', '/download?direct=1']`; add one androidChrome `/download?platform=android` -> 200 text/html assertion.
6. `tests/e2e-tier5-adversarial.test.mjs` 5C.1: the `androidDl` fetch of `/download?platform=android` now expects `/text\/html/i`; add an `/download?platform=apk` fetch with the same Android UA expecting `/application\/vnd\.android\.package-archive/i`.
7. `tests/e2e-p0/tier4-scenarios.test.mjs`: `fetchWithRetry(\`${srv.baseUrl}/download?platform=android\`` (the one followed by `inspectBinaryMagic` and `AndroidManifest.xml`) -> `?platform=apk`.
8. `tests/e2e-p0/tier2-boundaries.test.mjs` T2-P0-7.5 (`'/download ?platform=android returns APK binary while ?platform=ios returns HTML roadmap cleanly'`): change the APK fetch to `?platform=apk`, add `?platform=android` -> 200 `/^text\/html/i`, retitle `T2-P0-7.5: /download ?platform=apk returns APK binary; ?platform=android and ?platform=ios return HTML`.

`tests/e2e-p0/tier1-p0-features.test.mjs` T1-P0-7.5 (regex `/\/download\?platform=android/` and `/Activate on Android|Firefox for Android/i` against nav.js) still passes with the new code: do not change it.

## Guardrails to honour

- Action guardrail (quoted): "TR-80 rejected replacing the iOS hero href with an email form; this action only changes the Android branch. Keep the /download?platform=android param." -> iOS href `/download?platform=ios`, iOS label `'Safari (iOS Status) & Downloads'` and iOS badge text stay byte-identical. Android non-Firefox keeps `/download?platform=android`.
- TR-80 ruling (quoted): "Keep /download?platform=ios. Safari could clear review any day, and email capture adds a consent and DLQ flow." -> no email capture, no copy-link action in this action (the home uxLaw "Flow" and lifecycle "No mobile fallback" items stay open).
- TR-27 / TR-50 (sticky button per-page changes on FAQ and /setup pages) are separate actions: do not touch any other page's sticky bar markup. All 123 sticky bars keep `href="/download?install=1"` and are rewritten only by nav.js.
- Keep funnel params and analytics event names (`?install=1`, `?platform=`, `forwardDownloadTelemetry('firefox_amo' | 'chrome_webstore', ...)`). Do not add `&src=`/utm to the AMO URL (nav.js already uses the bare AMO URL in the Firefox branch; stay consistent).
- Do not change the `/download` page (download.html) copy or its APK link; do not remove the APK file or the `/download/SWEEPRDeepblock.apk` route.
- No sitemap/IndexNow change; `/download` robots behaviour unchanged. Home is not a protected winner, but do not touch home `<title>`, `<h1>` or JSON-LD.
- House style for the one new visible string "Works in Firefox for Android · 5 Devices": plain, no hype, no em-dash (the `·` separator matches the iOS string).

## Explicitly NOT changing

- The first nav.js Firefox branch and the Chrome branch.
- `isDownloadDynamicQuery` / cache headers in server.js (bare `?platform=android` HTML is the same for all UAs, so CDN caching with `Vary: Accept-Encoding` is correct).
- download.html, any other HTML page, `nav.js?v=` version strings.

## Tests to run

1. `node --check website/nav.js && node --check server.js`
2. Inline script syntax on home: `node -e "const h=require('fs').readFileSync('website/index.html','utf8');const re=/<script>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(h))){new Function(m[1]);n++}console.log('inline scripts ok',n)"`
3. Greps: `grep -c "direct=1" website/index.html website/nav.js` (expect 0 / 0); `grep -rn "Install for Firefox on Android" website` (expect none); `grep -n "platform=ios" website/index.html website/nav.js` (iOS untouched).
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging: Windows-only).
5. Targeted changed suites: `node --test tests/e2e-seo/tier1-download-and-core.test.mjs tests/e2e-seo/tier2-boundaries.test.mjs tests/e2e-seo/tier3-combinations.test.mjs tests/e2e-seo/tier4-scenarios.test.mjs`, `node --test tests/e2e-tier5-adversarial.test.mjs`, `node --test tests/e2e-p0/tier1-p0-features.test.mjs tests/e2e-p0/tier2-boundaries.test.mjs tests/e2e-p0/tier4-scenarios.test.mjs`. If any of these fail for reasons unrelated to this action (Windows/CDP/network), run the same file on a clean `git stash` baseline and record "pre-existing" with the failing test names in exec.md.
6. `node scripts/technical-seo-audit.mjs`
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server + nav change; ~5 min).
8. Afterwards discard test side effects before handing over: `git -C /home/claude/wt/L3 checkout -- data/` and `rm -rf /home/claude/wt/L3/extension/_metadata`.

## Owner steps

None blocking. On deploy: purge the Cloudflare cache for `/nav.js*`, `/` and `/download?platform=android*` (the old APK response may be cached at the edge for that key), then on an Android phone check: Chrome -> home hero and sticky "Install Now" open /download with the Firefox for Android steps, no file download; Firefox for Android -> both open addons.mozilla.org, including the sticky bar on /download.

## Pages likely to change grade (conservative)

- `home` (C): resolves technicalSeo[0] "Two near-identical inline UA/mobile scripts plus nav.js do the same CTA rewrite three times, with conflicting labels ('Install for Firefox on Android' vs 'Install on Firefox for Android')". Grade stays C: the iPhone loop (uxLaw "Flow"), no mobile fallback (lifecycle), hero below fold, day-8 microcopy and swap-test copy remain. Use `resolved` with `to: "C"`.
- `download` (D): no listed issue on this page is closed (its APK items are about missing SHA-256 hashes / signature info). Stays D; no regrade entry.
- Report-level: pillar E systemic bullet "Android Chrome visitors get an APK from a button labelled Firefox" and the pillar D Information Scent example are fixed; mention in statusNote. No pillar grade change from one fix.
