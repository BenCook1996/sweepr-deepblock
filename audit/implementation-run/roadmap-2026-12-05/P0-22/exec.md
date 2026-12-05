# P0-22 exec notes

## Files changed (1)
- `server.js` (+37 / -10), all as in plan.md:
  1. New helpers `getInvoiceAmountPaidMinor(sub)` and `minorToMajorAmount(minor, currency)` above `renderCheckoutSuccessPage`.
  2. `renderCheckoutSuccessPage(acc, isCancelled, paidInvoice = null)`: key fallback sentence removed from the key slot (`licenseKey = escapeHtml(rawKey)`); currency prefers the invoice currency; purchase value = `paidInvoice.amountPaidMinor` with the plan list price only as fallback. gtag `purchase` call (event name, transaction_id, currency, items) unchanged.
  3. Key card: Copy row (with `#licenseKeyText`) only rendered when a real key exists; Copy button now `type="button"`, `aria-live="polite"`, awaits `navigator.clipboard.writeText` and shows "Copied" on success or "Select and copy the key above" on failure. No key: paragraph "Your key is on its way to your email. If it is not there in a few minutes, email support@sweeprdeepblock.com." (mailto link).
  4. GET `/checkout/success`: builds `paidInvoice` from `sub.latest_invoice.amount_paid` after the ownership check, passes `amountCents` to the CRM sync (undefined keeps the old default), and passes `paidInvoice` to the renderer. `/checkout/cancel` unchanged.
  5. Confirm-subscription route: `chargedMinorAmount` = invoice amount_paid (fallback `totalAmount || 5999`) now feeds CRM `amountCents` and `conversionValue` (via `minorToMajorAmount`, JPY-safe). `purchase_completed` event and other fields unchanged.

## Deviations
None.

## Tests
- `node --check server.js`: pass.
- Greps: "Check your confirmation email" 0, "Copied ✓" 0, `renderCheckoutSuccessPage(acc, false, paidInvoice)` 1, helper present.
- Local server: `/checkout/cancel` 200, `/checkout/success?session_id=test` 302 (unchanged).
- Isolated render check (vm, stubbed escapeHtml/buildLocalizedPricing): monthly with amount_paid 499 -> value 4.99; 199 -> 1.99; no invoice -> 1.99 (old fallback); no key -> no Copy button, no `#licenseKeyText`, fallback paragraph shown; helper returns null when latest_invoice is not expanded; minorToMajorAmount(290,'jpy') = 290.
- `node --test extension-fixes / security-20-pentest / trial-and-cmp`: 45/46 pass; 1 fail = E20 (Windows-only, ignored per ROLES).
- `technical-seo-audit.mjs`: PASS. `schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (pricing/vs pages, not touched).
- e2e tiers 1-4: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (1 skip, LIVE_PROD_CHECK). All failures unrelated: T1-28, T2-32, T3-18, T4-09 need the :4173 audit dashboard (fetch failed, not running here); T2-20 is a /order mobile tap target on the `/login` link in website/order.html, which this action does not touch.
- Side effects cleaned (`git checkout -- data/`, `rm -rf extension/_metadata`). Not committed.

## Owner steps (unchanged from plan)
Stripe test-mode £1.99 and £4.99 monthly purchases (plus one annual) verified in GA4 DebugView and CRM; no-key and blocked-clipboard checks; GA4 + CRM annotation on deploy day (TR-139).
