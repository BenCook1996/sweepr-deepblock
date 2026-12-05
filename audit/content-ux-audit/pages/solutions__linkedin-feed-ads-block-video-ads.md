# /solutions/linkedin-feed-ads-block-video-ads audit

- URL: `/solutions/linkedin-feed-ads-block-video-ads`
- File: `website/solutions/linkedin-feed-ads-block-video-ads.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D C, E C

**Rationale:** The honest limit (promoted posts come from LinkedIn's own API and may return after class-hash changes) is the most useful thing on the page, but the answer h2 literally embeds the target search string in quotes, and the honest answer is buried under rule IDs.

**Summary:** Honest substance hidden behind a keyword-stuffed heading.

## AI tells and rewrites (16)

### solutions__linkedin-feed-ads-block-video-ads-AT1 (Filler) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:169` (hero intro)
- Before: "Looking for a Chrome or Firefox extension that stops LinkedIn ads and retargeting beacons? Here is what MV3 DNR rules block automatically, and how Element Zapper handles first-party feed promos."
- Draft: "LinkedIn ads come in two kinds: outside tracking pixels, which can be blocked, and promoted posts, which LinkedIn serves itself. Here is what Sweepr DeepBlock does with each."
- Round 1: rejected. Critic notes: C6: tracking pixels are not ads, so 'LinkedIn ads come in two kinds: outside tracking pixels' conflates them. 'Here is what... does with each' is throat-clearing. Suggest: 'Sweepr DeepBlock blocks the outside ad and tracking scripts on LinkedIn. Promoted posts come from LinkedIn itself, so you hide those by hand.'
  - Revised (round 2 proposal): "Sweepr DeepBlock blocks the outside ad and tracking scripts on LinkedIn. Promoted posts come from LinkedIn itself, so you hide those by hand."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Sweepr DeepBlock blocks the outside ad and tracking scripts on LinkedIn. Promoted posts come from LinkedIn itself, so you hide those by hand."
- Iteration note: R1 caught pixels being called ads and throat-clearing; R2 splits blocked scripts from hand-hidden posts.

### solutions__linkedin-feed-ads-block-video-ads-AT2 (AI cliche, Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:174` (answer box h2)
- Before: "How does SWEEPR Deepblock address "block ads on linkedin extension" (LinkedIn Ad Blocker Extension for Chrome & Firefox: Hide Promoted Feed Ads)?"
- Draft: "Can an extension hide LinkedIn ads?"
- Round 1: approved. Critic notes: Pass: the reader's question in plain words; replaces a quoted search string.
- Final: "Can an extension hide LinkedIn ads?"
- Iteration note: R1 pass: removed the pasted keyword string from the heading.

### solutions__linkedin-feed-ads-block-video-ads-AT3 (Feature-not-outcome) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks LinkedIn's third-party ad/retargeting pixels via static DNR rules (#1, #2, #23 adsrvr.org, #43–#48), strips utm_* and click IDs on outbound feed links via tracker_params.json (#6), and provides Hide Element (Element Zapper) to collapse persistent promoted feed and sidebar cards without breaking infinite scroll."
- Draft: "Partly. Sweepr DeepBlock blocks the outside ad and tracking pixels and strips tracking tags from links you open from the feed. Promoted posts come from LinkedIn itself, so it cannot block them at the network. You can hide sidebar ads with one right-click, but feed posts may come back when LinkedIn changes its page code."
- Round 1: rejected. Critic notes: Honest and front-loaded ('Partly'): good POV. C6: 'one right-click' is three actions (right-click, choose Hide distracting element on this page, click the card), and the zapper is Pro. C3: 'outside ad and tracking pixels': name one or two, e.g. 'The Trade Desk and Google'. C8: 'at the network' is jargon; write 'so it cannot block them before they load'.
  - Revised (round 2 proposal): "Partly. Sweepr DeepBlock blocks outside ad and tracking scripts, such as The Trade Desk and Google's, and strips tracking tags from links you open from the feed. Promoted posts come from LinkedIn itself, so it cannot block them before they load. To hide a right-rail ad card, right-click it, choose Hide distracting element on this page, then click the card (a Pro feature). Feed posts may come back when LinkedIn changes its page code."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Partly. Sweepr DeepBlock blocks outside ad and tracking scripts, such as The Trade Desk and Google's, and strips tracking tags from links you open from the feed. Promoted posts come from LinkedIn itself, so it cannot block them before they load. To hide a right-rail ad card, right-click it, choose Hide distracting element on this page, then click the card (a Pro feature). Feed posts may come back when LinkedIn changes its page code."
- Iteration note: R1 caught 'one right-click' and vague pixels; R2 names The Trade Desk and the 3-step hide.

### solutions__linkedin-feed-ads-block-video-ads-AT4 (Filler, Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • LinkedIn Extension Guide"
- Draft: "Delete the pill. If a label is needed: "LinkedIn guide""
- Round 1: rejected. Critic notes: C10/C4: the draft offers two outcomes ('Delete the pill' or a fallback label), so the builder must choose. Commit to one: 'Delete the pill.' The version string and 'Shield' add nothing the h1 does not already say. Drop the fallback.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: R2 pass: one clear action. Final normalised to the [DELETE] form.
- Final: "[DELETE] Eyebrow pill repeats the h1 and adds a version string."
- Iteration note: R1 caught a two-option instruction; R2 committed to deleting the pill.

### solutions__linkedin-feed-ads-block-video-ads-AT5 (Feature-not-outcome) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:180` (section h2 (how it works))
- Before: "Why LinkedIn Promoted Posts Require Both DNR & Element Zapper"
- Draft: "What gets blocked on LinkedIn"
- Round 1: rejected. Critic notes: Site Swap fail: swap the site name and the heading still works. It also drops the mechanism the before named. Name what happens on this site: e.g. 'LinkedIn: tracking pixels blocked, promoted posts hidden by hand'.
  - Revised (round 2 proposal): "LinkedIn: tracking pixels blocked, promoted posts hidden by hand"
- Round 2: approved. Critic notes: R2 pass: site-specific result with its mechanism; under 70 characters.
- Final: "LinkedIn: tracking pixels blocked, promoted posts hidden by hand"
- Iteration note: R1 caught a site-swappable heading; R2 names the on-site result.

### solutions__linkedin-feed-ads-block-video-ads-AT6 (Filler) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:210` (amber callout h2)
- Before: "Honest Limitation: First-Party GraphQL Promoted Posts & Mobile App"
- Draft: "What it cannot block on LinkedIn"
- Round 1: rejected. Critic notes: Site Swap fail, and it reads as a hedge with no answer. The before named the real limits: promoted posts served in LinkedIn's own feed data, and the mobile app. Put the limit in the heading: 'Promoted posts need hiding by hand; the app is out of reach'.
  - Revised (round 2 proposal): "Promoted posts need hiding by hand; the app is out of reach"
- Round 2: approved. Critic notes: R2 pass: puts the real limit in the heading.
- Final: "Promoted posts need hiding by hand; the app is out of reach"
- Iteration note: R1 caught a hedge that dropped the named limit; R2 states it.

### solutions__linkedin-feed-ads-block-video-ads-AT7 (Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for LinkedIn in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for X in 3 steps' fits every guide. Front-load the step that is specific to this site: e.g. 'Set up for LinkedIn, then hide the right-rail ad cards'.
  - Revised (round 2 proposal): "Set up for LinkedIn, then hide the right-rail ad cards"
- Round 2: approved. Critic notes: R2 pass: front-loads the site-specific step.
- Final: "Set up for LinkedIn, then hide the right-rail ad cards"
- Iteration note: R1 caught a site-swappable setup heading; R2 front-loads the site-specific step.

### solutions__linkedin-feed-ads-block-video-ads-AT8 (Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about LinkedIn"
- Round 1: rejected. Critic notes: Site Swap fail and weak information scent: 'Questions about X' fits any page. Name the questions the section answers: e.g. 'Scrolling, messages and Easy Apply: your questions'.
  - Revised (round 2 proposal): "Scrolling, messages and Easy Apply: your questions"
- Round 2: approved. Critic notes: R2 pass: names the questions the section answers.
- Final: "Scrolling, messages and Easy Apply: your questions"
- Iteration note: R1 caught a site-swappable FAQ heading; R2 names the actual questions.

### solutions__linkedin-feed-ads-block-video-ads-AT9 (Filler, Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Pass: 'Verified Research' claims a test that no artifact on the page backs (C6). Deleting is correct.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 pass: removes an unbacked 'Verified Research' badge.

### solutions__linkedin-feed-ads-block-video-ads-AT10 (Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:246` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on LinkedIn)"
- Round 1: rejected. Critic notes: Rule breach: never call marketing mock-ups 'screenshots'. This section mixes store-asset slides (designed mock-ups showing YouTube and a sample news site) with a DevTools capture and a popup capture; 'Screenshots from my test browser' calls the mock-ups screenshots, and 'my test browser' cannot be checked. Rewrite as 'Mock-ups and captures of the extension (none taken on LinkedIn)'. Keep it under ~60 characters.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on LinkedIn)"
- Round 2: approved. Critic notes: R2 pass: no longer calls mock-ups screenshots; says where they were not taken.
- Final: "Mock-ups and captures (none taken on LinkedIn)"
- Iteration note: R1 caught mock-ups labelled as screenshots; R2 labels them as mock-ups and captures.

### solutions__linkedin-feed-ads-block-video-ads-AT11 (Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:255` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers."
- Draft: "Design mock-up of the extension, not a capture from LinkedIn. My real LinkedIn screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on LinkedIn.' A YouTube pre-roll mock-up is off-topic on a LinkedIn page; consider swapping the image.
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on LinkedIn."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on LinkedIn."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows.

### solutions__linkedin-feed-ads-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:276` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from LinkedIn. My real LinkedIn screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on LinkedIn.'
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on LinkedIn."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on LinkedIn."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows.

### solutions__linkedin-feed-ads-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:284` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on LinkedIn free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: the same trial offer appears on all 40 guides, only the name changes. It also repeats the paragraph below ('Every Pro feature is free for 7 days'), C10. Make the h2 the result on this site and leave the offer to the paragraph: e.g. 'Block LinkedIn's outside trackers and hide right-rail ads'. Under 60 characters.
  - Revised (round 2 proposal): "Block LinkedIn's outside trackers and hide right-rail ads"
- Round 2: approved. Critic notes: R2 pass: names the result on this site and no longer repeats the 7-day offer in the paragraph.
- Final: "Block LinkedIn's outside trackers and hide right-rail ads"
- Iteration note: R1 caught a site-swappable CTA that repeated the trial line; R2 names the on-site result.

### solutions__linkedin-feed-ads-block-video-ads-AT14 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:285` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: approved. Critic notes: Pass: every figure matches BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Replaces a rule-count dump the reader cannot act on. Competitor Swap passes on the no-card trial and prices. The site hook belongs in the h2 above, which must not repeat the 7-day offer.
- Final: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Iteration note: R1 pass: swapped a 36,019-rule spec dump for the exact trial and price facts.

### solutions__linkedin-feed-ads-block-video-ads-AT15 (Filler, Swap Test fail) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:294` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: C9 information scent: 'More guides like this' does not say what is behind the links (X, Reddit, UTM and Threads guides). Name the topics: e.g. 'More social feed and link-tracking guides'.
  - Revised (round 2 proposal): "More social feed and link-tracking guides"
- Round 2: approved. Critic notes: R2 pass: names the linked topics, so the heading has information scent.
- Final: "More social feed and link-tracking guides"
- Iteration note: R1 caught a vague 'more guides' label; R2 names the linked topics.

### solutions__linkedin-feed-ads-block-video-ads-AT16 (Hedged/neutral) [final]
- Location: `website/solutions/linkedin-feed-ads-block-video-ads.html:346` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Pass: pairs with the 'Install Now' button, front-loaded, 5 words, accurate (no card at install). The refund line belongs after purchase, not before install.
- Final: "7 days free. No card."
- Iteration note: R1 pass: swapped a refund line for the no-card trial fact that matters before install.

## Proof of work to add

- Screenshot of the LinkedIn right rail before/after a zap, plus a note of how long the zap lasted before LinkedIn's next class change
- Dated LinkedIn before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/linkedin-feed-ads-block-video-ads.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real LinkedIn page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Front-Load Information** (Fail): website/solutions/linkedin-feed-ads-block-video-ads.html:174 h2 contains the literal query '"block ads on linkedin extension"'; the key limit sits at :212. Fix: Use the h2 and answer drafts; the limit moves into sentence 3 of the answer.
- **Use Plain, Everyday Language** (Fail): FKGL 13.67 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/linkedin-feed-ads-block-video-ads.html:175 and bullets website/solutions/linkedin-feed-ads-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/linkedin-feed-ads-block-video-ads.html:175), 'how it works' bullets (website/solutions/linkedin-feed-ads-block-video-ads.html:184+) and the table (website/solutions/linkedin-feed-ads-block-video-ads.html:195+). The closing CTA paragraph website/solutions/linkedin-feed-ads-block-video-ads.html:285 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/linkedin-feed-ads-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/linkedin-feed-ads-block-video-ads.html:180 'Why LinkedIn Promoted Posts Require Both DNR & Element Zapper'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on LinkedIn'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/linkedin-feed-ads-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Cognitive Load** (Fail): Mobile page is 6984px tall with 79 text elements; the answer to 'will it work on LinkedIn?' is buried in rule IDs at website/solutions/linkedin-feed-ads-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/linkedin-feed-ads-block-video-ads.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not LinkedIn); none of the images were captured on LinkedIn. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/linkedin-feed-ads-block-video-ads.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/linkedin-feed-ads-block-video-ads.html:247) leads to site-wide benchmarks, not LinkedIn. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/linkedin-feed-ads-block-video-ads.html:288; nothing follows the answer box (website/solutions/linkedin-feed-ads-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__linkedin-feed-ads-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (10 lines over 90ch) in the answer box and section prose (render/solutions__linkedin-feed-ads-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__linkedin-feed-ads-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/linkedin-feed-ads-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/linkedin-feed-ads-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on LinkedIn: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/linkedin-feed-ads-block-video-ads.html:246 image section uses generic assets only). Fix: Add a dated LinkedIn before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/linkedin-feed-ads-block-video-ads.html:285). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Visible keyword stuffing in a heading (website/solutions/linkedin-feed-ads-block-video-ads.html:174). Fix: Replace with draft; the h1 already carries the keyword.
- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/linkedin-feed-ads-block-video-ads.html:168 vs website/solutions/linkedin-feed-ads-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/linkedin-feed-ads-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/linkedin-feed-ads-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/linkedin-feed-ads-block-video-ads.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/linkedin-feed-ads-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (252, 273): marketing mock-ups presented as verification
- website/solutions/linkedin-feed-ads-block-video-ads.html:285 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Remove the quoted search string from the answer h2 [A / Information Scent; effort Low, impact Med] (website/solutions/linkedin-feed-ads-block-video-ads.html): Replace :174 with 'Can an extension hide LinkedIn ads?'
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/linkedin-feed-ads-block-video-ads.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on LinkedIn)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real LinkedIn proof [A / Proof of Work; effort Med, impact High] (website/solutions/linkedin-feed-ads-block-video-ads.html): Record a dated before/after of one LinkedIn page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/linkedin-feed-ads-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/linkedin-feed-ads-block-video-ads.html): Line 285: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/linkedin-feed-ads-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.
