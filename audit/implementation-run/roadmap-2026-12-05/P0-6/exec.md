# P0-6 exec: GA4 consent default denied + GPC (behind HONOR_GPC)

Lane: /home/claude/wt/L3 (base bea4db0). Not committed.

## Orchestrator ruling applied

Tribunal rulings are binding, so TR-26's order holds: the Sec-GPC counter ships live now, and every GPC opt-out behaviour sits behind the server env flag `HONOR_GPC` (default off; `1|true|yes|on` turns it on). Deploying this does not switch GPC handling on. TR-100 consent work (consent default denied, analytics bar, consent-gated Measurement Protocol forwarding, consent-gated Clarity) is not behind the flag and ships live.

How the flag reaches the browser: static HTML cannot read env vars, so when `HONOR_GPC` is on, `serveStaticOptimized` injects `<script>window.__sweeprHonorGpc=true;</script>` straight after `<head>` on every HTML page (before the inline GA4 block). The client computes `window.__sweeprGpc = window.__sweeprHonorGpc === true && navigator.globalPrivacyControl === true` (inline block) and `sweeprGpc` with the same rule in nav.js. The /checkout/success SSR template writes `window.__sweeprHonorGpc = ${HONOR_GPC ? 'true' : 'false'}` directly. HTML ETag gets a `-gpc` suffix when the flag is on, so caches revalidate.

## Files changed (136)

- 133 HTML files under website/:
  - 110 with the inline GA4 block: consent default (replacement A, 110/110). 107 got the GPC guard on the deferred loader (replacement B). 3 eager-tag files (order.html, ios-app.html, solutions/1337x-torrent-indexer-block-video-ads.html) had the `<script async src="/metrics/js...">` tag replaced by a GPC-guarded loader after `gtag('config')` (replacement C). The protected 1337x page changed in `<head>` only.
  - 131 with `/nav.js?v=20261122` -> `/nav.js?v=20261205` (the 2 extra files above are ios-app and 1337x, which do not load nav.js).
  - privacy.html: disclosure edits (below).
- website/nav.js: consent default, GPC guards, consent/gpc fields on the beacon, analytics choice bar, "Change my choice" handler.
- server.js: `HONOR_GPC` flag, Sec-GPC counter (live), HONOR_GPC gate on /metrics/g/collect, consent gate (+HONOR_GPC gate) on /api/analytics/event MP forward, Clarity consent gate (+GPC check only when flag on), HTML flag injection + privacy GPC paragraph swap, success template (A + C + flag line).
- scripts/lib/holographic-shell.mjs: A, B, `NAV_JS_VERSION = '20261205'` used for the nav.js tag.

## Deviations from the plan, and why

1. HONOR_GPC gating (orchestrator ruling). Every GPC branch in the plan (inline block, nav.js loader/gtag/bar/reset text, /metrics/g/collect, /api/analytics/event `gpcSignal`, Clarity GPC check) is conditional on the flag. The counter (3.5c) is unconditional.
2. Privacy GPC paragraph has two versions. privacy.html carries the flag-off text in `<li id="global-privacy-control" data-gpc-copy="off">` ("For now this site treats it like any other visit ... After 14 days of counts I plan to stop loading Google Analytics for browsers that send it, and I will update this page when I do."). server.js holds the plan's flag-on text in `PRIVACY_GPC_ON_COPY` and swaps it in when HONOR_GPC is on, so flipping the flag needs no copy edit. I first used HTML comment markers; T1-14 forbids HTML comments, so I moved the on copy into server.js. The plan's "For 14 days after this change" sentence became "I also count how many requests carry the signal" since the counter's end date is now owner-driven.
3. To keep only one GPC paragraph to swap, the table "When" cell says "See Global Privacy Control in section 1." and the section 4 GA4 bullet ends "Google Analytics cookies are set only after you press Yes (see section 1)." instead of stating GPC behaviour directly.
4. Section 4 Clarity bullet also updated ("It only runs after you press Yes on the analytics bar, and never on the order, checkout or login pages.") so it matches the new Clarity consent gate. The plan updated only the table row.
5. The reset click listener registration is wrapped in try/catch, so the E18 vm stub (or any odd document) cannot throw.

## Tests

- `node --check` nav.js, server.js, holographic-shell.mjs: pass.
- Count checks: consent default in 110 HTML; 0 eager `/metrics/js` tags in website/ and server.js; 107/107 loader files have the GPC guard; nav.js refs are 131 x `20261205` only; consent default comes before `gtag('config')` in 110/110.
- vm check of the inline block (index.html, order.html), 4 cases each: GPC on + flag off -> loads as normal, all four consent `denied`; GPC on + flag on -> no loader scheduled / no script appended; flag on + consent granted -> `analytics_storage: granted`, ad_* denied; no choice -> all denied. All as expected.
- Local server, fetch to google-analytics stubbed by a preload spy (no real Google calls):
  - Flag off: Sec-GPC requests forwarded like any other; MP forward only for `consent: granted` (4 forwards from 2x collect + 2x granted events; denied events never forwarded). No flag script in HTML; privacy shows the off paragraph.
  - Flag on: Sec-GPC collect and events not forwarded (2 forwards: non-GPC collect + non-GPC granted event); `<head><script>window.__sweeprHonorGpc=true;</script>` injected; privacy shows the on paragraph; ETag has `-gpc`.
  - Counter, both modes: `[gpc-count] 2026-12-05 so-far metrics=1 pages=1` (hourly log interval shortened via preload for the test only; no debug code left).
- Headless Chrome (harness browser), flag off, `/`: bar shown, no `_ga` cookie, consent default all denied. 360x800: bar sits above the sticky CTA with no overlap, body padding 210px, no horizontal overflow. 1440x900: bar 65px. Pressing Yes stores `granted`, pushes `consent update analytics_storage granted`, removes the bar and restores padding.
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (pre-existing /vs price warnings).
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46; the one failure is E20 (Windows-only, ignored per plan).
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28 (after the comment fix), T2 31/32, T3 17/18, T4 13/15 + 1 skip. All failures are the `:4173` audit dashboard tests (T1-28, T2-32, T3-18, T4-09): connection refused because no dashboard server runs on localhost:4173 here, not related to this change. T4-14 (sweepr_session_cid, no `_ga`) passes.
- Copy: 0 em-dashes added; FKGL of added privacy text 7.6, GPC-on copy 7.3, bar 1.8.
- Side effects discarded (`git checkout -- data/`, `rm -rf extension/_metadata`).

## Owner steps

1. Before deploying: add a dated GA4 annotation ("P0-6 consent default denied") and export GA4 sessions for the 14 days before; compare with the 14 days after (TR-100).
2. Deploy as is (HONOR_GPC unset). Read `[gpc-count]` lines in Railway logs daily for 14 days (`metrics=` = /metrics hits carrying Sec-GPC, `pages=` = HTML page views carrying it).
3. **After 14 days of counter data, set HONOR_GPC=1** in Railway, then purge the Cloudflare HTML cache. /privacy switches to the GPC-on paragraph by itself. Then verify in Brave or Firefox with GPC on: zero /metrics requests in DevTools and no analytics bar (TR-26).
4. After the count is done, delete the counter code in server.js (`gpcCounts`, `countGpcRequest`, the hourly interval and the Sec-GPC hook) and the "I also count how many requests carry the signal..." sentences in `PRIVACY_GPC_ON_COPY` and privacy.html.
5. After this deploy: purge Cloudflare HTML cache (new inline block and `nav.js?v=20261205`). Verify in a fresh private window with no choice made: no `_ga` cookie (TR-100). Pressing No deletes `_ga` cookies.
6. Set the GA4 data retention period and put it in the privacy table (still open from P0-5).

## Follow-ups noticed (not done)

- nav.js still calls `gtag('config')` a second time on pages that configure GA4 inline (possible double page_view). Left for after the 14-day comparison.
- ios-app.html and the 1337x page load no nav.js, so they show no bar; GA4 there stays cookieless unless the visitor said Yes elsewhere.
- Clarity reads consent at page load, so after pressing Yes it starts from the next page.
