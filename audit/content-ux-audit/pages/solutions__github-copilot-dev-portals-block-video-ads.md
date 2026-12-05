# /solutions/github-copilot-dev-portals-block-video-ads audit

- URL: `/solutions/github-copilot-dev-portals-block-video-ads`
- File: `website/solutions/github-copilot-dev-portals-block-video-ads.html`
- Grade: **C**  
- Pillars: A C, B D, C C, D D, E C

**Rationale:** Admirably says up front that GitHub has no video ads, and the OAuth/line-anchor FAQ is a real developer worry, but the page exists to rank for 'block video ads on GitHub Copilot', a problem it says does not exist; FAQ 1 is shared with the Bing and GfG pages.

**Summary:** Honest content inside an SEO premise that contradicts it.

## AI tells and rewrites (16)

### solutions__github-copilot-dev-portals-block-video-ads-AT1 (Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:174` (answer box h2)
- Before: "How to Block Video Ads on GitHub & Developer Documentation Portals?"
- Draft: "Does GitHub have video ads?"
- Round 1: approved. Critic notes: Pass: answers the real query honestly and front-loads the surprise. Site Swap passes: the 'no' is specific to GitHub.
- Final: "Does GitHub have video ads?"
- Iteration note: R1 pass: turned a misleading how-to into the honest question the page answers.

### solutions__github-copilot-dev-portals-block-video-ads-AT2 (Feature-not-outcome) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:175` (answer box paragraph)
- Before: "First, to be transparent: github.com does not serve third-party video ads. Developers run into ad and tracker bloat on external documentation sites, tutorial blogs, and Q&A mirrors. SWEEPR Deepblock v1.4.1 blocks CarbonAds (#226 ||carbonads.com^), Google Analytics/Tag Manager/Hotjar/Clarity (#43–#46), strips 229 tracking parameters (#6), and snoozes idle documentation tabs with Alt+Shift+Z."
- Draft: "No. github.com shows no outside video ads. The clutter is on the docs, blogs and Q&A sites around it. Sweepr DeepBlock blocks Carbon Ads and the common trackers there, strips tracking tags from links, and puts idle doc tabs to sleep."
- Round 1: rejected. Critic notes: Strong, honest opener. C3: 'the common trackers' is vague; name them: 'Google Analytics, Hotjar and Microsoft Clarity'. Use the canonical number: 'strips 229 tracking tags from links'. Add the threshold: 'puts doc tabs to sleep after 10 minutes idle'.
  - Revised (round 2 proposal): "No. github.com shows no outside video ads. The clutter is on the docs, blogs and Q&A sites around it. There, Sweepr DeepBlock blocks Carbon Ads, Google Analytics, Hotjar and Microsoft Clarity, strips 229 tracking tags from links, and puts doc tabs to sleep after 10 minutes idle."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "No. github.com shows no outside video ads. The clutter is on the docs, blogs and Q&A sites around it. There, Sweepr DeepBlock blocks Carbon Ads, Google Analytics, Hotjar and Microsoft Clarity, strips 229 tracking tags from links, and puts doc tabs to sleep after 10 minutes idle."
- Iteration note: R1 named the trackers and added 229 and 10 minutes; R2 applied all three.

### solutions__github-copilot-dev-portals-block-video-ads-AT3 (Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:234` (FAQ question)
- Before: "How can developers and students remove sticky video/sidebar ads and login overlays on study/tech portals without breaking code snippets?"
- Draft: "Delete. Question 2 (OAuth and line links) covers the real worry."
- Round 1: rejected. Critic notes: C10: 'Delete.' does not say what goes. The question has its answer on the next line; deleting only the question leaves an orphan paragraph. Write: 'Delete the question and its answer (lines 234-235).' The reason is sound: the question is generic jargon and fails the Site Swap Test.
  - Revised (round 2 proposal): "[DELETE] Delete the question and its answer (lines 234-235): generic jargon that fails the Site Swap Test."
- Round 2: approved. Critic notes: R2 pass: removal with an accurate reason.
- Final: "[DELETE] Delete the question and its answer (lines 234-235): generic jargon that fails the Site Swap Test."
- Iteration note: R1 caught an unclear delete instruction; R2 named exactly what goes and why.

### solutions__github-copilot-dev-portals-block-video-ads-AT4 (Filler, Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Dev Docs & CarbonAds Shield"
- Draft: "Delete the pill. If a label is needed: "developer docs sites guide""
- Round 1: rejected. Critic notes: C10/C4: the draft offers two outcomes ('Delete the pill' or a fallback label), so the builder must choose. Commit to one: 'Delete the pill.' The version string and 'Shield' add nothing the h1 does not already say. Drop the fallback.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: R2 pass: one clear action. Final normalised to the [DELETE] form.
- Final: "[DELETE] Eyebrow pill repeats the h1 and adds a version string."
- Iteration note: R1 caught a two-option instruction; R2 committed to deleting the pill.

### solutions__github-copilot-dev-portals-block-video-ads-AT5 (Feature-not-outcome) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:180` (section h2 (how it works))
- Before: "Developer Portal Trackers, CarbonAds & Multi-Tab RAM Control"
- Draft: "What gets blocked on developer docs sites"
- Round 1: rejected. Critic notes: Site Swap fail: swap the site name and the heading still works. It also drops the mechanism the before named. Name what happens on this site: e.g. 'Docs and blog sites: Carbon Ads and trackers blocked'.
  - Revised (round 2 proposal): "Docs and blog sites: Carbon Ads and trackers blocked"
- Round 2: approved. Critic notes: R2 pass: site-specific result with its mechanism; under 70 characters.
- Final: "Docs and blog sites: Carbon Ads and trackers blocked"
- Iteration note: R1 caught a site-swappable heading; R2 names the on-site result.

### solutions__github-copilot-dev-portals-block-video-ads-AT6 (Filler) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:210` (amber callout h2)
- Before: "Honest Scope: GitHub Web vs IDE Copilot Extensions"
- Draft: "What it cannot block on developer docs sites"
- Round 1: rejected. Critic notes: The draft changes the meaning: the before's limit is Copilot inside code editors, not docs sites. Suggest 'Copilot inside VS Code and other editors is out of reach'.
  - Revised (round 2 proposal): "Copilot inside VS Code and other editors is out of reach"
- Round 2: approved. Critic notes: R2 pass: puts the real limit in the heading.
- Final: "Copilot inside VS Code and other editors is out of reach"
- Iteration note: R1 caught a hedge that dropped the named limit; R2 states it.

### solutions__github-copilot-dev-portals-block-video-ads-AT7 (Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for developer docs sites in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for X in 3 steps' fits every guide. Front-load the step that is specific to this site: e.g. 'Set up for dev sites, then keep localhost awake'. Also on this page: the copy names 'Never Snooze'; the real control is 'Keep Site Awake' (popup.js:383). Raise it as its own aiTell. (setup step 2, line ~222).
  - Revised (round 2 proposal): "Set up for dev sites, then keep localhost awake"
- Round 2: approved. Critic notes: R2 pass: front-loads the site-specific step.
- Final: "Set up for dev sites, then keep localhost awake"
- Iteration note: R1 caught a site-swappable setup heading; R2 front-loads the site-specific step.

### solutions__github-copilot-dev-portals-block-video-ads-AT8 (Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about developer docs sites"
- Round 1: rejected. Critic notes: Site Swap fail and weak information scent: 'Questions about X' fits any page. Name the questions the section answers: e.g. 'OAuth sign-ins and line links'. After AT3 deletes question 1, only this question remains.
  - Revised (round 2 proposal): "OAuth sign-ins and line links"
- Round 2: approved. Critic notes: R2 pass: names the questions the section answers.
- Final: "OAuth sign-ins and line links"
- Iteration note: R1 caught a site-swappable FAQ heading; R2 names the actual questions.

### solutions__github-copilot-dev-portals-block-video-ads-AT9 (Filler, Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Pass: 'Verified Research' claims a test that no artifact on the page backs (C6). Deleting is correct.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 pass: removes an unbacked 'Verified Research' badge.

### solutions__github-copilot-dev-portals-block-video-ads-AT10 (Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:246` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on developer docs sites)"
- Round 1: rejected. Critic notes: Rule breach: never call marketing mock-ups 'screenshots'. This section mixes store-asset slides (designed mock-ups showing YouTube and a sample news site) with a DevTools capture and a popup capture; 'Screenshots from my test browser' calls the mock-ups screenshots, and 'my test browser' cannot be checked. Rewrite as 'Mock-ups and captures of the extension (none taken on developer docs sites)'. Keep it under ~60 characters.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on developer docs sites)"
- Round 2: approved. Critic notes: R2 pass: no longer calls mock-ups screenshots; says where they were not taken.
- Final: "Mock-ups and captures (none taken on developer docs sites)"
- Iteration note: R1 caught mock-ups labelled as screenshots; R2 labels them as mock-ups and captures.

### solutions__github-copilot-dev-portals-block-video-ads-AT11 (Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:255` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers."
- Draft: "Design mock-up of the extension, not a capture from developer docs sites. My real developer docs sites screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on a docs site.'
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on developer docs sites."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on developer docs sites."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows.

### solutions__github-copilot-dev-portals-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:276` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from developer docs sites. My real developer docs sites screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on a docs site.'
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on developer docs sites."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on developer docs sites."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows.

### solutions__github-copilot-dev-portals-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:284` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on developer docs sites free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: the same trial offer appears on all 40 guides, only the name changes. It also repeats the paragraph below ('Every Pro feature is free for 7 days'), C10. Make the h2 the result on this site and leave the offer to the paragraph: e.g. 'Read docs without Carbon Ads or trackers'. Under 60 characters.
  - Revised (round 2 proposal): "Read docs without Carbon Ads or trackers"
- Round 2: approved. Critic notes: R2 pass: names the result on this site and no longer repeats the 7-day offer in the paragraph.
- Final: "Read docs without Carbon Ads or trackers"
- Iteration note: R1 caught a site-swappable CTA that repeated the trial line; R2 names the on-site result.

### solutions__github-copilot-dev-portals-block-video-ads-AT14 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:285` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: approved. Critic notes: Pass: every figure matches BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Replaces a rule-count dump the reader cannot act on. Competitor Swap passes on the no-card trial and prices. The site hook belongs in the h2 above, which must not repeat the 7-day offer.
- Final: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Iteration note: R1 pass: swapped a 36,019-rule spec dump for the exact trial and price facts.

### solutions__github-copilot-dev-portals-block-video-ads-AT15 (Filler, Swap Test fail) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:294` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: C9 information scent: 'More guides like this' does not say what is behind the links (GeeksforGeeks, study hubs, UTM and RAM guides). Name the topics: e.g. 'More coding site, link-tag and tab guides'.
  - Revised (round 2 proposal): "More coding site, link-tag and tab guides"
- Round 2: approved. Critic notes: R2 pass: names the linked topics, so the heading has information scent.
- Final: "More coding site, link-tag and tab guides"
- Iteration note: R1 caught a vague 'more guides' label; R2 names the linked topics.

### solutions__github-copilot-dev-portals-block-video-ads-AT16 (Hedged/neutral) [final]
- Location: `website/solutions/github-copilot-dev-portals-block-video-ads.html:346` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Pass: pairs with the 'Install Now' button, front-loaded, 5 words, accurate (no card at install). The refund line belongs after purchase, not before install.
- Final: "7 days free. No card."
- Iteration note: R1 pass: swapped a refund line for the no-card trial fact that matters before install.

## Proof of work to add

- Before/after of one popular docs site with Carbon Ads, plus a list of trackers blocked across 5 named docs sites
- Dated developer docs sites before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/github-copilot-dev-portals-block-video-ads.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real developer docs sites page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 13.33 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/github-copilot-dev-portals-block-video-ads.html:175 and bullets website/solutions/github-copilot-dev-portals-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/github-copilot-dev-portals-block-video-ads.html:175), 'how it works' bullets (website/solutions/github-copilot-dev-portals-block-video-ads.html:184+) and the table (website/solutions/github-copilot-dev-portals-block-video-ads.html:195+). The closing CTA paragraph website/solutions/github-copilot-dev-portals-block-video-ads.html:285 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/github-copilot-dev-portals-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/github-copilot-dev-portals-block-video-ads.html:180 'Developer Portal Trackers, CarbonAds & Multi-Tab RAM Control'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on developer docs sites'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/github-copilot-dev-portals-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Information Scent** (Fail): Slug/meta target 'github-copilot ... block-video-ads' vs website/solutions/github-copilot-dev-portals-block-video-ads.html:175 'github.com does not serve third-party video ads'. Fix: Keep slug (registry); make the answer box lead with 'No' (draft) so the searcher gets the truth in one line.
- **Cognitive Load** (Fail): Mobile page is 6571px tall with 79 text elements; the answer to 'will it work on developer docs sites?' is buried in rule IDs at website/solutions/github-copilot-dev-portals-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/github-copilot-dev-portals-block-video-ads.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not developer docs sites); none of the images were captured on developer docs sites. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/github-copilot-dev-portals-block-video-ads.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/github-copilot-dev-portals-block-video-ads.html:247) leads to site-wide benchmarks, not developer docs sites. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/github-copilot-dev-portals-block-video-ads.html:288; nothing follows the answer box (website/solutions/github-copilot-dev-portals-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__github-copilot-dev-portals-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (9 lines over 90ch) in the answer box and section prose (render/solutions__github-copilot-dev-portals-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__github-copilot-dev-portals-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/github-copilot-dev-portals-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/github-copilot-dev-portals-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on developer docs sites: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/github-copilot-dev-portals-block-video-ads.html:246 image section uses generic assets only). Fix: Add a dated developer docs sites before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/github-copilot-dev-portals-block-video-ads.html:285). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/github-copilot-dev-portals-block-video-ads.html:168 vs website/solutions/github-copilot-dev-portals-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/github-copilot-dev-portals-block-video-ads.html:234-235 generic developers/students FAQ shared with Bing and GfG pages
- website/solutions/github-copilot-dev-portals-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/github-copilot-dev-portals-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/github-copilot-dev-portals-block-video-ads.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/github-copilot-dev-portals-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (252, 273): marketing mock-ups presented as verification
- website/solutions/github-copilot-dev-portals-block-video-ads.html:285 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/github-copilot-dev-portals-block-video-ads.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on developer docs sites)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real developer docs sites proof [A / Proof of Work; effort Med, impact High] (website/solutions/github-copilot-dev-portals-block-video-ads.html): Record a dated before/after of one developer docs sites page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/github-copilot-dev-portals-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/github-copilot-dev-portals-block-video-ads.html): Line 285: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/github-copilot-dev-portals-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.
