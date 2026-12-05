# P0-31 review 1

Verdict: CHANGES REQUESTED (4 issues: 3 copy, 1 notes).

## What I checked
- `git -C /home/claude/wt/L1 diff` (index.html, nav.js, pricing.html), plan.md, exec.md.
- /terms left unchanged on purpose (exec.md deviation). I accept that: the planned "Price Lock" clause is a new legal commitment and needs the owner.
- Ribbon, competitor row, "Some blockers charge" line, "offer reserved" banner and the `deepblock_visited_order` script are all gone. No leftovers (greps = 0).
- nav.js: `node --check` passes. `draft.plan` is set from `selectedPlan` in order.html (ids monthly / six_month / annual / suite_annual), so the resume link keeps `?plan=` and returns to the chosen plan. Stale-draft clean-up still happens in nav.js's else branch, so removing the inline script loses nothing.
- Tests I ran: schema-pricing-parity 0 errors / 7 warnings (no new ones). technical-seo-audit PASS. node --test 45/46 (only E20, Windows-only). Side effects discarded. I did not re-run the e2e tier suite this round. Run it after the fixes.
- No protected winner touched. No sitemap, IndexNow or noindex change. No em-dashes added.

## Terms section 3 (the yardstick)
"Annual (£29.99/yr), 6-Month (£19.99/6 mo), and Complete Security Suite (£89.99/yr) renew at the same flat rate with zero Year-2 renewal-shock markups; Monthly (£1.99 1st month intro) renews at the standard monthly rate disclosed at checkout (£4.99/mo ...)."
So §3 backs: the same price on every renewal for Annual, 6-Month and Suite, and £1.99 then £4.99 for Monthly. It does NOT back: calling Monthly "flat", any promise that the Monthly £4.99 rate never changes, or any unscoped "never/every plan" promise.

## Renewal / price claims left on the pages
Backed (keep):
- pricing h1 "Simple Pricing With Zero Renewal Shock" (matches §3 "zero Year-2 renewal-shock markups"; also registry h1).
- pricing intro "Yearly and 6-month plans renew at the same price. Monthly is £1.99 for month 1, then £4.99." Backed.
- Annual card "It renews flat at £29.99 next year with zero hikes." Backed.
- h2 "Flat Pricing vs Renewal Shock" and the table (Annual/Suite Year 2 and Year 3 "(Flat)", 3-year totals). Backed: §3's "renew at the same flat rate" covers each renewal.
- New line "My yearly plan is £29.99 in year 1 and £29.99 in year 2. Monthly is £1.99 for month 1, then £4.99." Backed.
- "Turn off renewal anytime with 1 click inside the Customer Portal." Backed (§3 1-Click Cancel).
- index.html "Plans start at £1.99 for month 1, then £4.99 a month." and the new banner text. Backed, no lock claim. No other renewal claim on index.html.

Promises more than §3 (fix):

1. website/pricing.html (~line 177, `#glueStatusCard` paragraph): "I keep every plan flat with zero hidden price jumps." "Every plan" takes in Monthly, which goes from £1.99 to £4.99 and which §3 does not call flat. Replace the sentence with:
   `My yearly and 6-month plans renew at the price you paid.`
   (keep the following "Test your browser in my ... test lab first." sentence and its link as is).

2. website/pricing.html (~line 489, FAQ "Does the Annual Plan jump in price in Year 2?"): "I never raise prices in Year 2." is unscoped ("prices", all plans) and timeless ("never"); §3 makes no such promise for Monthly. Keep "No. Your £29.99 plan renews at the exact same £29.99 rate." and replace "I never raise prices in Year 2." with:
   `The 6-month and Suite plans also renew at the same price.`
   Also update any FAQPage JSON-LD on the page that repeats this answer so the visible text and schema match (grep "never raise" across website/ and server.js after the edit: expect 0).

3. website/pricing.html meta (line 15 meta description; lines 25 og:description and 31 twitter:description): "Transparent flat pricing with zero Year-2 price hikes." / "Flat pricing with zero Year-2 renewal spikes." claim flat pricing for every plan. Replace the second sentence in all three with:
   `Yearly and 6-month plans renew at the same price.`
   The meta description is in `protected-registry.json` seo baseline for /pricing (not a protected winner). Record this in exec.md as a registry change (old -> new, reason: match terms §3). Leave the title and h1 alone.

4. exec.md (notes only): deviation point 1 says §3 "does not promise the rate can never change for an existing subscriber in later years". That reading would make the kept Year 3 column and 3-year totals unbacked, which is not right: §3 says each renewal is at "the same flat rate". Restate the gap as (a) the clause would extend a lock to Monthly, which §3 does not give, and (b) "for as long as your subscription stays active" is a new, explicit duration promise needing owner sign-off. Also update the "covered by §3" list to match the fixes above.

After fixing: re-run the plan's greps (add `grep -c "every plan flat" website/pricing.html` = 0 and `grep -rc "never raise" website/` = 0), schema-pricing-parity, technical-seo-audit, node --test, and the e2e tiers 1-4, then discard data/ and extension/_metadata.

## Note (not blocking, outside this review's pages)
- website/refund.html:220 is scoped to 6-Month, Annual and Suite: backed by §3, no change.
- website/vs/index.html:259 "... zero Year-2 price hikes" is unscoped. Not in this action's targets; leave it, but mention it in exec.md as a follow-up for the copy actions.
- The FAQ "never raise" text appears only once in pricing.html (no FAQPage JSON-LD copy), so issue 2 is a single visible edit.
