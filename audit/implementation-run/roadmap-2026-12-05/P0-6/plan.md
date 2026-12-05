# P0-6 plan: Set GA4 consent to denied by default and honour Global Privacy Control

Lane worktree: `/home/claude/wt/L3` (HEAD bea4db0 = P0-5; P0-4 already truncates `_uip` and filters `dl`/`dr`, P0-5 rewrote privacy.html. Do not undo either.)

## 1. Goal and findings closed

Stop setting Google Analytics cookies before the visitor agrees, keep Google ad signals off everywhere, and send nothing to Google when the browser sends Global Privacy Control (GPC). Keep G-01MNBQSL9K, the `/metrics` transport, `!BOT_UA_RE`, every event name and GA4 on /order and /checkout/success.

Findings closed:
- privacy: privacyPricing "GA4 loads before any consent on every page, which UK PECR requires for analytics cookies, on a site that sells cookie-banner rejection"; actions "Gate GA4 behind consent on all pages".
- faq__does-sweepr-deepblock-track-browsing-history: actions "Respect GPC before loading analytics"; privacyPricing "Site analytics are built to bypass visitors' tracker blockers ..." (GPC half only; the `retargeting_audience_hit` rename is a separate action, not done here); uxLawIssues "Cognitive Bias" (GPC half only).
- Tribunal: TR-100 (consent default + banner), TR-26 (GPC), TR-91 and TR-140 (GA4 stays on /order and /checkout/success under the same rule).

## 2. Verified code facts (current worktree)

- 110 HTML files carry an inline GA4 block in `<head>` (find them with `grep -rl G-01MNBQSL9K website --include=*.html`). Three shapes:
  - 106 files: standard block (dataLayer, gtag, `gtag('js')`, `gtag('config')`, deferred loader IIFE guarded by `window.__sweeprMetricsScheduled`).
  - 1 file (`pricing.html`): same plus a `view_item_list` listener after the IIFE.
  - 3 files with an eager tag `<script async src="/metrics/js?id=G-01MNBQSL9K"></script>` and no loader IIFE: `order.html`, `ios-app.html`, `solutions/1337x-torrent-indexer-block-video-ads.html` (protected winner: only its `<head>` script changes; slug/title/h1/body untouched). `ios-app.html` and the 1337x page do not load nav.js.
- Every one of the 110 files contains this exact text once (verified):
  ```
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
  ```
  and 107 contain `      if (window.__sweeprMetricsScheduled) return;` once.
- The same block exists once in `server.js` (/checkout/success SSR template, ~line 3192, with an eager `/metrics/js` tag before it) and once in `scripts/lib/holographic-shell.mjs` (~line 428, generator; with the loader IIFE).
- `website/nav.js` (deferred) lines 51-88 calls `gtag('config')` again and has its own loader; it is the only GA4 code on the 23 nav.js-only pages (faq/*, videos/*, en-*).
- nav.js is served as `/nav.js?v=20261122` on all 131 HTML files; server.js gives `?v=` JS `max-age=31536000, immutable`, so a changed nav.js needs a new `?v=`.
- `/api/analytics/event` (server.js ~8440-8505) forwards every beacon event to GA4 via the Measurement Protocol, which ignores Consent Mode. It also reports `{event_name, path, params}` (no ID, no IP) to the CRM.
- `/metrics/g/collect` (server.js ~8375) forwards gtag hits to Google under `!BOT_UA_RE`.
- Clarity is injected by server.js ~3019 only when `CLARITY_PROJECT_ID` is set; it sets cookies.
- Test constraints: `tests/e2e-seo-master/tier4-scenarios.test.mjs` asserts nav.js creates `sweepr_session_cid` and no `_ga=` cookie; `tier1-seo-master.test.mjs` asserts `!BOT_UA_RE.test(` comes before `google-analytics.com/g/collect` within 1,600 chars of `pathname === '/metrics/g/collect'`; `scripts/technical-seo-audit.mjs` requires the string `/metrics/js?id=G-01MNBQSL9K` in index, order, download, tools/test-lab, pricing; `tests/extension-fixes.test.mjs` E18 runs nav.js and inline scripts in a vm with a fake `document` that has no `body` and a `localStorage` stub.

## 3. Exact changes

### 3.1 All 110 HTML files + server.js success template + holographic-shell.mjs: consent default (replacement A)

Use a node script (keep it in /tmp, not the repo). Replace the exact 3-line text above with:

```
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    window.__sweeprGpc = navigator.globalPrivacyControl === true;
    window.__sweeprGaInit = true;
    (function(){
      var ok = false;
      try { ok = !window.__sweeprGpc && localStorage.getItem('sweepr_consent') === 'granted'; } catch (e) {}
      gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: ok ? 'granted' : 'denied' });
    })();
    gtag('js', new Date());
```

Files: 110 HTML + `server.js` (inside the template literal; the new text has no backticks or `${`) + `scripts/lib/holographic-shell.mjs` = 112. Assert exactly one replacement per file.

### 3.2 107 HTML files + holographic-shell.mjs: GPC guard on the deferred loader (replacement B)

`      if (window.__sweeprMetricsScheduled) return;` becomes
`      if (window.__sweeprGpc || window.__sweeprMetricsScheduled) return;`
(106 standard + pricing.html + shell = 108 files.)

### 3.3 Eager tag files: order.html, ios-app.html, solutions/1337x-torrent-indexer-block-video-ads.html, server.js success template (replacement C)

1. Delete the line `  <script async src="/metrics/js?id=G-01MNBQSL9K"></script>` (in server.js the same line inside the template).
2. In the same inline block, directly after the closing `    });` of `gtag('config', 'G-01MNBQSL9K', {...})`, insert:
```
    if (!window.__sweeprGpc) {
      (function(){
        var s = document.createElement('script');
        s.async = true;
        s.src = '/metrics/js?id=G-01MNBQSL9K';
        document.head.appendChild(s);
      })();
    }
```
(In server.js this goes before the existing `    try {` that fires `purchase`.) Loading stays eager on these pages (purchase/begin_checkout need it); only GPC stops it. The string `/metrics/js?id=G-01MNBQSL9K` stays in order.html for technical-seo-audit.

### 3.4 website/nav.js

a) Top of the IIFE (before `getClientId`), add:
```js
  const sweeprGpc = navigator.globalPrivacyControl === true;
  function readSweeprConsent() {
    try { return localStorage.getItem('sweepr_consent'); } catch (e) { return null; }
  }
```

b) `window.sweeprTrackEvent`: keep event names and params. Change the gtag call guard to `if (!sweeprGpc && typeof window.gtag === 'function')`. Add two fields to the beacon JSON payload, after `referrer`:
```js
        consent: (!sweeprGpc && readSweeprConsent() === 'granted') ? 'granted' : 'denied',
        gpc: sweeprGpc
```
Keep `clientId: getClientId()` as is (T4 test needs `sweepr_session_cid`; the server will not forward or store it without consent).

c) Lines 51-60: replace the comment `// Ensure first-party GA4 collection works even in Brave, Thorium, Floorp, or strict tracker-blocking browsers` with
`// GA4 goes through my own /metrics path so Google gets a shortened IP. No GA4 cookies until the visitor presses Yes; nothing loads under Global Privacy Control (TR-100, TR-26).`
Inside the try, before the existing `window.gtag('config', ...)` call, add:
```js
    if (!window.__sweeprGaInit) {
      window.__sweeprGaInit = true;
      window.gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: (!sweeprGpc && readSweeprConsent() === 'granted') ? 'granted' : 'denied'
      });
    }
```
Leave the existing `gtag('config', ...)` call itself unchanged (do not de-duplicate it here; that would change page_view counts in the 14-day before/after window. Logged as a follow-up below).
Change `if (!hasFirstPartyTag && !window.__sweeprMetricsScheduled) {` to `if (!sweeprGpc && !hasFirstPartyTag && !window.__sweeprMetricsScheduled) {`.

d) New consent bar. Add a separate function inside the first IIFE, registered with `window.addEventListener('DOMContentLoaded', initSweeprConsentBar);` next to the other DOMContentLoaded registrations (~line 161). It must be its own try/catch so a failure never touches the CTA code, and it must return early if `!document.body` (E18 vm stub).

Behaviour:
- Return if `sweeprGpc`, or if `readSweeprConsent()` is `'granted'` or `'denied'`, or if `document.getElementById('sweeprConsentBar')` exists.
- Build with `document.createElement` and inline `style.cssText` (Tailwind is purged, so no new utility classes):
  - container `div#sweeprConsentBar`, `role="region"`, `aria-label="Google Analytics choice"`; `position:fixed;left:0;right:0;bottom:0;z-index:9000;background:#ffffff;border-top:1px solid #e5e7eb;box-shadow:0 -4px 16px rgba(0,0,0,0.08);padding:8px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 12px;box-sizing:border-box;max-width:100vw;font-size:16px;line-height:1.5;color:#111827`. z-index 9000 sits above the mobile sticky CTA bar (z-40) and below the mobile menu drawer (9999).
  - `p` (margin:0) with text `Can I count your visit with Google Analytics? ` followed by `a[href="/privacy#site-analytics"]` text `How I use it` (`color:#047857;text-decoration:underline;display:inline-flex;align-items:center;min-height:48px`).
  - two buttons, identical style (equal weight): `type="button"`, text `Yes` with `data-consent="granted"`, and `No` with `data-consent="denied"`; style `min-height:48px;min-width:96px;padding:0 20px;border:2px solid #111827;border-radius:10px;background:#ffffff;color:#111827;font-weight:700;font-size:16px;cursor:pointer`, wrapped in a `div` with `display:flex;gap:8px`.
- Placement: if `#mobileStickyDownloadBtn` exists, walk up to its nearest ancestor whose computed `position` is `fixed`; if that ancestor's `getBoundingClientRect().height > 0`, set the bar's `bottom` to that height in px. Recompute on `resize` (passive). This keeps the sticky CTA visible and tappable.
- While the bar is shown, add its height to `document.body.style.paddingBottom` (store and restore the old inline value on close) so nothing at the page bottom is hidden.
- Do not move focus to the bar.
- On Yes: `localStorage.setItem('sweepr_consent','granted')`; `window.gtag('consent','update',{analytics_storage:'granted'})` if gtag exists; remove the bar and restore padding.
- On No: `localStorage.setItem('sweepr_consent','denied')`; `window.gtag('consent','update',{analytics_storage:'denied'})`; delete any `_ga` / `_ga_*` cookies (expire them for `path=/` both with no domain and with `domain=.sweeprdeepblock.com`); remove the bar and restore padding.
- Withdraw control: a delegated `document.addEventListener('click', ...)` for `[data-sweepr-consent-reset]`: remove `sweepr_consent`, call `gtag('consent','update',{analytics_storage:'denied'})`, delete `_ga` cookies as above, then show the bar again. Under GPC, instead replace the button's text with `Your browser sends Global Privacy Control, so Google Analytics is off.`
- Do not fire any new analytics event for the choice (no new event names: registry rule).
- The bar shows to every visitor without a stored choice and without GPC (UK at minimum is met by showing it to all). Do not hide it for headless or webdriver browsers.

### 3.5 server.js

a) `/api/analytics/event`: after `const ua = ...`, add
```js
    const gpcSignal = String(req.headers['sec-gpc'] || '').trim() === '1' || body.gpc === true;
    const gaConsented = body.consent === 'granted' && !gpcSignal;
```
Wrap only the `fetch('https://region1.google-analytics.com/g/collect?...')` call in `if (gaConsented) { ... }` inside the existing `if (!BOT_UA_RE.test(ua))`. Keep the CRM report, the response, the rate limit and all names as they are.

b) `/metrics/g/collect`: change `if (!BOT_UA_RE.test(ua)) {` to
`if (!BOT_UA_RE.test(ua) && String(req.headers['sec-gpc'] || '').trim() !== '1') {`
(keeps `!BOT_UA_RE.test(` before the GA URL for the tier1 test; check the 1,600-char window still covers the fetch URL).

c) Sec-GPC counter (TR-26: counts only, no IDs, no IPs, no paths). At module scope near `BOT_UA_RE`:
```js
// TR-26: daily totals of requests that carry Sec-GPC: 1. No IDs, IPs or paths are kept. Remove after the 14-day count.
const gpcCounts = { day: '', metrics: 0, pages: 0 };
function countGpcRequest(kind) {
  const day = new Date().toISOString().slice(0, 10);
  if (gpcCounts.day !== day) {
    if (gpcCounts.day) console.log(`[gpc-count] ${gpcCounts.day} metrics=${gpcCounts.metrics} pages=${gpcCounts.pages}`);
    gpcCounts.day = day;
    gpcCounts.metrics = 0;
    gpcCounts.pages = 0;
  }
  gpcCounts[kind] += 1;
}
setInterval(() => {
  if (gpcCounts.day) console.log(`[gpc-count] ${gpcCounts.day} so-far metrics=${gpcCounts.metrics} pages=${gpcCounts.pages}`);
}, 3600000).unref();
```
In the request handler, directly after the bot-hit `res.once('finish' ...)` block (~line 3514), add:
```js
  if (String(req.headers['sec-gpc'] || '').trim() === '1' && !BOT_UA_RE.test(ua)) {
    if (pathname.startsWith('/metrics')) countGpcRequest('metrics');
    else if (req.method === 'GET' && String(req.headers.accept || '').includes('text/html')) countGpcRequest('pages');
  }
```
`pages` keeps measuring the GPC share after the client stops calling /metrics.

d) Clarity snippet (~line 3019): change the opening condition `if(!/^\\/(order|login|checkout)/.test(location.pathname)){` to
`if(!/^\\/(order|login|checkout)/.test(location.pathname)&&navigator.globalPrivacyControl!==true&&(function(){try{return localStorage.getItem('sweepr_consent')==='granted'}catch(e){return false}})()){`
(Same consent rule for the other cookie-setting analytics tool. Keep the escaping as in the file.)

### 3.6 nav.js cache bust: 131 HTML files + holographic-shell.mjs

- In every HTML file under website/: `/nav.js?v=20261122` becomes `/nav.js?v=20261205` (131 files; only the nav.js reference, not the CSS `?v=`).
- `scripts/lib/holographic-shell.mjs`: add `export const NAV_JS_VERSION = '20261205';` after `ASSET_VERSION` (line 27) and change line 426 to `<script src="/nav.js?v=${escapeHtml(NAV_JS_VERSION)}" defer></script>`.
- Expect merge conflicts with other lanes that bump the same line; the later lane keeps the newer date.

### 3.7 website/privacy.html (disclosure in the same release, TR-26)

a) Table row "Site visits and clicks" (~line 200). Replace the first three cells:
- What: `<strong>Site visits and clicks</strong> Pages you view, buttons you click and a shortened IP address. A Google Analytics cookie ID only if you press Yes on the analytics bar. Page addresses keep only the plan, ref, src, install and utm_ tags.`
- When: `Each time you use sweeprdeepblock.com. If your browser sends Global Privacy Control, nothing goes to Google.`
- Where: `My server (/metrics), then Google Analytics 4. My server also keeps the event name and page, with no ID, in my customer records system.`
- How long: keep the current text and append ` The copy in my customer records system: no time limit is set yet. Ask me and I will delete it.`

b) Clarity row "When" cell: `On site pages, only while I have Microsoft Clarity switched on, and only after you press Yes on the analytics bar. Never on the order, checkout or login pages.`

c) Replace `li#site-analytics` (~line 229) with:
```html
<li id="site-analytics"><strong>Site analytics (Google Analytics 4):</strong> I ask first. A bar at the bottom of the page asks if I can count your visit with Google Analytics. If you press Yes, Google Analytics sets first-party <code class="font-mono text-xs">_ga</code> cookies and I count your page visits and button clicks. If you press No, or have not chosen yet, no <code class="font-mono text-xs">_ga</code> cookie is set. Google then gets only visit pings with no cookie ID, which it uses to estimate totals. Either way, my server sends Google a shortened form of your IP address, so it can guess your country. The last part of the address is cut off first. Page addresses keep only the plan, ref, src, install and utm_ tags. Google does not get your name or email.
  <br><button type="button" data-sweepr-consent-reset style="display:inline-flex;align-items:center;min-height:48px;margin-top:8px;padding:0 16px;border:2px solid #111827;border-radius:10px;background:#ffffff;color:#111827;font-weight:700;cursor:pointer">Change my choice</button></li>
<li id="global-privacy-control"><strong>Global Privacy Control:</strong> If your browser sends the Global Privacy Control signal (some browsers, such as Brave, send it by default), this site loads no Google Analytics code, shows no analytics bar and sends nothing to Google. My server still notes which page you viewed or button you clicked, for my own stats. It does not keep an ID for this. For 14 days after this change I also count how many requests carry the signal. I keep only the daily total, nothing about you.</li>
```

d) Section 4, GA4 bullet (~line 271): replace the whole `li` with:
`<li><strong>Google Analytics 4 (Measurement ID <code class="text-xs">G-01MNBQSL9K</code>):</strong> Requests go to my own domain first (<code class="text-xs">/metrics</code>). My server cuts your IP address short and removes most link tags before passing them on to Google. Google Analytics cookies are set only after you press Yes, and nothing goes to Google if your browser sends Global Privacy Control (see section 1).</li>`
(Removes "I do this so analytics still loads when a browser blocks Google domains.")

e) Section 7 lawful basis (~line 306): replace the "To see which pages help people (legitimate interests)" `li` with two:
```html
<li><strong>To see which pages help people (your consent):</strong> Google Analytics cookies, and Microsoft Clarity while it is switched on, only after you press Yes on the analytics bar. You can change your mind at any time with the Change my choice button in section 1.</li>
<li><strong>To count visits without cookies (legitimate interests):</strong> the visit pings with no cookie ID that go to Google before you choose or after you press No, and the page and click counts my server keeps. You can object at any time by emailing me.</li>
```

f) Section 8 rights: after the "Object" `li` add
`<li><strong>Withdraw consent:</strong> Press Change my choice in section 1, then No. Your Google Analytics cookies are deleted straight away.</li>`

g) Keep the "Last updated: 5 December 2026" line, slug, title, h1, canonical, meta description and schema unchanged. No em-dashes in new copy.

## 4. Guardrails to honour (quoted) and what NOT to change

- TR-100: "Set gtag consent default to denied for ad_storage, ad_user_data and ad_personalization on all pages now. Set analytics_storage to denied until the visitor accepts a plain consent banner (UK users at minimum). Keep G-01MNBQSL9K, /metrics transport and !BOT_UA_RE. Truncate _uip at server.js:8319 as in TR-97 [done in P0-4]. Record 14 days of GA4 sessions before and after with a dated annotation. Verify: a fresh session with no consent sets no _ga cookie."
- TR-26: "when navigator.globalPrivacyControl === true, do not load /metrics/js and send no GA4 hits (page_view, audience and checkout events). ... Before ship, log only a count of requests carrying Sec-GPC: 1 on /metrics for 14 days (no IDs) to size the loss. Keep the P0-5 !BOT_UA_RE gate and all event names. Disclose GPC handling on /privacy in the same release. Verify with GPC on in Firefox/Brave: zero /metrics requests."
- TR-91 / TR-140: rejected removing GA4 from /order and /checkout/success. Keep GA4, `begin_checkout` and `purchase` there; only the consent and GPC rules apply.
- Do NOT change: G-01MNBQSL9K, `transport_url`, `first_party_collection`, `BOT_UA_RE`, any event name (incl. `retargeting_audience_hit`, which has its own action), funnel params, sitemap.xml, IndexNow, any noindex, any protected winner's slug/title/h1/body, the CSS `?v=` strings, the duplicate `gtag('config')` in nav.js.
- Judgement call for the reviewer: this patch ships the Sec-GPC counter and the GPC opt-out together. TR-26 asks for 14 days of counts before the opt-out ships. A strict two-step deploy is in the owner steps. The `pages` count keeps sizing the GPC share after ship, so the loss can still be measured either way.

## 5. Tests

1. `node --check website/nav.js && node --check server.js && node --check scripts/lib/holographic-shell.mjs`
2. Targeted count script (in /tmp):
   - `grep -rl "gtag('consent', 'default'" website --include=*.html | wc -l` = 110.
   - `grep -rl '<script async src="/metrics/js' website --include=*.html` = none; same for server.js.
   - Every HTML file containing `__sweeprMetricsScheduled) return;` also contains `window.__sweeprGpc || window.__sweeprMetricsScheduled` (107).
   - `grep -rho 'nav.js?v=[0-9]*' website | sort | uniq -c` shows only `20261205` (131).
   - Each of the 110 files: the `gtag('consent', 'default'` index is lower than the `gtag('config'` index.
3. vm check of the inline block from index.html and order.html (node `vm`, fake `navigator`, `localStorage`, `document.createElement/head.appendChild` spy):
   - GPC true: dataLayer contains the consent default with all four `denied`; no script appended in order.html; the index.html loader returns without scheduling.
   - GPC false + `sweepr_consent=granted`: `analytics_storage: 'granted'`.
   - GPC false + no value: `analytics_storage: 'denied'`, ad_* `denied`.
4. Server check: start the local server, POST `/api/analytics/event` with and without `Sec-GPC: 1` and with `consent` granted/denied (expect 200 each); GET a page with `Sec-GPC: 1` and confirm the counter increments (e.g. temporary `console.log` read from the server output, or by reading `gpcCounts` via a small test harness; do not leave debug code in).
5. `node scripts/technical-seo-audit.mjs`
6. `node scripts/schema-pricing-parity-audit.mjs`
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 and Safari packaging, Windows only).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template + server change). If a browser test fails because the bar covers an element, fix the bar placement/padding, do not hide the bar from test browsers.
9. Copy check on the new privacy text: no em-dashes, FKGL about 8 or lower (`computeFkglFromHtml` in tests/e2e-seo-master/lib/master-harness.mjs on the changed section).
10. Afterwards discard test side effects: `git -C /home/claude/wt/L3 checkout -- data/ && rm -rf /home/claude/wt/L3/extension/_metadata`.

## 6. Owner steps (cannot be done here)

1. Before deploying, add a dated GA4 annotation ("P0-6 consent default denied + GPC") and export GA4 sessions for the 14 days before; after 14 days, compare with the 14 days after (TR-100).
2. TR-26 order: for the strict sequence, deploy only the server.js counter hunk (3.5c) first, read `[gpc-count]` lines in Railway logs for 14 days, then deploy the rest. If shipping together, read the `pages` totals for 14 days instead. After the 14-day count, delete the counter code and the "For 14 days ..." sentence on /privacy.
3. Verify after deploy: fresh private window, no choice made: no `_ga` cookie (TR-100). Brave, or Firefox with GPC on: zero `/metrics` requests in DevTools and no bar (TR-26). Pressing No deletes `_ga` cookies.
4. Purge Cloudflare cache for HTML after deploy so cached pages pick up the new inline block and `nav.js?v=20261205`.
5. Set the GA4 data retention period and put it in the privacy table (still open from P0-5).

## 7. Follow-ups noticed (not in this action)

- nav.js calls `gtag('config')` a second time on the 107 pages that already configure GA4 inline, which may double-count page_view. Fix after the 14-day comparison window.
- `ios-app.html` and the 1337x page load no nav.js, so they never show the bar; GA4 there stays cookieless unless the visitor said Yes elsewhere on the site.

## 8. Pages likely to change grade (conservative)

- privacy (D): closes "GA4 loads before any consent". The install-time Google check (P1) and some jargon remain, so likely stays D; record the resolved issue.
- faq__does-sweepr-deepblock-track-browsing-history (D): closes the GPC action; its body copy issues and the event rename remain. Stays D.
- order, ssr__checkout-success: TR-91/TR-140 respected (GA4 kept under consent). No grade change.
- No other page should change grade: the change is a head script plus a bar.
