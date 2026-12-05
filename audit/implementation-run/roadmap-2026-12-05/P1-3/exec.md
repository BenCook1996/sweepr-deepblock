# P1-3 exec notes

Lane: /home/claude/wt/L2 (base 22c387a). Not committed. No git stash used.

## Files changed (3)

- `server.js` (+~370 net): plan A1-A7.
  - A1 helpers: `PORTAL_*` constants, `formatPortalAmount`, `portalPlanFromStripeSub`, `portalStripeCustomerOf`, `findPortalStripeSubscription`, `buildPortalBillingSummary`, `resolveOtpSessionAccount` (inserted before `timingSafeStringMatch`).
  - A2 `submitSupportTicket` after `requestSweeprCrm`; `/api/support` now calls it (same statuses/bodies).
  - A3 `/api/portal-login` TR-83 generic reply (200 + same message for known/unknown; 503 only on CRM outage).
  - A4 `/api/verify-otp` returns `billing` only for a 6-digit-code sign-in (the amr:'otp' session).
  - A5 `/api/portal/billing-session` uses `resolveOtpSessionAccount`; new `{flow:'switch_plan'}` branch opens Stripe `subscription_update`; default card flow unchanged.
  - A6 new `/api/portal/refund-request`; A7 new `/api/portal/resume`.
- `website/login.html`: plan B1-B16 (6 HTML edits, script edits incl. 4 "Send me a new code" label swaps, new plan summary, Switch plan / Request refund / Resume auto-renew, device Remove confirm, TR-83 copy, no-network "I already have a code", auto-submit on 6th digit, ?switched=1 message).
- `tests/p1-3-portal-billing.test.mjs` (new, 12 tests).

## Deviations from the plan (security brief from the orchestrator)

1. `findPortalStripeSubscription` now uses the same anchors and order as P0-23's card flow: stored subscription id, else the stored customer id (lists that customer's subscriptions, rejects a licence-key mismatch), else the licence-key search with email check. When a customer id is stored, the found subscription must belong to it (checked on the key-search match and on the final fetched subscription). Never a bare email search. Added helper `portalStripeCustomerOf`. Reason: brief says "resolve the Stripe customer the same way P0-23 does"; the plan skipped the stored-customer anchor.
2. Tests go beyond the plan: every new/changed endpoint (refund-request, resume, billing-session switch flow) is tested with (a) no cookie + key/lookup/email in the body and (b) a key-minted session (no amr); all give 401 `email_code_required` with zero Stripe calls and no ticket. OTP-session calls send another customer's key/lookup in the body and assert they are ignored (ticket/subscription/customer are the session account's). Every Stripe-touching test asserts no `/v1/customers` call and no email-based subscription search.
3. Billing-session comment updated (it said the shared resolver was deliberately not used; it now notes the OTP-only resolver is shared with refund/resume).
4. pageshow handler reset formatted over multiple lines (same behaviour).
5. Left as is (not in plan): the hidden placeholder text `ACTIVE PRO` in the initial `#subStatusBadge` markup; it is always overwritten by `setStatusBadge` before `#portalResult` is shown. `/api/portal/cancel` (P0-3) is unchanged per plan and still accepts lookup+key; it is not a new or changed endpoint.

## Test results

1. `node --check server.js`: pass.
2. login.html inline scripts parse: ok (2 scripts).
3. `node --test tests/p1-3-portal-billing.test.mjs tests/p0-23-billing-session.test.mjs tests/p1-1-payment-grace.test.mjs`: 26/26 pass (P1-3 12/12).
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail (E20, Windows-only, ignored per ROLES).
5. `node scripts/technical-seo-audit.mjs`: PASS.
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: 93 tests, 88 pass, 1 skip (T4-15 live gate), 4 fail (T1-28, T2-32, T3-18, T4-09: all :4173 dashboard, connection refused; same environment baseline recorded in P0-23 exec/review).
7. Leftover grep (`1-Click Cancel Auto-Renewal`, `No account found for this email`, `Already have a 6-digit code`, `Resend code"`, `A fresh 6-digit`, `Didn't receive`): no hits.
8. Em-dashes in added lines: 0.
9. `git checkout -- data/ && rm -rf extension/_metadata`: done (no data/ changes were left).

## Owner steps (unchanged from plan)

Turn on plan switching in the Stripe Customer Portal (test then live); manual TR-83 OTP run with a paying and a non-existent email; Stripe test-mode run of summary/cancel/resume/refund; confirm whether renewals are refundable from the portal.

## Iteration 1 (fixes for review-1)

1. Old button label "1-Click Cancel Auto-Renewal" / "Cancel Auto-Renewal" replaced with "Cancel renewal" (the new login.html label, AT10) on 4 pages, 6 spots:
   - `website/faq/how-to-cancel-sweepr-deepblock.html`: visible `<strong>` step and the FAQPage JSON-LD acceptedAnswer (both now "then click Cancel renewal.").
   - `website/faq/index.html`: visible answer and FAQPage JSON-LD (both "and click Cancel renewal.").
   - `website/terms.html`: "via <strong>Cancel renewal</strong> in the Customer Portal".
   - `website/refund.html`: "and click Cancel renewal." with the "Online in 1 Click:" lead kept (TR-104 "1-click cancel at /login" fact intact; the "1-Click Cancel" card h2 and meta "1-click" wording also untouched).
   - Checked by script: the JSON-LD answer sentence matches the visible text on both FAQ pages. Titles, h1s and schema types unchanged. `grep -rn "Cancel Auto-Renewal" website` now shows only refund.html's h2 "2. How to Cancel Auto-Renewal" (a heading, left as instructed).
2. `website/login.html` resend handler fallback: 'Failed to resend code. Please try again.' -> 'I could not send a new code. Please try again.'

Tests: `node scripts/technical-seo-audit.mjs` PASS; `node --test tests/p1-3-portal-billing.test.mjs` 12/12 pass; login.html inline scripts parse. Not committed.
