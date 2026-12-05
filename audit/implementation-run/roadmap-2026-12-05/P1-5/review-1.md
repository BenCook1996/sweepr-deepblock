# P1-5 review 1 (independent critic)

Verdict: **APPROVED** (status partial: owner steps remain).

## What I checked
- Diff: server.js only (+110/-5). Helpers above renderCheckoutSuccessPage, new `billing` param, receipt + Suite blocks between key card and CTA grid, h1/intro/unlocked heading (AT2/AT3/AT5 finals), route passes `buildSuccessBillingFacts(sub)`.
- Every receipt figure traced to its source:
  - "You paid X today": `latest_invoice.amount_paid` via existing `getInvoiceAmountPaidMinor` (TR-139 source); shown only when > 0.
  - Renewal date: `sub.current_period_end` (top-level under Stripe-Version 2024-06-20, server.js:411).
  - Renewal price: sum of `items.data[].price.unit_amount * quantity`; subscriptions are created with `price_data` at the full plan price and the intro coupon is `duration: 'once'`, so this is the true renewal amount.
  - Interval: `price.recurring.interval/interval_count`, mapped to fixed strings only.
  - Fallback (no Stripe fetch, or any field missing): the AT3 critic-approved per-plan line from `localizedPurchasePricing`, with no paid line and no date. Verified for GBP annual/monthly and JPY monthly (¥880).
  - 14-day refund + support email and /login auto-renew: existing site facts.
- Escaping: amount strings, date and unknown-currency text pass through `escapeHtml`; `planLabel`, `email`/`realEmail` were already escaped; interval text is from literals and a Number. Hostile Stripe values (`<svg/onload=1>` currency, `<img>` price currency, `<i>` interval) render escaped or fall back. Suite link hrefs are https-regex-validated then escaped.
- TR-139/TR-140: head and every `<script>` block are byte-identical to HEAD output (throwaway worktree, no git stash) for monthly, annual, six_month and suite_annual inputs. `purchase` event, value, currency, transaction_id, GA4 tag untouched.
- No-key branch: h1 "Payment received.", P0-22 fallback paragraph kept, no Copy button. Placeholder `customer@sweeprdeepblock.com` never shown. div/p/h2/a balanced. No em-dash in new copy. Only existing Tailwind classes used.
- Executor deviation (no default VPN/Cleaner URLs; links only from env) accepted: it follows hard rule 1 better than guessing site roots, and the copy stays true with or without links.

## Tests (run by me)
- `node --check server.js`: OK.
- Own render harness vs HEAD: all assertions pass (one harness assertion initially failed because my test key did not match the key regex; re-run with a valid key confirmed escaped email in intro and Suite line).
- `node --test` 3 suites: 45 pass, 1 fail (E20, Windows-only, ignored).
- technical-seo-audit: PASS 100%. schema-pricing-parity: 0 errors, 7 pre-existing warnings.
- Local server: /checkout/success?session_id=test 302 to /order?error=payment_incomplete; /checkout/cancel 200.
- Grep: "You're Activated!" and "Unlocked on your account" 0 hits.

## Non-blocking notes (no change required)
1. If Stripe-Version is ever moved to 2025-03-31+ (current_period_end moves onto items), the date line silently falls back to the per-plan line. Still truthful. In that state a cancelled-at-period-end sub would also show the per-plan "Renews at" line; unreachable today.
2. Renewal price ignores attached discounts. Correct for the `once` intro coupon; only wrong if the owner's GBP `STRIPE_COUPON` fallback is not `duration: once`.
3. "I have also sent it to (email)" is the AT3 critic final; the email is sent by the external CRM, not code in this repo. Folded into owner step 1.
