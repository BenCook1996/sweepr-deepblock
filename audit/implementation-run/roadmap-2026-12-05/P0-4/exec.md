# P0-4 exec notes

Lane: /home/claude/wt/L3 (not committed).

## Files changed (2)
- server.js: 3 areas.
  1. New helpers after getClientIp: truncateIpForAnalytics, ANALYTICS_URL_PARAM_ALLOW + sanitizeAnalyticsUrl, scrubAnalyticsParams (exact plan code).
  2. /metrics/g/collect + /metrics/collect: _uip and X-Forwarded-For now /24 or /48; client-sent _uip dropped; dl/dr in query string and in each POST body line filtered to plan/ref/src/install/utm_*.
  3. /api/analytics/event: anonIp added; dl/dr sanitised; _uip and X-Forwarded-For truncated. clientIp kept only for the local cid hash. Section comment extended (optional item, done, no em-dash).
- website/privacy.html: 7 edits (date to 5 December 2026; AT4 site analytics bullet; 1A heading; AT5 paragraph; AT6 extension_installed; AT7 heartbeat; AT10 GA4 bullet).

## Deviations
- None in code or copy.
- Plan test 5 expected 1 match for "shortened"; actual 2, because the plan's own copy uses "shortened" in both the AT4 bullet and the AT10 GA4 bullet. Expected, not a defect.
- Pre-existing unrelated change in the lane: data/deepblock-blocked-sites.json was already modified before I started (not by this action). Left untouched; reviewer should decide whether it belongs in the P0-4 commit (probably not: consider `git -C /home/claude/wt/L3 add server.js website/privacy.html` only, or check with orchestrator).

## Tests
- node --check server.js: pass.
- verify-p0-4.cjs (TR-97 payload proof, incl. ?email=x@y.z&plan=monthly): 17/17 passed (baseline was 7/17).
- Helper spot checks: ::ffff:1.2.3.4 -> 1.2.3.0, ::1 -> 0:0:0::, garbage -> '', 2001:db8:abcd:12:3456::1 -> 2001:db8:abcd::, fe80::1%eth0 -> fe80:0:0:: (5/5).
- Leftover grep for full-IP forwarding: 0 lines.
- Old copy grep (Cookieless, None contain URLs, zero user data, Anonymous Extension Health, First-party transport counts): 0 lines. "install ID" 1, "customer records system" 1, "shortened" 2.
- Em-dashes in added lines: 0.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 45/46 pass; only failure is E20 (Windows-only Safari/store packaging, ignored per ROLES).
- technical-seo-audit.mjs: exit 0, "[PASS] ... 100% compliance"; no privacy-page findings (listed items are pre-existing orphan/robots notes).

## Owner steps (unchanged from plan)
- Update Chrome/Edge/Firefox store privacy fields (persistent install ID, IP passed to CRM) in the same release.
- Next release: replace x-sweepr-forwarded-ip with server-derived country (TR-99), then update policy and store fields.
- After deploy: check GA4 realtime still shows country and plan/ref/src attribution.

## Iteration 1

Fixed review-1 issue 1 (1/1):
- `website/ios-app.html`: replaced the direct `https://www.googletagmanager.com/gtag/js` snippet with the first-party snippet used by order.html (`/metrics/js?id=G-01MNBQSL9K`, `transport_url: window.location.origin + '/metrics'`, `first_party_collection: true`). Measurement ID G-01MNBQSL9K and the page's `noindex, nofollow` kept. /ios-app hits now go through the server proxy, so the IP truncation and URL param filtering apply there too and the new privacy copy is true for every page.

Re-checks:
- `grep -rln "googletagmanager.com" website --include=*.html`: no files.
- `node --check server.js`: pass.
- verify-p0-4.cjs: 17/17 pass.
- `node scripts/technical-seo-audit.mjs`: PASS 100%.
