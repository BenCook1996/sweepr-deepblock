# P2-8 review 1 (independent critic)

Verdict: APPROVED. No blocking issues.

Checks
1. £89.97 arithmetic: 3 x £29.99 = £89.97. Correct. Backed by terms.html section 3 ("Annual (£29.99/yr) ... renew at the same flat rate"), and the sentence only covers Annual, so no new flat-renewal claim reaches Monthly.
2. Trust line "14-day refund. Cancel in 1 click at /login. Paid via Stripe.": refund.html section 1 covers every new plan (Monthly, 6-Month, Annual, Suite) for 14 days; refund.html section 2 and terms section 3 say cancel auto-renewal in 1 click at /login (Customer Portal). "Paid via Stripe" holds: PayPal, Apple Pay, Google Pay go through Stripe payment methods (server.js "Create Stripe Subscription ... & PayPal", isPayPal / redirect methods). Present under all 4 plan buttons, not on #tableProCtaBtn.
3. P0-14 intact: "On day 8 blocking pauses" (hero) and "Day 8 Without a Key" column with "Paused" rows present.
4. P0-31 intact: meta/og/twitter "Yearly and 6-month plans renew at the same price.", "renew at the price you paid", "£2.50 a month, paid yearly", FAQ "6-month and Suite plans also renew at the same price", hero "Monthly is £1.99 for month 1, then £4.99". No "Most Popular", "Typical Competitor", "never raise", "zero hikes" (the old annual body's "zero hikes" is gone, which is a plus).
5. Leftovers: 0 for Semi-Annual (site-wide), 3-Year Total, Flat Pricing vs Renewal Shock, £269.97. No test/script references the deleted text. /refund (2) and /vs/total-adblock (3) still linked from the page.
6. Guardrails: TR-94 six-month card, id, href and selectComparePlan kept; view_item_list untouched; TR-96 title untouched; h1, JSON-LD, /order?plan= hrefs, rel=nofollow unchanged.
7. Markup: section/div/p/a/table open/close counts balanced. text-emerald-100/90 exists in sweepr-tailwind.min.css and reads well on the #071712 suite card. No em-dashes.
8. Tests (re-run): technical-seo-audit PASS; schema-pricing-parity 0 errors / 6 warnings (one fewer than baseline); gsc guard Healthy; node --test 45/46 (only E20, Windows-only, pre-existing).

Nits (non-blocking)
- mt-2 on the trust line sits inside space-y-2 containers, so spacing is a touch larger than siblings. Cosmetic.
