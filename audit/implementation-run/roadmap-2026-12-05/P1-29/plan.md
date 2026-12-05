# P1-29 plan: Rebuild /ios-app as a device-aware page with an h1

Lane: L3 (`/home/claude/wt/L3`). Target: `website/ios-app.html` (1 file). Baseline HEAD: 5852ef6 (after P0-19 ecd8ace already removed the inline gtag, re-enabled zoom and fixed the Safari copy).

## Goal and findings closed

Action fix (actions.json): "Add one h1 'Sweepr DeepBlock on iPhone and Android'; iOS branch: 'Safari for iPhone is in App Store review' + Copy desktop link; Android branch: Firefox for Android add-on link; desktop branch: store buttons."

Page audit `pages/ios-app.json` (grade F). Issues this closes:
- ios-app, Front-Load Information (Fail): "h1 count 0 at all viewports; headline is a div". New page has exactly one h1.
- ios-app, Mental Model (Fail): "'Use Firefox for Android' and 'Install' for a non-iOS UA on a page titled 'iOS'; iOS visitors get a status claim and no action". New page shows one section per device: iOS (status + Copy desktop link), Android (Firefox add-on), desktop (store buttons). Email capture part is NOT done (TR-80, see guardrails).
- ios-app, Jakob's Law (Needs Work): "App-style bottom tab bar and drawer on a website with no site header, footer or route back". New page has a plain site header (logo to /, Pricing, Support, Login) and a footer (Privacy, Terms, Refunds, Support, owner line).
- ios-app, Occam's Razor (Needs Work): "Delete drawer, theme toggle and orb". All removed.
- ios-app, Focus on User Outcomes (Needs Work): orb that only re-runs a status check. Removed; each section ends in its next step.
- ios-app, Use Plain, Everyday Language (Fail): 'Private DNS', 'DoH', 'VpnService', 'MV3', 'ptk_'. All gone (DNS view, DoH row and pairing form removed).
- ios-app, Visibility of System Status (Fail): meaningless 'Ready' badge. Badge removed with the licence form (see below).
- ios-app, Technical/SEO: "No h1; lang='en' instead of en-GB; no canonical". Fixed (canonical added, noindex kept).
- ios-app, Responsive: "Phone-shaped layout stretched on 1440px" and "Brand text fails contrast ... 6 elements under 12px". New layout max-width 640px centred, accent #047857 (CL-P1-2 colour), no text under 13px, all targets >= 44px.
- ios-app, Privacy: "Licence key sent in a GET query string" (ios-app.html:653 `fetch(API_BASE + '/api/license-verify?key=' ...)`). Removed with the licence form.
- ios-app, Lifecycle/Discovery: "the page offers a desktop .zip download on a phone". .zip links removed. "Copy link" added (email part rejected by TR-80).
- deleteList items: power orb, drawer + theme toggle, DoH/VpnService row, desktop .zip links (inline gtag already gone in P0-19).
- aiTells: AT4 (drawer labels), AT5 (h1), AT7 (em-dash browser notes), AT8 (Android settings button) are resolved by removal or by the new h1. AT6 final is used verbatim as the meta description. AT1-AT3 were done in P0-19 and stay true in the new copy.

## Decision recorded (follow-the-audit rule)

The "Activate Pro on This Device" licence/pairing form (view-account) and the startup licence re-check are removed, not rebuilt. Reason: on a web page the form only registers a device slot (`/api/license-verify` with `device_id`, `os: 'ios'`) and protects nothing, so it can use up one of the buyer's 5 devices; P1-36 removed the same activation from the Android companion app for that reason; and it is the source of the GET licence-key leak. The Android section instead says where Pro is activated (the Firefox add-on, key from /login). No server code changes; `/api/license-verify` and `/api/device-link/redeem` are untouched.

## Exact change

Replace the whole of `website/ios-app.html` with the reviewed draft at:

`/home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-29/ios-app.new.html` (217 lines)

Command: `cp /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-29/ios-app.new.html /home/claude/wt/L3/website/ios-app.html`

What the draft contains (for review; the file is the source of truth):

Head
- `<html lang="en-GB">` (was `lang="en" data-theme="light"`).
- Viewport `width=device-width, initial-scale=1, viewport-fit=cover` (zoom stays enabled; no maximum-scale / user-scalable).
- Removed: `apple-mobile-web-app-capable` and `apple-mobile-web-app-status-bar-style` metas (app-shell only).
- Kept exactly: `<meta name="robots" content="noindex, nofollow">`, favicon/apple-touch-icon links, `<script src="/nav.js?v=20261205" defer></script>`, og:image and twitter:image metas.
- Meta description (AT6 final, verbatim): `See which phones Sweepr DeepBlock works on today, and how to add an Android phone to your Pro licence.`
- Title: `Sweepr DeepBlock on iPhone and Android` (was `SWEEPR Deepblock iOS &amp; Mobile Web Companion App`; page is not a protected winner, not in sitemap, noindex).
- Added: `<link rel="canonical" href="https://sweeprdeepblock.com/ios-app">`.
- New inline CSS (light only, ~60 lines), replacing the old theme/orb/drawer/bottom-nav CSS.

Body
- Header: logo `/icon-128.png` + "Sweepr DeepBlock" linking `/`; nav (aria-label "Main"): Pricing `/pricing`, Support `/support`, Login `/login` (rel=nofollow). No /download link in the header (see analytics note).
- `<h1>Sweepr DeepBlock on iPhone and Android</h1>`
- Lead: "Here is what works on your device today, and the one step to take next."
- `section#device-ios` h2 "iPhone and iPad":
  - status: "Safari for iPhone is in App Store review"
  - "You can't add Sweepr DeepBlock to Safari on an iPhone or iPad yet. When Apple approves it, I will put the App Store link on this page."
  - "Today it runs on a computer in Chrome, Edge, Brave, Opera or Firefox. Copy the link and open it on your computer."
  - `<button type="button" id="copyDesktopLinkBtn" class="btn" data-action="copy-desktop-link">Copy desktop link</button>`
  - `<p id="copyLinkStatus" class="copy-status" role="status" aria-live="polite" hidden></p>`
- `section#device-android` h2 "Android":
  - "On Android, Sweepr DeepBlock runs inside Firefox. It blocks ads, cookie pop-ups and tracking links, as it does on a computer."
  - ol: 1. "If you don't have Firefox, get Firefox from Google Play." (link `https://play.google.com/store/apps/details?id=org.mozilla.firefox`) 2. "Open this page in Firefox and tap Add to Firefox for Android." 3. "Your 7-day Pro trial starts. No card needed. On day 8 Pro features stop unless you subscribe."
  - Button link "Add to Firefox for Android" -> `https://addons.mozilla.org/firefox/addon/sweepr-deepblock/`
  - "Already on Pro? Open the add-on in Firefox and enter the licence key from your account page. Each phone uses one of your 5 devices." (account page -> `/login`, rel=nofollow; login.html:207 shows the key; popup.html:956 has the key field)
- `section#device-desktop` h2 "On a computer":
  - "Add Sweepr DeepBlock from your browser's store. Your 7-day Pro trial starts straight away. No card needed."
  - 4 store buttons (same URLs as download.html:431-435): Chrome or Brave (Chrome Web Store), Edge (Edge Add-ons), Firefox (Mozilla Add-ons), Opera (Opera Add-ons).
  - "Safari on Mac is in App Store review too."
- `button#showAllDevices` "Show other devices" (hidden until JS runs).
- Footer: Privacy, Terms, Refunds, Support; "© 2026 Benjamin Cook (trading as Sweepr DeepBlock). UK Sole Trader."

Script (one IIFE, ~60 lines)
- Detect: iOS = `/iPhone|iPad|iPod/i` or (`MacIntel` and `maxTouchPoints > 1`), same test as before and as nav.js; Android = `/Android/i`; else desktop.
- Hide the two non-matching sections (`el.hidden = true`), reveal `#showAllDevices`, which unhides all three. Without JS all three sections show (progressive enhancement; crawlers see all).
- Copy desktop link: same URL (`https://sweeprdeepblock.com/download?install=1`), same share-then-clipboard fallback and same three messages as download.html:728-756.
- Removed JS: applyTheme/toggleTheme, drawer, switchTab, getDeviceId, refreshMobileShieldStatus (SweeprAndroid bridge, dead on the web: the APK loads its own local assets, MainActivity.java:85), activateDeepblock, init licence re-check, browser-detection notes with em-dashes.

Analytics (TR-82 / rule 5)
- No new event names and no inline tracking. nav.js already handles both paths:
  - `data-action="copy-desktop-link"` click -> `cta_click` with `destination: 'copy_desktop_install_link'` (nav.js:652-659).
  - Store links (chromewebstore / addons.mozilla.org / microsoftedge / addons.opera) -> one `extension_install_started` with `install_method: 'official_store'` (nav.js:664-682).
- Do not add `/download` links in the iOS section or header: nav.js counts any `/download*` click as `extension_install_started`, which would mis-count iPhone visitors.
- No new third-party script hosts. The only new external hosts are plain links (play.google.com, the four stores).

## Guardrails (quoted) and what NOT to change

- TR-80 (Reject, verdict for home but binding on the pattern): "Keep /download?platform=ios. Safari could clear review any day, and email capture adds a consent and DLQ flow." Action guardrail: "TR-80: do not add email capture". So: NO email field, NO "Email me the link". Copy link only (same as download.html, which cites TR-80/TR-25).
- TR-82 (Approve with Guardrails): "Keep measurement ID G-01MNBQSL9K, the /metrics transport_url and the !BOT_UA_RE gate exactly as nav.js:50-60 uses them; delete ios-app.html:329-335 and load nav.js instead." So: keep the single `<script src="/nav.js?v=20261205" defer></script>`; add no gtag, googletagmanager or other analytics snippet; do not edit nav.js.
- Keep `noindex, nofollow` on the page; do not add /ios-app to sitemap.xml or IndexNow.
- Do NOT edit server.js (route `/ios-app`, no-store cache headers and the Clarity exclusion for ios-app.html stay), nav.js, download.html, mobile/android/*, or any test file.
- Do NOT touch protected winners (none involved).
- Canonical facts used: Safari in App Store review; live on Chrome, Edge, Brave, Opera, Firefox (desktop + Android); 7-day full Pro trial, no card, day 8 gates Pro; 5 devices. No AI-slop/scam/fake-shop claims.

## Tests

1. Copy check: `cmp /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-29/ios-app.new.html website/ios-app.html`
2. Inline script syntax:
   `node -e "const t=require('fs').readFileSync('website/ios-app.html','utf8');const s=[...t.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);s.forEach(c=>new Function(c));console.log('ok',s.length)"` (expect `ok 1`)
3. Content greps on website/ios-app.html (expected counts):
   - `<h1` = 1; `Sweepr DeepBlock on iPhone and Android` >= 2 (title + h1)
   - `data-action="copy-desktop-link"` = 1
   - `addons.mozilla.org/firefox/addon/sweepr-deepblock` = 2
   - `googletagmanager|gtag\(|user-scalable|maximum-scale|\.zip|license-verify|device-link|SweeprAndroid|ptk_|Private DNS|VpnService|DoH|type="email"|SWEEPR` = 0
   - em-dash `—` = 0; `lang="en-GB"` = 1; `rel="canonical"` = 1; `noindex, nofollow` = 1; `nav.js?v=20261205` = 1
4. Readability: `node --input-type=module -e "import fs from 'fs';const m=await import('./tests/e2e-seo-master/lib/master-harness.mjs');const h=fs.readFileSync('website/ios-app.html','utf8');console.log(m.computeFkglFromHtml(h).fkgl, m.countEmDashes(h), JSON.stringify(m.analyzeHeadings(h)))"` (draft measured FKGL 3.9, 0 em-dashes, h1Count 1, no skips).
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E9, E15 and T-security read ios-app.html: no .xpi, no 340,000+, no adguard, no tailwind CDN; ignore E20/Safari packaging on Linux).
6. `node scripts/technical-seo-audit.mjs` and `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` (no new failures vs baseline).
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template-level rebuild of a kept route; /ios-app is in KEPT_HTML_ROUTES). Compare against a baseline from a throwaway worktree (`git -C /home/claude/wt/L3 worktree add /tmp/base-P1-29 HEAD`, remove after). NEVER use git stash.
8. Optional manual render with the local server (iPhone, Android and desktop UAs): only the matching section shows; "Show other devices" reveals all; Copy desktop link shows "Link copied. Open it on your computer." or the manual message.

## Owner steps

- None required to ship. On deploy day, the existing P0-19 GA4 annotation covers /ios-app; optionally note in it that the page layout changed on the same day.
- When Safari clears App Store review: add the App Store badge to `#device-ios` and change the status line (the copy promises "I will put the App Store link on this page").
- Proof of work from the audit (real Firefox for Android screenshot) needs a real capture by the owner; not added here (no fabricated screenshots).

## Expected grade change (conservative)

- ios-app: F -> D likely. The credibility-harming items behind the F (direct googletagmanager load, Safari "shipped/Available Now", zoom lock) were fixed in P0-19, and this action fixes the h1, device mental model, app-shell chrome, jargon, GET key leak and .zip-on-phone issues. Remaining against it: no proof-of-work screenshot, no real App Store path for the page's own headline audience, a hand-built header/footer rather than the shared site template, and copy that is still largely templated-store-button. Reviewer should not go above C; D is the safe call unless the reviewer finds every remaining issue closed.
