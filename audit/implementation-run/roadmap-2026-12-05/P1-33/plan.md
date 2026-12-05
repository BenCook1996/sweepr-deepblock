# P1-33 plan: detect the browser on the /setup hub, fix the Android and ZIP install targets

LANE: /home/claude/wt/L6 (branch lane/L6, HEAD 93b2dcf). Edit only inside this worktree. Never use `git stash`.

## Goal and audit findings closed

1. `/setup` hub (CACHE/pages/setup.json): shows 17 equal links and no "which one is mine" answer.
   - uxLawIssues "Mental Model" (Fail): "nav.js:398 already computes detectedPlatform" -> detected-browser banner with the right store button.
   - contentIssues "Front-Load Information" (Fail): "Under the H1 show the detected browser".
   - actions P0 "Detected-browser banner with the right store button".
   - TR-52 h1 (approved; carried by this action's guardrails, no other action applies it): "Browser & OS Setup Guides for SWEEPR Deepblock (17 Verified Guides)" -> "Sweepr DeepBlock Setup Guides for 17 Browsers". Count verified: 17 unique `/setup/*` cards in the hub.
2. `/setup/kiwi-browser-android` (setup__kiwi-browser-android.json):
   - contentIssues "Front-Load Information" (Fail): the first button goes to AMO but Firefox must be installed first. Fix: "Hero button = Google Play link for Firefox; second button = AMO link".
   - actions P0 "Fix button order for phone readers".
3. `/setup/ungoogled-chromium-mv3` (setup__ungoogled-chromium-mv3.json):
   - contentIssues "Prioritize Action-Oriented Labels" (Fail) and uxLawIssues "Information Scent" (Fail): ZIP button links /download, not the file.
   - actions P0 "Point the ZIP button at the ZIP and add a SHA-256".
   - lifecycle Retention/Renewal "Manual updates with no way to hear about a new version" (release notes link next to the ZIP).
4. `/setup/chromium-linux-ubuntu` (setup__chromium-linux-ubuntu.json):
   - uxLawIssues "Information Scent" (Needs Work): "offline archive from /download links to the general download page". Fix: "Link the ZIP directly and show its SHA-256 beside it."
   - actions P1 "Direct ZIP link with checksum and update warning".
   - contentIssues "Provide Helpful Microcopy at Friction Points" (part about no-auto-update; already partly fixed by P1-12, finished here with the /releases line).

## Key design decisions (read before editing)

- **No edit to `website/nav.js`.** `detectedPlatform` is a local const inside a try block, and nav.js is served `public, max-age=31536000, immutable` as `/nav.js?v=20261122` on 131 pages. Exposing it would need a version bump on 131 files, and returning visitors would keep the old file. Same reason P1-14 kept its code inline. The hub gets a small inline script that reuses the nav.js:398 expression verbatim (same bot regex, same order), then refines the `chrome` bucket (Opera, Vivaldi, Brave) and the `other` bucket (desktop Safari). Add a comment pointing at nav.js:398.
- **SHA-256 is served, not hard-coded.** `website/sweepr-deepblock-extension.zip` is rebuilt by `scripts/build-store-packages.mjs:535` and by the automated OTA pipeline `scripts/ad-filter-pipeline/git-deployer.mjs:178`. A hash typed into HTML would go stale silently, which would be false proof (hard rule 1). So server.js gets a tiny route `/download/sweepr-deepblock-extension.zip.sha256` that hashes the file being served (cached by size+mtime). The pages fetch it and print the hash. If the fetch fails, the SHA line stays hidden (no stale or broken text). Current value for reference only (do NOT paste into HTML): `2c5aa7d29a8a01ca18f8d14d2a8f31fc2f1aff2092cb7ac562a0681b88ae7af1`.
- **No `<a href>` to the .sha256 route** in HTML: `scripts/technical-seo-audit.mjs:484-489` flags any internal link that is not a file or page as `broken_internal_link`. The route is fetched by JS only.
- **Analytics unchanged.** No new event names. nav.js's delegated click listener (nav.js:505-526) already fires `extension_install_started` for hrefs starting `/download` (direct ZIP => `install_method: direct_installer`) and for chromewebstore / addons.mozilla.org (official_store). Edge Add-ons, Opera Add-ons and Google Play links do not fire it today anywhere on the site; keep that as is. The new route must sit **before** the `forwardDownloadTelemetry` block (server.js ~8440) so a checksum fetch is never counted as a download.
- `/releases` is a held noindex route. Linking to it is fine (other held pages are linked); do not add it to sitemap or IndexNow, do not touch its robots meta.

## Exact changes

### File 1: `server.js` (1 insertion)

Locate (around line 8440):
```
  // Resolve target file for static assets and programmatic SEO landing pages
  if (req.method === 'GET' && pathname.startsWith('/download/') && !BOT_UA_RE.test(String(req.headers['user-agent'] || ''))) {
```
Insert immediately ABOVE the comment line:
```js
  // P1-33: live SHA-256 of the offline ZIP, hashed from the file actually served (it is rebuilt by
  // build-store-packages and the OTA git-deployer, so a hash typed into HTML would go stale).
  // Sits before the download telemetry block so a checksum fetch is never counted as a download.
  if ((req.method === 'GET' || req.method === 'HEAD') && pathname === '/download/sweepr-deepblock-extension.zip.sha256') {
    const zipPath = path.join(WEBSITE_DIR, 'sweepr-deepblock-extension.zip');
    return fs.stat(zipPath, (statErr, st) => {
      if (statErr || !st.isFile()) return sendNotFoundPage(req, res);
      const sendSha = (hex) => {
        const body = `${hex}  sweepr-deepblock-extension.zip\n`;
        res.writeHead(200, {
          'Content-Type': 'text/plain; charset=utf-8',
          'Cache-Control': 'no-cache',
          'X-Robots-Tag': 'noindex, nofollow',
          'X-Content-Type-Options': 'nosniff',
          'Content-Length': String(Buffer.byteLength(body, 'utf8'))
        });
        return res.end(req.method === 'HEAD' ? undefined : body);
      };
      const key = `${st.size}:${st.mtimeMs}`;
      if (zipSha256Cache && zipSha256Cache.key === key) return sendSha(zipSha256Cache.hex);
      const hash = crypto.createHash('sha256');
      fs.createReadStream(zipPath)
        .on('error', () => { if (!res.headersSent) sendNotFoundPage(req, res); })
        .on('data', (chunk) => hash.update(chunk))
        .on('end', () => {
          const hex = hash.digest('hex');
          zipSha256Cache = { key, hex };
          sendSha(hex);
        });
    });
  }
```
And add the module-level cache once, directly after the `const CLEAN_ROUTES = { ... };` block closes (search `'/vs/total-adblock': path.join('vs', 'total-adblock.html')` then the `};` after it):
```js
let zipSha256Cache = null; // P1-33: { key: 'size:mtimeMs', hex }
```
Do NOT add the route to CLEAN_ROUTES, sitemap, IndexNow or any HTML `<a href>`. (`fs`, `path`, `crypto`, `WEBSITE_DIR`, `sendNotFoundPage` are already in scope: server.js lines 3, 5, 18, 2617.) Check `pathname` at that point is the trailing-slash-stripped value from line ~3235 (it is).

### File 2: `website/setup/index.html` (hub)

2a. H1 (TR-52). Find:
```
<h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">Browser &amp; OS Setup Guides for SWEEPR Deepblock (17 Verified Guides)</h1>
```
Replace the text only (keep the tag and classes):
```
<h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">Sweepr DeepBlock Setup Guides for 17 Browsers</h1>
```
Do not change `<title>`, meta description, canonical, breadcrumb text, JSON-LD (`CollectionPage.name` stays), og tags.

2b. Detected-browser banner. Find the line `    </header>` that closes the hub header (the one directly followed by the "Platform Ground Truth" callout `<div class="bg-emerald-50/70 border border-emerald-200 border-l-4 ...">`). Insert directly after `</header>`:
```html
    <section id="detectedBrowser" hidden aria-label="Your browser" class="rounded-2xl border-2 border-emerald-300 bg-white p-5 shadow-sm">
      <p id="detectedBrowserText" class="text-base sm:text-lg font-extrabold text-gray-900"></p>
      <p id="detectedBrowserNote" hidden class="mt-1 text-sm text-gray-600 leading-relaxed"></p>
      <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a id="detectedBrowserStore" hidden href="/download?install=1" target="_blank" rel="noopener noreferrer" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline"></a>
        <a id="detectedBrowserGuide" hidden href="/setup" class="inline-flex items-center min-h-[44px] text-sm font-semibold text-emerald-700 underline"></a>
      </div>
    </section>
    <script>
    (function () {
      var box = document.getElementById('detectedBrowser');
      if (!box) return;
      try {
        // Same detection as nav.js:398 (detectedPlatform). Copied, not imported: nav.js is cached
        // immutable as /nav.js?v=20261122 on every page, so a new global there would not reach returning visitors.
        var ua = (navigator.userAgent || '').toLowerCase();
        var isBot = new RegExp(
          'googlebot|bingbot|gptbot|' + 'oa' + 'i-searchbot|chatgpt-user|claudebot|claude-web|anthropic-ai|perplexitybot|applebot|applebot-extended|duckduckbot|yandexbot|baiduspider|cohere-ai|facebookexternalhit|twitterbot|linkedinbot|meta-externalagent|meta-externalfetch|bytespider|amazonbot|diffbot|google-inspectiontool|deepseek-ai|mistralai|qwenbot|semrushbot|ahrefsbot|google-extended|vertex-ai|youbot|brave-web-crawler|kagi-crawler|xai|grok|exabot|petalbot|dotbot|rogerbot|blexbot|turnitinbot|ccbot|timpibot|seekr|feedfetcher-google|archive\\.org_bot|screaming frog|siteaudit|chrome-lighthouse|lighthouse|pagespeed',
          'i'
        ).test(ua);
        var isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
        var isIos = !isBot && (/iphone|ipad|ipod/.test(ua) || isIpadOs);
        var isAndroid = !isBot && (ua.indexOf('android') !== -1 || (ua.indexOf('linux') !== -1 && navigator.maxTouchPoints > 0));
        var isFirefox = !isBot && !isIos && /firefox\//.test(ua);
        var detectedPlatform = isBot ? 'bot' : isIos ? 'ios' : isAndroid ? 'android' : isFirefox ? 'firefox' : /edg\//.test(ua) ? 'edge' : /chrome\/|chromium\//.test(ua) ? 'chrome' : 'other';

        var CWS = 'https://chromewebstore.google.com/detail/sweepr-deepblock-ad-cooki/bkdfhdgmglfancgpkcbdceinfdlccmpc';
        var AMO = 'https://addons.mozilla.org/firefox/addon/sweepr-deepblock/';
        var EDGE = 'https://microsoftedge.microsoft.com/addons/detail/pbidlabhfmaoghmofkaegcgjgmaajhop';
        var OPERA = 'https://addons.opera.com/en/extensions/details/sweepr-deepblock/';
        var PLAY_FIREFOX = 'https://play.google.com/store/apps/details?id=org.mozilla.firefox';
        var FX_GUIDE = '/setup/mozilla-firefox-desktop-android';

        var v = null;
        if (detectedPlatform === 'ios') {
          v = { text: 'You are on an iPhone or iPad. There is nothing to install here yet.',
                note: 'The Safari version is in App Store review. Open this page on a computer to install it on Chrome, Edge, Brave, Opera or Firefox.' };
        } else if (detectedPlatform === 'android' && /firefox\//.test(ua)) {
          v = { text: 'You are on Firefox for Android. Install from Firefox Add-ons.',
                store: AMO, storeLabel: 'Add to Firefox', guide: FX_GUIDE, guideLabel: 'Read the Firefox for Android guide' };
        } else if (detectedPlatform === 'android') {
          v = { text: 'You are on Android. Get Firefox for Android, then add Sweepr DeepBlock from Firefox Add-ons.',
                store: PLAY_FIREFOX, storeLabel: 'Get Firefox for Android', guide: FX_GUIDE, guideLabel: 'Read the Firefox for Android guide' };
        } else if (detectedPlatform === 'firefox') {
          v = { text: 'You are on Firefox. Install from Firefox Add-ons.',
                store: AMO, storeLabel: 'Add to Firefox', guide: FX_GUIDE, guideLabel: 'Read the Firefox setup guide' };
        } else if (detectedPlatform === 'edge') {
          v = { text: 'You are on Microsoft Edge. Install from Edge Add-ons.',
                store: EDGE, storeLabel: 'Add to Edge', guide: '/setup/microsoft-edge-windows-11', guideLabel: 'Read the Edge setup guide' };
        } else if (detectedPlatform === 'chrome' && /opr\//.test(ua)) {
          v = { text: 'You are on Opera. Install from Opera Add-ons.',
                store: OPERA, storeLabel: 'Add to Opera', guide: '/setup/opera-gx-gaming-browser', guideLabel: 'Read the Opera setup guide' };
        } else if (detectedPlatform === 'chrome' && /vivaldi\//.test(ua)) {
          v = { text: 'You are on Vivaldi. Install from the Chrome Web Store.',
                store: CWS, storeLabel: 'Add to Vivaldi', guide: '/setup/vivaldi-power-user-browser', guideLabel: 'Read the Vivaldi setup guide' };
        } else if (detectedPlatform === 'chrome' && navigator.brave && typeof navigator.brave.isBrave === 'function') {
          v = { text: 'You are on Brave. Install from the Chrome Web Store.',
                store: CWS, storeLabel: 'Add to Brave', guide: '/setup/brave-browser-deepstealth', guideLabel: 'Read the Brave setup guide' };
        } else if (detectedPlatform === 'chrome') {
          v = { text: 'You are on Chrome, or a browser built on it. Install from the Chrome Web Store.',
                note: 'On Arc, Thorium or another Chrome-based browser? Pick its guide in the list below.',
                store: CWS, storeLabel: 'Add to Chrome', guide: '/setup/google-chrome-manifest-v3', guideLabel: 'Read the Chrome setup guide' };
        } else if (detectedPlatform === 'other' && /safari\//.test(ua) && /macintosh|mac os x/.test(ua)) {
          v = { text: 'You are on Safari. There is nothing to install in Safari yet.',
                note: 'The Safari version is in App Store review. On your Mac, use Chrome, Edge, Brave or Firefox for now.' };
        }
        if (!v) return; // bots and unknown browsers: banner stays hidden, page unchanged

        document.getElementById('detectedBrowserText').textContent = v.text;
        if (v.note) {
          var note = document.getElementById('detectedBrowserNote');
          note.textContent = v.note;
          note.hidden = false;
        }
        if (v.store) {
          var store = document.getElementById('detectedBrowserStore');
          store.setAttribute('href', v.store);
          store.textContent = v.storeLabel + ' →';
          store.hidden = false;
        }
        if (v.guide) {
          var guide = document.getElementById('detectedBrowserGuide');
          guide.setAttribute('href', v.guide);
          guide.textContent = v.guideLabel;
          guide.hidden = false;
        }
        box.hidden = false;
      } catch (e) {}
    })();
    </script>
```
Notes for the executor:
- The script sits right after the section (not at the end of `<body>`) so the banner is filled during parsing, before the list below is painted (limits layout shift).
- The banner uses the `hidden` attribute. The guide link has the `inline-flex` class, and author CSS beats the browser's `[hidden]{display:none}`, so a hidden child would still show. MANDATORY: in the hub `<head>`, directly after the `<link rel="stylesheet" href="/style.css?v=20261122">` line, add:
  ```html
  <style id="detectedBrowserCss">#detectedBrowser[hidden], #detectedBrowser [hidden] { display: none !important; }</style>
  ```
  (This makes 2c a 3rd hub edit.) Verify in headless Chrome that hidden children do not render (iOS/Safari cases have no buttons).
- The static fallback href on `#detectedBrowserStore` is `/download?install=1` (never shown while hidden; keeps the funnel param if anything goes wrong).
- No new analytics. CWS and AMO clicks fire `extension_install_started` via nav.js already.

### File 3: `website/setup/kiwi-browser-android.html`

Find the h2 `Move from Kiwi to Firefox for Android in 3 steps` -> replace with `Move from Kiwi to Firefox for Android in 4 steps`.

Find this exact `<li>` (step 1):
```
        <li>Install Firefox from <a href="https://play.google.com/store/apps/details?id=org.mozilla.firefox" target="_blank" rel="noopener noreferrer" class="text-emerald-700 underline font-semibold">Google Play</a>. Then open this page in Firefox and add Sweepr DeepBlock.<div class="mt-3"><a href="https://addons.mozilla.org/firefox/addon/sweepr-deepblock/" target="_blank" rel="noopener noreferrer" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">Add to Firefox for Android &rarr;</a></div></li>
```
Replace with two `<li>`:
```
        <li>Get Firefox for Android from Google Play.<div class="mt-3"><a href="https://play.google.com/store/apps/details?id=org.mozilla.firefox" target="_blank" rel="noopener noreferrer" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">Get Firefox for Android &rarr;</a></div></li>
        <li>Open this page in Firefox. Then add Sweepr DeepBlock from Firefox Add-ons.<div class="mt-3"><a href="https://addons.mozilla.org/firefox/addon/sweepr-deepblock/" target="_blank" rel="noopener noreferrer" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">Add Sweepr DeepBlock &rarr;</a></div></li>
```
Leave steps 3 and 4 (trial/test lab, Kiwi export) unchanged. Leave the mobile sticky `#mobileStickyDownloadBtn` (`/download?install=1`) unchanged (TR-50: kiwi excluded from copy-link; template ?install=1 hrefs stay intact; nav.js rewrites it on Android). Leave the closing CTA "Add to Firefox for Android" (AMO) unchanged. No `desktop-only` body class on this page.

### File 4: `website/setup/ungoogled-chromium-mv3.html`

4a. Step 1. Find:
```
        <li><strong>Option A:</strong> get the offline ZIP and unzip it to a folder you will keep.<div class="mt-3"><a href="/download" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">Get the offline ZIP &rarr;</a></div></li>
```
Replace with:
```
        <li><strong>Option A:</strong> download the offline ZIP and unzip it to a folder you will keep.<div class="mt-3"><a href="/download/sweepr-deepblock-extension.zip" rel="nofollow" download="sweepr-deepblock-extension.zip" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">Download the ZIP &rarr;</a></div><p class="mt-2 text-xs text-gray-600 leading-relaxed" data-zip-sha256 hidden>SHA-256: <code class="break-all"></code></p><p class="mt-1 text-xs text-gray-600 leading-relaxed">This copy does not auto-update. Check <a href="/releases" class="text-emerald-700 underline font-semibold">/releases</a> monthly.</p></li>
```
4b. Step 2. Find the sentence ` A ZIP install does not update itself, so get the new ZIP when a new version comes out.` inside the `<li>Open <code>chrome://extensions</code>, turn on ...` item and delete it (leading space included); the update line under the button now says it.

4c. Closing CTA. Find (inside `<section aria-labelledby="nextStepHeading" ...>`):
```
        <a href="/download" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm justify-center no-underline">Get the offline ZIP &rarr;</a>
```
Replace with:
```
        <a href="/download/sweepr-deepblock-extension.zip" rel="nofollow" download="sweepr-deepblock-extension.zip" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm justify-center no-underline">Download the ZIP &rarr;</a>
```
(After 4a and 4c, `Get the offline ZIP &rarr;` count must be 0.) Leave the "Offline .zip / Browser Extension Downloads" related card (/download) and the FAQ/table text as they are; they name the download page, not a ZIP button.

4d. Add the checksum script once, directly before `</body>` (after the existing P1-14 copy-link script):
```html
  <script>
  (function () {
    var rows = document.querySelectorAll('[data-zip-sha256]');
    if (!rows.length || !window.fetch) return;
    fetch('/download/sweepr-deepblock-extension.zip.sha256', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.text() : ''; })
      .then(function (t) {
        var m = /^[a-f0-9]{64}\b/.exec(String(t || ''));
        if (!m) return;
        Array.prototype.forEach.call(rows, function (row) {
          var code = row.querySelector('code');
          if (code) code.textContent = m[0];
          row.hidden = false;
        });
      })
      .catch(function () {});
  })();
  </script>
```

### File 5: `website/setup/chromium-linux-ubuntu.html`

5a. Step 2. Find:
```
        <li>No store in your build? Use the offline ZIP from the <a href="/download" class="text-emerald-700 underline font-semibold">download page</a>. Unzip it, open <code>chrome://extensions</code>, turn on <strong>Developer mode</strong> and click <strong>Load unpacked</strong>. A ZIP install does not update itself, so get the new ZIP when a new version comes out.</li>
```
Replace with:
```
        <li>No store in your build? Download the offline ZIP. Unzip it, open <code>chrome://extensions</code>, turn on <strong>Developer mode</strong> and click <strong>Load unpacked</strong>.<div class="mt-3"><a href="/download/sweepr-deepblock-extension.zip" rel="nofollow" download="sweepr-deepblock-extension.zip" class="btn px-4 py-2.5 rounded-xl bg-white hover:bg-gray-100 text-gray-800 font-bold text-sm border border-gray-200 no-underline">Download the ZIP &rarr;</a></div><p class="mt-2 text-xs text-gray-600 leading-relaxed" data-zip-sha256 hidden>SHA-256: <code class="break-all"></code></p><p class="mt-1 text-xs text-gray-600 leading-relaxed">This copy does not auto-update. Check <a href="/releases" class="text-emerald-700 underline font-semibold">/releases</a> monthly.</p></li>
```
(Secondary button style, because the Chrome Web Store button in step 1 stays the primary.)

5b. Callout. Find (exactly 1 occurrence):
```
download our offline archive from <a href="/download" class="text-emerald-700 underline font-semibold">/download</a> and load it
```
Replace with:
```
download <a href="/download/sweepr-deepblock-extension.zip" rel="nofollow" download="sweepr-deepblock-extension.zip" class="text-emerald-700 underline font-semibold">the offline ZIP</a> and load it
```
5c. Add the same checksum script as 4d directly before `</body>`.

Leave the closing CTA (Chrome Web Store) unchanged.

### Files affected: 5
`server.js`, `website/setup/index.html`, `website/setup/kiwi-browser-android.html`, `website/setup/ungoogled-chromium-mv3.html`, `website/setup/chromium-linux-ubuntu.html`.

## Guardrails to honour (quoted)

- TR-52: "Hub h1: 'Sweepr DeepBlock Setup Guides for 17 Browsers' (keeps 'Setup Guides'). ... Titles, slugs and canonicals unchanged."
- TR-50: "Exclude kiwi-browser-android and mozilla-firefox-desktop-android ... Implement as one body-class switch, mobile only. 'Copy install link' fires a new event install_link_copied, not extension_install_started. Template ?install=1 hrefs stay intact." So: kiwi gets no `desktop-only` class; every existing `href="/download?install=1"` (header button + sticky) on all 4 pages stays byte-identical; the P1-14 copy-link block on ungoogled/chromium is not touched.
- ROLES rules 3 and 5: no sitemap/IndexNow changes; /releases stays noindex; no new or renamed analytics events; ?install= / ?plan= / ?ref= / &src= untouched.
- Protected winners: none of the 5 files is a protected page (brave-macos-apple-silicon and thorium are not edited).

Explicitly NOT to change: `<title>`, meta description, canonical, JSON-LD, breadcrumbs, og tags on any page; nav.js; style.css; the hub's 17 cards, group headings, FAQ (Safari FAQ lines belong to P0-12); `scripts/build-category-hubs.mjs` (already out of sync with the hand-edited hub; title and sections differ; see owner note).

## Tests

1. `node --check server.js`; extract each new inline script and `node --check` it (hub detection script, checksum script x2).
2. Structural greps (expected counts):
   - `grep -c 'Get the offline ZIP' website/setup/ungoogled-chromium-mv3.html` -> 0
   - `grep -c 'href="/download/sweepr-deepblock-extension.zip"' ` -> ungoogled 2, chromium 2
   - `grep -c 'data-zip-sha256' ` -> ungoogled 1 element + 1 script ref, chromium same
   - `grep -c 'href="/download?install=1"'` unchanged vs `git show HEAD:<file>` for all 4 HTML files
   - `grep -c '17 Verified Guides' website/setup/index.html` -> 0; `<title>` line identical to HEAD
   - `grep -c 'desktop-only' website/setup/kiwi-browser-android.html` -> 0
   - no em-dash (U+2014) in any added line: `git diff -U0 | grep '^+' | grep -c $'—'` -> 0
   - no new `.sha256` `<a href>` in any HTML.
3. Server route, against a local server from the lane (e.g. `PORT=3917 node server.js &`):
   - `curl -s localhost:3917/download/sweepr-deepblock-extension.zip.sha256` equals `$(sha256sum website/sweepr-deepblock-extension.zip | cut -d' ' -f1)  sweepr-deepblock-extension.zip`
   - `curl -sI` shows 200, `text/plain`, `X-Robots-Tag: noindex, nofollow`, empty body on HEAD.
   - Touch a copy test: `cp` the ZIP aside, append a byte to a temp copy? No: do not modify the real ZIP. Instead confirm the cache key logic by reading the code.
   - Confirm no `[download-telemetry]`/forwardDownloadTelemetry call happens for the checksum path (route returns before line ~8441; verify by code order).
4. Headless Chrome (as P1-14 did) against the lane server:
   - `/setup` at 1440 with UAs: default Chrome (expect "You are on Chrome, or a browser built on it." + CWS button + Chrome guide), a Firefox desktop UA (AMO), an Edge UA (Edge Add-ons), an Opera UA (`OPR/`), an Android Chrome UA at 390 (Play button "Get Firefox for Android"), an Android Firefox UA (AMO), an iPhone UA (text + note, no button), a desktop Safari UA (text + note, no button), Googlebot UA (banner hidden). Hidden children must not render; no horizontal overflow at 390; buttons >= 44px tall.
   - `/setup/ungoogled-chromium-mv3` and `/setup/chromium-linux-ubuntu`: SHA-256 line visible with the 64-hex value equal to sha256sum; ZIP button href is the file; at 390 the sticky copy-link bar from P1-14 still works.
   - `/setup/kiwi-browser-android` at 390: step 1 button = Play, step 2 button = AMO; sticky still "Install Now".
5. `node scripts/technical-seo-audit.mjs` (must stay PASS; watch for broken_internal_link).
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server change). Failures that are only ERR_CONNECTION_REFUSED on the :4173 dashboard are known and unrelated.
9. Afterwards: `git -C /home/claude/wt/L6 checkout -- data/ && rm -rf /home/claude/wt/L6/extension/_metadata`.

## Owner steps

None required to ship. Notes for the owner (not blockers):
- `scripts/build-category-hubs.mjs` would regenerate `website/setup/index.html` from its own template (old h1 with "(N Verified Guides)", old title and sections) if `daily-seo-pagespeed-audit.mjs` is run. This drift predates this action (earlier hand edits to the hub are also not in the generator). If that job is used, its setup hub config needs updating, or the job should skip the setup hub.
- Optional later: publish the SHA-256 in the release notes on /releases as well, once the Prune Gate (~24 Dec) decides that page's fate.

## Grade outlook (conservative)

- setup (D): stays D. Mental Model and Front-Load Information findings are resolved and the h1 brand misspelling is fixed, but the hub still says Safari/iOS "Yes" in its FAQ (P0-12, partial) and keeps the jargon lead, the "Verified" badge and the redundant directories block.
- setup__kiwi-browser-android (C): stays C. Front-Load Information button-order finding resolved; FKGL 11.8, Edge Canary/Cromite "verified" claims and the 3 closing link farms remain.
- setup__ungoogled-chromium-mv3 (C): stays C. Prioritize Action-Oriented Labels and the ZIP part of Information Scent resolved, plus the release-notes lifecycle item; FKGL 12.5 and "Zero Google Telemetry" remain.
- setup__chromium-linux-ubuntu (C): stays C. ZIP part of Information Scent and the no-auto-update microcopy resolved; absolute sandbox/CPU claims and FKGL 11.3 remain.
