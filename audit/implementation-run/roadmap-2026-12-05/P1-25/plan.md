# P1-25 plan: Count installs correctly (one event per click, Edge/Opera stores, src carried)

LANE: /home/claude/wt/L3 (all edits there). Planner made no code edits.

## Goal and findings closed
One `extension_install_started` event per real click, none on page load. Edge and Opera store clicks count as `official_store`. The payload carries `os` and `src`. The install banner on /download appears only after a click.

Findings closed:
- download, uxLaw **Visibility of System Status (Fail)**: "?install=1 runs handleAutoBrowserInstall() on load (786-788), showing '✓ Opening Official Chrome Web Store...' although nothing navigates".
- download, technicalSeo: "extension_install_started fires twice per click (nav.js:520 global listener + download.html:684) and once on page load for ?install=1".
- download, uxLaw **Choice Overload (Needs Work)**: "5 direct installer chips (196-200) right under the primary button" -> `<details>`.
- download, uxLaw **Information Scent (Needs Work)**: "'Android setup guide' links to /setup/kiwi-browser-android while the answer says use Firefox".
- download aiTells **download-AT12** (banner title) and **download-AT13** (banner body): apply the critic finals.
- setup__microsoft-edge-windows-11, technicalSeo: "Clicks on the Edge Add-ons button fire no extension_install_started event".
- setup__opera-gx-gaming-browser, technicalSeo: "Opera Add-ons clicks fire no extension_install_started event."
- tools__browser-ram-calculator: TR-150 attribution (`src=ram_calculator` on the trial path). Its Fogg "Fail" stays partly open. TR-149 rejected removing the /order CTA, so this plan only tags the existing trial link.

## Context the executor must know (verified in code)
- Line numbers have moved. Current places: the button is at download.html:191, the function at :703, the load-time call at :852, the chips at :201-210, the Android link at :380, and the nav.js click listener at :633-667.
- server.js:8692-8750: for desktop Chrome/Brave and Firefox, `/download?install=1` is a **server 302 straight to the store**, so the page never loads. For those users, the only event is the nav.js click on the *source* page link (`href.startsWith('/download')`). So `src` must also be read from the clicked link's href, not only from `location.search`. On Edge, Opera, Safari/mac, Android and iOS the page loads, and `src` comes from `location.search`.
- sweeprTrackEvent (nav.js:24) and /api/analytics/event (server.js:8498) pass any param through (`ep.<key>`, max 100 chars). No server change is needed.
- scripts/technical-seo-audit.mjs:994 requires the string `extension_install_started` inside download.html. That would fail after the fix, so update the check (step 4). Do not keep a dummy comment to satisfy it.

## Exact changes

### 1. website/nav.js (1 file)
a) Just after the line `const detectedPlatform = isBot ? 'bot' : ...;` (about :525), add:
```js
    const detectedOs = isBot ? 'bot' : isIos ? 'ios' : isAndroid ? 'android' : /windows/.test(ua) ? 'windows' : /cros/.test(ua) ? 'chromeos' : /macintosh|mac os x/.test(ua) ? 'mac' : /linux/.test(ua) ? 'linux' : 'other';
    // src attribution (TR-150): the page's own ?src= first, then the clicked link's ?src= (desktop Chrome/Firefox
    // /download?install=1 links 302 to the store, so the source-page click is the only event).
    const cleanSrc = (v) => (/^[a-z0-9_-]{1,40}$/i.test(String(v || '')) ? String(v) : '');
    const readInstallSrc = (href) => {
      let fromHref = '';
      try { fromHref = new URL(href, window.location.origin).searchParams.get('src') || ''; } catch (e) {}
      return cleanSrc(new URLSearchParams(window.location.search || '').get('src')) || cleanSrc(fromHref) || '(none)';
    };
```
(`ua` there is already lower-cased. The `os` values match download.html's `ios|android|mac|windows|other`, plus `linux` and `chromeos`.)

b) Replace the install branch of the global click listener. Current text:
```js
      if (
        href.includes('chromewebstore.google.com') ||
        href.includes('addons.mozilla.org') ||
        href.startsWith('/download') ||
        id === 'downloadBtn' ||
        id === 'addToBrowserBtn'
      ) {
        const isStore = href.includes('chromewebstore.google.com') || href.includes('addons.mozilla.org');
        window.sweeprTrackEvent('extension_install_started', {
          browser_detected: detectedPlatform,
          install_method: isStore ? 'official_store' : 'direct_installer',
          source_page: currentPath,
          cta_text: text
        });
```
New:
```js
      // Measurement change, 5 Dec 2026 (TR-12, TR-49, TR-150): this is the only extension_install_started event
      // (one per click, none on page load); Edge and Opera store clicks now count as official_store; os and src added.
      // Annotate GA4 and the CRM on ship day so the step-down/step-up is not read as a trend.
      const isStore =
        href.includes('chromewebstore.google.com') ||
        href.includes('addons.mozilla.org') ||
        href.includes('microsoftedge.microsoft.com') ||
        href.includes('addons.opera.com');
      if (
        isStore ||
        href.startsWith('/download') ||
        id === 'downloadBtn' ||
        id === 'addToBrowserBtn'
      ) {
        window.sweeprTrackEvent('extension_install_started', {
          browser_detected: detectedPlatform,
          os: detectedOs,
          install_method: isStore ? 'official_store' : 'direct_installer',
          source_page: currentPath,
          cta_text: text,
          src: readInstallSrc(href)
        });
```
Keep the event name, `install_method` values, `browser_detected`, `source_page`, `cta_text`, the copy-desktop-link `cta_click` early return and the `/order` / test-lab branches exactly as they are. Do not touch the Firefox/mobile href rewrite selectors.

### 2. website/download.html (1 file)
a) Primary button (about :191). Remove ` onclick="handleAutoBrowserInstall()"` from `<a id="addToBrowserBtn" ...>`. Keep everything else (id, href, classes).

b) Collapse the direct-installer chips (about :201-210). Replace
```html
            <div class="w-full rounded-xl border border-gray-200 bg-gray-50/70 p-3 text-left space-y-2">
              <div class="text-xs font-bold text-gray-800">Direct installers for other browsers and systems:</div>
              <div class="flex flex-wrap items-center gap-2">
                ...5 chip <a> elements...
              </div>
            </div>
```
with
```html
            <details class="w-full rounded-xl border border-gray-200 bg-gray-50/70 p-3 text-left">
              <summary class="text-xs font-bold text-gray-800 cursor-pointer select-none min-h-[44px] py-2">Other ways to install (Windows, Mac, Firefox, Android, ZIP)</summary>
              <div class="flex flex-wrap items-center gap-2 mt-2">
                ...the same 5 chip <a> elements, byte-for-byte unchanged...
              </div>
            </details>
```
(All these classes exist in sweepr-tailwind.min.css.)

c) Static banner title (about :216): `<span id="downloadBannerTitle" ...>✓ Installer Ready</span>` -> `<span id="downloadBannerTitle" ...>Download started</span>`. This is the hidden default, and it is overwritten on click.

d) Android FAQ (about :380): `href="/setup/kiwi-browser-android"` -> `href="/setup/mozilla-firefox-desktop-android"` (the file exists in website/setup/). Keep the link text "Android setup guide".

e) Replace the whole `function handleAutoBrowserInstall() { ... }` (about :703-768) with a banner-only function. It fires no event and takes copy from AT12/AT13 finals, adapted per store:
```js
    // Shows the "what happens next" banner after a real click on #addToBrowserBtn (TR-13).
    // No analytics here: nav.js sends the single extension_install_started event for the same click (TR-12).
    function showInstallStartedBanner() {
      if (currentDetectedBrowser && currentDetectedBrowser.os === 'ios') return;
      var banner = document.getElementById('installStartedBanner');
      var titleEl = document.getElementById('downloadBannerTitle');
      var descEl = document.getElementById('downloadBannerDesc');
      var href = currentDetectedBrowser.downloadHref || '';
      var store = /^https?:\/\/chromewebstore\.google\.com/i.test(href) ? ['Opening the Chrome Web Store...', 'Add to Chrome']
        : /^https?:\/\/microsoftedge\.microsoft\.com/i.test(href) ? ['Opening Edge Add-ons...', 'Get']
        : /^https?:\/\/addons\.opera\.com/i.test(href) ? ['Opening Opera Add-ons...', 'Add to Opera']
        : /^https?:\/\/addons\.mozilla\.org/i.test(href) ? ['Opening Firefox Add-ons...', 'Add to Firefox']
        : null;
      if (banner) banner.classList.remove('hidden');
      if (store) {
        if (titleEl) titleEl.textContent = store[0];
        if (descEl) descEl.innerHTML = 'On the store page, click <strong>' + store[1] + '</strong>, then pin the Sweepr DeepBlock shield.';
        return;
      }
      if (titleEl) titleEl.textContent = 'Download started';
      if (descEl && currentDetectedBrowser.downloadName) {
        descEl.innerHTML = 'Open <strong>' + currentDetectedBrowser.downloadName + '</strong> from your downloads to add Sweepr DeepBlock to your browser.';
      }
    }
```
f) Click wiring: in the existing IIFE that adds the click listener to `addToBrowserBtn` (about :798-804), change
```js
          if (currentDetectedBrowser && currentDetectedBrowser.os === 'ios') copyDesktopInstallLink(evt);
```
to
```js
          if (currentDetectedBrowser && currentDetectedBrowser.os === 'ios') copyDesktopInstallLink(evt);
          else showInstallStartedBanner();
```
g) Load-time block (about :850-857). Replace
```js
      if (params.get('install') === '1' || params.get('store') === 'chrome') {
        // Highlight primary Web Store / installer button cleanly without auto-navigation hijack
        handleAutoBrowserInstall();
        var ctaEl = ...
```
with
```js
      if (params.get('install') === '1' || params.get('store') === 'chrome') {
        // ?install=1 / store=chrome only focuses the button (TR-13). No banner and no event until a real click (TR-12).
        var ctaEl = ...
```
Keep the focus() try/catch unchanged.

After the edit, `grep -c "handleAutoBrowserInstall\|extension_install_started\|sweeprTrackEvent" website/download.html` must be 0.

### 3. website/tools/browser-ram-calculator.html (1 file, TR-150)
At about :255, change `<a href="/download?install=1" class="btn btn-go px-5 py-3 ...">Start 7-Day Free Trial</a>` to `href="/download?install=1&amp;src=ram_calculator"`. Leave the label and classes alone. Do NOT touch the `/order?plan=annual&amp;src=ram_calculator` CTA (TR-149 Reject) or the header/sticky `/download?install=1` links. This link now misses nav.js's Firefox/mobile href rewrite, which matches the exact `"/download?install=1"`. That is intended: the server 302 (Firefox/Chrome) and download.html detection (Edge/Opera/Android/iOS) still route correctly, and src survives.

### 4. scripts/technical-seo-audit.mjs (1 file)
In `funnelChecks`, change the download.html entry from `required: ['/metrics/js?id=G-01MNBQSL9K', 'extension_install_started']` to `required: ['/metrics/js?id=G-01MNBQSL9K', 'addToBrowserBtn']`. After the funnelChecks loop, add a regression guard:
```js
const downloadHtmlPath = path.join(WEBSITE_DIR, 'download.html');
if (fs.existsSync(downloadHtmlPath) && /sweeprTrackEvent\(\s*['"]extension_install_started/.test(fs.readFileSync(downloadHtmlPath, 'utf8'))) {
  results.htmlIssues.push({
    file: 'download.html',
    type: 'duplicate_install_event',
    msg: 'download.html must not fire extension_install_started; nav.js sends the single click event (TR-12)'
  });
}
```
The nav.js check at :975 that requires `extension_install_started` stays as it is.

Total: 4 files (nav.js, download.html, tools/browser-ram-calculator.html, scripts/technical-seo-audit.mjs).

## Guardrails to honour (quoted)
- TR-12: "Remove the load-time handleAutoBrowserInstall() event ... and the event fired by the button onclick ...; keep the single nav.js click event ... and the event name extension_install_started. Add os to the nav.js payload so the field is not lost. Annotate GA4 and the CRM on ship day as a definition change. Ship before ~24 Dec."
- TR-13: "On a ?install=1 or store=chrome load, only focus #addToBrowserBtn. Show #installStartedBanner only after a real click. Keep the param names install and store and all ~470 inbound ?install=1 links working."
- TR-49: "Add microsoftedge.microsoft.com and addons.opera.com to the isStore check ...; keep install_method values 'official_store' / 'direct_installer'. Annotate the ship date as a measurement change."
- TR-150: "keep the existing /order?plan=annual&src=ram_calculator link. /download currently does not read src, so carry src into the extension_install_started payload before shipping."
- TR-149 (Reject): do not remove the calculator's /order CTA.

## Do NOT change
- The event name, `install_method` values and the other payload keys. No new event names.
- The `?install=`, `?store=` and `&src=` param names. No other inbound `/download?install=1` links (~470), and no server.js /download redirect logic.
- download.html `<title>`, h1 "Install Sweepr DeepBlock", canonical and meta. download is not a protected winner, but leave them alone anyway.
- The 5 chip hrefs, `download` attributes and `rel="nofollow"`. The iOS copy-link flow (P0-16). The `#downloadAgainLink` logic.
- Nav.js CTA labels (P1-9's scope) and the Firefox/mobile rewrite selectors.
- No sitemap or IndexNow changes, and no noindex changes.
- The calculator's other copy (P1-23 owns that file's benchmark text). Edit only the one href.

## Tests
1. `node --check website/nav.js`
2. Inline-script syntax for download.html: `node -e "const h=require('fs').readFileSync('website/download.html','utf8');const s=[...h.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type=[\"'](?:application\/ld\+json|speculationrules)[\"'])[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>m[1]);s.forEach((c,i)=>new Function(c));console.log('ok',s.length)"`
3. Greps: download.html has 0 hits for `handleAutoBrowserInstall|extension_install_started|sweeprTrackEvent`. nav.js has `microsoftedge.microsoft.com`, `addons.opera.com`, `os: detectedOs` and `src: readInstallSrc(href)`. Exactly 1 `sweeprTrackEvent('extension_install_started'` in website/ (`grep -rn "sweeprTrackEvent('extension_install_started'" website | wc -l` = 1). The calculator has `/download?install=1&amp;src=ram_calculator` and still has `/order?plan=annual&amp;src=ram_calculator`.
4. `node scripts/technical-seo-audit.mjs`: no `missing_ga4_funnel_token`, `duplicate_install_event` or `missing_ga4_funnel_dispatcher` issues. Compare the total issue count with a baseline taken from a throwaway worktree (no git stash).
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari-on-Windows). E17/E18 must still pass, and the ?install=1 302s are unchanged.
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (nav.js change). Compare with the baseline.
7. Behaviour check (Python Playwright and /usr/bin/google-chrome are available; start the server locally on a spare port, with no production calls). Stub `window.sweeprTrackEvent` with an init script that wraps it to record calls, or record POSTs to /api/analytics/event via route interception.
   - Edge UA (`... Edg/131`), `/download?install=1&src=ram_calculator`: after load, 0 `extension_install_started`, `#installStartedBanner` has class `hidden`, and `document.activeElement.id === 'addToBrowserBtn'`. Block navigation to the store with route abort, then click the button: exactly 1 event with `install_method: 'official_store'`, `os: 'windows'` and `src: 'ram_calculator'`, and the banner is visible with title "Opening Edge Add-ons...".
   - Chrome UA on /tools/browser-ram-calculator: click "Start 7-Day Free Trial" (abort navigation). Expect 1 event with `src: 'ram_calculator'` and `install_method: 'direct_installer'`.
   - Opera setup page (`/setup/opera-gx-gaming-browser`): click the addons.opera.com link (abort navigation). Expect 1 event with `official_store`.
   Discard test side effects afterwards: `git -C /home/claude/wt/L3 checkout -- data/` and `rm -rf extension/_metadata`.

## Owner steps (cannot be done here)
1. On ship day, add a GA4 annotation and a CRM note: "5 Dec 2026 (deploy date): extension_install_started redefined. It now fires once per click only (no page-load or duplicate on-page events), Edge and Opera store clicks are now counted as official_store, and the os and src params were added. Expect a step-down in total and a step-up in official_store."
2. In GA4 Admin > Custom definitions, register event-scoped dimensions `os` and `src` (if not already there) so they show in reports.
3. Verify in GA4 DebugView after deploy: one event per real click and zero on `/download?install=1` load. On Edge, check that `src=ram_calculator` appears.
4. Ship before ~24 Dec (Prune Gate) so gate-launched pages start on the clean count.
Because of 1-4, the expected final status is **partial** (code done, owner annotation and verification pending).

## Grade changes (conservative)
- download (D): fixes 1 Fail (Visibility of System Status), 2 Needs Work (Choice Overload, Information Scent), 1 technicalSeo item and AT12/AT13. Many other issues remain (pillar D/E grades, FKGL, permissions, matrix jargon), so the grade most likely stays D. List these under "resolved" with to=D.
- setup__microsoft-edge-windows-11 (C) and setup__opera-gx-gaming-browser (C): each technicalSeo measurement item is resolved. The grade stays C.
- tools__browser-ram-calculator (D): TR-150 attribution only. The Fogg Fail is not fully fixed (the main CTA is still checkout), so it stays D with no resolved label, or at most a note.

## Overlap notes
- P1-13 (in progress, another lane) adds text under store buttons in download.html. The chips `<details>` edit and the button line may conflict textually at merge. Keep edits tight to the lines named above.
- P1-9 (todo) changes nav.js CTA labels (:243, :290, :427), which are separate lines from the click listener.
