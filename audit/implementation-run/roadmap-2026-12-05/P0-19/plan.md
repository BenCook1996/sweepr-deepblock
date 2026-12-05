# P0-19 plan: Remove the direct Google Tag Manager tag and fix Safari status on /ios-app

Lane worktree: `/home/claude/wt/L3`. One file changes: `website/ios-app.html`. No other file is edited.

## Goal and the audit findings it closes

Page `ios-app` (grade F). Findings this action closes:
- Privacy and pricing: "Loads Google's tag directly from www.googletagmanager.com with no consent, the only third-party host on the site" (ios-app.html:329-335). Fix asked: "Delete the inline gtag snippet and load nav.js (first-party /metrics) behind the consent gate, like the rest of the site."
- deleteList: "Inline googletagmanager.com gtag snippet (ios-app.html:329-335)".
- Registry conflict `CRM-ga4-firstparty` (TR-82, Approve with Guardrails).
- AI tells ios-app-AT1, AT2, AT3 (false Safari availability). Action P0 "Fix Safari status copy".
- Responsive (mobile): "Pinch-zoom disabled ... 'maximum-scale=1,user-scalable=no' (WCAG 1.4.4)". Action P0 "Re-enable pinch zoom".
- Visibility of System Status (Fail), second half: "on network error the catch sets 'PRO ACTIVE' even when the key was never verified ('!verifiedAt ||')".

### Current state (important, read first)
P0-4 (commit 98fb157) already replaced the direct `https://www.googletagmanager.com/gtag/js` load with the first-party `/metrics/js?id=G-01MNBQSL9K` path, and P0-6 (e2c0079) added a consent default to the same inline block. So today `grep -c googletagmanager website/ios-app.html` = 0. What is left of the tribunal ruling is the second half: delete the page's own inline GA block and load `nav.js` instead, so /ios-app uses the same single GA client as the other 131 pages (`src="/nav.js?v=20261205"` on all 131; ios-app.html is the only HTML file in `website/` without nav.js). This also brings the site's Yes/No analytics bar (nav.js `initSweeprConsentBar`, TR-100) to /ios-app, which today has no way to give or refuse consent.

## Exact changes (all in `website/ios-app.html`)

### 1. Delete the inline GA block and load nav.js (TR-82)
Locate by content: the block that starts with the line `  <script>` directly after `</style>` (currently line 329) and ends with `  </script>` (currently line 352), immediately before `<meta property="og:image" content="https://sweeprdeepblock.com/og/ios-app.png">`. Its body starts:
```
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.__sweeprGpc = window.__sweeprHonorGpc === true && navigator.globalPrivacyControl === true;
    window.__sweeprGaInit = true;
```
and contains `gtag('config', 'G-01MNBQSL9K', { transport_url: window.location.origin + '/metrics', first_party_collection: true });` and the `/metrics/js?id=G-01MNBQSL9K` loader.

Replace the whole `<script>...</script>` block (and the blank whitespace-only line above it) with exactly:
```
  <script src="/nav.js?v=20261205" defer></script>
```
Why this keeps the guardrail: nav.js (lines ~58-104) sets the same Consent Mode default (ads denied, analytics only if `sweepr_consent === 'granted'` and no honoured GPC), calls `gtag('config', 'G-01MNBQSL9K', { transport_url: window.location.origin + '/metrics', first_party_collection: true })`, and loads `/metrics/js?id=G-01MNBQSL9K` (on first interaction or idle). The `!BOT_UA_RE` gate lives server-side in server.js (`/metrics/g/collect` and `/metrics/collect` handler, and `/api/analytics/event`), which is unchanged, so bot hits from /ios-app are still dropped. The server's GPC flag injection (`window.__sweeprHonorGpc=true` inserted right after `<head>`) still runs before the deferred nav.js.

Do NOT edit nav.js or server.js. Do NOT add a second `/metrics/js` script tag (nav.js adds it).

Known side effect to accept (not a defect): nav.js appends the fixed Yes/No analytics bar (`#sweeprConsentBar`, z-index 9000) at the bottom until the visitor answers; it sits over the page's fixed `nav.bottom-nav` until then. nav.js finds no `nav.glass-nav`, `#downloadBtn` or `a[href="/download?install=1"]` on this page, so it injects no site menu and rewrites no links. It will fire the existing `page_view_verified` event (content_group `commercial`) through `/api/analytics/event`; no event names change.

### 2. Viewport meta (pinch zoom)
Line 5. Current:
```
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
```
New:
```
<meta name="viewport" content="width=device-width, initial-scale=1">
```
(The page uses no `env(safe-area-inset-*)`, so dropping `viewport-fit=cover` changes no layout; this is the exact value in the action.)

### 3. Safari status copy (AT1, AT2, AT3; critic finals)
House style: no "shipped" claim, no "Available Now" for Safari, UK spelling "licence".

3a. AT1, Filters view coverage card. Current row:
```
<span>Desktop Extension (Chrome / Edge / Firefox / Safari / Brave)</span><span style="color:var(--accent-fg)">Available Now</span>
```
New (same surrounding `<div style=...>` kept):
```
<span>Desktop: Chrome, Edge, Brave, Opera and Firefox</span><span style="color:var(--accent-fg)">Available now</span>
```
And the existing Safari row. Current:
```
<span>Native iOS Safari Web Extension (v1.4.1)</span><span style="color:var(--accent-fg)">App Store Submission in Progress</span>
```
New:
```
<span>Safari: waiting for App Store approval</span><span style="color:var(--muted)">In App Store review</span>
```
Note: the AT1 final ("Desktop: Chrome, Edge, Brave, Opera and Firefox. Safari: waiting for App Store approval.") is one sentence written for one row; this card has a separate Safari row, so the final is split across the two rows word for word. The status colour moves to `var(--muted)` so "in review" no longer looks like the green "available" state. Leave the Firefox for Android row and the "SWEEPR DoH / Android VpnService / Planned" row untouched (the latter is a P1 deleteList item, not this action).

3b. AT2, "How Mobile Protection Works Today" details. Current:
```
<div>• <strong>iOS &amp; macOS Safari Web Extension (v1.4.1):</strong> Native Safari Web Extension shipped in v1.4.1 (App Store submission in progress), covered under your 5-device Pro license and no-card 7-day full Pro trial.</div>
```
New:
```
<div>• <strong>Safari on Mac, iPhone and iPad:</strong> The Safari version is built and waiting for App Store approval. When it goes live, your Pro licence covers it as one of your 5 devices.</div>
```

3c. AT3, JS iOS branch inside `refreshMobileShieldStatus` (`if (isIOSDevice) { ... }`). Current lines:
```
    if (orbLabel) orbLabel.textContent = 'SAFARI v1.4.1';
    if (headline) headline.textContent = 'Native Safari Web Extension (v1.4.1)';
...
      msg.textContent = 'SWEEPR Deepblock v1.4.1 ships a native Safari Web Extension for macOS & iOS (App Store submission in progress), plus Chrome/Edge/Firefox on desktop and Firefox for Android.';
```
New:
```
    if (orbLabel) orbLabel.textContent = 'IN REVIEW';
    if (headline) headline.textContent = 'Waiting for App Store approval';
...
      msg.textContent = 'Sweepr DeepBlock for iPhone and iPad is waiting for App Store approval. Today you can use it on a computer in Chrome, Edge, Brave, Opera or Firefox.';
```
Keep `dnsText.textContent = 'App Store Review'` and the home metric box "v1.4.1 Web Extension (App Store Review)" as they are (both already say review, not live).

### 4. False "PRO ACTIVE" on network error
In the `init()` IIFE, saved-key check, `.catch(() => { ... })` block. Current:
```
      .catch(() => {
        if (!verifiedAt || (Date.now() - verifiedAt) < OFFLINE_GRACE_MS) {
          document.getElementById('proBadge').textContent = 'PRO ACTIVE';
        }
      });
```
New:
```
      .catch(() => {
        if (verifiedAt && (Date.now() - verifiedAt) < OFFLINE_GRACE_MS) {
          document.getElementById('proBadge').textContent = 'PRO ACTIVE';
        } else {
          document.getElementById('proBadge').textContent = 'Not checked';
          const actMsg = document.getElementById('actMsg');
          if (actMsg) {
            actMsg.style.color = '#b91c1c';
            actMsg.textContent = 'Could not check your key. Try again.';
          }
        }
      });
```
And in `activateDeepblock()`'s `catch (e)` block, current:
```
    msg.textContent = 'Network error connecting to sweeprdeepblock.com.';
```
New (same wording for the same failure):
```
    msg.textContent = 'Could not check your key. Try again.';
```
`#b91c1c` on white is about 6.5:1 (the page's `#ef4444` is about 3.8:1 at 12px and fails); only use it in the new branch, do not restyle the other messages in this action.

### Explicitly NOT to change
- Measurement ID `G-01MNBQSL9K`, `transport_url: window.location.origin + '/metrics'`, `first_party_collection: true`, and the `BOT_UA_RE` gates in server.js (TR-82). nav.js and server.js stay untouched.
- `<meta name="robots" content="noindex, nofollow">`, the title, meta description (AT6 is not in this action), slug. Not in sitemap; no IndexNow.
- Analytics event names, `?plan=`/`?install=`/`?ref=`/`&src=` params.
- The GET `/api/license-verify?key=` call (P2 item), drawer, orb, theme toggle, h1, DNS view, .zip links (P1/P2 items). AT4-AT8 are other actions.
- No new claims: Safari stays "waiting for App Store approval"; no App Store badge or date.

## Guardrails (quoted)
- TR-82: "Keep measurement ID G-01MNBQSL9K, the /metrics transport_url and the !BOT_UA_RE gate exactly as nav.js:50-60 uses them; delete ios-app.html:329-335 and load nav.js instead. Add a dated GA4 annotation on deploy day. Verify: render/ios-app thirdPartyHosts no longer lists www.googletagmanager.com and a bot-UA curl of /ios-app sends no /metrics hit. Not a gated route; ship now."
- BRIEF: "Safari: in App Store review (not live)." Rewrites must not claim Safari works today.
- ROLES rule 3: do not remove noindex from held routes; /ios-app keeps its noindex.

## Tests
1. `node -e` extract-and-check of the inline script: `node -e "const h=require('fs').readFileSync('website/ios-app.html','utf8');const m=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);m.forEach((s,i)=>{new Function(s)});console.log('inline scripts parse:',m.length)"` (must print 1, the page script; the GA block is gone).
2. Targeted greps in `/home/claude/wt/L3`:
   - `grep -c "googletagmanager" website/ios-app.html` -> 0
   - `grep -c 'src="/nav.js?v=20261205" defer' website/ios-app.html` -> 1
   - `grep -c "__sweeprGaInit\|gtag('config'" website/ios-app.html` -> 0 (no second GA client)
   - `grep -c "user-scalable\|maximum-scale" website/ios-app.html` -> 0
   - `grep -ci "shipped\|Available Now\|ships a native" website/ios-app.html` -> 0
   - `grep -c "!verifiedAt ||" website/ios-app.html` -> 0
   - `grep -c "noindex, nofollow" website/ios-app.html` -> 1
   - `grep -rL "nav.js" website/*.html` -> empty
   - `git diff --stat` shows only `website/ios-app.html`.
3. Bot gate unchanged: `git diff --quiet -- server.js website/nav.js && echo unchanged`; `grep -n "BOT_UA_RE.test(ua) && !(HONOR_GPC" server.js` still present.
4. Served page check (start the worktree server on a spare port, e.g. `PORT=3471 node server.js` from the worktree, then stop it): `curl -s localhost:3471/ios-app | grep -c googletagmanager` -> 0, and `curl -s -A "Googlebot/2.1" localhost:3471/ios-app` returns 200 with no `/metrics/js` script tag in the HTML (nav.js only adds it client-side) . If a headless browser (Playwright) is available, load `/ios-app` and confirm no request host other than localhost (thirdPartyHosts empty); otherwise note it as not run.
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E9, E15 and the tailwind/fallbackCardNumber checks read ios-app.html; ignore E20 and Safari packaging, Windows only).
6. `node scripts/technical-seo-audit.mjs` (no new failures versus the pre-change run; run it once before editing to get the baseline).
7. After tests: `git -C /home/claude/wt/L3 checkout -- data/ && rm -rf /home/claude/wt/L3/extension/_metadata` so test side effects are not left in the diff.

## Owner steps
- On deploy day, add a dated GA4 annotation: "5 Dec 2026 (or deploy date): /ios-app moved from its own inline gtag block to nav.js. Same ID G-01MNBQSL9K and /metrics transport; GA script now loads on first interaction or idle, and the page shows the Yes/No analytics bar. Expect a step in /ios-app sessions." (TR-82 guardrail; needs GA4 access, cannot be done here.)
- After deploy, re-run the render crawl for /ios-app and confirm `thirdPartyHosts` is empty (TR-82 verify step; live render not possible here).
The code part can be completed now, so the action status should be "done" if the review passes; the annotation is a recorded owner step, not a blocker.

## Pages likely to change grade
- `ios-app` (F): stays F. Fixed here: googletagmanager/privacy outlier (already closed by P0-4, now fully on the shared nav.js client with a consent bar), pinch zoom, Safari false claims (AT1-AT3), false PRO ACTIVE on network error. Still open and serious: no h1, app-shell Mental Model fail (non-iOS visitors told "Use Firefox for Android", no next step for iPhone), Jakob's Law (no site header/footer), drawer/orb clutter, contrast and sub-12px text, licence key in a GET query string, desktop .zip links on mobile. Under the strict rubric that is still F (at best a borderline D), so record resolved issues with `to` = "F": "Privacy and pricing: direct googletagmanager tag", "Responsive mobile: pinch-zoom disabled", "ios-app-AT1", "ios-app-AT2", "ios-app-AT3", "Visibility of System Status: false PRO ACTIVE on network error (partial: 'Ready' badge remains)".
