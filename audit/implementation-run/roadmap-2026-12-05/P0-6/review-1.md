# P0-6 review 1 (independent critic)

Verdict: APPROVED (partial: GPC opt-out ships dark behind HONOR_GPC by orchestrator ruling; owner flips it after 14 days of counts).

## Orchestrator ruling (TR-26 binding) - verified
- `HONOR_GPC` env flag, default off (`/^(1|true|yes|on)$/i`). Every GPC opt-out branch is gated: inline block (`window.__sweeprHonorGpc === true && navigator.globalPrivacyControl === true`), nav.js `sweeprGpc`, /metrics/g/collect forward, /api/analytics/event `gpcSignal`, Clarity GPC check, SSR success template (`window.__sweeprHonorGpc = ${HONOR_GPC}`), privacy paragraph swap.
- Sec-GPC counter (`gpcCounts`/`countGpcRequest`, hourly `[gpc-count]` log, no IDs/IPs/paths) is unconditional, so it ships live.
- Browser test, flag OFF, Sec-GPC header + navigator.globalPrivacyControl=true (38 pages): bar shown, /metrics/js loads, treated like any visit. Flag ON + GPC (38 pages + order, ios-app, 1337x, privacy, pricing): zero /metrics requests, no bar, `__sweeprHonorGpc` injected. Flag ON, no GPC: normal bar + consent flow. /privacy shows the "off" GPC paragraph with the flag off and the "on" paragraph with it on.

## Consent default denied on every page - verified in headless Chrome (CDP, fresh browser context per page, Google upstream stubbed)
- All 133 HTML pages (flag off): first dataLayer command is `consent default` with ad_storage, ad_user_data, ad_personalization and analytics_storage all `denied`; it precedes every js/config/event/set command; no `granted` anywhere; one default per page; no `_ga` in document.cookie; no 404s.
- SSR /checkout/success (template rendered from server.js with a test account, both flag values, with/without GPC): consent default all denied before `gtag('js')`/`config`/`purchase`; /metrics/js appended unless flag on + GPC. /checkout/cancel carries no GA4 (unchanged).
- Yes flow (5 pages): after Yes + reload, `analytics_storage: granted`, ad_* still denied, bar gone. No flow: stored `denied`, default denied on reload, bar gone. "Change my choice" on /privacy: clears choice, pushes `consent update denied`, bar reappears.
- MP forward: across all flag-off denied runs (133 + 38 + 7 pages) the server forwarded 0 hits to Google; forwards only appeared in the Yes runs.

## Equal weight - verified
Yes and No buttons have identical computed styles on all 131 bar pages: white bg, #111827 text, 2px #111827 border, 700 weight, 16px, 96x48 px. Same element type, same order-neutral container. Link "How I use it" is 48px tall.

## Tests (run by reviewer)
- node --check nav.js, server.js, holographic-shell.mjs: pass.
- technical-seo-audit: PASS. schema-pricing-parity: 0 errors, 13 pre-existing warnings. gsc-consolidation-redirect-guard --check --strict: Healthy.
- node --test extension-fixes/security-20-pentest/trial-and-cmp: 45/46 (E20 Windows-only).
- e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 +1 skip; all failures are :4173 dashboard (no server here), unrelated.
- No em-dashes added. Protected 1337x page: only head script changed; title/h1/canonical untouched. No sitemap/IndexNow/noindex changes. Event names and funnel params unchanged.

## Not verifiable here / notes (not blocking)
1. Real gtag.js could not be fetched (egress proxy blocks googletagmanager.com), so "no _ga cookie in a fresh session" is proven by consent state, not by Google's script. Owner step 5 covers the live check.
2. ios-app and the 1337x page load no nav.js, so no bar: GA4 there stays denied (compliant) unless the visitor chose Yes elsewhere. Follow-up, not a defect.
3. faq__does-sweepr-deepblock-track-browsing-history "Respect GPC" is not live until HONOR_GPC=1, and its retargeting_audience_hit half is a separate action, so it is not marked resolved.
4. Follow-ups already logged by exec: duplicate gtag('config') in nav.js; Clarity starts on the next page after Yes.
