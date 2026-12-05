# P2-7 review 1

Verdict: APPROVED (no blocking issues; 4 non-blocking notes below).

Scope checked: `git -C /home/claude/wt/L1 diff` (only `website/order.html`), plan.md, exec.md, audit finding (pages/order.json: Law of Similarity, Working Memory, responsive mobile tabs, Front-Load Information, Choice Overload part), TR-88/TR-90 guardrails, house style, accessibility, regressions.

## Finding closed on target
- Hand-drawn marks gone: Google letter spans, "stripe" text SVG, Revolut "R" SVG, "amazon pay" text SVG, fake PayPal wordmark and the hand-drawn Apple Pay button are all removed (leftover greps = 0). The Google Pay iframe crop/clip CSS is gone, so Google's button renders unaltered.
- Plan tabs: 2x2 below sm, 4 across at sm+, each with a price, `aria-pressed` kept in sync.
- Summary open by default below lg, toggle has `aria-expanded="true"` + `aria-controls`; AT10 and AT21 finals used.
- Revolut Pay and Amazon Pay sit in a "More ways to pay" `<details>`; it auto-opens when one is selected.

## Payment methods, end to end (code trace + headless simulation with stubbed Google/Stripe)
- Card: `selectPaymentLogoMethod('card')` shows card fields, submit reads "Pay $35.99 today" (US) and `triggerCheckout('card')` path unchanged.
- PayPal: same `#paypalBtn` / `triggerCheckout('paypal')`; disable/restore in `triggerCheckout` still works after removing the dead `expressGPayBtn` refs.
- Google Pay: `isReadyToPay` false -> slot stays hidden; true -> Google's own `createButton` output is appended and `markWalletReady('google_pay')` shows the slot (grid 2 cols). Clicking it still goes through `handleGooglePayClick` (PR `show()` when ready, else `loadPaymentData` -> create-subscription -> confirm).
- Apple Pay: `canMakePayment()` without `applePay` -> hidden; `elements.create`/`mount` throwing -> hidden again; success -> Stripe PaymentRequestButton mounted in a visible slot (grid 3 cols). `paymentmethod` handler unchanged.
- Revolut Pay / Amazon Pay: "CONTINUE WITH REVOLUT PAY" / "CONTINUE WITH AMAZON PAY", card fields hidden, `aria-pressed` correct, `payment_method: selectedLogoMethod` still posted.
- With no wallets only PayPal shows (grid-cols-1), no empty boxes, overflow 0.

## Earlier actions intact
- P0-1: Monthly tab reads "£1.99, then £4.99/mo" (drops intro when `introUsedBefore`); `?plan=monthly` and intro links still set `isDiscountApplied`; DE monthly shows "Pay €1.99 today".
- P0-2: `#marketingOptIn` loads unticked in every run; `#walletTermsNote` text unchanged; no auto-tick code added.
- P0-18: `ENABLE_INTRO_MODAL = false` untouched; `selectCheckoutPlan` / `order_plan_switched` untouched.
- P0-31: no "Most Popular" on /order; draft-resume `?plan=` handling untouched.
- P1-6: Pay label and renewal note correct in GBP/USD/EUR/JPY/CHF/NZD.

## Non-GBP plan tabs (headless, ?country=)
US $35.99 / $23.99 / $1.99, then $5.99/mo / $109.99; DE €34.99 / €22.99 / €1.99, then €5.99/mo / €99.99; JP ¥5,480 / ¥3,680 / ¥290, then ¥880/mo / ¥8,220; CH CHF 32.99 / 21.99 / 1.99, then 5.49/mo / 49.49; NZ NZ$59.99 / 39.99 / 2.99, then 9.99/mo / 89.99. All match `/api/checkout-config` server pricing; no £ in tabs; no overflow at 360/390px.

## Tests (run by reviewer)
- Inline script parse: ok (3).
- `node --test` extension-fixes, security-20-pentest, trial-and-cmp: 45/46 (E20 Windows-only, as baseline).
- technical-seo-audit PASS; schema-pricing-parity 0 errors / 7 warnings (baseline).
- e2e-seo-master tiers 1-4: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (1 skipped). Failures T1-28, T2-20, T2-32, T3-18, T4-09 are the :4173 dashboard / menu-viewport set, same as baseline.
- tier5 T5-03.4 pass; T5-04.1/.2 pass. T5-04.3 fails, but identically on a baseline throwaway worktree (static £ in the hidden savings row on the Suite plan); pre-existing, not caused by this change.

## Non-blocking notes (no change required for this action)
1. `resetIntroAfterEmailEdit()` only calls `updateOrderUI()` when Monthly is selected, so if a returning email is edited while on another plan the Monthly tab keeps "£4.99/mo" until the next plan click. It shows the higher price, never a wrong lower one.
2. Apple Pay slot is shown before `mount()` (as planned, so Stripe measures a visible box). If Stripe failed asynchronously after a successful `canMakePayment().applePay`, an empty slot could remain; real-device test in the owner step covers this.
3. `#walletTermsNote` names Google Pay and Apple Pay even when only PayPal is shown (P0-2 text, kept on purpose).
4. Static tab labels are £ until `/api/checkout-config` returns (same as every other price on the page).
