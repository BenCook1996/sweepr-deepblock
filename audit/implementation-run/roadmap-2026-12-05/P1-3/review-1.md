# P1-3 review 1

Verdict: CHANGES REQUESTED (1 must-fix, 1 small copy fix). The security work is sound; the miss is copy on other pages that still name the old cancel button.

## What I checked

Diff: `server.js` (+528/-157 incl. moves), `website/login.html`, new `tests/p1-3-portal-billing.test.mjs`. Read plan.md and exec.md.

Security focus (all pass):
- **OTP session only.** `/api/portal/refund-request`, `/api/portal/resume` and the `billing-session` switch flow all get the account from `resolveOtpSessionAccount(req)`. That function needs a valid signed cookie with `amr === 'otp'` and a `sub`. It drops an account whose email does not match the session email, and it never reads the request body. The only body field read is `body.flow` in billing-session. Key-minted sessions (no amr) and cookie-less requests get 401 `email_code_required` before any Stripe call. Tests cover this, including body `lookup`/`key`/`email` set to another customer's values.
- **No email search for the Stripe customer.** `findPortalStripeSubscription` uses the stored sub id, else the stored customer id (lists that customer's subs and rejects a licence-key mismatch), else a `metadata['license_key']` search. The key is checked against `HIGH_ENTROPY_LICENSE_KEY_RE` first, so no query injection, and the match must have the same metadata email when one is set. When a customer id is stored, the final subscription must belong to it. No `customers?email=` call. Tests assert there is no `/v1/customers` call and no email subscription search.
- **Refund and resume act only on the session account's subscription.** Resume posts `cancel_at_period_end=false` only to the sub from the account's own anchors and checks Stripe's reply. Refund uses only that sub's `latest_invoice` (paid, amount > 0, under 14 days). A repeat request for the same invoice is deduped, there is a 3-per-day per-email limit, and a same-origin check runs on every route.
- **TR-83 no enumeration.** `/api/portal-login` now gives 200 with the same `otpSent:true` and message for known and unknown emails. It gives 503 only when the CRM is unreachable, and that does not depend on the email. `/api/verify-otp` failures give the same 400/401 text for both. Residual, already there before this change and not caused by it: before the CRM call, portal-login still searches Stripe customers by email for emails that are not locally active. That is a timing difference and it upserts a local account. TR-83 asks for the same status and text, and that is met. Worth an owner note for a later hardening pass.
- **Billing summary only after a valid code.** `billing` is built only when the code matches `/^\d{6}$/`. A 6-digit code can only pass through the CRM `verifyOtp` (the local fallback needs a high-entropy key), and only after `verifiedData` is set. A licence-key sign-in gets `billing: null` and makes no Stripe call (tested).

Other checks: Stripe API version 2024-06-20, so `invoices/upcoming` and `sub.current_period_end` are valid. `/api/support` behaviour is the same after the refactor. Cancel stays one click (TR-104). TR-83 parts 1 to 3 are all present. The aiTells finals AT3, AT6, AT10 and AT11 are used. No em-dashes in added lines. No price is hardcoded. Funnel param `?install=1` is kept.

Tests run by me:
- `node --check server.js`: pass. Both login.html inline scripts parse.
- `node --test tests/p1-3-portal-billing.test.mjs tests/p0-23-billing-session.test.mjs tests/p1-1-payment-grace.test.mjs`: 26/26 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46. The only fail is E20, which is Windows-only, so I ignored it.
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: 88 pass, 1 skip, 4 fail (T1-28, T2-32, T3-18, T4-09). All 4 are `:4173` dashboard connection-refused. This matches the known environment baseline.

## Issues

1. **(must fix) Other pages still tell people to click a button that no longer exists.** The cancel button is now "Cancel renewal" (login-AT10). Four pages still give the old label as the step to take, two of them inside FAQPage JSON-LD:
   - `website/faq/how-to-cancel-sweepr-deepblock.html:137`: `then click <strong>1-Click Cancel Auto-Renewal</strong>.` Change it to `then click <strong>Cancel renewal</strong>.` Make the same change in the JSON-LD `acceptedAnswer` text on line 52 (`then click 1-Click Cancel Auto-Renewal.` becomes `then click Cancel renewal.`) so the schema matches the visible text.
   - `website/faq/index.html:155` and its JSON-LD on line 52: `and click 1-Click Cancel Auto-Renewal.` becomes `and click Cancel renewal.`
   - `website/terms.html:218`: `via <strong>1-Click Cancel Auto-Renewal</strong> in the` becomes `via <strong>Cancel renewal</strong> in the`.
   - `website/refund.html:210`: `and click Cancel Auto-Renewal.` becomes `and click Cancel renewal.` Keep the `Online in 1 Click:` lead.
   
   Keep every "1 click" / "1-click" fact wording around these (TR-104). None of these pages is a protected winner, and the title, h1 and schema types do not change. After the edit, `grep -rn "Cancel Auto-Renewal" website` must print only refund.html's h2 "How to Cancel Auto-Renewal", which is a heading and not a button label, so leave it. Re-run `node scripts/technical-seo-audit.mjs`.

2. **(small) One old error line left in the resend handler.** `website/login.html` around line 735 says `'Failed to resend code. Please try again.'`. This is the only resend string that was not moved to the new voice. Change it to `'I could not send a new code. Please try again.'`.

Not issues (noted for the result/owner step): the refund dedupe list lives in memory and resets on restart (the per-email limit of 3 a day backs it up). Signing in can now wait on up to 3 Stripe calls at 4 s each when Stripe is slow, which is acceptable. The portal-login timing residual is described above.
