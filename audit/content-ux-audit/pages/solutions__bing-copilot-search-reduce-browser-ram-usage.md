# /solutions/bing-copilot-search-reduce-browser-ram-usage audit

- URL: `/solutions/bing-copilot-search-reduce-browser-ram-usage`
- File: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html`
- Grade: **D**  
- Pillars: A C, B D, C C, D D, E C

**Rationale:** Mechanisms are real and specific (rule #65 bat.bing.com, msclkid in tracker_params.json, li.b_ad in deepblock-content.js) and the Edge-sidebar limit is honest, but the answer h2 promises battery savings with no data, the slug promises Copilot while the page says no Copilot feature exists (:213), and FAQ 1 is about code snippets for students.

**Summary:** Real mechanisms, mismatched promises and a copied FAQ.

## AI tells and rewrites (17)

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT1 (Filler) [revise]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:169` (hero intro)
- Before: "Bing search results load sponsored ad blocks, msclkid click trackers, and Clarity telemetry across heavy multi-tab research sessions. Here is what v1.4.1 cleans on Bing web pages and what stays inside Edge chrome."
- Draft: "Bing pages carry sponsored results, click trackers (msclkid) and Microsoft Clarity. Here is what Sweepr DeepBlock removes, and what it cannot touch in Edge itself."
- Round 1: rejected. Critic notes: C6: 'Bing pages carry ... Microsoft Clarity' is wrong; the page body says bat.bing.com and Clarity are blocked on the destination sites you open, not on Bing. C10: 'Here is what ...' is a signpost. Suggested: 'Sweepr DeepBlock hides Bing's sponsored results, strips msclkid from links, and blocks Microsoft's bat.bing.com and Clarity trackers on the sites you open. It cannot change Edge's own sidebar.'
  - Revised (round 2 proposal): "Sweepr DeepBlock hides Bing's sponsored results, strips msclkid from links, and blocks Microsoft's bat.bing.com and Clarity trackers on the sites you open. It cannot change Edge's own sidebar."
- Round 2: rejected. Critic notes: C7: this is the RAM page (slug reduce-browser-ram-usage, h1 'Tame Browser Tab RAM'), but the intro never mentions tab sleeping; the point is not front-loaded. Lead with it: 'Sweepr DeepBlock sleeps tabs you leave idle for 10 minutes. On Bing it also hides sponsored results and strips msclkid from links, and it blocks Microsoft's bat.bing.com and Clarity trackers on the sites you open. It cannot change Edge's own sidebar.'
  - Revised (round 3 proposal): "Sweepr DeepBlock sleeps tabs you leave idle for 10 minutes. On Bing it also hides sponsored results and strips msclkid from links, and it blocks Microsoft's bat.bing.com and Clarity trackers on the sites you open. It cannot change Edge's own sidebar."
- Final: pending Editorial Critic

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT2 (Hype adjective) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:174` (answer box h2)
- Before: "Stop Bing & Microsoft Edge Search From Draining Laptop RAM & Battery?"
- Draft: "Can it make Bing and Edge lighter?"
- Round 1: rejected. Critic notes: C7: 'it' has no antecedent in an answer-box heading. C6: 'Edge lighter' contradicts the page's own limit (it cannot change Edge itself). 'lighter' is also vague for a RAM page. Suggested: 'Can Sweepr DeepBlock cut Bing tab memory use?'
  - Revised (round 2 proposal): "Can Sweepr DeepBlock cut Bing tab memory use?"
- Round 2: approved. Critic notes: Approved. R1 named the product and dropped 'Edge lighter', which the page says it cannot do; R2 approved.
- Final: "Can Sweepr DeepBlock cut Bing tab memory use?"
- Iteration note: R1 named the product and dropped 'Edge lighter', which the page says it cannot do; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT3 (Feature-not-outcome) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks Bing conversion and telemetry endpoints via static DNR rules (#65 ||bat.bing.com^, #46 ||clarity.ms^, #1, #2), strips msclkid and utm_* params via tracker_params.json (#6), hides Bing SERP ad slots (li.b_ad,.b_adLastChild) via UNIVERSAL_AD_COSMETIC_CSS, and hibernates idle research tabs via autoRamTamer (Alt+Shift+Z)."
- Draft: "Yes, in two ways. It hides sponsored results on Bing, blocks Microsoft's ad tracking (bat.bing.com and Clarity) on the sites you visit, and strips msclkid from links. It also puts idle tabs to sleep after 10 minutes, or straight away with Alt+Shift+Z."
- Round 1: rejected. Critic notes: C6: 'Yes, in two ways' then lists three. C7: the page is about RAM, so lead with tab sleeping and put ad hiding second. Suggested: 'Yes. Tabs you leave idle for 10 minutes go to sleep, or straight away with Alt+Shift+Z. It also hides Bing's sponsored results and strips msclkid from links.'
  - Revised (round 2 proposal): "Yes. Tabs you leave idle for 10 minutes go to sleep, or straight away with Alt+Shift+Z. It also hides Bing's sponsored results and strips msclkid from links."
- Round 2: approved. Critic notes: Approved. R1 fixed 'two ways' (three were listed) and put RAM first; R2 approved.
- Final: "Yes. Tabs you leave idle for 10 minutes go to sleep, or straight away with Alt+Shift+Z. It also hides Bing's sponsored results and strips msclkid from links."
- Iteration note: R1 fixed 'two ways' (three were listed) and put RAM first; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT4 (Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:235` (FAQ question)
- Before: "How can developers and students remove sticky video/sidebar ads and login overlays on study/tech portals without breaking code snippets?"
- Draft: "Will Bing search still work normally?"
- Round 1: approved. Critic notes: Approved: replaces an off-topic student/developer question with the one a Bing user asks.
- Final: "Will Bing search still work normally?"
- Iteration note: R1 approved: replaced an off-topic study-portal question with a Bing one.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT5 (Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:236` (FAQ answer)
- Before: "SWEEPR blocks third-party ad networks (#1–#5, #46, #65) and lets you right-click sticky promo modals with Hide distracting element on this page while keeping <pre> and <code> blocks untouched."
- Draft: "Yes. Only the sponsored result boxes are hidden. Normal results are not touched."
- Round 1: approved. Critic notes: Approved: true (li.b_ad, .b_adLastChild, deepblock-content.js:1097), short, front-loaded.
- Final: "Yes. Only the sponsored result boxes are hidden. Normal results are not touched."
- Iteration note: R1 approved: off-topic code-snippet answer replaced with what is hidden on Bing.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT6 (Filler, Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Bing Ad & Tab RAM Shield"
- Draft: "Delete the pill. If a label is needed: "Bing guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT7 (Feature-not-outcome) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:180` (section h2 (how it works))
- Before: "Shipped v1.4.1 Bing Network Rules, SERP CSS & Tab Hibernation"
- Draft: "What gets blocked on Bing"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on Bing' is a template slot; it reads the same on every page. Carry a Bing detail from the section. Suggested: 'Sponsored results, msclkid and Clarity: what goes'.
  - Revised (round 2 proposal): "Sponsored results, msclkid and Clarity: what goes"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Sponsored results, msclkid and Clarity: what goes"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT8 (Filler) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:211` (amber callout h2)
- Before: "Honest Limitation: Native Edge Sidebar & No Search-Result Summarizer"
- Draft: "What it cannot block on Bing"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on Bing' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'It cannot touch Edge's sidebar or Copilot'.
  - Revised (round 2 proposal): "It cannot touch Edge's sidebar or Copilot"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "It cannot touch Edge's sidebar or Copilot"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT9 (Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:218` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for Bing in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for Bing in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to Bing. Suggested: 'Set up on Edge, then let idle Bing tabs sleep'.
  - Revised (round 2 proposal): "Set up on Edge, then let idle Bing tabs sleep"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up on Edge, then let idle Bing tabs sleep"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT10 (Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:230` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about Bing"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about Bing' works on any page. Give scent for what is answered. Suggested: 'Bing questions: results and Edge sleeping tabs'.
  - Revised (round 2 proposal): "Bing questions: results and Edge sleeping tabs"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "Bing questions: results and Edge sleeping tabs"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT11 (Filler, Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:231` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT12 (Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:247` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on Bing)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real Bing captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on Bing)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on Bing)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on Bing)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT13 (Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:263` (figcaption for slide-5-ram-tamer-privacy.webp (designed marketing slide))
- Before: "Total Tab & RAM Tamer snoozing idle tabs alongside 229-parameter URL tracker stripping."
- Draft: "Design mock-up of the extension, not a capture from Bing. My real Bing screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real Bing screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on Bing: idle tabs put to sleep after 10 minutes.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on Bing."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on Bing."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT14 (Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:285` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on Bing free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on Bing free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the Bing payoff. Suggested: 'Search Bing without sponsored results or msclkid'.
  - Revised (round 2 proposal): "Search Bing without sponsored results or msclkid"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Search Bing without sponsored results or msclkid"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT15 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:286` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the Bing payoff, e.g. 'For 7 days, Bing ad hiding and tab sleeping run with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, Bing ad hiding and tab sleeping run with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, Bing ad hiding and tab sleeping run with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT16 (Filler, Swap Test fail) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:295` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Related guides and comparisons'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Related guides and comparisons"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Related guides and comparisons"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT17 (Hedged/neutral) [final]
- Location: `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:347` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- Bing results page for a shopping query, before/after, showing the li.b_ad blocks gone; dated
- Dated Bing before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:247, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real Bing page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 12.5 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:175 and bullets website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:175), 'how it works' bullets (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:184+) and the table (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:196+). The closing CTA paragraph website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:286 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:180 'Shipped v1.4.1 Bing Network Rules, SERP CSS & Tab Hibernation'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on Bing'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Information Scent** (Needs Work): Slug 'bing-copilot-search-...' vs website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:213 'does not ship an AI-summary purifier'. Fix: Keep slug (registry); add one line under the h1: 'This guide does not cover Copilot answers, which run inside Bing itself.'
- **Cognitive Load** (Fail): Mobile page is 7160px tall with 83 text elements; the answer to 'will it work on Bing?' is buried in rule IDs at website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:247 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not Bing); none of the images were captured on Bing. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:247 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:248) leads to site-wide benchmarks, not Bing. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:289; nothing follows the answer box (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__bing-copilot-search-reduce-browser-ram-usage.json mobile tapUnder44=2 tapUnder24=3; samples ['/download 82x20', 'Microsoft Edge Windows 11 Setup 260x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (12 lines over 90ch) in the answer box and section prose (render/solutions__bing-copilot-search-reduce-browser-ram-usage.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__bing-copilot-search-reduce-browser-ram-usage.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on Bing: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:247 image section uses generic assets only). Fix: Add a dated Bing before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:286). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:168 vs website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:231 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/bing-copilot-search-reduce-browser-ram-usage.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (260): marketing mock-ups presented as verification
- website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:286 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P1** Replace copied FAQ and battery claim [B / Information Scent; effort Low, impact Med] (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html): Replace :174 and :235-236 with drafts.
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html): Rename h2 at line 247 to 'Screenshots from my test browser (not taken on Bing)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real Bing proof [A / Proof of Work; effort Med, impact High] (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html): Record a dated before/after of one Bing page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html): Line 286: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/bing-copilot-search-reduce-browser-ram-usage.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT1 (hero intro, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:169`)
- **Before:** Bing search results load sponsored ad blocks, msclkid click trackers, and Clarity telemetry across heavy multi-tab research sessions. Here is what v1.4.1 cleans on Bing web pages and what stays inside Edge chrome.
- **Final:** Sweepr DeepBlock sleeps tabs you leave idle for 10 minutes. On Bing it hides sponsored results and strips msclkid from links. On the sites you open, it blocks Microsoft's bat.bing.com and Clarity trackers. It cannot change Edge's own sidebar.
- **Iteration note:** R3 critic rewrite: R1 fixed the Clarity-on-Bing error and the signpost, R2 put tab sleeping first, R3 split a 30-word sentence by scope.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT2 (answer box h2, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:174`)
- **Before:** Stop Bing & Microsoft Edge Search From Draining Laptop RAM & Battery?
- **Final:** Can Sweepr DeepBlock cut Bing tab memory use?
- **Iteration note:** R1 named the product and dropped 'Edge lighter', which the page says it cannot do; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT3 (answer box paragraph, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks Bing conversion and telemetry endpoints via static DNR rules (#65 ||bat.bing.com^, #46 ||clarity.ms^, #1, #2), strips msclkid and utm_* params via tracker_params.json (#6), hides Bing SERP ad slots (li.b_ad,.b_adLastChild) via UNIVERSAL_AD_COSMETIC_CSS, and hibernates idle research tabs via autoRamTamer (Alt+Shift+Z).
- **Final:** Yes. Tabs you leave idle for 10 minutes go to sleep, or straight away with Alt+Shift+Z. It also hides Bing's sponsored results and strips msclkid from links.
- **Iteration note:** R1 fixed 'two ways' (three were listed) and put RAM first; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT4 (FAQ question, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:235`)
- **Before:** How can developers and students remove sticky video/sidebar ads and login overlays on study/tech portals without breaking code snippets?
- **Final:** Will Bing search still work normally?
- **Iteration note:** R1 approved: replaced an off-topic study-portal question with a Bing one.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT5 (FAQ answer, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:236`)
- **Before:** SWEEPR blocks third-party ad networks (#1–#5, #46, #65) and lets you right-click sticky promo modals with Hide distracting element on this page while keeping <pre> and <code> blocks untouched.
- **Final:** Yes. Only the sponsored result boxes are hidden. Normal results are not touched.
- **Iteration note:** R1 approved: off-topic code-snippet answer replaced with what is hidden on Bing.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT6 (eyebrow pill above h1, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:167`)
- **Before:** v1.4.1 • Bing Ad & Tab RAM Shield
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT7 (section h2 (how it works), `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:180`)
- **Before:** Shipped v1.4.1 Bing Network Rules, SERP CSS & Tab Hibernation
- **Final:** Sponsored results, msclkid and Clarity: what goes
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT8 (amber callout h2, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:211`)
- **Before:** Honest Limitation: Native Edge Sidebar & No Search-Result Summarizer
- **Final:** It cannot touch Edge's sidebar or Copilot
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT9 (setup section h2, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:218`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up on Edge, then let idle Bing tabs sleep
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT10 (FAQ section h2, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:230`)
- **Before:** Community Questions & Technical Answers
- **Final:** Bing questions: results and Edge sleeping tabs
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT11 (pill next to FAQ h2, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:231`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT12 (screenshot section h2, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:247`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on Bing)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT13 (figcaption for slide-5-ram-tamer-privacy.webp (designed marketing slide), `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:263`)
- **Before:** Total Tab & RAM Tamer snoozing idle tabs alongside 229-parameter URL tracker stripping.
- **Final:** Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on Bing.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT14 (closing CTA h2, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:285`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Search Bing without sponsored results or msclkid
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT15 (closing CTA paragraph, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:286`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, Bing ad hiding and tab sleeping run with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT16 (related links h2, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:295`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Related guides and comparisons
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__bing-copilot-search-reduce-browser-ram-usage-AT17 (mobile sticky bar subline, `website/solutions/bing-copilot-search-reduce-browser-ram-usage.html:347`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.
