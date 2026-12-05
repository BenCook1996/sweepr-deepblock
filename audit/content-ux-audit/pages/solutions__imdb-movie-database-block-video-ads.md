# /solutions/imdb-movie-database-block-video-ads audit

- URL: `/solutions/imdb-movie-database-block-video-ads`
- File: `website/solutions/imdb-movie-database-block-video-ads.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D C, E C

**Rationale:** Rules cited exist (#13 amazon-adsystem, #21 scorecardresearch, #40 imasdk) and the first-party-safe FAQ (:238-239) is useful, but the intro reads as selector jargon ('#div-gpt-ad'), FAQ 1 is the shared 'media portals' question, and there is no IMDb capture.

**Summary:** Correct mechanisms, template voice, no IMDb proof.

## AI tells and rewrites (17)

### solutions__imdb-movie-database-block-video-ads-AT1 (Feature-not-outcome) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:169` (hero intro)
- Before: "Looking up cast lists and trailers on IMDb triggers Amazon AdSystem takeovers, #div-gpt-ad banners, and IMA pre-rolls before movie trailers."
- Draft: "IMDb is owned by Amazon and shows Amazon ads, banner ads and sometimes an ad before a trailer. Here is what Sweepr DeepBlock blocks, and what it cannot touch in the IMDb app or Prime Video."
- Round 1: approved. Critic notes: Pass: a site-specific fact (Amazon owns IMDb, so its ads are Amazon's own), honest scope (app, Prime Video), FKGL about 7. Passes the Site Swap.
- Final: "IMDb is owned by Amazon and shows Amazon ads, banner ads and sometimes an ad before a trailer. Here is what Sweepr DeepBlock blocks, and what it cannot touch in the IMDb app or Prime Video."
- Iteration note: R1 pass: replaced a selector-name list (#div-gpt-ad) with the Amazon ownership fact and honest scope.

### solutions__imdb-movie-database-block-video-ads-AT2 (Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:174` (answer box h2)
- Before: "How to Block Video Ads on IMDb & Streaming Movie Guides?"
- Draft: "Can I block ads on IMDb?"
- Round 1: approved. Critic notes: Pass: the reader's exact question, short.
- Final: "Can I block ads on IMDb?"
- Iteration note: R1 pass: cut the keyword-stuffed how-to into a plain question.

### solutions__imdb-movie-database-block-video-ads-AT3 (Feature-not-outcome) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks IMDb's primary ad and measurement stack via static DNR rules, #13 (amazon-adsystem.com), #1 (doubleclick.net), #2 (googlesyndication.com), #21 (scorecardresearch.com), and #40 (imasdk.googleapis.com), collapses #div-gpt-ad containers via UNIVERSAL_AD_COSMETIC_CSS, and auto-rejects cookie consent banners."
- Draft: "Yes, on imdb.com in a desktop browser or Firefox on Android. Sweepr DeepBlock blocks Amazon's ad system, Google's ad tags, the ScorecardResearch tracker and the pre-roll ad server. It hides the empty boxes and rejects the cookie pop-up for you."
- Round 1: approved. Critic notes: Pass: 'Yes' front-loaded, platform scope exact, names Amazon's ad system, Google's ad tags, ScorecardResearch and the pre-roll server, plus cookie reject. Competitor Swap passes on the specifics.
- Final: "Yes, on imdb.com in a desktop browser or Firefox on Android. Sweepr DeepBlock blocks Amazon's ad system, Google's ad tags, the ScorecardResearch tracker and the pre-roll ad server. It hides the empty boxes and rejects the cookie pop-up for you."
- Iteration note: R1 pass: kept the four named ad systems, dropped rule numbers and code names.

### solutions__imdb-movie-database-block-video-ads-AT4 (Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:234` (FAQ question)
- Before: "How do static DNR rules and automated cookie auto-reject stop header-bidding lag and sticky video ads on media portals?"
- Draft: "Delete. The ratings and login question below is the one IMDb readers ask."
- Round 1: rejected. Critic notes: C10: 'Delete.' does not say what goes. The question has its answer on the next line; deleting only the question leaves an orphan paragraph. Write: 'Delete the question and its answer (lines 234-235).' The reason is sound: the question is generic jargon and fails the Site Swap Test.
  - Revised (round 2 proposal): "[DELETE] Delete the question and its answer (lines 234-235): generic jargon that fails the Site Swap Test."
- Round 2: approved. Critic notes: R2 pass: removal with an accurate reason.
- Final: "[DELETE] Delete the question and its answer (lines 234-235): generic jargon that fails the Site Swap Test."
- Iteration note: R1 caught an unclear delete instruction; R2 named exactly what goes and why.

### solutions__imdb-movie-database-block-video-ads-AT5 (Filler, Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • IMDb Video & Banner Shield"
- Draft: "Delete the pill. If a label is needed: "IMDb guide""
- Round 1: rejected. Critic notes: C10/C4: the draft offers two outcomes ('Delete the pill' or a fallback label), so the builder must choose. Commit to one: 'Delete the pill.' The version string and 'Shield' add nothing the h1 does not already say. Drop the fallback.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: R2 pass: one clear action. Final normalised to the [DELETE] form.
- Final: "[DELETE] Eyebrow pill repeats the h1 and adds a version string."
- Iteration note: R1 caught a two-option instruction; R2 committed to deleting the pill.

### solutions__imdb-movie-database-block-video-ads-AT6 (Feature-not-outcome) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:180` (section h2 (how it works))
- Before: "IMDb Ad Stack & Trailer Pre-Roll Protection"
- Draft: "What gets blocked on IMDb"
- Round 1: rejected. Critic notes: Site Swap fail: swap the site name and the heading still works. It also drops the mechanism the before named. Name what happens on this site: e.g. 'IMDb: Amazon ads blocked, trailers play without the pre-roll'.
  - Revised (round 2 proposal): "IMDb: Amazon's ad system and the trailer pre-roll server blocked"
- Round 2: approved. Critic notes: R2 pass: site-specific result with its mechanism; under 70 characters.
- Final: "IMDb: Amazon's ad system and the trailer pre-roll server blocked"
- Iteration note: R1 caught a site-swappable heading; R2 names the on-site result.

### solutions__imdb-movie-database-block-video-ads-AT7 (Filler) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:210` (amber callout h2)
- Before: "Honest Limitation: IMDb Mobile App & Prime Video Streams"
- Draft: "What it cannot block on IMDb"
- Round 1: rejected. Critic notes: Site Swap fail, and it reads as a hedge with no answer. The before named the real limit: the IMDb mobile app and DRM Prime Video/Freevee streams. Put the limit in the heading: 'The IMDb app and Prime Video are out of reach'.
  - Revised (round 2 proposal): "The IMDb app and Prime Video are out of reach"
- Round 2: approved. Critic notes: R2 pass: puts the real limit in the heading.
- Final: "The IMDb app and Prime Video are out of reach"
- Iteration note: R1 caught a hedge that dropped the named limit; R2 states it.

### solutions__imdb-movie-database-block-video-ads-AT8 (Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for IMDb in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for X in 3 steps' fits every guide. Front-load the step that is specific to this site: e.g. 'Set up for IMDb, then hide the Prime promo bar'.
  - Revised (round 2 proposal): "Set up for IMDb, then hide the Prime promo bar"
- Round 2: approved. Critic notes: R2 pass: front-loads the site-specific step.
- Final: "Set up for IMDb, then hide the Prime promo bar"
- Iteration note: R1 caught a site-swappable setup heading; R2 front-loads the site-specific step.

### solutions__imdb-movie-database-block-video-ads-AT9 (Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about IMDb"
- Round 1: rejected. Critic notes: Site Swap fail and weak information scent: 'Questions about X' fits any page. Name the questions the section answers: e.g. 'Ratings, cast pages and login'. After AT4 deletes question 1, only this question remains.
  - Revised (round 2 proposal): "Ratings, cast pages and login"
- Round 2: approved. Critic notes: R2 pass: names the questions the section answers.
- Final: "Ratings, cast pages and login"
- Iteration note: R1 caught a site-swappable FAQ heading; R2 names the actual questions.

### solutions__imdb-movie-database-block-video-ads-AT10 (Filler, Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Pass: 'Verified Research' claims a test that no artifact on the page backs (C6). Deleting is correct.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 pass: removes an unbacked 'Verified Research' badge.

### solutions__imdb-movie-database-block-video-ads-AT11 (Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:246` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on IMDb)"
- Round 1: rejected. Critic notes: Rule breach: never call marketing mock-ups 'screenshots'. This section mixes store-asset slides (designed mock-ups showing YouTube and a sample news site) with a DevTools capture and a popup capture; 'Screenshots from my test browser' calls the mock-ups screenshots, and 'my test browser' cannot be checked. Rewrite as 'Mock-ups and captures of the extension (none taken on IMDb)'. Keep it under ~60 characters.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on IMDb)"
- Round 2: approved. Critic notes: R2 pass: no longer calls mock-ups screenshots; says where they were not taken.
- Final: "Mock-ups and captures (none taken on IMDb)"
- Iteration note: R1 caught mock-ups labelled as screenshots; R2 labels them as mock-ups and captures.

### solutions__imdb-movie-database-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:255` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers."
- Draft: "Design mock-up of the extension, not a capture from IMDb. My real IMDb screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on IMDb.'
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on IMDb."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on IMDb."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows.

### solutions__imdb-movie-database-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:276` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from IMDb. My real IMDb screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on IMDb.'
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on IMDb."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on IMDb."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows.

### solutions__imdb-movie-database-block-video-ads-AT14 (Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:284` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on IMDb free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: the same trial offer appears on all 40 guides, only the name changes. It also repeats the paragraph below ('Every Pro feature is free for 7 days'), C10. Make the h2 the result on this site and leave the offer to the paragraph: e.g. 'Browse IMDb without Amazon's banner ads'. Under 60 characters.
  - Revised (round 2 proposal): "Browse IMDb without Amazon's banner ads"
- Round 2: approved. Critic notes: R2 pass: names the result on this site and no longer repeats the 7-day offer in the paragraph.
- Final: "Browse IMDb without Amazon's banner ads"
- Iteration note: R1 caught a site-swappable CTA that repeated the trial line; R2 names the on-site result.

### solutions__imdb-movie-database-block-video-ads-AT15 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:285` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: approved. Critic notes: Pass: every figure matches BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Replaces a rule-count dump the reader cannot act on. Competitor Swap passes on the no-card trial and prices. The site hook belongs in the h2 above, which must not repeat the 7-day offer.
- Final: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Iteration note: R1 pass: swapped a 36,019-rule spec dump for the exact trial and price facts.

### solutions__imdb-movie-database-block-video-ads-AT16 (Filler, Swap Test fail) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:294` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: C9 information scent: 'More guides like this' does not say what is behind the links (Dailymotion, Rumble, cookie and RAM guides). Name the topics: e.g. 'More video, cookie and tab guides'.
  - Revised (round 2 proposal): "More video, cookie and tab guides"
- Round 2: approved. Critic notes: R2 pass: names the linked topics, so the heading has information scent.
- Final: "More video, cookie and tab guides"
- Iteration note: R1 caught a vague 'more guides' label; R2 names the linked topics.

### solutions__imdb-movie-database-block-video-ads-AT17 (Hedged/neutral) [final]
- Location: `website/solutions/imdb-movie-database-block-video-ads.html:346` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Pass: pairs with the 'Install Now' button, front-loaded, 5 words, accurate (no card at install). The refund line belongs after purchase, not before install.
- Final: "7 days free. No card."
- Iteration note: R1 pass: swapped a refund line for the no-card trial fact that matters before install.

## Proof of work to add

- Before/after of an IMDb title page (cast and trailer area), dated
- Dated IMDb before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/imdb-movie-database-block-video-ads.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real IMDb page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Needs Work): website/solutions/imdb-movie-database-block-video-ads.html:212 names 'Freevee', a brand Amazon has folded into Prime Video. Fix: Check the brand is current; if not, say 'Prime Video'.
- **Use Plain, Everyday Language** (Fail): FKGL 12.1 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/imdb-movie-database-block-video-ads.html:175 and bullets website/solutions/imdb-movie-database-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/imdb-movie-database-block-video-ads.html:175), 'how it works' bullets (website/solutions/imdb-movie-database-block-video-ads.html:184+) and the table (website/solutions/imdb-movie-database-block-video-ads.html:195+). The closing CTA paragraph website/solutions/imdb-movie-database-block-video-ads.html:285 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/imdb-movie-database-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/imdb-movie-database-block-video-ads.html:180 'IMDb Ad Stack & Trailer Pre-Roll Protection'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on IMDb'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/imdb-movie-database-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Cognitive Load** (Fail): Mobile page is 6548px tall with 79 text elements; the answer to 'will it work on IMDb?' is buried in rule IDs at website/solutions/imdb-movie-database-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/imdb-movie-database-block-video-ads.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not IMDb); none of the images were captured on IMDb. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/imdb-movie-database-block-video-ads.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/imdb-movie-database-block-video-ads.html:247) leads to site-wide benchmarks, not IMDb. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/imdb-movie-database-block-video-ads.html:288; nothing follows the answer box (website/solutions/imdb-movie-database-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__imdb-movie-database-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (9 lines over 90ch) in the answer box and section prose (render/solutions__imdb-movie-database-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__imdb-movie-database-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/imdb-movie-database-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/imdb-movie-database-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on IMDb: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/imdb-movie-database-block-video-ads.html:246 image section uses generic assets only). Fix: Add a dated IMDb before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/imdb-movie-database-block-video-ads.html:285). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/imdb-movie-database-block-video-ads.html:168 vs website/solutions/imdb-movie-database-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/imdb-movie-database-block-video-ads.html:234-235 shared 'media portals' FAQ
- website/solutions/imdb-movie-database-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/imdb-movie-database-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/imdb-movie-database-block-video-ads.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/imdb-movie-database-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (252, 273): marketing mock-ups presented as verification
- website/solutions/imdb-movie-database-block-video-ads.html:285 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/imdb-movie-database-block-video-ads.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on IMDb)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real IMDb proof [A / Proof of Work; effort Med, impact High] (website/solutions/imdb-movie-database-block-video-ads.html): Record a dated before/after of one IMDb page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/imdb-movie-database-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/imdb-movie-database-block-video-ads.html): Line 285: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/imdb-movie-database-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.
