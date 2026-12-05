# /deals audit

- URL: `/deals`
- File: `website/deals.html`
- Grade: **D**
- Pillars: A C | B C | C C | D D | E D

**Grade rationale:** There is no countdown or fake timer, so this is not false urgency in the strict sense. But it calls the normal list prices 'Deals' and 'Offers', with a fresh date stamp and '[Just Updated]' (deals.html:7, 165). That signals a time-limited promotion that does not exist. Its meta description promises '4 apps' while the card at 186-187 names 3 products, and the 6-month plan is missing.

**Summary:** The anti-fake-coupon stance (167) is the one strong idea here. Make that the page: 'these are my only prices, they do not change on a timer, any coupon elsewhere is fake'. Drop the deal costume.

## AI tells and Swap Test failures
### deals-AT1 (Filler)
- Location: `website/deals.html:7` (<title>)
- Before: "Official Sweepr DeepBlock Deals & Trial Offers [Just Updated]"
- Draft (round 1): "Sweepr DeepBlock Coupons and Prices: No Codes Needed"
- Status: draft

### deals-AT2 (Hype adjective)
- Location: `website/deals.html:15` (meta description)
- Before: "Save 50% on Sweepr DeepBlock Annual Pro, try 7 days free with no card, or bundle 4 apps in the Complete Security Suite."
- Draft (round 1): "There are no coupon codes for Sweepr DeepBlock. Try Pro free for 7 days with no card, then pay £29.99 a year, £19.99 for 6 months or £4.99 a month."
- Status: draft

### deals-AT3 (Filler)
- Location: `website/deals.html:165` (badge)
- Before: "Direct Offers · Zero Fake Coupons · Updated 3 Dec 2026"
- Draft (round 1): "Prices checked 3 Dec 2026"
- Status: draft

### deals-AT4 (Swap Test fail, Swap Test fail)
- Location: `website/deals.html:166` (h1)
- Before: "Official Sweepr DeepBlock Offers"
- Draft (round 1): "Sweepr DeepBlock has no coupon codes. These are the real prices."
- Status: draft

### deals-AT5 (Hedged/neutral)
- Location: `website/deals.html:167` (lede)
- Before: "I never post fake coupon codes on third-party sites. Every live discount is right here with flat Year-2 renewals."
- Draft (round 1): "Coupon sites list codes for Sweepr DeepBlock, but I have never issued one. The prices below are the same every day of the year. There is no Black Friday price, and no timer. If a site shows a code, it will not work."
- Status: draft

### deals-AT6 (Hype adjective)
- Location: `website/deals.html:171` (card h2)
- Before: "Annual Pro Plan (Save 50%)"
- Draft (round 1): "1 year: £29.99 (half the cost of paying monthly)"
- Status: draft

### deals-AT7 (Filler)
- Location: `website/deals.html:172` (annual card body)
- Before: "Pay £29.99/yr (£2.50/mo equivalent) across 5 devices. Your renewal stays £29.99 flat in Year 2."
- Draft (round 1): "£29.99 a year covers 5 devices. That is about £2.50 a month, against £59.88 if you paid £4.99 for 12 months. It renews at £29.99, not more."
- Status: draft

### deals-AT8 (Filler)
- Location: `website/deals.html:173` (annual CTA)
- Before: "Get Annual Offer →"
- Draft (round 1): "Pay £29.99 for a year"
- Status: draft

### deals-AT9 (Feature-not-outcome)
- Location: `website/deals.html:176-177` (trial card)
- Before: "7-Day Free Trial (No Card) / Install from Chrome, Edge, or Firefox store for 7 full days of Pro blocking with zero card needed."
- Draft (round 1): "Free for 7 days, no card / Add it to Chrome, Edge, Brave, Opera or Firefox and every Pro feature is on for 7 days. On day 8 the Pro features lock until you pick a plan. Nothing is charged unless you choose to pay."
- Status: draft

### deals-AT10 (Filler)
- Location: `website/deals.html:178` (trial CTA)
- Before: "Start Free Trial →"
- Draft (round 1): "Add to my browser free"
- Status: draft

### deals-AT11 (Hedged/neutral)
- Location: `website/deals.html:181-182` (monthly card)
- Before: "£1.99 First Month Intro / Try monthly billing for £1.99 on month one, then £4.99/mo with 1-click online cancel anytime."
- Draft (round 1): "Monthly: £1.99, then £4.99 / Your first month is £1.99. After that it is £4.99 every month until you cancel. You can cancel in 1 click at /login."
- Status: draft

### deals-AT12 (Filler)
- Location: `website/deals.html:183` (monthly CTA)
- Before: "Pick Monthly Intro →"
- Draft (round 1): "Start monthly at £1.99"
- Status: draft

### deals-AT13 (Hype adjective)
- Location: `website/deals.html:186-187` (suite card)
- Before: "Complete Suite Bundle (Save 45%) / Get DeepBlock Pro, Sweepr VPN Pro, and Cleaner Pro across 5 devices for £89.99/yr flat."
- Draft (round 1): "Complete Suite: £89.99 a year / Sweepr DeepBlock Pro, Sweepr VPN and Sweepr Cleaner on 5 devices. Bought one by one they cost £164.97 a year. [List the 3 separate prices here.]"
- Status: draft

## Proof of work to add
- A dated price history table (plan, price, date it started) taken from the Stripe price objects. If the prices have never changed, that table proves the page's one claim.
- One screenshot of the Stripe checkout 'Total today' line for the annual plan, at deals.html:172. It shows £29.99 with no add-ons.
- The standalone prices for Sweepr VPN and Sweepr Cleaner, so the £164.97 anchor (server.js:243 suiteStandaloneAnchorAmount 16497) can be checked on this page.

## Content and UX writing issues
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/deals.html:166 h1 'Official ... Offers' does not answer the query this page targets ('sweepr deepblock coupon code') | **fix:** Use the AT4 draft: answer 'there is no code' in the h1.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/deals.html:173, 178, 183, 188 'Get Annual Offer', 'Pick Monthly Intro' name a promotion, not the action | **fix:** Use AT8, AT10 and AT12, and for the suite 'Pay £89.99 for the Suite'.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/deals.html:177 trial card does not say what happens on day 8; the 6-month plan (£19.99) is missing from the page | **fix:** Use the AT9 draft, and add a 6-month card linking /order?plan=six_month.
- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** website/deals.html:167 'flat Year-2 renewals' and 172 'renewal stays £29.99 flat in Year 2' repeat each other | **fix:** Say it once, in the annual card.

## UX law issues
- **law:** Cognitive Bias | **status:** Fail | **evidence:** 'Save 50%' (171) and 'Save 45%' (186) have no visible base. The suite anchor £164.97 relies on VPN and Cleaner prices that appear nowhere on the page. The meta (15) says '4 apps', the card (187) lists 3, and pricing.html:301 says 'all 4 apps'. | **fix:** Show the base next to each %: '£59.88 if paid monthly' and the 3 standalone prices. Settle on 3 products sitewide.
- **law:** Mental Model | **status:** Fail | **evidence:** A /deals URL plus 'Official Offers' and a date badge (165) tells visitors the price is temporary. render/deals.json desktop aboveFoldCtas include 'Get Annual Offer →'. | **fix:** Reframe it as a 'no coupons, real prices' page (AT4, AT5). Keep the slug for search intent.
- **law:** Choice Overload | **status:** Needs Work | **evidence:** 4 cards at equal weight except the annual border (170 border-2) | **fix:** Order the cards: trial first (no-risk), then annual (highlighted), then 6 months, then monthly. Put the suite under a divider ('If you also want a VPN').
- **law:** Serial Position Effect | **status:** Needs Work | **evidence:** The trial, which is the lowest-friction start, sits second (175-179) | **fix:** Move the trial card to first position.

## Responsive
- **viewport:** mobile | **issue:** Two tap targets under 44px | **evidence:** render/deals.json mobile tapUnder44=2 | **fix:** Give the .btn elements in main min-height:48px (the nav buttons at 138 already use min-h-[48px]).
- **viewport:** mobile | **issue:** Only 2 of the 4 offers are above the fold, and the 3-line h1 takes most of the screen | **evidence:** screenshots/deals.mobile.fold.jpg; render/deals.json mobile aboveFoldCtas | **fix:** Shorten the h1 (AT4), use h1 font-size 1.75rem under 640px, and replace the badge with plain text.

## Privacy and pricing
- **issue:** The bundle count contradicts itself across pages | **evidence:** website/deals.html:15 '4 apps' vs 187 (3 products) vs pricing.html:292 (3 named) vs pricing.html:301 'all 4 apps' | **fix:** Pick the true number and use it in all 3 places.
- **issue:** The page that sells 'no renewal shock' hides the £1.99 to £4.99 step in a sub-clause | **evidence:** website/deals.html:182 | **fix:** Name it in the card heading (AT11).
- **issue:** The 6-month plan is missing, so the page is not a full list of prices | **evidence:** website/deals.html:169-190 has no six_month link; PRICING_BY_CURRENCY gbp sixMonthAmount 1999 | **fix:** Add the card.

## SaaS lifecycle
- **stage:** Discovery | **issue:** Visitors arriving from coupon searches find no answer to 'is there a code?' | **evidence:** website/deals.html:166-167 | **fix:** AT4 and AT5.
- **stage:** Signup/Checkout | **issue:** The trial CTA goes to /download, not the funnel /download?install=1 used sitewide (CRM-install-param) | **evidence:** website/deals.html:178 | **fix:** Point it to /download?install=1 so smart install and attribution work.

## Technical SEO
- **issue:** Orphan page: no internal links point to /deals | **evidence:** grep: 0 files link href="/deals" | **fix:** Do not add it before the gate. After ~24 Dec, link it from the pricing FAQ ('Is there a coupon code?').
- **issue:** Clickbait title tag | **evidence:** website/deals.html:7 '[Just Updated]' | **fix:** Use the AT1 draft.
- **issue:** No Offer schema, although this is a price page | **evidence:** website/deals.html:32 has only WebPage + BreadcrumbList | **fix:** Reference the existing AggregateOffer on /pricing via @id rather than copying the prices.

## What to delete / cut
- deals.html:165 'Direct Offers · Zero Fake Coupons' badge: the h1 and lede should make this point in plain words.
- 'Save 50%' and 'Save 45%' in deals.html:171 and 186 unless the base price is printed next to them.
- '[Just Updated]' in deals.html:7 and its og/twitter/schema copies.

## Registry conflicts (to tribunal)
- **registryId:** CL-P1-4 | **proposedChange:** Rewrite the deals body copy (deals.html:165-188), which was rewritten in CRM 259 | **why:** This copy was explicitly rewritten under CL-P1-4.
- **registryId:** CL-P1-5 | **proposedChange:** Change the title, h1 and meta description of held page /deals | **why:** The page was built and held under CL-P1-5.
- **registryId:** CRM-install-param | **proposedChange:** Change the trial CTA href at deals.html:178 from /download to /download?install=1 | **why:** This changes a funnel URL.
- **registryId:** CRM-checkout-plan-param | **proposedChange:** Add a new /order?plan=six_month link on /deals | **why:** This adds a funnel link. The param value already exists.

## Actions
- **P0** Fix the '4 apps' vs 3 products contradiction (Pillar A, Cognitive Bias, effort Low, impact High). Files: website/deals.html, website/pricing.html. Fix: Change deals.html:15 and pricing.html:301 to the true count (3, if the suite is Pro + VPN + Cleaner).
- **P0** Show the base for each % saving, or remove the % (Pillar E, Cognitive Bias, effort Low, impact Med). Files: website/deals.html. Fix: Apply AT6, AT7 and AT13.
- **P1** Reframe /deals as a 'no coupon codes, real prices' page (Pillar A, Mental Model, effort Low, impact High). Files: website/deals.html. Fix: Apply AT1-AT5, reorder the cards (trial, annual, 6-month, monthly, suite), and add the 6-month card.
- **P2** Add a dated price history from Stripe (Pillar A, Cognitive Bias, effort Med, impact Med). Files: website/deals.html. Fix: Add a table under the cards with plan, price and 'since' date.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **deals-AT1**: "Official Sweepr DeepBlock Deals & Trial Offers [Just Updated]" -> "Sweepr DeepBlock Coupon Codes: There Are None. Prices From £1.99". _R1 caught 'No Codes Needed' implying codes exist; R2 states there are none and adds the £1.99 entry price._
- **deals-AT2**: "Save 50% on Sweepr DeepBlock Annual Pro, try 7 days free with no card, or bundle 4 apps in the Complete Security Suite." -> "Sweepr DeepBlock has no coupon codes. Try Pro free for 7 days with no card, then pay £1.99 for month one, £19.99 for 6 months or £29.99 a year.". _R1 caught the hidden £1.99 first month; R2 leads with no codes and lists all three entry prices._
- **deals-AT3**: "Direct Offers · Zero Fake Coupons · Updated 3 Dec 2026" -> "Prices checked 3 Dec 2026". _R1 approved: cut the three-part badge down to the one checkable fact, the date prices were checked._
- **deals-AT4**: "Official Sweepr DeepBlock Offers" -> "Sweepr DeepBlock has no coupon codes. These are the real prices.". _R1 approved: replaced the swappable 'Official Offers' with a falsifiable stance (no codes exist)._
- **deals-AT5**: "I never post fake coupon codes on third-party sites. Every live discount is right here with flat Year-2 renewals." -> "I have never issued a coupon code, and checkout has no box to type one in. If a site shows a Sweepr DeepBlock code, I did not make it. The prices below do not change for Black Friday or behind a timer.". _R1 removed an unverified 'coupon sites list codes' claim; R2 uses the verified mechanism (checkout has no code box)._
- **deals-AT6**: "Annual Pro Plan (Save 50%)" -> "1 year: £29.99 (half the cost of paying monthly)". _R1 approved: swapped the unexplained 'Save 50%' for the price and what it is half of._
- **deals-AT7**: "Pay £29.99/yr (£2.50/mo equivalent) across 5 devices. Your renewal stays £29.99 flat in Year 2." -> "£29.99 a year covers 5 devices. That is about £2.50 a month, against £59.88 if you paid £4.99 for 12 months. It renews at £29.99, not more.". _R1 approved: replaced 'flat in Year 2' jargon with the monthly comparison and a plain renewal statement._
- **deals-AT8**: "Get Annual Offer →" -> "Pay £29.99 for a year". _R1 approved: 'Get Annual Offer' became a label that names the action and the price._
- **deals-AT9**: "7-Day Free Trial (No Card) / Install from Chrome, Edge, or Firefox store for 7 full days of Pro blocking with zero card needed." -> "Free for 7 days, no card / Add it to Chrome, Edge, Brave, Opera or Firefox and every Pro feature is on for 7 days. On day 8 the Pro features lock until you pick a plan.". _R1 cut the redundant 'nothing is charged' sentence; R2 is the clean two-sentence card._
- **deals-AT10**: "Start Free Trial →" -> "Install free for 7 days". _R1 caught the awkward 'Add to my browser free'; R2 says what the click starts._
- **deals-AT11**: "£1.99 First Month Intro / Try monthly billing for £1.99 on month one, then £4.99/mo with 1-click online cancel anytime." -> "Monthly: £1.99, then £4.99 / Your first month is £1.99. After that it is £4.99 every month until you cancel. You can cancel in 1 click at /login.". _R1 approved: heading now shows both monthly prices, so the £4.99 is no longer hidden behind 'Intro'._
- **deals-AT12**: "Pick Monthly Intro →" -> "Start monthly at £1.99". _R1 approved: 'Pick Monthly Intro' became an action label with the price._
- **deals-AT13**: "Complete Suite Bundle (Save 45%) / Get DeepBlock Pro, Sweepr VPN Pro, and Cleaner Pro across 5 devices for £89.99/yr flat." -> "Complete Suite: £89.99 a year / Sweepr DeepBlock Pro, Sweepr VPN and Sweepr Cleaner on 5 devices. Bought separately they cost £164.97 a year.". _R1 removed a placeholder for prices that do not exist; R2 keeps only the verified £164.97 anchor._

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> fix: "Add a fourth plan card to website/deals.html between the monthly and annual cards: '6 months: £19.99' with button 'Pay £19.99 for 6 months' -> /order?plan=six_month (tribunal CRM-checkout-plan-param)."
