# order (/order)

**File:** `website/order.html`  
**Grade:** F  
**Pillar grades:** A: D, B: D, C: D, D: F, E: F

**Rationale:** The checkout breaks the site's own pricing promise and uses dark patterns. /order?plan=monthly charges £4.99 today (order.html:1050, 1528-1530) although every plan card promises £1.99 for the first month; the £1.99 only appears through a 90-second inactivity or exit-intent 'Special Introductory Offer' modal (1910-1941) that silently switches an annual buyer to monthly (1951). Both consent boxes are pre-ticked (711, 718) and wallet buttons tick them in code (1970-1971, 2015-2016). The consent says 'Prices may change with notice' (713) against 'Locked-In £29.99/yr Rate' (327). The header ticker shows '38,231+ Ad & Tracker Rules • 36019 C++ DNR Rules' (nav.js:155, screenshot) against the canonical 36,019. Email is posted to the CRM on blur before any purchase or consent (2179-2200).

**Summary:** A Stripe Elements checkout with real wallets wrapped in pre-ticked consent, a fake intro-offer modal, contradictory price promises and wrong product numbers; fix before any paid traffic.

## AI tells and Swap Test failures

### order-AT1 (Swap Test fail, Swap Test FAIL)
- Location: `website/order.html:324` (#bannerTitle (data-ab-paywall-headline))
- Before: "Get Complete Ad & Pop-Up Protection for 2026"
- Draft (round 1): "Your Sweepr DeepBlock order"
- Status: draft

### order-AT2 (Hype adjective)
- Location: `website/order.html:327` (#bannerSubtitle)
- Before: "Block Ads, Cookie Pop-Ups & Trackers with Locked-In £29.99/yr Rate and 14-Day Guarantee."
- Draft (round 1): "5 browsers. Cancel in 1 click. Full refund within 14 days."
- Status: draft

### order-AT3 (Hype adjective)
- Location: `website/order.html:329 + nav.js:155` (data-live-proof-ticker)
- Before: "Verified Live: 38,231+ Ad & Tracker Rules • 36019 C++ DNR Rules • Automated Cookie Auto-Reject"
- Draft (round 1): "36,019 blocking rules · 160 cookie banner tools · v1.4.1"
- Status: draft

### order-AT4 (Filler)
- Location: `website/order.html:321` (data-ab-paywall-badge)
- Before: "✓ 5-Device Pro (£29.99/yr) or 4-App Complete Security Suite (£89.99/yr)"
- Draft (round 1): "Delete (plan tabs below already show the choice)"
- Status: draft

### order-AT5 (Hype adjective)
- Location: `website/order.html:398` (product h2)
- Before: "SWEEPR Deepblock Pro All-Access"
- Draft (round 1): "Sweepr DeepBlock Pro"
- Status: draft

### order-AT6 (Hype adjective)
- Location: `website/order.html:427-444` (summary rows 'Included Free')
- Before: "URL Tracking Parameter Stripper ... INCLUDED FREE / Private Browsing Protection: Stops hidden companies from tracking what you search ... INCLUDED FREE"
- Draft (round 1): "What you get: ads and YouTube ads blocked, cookie banners rejected, 229 tracking tags stripped from links, idle tabs put to sleep. 5 browsers."
- Status: draft

### order-AT7 (Hype adjective)
- Location: `website/order.html:453-466` (RAM Tamer card)
- Before: "⚡ INCLUDED IN PRO / Included Free / ✓ Included. Total Tab & RAM Tamer: Browser Speed & Memory Optimizer"
- Draft (round 1): "Delete the card; RAM Tamer is one line in the list above."
- Status: draft

### order-AT8 (AI cliche, Swap Test FAIL)
- Location: `website/order.html:519-527` (trust badges)
- Before: "14-DAY REFUND 100% RISK-FREE / BANK-GRADE SECURITY 256-BIT SSL ENCRYPTED"
- Draft (round 1): "Card details go straight to Stripe. I never see them. / Refund within 14 days: email me."
- Status: draft

### order-AT9 (AI cliche, Swap Test FAIL)
- Location: `website/order.html:315` (header badge)
- Before: "256-Bit SSL Encrypted Checkout"
- Draft (round 1): "Payments by Stripe"
- Status: draft

### order-AT10 (Hype adjective)
- Location: `website/order.html:541-542` (express header)
- Before: "⚡ 1-Click Express Checkout / Instant Activation"
- Draft (round 1): "Pay with a wallet"
- Status: draft

### order-AT11 (Filler)
- Location: `website/order.html:649` (email label hint)
- Before: "Email Address (For instant license key)"
- Draft (round 1): "Email (I send your key here)"
- Status: draft

### order-AT12 (Hedged/neutral)
- Location: `website/order.html:713` (terms consent text)
- Before: "I agree to pay £29.99 today which will auto renew at £29.99 annually unless I cancel before my next renewal. I can cancel anytime via my online portal. Prices may change with notice."
- Draft (round 1): "Pay £29.99 today. Renews at £29.99 on this date next year unless you cancel at sweeprdeepblock.com/login before then."
- Status: draft

### order-AT13 (Filler)
- Location: `website/order.html:731` (submit button)
- Before: "Complete Secure Order"
- Draft (round 1): "Pay £29.99 and get my key"
- Status: draft

### order-AT14 (AI cliche)
- Location: `website/order.html:737` (guarantee strip)
- Before: "🛡️ 14-Day 100% Money-Back Guarantee · Cancel Anytime in 1 Click"
- Draft (round 1): "Changed your mind? Email me within 14 days for a full refund."
- Status: draft

### order-AT15 (Hype adjective)
- Location: `website/order.html:785-788` (discount modal)
- Before: "SPECIAL INTRODUCTORY OFFER. Get 1st Month of SWEEPR Deepblock for Just £1.99"
- Draft (round 1): "Delete the modal. The £1.99 first month is the normal monthly price and belongs on the Monthly tab."
- Status: draft

### order-AT16 (AI cliche, Swap Test FAIL)
- Location: `website/order.html:886` (modal mock popup button)
- Before: "Boost Browser Speed Now"
- Draft (round 1): "Delete (fake UI)"
- Status: draft

### order-AT17 (Filler)
- Location: `website/order.html:2054` (processing state)
- Before: "PROCESSING SECURE PAYMENT..."
- Draft (round 1): "Taking payment. Do not close this tab."
- Status: draft

### order-AT18 (Hedged/neutral)
- Location: `website/order.html:2083/2155` (generic error)
- Before: "Unable to process payment. Please verify your payment details."
- Draft (round 1): "That payment did not go through and you have not been charged. Check the card details or try another method. Still stuck? Email support@sweeprdeepblock.com."
- Status: draft

### order-AT19 (Filler)
- Location: `website/order.html:2146` (redirect error)
- Before: "Blocked unsafe checkout redirect URL."
- Draft (round 1): "Something went wrong on my side and you have not been charged. Please refresh and try again."
- Status: draft

### order-AT20 (Filler)
- Location: `website/order.html:2123` (Stripe loading error)
- Before: "Secure card payment form is still loading. Please wait a moment or refresh the page."
- Draft (round 1): "The card form is still loading. Wait a few seconds, then press Pay again."
- Status: draft

### order-AT21 (Filler)
- Location: `website/order.html:359` (mobile summary hint)
- Before: "Tap to expand itemized summary & plan breakdown ↓"
- Draft (round 1): "Show what is included"
- Status: draft

## Proof of work to add

- Replace the fake 'PRO EDITION 2026' software box (376-389) with a real cropped screenshot of the popup in its Pro state.
- Under the Chrome Web Store reviews link (747), show the real rating and review count captured on the publish date, or drop the link if there are few reviews.
- Add a real sample confirmation email screenshot ('What happens after you pay') so buyers know the key arrives by email and how to activate.

## Content issues (UX writing)

- **Provide Helpful Microcopy at Friction Points** (Fail): Terms text omits the renewal date (713); no line explains that wallet buttons accept the terms; errors are raw Stripe messages (2102). Fix: Use AT12 with the computed renewal date; add 'By paying with a wallet you agree to the terms above' under the express row; map Stripe decline codes to plain messages (AT18).
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Brand 'SWEEPR Deepblock' (307, 398, 474, 788) vs 'Sweepr DeepBlock' in title/h1; uppercase shouting labels (519-527). Fix: 'Sweepr DeepBlock' everywhere; sentence case.
- **Eliminate Redundancy** (Fail): 'Included' stated 6 times for 3 features (431, 444, 454, 457, 467, 483); refund stated 5 times (363, 519, 737, 807, 840). Fix: One 'What you get' list and one refund line.
- **Use Plain, Everyday Language** (Needs Work): '256-Bit SSL', 'Bank-grade', 'Stripe Link 1-Click', 'Semi-Annual'. Fix: Use AT8/AT9.
- **Front-Load Information** (Needs Work): Price and form start under a 4-row plan tab stack on mobile (screenshots/order.mobile.fold.jpg). Fix: Make plan tabs a 2x2 grid with prices on mobile.
- **Prioritize Action-Oriented Labels** (Needs Work): Submit 'Complete Secure Order' (731) hides the amount. Fix: AT13 with live price.

## UX law issues

- **Cognitive Bias** (Fail): Exit-intent and 90 s inactivity modal (1910-1941) presents the standard £1.99 intro as a 'Special Introductory Offer' with 'Regular £4.99' strikethrough (815). Fix: Delete the modal and its timers; apply the intro on the Monthly tab by default.
- **Error Prevention** (Fail): activateDiscountOffer sets selectedPlan='monthly' (1951) so an annual buyer who clicks 'Apply Intro Offer' is moved to monthly without being told. Fix: Never change the plan from a modal.
- **Flow** (Fail): Modal interrupts checkout after 90 s idle (1912) or when the cursor leaves the window (1927). Fix: Remove both triggers.
- **Choice Overload** (Needs Work): 4 plan tabs + 6 payment methods (PayPal, Google Pay, Apple Pay, card, Revolut Pay, Amazon Pay) above the email field. Fix: Show 3 tabs (annual, monthly, suite via link); express row max 2 wallets by device; card form default; Revolut/Amazon under 'More ways to pay'.
- **Working Memory** (Needs Work): Plan tabs show no price (338-349). Fix: Tab labels 'Annual £29.99', 'Monthly £1.99 then £4.99', '6 months £19.99', 'Suite £89.99'.
- **Law of Similarity** (Needs Work): Hand-drawn brand marks: Google letters coloured individually (557), text 'stripe' logo (606), text 'amazon pay' (625). Fix: Use the official Google Pay / Apple Pay buttons from the Payment Request API and official logo assets.
- **Visibility of System Status** (Needs Work): Card fields have no inline validation messages; errors appear in a single box that scrolls (2167). Fix: Use Stripe Element 'change' events to show per-field errors under each field with aria-live=polite.
- **Fitts's Law** (Needs Work): Checkboxes 13x16 px (render/order.json tapSamples 'INPUT 13x16'). Fix: Remove the checkboxes (see Error Prevention) or make the label row min-h-[44px] with a 20px box.
- **Aesthetic-Usability Effect** (Fail): Fake software box, laptop mock, blur orbs (773-774), 8 contrast fails (render/order.json desktop.contrastFails=8). Fix: Delete decoration; fix contrast to 4.5:1.
- **Peak-End Rule** (Needs Work): Last thing before paying is a stack of uppercase trust badges. Fix: End with the amount, renewal date and refund line.

## Responsive

- **mobile**: Plan tabs stack 4 full-width rows and fill the first screen; form is below the fold (evidence: screenshots/order.mobile.fold.jpg; order.html:337 grid-cols-1). Fix: grid-cols-2 at base, sm:grid-cols-4.
- **mobile**: Header badge wraps to 2 lines beside a 2-line logo (evidence: screenshots/order.mobile.fold.jpg; order.html:313). Fix: Hide the SSL badge below sm.
- **desktop**: Line length up to 184ch (evidence: render/order.json desktop.maxLineCh=184). Fix: max-w-prose on consent and summary text.
- **tablet**: 5 contrast fails at 11-12px (e.g. '1-CLICK EXPRESS CHECKOUT 2.54:1') (evidence: render/order.json tablet.contrastSamples). Fix: text-gray-600 minimum, 14px minimum.
- **mobile**: CVV help is a hover-only tooltip (evidence: order.html:677-682 .tooltip-wrapper). Fix: Put the hint as visible helper text under the CVC field.

## Privacy and pricing trust

- Monthly plan charges £4.99 on first payment by default although every page promises £1.99 (evidence: order.html:1050, 1528-1530; pricing.html:271). Fix: Default isDiscountApplied=true for plan=monthly; server keeps one-per-email guard (server.js eligibleForIntroDiscount).
- Pre-ticked consent checkboxes and auto-ticking on wallet click (evidence: order.html:711, 718, 1970-1971, 2015-2016). Fix: Remove the checkboxes and show the consent sentence above the Pay button ('By paying you agree...'), which is clearer than a pre-ticked box.
- 'Prices may change with notice' contradicts 'Locked-In £29.99/yr Rate' and pricing FAQ 'I never raise prices' (evidence: order.html:713 vs 327 vs pricing.html:491). Fix: Delete the sentence or the lock promise.
- Email sent to CRM as a lead on blur before purchase, with no notice (evidence: order.html:2179-2206, server.js:4824-4859). Fix: Add 'I use this email only to send your key and receipts' under the field; do not create a CRM lead until payment, or disclose abandoned-checkout emails and give an opt-out.
- Tracking on checkout: GA4 loaded eagerly (288) and retargeting_audience_hit 'Order_Page_Abandoners' fires on every page load (nav.js:490-499) (evidence: order.html:288; nav.js:496). Fix: Remove retargeting_audience_hit and GA4 from /order; keep the first-party begin_checkout/purchase beacon only.
- 'Instant Activation', 'Instant Key' while key can fall back to 'Check your confirmation email' (evidence: order.html:542, 745; server.js:3090). Fix: Say 'Your key shows on the next page and by email'.

## SaaS lifecycle

- **Signup/Checkout**: Plan switch modal and pre-ticked boxes create chargeback and refund risk (evidence: order.html:1949-1965, 711-718). Fix: Remove.
- **Signup/Checkout**: No renewal date shown before payment (evidence: order.html:713). Fix: Compute and show the date.
- **Retention/Renewal**: winback=tier_d60 param read then ignored (1497, 1508) (evidence: order.html:1496-1508). Fix: Delete dead winback code or document it.

## Technical and SEO

- Visible headline is a <p> (323); h1 is sr-only (336) (evidence: order.html:323, 336; render/order.json h1Clipped=true). Fix: Make the visible title the h1 and drop the sr-only h1.
- Stripe field labels are not associated with inputs (no for= on 659, 670, 676) (evidence: order.html:659-684). Fix: Add aria-labelledby on the mounted Stripe containers or use Stripe's built-in label option.
- CheckoutPage JSON-LD on a noindex page (evidence: order.html:36). Fix: Delete the JSON-LD.
- Purchase value for monthly is reported as intro price even when £4.99 was charged (evidence: server.js:3111). Fix: Use the actual invoice amount from Stripe.

## What to delete / cut

- #discountModal and its inactivity/exit-intent triggers (order.html:770-895, 1909-1941): dark pattern.
- Fake software box (376-389) and laptop mock with 'Boost Browser Speed Now' (845-891): decoration posing as product.
- 'Included Free' rows and RAM Tamer card (420-469, 478-484): fake add-on stacking.
- Uppercase trust badges 'BANK-GRADE SECURITY', '100% RISK-FREE' (515-530).
- data-live-proof-ticker line (329): shows '38,231+' and 'C++ DNR Rules', both wrong.
- Pre-ticked consent checkboxes (709-723): replace with a plain consent sentence.
- Blur orbs in modal (773-774).
- Dead winback/D60 variables (902-903, 1496-1508).

## Registry conflicts (to tribunal)

- **CRM-forms**: Remove the two consent checkboxes; replace with consent sentence; stop /api/lead on blur. Why: Order form fields are protected.
- **CRM-stripe-coupon**: Apply intro coupon by default on plan=monthly; remove modal path. Why: Billing hook.
- **CRM-event-order_plan_switched**: Plan switching via modal removed; event still fires from tabs. Why: Event volume changes.
- **CRM-event-add_payment_info**: Fire on Pay click instead of email blur. Why: Event timing changes.
- **CRM-event-retargeting_audience_hit**: Stop firing on /order. Why: Analytics event.
- **CRM-ga4-firstparty**: Remove GA4 /metrics script from /order. Why: Analytics transport.
- **CRM-ab-paywall**: Replace data-ab-paywall-headline/subheadline copy with AT1/AT2 for all variants. Why: A/B bandit owns these slots.
- **CL-notes-SOT**: Ticker must show 36,019 not 38,231+. Why: Canonical rule count.

## Actions

### P0

- **Charge £1.99 first month on plan=monthly** [E / Cognitive Bias; effort Low, impact High; website/order.html]: order.html:1528-1530: set isDiscountApplied=true for first-time monthly; delete modal.
- **Remove pre-ticked consent and auto-ticking** [E / Error Prevention; effort Low, impact High; website/order.html]: Delete checkboxes 709-723 and lines 1968-1971, 2003-2017; show consent sentence above #submitBtn.
- **Delete the exit-intent/inactivity modal** [D / Flow; effort Low, impact High; website/order.html]: Remove 770-895 and 1909-1965 (keep URL ?offer=intro handling as a direct monthly-intro selection).
- **Remove 'Prices may change with notice' or the price-lock claims** [E / Cognitive Bias; effort Low, impact High; website/order.html, website/pricing.html, website/terms.html]: Delete 'Prices may change with notice.' at website/order.html:713, and add to website/terms.html pricing section: 'Your renewal price stays the same as the price you signed up at while your subscription stays active.' If the owner will not commit to that, delete 'I never raise prices in Year 2' at website/pricing.html:491 instead.
- **Fix the rule-count ticker** [A / Cognitive Bias; effort Low, impact High; website/order.html, website/nav.js]: Delete data-live-proof-ticker or change nav.js:155 to the static canonical string.

### P1

- **Stop pre-purchase lead capture and checkout retargeting** [E / Cognitive Bias; effort Med, impact High; website/order.html, website/nav.js]: Delete captureOrderLead blur listeners (2203-2206); remove /order from nav.js audience segments; drop GA4 script 288-297.
- **Show renewal date and amount on the Pay button** [B / Prioritize Action-Oriented Labels; effort Low, impact Med; website/order.html]: AT12, AT13.
- **Plain-English error mapping** [B / Provide Helpful Microcopy at Friction Points; effort Med, impact Med; website/order.html]: Map Stripe codes (card_declined, insufficient_funds, expired_card, incorrect_cvc) to short messages that all say 'You have not been charged'.

### P2

- **Official wallet buttons and logos** [C / Law of Similarity; effort Med, impact Med; website/order.html]: Use Stripe Payment Request Button; remove hand-drawn logos.
- **Mobile plan tabs 2x2 with prices** [C / Working Memory; effort Low, impact Med; website/order.html]: grid-cols-2; add prices to labels.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### order-AT1 (#bannerTitle (data-ab-paywall-headline), `website/order.html:324`)
- **Before:** Get Complete Ad & Pop-Up Protection for 2026
- **Final:** Your Sweepr DeepBlock order
- **Iteration note:** R1 approved: calm, factual checkout header; log in registryConflicts as the control arm of CRM-ab-paywall (data-ab-paywall-headline).

### order-AT2 (#bannerSubtitle, `website/order.html:327`)
- **Before:** Block Ads, Cookie Pop-Ups & Trackers with Locked-In £29.99/yr Rate and 14-Day Guarantee.
- **Final:** One key covers 5 devices. Cancel at /login in 1 click, or ask for a full refund within 14 days.
- **Iteration note:** R1 fixed "5 browsers" and a rhythm triplet; R2 approved, also to be applied in activateDiscountOffer (order.html:1958-1960).

### order-AT3 (data-live-proof-ticker, `website/order.html:329 + nav.js:155`)
- **Before:** Verified Live: 38,231+ Ad & Tracker Rules • 36019 C++ DNR Rules • Automated Cookie Auto-Reject
- **Final:** 36,019 blocking rules · 160 cookie banner tools · v1.4.1
- **Iteration note:** R1 approved: removed the false "38,231+" and "C++" claims; source copy lives at nav.js:155.

### order-AT4 (data-ab-paywall-badge, `website/order.html:321`)
- **Before:** ✓ 5-Device Pro (£29.99/yr) or 4-App Complete Security Suite (£89.99/yr)
- **Final:** Delete (plan tabs below already show the choice)
- **Iteration note:** R1 approved deletion: the plan tabs already show the choice; log removal of data-ab-paywall-badge under CRM-ab-paywall.

### order-AT5 (product h2, `website/order.html:398`)
- **Before:** SWEEPR Deepblock Pro All-Access
- **Final:** Sweepr DeepBlock Pro
- **Iteration note:** R1 approved: correct brand name, "All-Access" hype cut; check the h2 switches for the Suite plan.

### order-AT6 (summary rows 'Included Free', `website/order.html:427-444`)
- **Before:** URL Tracking Parameter Stripper ... INCLUDED FREE / Private Browsing Protection: Stops hidden companies from tracking what you search ... INCLUDED FREE
- **Final:** Rows, each tagged 'Included': Ads and YouTube ads blocked / Cookie banners rejected / 229 tracking tags stripped from links / Idle tabs put to sleep
- **Iteration note:** R1 kept scannable rows, cut the false "INCLUDED FREE" and the "ads and YouTube ads" repeat; R2 approved.

### order-AT7 (RAM Tamer card, `website/order.html:453-466`)
- **Before:** ⚡ INCLUDED IN PRO / Included Free / ✓ Included. Total Tab & RAM Tamer: Browser Speed & Memory Optimizer
- **Final:** Delete the card; RAM Tamer is one line in the list above.
- **Iteration note:** R1 approved deletion: the card triple-labels one feature already in the list.

### order-AT8 (trust badges, `website/order.html:519-527`)
- **Before:** 14-DAY REFUND 100% RISK-FREE / BANK-GRADE SECURITY 256-BIT SSL ENCRYPTED
- **Final:** [DELETE] Repeats the Stripe and refund facts already in the header badge (AT9) and guarantee line (AT14).
- **Iteration note:** R1 caught the third repeat of the Stripe and refund facts plus a PayPal error; R2 approved deletion.

### order-AT9 (header badge, `website/order.html:315`)
- **Before:** 256-Bit SSL Encrypted Checkout
- **Final:** Card payments by Stripe
- **Iteration note:** R1 caught "Payments by Stripe" being wrong for PayPal; R2 approved.

### order-AT10 (express header, `website/order.html:541-542`)
- **Before:** ⚡ 1-Click Express Checkout / Instant Activation
- **Final:** Pay with a wallet
- **Iteration note:** R1 approved: cut "1-Click" and "Instant Activation" hype; plain label over the PayPal/Google Pay/Apple Pay buttons.

### order-AT11 (email label hint, `website/order.html:649`)
- **Before:** Email Address (For instant license key)
- **Final:** Email (I send your key here)
- **Iteration note:** R1 approved: says why the email is needed, in plain words.

### order-AT12 (terms consent text, `website/order.html:713`)
- **Before:** I agree to pay £29.99 today which will auto renew at £29.99 annually unless I cancel before my next renewal. I can cancel anytime via my online portal. Prices may change with notice.
- **Final:** Annual: I agree to pay £29.99 today. It renews at £29.99 each year until I cancel at /login. / 6-month: I agree to pay £19.99 today. It renews at £19.99 every 6 months until I cancel at /login. / Monthly: I agree to pay £1.99 today. From month 2 it renews at £4.99 a month until I cancel at /login.
- **Iteration note:** R1 restored the first-person consent form and caught the missing Monthly variant; R2 approved per-plan text (CRM-forms; build from localized pricing; owner to confirm dropping "Prices may change with notice").

### order-AT13 (submit button, `website/order.html:731`)
- **Before:** Complete Secure Order
- **Final:** Pay £29.99 and get my key
- **Iteration note:** R1 approved: says what happens next; build it from totalFormatted (order.html:1337) so Monthly reads "Pay £1.99..."; wallet labels unchanged.

### order-AT14 (guarantee strip, `website/order.html:737`)
- **Before:** 🛡️ 14-Day 100% Money-Back Guarantee · Cancel Anytime in 1 Click
- **Final:** Full refund if you ask within 14 days. Cancel in 1 click at /login.
- **Iteration note:** R1 caught a back-to-front "Changed your mind?" lead and the dropped 1-click cancel; R2 approved.

### order-AT15 (discount modal, `website/order.html:785-788`)
- **Before:** SPECIAL INTRODUCTORY OFFER. Get 1st Month of SWEEPR Deepblock for Just £1.99
- **Final:** [DELETE] Remove the modal only after applyDiscount defaults to true for the Monthly plan (order.html:1528, server.js:4929); log under CRM-stripe-coupon.
- **Iteration note:** R1 caught that deleting the modal would drop the £1.99 first month (isDiscountApplied gates applyDiscount); R2 approved deletion only after Monthly defaults applyDiscount to true (CRM-stripe-coupon).

### order-AT16 (modal mock popup button, `website/order.html:886`)
- **Before:** Boost Browser Speed Now
- **Final:** Delete (fake UI)
- **Iteration note:** R1 approved deletion: fake UI inside a mock popup.

### order-AT17 (processing state, `website/order.html:2054`)
- **Before:** PROCESSING SECURE PAYMENT...
- **Final:** Taking payment. Do not close this tab.
- **Iteration note:** R1 approved: tells the person what is happening and what not to do; drop the "uppercase" class so it is not shouted.

### order-AT18 (generic error, `website/order.html:2083/2155`)
- **Before:** Unable to process payment. Please verify your payment details.
- **Final:** That payment did not go through and you have not been charged. Try again or pick another way to pay. Still stuck? Email support@sweeprdeepblock.com.
- **Iteration note:** R1 caught card advice on the wallet path and the analytics payload change; R2 approved (CRM-event-order_payment_error).

### order-AT19 (redirect error, `website/order.html:2146`)
- **Before:** Blocked unsafe checkout redirect URL.
- **Final:** Something went wrong on my side. Please do not pay again. Email support@sweeprdeepblock.com and I will check your order.
- **Iteration note:** R1 caught a "not charged" promise after the subscription exists; R2 approved a safe recovery step.

### order-AT20 (Stripe loading error, `website/order.html:2123`)
- **Before:** Secure card payment form is still loading. Please wait a moment or refresh the page.
- **Final:** The card form is still loading. Wait a few seconds, then try again.
- **Iteration note:** R1 caught "press Pay again" breaking with wallet labels; R2 approved.

### order-AT21 (mobile summary hint, `website/order.html:359`)
- **Before:** Tap to expand itemized summary & plan breakdown ↓
- **Final:** Show what is included
- **Iteration note:** R1 approved: short action label; swap to "Hide what is included" when open.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected lifecycle[0] -> fix: "Delete the plan-switch modal (website/order.html:1949-1965) and remove the checked attribute from the pre-ticked boxes at website/order.html:711-718 so each consent is an explicit opt-in."
- Added registry conflict `CRM-checkout-plan-param`: order.html:1528-1530: apply the £1.99 intro by default when /order?plan=monthly is opened by a first-time buyer; delete the plan-switch modal. Why: Changes what the ?plan=monthly funnel URL charges and shows.
- Corrected actions[3] -> fix: "Delete 'Prices may change with notice.' at website/order.html:713, and add to website/terms.html pricing section: 'Your renewal price stays the same as the price you signed up at while your subscription stays active.' If the owner will not commit to that, delete 'I never raise prices in Year 2' at website/pricing.html:491 instead."
