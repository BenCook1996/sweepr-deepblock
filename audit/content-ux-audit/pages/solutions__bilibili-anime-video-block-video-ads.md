# /solutions/bilibili-anime-video-block-video-ads audit

- URL: `/solutions/bilibili-anime-video-block-video-ads`
- File: `website/solutions/bilibili-anime-video-block-video-ads.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D D, E C

**Rationale:** The answer box h2 asks how to block video ads on Bilibili, then the page admits sponsor segments cannot be stripped; the rules it cites (#1-#3 DoubleClick/AdSense/AppNexus, #43-#44 GA/GTM) are Western networks with no evidence Bilibili loads them, and no rule mentions bilibili (grep extension/rules = 0). The first FAQ is copied from the anime-portals page.

**Summary:** Promises video-ad blocking it cannot deliver, backed by rules unrelated to the site.

## AI tells and rewrites (18)

### solutions__bilibili-anime-video-block-video-ads-AT1 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:174` (answer box h2)
- Before: "How to Block Video Ads on Bilibili Web & Anime Streaming?"
- Draft: "What can I block on Bilibili?"
- Round 1: approved. Critic notes: Approved: honest framing that matches the page's limits, front-loaded.
- Final: "What can I block on Bilibili?"
- Iteration note: R1 approved: reframed from 'How to block video ads' to what is actually blockable on Bilibili.

### solutions__bilibili-anime-video-block-video-ads-AT2 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks third-party ad and analytics SDKs via 20,000 static DNR rules (#1–#3, #43–#44), collapses standard ad slots with UNIVERSAL_AD_COSMETIC_CSS, lets you hide first-party promo cards via Hide Element (Element Zapper), and discards idle anime queue tabs with Alt+Shift+Z."
- Draft: "Bilibili serves most of its ads and promo cards from its own servers, so a blocker can do less here than on most sites. Sweepr DeepBlock still blocks outside trackers if they load, lets you hide promo cards with one right-click, and puts paused video tabs to sleep."
- Round 1: rejected. Critic notes: Strong honest POV; keep it. Two accuracy fixes: 'with one right-click' is two actions (right-click, then 'Hide distracting element on this page', background.js:2120); say 'from the right-click menu'. 'puts paused video tabs to sleep' needs the rule: 'after 10 idle minutes' (background.js:32). Tabs still playing sound are skipped (background.js:2549).
  - Revised (round 2 proposal): "Bilibili serves most of its ads and promo cards from its own servers, so a blocker can do less here than on most sites. Sweepr DeepBlock still blocks outside trackers if they load, lets you hide promo cards from the right-click menu, and puts video tabs to sleep after 10 idle minutes. Tabs still playing sound are skipped."
- Round 2: approved. Critic notes: Approved. R1 fixed 'one right-click' and added the 10-minute and audible-tab rules; R2 approved.
- Final: "Bilibili serves most of its ads and promo cards from its own servers, so a blocker can do less here than on most sites. Sweepr DeepBlock still blocks outside trackers if they load, lets you hide promo cards from the right-click menu, and puts video tabs to sleep after 10 idle minutes. Tabs still playing sound are skipped."
- Iteration note: R1 fixed 'one right-click' and added the 10-minute and audible-tab rules; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT3 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:186` (how-it-works bullet)
- Before: "Third-party ad & analytics blocking: Static DNR rules block external ad exchanges and tracking beacons (#1–#3, #43–#44) plus 229 tracking parameters (tracker_params.json)."
- Draft: "Outside trackers: blocked if Bilibili loads them. I have not yet logged which ones it does."
- Round 1: rejected. Critic notes: Honest, but 'blocked if Bilibili loads them' is close to a tautology and passes the Competitor Swap. Add the Sweepr DeepBlock fact and fix the ambiguous 'it does': 'Outside trackers: the 12,000 EasyPrivacy rules block them if Bilibili loads any. I have not yet logged which ones Bilibili loads.'
  - Revised (round 2 proposal): "Outside trackers: the 12,000 EasyPrivacy rules block them if Bilibili loads any. I have not yet logged which ones Bilibili loads."
- Round 2: approved. Critic notes: Approved. R1 added the 12,000 EasyPrivacy rules and fixed the vague 'it does'; R2 approved.
- Final: "Outside trackers: the 12,000 EasyPrivacy rules block them if Bilibili loads any. I have not yet logged which ones Bilibili loads."
- Iteration note: R1 added the 12,000 EasyPrivacy rules and fixed the vague 'it does'; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT4 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:234` (FAQ question)
- Before: "How do MV3 DNR and cosmetic filters stop popunders and banner ads on anime web portals without breaking video embeds?"
- Draft: "Will video still play on Bilibili?"
- Round 1: approved. Critic notes: Approved: the reader's real question, site-specific.
- Final: "Will video still play on Bilibili?"
- Iteration note: R1 approved: replaced a pop-under question that did not fit Bilibili.

### solutions__bilibili-anime-video-block-video-ads-AT5 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:235` (FAQ answer)
- Before: "DNR rules block third-party ad exchanges and popunder domains while leaving Bilibili's first-party CDN video segments untouched, so HTML5 playback continues smoothly."
- Draft: "Yes. The video comes from Bilibili's own servers, which are not blocked."
- Round 1: approved. Critic notes: Approved: short, true, gives the reason.
- Final: "Yes. The video comes from Bilibili's own servers, which are not blocked."
- Iteration note: R1 approved: cut the 'HTML5 playback continues smoothly' filler.

### solutions__bilibili-anime-video-block-video-ads-AT6 (Filler, Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Bilibili Desktop Web Shield"
- Draft: "Delete the pill. If a label is needed: "Bilibili guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__bilibili-anime-video-block-video-ads-AT7 (Feature-not-outcome) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:180` (section h2 (how it works))
- Before: "What v1.4.1 Blocks on Bilibili Web vs First-Party Stream Overlays"
- Draft: "What gets blocked on Bilibili"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on Bilibili' is a template slot; it reads the same on every page. Carry a Bilibili detail from the section. Suggested: 'Outside trackers blocked, promo cards hidden by right-click'.
  - Revised (round 2 proposal): "Outside trackers blocked, promo cards hidden by right-click"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Outside trackers blocked, promo cards hidden by right-click"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT8 (Filler) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:210` (amber callout h2)
- Before: "Honest Limitation: First-Party Sponsor Segments & Mobile Apps"
- Draft: "What it cannot block on Bilibili"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on Bilibili' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'Creator-read sponsors and danmaku stay'.
  - Revised (round 2 proposal): "Creator-read sponsors and danmaku stay"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "Creator-read sponsors and danmaku stay"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT9 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for Bilibili in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for Bilibili in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to Bilibili. Suggested: 'Set up for Bilibili: hide promo cards, snooze queue tabs'.
  - Revised (round 2 proposal): "Set up for Bilibili: hide promo cards, snooze queue tabs"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up for Bilibili: hide promo cards, snooze queue tabs"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__bilibili-anime-video-block-video-ads-AT10 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about Bilibili"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about Bilibili' works on any page. Give scent for what is answered. Suggested: 'Bilibili questions: playback and tab snoozing'.
  - Revised (round 2 proposal): "Bilibili questions: playback and tab snoozing"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "Bilibili questions: playback and tab snoozing"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT11 (Filler, Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__bilibili-anime-video-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:246` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on Bilibili)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real Bilibili captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on Bilibili)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on Bilibili)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on Bilibili)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__bilibili-anime-video-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:255` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers."
- Draft: "Design mock-up of the extension, not a capture from Bilibili. My real Bilibili screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real Bilibili screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on Bilibili: a video ad blocked before it plays.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Bilibili."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Bilibili."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__bilibili-anime-video-block-video-ads-AT14 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:276` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from Bilibili. My real Bilibili screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real Bilibili screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on Bilibili: an ad slot and cookie banner removed.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Bilibili."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Bilibili."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__bilibili-anime-video-block-video-ads-AT15 (Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:284` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on Bilibili free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on Bilibili free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the Bilibili payoff. Suggested: 'Hide Bilibili promo cards and sleep idle video tabs'.
  - Revised (round 2 proposal): "Hide Bilibili promo cards and sleep idle video tabs"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Hide Bilibili promo cards and sleep idle video tabs"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__bilibili-anime-video-block-video-ads-AT16 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:285` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the Bilibili payoff, e.g. 'For 7 days, Element Zapper and tab sleeping run on Bilibili, with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, Element Zapper and tab sleeping run on Bilibili, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, Element Zapper and tab sleeping run on Bilibili, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT17 (Filler, Swap Test fail) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:294` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Related guides and comparisons'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Related guides and comparisons"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Related guides and comparisons"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__bilibili-anime-video-block-video-ads-AT18 (Hedged/neutral) [final]
- Location: `website/solutions/bilibili-anime-video-block-video-ads.html:346` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- DevTools capture of bilibili.com video page listing third-party domains that actually load, marking which ones Sweepr DeepBlock blocks
- Dated Bilibili before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/bilibili-anime-video-block-video-ads.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real Bilibili page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 13.88 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/bilibili-anime-video-block-video-ads.html:175 and bullets website/solutions/bilibili-anime-video-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/bilibili-anime-video-block-video-ads.html:175), 'how it works' bullets (website/solutions/bilibili-anime-video-block-video-ads.html:184+) and the table (website/solutions/bilibili-anime-video-block-video-ads.html:195+). The closing CTA paragraph website/solutions/bilibili-anime-video-block-video-ads.html:285 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/bilibili-anime-video-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/bilibili-anime-video-block-video-ads.html:180 'What v1.4.1 Blocks on Bilibili Web vs First-Party Stream Overlays'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on Bilibili'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/bilibili-anime-video-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Information Scent** (Fail): website/solutions/bilibili-anime-video-block-video-ads.html:174 'How to Block Video Ads on Bilibili' vs website/solutions/bilibili-anime-video-block-video-ads.html:212 'third-party DNR rules cannot strip those native segments'. Fix: Use the 'What can I block on Bilibili?' draft so the promise matches the answer.
- **Cognitive Load** (Fail): Mobile page is 6815px tall with 79 text elements; the answer to 'will it work on Bilibili?' is buried in rule IDs at website/solutions/bilibili-anime-video-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/bilibili-anime-video-block-video-ads.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not Bilibili); none of the images were captured on Bilibili. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/bilibili-anime-video-block-video-ads.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/bilibili-anime-video-block-video-ads.html:247) leads to site-wide benchmarks, not Bilibili. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/bilibili-anime-video-block-video-ads.html:288; nothing follows the answer box (website/solutions/bilibili-anime-video-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__bilibili-anime-video-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (11 lines over 90ch) in the answer box and section prose (render/solutions__bilibili-anime-video-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__bilibili-anime-video-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Rule citations not tied to the site (website/solutions/bilibili-anime-video-block-video-ads.html:175, :186 cite #1-#3, #43-#44; grep -i bilibili extension/rules/*.json = 0). Fix: Capture Bilibili's network log, then cite only domains seen there.
- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/bilibili-anime-video-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/bilibili-anime-video-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on Bilibili: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/bilibili-anime-video-block-video-ads.html:246 image section uses generic assets only). Fix: Add a dated Bilibili before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/bilibili-anime-video-block-video-ads.html:285). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/bilibili-anime-video-block-video-ads.html:168 vs website/solutions/bilibili-anime-video-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/bilibili-anime-video-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/bilibili-anime-video-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/bilibili-anime-video-block-video-ads.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/bilibili-anime-video-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (252, 273): marketing mock-ups presented as verification
- website/solutions/bilibili-anime-video-block-video-ads.html:285 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P1** Rewrite Bilibili answer to match real scope [A / Information Scent; effort Low, impact Med] (website/solutions/bilibili-anime-video-block-video-ads.html): Replace :174-175 and :186 with drafts; replace copied FAQ :234-235.
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/bilibili-anime-video-block-video-ads.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on Bilibili)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real Bilibili proof [A / Proof of Work; effort Med, impact High] (website/solutions/bilibili-anime-video-block-video-ads.html): Record a dated before/after of one Bilibili page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/bilibili-anime-video-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/bilibili-anime-video-block-video-ads.html): Line 285: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/bilibili-anime-video-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__bilibili-anime-video-block-video-ads-AT1 (answer box h2, `website/solutions/bilibili-anime-video-block-video-ads.html:174`)
- **Before:** How to Block Video Ads on Bilibili Web & Anime Streaming?
- **Final:** What can I block on Bilibili?
- **Iteration note:** R1 approved: reframed from 'How to block video ads' to what is actually blockable on Bilibili.

### solutions__bilibili-anime-video-block-video-ads-AT2 (answer box paragraph, `website/solutions/bilibili-anime-video-block-video-ads.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks third-party ad and analytics SDKs via 20,000 static DNR rules (#1–#3, #43–#44), collapses standard ad slots with UNIVERSAL_AD_COSMETIC_CSS, lets you hide first-party promo cards via Hide Element (Element Zapper), and discards idle anime queue tabs with Alt+Shift+Z.
- **Final:** Bilibili serves most of its ads and promo cards from its own servers, so a blocker can do less here than on most sites. Sweepr DeepBlock still blocks outside trackers if they load, lets you hide promo cards from the right-click menu, and puts video tabs to sleep after 10 idle minutes. Tabs still playing sound are skipped.
- **Iteration note:** R1 fixed 'one right-click' and added the 10-minute and audible-tab rules; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT3 (how-it-works bullet, `website/solutions/bilibili-anime-video-block-video-ads.html:186`)
- **Before:** Third-party ad & analytics blocking: Static DNR rules block external ad exchanges and tracking beacons (#1–#3, #43–#44) plus 229 tracking parameters (tracker_params.json).
- **Final:** Outside trackers: the 12,000 EasyPrivacy rules block them if Bilibili loads any. I have not yet logged which ones Bilibili loads.
- **Iteration note:** R1 added the 12,000 EasyPrivacy rules and fixed the vague 'it does'; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT4 (FAQ question, `website/solutions/bilibili-anime-video-block-video-ads.html:234`)
- **Before:** How do MV3 DNR and cosmetic filters stop popunders and banner ads on anime web portals without breaking video embeds?
- **Final:** Will video still play on Bilibili?
- **Iteration note:** R1 approved: replaced a pop-under question that did not fit Bilibili.

### solutions__bilibili-anime-video-block-video-ads-AT5 (FAQ answer, `website/solutions/bilibili-anime-video-block-video-ads.html:235`)
- **Before:** DNR rules block third-party ad exchanges and popunder domains while leaving Bilibili's first-party CDN video segments untouched, so HTML5 playback continues smoothly.
- **Final:** Yes. The video comes from Bilibili's own servers, which are not blocked.
- **Iteration note:** R1 approved: cut the 'HTML5 playback continues smoothly' filler.

### solutions__bilibili-anime-video-block-video-ads-AT6 (eyebrow pill above h1, `website/solutions/bilibili-anime-video-block-video-ads.html:167`)
- **Before:** v1.4.1 • Bilibili Desktop Web Shield
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__bilibili-anime-video-block-video-ads-AT7 (section h2 (how it works), `website/solutions/bilibili-anime-video-block-video-ads.html:180`)
- **Before:** What v1.4.1 Blocks on Bilibili Web vs First-Party Stream Overlays
- **Final:** Outside trackers blocked, promo cards hidden by right-click
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT8 (amber callout h2, `website/solutions/bilibili-anime-video-block-video-ads.html:210`)
- **Before:** Honest Limitation: First-Party Sponsor Segments & Mobile Apps
- **Final:** Creator-read sponsors and danmaku stay
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT9 (setup section h2, `website/solutions/bilibili-anime-video-block-video-ads.html:217`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up for Bilibili: hide promo cards, snooze queue tabs
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__bilibili-anime-video-block-video-ads-AT10 (FAQ section h2, `website/solutions/bilibili-anime-video-block-video-ads.html:229`)
- **Before:** Community Questions & Technical Answers
- **Final:** Bilibili questions: playback and tab snoozing
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT11 (pill next to FAQ h2, `website/solutions/bilibili-anime-video-block-video-ads.html:230`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__bilibili-anime-video-block-video-ads-AT12 (screenshot section h2, `website/solutions/bilibili-anime-video-block-video-ads.html:246`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on Bilibili)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__bilibili-anime-video-block-video-ads-AT13 (figcaption for slide-2-video-streaming.webp (designed marketing slide), `website/solutions/bilibili-anime-video-block-video-ads.html:255`)
- **Before:** Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- **Final:** Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Bilibili.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__bilibili-anime-video-block-video-ads-AT14 (figcaption for slide-1-hero-before-after.webp (designed marketing slide), `website/solutions/bilibili-anime-video-block-video-ads.html:276`)
- **Before:** Before and after view showing clean web pages with ad slots and consent overlays removed.
- **Final:** Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Bilibili.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__bilibili-anime-video-block-video-ads-AT15 (closing CTA h2, `website/solutions/bilibili-anime-video-block-video-ads.html:284`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Hide Bilibili promo cards and sleep idle video tabs
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__bilibili-anime-video-block-video-ads-AT16 (closing CTA paragraph, `website/solutions/bilibili-anime-video-block-video-ads.html:285`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, Element Zapper and tab sleeping run on Bilibili, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__bilibili-anime-video-block-video-ads-AT17 (related links h2, `website/solutions/bilibili-anime-video-block-video-ads.html:294`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Related guides and comparisons
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__bilibili-anime-video-block-video-ads-AT18 (mobile sticky bar subline, `website/solutions/bilibili-anime-video-block-video-ads.html:346`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.
