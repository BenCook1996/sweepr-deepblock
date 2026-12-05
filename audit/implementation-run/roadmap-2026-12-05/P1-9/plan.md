# P1-9 plan: Use one install CTA label everywhere, filled by browser detection

LANE: /home/claude/wt/FINAL (HEAD 58e088e, all lanes merged). Planner did not edit code.

## 1. Goal and findings closed

Consistency finding **CX10 "Install CTA label for the same action" (Med)**: the same install action is labelled "Add to Browser" (nav, 127 pages), "Download Extension ->" (mobile drawer, 127 pages), "Install Now" (mobile sticky, 120 English pages), "Start 7-Day Chrome Trial" / "Add to Firefox (7-Day Pro Trial)" (home hero, rewritten by nav.js), "Start 7-Day Free Pro Trial" (home hero static), "Install Extension" (/vs hero + closing, 13 buttons), "Install Browser Extension" (login). Fix asked for: one label, "Add to Chrome" / "Add to Firefox" / "Add to Edge" (detected), sub-label "Free 7-day trial, no card", delete "Download Extension ->" and "Install Now".

Page issues this closes (labels as in `CACHE/pages/<slug>.json`):
- `home` responsive: "Sticky 'Install Now' bar on a phone promises an install that cannot happen on iOS" (iPhone now reads "See install options").
- `setup` aiTells `setup-AT12` (mobile sticky subline, final "Free 7-day trial, no card").
- `setup__mozilla-firefox-desktop-android-AT12` (final "Free 7-day trial, no card"); the sticky "Install Now" half of the other 15 setup-page sticky aiTells (`setup__<slug>-AT1x` "mobile sticky bar subline + Install Now button"). Their desktop-only drafts were already handled by P1-14; this action fixes the default subline and button label.
- `guides` privacyPricing: "Mobile sticky bar: '14-Day Money-Back Guarantee' + 'Install Now' vs hero 'Start 7-Day Free Trial'" (P1-11 fixed the subline; this fixes "Install Now").
- `download` aiTells `download-AT1` (#downloadSubtitle, uses the critic-approved final).
- `ssr__404` (server.js 404 nav "Add to Browser" label only; the visibility issue stays).
- TR-74 /vs pages (`vs__*`): hero install label "Install Extension" (label only).

## 2. Design (one rule, one place)

nav.js already has `ctaBrowserName` and a `[data-cta-browser-label]` loop (P0-13/P1-11) that writes "Add to <Browser>". This action makes every install CTA use that one mechanism:
- Static default (bots, desktop Safari, unknown): **"Add to your browser"** (same fallback P1-11 already ships on 55 closing CTAs).
- Desktop detected: "Add to Chrome" / "Add to Edge" / "Add to Firefox" / "Add to Brave" / "Add to Opera". Firefox for Android: "Add to Firefox".
- iPhone/iPad and Android browsers other than Firefox (they cannot add the extension; nav.js already sends these links to `/download?platform=ios|android`): **"See install options"**.
- Hero keeps its two device-specific mobile labels already approved: iOS "iPhone: see install options" (home-AT17 final), Android non-Firefox "Install on Firefox for Android" (CX11/P0-15, tested).
- Sticky sub-label "Free 7-day trial, no card" where the sticky still says "14-Day Money-Back Guarantee".

Hrefs, ids, analytics event names and `?install=1` params do not change. Only `cta_text` values change (TR-45 annotation, step 4.K).

## 3. Exact changes

### A. website/nav.js (1 file)

A1. Desktop nav button in the injected template (currently ~line 384):
```
          <span>Add to Browser</span>
```
->
```
          <span data-cta-browser-label>Add to your browser</span>
```

A2. Mobile drawer in the injected template (~line 431): replace `<span>Download Extension</span>` with `<span data-cta-browser-label>Add to your browser</span>` (keep the `href="/download"`, classes and the `&rarr;` span).

A3. The label loop (~line 549-554). Current:
```js
    const ctaBrowserName = (isBot || isIos) ? '' : ...;
    if (ctaBrowserName) {
      document.querySelectorAll('[data-cta-browser-label]').forEach((el) => {
        el.textContent = 'Add to ' + ctaBrowserName;
      });
    }
```
New (keep the `ctaBrowserName` line unchanged):
```js
    // One install CTA label site-wide (P1-9, CX10): "Add to <browser>" when detected; phones that cannot add
    // the extension get "See install options" (their links go to /download?platform=ios|android below).
    const ctaLabel = ctaBrowserName ? 'Add to ' + ctaBrowserName : (!isBot && (isIos || isAndroid)) ? 'See install options' : '';
    if (ctaLabel) {
      document.querySelectorAll('[data-cta-browser-label]').forEach((el) => {
        el.textContent = ctaLabel;
      });
    }
```

A4. Hero label rewrites in the branches below it:
- Desktop Firefox branch: `osBtnLbl.textContent = 'Add to Firefox (7-Day Pro Trial)';` -> `osBtnLbl.textContent = 'Add to Firefox';`
- Mobile branch: `isIos ? 'iPhone: see install options' : isFirefox ? 'Add to Firefox (7-Day Pro Trial)' : 'Install on Firefox for Android'` -> `isIos ? 'iPhone: see install options' : isFirefox ? 'Add to Firefox' : 'Install on Firefox for Android'`
- Chrome-family branch: `osBtnLbl.textContent = 'Start 7-Day Chrome Trial';` -> `osBtnLbl.textContent = 'Add to ' + (ctaBrowserName || 'Chrome');` (this branch also runs for Brave and Opera, whose UA contains chrome/; ctaBrowserName gives "Brave"/"Opera").
Desktop Edge has no branch; it gets "Add to Edge" from the A3 loop because of B5.

Do NOT touch: hrefs/targetHref logic, isStore/extension_install_started block, `os`/`src` payload, the consent bar's `findStickyCta()`, cache-bust string (pages already load `nav.js?v=20261205`, newer than production).

### B. Static HTML, template-wide (exact search -> replace; run as a script, then verify counts)

B1. Nav button, **127 files** (every `website/**/*.html` containing it; de/es/fr are already translated and do not contain it):
`<span>Add to Browser</span>` -> `<span data-cta-browser-label>Add to your browser</span>` (expect 127 occurrences / 127 files).

B2. Mobile drawer, **127 files**:
`<span>Download Extension</span><span class="text-xs text-gray-400">&rarr;</span>` -> `<span data-cta-browser-label>Add to your browser</span><span class="text-xs text-gray-400">&rarr;</span>` (expect 127/127).

B3. Sticky button, **120 files** (all English sticky bars; de/es/fr keep their P1-27 translated labels):
`<span>Install Now</span>` -> `<span data-cta-browser-label>Add to your browser</span>` (expect 120/120; "Install Now" occurs nowhere else in website/).

B4. Sticky sub-label, **65 files** (53 plain + 12 desktop-only setup pages with `sticky-sub-default`):
regex `(text-\[11px\] font-semibold text-emerald-700) truncate">14-Day Money-Back Guarantee</div>` -> `$1 leading-tight">Free 7-day trial, no card</div>` (expect 65). `truncate` -> `leading-tight` (same as P1-11 did) because the fallback button "Add to your browser" is wider than "Install Now" and a truncated line would cut "no card" at 360px.
Do NOT change the 55 guides/solutions sublines "Free for 7 days. 14-day refund on paid plans." (P1-11's action fix chose that line for those templates; it already states the free 7-day trial, and keeps the refund fact). Do NOT change the `sticky-sub-desktop` lines (P1-14).

B5. Home hero, `website/index.html`:
`<span id="osDownloadText">Start 7-Day Free Pro Trial</span>` -> `<span id="osDownloadText" data-cta-browser-label>Add to your browser</span>`.
The trial sub-line is already directly below ("Every Pro tool is free for 7 days, no card. On day 8 ..."); do not add another. Keep `#downloadBtn`, h1, title, SVO and the P1-8 layout.

B6. /vs install buttons (TR-74, label only), **13 buttons in 7 files**: every `<a href="/download?install=1" class="...">Install Extension</a>` in `website/vs/adblock-plus.html` (2), `adguard-extension.html` (2), `brave-shields.html` (2), `ghostery-privacy-ad-blocker.html` (2), `pie-adblock.html` (2), `windscribe-robert-adblock.html` (2), `index.html` (1): add ` data-cta-browser-label` after the class attribute and change the text to `Add to your browser`. Keep every class, href and every `/order?plan=` and `/pricing` link next to them.

B7. `website/login.html` (~line 244, customer portal): `<a href="/download?install=1" class="...">Install Browser Extension</a>` -> same tag with ` data-cta-browser-label`, text `Add to your browser`.

B8. `website/setup/index.html` (hub, not a protected winner): the two in-body links (~185 "Download Extension &rarr;", ~366 "Download Extension") -> add ` data-cta-browser-label`, text `Add to your browser` (drop the `&rarr;` on the first, since the loop rewrites textContent). href `/download` unchanged.

B9. `website/download.html` (in addition to B1-B3):
- `#downloadSubtitle` static text (currently "Click <strong>Add to Browser</strong> below to start your free 7-day Pro trial with no credit card required. You get 36,019 rules, ...") -> download-AT1 final: `Install from your browser's store and every Pro tool works for 7 days, no card. On day 8 blocking pauses until you add a key. One key covers 5 devices.`
- `#addToBrowserBtnLabel` static `Add to Chrome (Web Store)` -> `Add to Chrome`.
- `#step1Text` static `<strong>1. Click Add to Browser</strong> to install Sweepr DeepBlock from Chrome, Edge, or Firefox store.` -> `<strong>1. Click the Add button above</strong> to install Sweepr DeepBlock from your browser's store.`
- In `applyBrowserInstructions(info)` add once near the top: `var ctaName = ({ chrome: 'Chrome', brave: 'Brave', edge: 'Edge', opera: 'Opera', firefox: 'Firefox' })[info.id] || info.name;` and change labels:
  - Edge: `'Add to Microsoft Edge (Official Store)'` -> `'Add to Edge'`; step1 `Click Add to Microsoft Edge</strong> above and click Get on Microsoft Edge Add-ons.` -> `Click Add to Edge</strong> above, then click Get on Microsoft Edge Add-ons.`
  - Opera: `'Add to Opera (Official Store)'` -> `'Add to Opera'`.
  - Firefox store: `info.os === 'android' ? 'Add to Firefox for Android (Mozilla)' : 'Add to Firefox (Official Store)'` -> `'Add to Firefox'`; android step1 `Tap Add to Firefox for Android</strong> above and tap Add to Firefox on Mozilla Add-ons.` -> `Tap Add to Firefox</strong> above, then tap Add to Firefox on Mozilla Add-ons.`
  - `info.id === 'firefox'` fallback: add `if (btnLabelEl) btnLabelEl.textContent = 'Add to Firefox';` and step1 `Click Add to Browser</strong> above to install the Firefox add-on.` -> `Click Add to Firefox</strong> above to install the Firefox add-on.`
  - Web Store: `'Add to ' + info.name + ' (Web Store)'` -> `'Add to ' + ctaName`; step1 `'<strong>1. Click Add to ' + info.name + '</strong> above and click Add to Chrome on the Web Store.'` -> `'<strong>1. Click Add to ' + ctaName + '</strong> above, then click Add to Chrome on the Web Store.'`
  - Final else: `'Add to ' + info.name` -> `'Add to ' + ctaName` (both label and step1).
  - Leave the iOS ("Copy desktop install link"), macOS Safari and Android-non-Firefox ("Install on Firefox for Android") branches unchanged (tested, TR-80/P0-16).
  The store is still named next to the button by `#detectedBrowserText` ("Official Chrome Web Store Extension for ..."), so dropping "(Web Store)/(Official Store)" loses no information.

B10. `server.js` 404 page nav (~line 3159): `>Add to Browser</a>` -> `>Add to your browser</a>` (no nav.js on that page; static text only).

### C. Generators (keep templates in sync; do not run them)
- `scripts/lib/holographic-shell.mjs`: nav `<span>Add to Browser</span>` (~569), drawer `<span>Download Extension</span>` (~581), sticky `<span>Install Now</span>` (~771) and sticky subline (~768) -> same replacements as B1-B4.
- `scripts/apply-technical-seo-audit-fixes.mjs` (~724): `secondaryLabel: 'Download Extension'` -> `secondaryLabel: 'Add to your browser'`.

### D. Tests: `tests/extension-fixes.test.mjs` (~960-1040)
- Bot: `'Start 7-Day Free Pro Trial'` -> `'Add to your browser'`; nav anchor lookup text `'Add to Browser'` -> `'Add to your browser'` (and the message).
- Desktop Chrome: `'Start 7-Day Chrome Trial'` -> `'Add to Chrome'`. Desktop Firefox: `'Add to Firefox (7-Day Pro Trial)'` -> `'Add to Firefox'`.
- Fixture strings `<span>Install Now</span>` -> `<span data-cta-browser-label>Add to your browser</span>` (cosmetic).
- Extend the mock `matchesSingleSelector` with `if (s === '[data-cta-browser-label]') return el.getAttribute('data-cta-browser-label') !== null;` (check how makeEl stores valueless attributes; parseAnchors stores them as ''), then add assertions with a one-anchor fixture `<a href="/download?install=1" data-cta-browser-label>Add to your browser</a>`: Desktop Edge UA -> "Add to Edge"; Desktop Chrome -> "Add to Chrome"; Firefox Android -> "Add to Firefox"; iOS Safari -> "See install options"; Android Chrome -> "See install options"; Googlebot -> "Add to your browser". Also assert the static sources: no `Install Now`, `Download Extension</span>` or `<span>Add to Browser</span>` in index.html and nav.js.

### E. notes.md annotation row (TR-45, TR-74)
Add a row in the same table/format as the P0-13 row: `PENDING` (owner: set to the deploy date) | `P1-9 / CRM-install-param` | Install CTA labels unified, hrefs unchanged. `extension_install_started.cta_text` changes site-wide: nav "Add to Browser", drawer "Download Extension", sticky "Install Now", home hero "Start 7-Day Free Pro Trial"/"Start 7-Day Chrome Trial"/"Add to Firefox (7-Day Pro Trial)", /vs "Install Extension", login "Install Browser Extension", /download "Add to Chrome (Web Store)" etc. now read "Add to <browser>" (detected), "See install options" (iPhone, Android non-Firefox) or "Add to your browser". Split reports grouped by cta_text at this date. | Clicks `14d` | Ship date + `14d` | Prepared `2026-12-05`, not yet shipped |

## 4. Guardrails (quoted) and what NOT to change
- TR-74: "on /vs the hero primary is already /download?install=1, so label change only; do not remove any hero /order?plan= link; ship with or after TR-12." TR-12 shipped in P1-25 (commit 5554424, single nav.js click event), so ordering is satisfied.
- TR-45: "Annotate the label change date, because these clicks are reported as extension_install_started grouped by cta_text." -> step E + owner step.
- TR-12 (via P1-25): keep event name `extension_install_started`, one event per click; do not add any page-level tracking.
- Rule 5: keep `?install=1`, `?plan=`, `&src=`; no href changes anywhere in this action.
- Protected winners (rule 2): only shared chrome changes on them (nav button, drawer, sticky). Do NOT edit their in-body CTAs: `solutions/fandom-...:295` "Install Free Extension" and `solutions/1337x-...` "Free Extension"/"Install Browser Extension" (owner ruling pending, `impl/P0-13/conflict-CL-notes-winners.md`), `setup/brave-macos-apple-silicon`, `setup/thorium-chromium-browser`, `solutions/investing-tradingview-...` in-body "Download Extension" links (P1-11/P1-15 left winners for the ~24 Dec gate). Title, h1, slug, meta untouched everywhere.
- Locale pages `/de`, `/es`, `/fr`: do not add `data-cta-browser-label` (the loop writes English). Their translated nav/sticky stay (P1-27).
- Held routes (/en-*, /videos/*, /faq/*, /deals, /reddit, /releases, /ai-info): only the B1-B3 chrome replacements; do not touch robots/noindex, sitemap, IndexNow.
- Out of scope (other actions own them): "Start 7-Day Free Trial" trial CTAs on /faq, /glossary, hubs, videos (P1-20 TR-18/TR-20 per-page config); en-* hero "Start 7-Day Free Pro Trial" (Gate 3 drafts); benchmarks long install label; text links ("read the install steps", "Reinstall Sweepr DeepBlock", "Download Latest Build").
- Copy: plain UK English, no em-dashes, sentence case "Add to your browser".

## 5. Tests
1. `node --check website/nav.js && node --check server.js && node --check scripts/lib/holographic-shell.mjs && node --check scripts/apply-technical-seo-audit-fixes.mjs`
2. Count checks (expect 0 unless noted):
   `grep -rl "Install Now" website --include=*.html | wc -l` (0); `grep -rc "<span>Add to Browser</span>" website --include=*.html | grep -v ":0" | wc -l` (0); `grep -rl "Download Extension</span>" website --include=*.html | wc -l` (0); `grep -rl "Download Extension" website --include=*.html` (only the 3 protected winners listed above); `grep -rl "data-cta-browser-label" website --include=*.html | wc -l` (about 127+, every English page with nav); `grep -c "14-Day Money-Back Guarantee</div>" -r website --include=*.html | grep -v ":0"` (none); `grep -rn "Chrome Trial\|7-Day Pro Trial)" website/nav.js` (none); de/es/fr: `grep -c data-cta-browser-label website/{de,es,fr}/index.html` (0 each).
3. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 / Safari packaging are Windows-only: ignore).
4. `node scripts/technical-seo-audit.mjs`; `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`; `node scripts/schema-pricing-parity-audit.mjs`.
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template change). Known environmental failures on base: T1-28, T2-32, T3-18, T4-09 (:4173 dashboard) and T2-20 (/order inline /login tap target). No new failures allowed.
6. Render check (Playwright, local server) if available: sticky bar at 360x740 and 390x844 with the fallback label (no UA match) and with a Firefox Android UA: button not clipped, subline fully visible (may wrap to 2 lines), bar height not covering the hero CTA measured by P1-8 (603-651px at 390x844). Desktop nav at 768, 1024, 1280 with "Add to your browser" and "Add to Firefox": no wrap or overflow. If the fallback wraps the desktop nav at 768-1023px, use `Add to browser` for the nav button only (B1/A1/C) and log the deviation.
7. Afterwards: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata`. Never `git stash`.

## 6. Owner steps
- On deploy day replace PENDING in the P1-9 notes.md row with the live date and add a GA4 annotation: `extension_install_started.cta_text` (and `cta_click.cta_text`) values changed site-wide; compare by href/source_page, not cta_text, across the date (TR-45).
- Still pending from P0-13: tribunal/owner ruling on the protected winners' in-body "Install Free Extension"/"Free Extension" labels (and the 3 winners' "Download Extension" links) at the ~24 Dec gate.
Status expectation: `done` for the code; owner annotation is a normal ship-day step (as in P0-13/P1-27, which were recorded with it as ownerStep).

## 7. Likely grade changes (conservative)
No letter grade is expected to change: each affected page keeps several other open issues. Expected "resolved" items (grade unchanged):
- `home` (C): "Sticky 'Install Now' bar on a phone promises an install that cannot happen on iOS".
- `setup` (D): `setup-AT12` (subline final applied).
- `setup__mozilla-firefox-desktop-android` (D): `-AT12`.
- `guides` (C): "Mobile sticky bar: '14-Day Money-Back Guarantee' + 'Install Now' vs hero 'Start 7-Day Free Trial'".
- `download` (D): `download-AT1`.
- `vs__*` 6 comparison pages + `vs` hub with the button (grade unchanged): TR-74 label (no named page issue; record in statusNote only).
- `ssr__404`: label only; its named issue (button hidden below md) is not fixed, so no resolved entry.
Do not mark the 15 setup-page sticky aiTells as resolved: their finals are the desktop-only copy-link lines owned by P1-14.
