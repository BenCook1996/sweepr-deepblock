# P0-1 exec notes (EXECUTOR)

Worktree: /home/claude/wt/L1 (base 471d209). Not committed.

## Files changed (3)
- `server.js`: 3 edits. (1) `getOrCreateIntroCoupon` final catch: one GET retry, GBP-only fallback to `STRIPE_COUPON`, otherwise `console.error` and return `''` (not cached). (2) After the unchanged `eligibleForIntroDiscount` block: 409 `{error, introNotEligible:true}` when `applyDiscount && !eligibleForIntroDiscount` (before any upsert/Stripe call). (3) After `introCouponId`: 409 `{error, introUnavailable:true}` with logged error when an eligible monthly intro has no coupon id.
- `website/order.html`: 10 edits. `introUsedBefore` state; `isDiscountApplied = true` in the `?plan=monthly` URL branch; same in `selectCheckoutPlan('monthly')` unless `introUsedBefore`; `showDiscountModal` guard; `isIntroFallback` / `applyIntroFallback` helpers above `showError`; `#introPriceNote` (role=status, aria-live=polite) above `#submitBtn`; 409 handling at all 4 `/api/create-subscription` call sites (Google Pay, PaymentRequest wallet with `ev.complete('fail')`, card Case A and Case B with `restoreButtons()`).
- `website/pricing.html`: 3 copy edits (card qualifier "for new customers", card paragraph, Monthly FAQ answer), exactly as in the plan.

## Deviations from plan
None.

## Test results
- `node --check server.js`: pass.
- order.html inline scripts syntax check: 3 scripts, 0 errors.
- TR-93 link count (`/order?plan=` across website + nav.js): before = after (annual 104, monthly 92, six_month 91, suite_annual 98). Identical.
- Greps: `return STRIPE_COUPON;` only remains as the GBP-guarded line; `isIntroFallback(` = 5 (1 def + 4 call sites); old pricing strings = 0; em-dashes in added lines = 0.
- `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (pre-existing £19/£99/£217 comparison prices on /pricing and /vs/total-adblock; not touched).
- `node scripts/technical-seo-audit.mjs`: PASS (100% compliance).
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail = E20 (`spawnSync powershell ENOENT`, Windows-only, ignored per ROLES.md).
- Local Stripe smoke: skipped (plan step 6; no test-mode keys here, must not hit live Stripe).

## Owner steps left (from plan)
Stripe TEST-mode verification across GBP/USD/EUR/CAD/AUD/JPY incl. forced coupon failure and a returning-customer email; GA4 + CRM dated annotation "begin_checkout value for plan=monthly drops from 4.99 to 1.99 (P0-1)" on deploy day.

## Iteration 1 (fixes for review-1.md)
Only website/order.html changed in this round.
1. Stale price note: `selectCheckoutPlan(plan)` now calls new `hideIntroPriceNote()` when `plan !== 'monthly'` (adds `hidden` back and clears text). Returning to Monthly leaves it hidden; the terms label already states the full price.
2. Sticky `introUsedBefore`: new `resetIntroAfterEmailEdit()` bound to `input` and `change` on `#email`. If `introUsedBefore` is true it resets it to false, hides the note, and if `selectedPlan === 'monthly'` sets `isDiscountApplied = true` and calls `updateOrderUI()`. Server still enforces one intro per email. No new analytics event.
3. Live region: `applyIntroFallback()` now clears the text and removes `hidden` first, then sets the message (and scrolls) in a `setTimeout(..., 50)` so the change happens while the region is in the accessibility tree.
Tests: order.html inline JS scripts 3/3 parse (the 4th inline block is JSON-LD, not JS); technical-seo-audit PASS 100%; schema-pricing-parity 0 errors, 13 pre-existing warnings; no em-dashes in added lines; no data/ side effects (git status: server.js, website/order.html, website/pricing.html only). Not committed.
Owner note (from review advisory): the `introNotEligible` 409 reveals whether an email has used the intro before (light enumeration); accepted under TR-95, route rate-limited 15/min/IP. refund.html:219 intro copy lacks a "new customers" qualifier; left for the pricing-copy action.
