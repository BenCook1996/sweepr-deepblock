# P2-7 exec notes

Lane: /home/claude/wt/L1 (base bcf15ca). Not committed.

## Files changed (1)
- `website/order.html`: 94 insertions, 152 deletions. All 11 plan steps applied as written, with no changes to the plan:
  1. Removed the Google Pay iframe crop/clip CSS. Added the `#moreWaysToPay` summary marker CSS.
  2. Plan tabs are now `grid-cols-2 sm:grid-cols-4` with `role="group" aria-label="Choose a plan"` and `aria-pressed`. Each label shows its price (Annual £29.99/year, 6 months £19.99/6 months, Monthly £1.99, then £4.99/mo, Complete Suite £89.99/year). Button ids, onclick and classes are unchanged.
  3. `updateOrderUI` builds the tab labels from server pricing through `tabLabel()` and keeps `aria-pressed` in sync. Monthly drops the intro price when `introUsedBefore` is set.
  4. The summary is open by default below lg. Toggle has `aria-expanded="true"` and `aria-controls`. Labels: "Order summary", "Hide the summary", and "Show what is included" (AT21).
  5. Wallet row: "Pay with a wallet" (AT10). PayPal now has a plain text label. The Google Pay and Apple Pay slots start hidden. The hand-drawn `#expressGPayBtn` and `#expressApplePayBtn` fallbacks were deleted. `#walletTermsNote` text is unchanged and now sits below the grid.
  6. Card selector keeps the Visa, Mastercard and Amex marks and adds the word "Card". The "stripe" text logo is deleted. Revolut Pay and Amazon Pay now sit in a `<details id="moreWaysToPay">` with plain-text names. The `data-logo-method` values are unchanged.
  7. `selectPaymentLogoMethod` adds `w-full` and sets `aria-pressed`. It also opens the disclosure when a non-card method is selected.
  8. New `walletReady`, `refreshExpressRow()` and `markWalletReady()`. `applyGeoPaymentLayout()` now calls `refreshExpressRow()`. The grid uses 1, 2 or 3 columns to match the number of wallets that rendered.
  9. Google Pay: after Google's official `createButton` is appended, `markWalletReady('google_pay')` runs.
  10. Apple Pay: when `canMakePayment().applePay` is true, the Stripe PaymentRequestButton is created, the slot is marked ready and the button is mounted. In a try/catch, a mount error hides the slot again.
  11. Removed the dead `expressGPayBtn` references from `triggerCheckout()`.

Earlier behaviours checked in a headless browser: the Pay button still reads "Pay £29.99 today" (P1-6), `#marketingOptIn` loads unticked (P0-2), and the Monthly tab shows £1.99 then £4.99 (P0-1). The P0-18 modal, the renewal note and error mapping code were not touched.

## Tests
1. Inline script parse: ok (3 scripts).
2. Class presence in the static Tailwind CSS: all 28 tokens present (plan list plus `text-xs`, `sm:text-base`).
3. Leftover greps: all 0.
4. Positive greps: `moreWaysToPay` = 1, `grid grid-cols-2 sm:grid-cols-4` = 1, planTabAnnual + bg-emerald-700 match.
5. `node --test extension-fixes, security-20-pentest, trial-and-cmp`: 45/46 pass. The one failure is E20 (Windows-only). It fails the same way on the baseline.
6. `technical-seo-audit`: PASS. `schema-pricing-parity-audit`: 0 errors, 7 warnings, the same as the baseline.
7. `e2e-seo-master --tier=1,2,3,4`: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (1 skipped). The failing set matches the baseline (throwaway worktree /tmp/base-P2-7, now removed): T1-28, T2-20, T2-32, T3-18 and T4-09, all :4173 dashboard or menu-viewport tests unrelated to /order. T2 planTabAnnual and T4-13 tab contrast pass.
8. `e2e-tier5-adversarial` T5-03.4 (Revolut inside the closed `<details>`, summary toggle, overflow): PASS.
   Extra headless check (Chrome, external requests blocked so no wallets load):
   - 390x844: tab grid has 2 columns, summary visible on load, "More ways to pay" closed, only the PayPal slot shows (grid-cols-1), overflow 0, no page errors.
   - Summary toggle collapses it, with aria-expanded=false and "Show what is included".
   - Amazon Pay selects with "CONTINUE WITH AMAZON PAY" and the aria-pressed values are correct.
   - Simulated `markWalletReady('google_pay')` gives grid-cols-2, then apple_pay gives grid-cols-3.
   - 1280px: 4 columns.
9. Cleanup: `git checkout -- data/` and `rm -rf extension/_metadata` done. Only `website/order.html` is modified.

## Note for reviewer (pre-existing, not changed)
`#walletTermsNote` renders at 16px, not 12px. The site-wide `main p[class]` readability rule in style.css overrides `text-xs`. It rendered the same way before this change (same `<p>` and classes), so it is left alone.

## Owner steps
Test on real devices in Stripe test mode before deploying:
- Apple Pay in Safari, which needs the domain verified in Stripe as it does today.
- Google Pay in Chrome with a saved card.
- A browser with no wallet, where only PayPal should show.

Optionally, add official Revolut Pay and Amazon Pay logos from their brand kits.
