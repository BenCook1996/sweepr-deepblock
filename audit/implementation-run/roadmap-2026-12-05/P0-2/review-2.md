# P0-2 review 2

Verdict: APPROVED.

## Round-1 issue 1 (stale lead opt-in): FIXED
- website/order.html: `/api/lead` fetch moved into `postLead(email, name)`, which reads `getMarketingOptIn()` at call time; `captureOrderLead()` now calls it.
- New `change` listener on `#marketingOptIn` re-posts the lead only when `lastCapturedLeadEmail` is set and equals the current trimmed lowercase email. So tick -> edit email -> untick now sends `marketingOptIn: false` for the current lead. It does not re-fire `add_payment_info` (funnel not double counted).
- Listener is attached in the inline script after the checkbox markup (line ~713 vs ~2260), so the element exists when it binds.
- Nit fixed: `#walletTermsNote` indentation.

## Re-checks
- Diff still limited to server.js and website/order.html. `termsConsent|legalConsent` = 0; no `checked = true`.
- `node --check server.js` ok; 3 inline scripts parse; technical-seo-audit PASS; node --test 46 tests, 45 pass, 1 fail = E20 (Windows-only, expected).

## Issues
None.
