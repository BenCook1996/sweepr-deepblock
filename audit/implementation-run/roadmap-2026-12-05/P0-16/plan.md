# P0-16 plan: Replace the iPhone /pricing dead end on /download

Lane worktree: `/home/claude/wt/L3` (branch `lane/L3`). Targets: `website/download.html`, `website/nav.js` (+ one test file update).

## Goal and findings closed

An iPhone visitor taps the home hero (kept at `/download?platform=ios` by TR-80), lands on /download, and the only primary button goes to `/pricing`. There is no way to get the desktop link. This plan turns that button into a "Copy desktop install link" action (share sheet where available, clipboard otherwise), shows the Safari review status, and stops the /download sticky bar reloading the same page on iOS.

Findings closed:
- `download` uxLawIssues **Flow (Fail)**: "iOS: button href '/pricing' (473, 754); no way to send the link to a desktop".
- `download` contentIssues **Prioritize Action-Oriented Labels**: "iOS label 'Safari Web Extension (iOS App Store Review)' is a status, not an action, and links to /pricing".
- `download` responsive (mobile): "Sticky 'Install Now' bar ... on iOS points to /download?platform=ios (the same page)" (fixed by pointing it at `#install`, not by hiding the bar).
- `home` uxLawIssues **Flow (Fail)**: "iPhone: hero CTA -> /download?platform=ios -> primary button href '/pricing'" (the loop now ends on a working copy-link action).
- `home` contentIssues **Prioritize Action-Oriented Labels** (iPhone half only): nav.js label 'Safari (iOS Status) & Downloads' -> critic-approved final `home-AT17` "iPhone: see install options". ('Run Live Shield Benchmark' part of that issue is NOT fixed.)

## Guardrails (binding)

- TR-80 (Reject): "Keep /download?platform=ios. Safari could clear review any day, and email capture adds a consent and DLQ flow. Instead, /download should show the Safari review status on iOS, which needs no registry change." -> Do NOT change the iOS href on home or any page other than /download. Only the sticky bar *on /download itself* changes to `#install`.
- TR-25 (Reject): "A new consent form and DLQ path for a release date Apple controls is not worth the build." -> NO email field, NO mailto, NO new /api endpoint. Copy link only.
- BRIEF: Safari is in App Store review, not live. Live: Chrome, Edge, Brave, Opera, Firefox (desktop + Android).
- ROLES rule 5: keep event names. No new analytics event name: the copy click is logged with the existing `cta_click` event; it must no longer fire `extension_install_started` (it is not an install).
- Keep `?install=1` funnel param exactly as the action states. Server already 302s desktop Chrome/Firefox `/download?install=1` to the store (test E17), so the copied link works on a desktop.
- No sitemap/IndexNow changes; no noindex changes; brand "Sweepr DeepBlock"; no em-dashes.

Explicitly NOT to change
- `index.html` hero href or home sticky href (`/download?platform=ios` stays, TR-80).
- The Mac Safari branch (`} else if (info.id === 'safari') {` and its label line). Lane P0-12 (commit dbcd1c4, another lane) edits the label line right below the iOS block. To avoid a merge conflict, leave the iOS block's `step2El` lines (the 3 lines before `} else if (info.id === 'safari') {`) untouched so there is a buffer of unchanged lines.
- The `extUrl: 'Native Safari Web Extension (App Store Submission in Progress)'` strings: keep them. `tests/e2e-seo/tier1-download-and-core.test.mjs` F2.3 asserts the /download?platform=ios body matches `/Safari\s+Web\s+Extension/i`.
- The `?install=1` auto-call of `handleAutoBrowserInstall()` and the onclick tracking duplication (that is P1-25, same lane, later).
- The Safari matrix row, permissions list, Opera telemetry note, quick links (other actions).

## Exact changes

### 1. `website/download.html` (6 edits)

**1a. Add the status line element** right after the closing `</a>` of `#addToBrowserBtn`. Locate:

```html
            <span id="addToBrowserBtnLabel">Add to Chrome (Web Store)</span>
            <svg class="arrow-icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
          </a>
```
Insert immediately after that `</a>` (same indentation):
```html
          <p id="copyLinkStatus" class="hidden text-sm font-bold text-emerald-800" role="status" aria-live="polite"></p>
```
(All classes exist in `sweepr-tailwind.min.css`; do not use classes not already compiled, e.g. `break-all`.)

**1b. Add the URL constant** directly after the `OFFICIAL_STORE_URLS` object (after the line `      safari: ''` and its closing `    };`):
```js

    // iPhone visitors cannot install yet (Safari is in App Store review), so they copy or share this link to open on a computer (TR-80, TR-25: no email capture).
    var DESKTOP_INSTALL_URL = 'https://sweeprdeepblock.com/download?install=1';
```

**1c. iOS detection object** in `detectCurrentBrowser()` (the `if (isIOS) {` return). Replace
```js
          downloadHref: '/pricing',
```
with
```js
          downloadHref: DESKTOP_INSTALL_URL,
```
Do the same in the `if (reqPlat === 'ios' || reqIos === 'coming-soon') {` override object in the bottom IIFE. After both edits, `grep -c "downloadHref: '/pricing'" website/download.html` must be 0 (there are exactly 2 occurrences today).

**1d. Mark the button as a copy action** in `applyBrowserInstructions`. Locate:
```js
      if (btnEl && info.downloadHref) {
        btnEl.href = info.downloadHref;
        if (info.downloadName) {
          btnEl.setAttribute('download', info.downloadName);
        } else {
          btnEl.removeAttribute('download');
        }
      }
```
Replace with:
```js
      if (btnEl && info.downloadHref) {
        btnEl.href = info.downloadHref;
        if (info.downloadName) {
          btnEl.setAttribute('download', info.downloadName);
        } else {
          btnEl.removeAttribute('download');
        }
        if (info.os === 'ios') {
          btnEl.setAttribute('data-action', 'copy-desktop-link');
          btnEl.setAttribute('role', 'button');
        } else {
          btnEl.removeAttribute('data-action');
          btnEl.removeAttribute('role');
        }
      }
```

**1e. iOS copy** in `applyBrowserInstructions`. Locate exactly these lines:
```js
      if (info.os === 'ios') {
        if (btnLabelEl) btnLabelEl.textContent = 'Safari Web Extension (iOS App Store Review)';
        if (subtitleEl) {
          subtitleEl.innerHTML = 'Sweepr DeepBlock v1.4.1 includes a native Apple Safari Web Extension (App Store review in progress). Every install starts a 7-day free trial with no card needed.';
        }
        if (step1El) {
          step1El.innerHTML = '<strong>1. Native Safari Web Extension (v1.4.1)</strong> is in Apple App Store review. You can install on Chrome, Edge, Firefox, Brave, or Opera today.';
        }
```
Replace with:
```js
      if (info.os === 'ios') {
        if (btnLabelEl) btnLabelEl.textContent = 'Copy desktop install link';
        if (textEl) textEl.textContent = 'iPhone or iPad: install on your computer';
        if (subtitleEl) {
          subtitleEl.textContent = 'Safari for iPhone: in App Store review. Sweepr DeepBlock runs in desktop Chrome, Edge, Brave, Opera and Firefox.';
        }
        if (step1El) {
          step1El.innerHTML = '<strong>1. Tap Copy desktop install link</strong> above, then open the link on your computer in Chrome, Edge, Brave, Opera or Firefox.';
        }
```
Leave the following `if (step2El) { ... }` block and the `} else if (info.id === 'safari') {` line untouched (merge buffer, see guardrails).

**1f. Guard the install handler and add the copy handler.** At the very top of `function handleAutoBrowserInstall() {` insert as the first statement:
```js
      if (currentDetectedBrowser && currentDetectedBrowser.os === 'ios') return;
```
(Stops the inline `onclick` and the `?install=1` load path from firing `extension_install_started` or showing the "Opening store" banner on iPhone.)

Then, immediately AFTER the closing `}` of `handleAutoBrowserInstall` and BEFORE the bottom IIFE `(function() { var params = new URLSearchParams(...`, insert:
```js

    function showCopyLinkStatus(message) {
      var statusEl = document.getElementById('copyLinkStatus');
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.classList.remove('hidden');
    }

    function copyDesktopInstallLink(evt) {
      if (evt && typeof evt.preventDefault === 'function') evt.preventDefault();
      var manualMsg = 'Copy this link and open it on your computer: ' + DESKTOP_INSTALL_URL;
      function viaClipboard() {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(DESKTOP_INSTALL_URL).then(function() {
            showCopyLinkStatus('Link copied. Open it on your computer.');
          }).catch(function() {
            showCopyLinkStatus(manualMsg);
          });
        } else {
          showCopyLinkStatus(manualMsg);
        }
      }
      if (typeof navigator.share === 'function') {
        navigator.share({ title: 'Install Sweepr DeepBlock on your computer', url: DESKTOP_INSTALL_URL }).then(function() {
          showCopyLinkStatus('Link shared. Open it on your computer.');
        }).catch(function(err) {
          if (err && err.name === 'AbortError') return;
          viaClipboard();
        });
        return;
      }
      viaClipboard();
    }

    (function() {
      var copyBtn = document.getElementById('addToBrowserBtn');
      if (copyBtn && typeof copyBtn.addEventListener === 'function') {
        copyBtn.addEventListener('click', function(evt) {
          if (currentDetectedBrowser && currentDetectedBrowser.os === 'ios') copyDesktopInstallLink(evt);
        });
      }
    })();
```
Notes: share cancelled (AbortError) shows nothing, by design. If share/clipboard are unavailable or blocked, the visitor sees the full URL as text. Use `textContent` only (no innerHTML) for status messages.

### 2. `website/nav.js` (2 edits)

**2a. Mobile CTA rewrite** (the `} else if (!isBot && isMobile) {` block). Locate:
```js
      const targetHref = isIos ? '/download?platform=ios' : isFirefox ? amoUrl : '/download?platform=android';
```
Replace with:
```js
      const onDownloadPage = currentPath === '/download' || currentPath === '/download.html';
      // On /download itself the iPhone sticky bar scrolls to the copy-link card instead of reloading the page. Elsewhere keep /download?platform=ios (TR-80).
      const targetHref = isIos ? (onDownloadPage ? '#install' : '/download?platform=ios') : isFirefox ? amoUrl : '/download?platform=android';
```
And in the same block replace the label string `'Safari (iOS Status) & Downloads'` with `'iPhone: see install options'` (critic-approved final home-AT17). Result line:
```js
        osBtnLbl.textContent = isIos ? 'iPhone: see install options' : isFirefox ? 'Add to Firefox (7-Day Pro Trial)' : 'Install on Firefox for Android';
```

**2b. Click tracking** in the `document.addEventListener('click', (ev) => {` handler. Locate:
```js
      const text = String(link.textContent || '').trim().slice(0, 60);

      if (
        href.includes('chromewebstore.google.com') ||
```
Insert between the `const text = ...` line and the `if (` line:
```js
      if (link.getAttribute('data-action') === 'copy-desktop-link') {
        window.sweeprTrackEvent('cta_click', {
          source_page: currentPath,
          destination: 'copy_desktop_install_link',
          cta_text: text
        });
        return;
      }
```
(Existing event name `cta_click`; prevents the iPhone copy tap being counted as `extension_install_started`.)

### 3. `tests/extension-fixes.test.mjs` (E18 update, required: the old assertion pins `/pricing`)

Locate:
```js
    const botIosDl = runPageScripts(downloadHtml, { userAgent: SMARTPHONE_GOOGLEBOT, pathname: '/download', search: '?platform=ios' });
    assert.equal(botIosDl.byId.get('addToBrowserBtn').getAttribute('href'), '/pricing');
```
Replace with:
```js
    const botIosDl = runPageScripts(downloadHtml, { userAgent: SMARTPHONE_GOOGLEBOT, pathname: '/download', search: '?platform=ios' });
    assert.equal(botIosDl.byId.get('addToBrowserBtn').getAttribute('href'), 'https://sweeprdeepblock.com/download?install=1', 'iOS /download button must carry the desktop install link, never /pricing');
    assert.equal(botIosDl.byId.get('addToBrowserBtn').getAttribute('data-action'), 'copy-desktop-link');
    assert.equal(botIosDl.byId.get('addToBrowserBtnLabel').textContent, 'Copy desktop install link');
    assert.ok(!downloadHtml.includes("downloadHref: '/pricing'"), 'download.html must not send iPhone visitors to /pricing');
    assert.ok(!/<input[^>]+type=["']email["']/i.test(downloadHtml), 'TR-25/TR-80: no email capture on /download');

    const IOS_SAFARI_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
    const iosDl = runPageScripts(downloadHtml, { userAgent: IOS_SAFARI_UA, pathname: '/download' });
    assert.equal(iosDl.byId.get('addToBrowserBtnLabel').textContent, 'Copy desktop install link');
    assert.equal(iosDl.byId.get('downloadSubtitle').textContent, 'Safari for iPhone: in App Store review. Sweepr DeepBlock runs in desktop Chrome, Edge, Brave, Opera and Firefox.');
    const iosSticky = runPageScripts('<a href="/download?install=1" id="mobileStickyDownloadBtn"><span>Install Now</span></a>', { userAgent: IOS_SAFARI_UA, pathname: '/download', extraScripts: [navJs] });
    assert.equal(iosSticky.byId.get('mobileStickyDownloadBtn').getAttribute('href'), '#install', 'iPhone sticky on /download must not reload the same page');
    const iosHome = runPageScripts(indexHtml, { userAgent: IOS_SAFARI_UA, extraScripts: [navJs] });
    assert.equal(iosHome.byId.get('downloadBtn').getAttribute('href'), '/download?platform=ios', 'TR-80: home iPhone hero keeps /download?platform=ios');
    assert.equal(iosHome.byId.get('osDownloadText').textContent, 'iPhone: see install options');
```
If `downloadSubtitle` in the stub keeps innerHTML instead of textContent (stub sets both as plain props), the `textContent` assignment in 1e makes the assertion valid. If the stub's `getElementById('downloadSubtitle')` returns the element (it is a `<p id=...>`, parsed by `idOpenRe`), fine; if any assertion fails because of stub limits, adjust the test (not the product code) and record it in exec.md.

## Tests to run

1. `node --check website/nav.js`
2. Inline-script syntax of download.html: `node -e "const h=require('fs').readFileSync('website/download.html','utf8');const re=/<script>([\s\S]*?)<\/script>/g;let m,i=0;while((m=re.exec(h))){new Function(m[1]);i++}console.log('ok',i)"`
3. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Windows-only failures; compare against baseline).
4. `node scripts/technical-seo-audit.mjs` (download.html must still contain `extension_install_started`; it does, in handleAutoBrowserInstall).
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (nav.js changed).
6. Targeted greps:
   - `grep -c "downloadHref: '/pricing'" website/download.html` -> 0
   - `grep -n "Safari (iOS Status)" website/` -r -> no hits
   - `grep -n "platform=ios" website/index.html website/nav.js` -> still present (TR-80)
   - `grep -n -i 'type="email"' website/download.html` -> no hits
   - `grep -n "—" website/download.html` on changed lines -> none added
7. Optional: `node --test tests/e2e-seo/tier1-download-and-core.test.mjs` to confirm F2.3 (`Safari Web Extension` text) still passes.
8. Afterwards: `git -C /home/claude/wt/L3 checkout -- data/ && rm -rf /home/claude/wt/L3/extension/_metadata` before review.

## Owner steps

None required to ship. Suggested manual check (cannot be done here): on a real iPhone open https://sweeprdeepblock.com/download?platform=ios, tap "Copy desktop install link", confirm the share sheet opens (or "Link copied" shows), then open the link in desktop Chrome and confirm it lands on the Chrome Web Store listing. When Safari clears App Store review, swap the iOS branch back to the App Store link (TR-80 keeps the entry URL ready for that).

## Expected grade impact (conservative)

- `download` (D): stays **D**. The iPhone Flow fail and the iOS label issue are resolved, but the .command offered to Mac Safari (fixed only in another lane's label), the incomplete permissions list, the false Opera "Zero telemetry" note and the fake "Opening store" banner on `?install=1` remain. Resolved labels: "Flow" (iOS /pricing), "Prioritize Action-Oriented Labels" (iOS label), mobile sticky same-page loop.
- `home` (C): stays **C**. The iPhone loop (Flow fail) and the iPhone label are resolved; swap-test failures, demo caption mismatch and other issues hold it at C. Resolved labels: "Flow" (iPhone loop), the iPhone half of "Prioritize Action-Oriented Labels" (home-AT17).
