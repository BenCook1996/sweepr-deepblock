# P1-14 plan: copy-link fallback for phone visitors on desktop-only /setup pages

LANE: /home/claude/wt/L6 (branch lane/L6, HEAD 07466ea). Do not edit anything outside this worktree.

## Goal and findings closed

Phone visitors on setup guides for browsers that cannot add extensions on a phone see a sticky "Install Now" button (`#mobileStickyDownloadBtn`, href `/download?install=1`). It leads to a store or download page they cannot use (on Android, nav.js even rewrites it to `/download?platform=android&direct=1`). Fix: on these pages only, at < 768px, hide that button and show "Copy install link", which copies the absolute `/download?install=1` URL so they can open it on their computer.

Audit findings closed (each target page `CACHE/pages/setup__<slug>.json`):
- `responsive` (mobile): "<Browser> extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use." (fix: swap the sticky button for a copy-link action, navigator.share/clipboard).
- `actions` P1 "Mobile fallback for a desktop-only browser" (principle Mental Model).
- `aiTells` sticky-bar item, status `final` (critic-approved subline + button label), ids listed in the table below.

## Scope: 12 target pages (count = 12)

TR-50 lists 15 pages. Excluded, with reasons:
- `kiwi-browser-android`, `mozilla-firefox-desktop-android`: install on Android (TR-50 guardrail, named).
- `microsoft-edge-windows-11`: excluded under "any browser that installs extensions on Android". The site's own Kiwi guide says Kiwi's extension code went into Microsoft Edge Canary for Android, so Edge on Android can add extensions. Telling Edge phone users "desktop only" would contradict our own page. Leave it as is.
- `brave-macos-apple-silicon`, `thorium-chromium-browser`: protected ranking winners (TR-50: "also exclude the protected setup winners").
- `setup/index.html`: hub, not a browser page.

| # | File (website/setup/) | Grade now | aiTell id | New subline (critic final, verbatim) |
|---|---|---|---|---|
| 1 | arc-browser-windows-mac.html | D | setup__arc-browser-windows-mac-AT13 | Arc runs on desktop only |
| 2 | brave-browser-deepstealth.html | C | setup__brave-browser-deepstealth-AT14 | Brave phone apps: no add-ons |
| 3 | chromium-linux-ubuntu.html | C | setup__chromium-linux-ubuntu-AT11 | Open this on your Linux PC |
| 4 | floorp-browser-firefox-fork.html | D | setup__floorp-browser-firefox-fork-AT14 | Floorp runs on desktop only |
| 5 | google-chrome-manifest-v3.html | C | setup__google-chrome-manifest-v3-AT16 | Chrome on phones: no add-ons |
| 6 | librewolf-hardened-firefox.html | C | setup__librewolf-hardened-firefox-AT11 | LibreWolf runs on desktop only |
| 7 | opera-gx-gaming-browser.html | C | setup__opera-gx-gaming-browser-AT11 | GX Mobile: no add-ons |
| 8 | orion-browser-macos-ios.html | D | setup__orion-browser-macos-ios-AT13 | Open this page on your Mac |
| 9 | ungoogled-chromium-mv3.html | C | setup__ungoogled-chromium-mv3-AT11 | Load the ZIP on your computer |
| 10 | vivaldi-power-user-browser.html | C | setup__vivaldi-power-user-browser-AT11 | Vivaldi Android: no add-ons |
| 11 | waterfox-privacy-browser.html | C | setup__waterfox-privacy-browser-AT10 | Waterfox runs on desktop only |
| 12 | zen-browser-privacy-tabs.html | C | setup__zen-browser-privacy-tabs-AT12 | Zen runs on desktop only |

Button label on all 12 (critic final): `Copy install link`.

Note on copy: the action's fix text suggested "This browser runs on desktop. Copy the install link to open it there." ROLES rule 4 says prefer the critic-approved finals, which were measured to fit the 171px subline at 390px. Use the finals above. That sentence would also be false for Chrome, Brave, Opera GX, Vivaldi and Orion, which do have phone apps.

## Design (one body-class switch, mobile only)

The switch is `desktop-only` on `<body>`. All new behaviour keys off it. Removing the class restores today's bar exactly. The sticky bar wrapper already has `md:hidden`, so the bar only shows < 768px. The CSS hide rule is also scoped to `max-width: 767.98px`. Everything is inline per page (CSS in `<head>`, JS before `</body>`), so there are no edits to shared `nav.js` or `style.css`. That avoids cache staleness (both load with `?v=20261122`) and merge clashes with other lanes. The block is byte-identical on all 12 pages, apart from the one subline string.

## Exact changes (apply to each of the 12 files; each anchor occurs exactly once per file, verified)

### Edit A: head style block
Find (line ~33):
```
  <link rel="stylesheet" href="/style.css?v=20261122">
```
Replace with:
```
  <link rel="stylesheet" href="/style.css?v=20261122">
  <style id="desktopOnlyStickyCss">
    body:not(.desktop-only) .desktop-only-copy,
    body:not(.desktop-only) .sticky-sub-desktop { display: none; }
    @media (max-width: 767.98px) {
      body.desktop-only #mobileStickyDownloadBtn,
      body.desktop-only .sticky-sub-default { display: none; }
    }
  </style>
```
(Specificity: `body:not(.desktop-only) .desktop-only-copy` is (0,2,1) and beats style.css `[type="button"].btn { display:inline-flex }` (0,2,0). `body.desktop-only #mobileStickyDownloadBtn` is (1,1,1).)

### Edit B: body class
Find: `<body class="text-gray-800">`
Replace: `<body class="text-gray-800 desktop-only">`

### Edit C: sticky subline
Find:
```
      <div class="text-[11px] font-semibold text-emerald-700 truncate">14-Day Money-Back Guarantee</div>
```
Replace with (SUBLINE from the table):
```
      <div class="sticky-sub-default text-[11px] font-semibold text-emerald-700 truncate">14-Day Money-Back Guarantee</div>
      <div id="copyInstallLinkHint" class="sticky-sub-desktop text-[11px] font-semibold text-emerald-700 truncate">SUBLINE</div>
```

### Edit D: add the copy button after the existing sticky anchor (anchor itself UNCHANGED)
Find (the closing of the sticky anchor followed by the bar's closing div and `</body>`):
```
      <svg class="arrow-icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
    </a>
  </div>
</body>
```
(Make sure you match the occurrence directly after `id="mobileStickyDownloadBtn"`. Include `</body>` in the match so it is unique.)
Replace with:
```
      <svg class="arrow-icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
    </a>
    <button type="button" id="copyInstallLinkBtn" class="desktop-only-copy btn btn-go !h-11 min-h-[44px] !px-4 !rounded-xl text-xs gap-1.5 shrink-0" data-install-path="/download?install=1" aria-describedby="copyInstallLinkHint"><span id="copyInstallLinkLabel">Copy install link</span></button>
    <span id="copyInstallLinkStatus" class="sr-only" role="status" aria-live="polite"></span>
  </div>
  <script>
  (function () {
    var btn = document.getElementById('copyInstallLinkBtn');
    if (!btn || !document.body.classList.contains('desktop-only')) return;
    var label = document.getElementById('copyInstallLinkLabel');
    var status = document.getElementById('copyInstallLinkStatus');
    var url = new URL(btn.getAttribute('data-install-path') || '/download?install=1', window.location.origin).href;
    var timer = 0;
    function track(method) {
      if (typeof window.sweeprTrackEvent === 'function') {
        window.sweeprTrackEvent('install_link_copied', { copy_method: method, source_page: window.location.pathname || '/' });
      }
    }
    function copied(method) {
      label.textContent = 'Link copied';
      status.textContent = 'Install link copied. Paste it into a browser on your computer.';
      clearTimeout(timer);
      timer = setTimeout(function () { label.textContent = 'Copy install link'; status.textContent = ''; }, 3000);
      track(method);
    }
    function legacyCopy() {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      return ok;
    }
    function fallback() {
      if (legacyCopy()) { copied('legacy'); return; }
      if (navigator.share) {
        navigator.share({ title: 'Sweepr DeepBlock install link', url: url }).then(function () { track('share'); }, function () {});
        return;
      }
      window.prompt('Copy this link and open it on your computer:', url);
      track('prompt');
    }
    btn.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(function () { copied('clipboard'); }, fallback);
      } else {
        fallback();
      }
    });
  })();
  </script>
</body>
```

Why these choices:
- The copied URL is exactly `<origin>/download?install=1` (TR-50: "keeps the /download?install=1 URL"). On a desktop, server.js `/download` sends `?install=1` to the Chrome Web Store (desktop Chromium) or AMO (Firefox). No new URL params are added.
- It is a `<button>` with no href, so nav.js's global click handler (`closest('a, button')`, then href/id checks) does NOT fire `extension_install_started` for it. Only `install_link_copied` fires (TR-50).
- Clipboard first, so the label stays honest. `navigator.share` is the fallback when copy fails, so phones can still send the link to themselves. `prompt` is the last resort. `copy_method` records which path ran.
- `role="status"` live region announces the result. The button keeps 44px height, matching the existing sticky button.

Script line count per file: 1 style block (8 lines), 1 class, 1 subline line, 1 button, 1 status span, 1 script (~50 lines).

## Guardrails (quote) and what NOT to change

TR-50 (Approve with Guardrails): "Exclude kiwi-browser-android and mozilla-firefox-desktop-android (and any browser that installs extensions on Android); also exclude the protected setup winners. Implement as one body-class switch, mobile only. 'Copy install link' fires a new event install_link_copied, not extension_install_started. Template ?install=1 hrefs stay intact."

Do NOT:
- change, remove or re-point `<a href="/download?install=1" id="mobileStickyDownloadBtn">` or the hero/body `?install=1` links. Each target file has 2 `href="/download?install=1"` now and must still have 2.
- touch `website/nav.js`, `website/style.css`, `scripts/lib/holographic-shell.mjs`, server.js, sitemap.xml or IndexNow.
- touch kiwi, mozilla-firefox, microsoft-edge, brave-macos-apple-silicon, thorium or setup/index.html.
- change any `<title>`, `<h1>`, meta, canonical, schema or slug.
- reuse or fire `extension_install_started` / `cta_click` from the new button.

## Tests

1. Structural grep (expect 12 / 0):
   - `grep -l 'class="text-gray-800 desktop-only"' website/setup/*.html | wc -l` → 12
   - `grep -l 'desktop-only' website/setup/{kiwi-browser-android,mozilla-firefox-desktop-android,microsoft-edge-windows-11,brave-macos-apple-silicon,thorium-chromium-browser,index}.html` → none
   - for each of 18 setup files: `grep -o 'href="/download?install=1"' f | wc -l` → 2 (unchanged from baseline)
   - `grep -c 'id="mobileStickyDownloadBtn"'` → 1 per file (unchanged); `grep -c 'install_link_copied'` → 1 per target; `grep -c 'extension_install_started'` in the new block → 0.
   - Each target has exactly one `id="copyInstallLinkBtn"`, `id="copyInstallLinkHint"` and `id="copyInstallLinkStatus"` (no duplicate ids).
   - Subline text matches the table for each file.
2. Inline script syntax: extract the new `<script>` from each target into /tmp and run `node --check`.
3. Behaviour smoke test (small node vm script, no deps): stub `document` (getElementById returning fake nodes with `getAttribute`, `addEventListener`, `textContent`, and `body.classList.contains` → true), `window.location.origin='https://sweeprdeepblock.com'`, `navigator.clipboard.writeText` resolving, and `window.isSecureContext=true`. Capture `sweeprTrackEvent`. Fire the click handler. Assert: writeText got `https://sweeprdeepblock.com/download?install=1`, the event name is `install_link_copied` with `copy_method:'clipboard'`, and the label becomes `Link copied`. Second case: writeText rejects, execCommand returns false and `navigator.share` exists. Assert share is called with the same url. Third case: body without the class means no listener is attached.
4. Rendered check (google-chrome is at /usr/bin/google-chrome; local server on :3456, or start one from the worktree on another port): at 390x844 on one Chromium-type page (google-chrome-manifest-v3) and one Gecko-type page (zen-browser-privacy-tabs):
   - `#mobileStickyDownloadBtn` is display:none.
   - `#copyInstallLinkBtn` is visible, height ≥ 44.
   - `.sticky-sub-desktop` is visible and not truncated (scrollWidth ≤ clientWidth + 1).
   - `.sticky-sub-default` is hidden.
   - No horizontal overflow.
   At 1440: the bar is hidden. On `/setup/mozilla-firefox-desktop-android` at 390, `#mobileStickyDownloadBtn` is still visible.
5. `node scripts/technical-seo-audit.mjs` (no new failures vs baseline).
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari Windows-only items).
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template change on 12 pages; compare with a baseline only if something fails. Baseline via `git -C /home/claude/wt/L6 worktree add /tmp/base-P1-14 HEAD`, never git stash).
8. After tests: `git -C /home/claude/wt/L6 checkout -- data/ && rm -rf /home/claude/wt/L6/extension/_metadata`.

## Risks / notes for reviewer

- `ungoogled-chromium-mv3` subline says "Load the ZIP on your computer". The copied `/download?install=1` link sends a desktop Chromium UA to the Chrome Web Store, not the ZIP. Ungoogled can use the store via the chromium-web-store add-on (the page says so), so this is not a dead end. Still, the TR fixes the URL, so it is kept. Owner may later prefer copying the page URL for this one page (needs a tribunal note since TR-50 fixes the URL).
- Orion: the subline "Open this page on your Mac" is fine, but the copied link goes to /download, not this page. The Safari UA on Mac gets the /download page (no redirect), which lists all stores. This is acceptable and matches TR-50.
- If a generator rebuilds setup pages from `scripts/lib/holographic-shell.mjs`, this change (like P1-12/P1-13) would be lost. Out of scope here.
- Edge exclusion is a judgement under the Android guardrail. The reviewer may challenge it, but adding Edge would need the reviewer to show that Edge on Android cannot add extensions.

## Owner steps

None required to ship. Optional: in GA4, register `install_link_copied` (params `copy_method`, `source_page`) as a custom event/dimension so it shows in reports. The server proxy `/api/analytics/event` already forwards any event name, so no code change is needed.

## Grade impact (conservative)

No letter grade changes. Each target page keeps other open Fail/Needs Work issues (front-load, tap targets <24px, fonts <12px, brand casing, em-dashes, Occam's Razor link farms), so a mobile-only sticky fix does not lift any page a letter. Regrades entry per page: `to` = current grade (arc D, brave-browser-deepstealth C, chromium-linux-ubuntu C, floorp D, google-chrome C, librewolf C, opera-gx C, orion D, ungoogled C, vivaldi C, waterfox C, zen C). `resolved`: the mobile responsive issue "<browser> extensions cannot be installed from a phone ... sticky Install Now", the P1 action "Mobile fallback for a desktop-only browser", and the sticky-bar aiTell id from the table.
