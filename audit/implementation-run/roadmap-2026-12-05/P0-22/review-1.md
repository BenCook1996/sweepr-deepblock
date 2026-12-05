# P0-22 review 1

Verdict: APPROVED

Scope checked: `git -C /home/claude/wt/L1 diff` (server.js only, +37/-10), plan.md, exec.md, action P0-22, TR-139, pages/ssr__checkout-success.json.

## Finding-by-finding
1. Visibility of System Status (Copy sets "Copied ✓" even on failure): fixed. Button awaits `navigator.clipboard.writeText`, shows "Copied" only on success, "Select and copy the key above" on rejection or when `navigator.clipboard` is undefined (throws inside try). `type="button"`, `aria-live="polite"` added.
2. AT4 fallback sentence in key slot: fixed. `licenseKey = escapeHtml(rawKey)`; the key row (with `#licenseKeyText` and Copy) renders only when `rawKey`; otherwise the critic-approved final paragraph is shown verbatim with a mailto link. The extension content script (deepblock-content.js:355, 399) null-checks `#licenseKeyText`, so a missing element is safe, and it no longer tries to sync the fallback sentence as a key.
3. GA4 purchase value (privacyPricing): fixed. Both Stripe fetches (`/checkout/success` and confirm-subscription) already expand `latest_invoice.payment_intent.payment_method`, so `latest_invoice` is an object and `amount_paid` is read. Success page and the /order `conversionValue` now report the same charged amount, so the shared `transaction_id` is consistent. Plan list price is only a fallback.
4. TR-139 guardrails: event names `purchase` / `purchase_completed`, `transaction_id`, `currency` field and item shape unchanged. CRM `amountCents` now gets the charged amount (undefined still falls back to the existing 5999 default via `??`). Test-mode verification and GA4/CRM annotation correctly left as owner steps.
5. Protected winners / sitemap / noindex: not touched. #licenseKeyText id kept (regression-guard canary). SWEEPR_AUTO_ACTIVATE and localStorage writes unchanged. `/checkout/cancel` unchanged.

## Tests (run by reviewer)
- `node --check server.js`: pass.
- Independent vm render harness (real PRICING_BY_CURRENCY): amount_paid 499 -> 4.99, 199 -> 1.99, no invoice -> 1.99 fallback; no key -> no Copy button, no #licenseKeyText, fallback paragraph present; key -> Copy present, no "Copied ✓"; unexpanded invoice -> null; JPY 290 -> 290; cancel page renders.
- `node --test` extension-fixes / security-20-pentest / trial-and-cmp: 45/46 (E20 Windows-only).
- technical-seo-audit: PASS. schema-pricing-parity: 0 errors, 13 pre-existing warnings.
- e2e tiers 1-4: only T1-28, T2-32, T3-18, T4-09 (:4173 dashboard not running) and T2-20 fail. T2-20 also fails on the baseline (changes stashed), so it is pre-existing.

## Non-blocking notes
- Nit: on wide screens the key sits to the left of the button, so "above" in the failure text is slightly off; it is the action's own wording, left as is.
- A 100%-off invoice would report value 0 on the success page while order.html falls back to 29.99 for a non-positive value. No such coupon exists in the code (intro coupon is amount_off to £1.99), so not raised.

## Incident (reviewer)
While re-running T2 on a stashed baseline, `git stash` / `git stash pop` raced with lane L5 (worktrees share one stash stack): L5's P1-16 solutions edits briefly landed in L1 and this lane's server.js diff in L5. Recovered from the dangling stash commit 0f85cb9; L1 now holds only the original P0-22 server.js diff (verified +37/-10, node --check and render harness re-run). L5 had already restored its own 36 solutions files. Reviewers should not use `git stash` in lanes.
