# P0-18 exec notes

Lane: /home/claude/wt/L1. Not committed.

## Files changed
- `website/order.html` (1 file; +28 / -23 lines). No other files.

Edits, all as planned:
1. Added `const ENABLE_INTRO_MODAL = false;` with the P0-18 comment above `let discountModalShown`.
2. Init: `startInactivityTimer(); setupExitIntent();` wrapped in `if (ENABLE_INTRO_MODAL) { ... }`.
3. Section 5 comment renamed; `resetInactivityTimer` guard now starts `ENABLE_INTRO_MODAL &&`; the mousemove/keydown/scroll/touchstart listener registration wrapped in `if (ENABLE_INTRO_MODAL)`; `showDiscountModal` now returns first when the flag is off.
4. `activateDiscountOffer` replaced: closes modal, returns unless `selectedPlan === 'monthly'` and `!introUsedBefore`, then sets `isDiscountApplied`, `updateOrderUI()`, saves draft. No plan switch, no banner rewrite, no scroll. Still on `window` (T5-04.3 uses it).
5. Init branch: `introLink` (offer=intro, discount=1, intro=1, plan=intro) now directly selects Monthly with `isDiscountApplied = true`; the `restoredDraft.isDiscountApplied` clause removed. Rest of the `?plan=` chain unchanged.
6. `order_plan_switched` gains `source: 'tab'` (event name, plan, value, currency kept). Only caller of `selectCheckoutPlan` is the 4 tab buttons (grep confirmed), so no second argument needed.

Modal markup, modal CSS, `updateOrderUI` modal element lines, `begin_checkout`, consent and banner copy untouched.

## Deviations
None. (The inline-script syntax check skips the one JSON-LD block, which is not JS.)

## Test results
- Inline JS syntax: 3/3 JS scripts parse (exit 0).
- Greps: `ENABLE_INTRO_MODAL = false` = 1; `selectedPlan = 'monthly'` only at the introLink and `p === 'monthly'` branches; "Special Introductory Offer -" = 0; `source: 'tab'` = 1; `begin_checkout` count 1 = HEAD 1; `applyDiscount: isDiscountApplied && selectedPlan === 'monthly'` = 4; no em-dashes in added lines.
- Browser behaviour (Playwright + Chrome against local server on :18418), 9/9 pass: exit-intent mouseleave leaves `#discountModal` hidden; `showDiscountModal(true)` is a no-op; default plan annual; `/order?plan=annual` + `activateDiscountOffer()` stays annual; `/order?offer=intro` selects Monthly with intro, `#discountSummaryRow` visible, `#bannerTitle` same as `/order`; `/order?plan=monthly` still applies intro (P0-1); tab click fires `order_plan_switched` with `source:'tab'`.
- `node --test` extension-fixes / security-20-pentest / trial-and-cmp: 46 tests, 45 pass, 1 fail = E20 (Windows-only, ignored).
- schema-pricing-parity: 0 errors, 13 pre-existing warnings. technical-seo-audit: PASS 100%.
- e2e-seo-master tiers 1-4: T1 26/28, T2 30/32, T3 17/18, T4 13/15 (1 skipped). Failures: T1-28, T2-32, T3-18, T4-09 need the :4173 dashboard (environment); T2-20 (`a:/login` tap target on /order) pre-existing per P0-1 notes; T1-10 is a LongTask timing on `/vs/total-adblock` (235 ms > 200 ms; page untouched, also seen by other lanes).
- T5-04 (tier5 adversarial): 2/3; T5-04.3 fails with the Suite tab GBP leak ("- £29.89", "Billed annually at £29.99/year"). Same failure on untouched HEAD (git stash run), so pre-existing and unrelated; the `activateDiscountOffer()` part of the test is not reached by that failure but its precondition (Monthly tab last) still applies the intro under the new function.
- Side effects discarded (`git checkout -- data/`, `extension/_metadata` removed); my local server (PID on :18418) stopped. `git status`: only `website/order.html`.

## Owner steps (unchanged from plan)
- Phase 2, one billing cycle after deploy: delete the dark modal markup, CSS, timer/exit-intent functions, flag and modal lines in `updateOrderUI`.
- Deploy day: dated GA4/CRM annotation (order_plan_switched now has source=tab; modal disabled), same day as the P0-1 TR-86 annotation.
