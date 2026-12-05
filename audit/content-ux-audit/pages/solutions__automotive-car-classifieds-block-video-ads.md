# /solutions/automotive-car-classifieds-block-video-ads audit

- URL: `/solutions/automotive-car-classifieds-block-video-ads`
- File: `website/solutions/automotive-car-classifieds-block-video-ads.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D C, E C

**Rationale:** Never names a single car site, so every sentence passes the Site Swap Test for any classifieds vertical; the first FAQ is shared word-for-word with the F1 and IMDb pages ('media portals'). The 'Featured Dealer' honesty note and the filter-safe param note (:224) are the only site-specific value.

**Summary:** Generic vertical page with jargon h1 and a copied FAQ.

## AI tells and rewrites (18)

### solutions__automotive-car-classifieds-block-video-ads-AT1 (AI cliche) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:168` (h1)
- Before: "How to Block Video Ads & Header-Bidding Lag on Car Classifieds"
- Draft: "How to block video ads and slow ad auctions on car classifieds sites"
- Round 1: approved. Critic notes: Approved: 'slow ad auctions' replaces the 'Header-Bidding' jargon, keeps the 'car classifieds' keyword, 68 characters. h1 change is logged as SEO-solutions__automotive-car-classifieds-block-video-ads in registryConflicts; goes to tribunal.
- Final: "How to block video ads and slow ad auctions on car classifieds sites"
- Iteration note: R1 approved: swapped 'Header-Bidding Lag' jargon for 'slow ad auctions', keeping 'car classifieds'; h1 change routed via SEO-solutions__automotive registry conflict.

### solutions__automotive-car-classifieds-block-video-ads-AT2 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:169` (hero intro)
- Before: "Vehicle marketplaces load dozens of Prebid ad auctions, autoplay outstream commercials, and session-replay scripts on every search filter change, slowing down photo galleries and blowing up tab RAM."
- Draft: "Every time you change a filter on a car listing site, a new round of ads can load and slow the photos. Here is what Sweepr DeepBlock blocks, and the paid 'featured' listings it leaves alone."
- Round 1: rejected. Critic notes: C6/C11: 'the paid featured listings it leaves alone' implies a choice; the callout says it cannot block them, because the site serves them itself. C10: 'Here is what ...' is a signpost. Suggested: 'Each time you change a filter on a car listing site, a new round of ad auctions can load and slow the photos. Sweepr DeepBlock blocks those auctions before they load. It cannot remove paid Featured listings, because the site serves them itself.'
  - Revised (round 2 proposal): "Each time you change a filter on a car listing site, a new round of ad auctions can load and slow the photos. Sweepr DeepBlock blocks those auctions before they load. It cannot remove paid Featured listings, because the site serves them itself."
- Round 2: approved. Critic notes: Approved. R1 changed 'leaves alone' to 'cannot remove' for paid listings and cut the signpost; R2 approved.
- Final: "Each time you change a filter on a car listing site, a new round of ad auctions can load and slow the photos. Sweepr DeepBlock blocks those auctions before they load. It cannot remove paid Featured listings, because the site serves them itself."
- Iteration note: R1 changed 'leaves alone' to 'cannot remove' for paid listings and cut the signpost; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT3 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks Prebid/RTB header-bidding SSPs (#1–#3, #13–#31, #52–#55), Teads outstream video ads (#26), and session recorders like Hotjar (#45) and Clarity (#46), while auto-rejecting dealer CMP banners automatically and stripping gclid / fbclid / utm_* params."
- Draft: "It blocks the ad auction networks, Teads video ads and the Hotjar and Clarity session recorders before they load. It rejects the dealer cookie pop-up for you and strips tracking tags like gclid and fbclid from listing links."
- Round 1: rejected. Critic notes: C7: opens with 'It' in a stand-alone answer box; start with 'Sweepr DeepBlock'. C3: 'the ad auction networks' is vague; name two (Criteo, PubMatic). C2: add the Sweepr DeepBlock-specific count: 'strips 229 named tracking tags such as gclid and fbclid'.
  - Revised (round 2 proposal): "Sweepr DeepBlock blocks ad auction networks such as Criteo and PubMatic, Teads video ads, and the Hotjar and Clarity session recorders before they load. It clicks Reject All on dealer cookie pop-ups it knows, and strips 229 named tracking tags, such as gclid and fbclid, from listing links."
- Round 2: approved. Critic notes: Approved. R1 named Criteo and PubMatic and added the 229-tag fact; R2 approved.
- Final: "Sweepr DeepBlock blocks ad auction networks such as Criteo and PubMatic, Teads video ads, and the Hotjar and Clarity session recorders before they load. It clicks Reject All on dealer cookie pop-ups it knows, and strips 229 named tracking tags, such as gclid and fbclid, from listing links."
- Iteration note: R1 named Criteo and PubMatic and added the 229-tag fact; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT4 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:235` (FAQ question)
- Before: "How do static DNR rules and automated cookie auto-reject stop header-bidding lag and sticky video ads on media portals?"
- Draft: "Will search filters still work?"
- Round 1: approved. Critic notes: Approved: the real worry for someone filtering listings, and short.
- Final: "Will search filters still work?"
- Iteration note: R1 approved: replaced a jargon DNR question with the reader's real one about filters.

### solutions__automotive-car-classifieds-block-video-ads-AT5 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:236` (FAQ answer)
- Before: "Static DNR rules intercept SSP auction scripts at the browser network stack before any bidder library initializes, while cookieAutoClose clicks the CMP reject button and unlocks body scroll so you can filter listings immediately."
- Draft: "Yes. Only the 229 named tracking tags are removed from links. Price, mileage and postcode filters stay in the address."
- Round 1: approved. Critic notes: Approved: front-loaded, uses the canonical 229 figure, names the filters that survive. Passes both swap tests.
- Final: "Yes. Only the 229 named tracking tags are removed from links. Price, mileage and postcode filters stay in the address."
- Iteration note: R1 approved: uses the 229-tag fact to answer the filter worry concretely.

### solutions__automotive-car-classifieds-block-video-ads-AT6 (Filler, Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Header-Bidding & Param Shield"
- Draft: "Delete the pill. If a label is needed: "car listing sites guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__automotive-car-classifieds-block-video-ads-AT7 (Feature-not-outcome) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:180` (section h2 (how it works))
- Before: "Stopping Automotive RTB Header-Bidding & Outstream Video Bloat"
- Draft: "What gets blocked on car listing sites"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on car listing sites' is a template slot; it reads the same on every page. Carry a car listing sites detail from the section. Suggested: 'Ad auctions that rerun on every filter change'.
  - Revised (round 2 proposal): "Ad auctions that rerun on every filter change"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Ad auctions that rerun on every filter change"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT8 (Filler) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:211` (amber callout h2)
- Before: "Honest Limitation: First-Party "Featured Dealer" Listings"
- Draft: "What it cannot block on car listing sites"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on car listing sites' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'Paid 'Featured' listings stay: the site serves them'.
  - Revised (round 2 proposal): "Paid Featured listings stay: the site serves them"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "Paid Featured listings stay: the site serves them"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT9 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:218` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for car listing sites in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for car listing sites in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to car listing sites. Suggested: 'Set up for car searches, then snooze comparison tabs'.
  - Revised (round 2 proposal): "Set up for car searches, then snooze comparison tabs"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up for car searches, then snooze comparison tabs"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__automotive-car-classifieds-block-video-ads-AT10 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:230` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about car listing sites"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about car listing sites' works on any page. Give scent for what is answered. Suggested: 'Car site questions: filters and dealer forms'.
  - Revised (round 2 proposal): "Car site questions: filters and dealer forms"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "Car site questions: filters and dealer forms"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT11 (Filler, Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:231` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__automotive-car-classifieds-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:247` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on car listing sites)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real car listing sites captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on car listing sites)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on car listing sites)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on car listing sites)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__automotive-car-classifieds-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:256` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers."
- Draft: "Design mock-up of the extension, not a capture from car listing sites. My real car listing sites screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real car listing sites screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on car listing sites: a video ad blocked before it plays.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on car listing sites."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on car listing sites."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__automotive-car-classifieds-block-video-ads-AT14 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:277` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from car listing sites. My real car listing sites screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real car listing sites screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on car listing sites: an ad slot and cookie banner removed.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on car listing sites."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on car listing sites."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__automotive-car-classifieds-block-video-ads-AT15 (Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:285` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on car listing sites free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on car listing sites free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the car listing sites payoff. Suggested: 'Compare car listings without the ad auctions'.
  - Revised (round 2 proposal): "Compare car listings without the ad auctions"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Compare car listings without the ad auctions"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__automotive-car-classifieds-block-video-ads-AT16 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:286` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the car listing sites payoff, e.g. 'For 7 days, every Pro feature runs on your car searches, with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, every Pro feature runs on your car searches, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, every Pro feature runs on your car searches, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT17 (Filler, Swap Test fail) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:295` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Related guides and comparisons'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Related guides and comparisons"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Related guides and comparisons"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__automotive-car-classifieds-block-video-ads-AT18 (Hedged/neutral) [final]
- Location: `website/solutions/automotive-car-classifieds-block-video-ads.html:352` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- A table of 2-3 named car listing sites tested on a date, with counts of blocked requests per filter change from DevTools
- Dated car listing sites before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/automotive-car-classifieds-block-video-ads.html:247, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real car listing sites page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 13.67 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/automotive-car-classifieds-block-video-ads.html:175 and bullets website/solutions/automotive-car-classifieds-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/automotive-car-classifieds-block-video-ads.html:175), 'how it works' bullets (website/solutions/automotive-car-classifieds-block-video-ads.html:184+) and the table (website/solutions/automotive-car-classifieds-block-video-ads.html:196+). The closing CTA paragraph website/solutions/automotive-car-classifieds-block-video-ads.html:286 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/automotive-car-classifieds-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/automotive-car-classifieds-block-video-ads.html:180 'Stopping Automotive RTB Header-Bidding & Outstream Video Bloat'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on car listing sites'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/automotive-car-classifieds-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Cognitive Load** (Fail): Mobile page is 6994px tall with 80 text elements; the answer to 'will it work on car listing sites?' is buried in rule IDs at website/solutions/automotive-car-classifieds-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/automotive-car-classifieds-block-video-ads.html:247 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not car listing sites); none of the images were captured on car listing sites. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/automotive-car-classifieds-block-video-ads.html:247 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/automotive-car-classifieds-block-video-ads.html:248) leads to site-wide benchmarks, not car listing sites. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/automotive-car-classifieds-block-video-ads.html:289; nothing follows the answer box (website/solutions/automotive-car-classifieds-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__automotive-car-classifieds-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (13 lines over 90ch) in the answer box and section prose (render/solutions__automotive-car-classifieds-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__automotive-car-classifieds-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/automotive-car-classifieds-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/automotive-car-classifieds-block-video-ads.html:352 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on car listing sites: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/automotive-car-classifieds-block-video-ads.html:247 image section uses generic assets only). Fix: Add a dated car listing sites before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/automotive-car-classifieds-block-video-ads.html:286). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/automotive-car-classifieds-block-video-ads.html:168 vs website/solutions/automotive-car-classifieds-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/automotive-car-classifieds-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/automotive-car-classifieds-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/automotive-car-classifieds-block-video-ads.html:231 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/automotive-car-classifieds-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (253, 274): marketing mock-ups presented as verification
- website/solutions/automotive-car-classifieds-block-video-ads.html:286 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `SEO-solutions__automotive-car-classifieds-block-video-ads`: h1 'Header-Bidding Lag' -> 'slow ad auctions'. Why: Plain language; keeps 'Car Classifieds' keyword
- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P1** Name and test real car sites [A / Swap Test; effort Med, impact Med] (website/solutions/automotive-car-classifieds-block-video-ads.html): Test 2-3 named UK listing sites, list what loaded/blocked per site in the table, replace copied FAQ at :235-236.
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/automotive-car-classifieds-block-video-ads.html): Rename h2 at line 247 to 'Screenshots from my test browser (not taken on car listing sites)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real car listing sites proof [A / Proof of Work; effort Med, impact High] (website/solutions/automotive-car-classifieds-block-video-ads.html): Record a dated before/after of one car listing sites page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/automotive-car-classifieds-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/automotive-car-classifieds-block-video-ads.html): Line 286: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/automotive-car-classifieds-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__automotive-car-classifieds-block-video-ads-AT1 (h1, `website/solutions/automotive-car-classifieds-block-video-ads.html:168`)
- **Before:** How to Block Video Ads & Header-Bidding Lag on Car Classifieds
- **Final:** How to block video ads and slow ad auctions on car classifieds sites
- **Iteration note:** R1 approved: swapped 'Header-Bidding Lag' jargon for 'slow ad auctions', keeping 'car classifieds'; h1 change routed via SEO-solutions__automotive registry conflict.

### solutions__automotive-car-classifieds-block-video-ads-AT2 (hero intro, `website/solutions/automotive-car-classifieds-block-video-ads.html:169`)
- **Before:** Vehicle marketplaces load dozens of Prebid ad auctions, autoplay outstream commercials, and session-replay scripts on every search filter change, slowing down photo galleries and blowing up tab RAM.
- **Final:** Each time you change a filter on a car listing site, a new round of ad auctions can load and slow the photos. Sweepr DeepBlock blocks those auctions before they load. It cannot remove paid Featured listings, because the site serves them itself.
- **Iteration note:** R1 changed 'leaves alone' to 'cannot remove' for paid listings and cut the signpost; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT3 (answer box paragraph, `website/solutions/automotive-car-classifieds-block-video-ads.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks Prebid/RTB header-bidding SSPs (#1–#3, #13–#31, #52–#55), Teads outstream video ads (#26), and session recorders like Hotjar (#45) and Clarity (#46), while auto-rejecting dealer CMP banners automatically and stripping gclid / fbclid / utm_* params.
- **Final:** Sweepr DeepBlock blocks ad auction networks such as Criteo and PubMatic, Teads video ads, and the Hotjar and Clarity session recorders before they load. It clicks Reject All on dealer cookie pop-ups it knows, and strips 229 named tracking tags, such as gclid and fbclid, from listing links.
- **Iteration note:** R1 named Criteo and PubMatic and added the 229-tag fact; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT4 (FAQ question, `website/solutions/automotive-car-classifieds-block-video-ads.html:235`)
- **Before:** How do static DNR rules and automated cookie auto-reject stop header-bidding lag and sticky video ads on media portals?
- **Final:** Will search filters still work?
- **Iteration note:** R1 approved: replaced a jargon DNR question with the reader's real one about filters.

### solutions__automotive-car-classifieds-block-video-ads-AT5 (FAQ answer, `website/solutions/automotive-car-classifieds-block-video-ads.html:236`)
- **Before:** Static DNR rules intercept SSP auction scripts at the browser network stack before any bidder library initializes, while cookieAutoClose clicks the CMP reject button and unlocks body scroll so you can filter listings immediately.
- **Final:** Yes. Only the 229 named tracking tags are removed from links. Price, mileage and postcode filters stay in the address.
- **Iteration note:** R1 approved: uses the 229-tag fact to answer the filter worry concretely.

### solutions__automotive-car-classifieds-block-video-ads-AT6 (eyebrow pill above h1, `website/solutions/automotive-car-classifieds-block-video-ads.html:167`)
- **Before:** v1.4.1 • Header-Bidding & Param Shield
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__automotive-car-classifieds-block-video-ads-AT7 (section h2 (how it works), `website/solutions/automotive-car-classifieds-block-video-ads.html:180`)
- **Before:** Stopping Automotive RTB Header-Bidding & Outstream Video Bloat
- **Final:** Ad auctions that rerun on every filter change
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT8 (amber callout h2, `website/solutions/automotive-car-classifieds-block-video-ads.html:211`)
- **Before:** Honest Limitation: First-Party "Featured Dealer" Listings
- **Final:** Paid Featured listings stay: the site serves them
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT9 (setup section h2, `website/solutions/automotive-car-classifieds-block-video-ads.html:218`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up for car searches, then snooze comparison tabs
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__automotive-car-classifieds-block-video-ads-AT10 (FAQ section h2, `website/solutions/automotive-car-classifieds-block-video-ads.html:230`)
- **Before:** Community Questions & Technical Answers
- **Final:** Car site questions: filters and dealer forms
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT11 (pill next to FAQ h2, `website/solutions/automotive-car-classifieds-block-video-ads.html:231`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__automotive-car-classifieds-block-video-ads-AT12 (screenshot section h2, `website/solutions/automotive-car-classifieds-block-video-ads.html:247`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on car listing sites)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__automotive-car-classifieds-block-video-ads-AT13 (figcaption for slide-2-video-streaming.webp (designed marketing slide), `website/solutions/automotive-car-classifieds-block-video-ads.html:256`)
- **Before:** Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- **Final:** Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on car listing sites.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__automotive-car-classifieds-block-video-ads-AT14 (figcaption for slide-1-hero-before-after.webp (designed marketing slide), `website/solutions/automotive-car-classifieds-block-video-ads.html:277`)
- **Before:** Before and after view showing clean web pages with ad slots and consent overlays removed.
- **Final:** Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on car listing sites.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__automotive-car-classifieds-block-video-ads-AT15 (closing CTA h2, `website/solutions/automotive-car-classifieds-block-video-ads.html:285`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Compare car listings without the ad auctions
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__automotive-car-classifieds-block-video-ads-AT16 (closing CTA paragraph, `website/solutions/automotive-car-classifieds-block-video-ads.html:286`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, every Pro feature runs on your car searches, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__automotive-car-classifieds-block-video-ads-AT17 (related links h2, `website/solutions/automotive-car-classifieds-block-video-ads.html:295`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Related guides and comparisons
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__automotive-car-classifieds-block-video-ads-AT18 (mobile sticky bar subline, `website/solutions/automotive-car-classifieds-block-video-ads.html:352`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.
