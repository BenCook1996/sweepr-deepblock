# P1-26 review 1 (REVIEWER)

Verdict: APPROVED (no blocking issues).

## What I checked
- Diff: server.js (+FACT_SHEET, markdown now `renderFactSheetMarkdown(FACT_SHEET)`; /benchmarks branch and headers untouched), website/ai-info.html (head titles, JSON-LD, nav.js cache-bust, inline GA4 block removed, <main> regenerated), website/nav.js (+1 line), package.json (+1 script), new scripts/lib/fact-sheet.cjs, scripts/build-ai-info.mjs, tests/fact-sheet.test.mjs. Matches plan; exec reports no deviations and I found none.
- Facts on /ai-info (HTML and markdown, rendered and read) vs notes.md section 1 and code:
  - Prices £1.99 then £4.99/mo, £19.99/6mo, £29.99/yr, £89.99/yr Suite, 5 devices: from PRICING_BY_CURRENCY.gbp (server.js:332) and MAX_DEVICES_PER_LICENSE; same table checkout uses (server.js:383). Suite contents (Pro, VPN, Cleaner) match pricing.html:299.
  - 7-day no-card trial, day 8 lock: TRIAL_DURATION_MS = 7 days (extension/background.js:14). Matches notes.
  - 36,019 rules in 5 sets: counted the rule files (20,000 + 12,000 + 4,000 + 18 + 1), all 5 enabled in manifest. 229 params: tracker_params.json removeParams length 229.
  - 160 CMPs: CMP_FRAMEWORKS has 160 entries; 5 generic container matchers; 9 locales (supportedLocales and extension/_locales). Correctly called "consent tools (CMPs)", not "rules".
  - Tab sleep: 10 min AUTO_RAM_IDLE_MS, chrome.tabs.discard, skips pinned, audible and neverSnoozeSites. 41,924K matches the benchmarks screenshot.
  - Safari: "in App Store review and is not live yet". Firefox desktop and Android listed per notes.
  - AI-slop / fake-shop: only appears in the "Not in v1.4.1" row, verbatim P0-7 wording. No claim that they work (BRIEF correction honoured).
  - 14-day refund, 1-click /login cancel, 100 OTA rules: match notes.
- /ai-info not in sitemap.xml, sitemap-index.xml, sitemap-sites.xml or sitemap-consolidations.xml; no sitemap or IndexNow file touched; robots meta and canonical unchanged; technical-seo-audit still lists it as POST_GATE_STAGED.
- nav.js `gtag('js')` guard vs P0-6 consent ordering: the call sits inside `if (!window.__sweeprGaInit)`, after `gtag('consent','default', denied...)` and before `gtag('config')`, so consent default still comes first. Every HTML page with an inline bootstrap sets `__sweeprGaInit = true` and calls its own `gtag('js')` (0 pages have one without the other), and the SSR success page (server.js:3246-3252) does the same, so none gets a second `js`. `js` sends no hit, so no double page_view. Consent update / GPC paths unchanged.
- Tests (run myself): node --check on all 5 changed/new JS files OK; build-ai-info --check OK; fact-sheet tests 6/6; extension/security/trial suites 45/46 (only E20, Windows-only); technical-seo-audit PASS 100%; schema parity 0 errors (13 pre-existing /vs warnings); GSC guard Healthy, 0 conflicts. No em-dashes, no HTML comments in ai-info.html.
- Style: plain UK English, first person, no hype; h1 keeps "Sweepr DeepBlock" and "fact sheet" (TR-1); dateModified 2026-12-05 = commit date; Cache-Control no-store kept (TR-2); G-01MNBQSL9K, /metrics, first_party_collection kept, /privacy disclosure present (TR-3).

## Non-blocking notes (no change required)
1. exec.md says only /ios-app gains the `js` call; in fact 25 HTML pages load nav.js with no inline bootstrap (the held /faq/*, /videos/*, /en-* pages, /ios-app, /ai-info). All of them now get `consent default -> js -> config` in the right order, which is the intended behaviour, but GA4 DebugView should be checked on one /faq page too after deploy.
2. meta/og/twitter/schema descriptions still say "Verified product specs ... privacy guarantees". The plan left them out on purpose (no tribunal ruling); worth an owner follow-up as it echoes the removed "Verified" badge.
3. The /login link in "Cancel and refunds" is still an inline text link (small tap target noted in the responsive audit). Not in this action's scope.
