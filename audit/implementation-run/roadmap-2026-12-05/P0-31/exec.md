# P0-31 exec (lane /home/claude/wt/L1, HEAD 199369f, not committed)

## Files changed (3)
- website/pricing.html (1 ribbon label, 1 sentence, 1 table row deleted)
  - `Most Popular &middot; Best Value` -> `£2.50 a month, paid yearly` (all classes kept).
  - `Some blockers charge £19 in Year 1 and jump to £99 in Year 2. I keep your renewal rate flat.` -> `My yearly plan is £29.99 in year 1 and £29.99 in year 2. Monthly is £1.99 for month 1, then £4.99.`
  - Deleted the 7-line `Typical Competitor` `<tr>` (£19.00 / £99.00 / £99.00 / £217.00). `<tr` count 10 -> 9.
  - Untouched: title, h1, meta, JSON-LD, view_item_list, plan cards/CTAs/hrefs, "Save 50%" pill, FAQ "I never raise prices in Year 2.", P0-14 intro.
- website/index.html (1 inline script removed, 2 banner text edits)
  - Removed the inline `DOMContentLoaded` script that showed `#resumeOrderBanner` on `deepblock_visited_order` alone (nav.js `checkActiveOrderDraftBanner` still shows it for a real draft, same 30-minute TTL).
  - Banner copy -> `You started an order earlier. Pick up where you left off?`; link text `Resume Order` -> `Resume order`. href `/order?plan=annual`, rel=nofollow, dismiss button and aria-label kept.
- website/nav.js (+4 lines in `checkActiveOrderDraftBanner`): the resume link is rewritten to `/order?plan=<draft.plan>` when draft.plan is one of monthly / six_month / annual / suite_annual (checked against order.html: draft payload stores `plan: selectedPlan`, and these are the ids used there). No `?v=` bump.
- website/order.html: no change (P0-2 already removed "Prices may change with notice."; grep = 0).

## Deviation from plan: /terms NOT edited (Price Lock clause not added)
Instruction for this run: add the contractual "Price Lock" clause only if terms section 3 already contains an equivalent commitment. Terms section 3 currently says (website/terms.html, "3. Subscriptions, Flat Renewal &amp; Billing"):

> Annual (£29.99/yr), 6-Month (£19.99/6 mo), and Complete Security Suite (£89.99/yr) renew at the <strong>same flat rate</strong> with zero Year-2 renewal-shock markups; Monthly (£1.99 1st month intro) renews at the standard monthly rate disclosed at checkout (£4.99/mo GBP, $5.99/mo USD, or €5.99/mo EUR).

The planned clause ("Your renewal price stays the same as the renewal price shown when you signed up, for as long as your subscription stays active. On Monthly, that is the monthly rate after your £1.99 first month.") is NOT equivalent; it is broader:
1. It locks the price for the whole life of the subscription ("for as long as your subscription stays active"). Section 3 only commits to a flat rate with no Year-2 markup; it does not promise the rate can never change for an existing subscriber in later years.
2. It extends the lock to Monthly. Section 3 only says Monthly renews at the standard rate disclosed at checkout; it makes no promise that the £4.99 standard rate will not change.
So /terms is left unchanged. The existing claims that stay on the site ("I never raise prices in Year 2." in the pricing FAQ, "Yearly and 6-month plans renew at the same price." in the pricing intro, "Locked-In £29.99/yr Rate" on /order) are covered by the quoted section 3 wording, so nothing else was removed.

OWNER STEP: decide whether to add a binding Price Lock clause to /terms section 3 (suggested wording above, which is accurate for Monthly's £1.99 intro). This is a legal commitment and needs your sign-off. Until then the "missing price-lock clause" finding on terms stays open.

## Tests
- `node --check website/nav.js`: pass.
- Targeted greps: Most Popular 0, Typical Competitor 0, Some blockers charge 0, still reserved 0, deepblock_visited_order (index) 0, may change with notice (order) 0; £2.50 a month, paid yearly 1, id="resumeOrderBanner" 1, I never raise prices in Year 2 1, Yearly and 6-month plans renew at the same price 1; pricing `<tr` 10 -> 9. `Price Lock:` in terms = 0 (expected 1 in plan; deliberate, see deviation). No em-dashes in added lines.
- `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 7 warnings (remaining /pricing warning is £269.97, the Suite 3-year total; others are /vs/total-adblock, not touched).
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass; only failure E20 (Windows-only packaging, ignored per ROLES).
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (+1 skip LIVE_PROD). Failures: T2-20 `/order` tap target `a:/login` (known pre-existing, see P0-14 review); T1-28, T2-32, T3-18, T4-09 all `ERR_CONNECTION_REFUSED`/fetch failed on localhost:4173 audit dashboard (environmental: dashboard server not running; unrelated to changed files). No failure touches /, /pricing, nav.js banner logic.
- Side effects discarded: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Iteration 1 (fixes for review-1.md, 4/4 issues; lane /home/claude/wt/L1, not committed)
Yardstick: terms §3 backs the same flat rate on every renewal for Annual, 6-Month and Suite, and £1.99 then £4.99 for Monthly. It does not call Monthly flat or promise the Monthly rate never changes.

1. website/pricing.html `#glueStatusCard` paragraph: `I keep every plan flat with zero hidden price jumps.` -> `My yearly and 6-month plans renew at the price you paid.` (test-lab sentence and link kept).
2. website/pricing.html FAQ "Does the Annual Plan jump in price in Year 2?": `I never raise prices in Year 2.` -> `The 6-month and Suite plans also renew at the same price.` ("No. Your £29.99 plan renews at the exact same £29.99 rate." kept). No FAQPage JSON-LD copy of this answer exists; `grep -rc "never raise" website/` = 0, server.js = 0.
3. website/pricing.html meta description (l.15), og:description (l.25), twitter:description (l.31): second sentence (`Transparent flat pricing with zero Year-2 price hikes.` / `Flat pricing with zero Year-2 renewal spikes.` x2) -> `Yearly and 6-month plans renew at the same price.` Title and h1 untouched.
   REGISTRY CHANGE: audit/content-ux-audit/protected-registry.json, SEO-pricing (/pricing, protectedWinner false) seo baseline `metaDescription`: "Compare Sweepr DeepBlock Pro plans and start a free 7-day trial with no card required. Transparent flat pricing with zero Year-2 price hikes." -> "Compare Sweepr DeepBlock Pro plans and start a free 7-day trial with no card required. Yearly and 6-month plans renew at the same price." Reason: match terms §3 (the old text promised flat pricing on every plan, including Monthly). JSON still parses.
4. Notes correction for the /terms deviation above. Point 1 there is withdrawn: §3 says each renewal for Annual, 6-Month and Suite is at "the same flat rate", which does back the kept Year 3 column and 3-year totals. The real gaps between the planned Price Lock clause and §3 are:
   (a) the clause would extend a price lock to Monthly, which §3 does not give (§3 only says Monthly renews at the standard monthly rate disclosed at checkout);
   (b) "for as long as your subscription stays active" is a new, explicit duration promise, which needs owner sign-off.
   Updated "covered by §3" list (claims left on the site): pricing h1 "Simple Pricing With Zero Renewal Shock"; pricing intro "Yearly and 6-month plans renew at the same price. Monthly is £1.99 for month 1, then £4.99."; Annual card "renews flat at £29.99 next year with zero hikes"; "Flat Pricing vs Renewal Shock" table (Annual/Suite flat Year 2 and 3, 3-year totals); "My yearly plan is £29.99 in year 1 and £29.99 in year 2. Monthly is £1.99 for month 1, then £4.99."; the new glue-card line, FAQ line and meta sentence above; "Locked-In £29.99/yr Rate" on /order (Annual only); refund.html:220 (scoped to 6-Month, Annual and Suite). "I never raise prices in Year 2." is no longer on the site.

Extra (asked by orchestrator, same false promise): website/vs/index.html:259 `... plus a 14-day money-back guarantee and zero Year-2 price hikes.` -> `... plus a 14-day money-back guarantee. Yearly and 6-month plans renew at the same price.` (unscoped "zero Year-2 price hikes" covered Monthly). Not a protected winner; title/h1/meta of /vs unchanged. server.js:3723 still has a template subheadline "Escape surprise Year-2 price hikes. Transparent £X/yr Pro rate ..." (scoped to the annual rate, so backed); left as is.

Tests (iteration 1)
- Greps: `every plan flat` in pricing.html 0; `never raise` in website/ 0 (and server.js 0); `Year-2 price hikes|renewal spikes` in pricing.html + vs/index.html 0; no em-dashes in either file.
- schema-pricing-parity: 0 errors, 7 warnings (unchanged).
- technical-seo-audit: PASS.
- node --test (3 suites): 45/46, only E20 (Windows-only).
- e2e tiers 1-4: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (+1 skip). Same failures as before: T2-20 /order `a:/login` tap target (pre-existing) and T1-28, T2-32, T3-18, T4-09 (localhost:4173 dashboard not running, environmental). None touch /, /pricing, /vs or nav.js.
- Side effects discarded: `git checkout -- data/`, `rm -rf extension/_metadata`. git stash not used.
Files changed now (5): website/pricing.html, website/index.html, website/nav.js, website/vs/index.html, audit/content-ux-audit/protected-registry.json.
