# D4 FAQ redirects: review 1 (REVIEWER, 5 Dec 2026)

Verdict: APPROVED. Commit 5014e00 on owner-decisions (9 files, 18+/452-, only D4 files; data/ and extension/_metadata discarded first).

## Checks
- Owner decision 14 applied: server.js EXPLICIT_CONSOLIDATION_REDIRECTS has `/faq/14-day-refund-policy` -> `/refund` and `/faq/sweepr-deepblock-vs-ublock-origin-lite` -> `/vs/ublock-origin-lite`; both removed from KEPT_HTML_ROUTES; both files deleted; both CONFIG entries gone from scripts/faq-next-steps.mjs. TR-19 honoured except the timing clause (override recorded in exec.md): 301 only, never 410, no sitemap/IndexNow additions, noindex kept on the 10 remaining /faq/* pages.
- FAQ hub: 2 cards retargeted to the protected pages (h3/lede unchanged; refund lede "14-day full refund ... within 14 days of purchase" matches /refund). JSON-LD untouched (BreadcrumbList only). Protected /refund and /vs/ublock-origin-lite not edited.
- faq-next-steps testLab label fix ("Run the 8-check Test Lab") is correct pre-existing drift; script never run in write mode, so no "8/8" regression.
- demo-videos.json: clip retargeted to is-sweepr-deepblock-free.html (exists, unused by other clips); JSON parses; insert-demo-videos --check exit 0.
- OPERATOR_CHECKLIST copies identical; new "[x] applied" + "[ ] after next deploy" text is accurate.
- _ga cookie wording deviation (browsing-history FAQ), checked against website/nav.js (P0-6): `gtag('consent','default', {analytics_storage: ...})` is 'denied' unless localStorage sweepr_consent === 'granted'; only the bar's Yes button stores 'granted' and calls `consent update`; No clears _ga/_ga_* cookies. So "sets first-party _ga cookies only if you press Yes on the analytics bar" is true, and the unconditional "passes a shortened form of your IP address" is also true (cookieless pings go through /metrics either way, as privacy.html #site-analytics says). Clarity sentence matches server.js:3571 (loads only with sweepr_consent granted, never on /order, /login, /checkout; GPC check when HONOR_GPC) and privacy.html lines 208/285/316. Deviation ACCEPTED; it fixes a real contradiction with the privacy policy. Copy: no em-dashes, plain UK English.
- Leftover grep (excl. node_modules/.git/audit/.audit-cache): only server.js redirect lines, OPERATOR_CHECKLIST x2, and sweepr-audit-report.html (generated, historical).

## Tests run by reviewer
- node --check server.js, scripts/faq-next-steps.mjs: OK.
- faq-next-steps --check: all 10 FAQ answers up to date.
- gsc-consolidation-redirect-guard --check --strict: Healthy true, explicit 301s 11, loops/chains/broken/410 conflicts 0.
- technical-seo-audit: PASS (exit 0).
- Server smoke (PORT 3921): bare, trailing slash, .html and ?ref=x all single 301 to /refund (query kept); uBOL FAQ bare and .html 301 to /vs/ublock-origin-lite; /refund, /vs/ublock-origin-lite, /faq, browsing-history FAQ 200; 0 old hrefs on /faq.
- e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip). Only failures are the 4 :4173 dashboard tests (connection refused, no dashboard server), same as the executor and earlier packages.

## Non-blocking notes
1. The analytics bar text only names Google Analytics, yet Yes also enables Clarity. Pre-existing (nav.js consentCopy), outside D4; worth a P0-6 follow-up.
2. D6: drop /faq/14-day-refund-policy from OWNER-STEPS.md:83 Rich Results list (P2-4 result.json ownerStep already updated in this review) and replace the P2-13 gate step with the post-deploy 301 check.
