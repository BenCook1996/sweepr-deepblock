# P0-18 review 1

Verdict: APPROVED (phase 1 complete; phase 2 deletion is time-gated, so status = partial).

Diff checked: `website/order.html` only (+28/-23), matches plan steps 1-6 exactly.

## Findings against the audit (order)
- Flow (modal after 90 s idle / cursor leaves window): fixed. Triggers are not started, the activity listeners are not registered, `resetInactivityTimer` and `showDiscountModal` are both gated by `ENABLE_INTRO_MODAL = false`. Verified in Chromium: mouseleave(clientY -1), scroll and `showDiscountModal(true)` leave `#discountModal` hidden.
- Cognitive Bias ("Special Introductory Offer" / "Regular £4.99" framing): the modal never shows; the banner rewrite to "Special Introductory Offer - 1st Month for ..." is deleted (0 matches). `?offer=intro` now renders the same banner as `/order`.
- Error Prevention (silent switch to Monthly): fixed. `activateDiscountOffer` returns unless already on Monthly; `/order?plan=annual` + `activateDiscountOffer()` stays annual. The stale-draft clause that could flip an Annual draft to Monthly is removed; reload after Monthly->Annual stays Annual.
- Lifecycle "Plan switch modal ..." (modal half): closed at runtime.

## Guardrails
- TR-86: `?plan=` values and preselection chain unchanged; `begin_checkout` name/params unchanged (count 1 = HEAD); modal code kept behind a disabled flag. OK.
- TR-88: `order_plan_switched` keeps its name, gains `source: 'tab'`; verified fired with source=tab on a tab click. Only caller of `selectCheckoutPlan` is the 4 tabs. OK.
- Action guardrail "Keep ?offer=intro as a direct monthly-intro selection": `/order?offer=intro` and `?offer=intro&plan=annual` -> Monthly + intro + discount row visible (same as before). OK.
- TR-92/TR-93: server.js and links untouched. `applyDiscount: isDiscountApplied && selectedPlan === 'monthly'` still 4. P0-1 regression: `/order?plan=monthly` still applies the intro.
- `window.activateDiscountOffer` still defined for T5-04.3; its precondition (Monthly tab clicked last) still reveals the discount row.
- No user-facing copy added; no em-dashes in added lines; no sitemap/IndexNow/noindex changes; no protected winner touched.

## Tests (re-run by reviewer)
- Inline JS syntax: 3/3 scripts parse.
- `node --test` extension-fixes/security-20-pentest/trial-and-cmp: 45/46 (E20 Windows-only, ignored).
- schema-pricing-parity: 0 errors (13 pre-existing warnings). technical-seo-audit: PASS 100%.
- e2e tiers 1-4: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (+1 skip). Failures are the :4173 dashboard (environment) and T2-20 `/login` tap target on /order (pre-existing, seen in P0-1). No new failures.
- Chromium behaviour script (9 scenarios): all as expected, 0 page errors.

## Issues
None blocking.

## Owner steps
1. One billing cycle after deploy: delete the dark code (`#discountModal` markup incl. "Boost Browser Speed Now" mock and blur orbs, its CSS and laptop-* rules after grep, timer/exit-intent functions, `showDiscountModal`, `closeDiscountModal`, the flag, the modal lines in `updateOrderUI`), keeping `activateDiscountOffer` or updating T5-04.3 at the same time.
2. Deploy day: dated GA4/CRM annotation "order_plan_switched now carries source=tab; exit-intent/inactivity intro modal disabled", same day as the P0-1 TR-86 annotation.
