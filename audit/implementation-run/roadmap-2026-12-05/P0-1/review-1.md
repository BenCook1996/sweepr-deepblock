# P0-1 review 1 (REVIEWER)

Verdict: CHANGES REQUESTED (3 issues, all small and in website/order.html). The server side is approved as is.

## What I checked
- `git -C /home/claude/wt/L1 diff`: 3 files (server.js, website/order.html, website/pricing.html). Matches plan.md, no deviations.
- Finding closed: `/order?plan=monthly` now sets `isDiscountApplied = true` before `updateOrderUI()`, so all 4 `/api/create-subscription` call sites send `applyDiscount:true`; the in-page Monthly tab does the same. Server eligibility block is byte-for-byte unchanged (TR-86/TR-92).
- TR-92: the create catch now retries the GET once, only falls back to `STRIPE_COUPON` when `normCurr === 'gbp'`, otherwise logs and returns `''` (not cached). The new `introUnavailable` 409 stops a subscription being made with no coupon. No path can attach the GBP coupon to a non-GBP subscription.
- TR-93: `/order?plan=` counts identical before/after (annual 104, monthly 92, six_month 91, suite_annual 98). `begin_checkout` / `order_plan_switched` names and params unchanged.
- TR-95: pricing card now says "£1.99 first month for new customers, then £4.99/month"; returning customers get "You have used the £1.99 intro month before, so today is £4.99." above #submitBtn (matches the action text). Uses localized `introMonthlyFormatted` / `monthlyFormatted` (both exist at server.js:346-347).
- No other caller of `/api/create-subscription` or `applyDiscount` in the repo (only order.html). Pricing FAQ has no JSON-LD twin to keep in sync. No sitemap/IndexNow/noindex changes. Pricing and order are not protected winners.
- House style: no em-dashes in added lines, UK English, short sentences, "Sweepr DeepBlock" spelt right. "1-click cancel at /login" matches BRIEF canonical facts.
- Tests (run by me): `node --check server.js` OK; order.html inline scripts 3/3 parse; schema-pricing-parity 0 errors (13 pre-existing warnings); technical-seo-audit PASS 100%; node --test 46 tests, 45 pass, 1 fail = E20 (Windows-only powershell, ignored per ROLES.md). Working tree had no data/ side effects.

## Issues to fix

1. Stale price note after a plan switch (misleading copy at checkout). Once `applyIntroFallback()` shows "... so today is £4.99." in `#introPriceNote`, the note never hides. If the buyer then picks Annual (£29.99) or 6-Month, the box above Pay still says "today is £4.99". Fix: in `selectCheckoutPlan(plan)`, when `plan !== 'monthly'`, add the `hidden` class back to `#introPriceNote` (and when they return to Monthly with `introUsedBefore` true, it is fine to show it again with the same text, or leave it hidden: the terms label already states the full price).

2. `introUsedBefore` sticks after the buyer changes their email. If someone typed an old email, got the "You have used the £1.99 intro month before" note, then corrects it to a new email, the page keeps `isDiscountApplied = false` and the modal guard blocks the offer, so an eligible new customer pays £4.99 and the visible note wrongly says they used the intro. Fix: on `input`/`change` of `#email`, if `introUsedBefore` is true, reset `introUsedBefore = false`, hide `#introPriceNote`, and if `selectedPlan === 'monthly'` set `isDiscountApplied = true` and call `updateOrderUI()`. The server still enforces one intro per email, so this cannot be abused. No new analytics event.

3. Live region may not be announced (accessibility). `#introPriceNote` has `role="status" aria-live="polite"` but starts with `class="hidden"` (display:none), and `applyIntroFallback()` sets the text and removes `hidden` in the same tick. Live regions that are not in the accessibility tree when their content changes are often not announced (NVDA/JAWS + Chrome, VoiceOver). Fix: remove `hidden` first, clear the text, then set `note.textContent = data.error || ''` in a `requestAnimationFrame`/`setTimeout(..., 50)` callback (or keep the element always rendered with an `empty:hidden`-style rule instead of `hidden`).

## Advisory (not blocking, no change needed in this action)
- The `introNotEligible` 409 tells any caller whether an email has had the intro before (light account enumeration). It is inherent to TR-95's "show returning customers a line" and the route is rate-limited (`create_sub`, 15/min/IP), so acceptable; mention it in the owner notes.
- `website/refund.html:219` still says "The first 30 days cost £1.99 ... renewal is ... $5.99/mo or €5.99/mo" with no "new customers" qualifier. Out of this action's targets; flag for the pricing-copy action that owns refund.html.
- Owner steps in plan.md (Stripe test-mode runs across currencies incl. forced coupon failure, GA4/CRM annotation for begin_checkout 4.99 -> 1.99) remain required before production; this action will be "partial" or "done with owner step" once approved.
