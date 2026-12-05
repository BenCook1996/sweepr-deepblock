# P0-1 review 2 (REVIEWER)

Verdict: APPROVED.

## Round-1 issues, verified in website/order.html (not from notes)
1. Stale price note after plan switch: FIXED. `selectCheckoutPlan(plan)` calls `hideIntroPriceNote()` when `plan !== 'monthly'` (adds `hidden`, clears text). The only other plan setters are the initial ?plan= parse (runs before any 409) and the discount modal accept (switches to monthly; modal is blocked when `introUsedBefore`).
2. Sticky `introUsedBefore` after email edit: FIXED. `resetIntroAfterEmailEdit()` is bound to `input` and `change` on `#email`; resets the flag, hides the note, and on Monthly sets `isDiscountApplied = true` and calls `updateOrderUI()`. No new analytics event. Server still enforces one intro per email.
3. Live region announcement: FIXED. `applyIntroFallback()` clears text and removes `hidden` first, then sets the message in `setTimeout(..., 50)`.

## Re-run tests (by me)
- `node --check server.js` OK; order.html inline JS 3/3 parse.
- technical-seo-audit PASS 100%; schema-pricing-parity 0 errors (13 pre-existing warnings).
- node --test: 46 tests, 45 pass, 1 fail = E20 (Windows-only, ignored per ROLES.md).
- No em-dashes in added lines; no data/ side effects; diff still limited to server.js, website/order.html, website/pricing.html.

## Nits (non-blocking)
- If the buyer switches away from Monthly within 50 ms of a 409, the timeout writes text into the hidden note. Invisible and harmless.
- An `introUnavailable` (non-GBP coupon failure) note is not cleared by an email edit, only by a plan switch. Message is still true, so fine.

## Owner steps remaining
Stripe test-mode runs (new email gets £1.99, email in usedIntroDiscountEmails gets £4.99 with the note, forced coupon failure in a non-GBP currency returns introUnavailable); GA4/CRM annotation on deploy day for begin_checkout value 4.99 -> 1.99. Advisory: introNotEligible 409 reveals prior intro use (rate-limited 15/min/IP); refund.html:219 intro copy lacks "new customers" qualifier (pricing-copy action).
