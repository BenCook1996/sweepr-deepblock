# P0-4 review 2

Verdict: APPROVED.

## Round-1 issue re-check (verified by grep, not by notes)
1. /ios-app direct gtag load: FIXED. `git diff website/ios-app.html` shows `https://www.googletagmanager.com/gtag/js` replaced by `/metrics/js?id=G-01MNBQSL9K` with `transport_url: window.location.origin + '/metrics'` and `first_party_collection: true`. G-01MNBQSL9K and `noindex, nofollow` kept.
   - `grep -rln "googletagmanager.com/gtag\|google-analytics.com/g/collect"` over all .html/.js in the worktree (excluding audit dashboards): only server.js (the proxy upstream fetch itself).
   - Every file in website/ with `gtag('config'` also sets `transport_url` (10 files incl. nav.js); no exceptions.
   - /metrics/js is same-origin, so the existing CSP needs no change.

## Regression checks (run by me)
- `node --check server.js`: pass.
- verify-p0-4.cjs (TR-97 payload proof incl. ?email=x@y.z&plan=monthly): 17/17.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 45/46, only E20 (Windows-only, ignored).
- technical-seo-audit.mjs: PASS 100%.
- Leftover full-IP forwarding grep: 0. Old privacy copy grep: 0. Em-dashes in added lines: 0.
- privacy.html slug/title/h1/meta/badge/guarantee untouched (P0-5).

## Issues
None.

## Carried notes for P0-5
- Microsoft Clarity (when CLARITY_PROJECT_ID set) is not named in privacy.html.
- forwardDownloadTelemetry and reportToSweeprCrm website pings to the CRM need disclosure.
