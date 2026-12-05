# /solutions/dailymotion-vimeo-embeds-block-video-ads audit

- URL: `/solutions/dailymotion-vimeo-embeds-block-video-ads`
- File: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html`
- Grade: **C**  
- Pillars: A C, B D, C C, D C, E C

**Rationale:** All cited rules exist (#26 teads, #59 connatix, #60 primis, #61 aniview, #9 ad_status surrogate) and the SSAI limit is explained well; FAQs are on-topic. Held back by corporate 'address' phrasing, a '0ms' claim with no measurement, and FKGL 12.6.

**Summary:** One of the better pages; needs plain language and real proof.

## AI tells and rewrites (16)

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT1 (Hedged/neutral) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:174` (answer box h2)
- Before: "How does SWEEPR Deepblock address embedded ads on video players across the web without anti-adblock warnings?"
- Draft: "Can I skip pre-roll ads on Dailymotion and news-site players?"
- Round 1: approved. Critic notes: Approved: concrete, site-specific, the question people search.
- Final: "Can I skip pre-roll ads on Dailymotion and news-site players?"
- Iteration note: R1 approved: replaced the hedged 'How does SWEEPR address...' with the reader's question.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT2 (Feature-not-outcome) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks third-party VAST/IMA video ad networks via static DNR rules (#40 ||imasdk.googleapis.com^, #1 ||doubleclick.net^, #26 ||teads.tv^, #59 ||connatix.com^, #60 ||primis.tech^, #61 ||aniview.com^, and surrogate #9 ad_status.js), while deepstealth-main.js stubs window.google.ima so Dailymotion and embedded players skip straight to content."
- Draft: "Yes, when the ad comes from a separate ad server. Sweepr DeepBlock blocks the ad request, then tells the player the ad is done, so the video starts at once. It also blocks the floating corner players from Teads, Connatix, Primis and Aniview."
- Round 1: rejected. Critic notes: Good, specific and passes both swap tests. One accuracy fix: the ad-finished stand-in only covers Google's IMA player (deepstealth-main.js:376-424), so 'when the ad comes from a separate ad server' overreaches. A non-IMA VAST player can still stall. Say: 'Yes, when the player gets its ads from Google's ad service.'
  - Revised (round 2 proposal): "Yes, when the player gets its ads from Google's ad service. Sweepr DeepBlock blocks the ad request, then tells the player the ad is done, so the video starts. It also blocks the floating corner players from Teads, Connatix, Primis and Aniview."
- Round 2: approved. Critic notes: Approved. R1 narrowed the stand-in to Google's ad service, which is all it covers; R2 approved.
- Final: "Yes, when the player gets its ads from Google's ad service. Sweepr DeepBlock blocks the ad request, then tells the player the ad is done, so the video starts. It also blocks the floating corner players from Teads, Connatix, Primis and Aniview."
- Iteration note: R1 narrowed the stand-in to Google's ad service, which is all it covers; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT3 (Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:235` (FAQ answer)
- Before: "DNR rules #1 and #40 cancel the external VAST/IMA requests, while deepstealth-main.js supplies the expected window.google.ima API events so the player thinks the ad slot finished in 0ms and immediately starts playback."
- Draft: "Rules block the ad request. A stand-in script then tells the player the ad has finished, so it moves straight to the video."
- Round 1: rejected. Critic notes: C10: this FAQ answer repeats the answer box (AT2) almost word for word. The FAQ asks about 'DNR rules and IMA SDK surrogates', so give the detail AT2 leaves out: 'The block rules stop the request to imasdk.googleapis.com. A stand-in for Google's IMA player code then reports "all ads completed", so the player starts the video.'
  - Revised (round 2 proposal): "The block rules stop the request to imasdk.googleapis.com. A stand-in for Google's IMA player code then reports "all ads completed", so the player starts the video."
- Round 2: approved. Critic notes: Approved. R1 cut the repeat of the answer box and added the imasdk detail; R2 approved.
- Final: "The block rules stop the request to imasdk.googleapis.com. A stand-in for Google's IMA player code then reports "all ads completed", so the player starts the video."
- Iteration note: R1 cut the repeat of the answer box and added the imasdk detail; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT4 (Filler, Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Video Embed & IMA Stub Shield"
- Draft: "Delete the pill. If a label is needed: "Dailymotion guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT5 (Feature-not-outcome) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:180` (section h2 (how it works))
- Before: "VAST/IMA Video Ad Blocking & Surrogate Playback Continuity"
- Draft: "What gets blocked on Dailymotion"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on Dailymotion' is a template slot; it reads the same on every page. Carry a Dailymotion detail from the section. Suggested: 'Pre-rolls and floating Teads, Connatix and Primis players'.
  - Revised (round 2 proposal): "Pre-rolls and floating Teads, Connatix and Primis players"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Pre-rolls and floating Teads, Connatix and Primis players"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT6 (Filler) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:210` (amber callout h2)
- Before: "Honest Scope: Vimeo Embeds vs Server-Side Stitched (SSAI) Video"
- Draft: "What it cannot block on Dailymotion"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on Dailymotion' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'Ads stitched into the video stream stay'.
  - Revised (round 2 proposal): "Ads stitched into the video stream stay"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "Ads stitched into the video stream stay"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT7 (Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for Dailymotion in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for Dailymotion in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to Dailymotion. Suggested: 'Set up, then test the ad stand-in in the Test Lab'.
  - Revised (round 2 proposal): "Set up, then test the ad stand-in in the Test Lab"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up, then test the ad stand-in in the Test Lab"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT8 (Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about Dailymotion"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about Dailymotion' works on any page. Give scent for what is answered. Suggested: 'Video player questions: pre-rolls and floating boxes'.
  - Revised (round 2 proposal): "Video player questions: pre-rolls and floating boxes"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "Video player questions: pre-rolls and floating boxes"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT9 (Filler, Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT10 (Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:246` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on Dailymotion)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real Dailymotion captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on Dailymotion)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on Dailymotion)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on Dailymotion)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT11 (Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:255` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers."
- Draft: "Design mock-up of the extension, not a capture from Dailymotion. My real Dailymotion screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real Dailymotion screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on Dailymotion: a video ad blocked before it plays.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Dailymotion."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Dailymotion."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:276` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from Dailymotion. My real Dailymotion screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real Dailymotion screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on Dailymotion: an ad slot and cookie banner removed.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Dailymotion."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Dailymotion."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:284` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on Dailymotion free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on Dailymotion free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the Dailymotion payoff. Suggested: 'Start embedded videos without the pre-roll wait'.
  - Revised (round 2 proposal): "Skip pre-rolls from Google's ad service on embedded videos"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Skip pre-rolls from Google's ad service on embedded videos"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT14 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:285` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the Dailymotion payoff, e.g. 'For 7 days, pre-roll blocking runs on every embedded player, with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, the pre-roll stand-in runs on embedded players, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, the pre-roll stand-in runs on embedded players, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT15 (Filler, Swap Test fail) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:294` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Related guides and comparisons'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Related guides and comparisons"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Related guides and comparisons"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT16 (Hedged/neutral) [final]
- Location: `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:346` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- Recording of a news article with a Dailymotion embed: pre-roll with extension off, instant start with it on; dated
- Dated Dailymotion before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real Dailymotion page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 12.55 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:175 and bullets website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:175), 'how it works' bullets (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:184+) and the table (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:195+). The closing CTA paragraph website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:285 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:180 'VAST/IMA Video Ad Blocking & Surrogate Playback Continuity'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on Dailymotion'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Cognitive Load** (Fail): Mobile page is 6820px tall with 80 text elements; the answer to 'will it work on Dailymotion?' is buried in rule IDs at website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not Dailymotion); none of the images were captured on Dailymotion. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:247) leads to site-wide benchmarks, not Dailymotion. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:288; nothing follows the answer box (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__dailymotion-vimeo-embeds-block-video-ads.json mobile tapUnder44=2 tapUnder24=3; samples ['/download 82x20', 'Free Adblock Test Lab 171x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (11 lines over 90ch) in the answer box and section prose (render/solutions__dailymotion-vimeo-embeds-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__dailymotion-vimeo-embeds-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on Dailymotion: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:246 image section uses generic assets only). Fix: Add a dated Dailymotion before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:285). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:168 vs website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/dailymotion-vimeo-embeds-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (252, 273): marketing mock-ups presented as verification
- website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:285 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on Dailymotion)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real Dailymotion proof [A / Proof of Work; effort Med, impact High] (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html): Record a dated before/after of one Dailymotion page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html): Line 285: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/dailymotion-vimeo-embeds-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT1 (answer box h2, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:174`)
- **Before:** How does SWEEPR Deepblock address embedded ads on video players across the web without anti-adblock warnings?
- **Final:** Can I skip pre-roll ads on Dailymotion and news-site players?
- **Iteration note:** R1 approved: replaced the hedged 'How does SWEEPR address...' with the reader's question.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT2 (answer box paragraph, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks third-party VAST/IMA video ad networks via static DNR rules (#40 ||imasdk.googleapis.com^, #1 ||doubleclick.net^, #26 ||teads.tv^, #59 ||connatix.com^, #60 ||primis.tech^, #61 ||aniview.com^, and surrogate #9 ad_status.js), while deepstealth-main.js stubs window.google.ima so Dailymotion and embedded players skip straight to content.
- **Final:** Yes, when the player gets its ads from Google's ad service. Sweepr DeepBlock blocks the ad request, then tells the player the ad is done, so the video starts. It also blocks the floating corner players from Teads, Connatix, Primis and Aniview.
- **Iteration note:** R1 narrowed the stand-in to Google's ad service, which is all it covers; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT3 (FAQ answer, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:235`)
- **Before:** DNR rules #1 and #40 cancel the external VAST/IMA requests, while deepstealth-main.js supplies the expected window.google.ima API events so the player thinks the ad slot finished in 0ms and immediately starts playback.
- **Final:** The block rules stop the request to imasdk.googleapis.com. A stand-in for Google's IMA player code then reports "all ads completed", so the player starts the video.
- **Iteration note:** R1 cut the repeat of the answer box and added the imasdk detail; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT4 (eyebrow pill above h1, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:167`)
- **Before:** v1.4.1 • Video Embed & IMA Stub Shield
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT5 (section h2 (how it works), `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:180`)
- **Before:** VAST/IMA Video Ad Blocking & Surrogate Playback Continuity
- **Final:** Pre-rolls and floating Teads, Connatix and Primis players
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT6 (amber callout h2, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:210`)
- **Before:** Honest Scope: Vimeo Embeds vs Server-Side Stitched (SSAI) Video
- **Final:** Ads stitched into the video stream stay
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT7 (setup section h2, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:217`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up, then test the ad stand-in in the Test Lab
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT8 (FAQ section h2, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:229`)
- **Before:** Community Questions & Technical Answers
- **Final:** Video player questions: pre-rolls and floating boxes
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT9 (pill next to FAQ h2, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:230`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT10 (screenshot section h2, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:246`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on Dailymotion)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT11 (figcaption for slide-2-video-streaming.webp (designed marketing slide), `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:255`)
- **Before:** Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- **Final:** Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Dailymotion.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT12 (figcaption for slide-1-hero-before-after.webp (designed marketing slide), `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:276`)
- **Before:** Before and after view showing clean web pages with ad slots and consent overlays removed.
- **Final:** Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Dailymotion.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT13 (closing CTA h2, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:284`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Skip pre-rolls from Google's ad service on embedded videos
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT14 (closing CTA paragraph, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:285`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, the pre-roll stand-in runs on embedded players, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT15 (related links h2, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:294`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Related guides and comparisons
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__dailymotion-vimeo-embeds-block-video-ads-AT16 (mobile sticky bar subline, `website/solutions/dailymotion-vimeo-embeds-block-video-ads.html:346`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.
