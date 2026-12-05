# pricing (/pricing)

**File:** `website/pricing.html`  
**Grade:** D  
**Pillar grades:** A: C, B: C, C: C, D: D, E: D

**Rationale:** Prices match the canonical facts, but the page never says that ad blocking pauses on day 8, anchors against an unnamed 'Typical Competitor' at £19 then £99, labels annual 'Most Popular' with no data, and misstates 100 OTA rules as '100 live daily updates'. The monthly card promises a £1.99 first month that /order does not charge by default (order.html:1050, 1528). Trust-eroding framing on the highest-intent page is D territory.

**Summary:** Clean three-card layout with honest renewal maths, let down by a hidden day-8 gate, unverifiable anchors and social proof, and a monthly promise the checkout breaks.

## AI tells and Swap Test failures

### pricing-AT1 (Hedged/neutral, Swap Test FAIL)
- Location: `website/pricing.html:186` (h1)
- Before: "Simple Pricing With Zero Renewal Shock"
- Draft (round 1): "Simple Pricing With Zero Renewal Shock (keep, registry SEO-pricing; add a plain subhead: 'Pay £29.99 a year. Next year you pay £29.99 again.')"
- Status: draft

### pricing-AT2 (Hedged/neutral)
- Location: `website/pricing.html:192` (intro paragraph)
- Before: "Start with a 7-day free trial with no credit card needed. Pick a flat plan below when you are ready. I keep your renewal price the same every year."
- Draft (round 1): "Try every Pro tool free for 7 days. No card. On day 8 blocking pauses until you add a key. Whatever you pay today is what you pay at renewal."
- Status: draft

### pricing-AT3 (Hype adjective)
- Location: `website/pricing.html:205` (annual card ribbon)
- Before: "Most Popular · Best Value"
- Draft (round 1): "Cheapest per month"
- Status: draft

### pricing-AT4 (Filler)
- Location: `website/pricing.html:220` (annual card body)
- Before: "Pay £29.99 once per year. It renews flat at £29.99 next year with zero hikes."
- Draft (round 1): "£29.99 today. £29.99 again in 12 months. Covers 5 browsers."
- Status: draft

### pricing-AT5 (Filler)
- Location: `website/pricing.html:252` (6-month CTA)
- Before: "Choose Semi-Annual Plan"
- Draft (round 1): "Choose 6-month plan"
- Status: draft

### pricing-AT6 (Hedged/neutral)
- Location: `website/pricing.html:360` (Pro section intro)
- Before: "Every install gives you a 7-day free trial with no card needed. After 7 days, pick a Pro plan to keep all filters active."
- Draft (round 1): "After 7 days, ads, cookie banners and trackers come back until you add a key."
- Status: draft

### pricing-AT7 (Swap Test fail, Swap Test FAIL)
- Location: `website/pricing.html:365-367` (card 'Fast Ad Rules')
- Before: "Fast Ad Rules. Sweepr DeepBlock runs 36,019 fast local rules and 100 live updates."
- Draft (round 1): "Rules that run before the page loads. 36,019 rules ship inside the extension, and I can push 100 more fixes without a store update."
- Status: draft

### pricing-AT8 (Feature-not-outcome)
- Location: `website/pricing.html:499` (FAQ uBO answer)
- Before: "Pro adds 100 live daily updates, cookie pop-up clicking, Tab RAM Tamer, and direct email support from me."
- Draft (round 1): "uBlock Origin Lite is free and good. Pay for Sweepr DeepBlock if you want cookie banners clicked away, idle tabs put to sleep, fixes pushed without a store update, and email support from me."
- Status: draft

### pricing-AT9 (Swap Test fail, Swap Test FAIL)
- Location: `website/pricing.html:414` (renewal section intro)
- Before: "Some blockers charge £19 in Year 1 and jump to £99 in Year 2. I keep your renewal rate flat."
- Draft (round 1): "Many paid blockers sell year one cheap and renew higher. Check any rival's renewal price in their checkout terms. Mine renews at the price you paid."
- Status: draft

### pricing-AT10 (Swap Test fail, Swap Test FAIL)
- Location: `website/pricing.html:449-453` (comparison row label)
- Before: "Typical Competitor £19.00 / £99.00 / £99.00 / £217.00"
- Draft (round 1): "Name the product and link its public renewal price with the date checked, or delete the row."
- Status: draft

### pricing-AT11 (Filler)
- Location: `website/pricing.html:476` (payment trust copy)
- Before: "Pay safely with Visa, Mastercard, Apple Pay, Google Pay, or PayPal. Every plan has a 14-day refund promise."
- Draft (round 1): "Stripe handles your card. I never see the number. Ask within 14 days and I refund you in full."
- Status: draft

### pricing-AT12 (Filler)
- Location: `website/pricing.html:177` (glue card)
- Before: "I keep every plan flat with zero hidden price jumps. Test your browser in my 8-point adblock test lab first."
- Draft (round 1): "No hidden price jumps. Not sure yet? Test your current blocker in my 8-point lab first."
- Status: draft

### pricing-AT13 (Feature-not-outcome)
- Location: `website/pricing.html:290` (suite h2)
- Before: "Sweepr Complete Security Suite (Annual Bundle)"
- Draft (round 1): "Need a VPN too? Get all three for £89.99 a year"
- Status: draft

### pricing-AT14 (Filler)
- Location: `website/pricing.html:358` (section h2)
- Before: "What Every Pro License Unlocks"
- Draft (round 1): "What stops on day 8 without a key"
- Status: draft

## Proof of work to add

- Add a 'Day 8 without a key' screenshot of the real popup ('Trial Expired' state, extension/popup.js:414-529) beside the comparison table so the gate is visible, not implied.
- Replace 'Typical Competitor' with a named, dated, linked renewal price (e.g. a screenshot of a rival's public checkout terms, stored under /store-assets with date).
- Show a sample Stripe receipt and the /login cancel button screenshot under '14-Day Money-Back Promise' as proof of 1-click cancel.

## Content issues (UX writing)

- **Provide Helpful Microcopy at Friction Points** (Fail): No statement that blocking stops on day 8 anywhere on pricing.html; comparison column says 'Included for 7 Days' (321-336) without saying what happens after. Fix: Add a third table column 'Day 8 without a key' with 'Paused' in every row, plus AT2 copy.
- **Front-Load Information** (Needs Work): Plans start below glue card, badge, h1, SVO sentence, intro, date line and 3 jump links (172-199); mobile fold shows no price (screenshots/pricing.mobile.fold.jpg). Fix: Delete the SVO paragraph (189) and jump links (195-199) so the cards rise into the first screen.
- **Eliminate Redundancy** (Needs Work): 'Save 33%' appears twice on one card (232 and 237); 'Save 50%' twice (205/210); duplicate 'Last updated 3 Dec' vs 'Last verified 4 Dec' (174, 194). Fix: One savings badge per card; one date.
- **Use Plain, Everyday Language** (Needs Work): 'Renewal Shock', 'OTA Rules', 'Scroll Unlock', 'Semi-Annual'. Fix: Use 'price jump at renewal', 'fixes I push without a store update', '6-month'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Card names 'Fast Ad Rules', 'Tab & RAM Saver' (365, 377) do not match feature names elsewhere ('Total Tab & RAM Tamer'). Fix: Use one name: Tab & RAM Tamer.

## UX law issues

- **Cognitive Bias** (Fail): 'Most Popular · Best Value' (205) has no sales data; 'Typical Competitor' (449) is unnamed; Suite strikethrough £164.97 (296) has no breakdown. Fix: Use AT3 and AT10; show VPN and Cleaner standalone prices or drop the strikethrough.
- **Choice Overload** (Needs Work): 5 options (trial, monthly, 6-month, annual, suite) plus a 3-year table with 3 rows. Fix: Drop the 6-month plan from the main grid into a 'Prefer 6 months?' link under the cards, keep 2 Pro cards + trial, keep suite as a slim row below.
- **Law of Similarity** (Needs Work): Top 'Save 33%' ribbon and inline 'Save 33%' pill are identical tags; 'Cancel Anytime' tag looks like a savings tag (264). Fix: One tag style for savings only.
- **Hick's Law** (Needs Work): 3 jump links + 4 CTAs per screen. Fix: Remove jump links.
- **Working Memory** (Needs Work): Table 'Get Started' CTA always says 'Choose Annual Plan' (347); selectComparePlan() (548) is never called. Fix: Either wire plan-card clicks to selectComparePlan or remove the dead function.
- **Fitts's Law** (Needs Work): render/pricing.json desktop.tapUnder24=11 ('Jump to Plans 83x16'). Fix: Delete jump links; add min-h-[44px] to inline links at 418-419.
- **Fogg Behavior Model** (Needs Work): No refund/cancel/Stripe line inside the plan cards; trust content sits 2 screens lower (473-483). Fix: Add one line under each card button: '14-day refund. Cancel in 1 click at /login.'

## Responsive

- **tablet**: Desktop nav links collide with the logo and language switcher at 768px ('Pricing' pill over logo, 'Compare & Guides' over EN) (evidence: screenshots/pricing.tablet.fold.jpg). Fix: Change the nav link group breakpoint from md:flex to lg:flex (pricing.html:102, nav.js:184) and show the hamburger up to lg.
- **tablet**: 'Choose Semi-Annual Plan' text overflows its button (evidence: screenshots/pricing.tablet.fold.jpg; #compareBtnSixMonth). Fix: Use AT5 label and add whitespace-normal text-balance to the button.
- **mobile**: No price in first screen (evidence: screenshots/pricing.mobile.fold.jpg). Fix: Delete the SVO paragraph (website/pricing.html:189) and the 3 jump links (195-199) so the plan cards start in the first 390x844 screen; verify with screenshots/pricing.mobile.fold.jpg after the change.
- **desktop**: Desktop fold capture rendered blank except the active nav pill and lazy product images rendered empty in the full capture (evidence: screenshots/pricing.desktop.fold.jpg, pricing.desktop.full.jpg (Inside Sweepr DeepBlock Pro tiles)). Fix: Verify no opacity/reveal animation hides content before paint; set loading='eager' on the first capture or add explicit aspect-ratio boxes with a background so empty tiles never show.

## Privacy and pricing trust

- Monthly card promises '£1.99 first month' but /order?plan=monthly charges £4.99 unless the exit-intent modal fires (evidence: pricing.html:271-278 vs order.html:1050, 1528-1530). Fix: Make ?plan=monthly apply the intro (call activateDiscountOffer-equivalent without the modal) for first-time customers.
- 'I never raise prices in Year 2' conflicts with checkout consent 'Prices may change with notice' (evidence: pricing.html:491 vs order.html:713). Fix: Pick one. If the price lock is real, write it into /terms and remove the order.html sentence.
- '100 live daily updates' contradicts the fact '100 OTA dynamic rules' (evidence: pricing.html:499). Fix: AT8 draft.
- PayPal listed as a payment method on pricing, Revolut Pay and Amazon Pay shown on order but not here (evidence: pricing.html:476 vs order.html:611-630). Fix: List the same methods on both pages.
- No Stripe mention before checkout (evidence: pricing.html:473-483). Fix: AT11 draft.

## SaaS lifecycle

- **Discovery**: Free vs Pro gap invisible: table implies the trial column simply ends (evidence: pricing.html:314-337). Fix: Add 'Day 8 without a key: Paused' column.
- **Signup/Checkout**: Every plan CTA has rel=nofollow and goes straight to a payment form; no trial CTA near the cards (evidence: pricing.html:224-278). Fix: Add a secondary 'Or start the free 7-day trial' link under the grid pointing to /download?install=1.
- **Expansion/Advocacy**: Suite upsell sits between the plans and the comparison table, interrupting the decision (evidence: pricing.html:285-306). Fix: Move suite below the FAQ as a single row.

## Technical and SEO

- Title carries '[Just Updated]' bait (evidence: pricing.html:7). Fix: Drop the bracket tag (registry conflict SEO-pricing).
- og:image is the extension popup, not a pricing visual (evidence: pricing.html:26). Fix: Make a 1200x630 card showing the 3 prices.
- Dead function selectComparePlan (evidence: pricing.html:547-567). Fix: Delete or wire up.
- JSON-LD lists 4 offers but the monthly Offer has no ListPrice £4.99, unlike index.html (evidence: pricing.html:33). Fix: Mirror index.html's UnitPriceSpecification for monthly (registry SEO-pricing schema).

## What to delete / cut

- Jump links row (pricing.html:195-199): the plans are already on screen; three tiny links.
- Duplicate SVO paragraph (pricing.html:189): repeats the homepage, pushes prices down.
- Duplicate 'Save' pills on each card (pricing.html:210, 237): ribbon already says it.
- 'Typical Competitor' row (pricing.html:448-454) unless it is named and sourced.
- 'Sweepr Complete Suite' row in the 3-year table (441-447): £269.97 total is higher than the competitor and undercuts the point.
- Dead selectComparePlan script (547-567).
- 'Inside Sweepr DeepBlock Pro v1.4.1' screenshot band (385-407): same images as home and download; replace with one day-8 gate capture.

## Registry conflicts (to tribunal)

- **SEO-pricing**: Remove '[Just Updated]' from <title>; keep h1; add schema ListPrice for monthly. Why: Title and schema are registry-protected.
- **CRM-checkout-plan-param**: Keep ?plan= values; change /order handling so plan=monthly applies the intro coupon. Why: Changes what plan=monthly charges; touches begin_checkout value.
- **CRM-stripe-coupon**: Apply sweepr_intro_gbp_300 by default for first-time monthly buyers. Why: Billing hook.
- **CRM-event-view_item_list**: No change to event; flagged because cards and plan list change if 6-month is demoted. Why: Item list composition changes.

## Actions

### P0

- **Disclose the day-8 gate on pricing** [E / Provide Helpful Microcopy at Friction Points; effort Low, impact High; website/pricing.html]: AT2 + AT6 + 'Day 8 without a key: Paused' column in #compare table.
- **Make the £1.99 first month real on /order?plan=monthly** [E / Cognitive Bias; effort Low, impact High; website/order.html, server.js]: In order.html init (1528) set isDiscountApplied=true when p==='monthly'; server still enforces one intro per email.
- **Remove unbacked 'Most Popular' and unnamed competitor anchor** [D / Cognitive Bias; effort Low, impact High; website/pricing.html]: AT3; delete or source the Typical Competitor row.
- **Fix '100 live daily updates'** [A / Cognitive Bias; effort Low, impact Med; website/pricing.html]: AT8 draft.

### P1

- **Fix tablet nav collision** [C / Aesthetic-Usability Effect; effort Low, impact Med; website/pricing.html, website/nav.js, website/style.css]: md:flex -> lg:flex on nav link group, md:hidden -> lg:hidden on hamburger and drawer.
- **Trust line under each plan button** [E / Fogg Behavior Model; effort Low, impact Med; website/pricing.html]: Add '<p class="text-xs text-gray-600 mt-2">14-day refund. Cancel in 1 click at /login. Paid via Stripe.</p>' under each CTA.
- **Reconcile price-lock promise with checkout consent** [E / Cognitive Bias; effort Low, impact High; website/pricing.html, website/order.html, website/terms.html]: Delete 'Prices may change with notice.' at order.html:713 and add a price-lock clause to /terms, or soften pricing.html:491.

### P2

- **Demote 6-month plan** [D / Choice Overload; effort Med, impact Med; website/pricing.html]: 2-card grid (annual, monthly) + text link for 6-month.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### pricing-AT1 (h1, `website/pricing.html:186`)
- **Before:** Simple Pricing With Zero Renewal Shock
- **Final:** Simple Pricing With Zero Renewal Shock
- **Iteration note:** R1 kept the protected h1 (SEO-pricing) and cut the proposed extra subhead: pricing.html:188 already holds the A/B subheadline (CRM-ab-paywall), so the renewal point goes in the intro (pricing-AT2).

### pricing-AT2 (intro paragraph, `website/pricing.html:192`)
- **Before:** Start with a 7-day free trial with no credit card needed. Pick a flat plan below when you are ready. I keep your renewal price the same every year.
- **Final:** Try every Pro tool free for 7 days. No card. On day 8 blocking pauses until you add a key. Yearly and 6-month plans renew at the same price. Monthly is £1.99 for month 1, then £4.99.
- **Iteration note:** R1 caught the false "same price at renewal" claim for Monthly; R2 approved per-plan renewal facts.

### pricing-AT3 (annual card ribbon, `website/pricing.html:205`)
- **Before:** Most Popular · Best Value
- **Final:** £2.50 a month, paid yearly
- **Iteration note:** R1 replaced the ambiguous "Cheapest per month" with the maths; R2 approved (fits the nowrap ribbon).

### pricing-AT4 (annual card body, `website/pricing.html:220`)
- **Before:** Pay £29.99 once per year. It renews flat at £29.99 next year with zero hikes.
- **Final:** £29.99 today. £29.99 again in 12 months. Covers 5 devices.
- **Iteration note:** R1 fixed "5 browsers" to the canonical 5 devices; R2 approved.

### pricing-AT5 (6-month CTA, `website/pricing.html:252`)
- **Before:** Choose Semi-Annual Plan
- **Final:** Choose 6-Month Plan
- **Iteration note:** R1 replaced "Semi-Annual" jargon and matched sibling title case ("Choose Annual Plan", "Choose Monthly Plan"); also change the JS copy at pricing.html:561.

### pricing-AT6 (Pro section intro, `website/pricing.html:360`)
- **Before:** Every install gives you a 7-day free trial with no card needed. After 7 days, pick a Pro plan to keep all filters active.
- **Final:** After 7 days, ads, cookie banners and trackers come back until you add a key.
- **Iteration note:** R1 approved: states the day-8 consequence plainly; verified ad and tracker rulesets switch off without proActive (background.js:446-482).

### pricing-AT7 (card 'Fast Ad Rules', `website/pricing.html:365-367`)
- **Before:** Fast Ad Rules. Sweepr DeepBlock runs 36,019 fast local rules and 100 live updates.
- **Final:** h3: 36,019 rules inside the extension / p: Your browser checks every request against them before it is sent. I can push 100 more fixes without a store update. It passes 8 of 8 checks in my <a href="/tools/test-lab">test lab</a>.
- **Iteration note:** R1 caught the wrong DNR mechanism, unclear h3/p split and the dropped test-lab proof link; R2 approved.

### pricing-AT8 (FAQ uBO answer, `website/pricing.html:499`)
- **Before:** Pro adds 100 live daily updates, cookie pop-up clicking, Tab RAM Tamer, and direct email support from me.
- **Final:** uBlock Origin Lite is free and good. Pay for Sweepr DeepBlock if you want cookie banners clicked away, idle tabs put to sleep, fixes pushed without a store update, and email support from me.
- **Iteration note:** R1 approved: honest POV on uBlock Origin Lite plus four DeepBlock-only differences; keep the trailing "Read my honest comparison" link (/vs/ublock-origin-lite) and update any FAQPage JSON-LD to match.

### pricing-AT9 (renewal section intro, `website/pricing.html:414`)
- **Before:** Some blockers charge £19 in Year 1 and jump to £99 in Year 2. I keep your renewal rate flat.
- **Final:** My yearly plan is £29.99 in year 1 and £29.99 in year 2. Monthly is £1.99 for month 1, then £4.99.
- **Iteration note:** R1 caught a false renewal claim and an unsourced rival generalisation; R2 approved concrete DeepBlock numbers.

### pricing-AT10 (comparison row label, `website/pricing.html:449-453`)
- **Before:** Typical Competitor £19.00 / £99.00 / £99.00 / £217.00
- **Final:** Name the product and link its public renewal price with the date checked, or delete the row.
- **Iteration note:** R1 approved as a structural fix: no copy can stand on an unnamed "Typical Competitor"; cite a named product with date checked or delete the row.

### pricing-AT11 (payment trust copy, `website/pricing.html:476`)
- **Before:** Pay safely with Visa, Mastercard, Apple Pay, Google Pay, or PayPal. Every plan has a 14-day refund promise.
- **Final:** Pay by card, Apple Pay, Google Pay or PayPal. Stripe or PayPal takes the payment, so I never see your card number. Full refund if you ask within 14 days.
- **Iteration note:** R1 restored the accepted payment methods and corrected the Stripe-only claim (PayPal path); R2 approved.

### pricing-AT12 (glue card, `website/pricing.html:177`)
- **Before:** I keep every plan flat with zero hidden price jumps. Test your browser in my 8-point adblock test lab first.
- **Final:** Yearly renews at £29.99, not more. Test your current blocker in my <a href="/tools/test-lab">8-point lab</a> first.
- **Iteration note:** R1 caught the swap-test "no hidden price jumps" and filler question; R2 approved a falsifiable renewal line with the lab link.

### pricing-AT13 (suite h2, `website/pricing.html:290`)
- **Before:** Sweepr Complete Security Suite (Annual Bundle)
- **Final:** Complete Suite: Pro, Sweepr VPN and Sweepr Cleaner for £89.99 a year
- **Iteration note:** R1 caught the unexplained "all three"; R2 approved the named bundle (63 chars).

### pricing-AT14 (section h2, `website/pricing.html:358`)
- **Before:** What Every Pro License Unlocks
- **Final:** What your key keeps switched on
- **Iteration note:** R1 caught the h2 repeating the intro and a threatening tone on a buying page; R2 approved.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Added privacy/pricing finding: False feature claim on the pricing page: the feature card says Pro "filters AI spam results", and the image alt calls it a "search cleaner". v1.4.1 has no search-result filtering. Evidence: website/pricing.html:402 (alt "Sweepr DeepBlock v1.4.1 MV3 search cleaner and tracker parameter stripping"), website/pricing.html:403 ("Clean Search & Link Protection"), website/pricing.html:404 ("Strips 229 link trackers and filters AI spam results."); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: website/pricing.html:403 "Clean Search &amp; Link Protection" -> "Clean Links"; website/pricing.html:404 "Strips 229 link trackers and filters AI spam results." -> "Strips 229 tracking tags from the links you click."; website/pricing.html:402 alt -> "Sweepr DeepBlock popup with tracking-link stripping switched on"; replace slide-4-scam-shop-search.(webp|png) with /store-assets/deepblock-popup-real.png until a link-stripping capture exists.
- Added action (P0) **Remove "filters AI spam results" from the feature card**: website/pricing.html:404 "Strips 229 link trackers and filters AI spam results." -> "Strips 229 tracking tags from the links you click."; website/pricing.html:403 heading -> "Clean Links"; website/pricing.html:402 alt as in privacyPricing.
