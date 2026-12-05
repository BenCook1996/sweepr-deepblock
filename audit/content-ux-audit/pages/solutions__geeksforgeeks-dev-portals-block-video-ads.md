# /solutions/geeksforgeeks-dev-portals-block-video-ads audit

- URL: `/solutions/geeksforgeeks-dev-portals-block-video-ads`
- File: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Clear split between third-party ads (blocked) and first-party course pop-ups (zap them), with a sensible limits section, but body says v1.4.0 (12x) against schema 1.4.1, FKGL is 14.6, and the FAQ makes an untested absolute promise about adblock warnings.

**Summary:** Useful structure buried under rule IDs and an outdated version string on a protected winner.

## AI tells and rewrites (19)

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT1 (Feature-not-outcome) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:169` (hero intro)
- Before: "Developers looking up algorithms on GeeksforGeeks hit sticky corner video players, Google/Taboola banners, and first-party course promo modals that cover code snippets."
- Draft: "Looking up an algorithm on GeeksforGeeks often means a floating video, banner ads and a course pop-up over the code. Here is how to clear them and keep the code readable."
- Round 1: rejected. Critic notes: Protected page: keep 'GeeksforGeeks', 'floating video' and 'course pop-up' (the draft does). C10: 'Here is how to clear them' is throat-clearing, and sentence 2 has no brand and no mechanism. Rewrite sentence 2: 'Sweepr DeepBlock blocks the video and banner networks before they load, and you hide the course pop-up once with a right-click.'
  - Revised (round 2 proposal): "Looking up an algorithm on GeeksforGeeks often means a floating video, banner ads and a course pop-up over the code. Sweepr DeepBlock blocks the video and banner networks before they load, and you hide the course pop-up once from the right-click menu."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Looking up an algorithm on GeeksforGeeks often means a floating video, banner ads and a course pop-up over the code. Sweepr DeepBlock blocks the video and banner networks before they load, and you hide the course pop-up once from the right-click menu."
- Iteration note: R1 cut throat-clearing; R2 adds the brand and how each problem is cleared. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT2 (Feature-not-outcome) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.0 blocks GeeksforGeeks' third-party ad networks via static DNR rules (#1–#5 DoubleClick/AdSense/Taboola/Outbrain, #14–#18 Criteo/PubMatic, #40 IMA video, #41 Funding Choices) and lets you permanently hide first-party floating course modals and login nags with Hide Element (Element Zapper) without touching <pre> / <code> blocks."
- Draft: "Sweepr DeepBlock v1.4.1 blocks the outside ad and video networks before they load. GeeksforGeeks serves its course pop-ups itself, so right-click one and choose Hide distracting element once. Code blocks and copy buttons are not touched."
- Round 1: rejected. Critic notes: Protected page. C3: 'the outside ad and video networks' is vague; name them as the before does: 'Google, Taboola and Criteo'. The menu item only starts zapper mode (background.js:2120, 2447-2450); the hide happens when you then click the box (deepblock-content.js:585-617). Element Zapper is Pro-gated (background.js:2448 checks proActive). For modal pop-ups, click the outer layer or the dark backdrop stays. 'Code blocks and copy buttons are not touched' needs its reason: 'because it hides only the box you click'.
  - Revised (round 2 proposal): "Sweepr DeepBlock v1.4.1 blocks Google, Taboola and Criteo ad servers before they load. GeeksforGeeks serves its course pop-ups itself, so right-click one, choose Hide distracting element on this page, then click the pop-up's outer layer (a Pro feature). Code blocks and copy buttons stay, because it hides only the box you click."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Sweepr DeepBlock v1.4.1 blocks Google, Taboola and Criteo ad servers before they load. GeeksforGeeks serves its course pop-ups itself, so right-click one, choose Hide distracting element on this page, then click the pop-up's outer layer (a Pro feature). Code blocks and copy buttons stay, because it hides only the box you click."
- Iteration note: R1 named the networks, added the click step and the outer-layer tip; R2 adds why code blocks stay. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT3 (Filler) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:221` (setup step 1)
- Before: "Install SWEEPR Deepblock v1.4.0: Add v1.4.0 from /download with Video & Page Ad Blocking active."
- Draft: "Install Sweepr DeepBlock v1.4.1 from /download. Video & Page Ad Blocking is on by default."
- Round 1: approved. Critic notes: Pass: fixes v1.4.0 to v1.4.1 and is accurate: both engines switch on when the automatic trial starts (startAutomatic7DayTrial sets adBlocking and autoRamTamer to true, background.js:988-992).
- Final: "Install Sweepr DeepBlock v1.4.1 from /download. Video & Page Ad Blocking is on by default."
- Iteration note: R1 pass: corrected the version and the engine names to match the popup. Protected winner (SEO-solutions__geeksforgeeks-dev-portals-block-video-ads): 'GeeksforGeeks' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT4 (Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:234` (FAQ question)
- Before: "How can developers and students remove sticky video/sidebar ads and login overlays on study/tech portals without breaking code snippets?"
- Draft: "Will it break code blocks on GeeksforGeeks?"
- Round 1: approved. Critic notes: Pass: the developer's real worry, with the site named; the answer at line 235 carries the mechanism (zapper hides only the clicked container).
- Final: "Will it break code blocks on GeeksforGeeks?"
- Iteration note: R1 pass: cut a 25-word jargon question to the one a developer asks. Protected winner (SEO-solutions__geeksforgeeks-dev-portals-block-video-ads): 'GeeksforGeeks' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT5 (Hedged/neutral) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:239` (FAQ answer)
- Before: "No, deepstealth-main.js supplies AdSense/GPT/probe surrogates so GeeksforGeeks articles remain readable."
- Draft: "It should not. The extension answers the site's adblock check with stand-in scripts. If you do see a warning, email support@sweeprdeepblock.com and I will look at it."
- Round 1: approved. Critic notes: Pass: honest, names the mechanism (DeepStealth stand-in scripts, deepstealth-main.js), and the support line uses the human-support fact. 'It should not' is a fair hedge: no GeeksforGeeks test is on record.
- Final: "It should not. The extension answers the site's adblock check with stand-in scripts. If you do see a warning, email support@sweeprdeepblock.com and I will look at it."
- Iteration note: R1 pass: kept the stand-in-script mechanism and added the human support route instead of an untested 'No'. Protected winner (SEO-solutions__geeksforgeeks-dev-portals-block-video-ads): 'GeeksforGeeks' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT6 (Hedged/neutral) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:288` (CTA button)
- Before: "Install Free Extension"
- Draft: "Start 7-day free trial"
- Round 1: approved. Critic notes: Pass: 'Install Free Extension' was false (day 8 gates Pro features; revokeProState turns protection off). 'Start 7-day free trial' says what happens next and fits a button. Keep the existing href and its analytics event.
- Final: "Start 7-day free trial"
- Iteration note: R1 pass: replaced a false 'Free' claim with the real 7-day trial. Protected winner (SEO-solutions__geeksforgeeks-dev-portals-block-video-ads): 'GeeksforGeeks' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT7 (Filler, Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.0 • GeeksforGeeks Distraction Shield"
- Draft: "Delete the pill. If a label is needed: "GeeksforGeeks guide""
- Round 1: rejected. Critic notes: C10/C4: the draft offers two outcomes ('Delete the pill' or a fallback label), so the builder must choose. Commit to one: 'Delete the pill.' The version string and 'Shield' add nothing the h1 does not already say. Drop the fallback.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: R2 pass: one clear action. Final normalised to the [DELETE] form.
- Final: "[DELETE] Eyebrow pill repeats the h1 and adds a version string."
- Iteration note: R1 caught a two-option instruction; R2 committed to deleting the pill. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT8 (Feature-not-outcome) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:180` (section h2 (how it works))
- Before: "Cleaning Third-Party Ads vs First-Party Course Modals on GeeksforGeeks"
- Draft: "What gets blocked on GeeksforGeeks"
- Round 1: rejected. Critic notes: Site Swap fail: swap the site name and the heading still works. It also drops the mechanism the before named. Name what happens on this site: e.g. 'GeeksforGeeks: banner ads blocked, course pop-ups hidden by you'. Protected page: keep 'GeeksforGeeks'.
  - Revised (round 2 proposal): "GeeksforGeeks: banner ads blocked, course pop-ups hidden by you"
- Round 2: approved. Critic notes: R2 pass: site-specific result with its mechanism; under 70 characters.
- Final: "GeeksforGeeks: banner ads blocked, course pop-ups hidden by you"
- Iteration note: R1 caught a site-swappable heading; R2 names the on-site result. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT9 (Filler) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:210` (amber callout h2)
- Before: "Honest Limitation: Hard Account Walls vs Reading Tutorials"
- Draft: "What it cannot block on GeeksforGeeks"
- Round 1: rejected. Critic notes: Site Swap fail, and it reads as a hedge with no answer. The before named the real limit: server-side account walls on courses and practice. Put the limit in the heading: 'Paid courses and practice logins stay locked'.
  - Revised (round 2 proposal): "Paid courses and practice logins stay locked"
- Round 2: approved. Critic notes: R2 pass: puts the real limit in the heading.
- Final: "Paid courses and practice logins stay locked"
- Iteration note: R1 caught a hedge that dropped the named limit; R2 states it. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT10 (Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for GeeksforGeeks in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for X in 3 steps' fits every guide. Front-load the step that is specific to this site: e.g. 'Set up for GeeksforGeeks, then hide the course pop-up'.
  - Revised (round 2 proposal): "Set up for GeeksforGeeks, then hide the course pop-up"
- Round 2: approved. Critic notes: R2 pass: front-loads the site-specific step.
- Final: "Set up for GeeksforGeeks, then hide the course pop-up"
- Iteration note: R1 caught a site-swappable setup heading; R2 front-loads the site-specific step. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT11 (Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about GeeksforGeeks"
- Round 1: rejected. Critic notes: Site Swap fail and weak information scent: 'Questions about X' fits any page. Name the questions the section answers: e.g. 'Code blocks and adblock warnings: your questions'.
  - Revised (round 2 proposal): "Code blocks and adblock warnings: your questions"
- Round 2: approved. Critic notes: R2 pass: names the questions the section answers.
- Final: "Code blocks and adblock warnings: your questions"
- Iteration note: R1 caught a site-swappable FAQ heading; R2 names the actual questions. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT12 (Filler, Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Pass: 'Verified Research' claims a test that no artifact on the page backs (C6). Deleting is correct.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 pass: removes an unbacked 'Verified Research' badge.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:246` (screenshot section h2)
- Before: "Verified v1.4.0 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on GeeksforGeeks)"
- Round 1: rejected. Critic notes: Rule breach: never call marketing mock-ups 'screenshots'. This section mixes store-asset slides (designed mock-ups showing YouTube and a sample news site) with a DevTools capture and a popup capture; 'Screenshots from my test browser' calls the mock-ups screenshots, and 'my test browser' cannot be checked. Rewrite as 'Mock-ups and captures of the extension (none taken on GeeksforGeeks)'. Keep it under ~60 characters.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on GeeksforGeeks)"
- Round 2: approved. Critic notes: R2 pass: no longer calls mock-ups screenshots; says where they were not taken.
- Final: "Mock-ups and captures (none taken on GeeksforGeeks)"
- Iteration note: R1 caught mock-ups labelled as screenshots; R2 labels them as mock-ups and captures. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT14 (Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:255` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers."
- Draft: "Design mock-up of the extension, not a capture from GeeksforGeeks. My real GeeksforGeeks screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on GeeksforGeeks.'
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on GeeksforGeeks."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on GeeksforGeeks."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT15 (Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:276` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from GeeksforGeeks. My real GeeksforGeeks screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on GeeksforGeeks.'
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on GeeksforGeeks."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on GeeksforGeeks."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT16 (Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:284` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on GeeksforGeeks free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: the same trial offer appears on all 40 guides, only the name changes. It also repeats the paragraph below ('Every Pro feature is free for 7 days'), C10. Make the h2 the result on this site and leave the offer to the paragraph: e.g. 'Read GeeksforGeeks code without the floating video'. Under 60 characters.
  - Revised (round 2 proposal): "Read GeeksforGeeks code without the floating video"
- Round 2: approved. Critic notes: R2 pass: names the result on this site and no longer repeats the 7-day offer in the paragraph.
- Final: "Read GeeksforGeeks code without the floating video"
- Iteration note: R1 caught a site-swappable CTA that repeated the trial line; R2 names the on-site result. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT17 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:285` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: approved. Critic notes: Pass: every figure matches BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Replaces a rule-count dump the reader cannot act on. Competitor Swap passes on the no-card trial and prices. The site hook belongs in the h2 above, which must not repeat the 7-day offer.
- Final: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Iteration note: R1 pass: swapped a 36,019-rule spec dump for the exact trial and price facts. Protected winner (SEO-solutions__geeksforgeeks-dev-portals-block-video-ads): 'GeeksforGeeks' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT18 (Filler, Swap Test fail) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:294` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: C9 information scent: 'More guides like this' does not say what is behind the links (GitHub docs, study hubs, Quora and anti-adblock guides). Name the topics: e.g. 'More coding and study site guides'.
  - Revised (round 2 proposal): "More coding and study site guides"
- Round 2: approved. Critic notes: R2 pass: names the linked topics, so the heading has information scent.
- Final: "More coding and study site guides"
- Iteration note: R1 caught a vague 'more guides' label; R2 names the linked topics. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__geeksforgeeks-dev-portals-block-video-ads-AT19 (Hedged/neutral) [final]
- Location: `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:346` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Pass: pairs with the 'Install Now' button, front-loaded, 5 words, accurate (no card at install). The refund line belongs after purchase, not before install.
- Final: "7 days free. No card."
- Iteration note: R1 pass: swapped a refund line for the no-card trial fact that matters before install. Protected winner (SEO-solutions__geeksforgeeks-dev-portals-block-video-ads): 'GeeksforGeeks' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

## Proof of work to add

- Before/after of one GeeksforGeeks article (e.g. a sorting tutorial) with the floating video and course modal visible, then gone, code block intact; dated
- Dated GeeksforGeeks before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real GeeksforGeeks page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 14.63 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:175 and bullets website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:175), 'how it works' bullets (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:184+) and the table (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:195+). The closing CTA paragraph website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:285 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:180 'Cleaning Third-Party Ads vs First-Party Course Modals on GeeksforGeeks'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on GeeksforGeeks'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Law of Similarity** (Needs Work): website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:288 'Install Free Extension' vs 'Start 7-Day Free Trial' on siblings. Fix: Use 'Start 7-day free trial'.
- **Cognitive Load** (Fail): Mobile page is 6759px tall with 79 text elements; the answer to 'will it work on GeeksforGeeks?' is buried in rule IDs at website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not GeeksforGeeks); none of the images were captured on GeeksforGeeks. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:247) leads to site-wide benchmarks, not GeeksforGeeks. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:288; nothing follows the answer box (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__geeksforgeeks-dev-portals-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (9 lines over 90ch) in the answer box and section prose (render/solutions__geeksforgeeks-dev-portals-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__geeksforgeeks-dev-portals-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Version contradiction (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html: 'v1.4.0' x12 in body vs JSON-LD softwareVersion 1.4.1). Fix: Tribunal: body to v1.4.1.
- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Retention/Renewal**: FAQ promises no adblock warnings with no recovery path if one appears (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:239). Fix: Add the support email line from the FAQ draft.
- **Discovery**: No evidence that the extension was tried on GeeksforGeeks: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:246 image section uses generic assets only). Fix: Add a dated GeeksforGeeks before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:285). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:168 vs website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:234-235 generic 'developers and students... study/tech portals' FAQ: same question appears on the Bing and GitHub pages
- website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/geeksforgeeks-dev-portals-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (252, 273): marketing mock-ups presented as verification
- website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:285 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `SEO-solutions__geeksforgeeks-dev-portals-block-video-ads`: Body edits: v1.4.1, plainer answer box, FAQ rewrite, CTA label. Why: Protected winner; keep title, h1, slug and 'GeeksforGeeks Ad Blocker' keyword
- `CL-v141`: v1.4.1 parity on this frozen page. Why: Body contradicts schema
- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P1** Version parity and FAQ fix on GfG winner [E / Cross-Page Consistency; effort Low, impact Med] (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html): Via tribunal: v1.4.0 -> v1.4.1 (12 places); replace FAQ at :234-235 and :239 with drafts.
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on GeeksforGeeks)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real GeeksforGeeks proof [A / Proof of Work; effort Med, impact High] (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html): Record a dated before/after of one GeeksforGeeks page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html): Line 285: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/geeksforgeeks-dev-portals-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Added registry conflict `CL-notes-winners`: Body edits on this protected winner: v1.4.0 -> v1.4.1, FAQ rewrites at :234-235 and :239, captures h2 rename at :246, CTA paragraph at :285. Why: Every other protected winner logs CL-notes-winners for body edits; this one did not.
