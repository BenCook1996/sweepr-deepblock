# P0-4 review 1

Verdict: CHANGES REQUESTED (1 issue).

## What I checked
- `git -C /home/claude/wt/L3 diff` for server.js and website/privacy.html against plan.md and exec.md. Code and copy match the plan exactly.
- Tribunal TR-97 / TR-99 / TR-100: _uip and X-Forwarded-For truncated to /24 or /48 on both /metrics/g/collect and /api/analytics/event; client-sent _uip dropped; dl/dr (query string and POST body lines) filtered to plan, ref, src, install, utm_*; event names, endpoint, G-01MNBQSL9K, /metrics transport, BOT_UA_RE, ep./epn. loop and reportToSweeprCrm untouched. /api/telemetry x-sweepr-forwarded-ip left in place (TR-99 sequencing). Correct.
- Copy matches critic-approved finals AT4, AT5, AT6, AT7, AT10 (AT4 and AT10 adapted only to "shortened"). No em-dashes in added lines, plain UK English, first person. Slug, title, h1, meta, badge and guarantee untouched (P0-5).
- Tests (run myself): `node --check server.js` pass; verify-p0-4.cjs 17/17; leftover full-IP grep 0 lines; node --test 45/46 (only E20, Windows-only, ignored); technical-seo-audit PASS 100%.
- /metrics/js and /metrics/_/ do not forward client IP. All site pages except one use transport_url /metrics.

## Issues

1. **/ios-app bypasses the proxy, so the new privacy copy is false for that page (must fix).** `website/ios-app.html` (about line 329) loads `<script async src="https://www.googletagmanager.com/gtag/js?id=G-01MNBQSL9K"></script>` and calls `gtag('config', 'G-01MNBQSL9K');` with no `transport_url`. It does not load nav.js. /ios-app is a live route (server.js route map `'/ios-app': 'ios-app.html'`), so every hit there goes straight from the browser to Google with the full IP and full URL. That contradicts the new privacy.html lines "My server sends Google a shortened form of your IP address with each hit" and "Requests go to my own domain first (/metrics)", and leaves TR-97 unmet on that page. It is the only file in `website/` that still references googletagmanager.com (`grep -rln "googletagmanager.com" website --include=*.html`).
   Fix: replace that snippet with the first-party one used by order.html:
   ```html
   <script async src="/metrics/js?id=G-01MNBQSL9K"></script>
   <script>
     window.dataLayer = window.dataLayer || [];
     function gtag(){dataLayer.push(arguments);}
     gtag('js', new Date());
     gtag('config', 'G-01MNBQSL9K', {
       transport_url: window.location.origin + '/metrics',
       first_party_collection: true
     });
   </script>
   ```
   Keep G-01MNBQSL9K and the page's noindex. The default HTML CSP allows 'self' scripts and connect, so nothing else needs to change. Re-check: the grep above should return no HTML files, and rerun verify-p0-4.cjs and `node --check server.js`.

## Non-blocking notes (no action in P0-4)
- server.js injects Microsoft Clarity on HTML pages when `CLARITY_PROJECT_ID` is set (skipping order, login, ios-app). privacy.html does not name Clarity. Flag for P0-5's rewrite.
- `data/deepblock-blocked-sites.json` is modified in the lane by tests/server, not by this action. It will be discarded with `git checkout -- data/` before commit, as ROLES.md says.
