# P1-6 exec

Lane: /home/claude/wt/L1. Not committed.

## Files changed (1)
- `website/order.html` (+72 / -56)
  1. `#submitBtn` gets `aria-describedby="submitBtnSubline"`; label "Complete Secure Order" -> "Pay £29.99 today"; new `<p id="submitBtnSubline">` "Then £29.99/year. Cancel any time." under the button.
  2. New `payButtonLabel`, `RENEW_SUFFIX`, `applyPayButtonLabel()` above `setRenewalNote`; `setRenewalNote` now also sets the Pay label (`Pay ${todayFmt} today`) and sub-line (`Then ${renewFmt}<suffix> from <date>. Cancel any time.`). `#renewalNote` wording unchanged (P0-2).
  3. `selectPaymentLogoMethod`: card branch uses `payButtonLabel`; cardName label/input/col lines removed; wallet labels unchanged.
  4. Name On Card field removed (markup, draft save/restore/listeners, triggerCheckout validation, both create-subscription bodies, billing_details, Google Pay / PaymentRequest fallbacks, captureOrderLead and opt-in listener now `postLead(email)`). `#postcodeCol` -> `col-span-12 sm:col-span-6`. `grep cardName` = 0.
  5. `FRIENDLY_PAYMENT_ERRORS`, `GENERIC_PAYMENT_ERROR`, `friendlyPaymentError`, `paymentErrorCode` added above `showError`; `showError(msg, code)` adds `error_code` to `order_payment_error` (event name and other params unchanged). Wired into card confirm path, PaymentRequest confirm/3DS paths and `data.error` fallback.
  6. AT17 processing text, AT18 pre-charge fallbacks, AT19 unsafe-redirect text, AT20 form-loading text replaced as planned.

## Deviations
None. The TDZ concern did not occur: `selectedLogoMethod` is declared before any runtime call to `updateOrderUI`, so it stayed where it was (no console/page errors on load).

## Intro price check (P0-1 behaviour kept)
`setRenewalNote` gets `totalFormatted` (intro-aware) as today and `monthlyFmt` as renewal, so:
- `/order?plan=monthly` (new customer): "Pay £1.99 today" / "Then £4.99/month from 5 January 2027. Cancel any time."
- After `applyIntroFallback({introNotEligible:true})`: "Pay £4.99 today" / "Then £4.99/month from ...". restoreButtons() runs before applyIntroFallback, so the restored button gets the new label.
- Consent box still unticked on load; exit/intro modal untouched.

## Tests
- Inline script parse: 3/3 parsed.
- Leftover grep (cardName, Name On Card, Complete Secure Order, Processing Secure Payment, Blocked unsafe checkout, Unable to process payment, Unable to initiate card): 0. Only audit docs mention them elsewhere in the repo.
- Mapping unit check (/tmp/p16/map.js): 13/13 assertions pass (decline_code before code, all four end "You have not been charged.", validation_error passthrough, generic fallback, no em-dashes).
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 7 warnings (pre-existing, other pages).
- `node --test extension-fixes + security-20-pentest + trial-and-cmp`: 45/46 pass; the 1 fail is E20 (Windows-only, ignore per ROLES).
- Browser (Playwright + Chrome against lane server on :3816): /order, ?plan=annual, monthly, six_month, suite_annual all show the right "Pay £X today" equal to Total Today, sub-line matches the plan regex, no `#cardName`, Revolut Pay tab -> "CONTINUE WITH REVOLUT PAY", back to card -> Pay label; no page errors. Intro fallback check passes. 0 fails.
- Test side effects: `git checkout -- data/` done; no extension/_metadata created.

## Owner steps (verification, not blockers)
- Stripe test mode: cards 4000000000009995, 4000000000000069, 4000000000000127, 4000000000000002 on /order; confirm each plain message and `error_code` in GA4 DebugView.
- GA4/CRM annotation: "order_payment_error: error_message values now plain-English; new error_code param; Name On Card field removed from /order".
