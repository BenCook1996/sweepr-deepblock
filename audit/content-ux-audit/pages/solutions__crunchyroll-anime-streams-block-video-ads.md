# /solutions/crunchyroll-anime-streams-block-video-ads audit

- URL: `/solutions/crunchyroll-anime-streams-block-video-ads`
- File: `website/solutions/crunchyroll-anime-streams-block-video-ads.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D C, E C

**Rationale:** Real mechanism (IMA surrogate confirmed at extension/content/deepstealth-main.js:383-410) and a useful honest-scope block, but it credits Crunchyroll rules in abp_filter_list.txt that the extension never loads, shows a YouTube marketing mock-up under 'Verified v1.4.1 Screenshots', and reads at FKGL 11.8.

**Summary:** The best-written of the template pages, but one false mechanism claim and fake 'verified' imagery cap it at D.

## AI tells and rewrites (20)

### solutions__crunchyroll-anime-streams-block-video-ads-AT1 (Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:164` (status card heading)
- Before: "Last verified 4 Dec 2026 (v1.4.1 release tests)"
- Draft: "v1.4.1 release tests ran on 4 Dec 2026. I have not re-checked crunchyroll.com since."
- Round 1: rejected. Critic notes: C6: 'I have not re-checked crunchyroll.com since' implies the 4 Dec 2026 release tests ran on crunchyroll.com. Nothing in the repo shows a Crunchyroll test, and 'since' means nothing when the tests ran today. Either cite the test log, or say: 'Last checked: v1.4.1 release tests, 4 Dec 2026. Not yet tested on a Crunchyroll episode.'
  - Revised (round 2 proposal): "Last checked: v1.4.1 release tests, 4 Dec 2026. Not yet tested on a Crunchyroll episode."
- Round 2: approved. Critic notes: Approved. R1 removed the suggestion that release tests covered Crunchyroll; R2 approved.
- Final: "Last checked: v1.4.1 release tests, 4 Dec 2026. Not yet tested on a Crunchyroll episode."
- Iteration note: R1 removed the suggestion that release tests covered Crunchyroll; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT2 (Filler) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:176` (hero intro)
- Before: "Searching for the best adblocker for Crunchyroll on PC (including legacy Funimation catalog redirects)? Here is how MV3 IMA SDK surrogates and Crunchyroll filter rules prevent ad stalls, and why apps behave differently."
- Draft: "On a PC browser you can watch Crunchyroll without pre-roll and mid-roll ads, and without the black screen some blockers cause. Here is how, and why it cannot help in the phone or TV apps."
- Round 1: rejected. Critic notes: C6: 'you can watch Crunchyroll without pre-roll and mid-roll ads' is an unproven promise. No loaded rule targets Crunchyroll (the Crunchyroll rules sit in abp_filter_list.txt, which the manifest never loads), and the IMA stand-in only helps if Crunchyroll's player uses Google IMA. C10: 'Here is how' is a signpost. Suggested: 'If Crunchyroll's player asks Google's ad service for an ad, Sweepr DeepBlock blocks it and tells the player the ad has finished. That avoids the black screen other blockers can leave. It cannot help in the phone or TV apps.'
  - Revised (round 2 proposal): "If Crunchyroll's player asks Google's ad service for an ad, Sweepr DeepBlock blocks it and tells the player the ad has finished. That avoids the black screen other blockers can leave. It cannot help in the phone or TV apps."
- Round 2: approved. Critic notes: Approved. R1 made the untested ad-free promise depend on Google's ad service; R2 approved.
- Final: "If Crunchyroll's player asks Google's ad service for an ad, Sweepr DeepBlock blocks it and tells the player the ad has finished. That avoids the black screen other blockers can leave. It cannot help in the phone or TV apps."
- Iteration note: R1 made the untested ad-free promise depend on Google's ad service; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT3 (Filler) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:181` (answer box h2)
- Before: "How do I block Crunchyroll pre-roll and mid-roll video ads on PC (Chrome/Firefox) without black screens?"
- Draft: "Can I block Crunchyroll ads without a black screen?"
- Round 1: approved. Critic notes: Approved: the exact question people search, short.
- Final: "Can I block Crunchyroll ads without a black screen?"
- Iteration note: R1 approved: cut the '(Chrome/Firefox)' and 'pre-roll and mid-roll' clutter from the answer-box question.

### solutions__crunchyroll-anime-streams-block-video-ads-AT4 (Feature-not-outcome) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:182` (answer box paragraph)
- Before: "On desktop browsers, Crunchyroll video ad breaks fail into black screens when an adblocker blocks Google IMA / DoubleClick without returning a clean resume signal. SWEEPR Deepblock v1.4.1 blocks imasdk.googleapis.com (#40) and doubleclick.net (#1) while injecting a MAIN-world window.google.ima surrogate (CONTENT_RESUME_REQUESTED) in deepstealth-main.js so episodes start and resume without hanging, alongside Crunchyroll rules in abp_filter_list.txt."
- Draft: "Yes, in a desktop browser. Many blockers just cut the ad call, so the player waits for an ad that never ends and shows black. Sweepr DeepBlock blocks the ad call, then tells the player the ad has finished, so the episode starts."
- Round 1: rejected. Critic notes: The mechanism is good and passes the Competitor Swap (deepstealth-main.js:376-424). C6: 'Yes' is unverified for Crunchyroll: there is no Crunchyroll-specific loaded rule and no test log. Condition it: 'Yes, in a desktop browser, when the player uses Google's ad service. ...' and add 'I have not yet logged a test on a Crunchyroll episode.'
  - Revised (round 2 proposal): "Yes, in a desktop browser, when the player uses Google's ad service. Many blockers just cut the ad call, so the player waits for an ad that never ends and shows black. Sweepr DeepBlock blocks the call, then tells the player the ad has finished, so the episode starts. I have not yet logged a test on a Crunchyroll episode."
- Round 2: approved. Critic notes: Approved. R1 made 'Yes' conditional and added the missing-test disclosure; R2 approved.
- Final: "Yes, in a desktop browser, when the player uses Google's ad service. Many blockers just cut the ad call, so the player waits for an ad that never ends and shows black. Sweepr DeepBlock blocks the call, then tells the player the ad has finished, so the episode starts. I have not yet logged a test on a Crunchyroll episode."
- Iteration note: R1 made 'Yes' conditional and added the missing-test disclosure; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT5 (Filler) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:194` (how-it-works bullet (ABP rules))
- Before: "Crunchyroll ABP Filter Definitions: Our maintained extension/rules/abp_filter_list.txt defines Crunchyroll-specific rules (||crunchyroll.com/*/ad_breaks$xmlhttprequest and crunchyroll.com##.erc-ad-banner). Note that extension/manifest.json runs the 36,019 static DNR rules + 100 OTA dynamic rules + DeepStealth/content scripts natively in MV3, whereas abp_filter_list.txt tracks domain filter definitions."
- Draft: "Delete this bullet. The file it cites is never loaded by the extension, so these Crunchyroll rules do not run."
- Round 1: approved. Critic notes: Approved: abp_filter_list.txt is never loaded by the manifest, so the bullet credits rules that do not run. Deletion is right.
- Final: "Delete this bullet. The file it cites is never loaded by the extension, so these Crunchyroll rules do not run."
- Iteration note: R1 approved deletion of the bullet crediting abp_filter_list.txt, which the extension never loads.

### solutions__crunchyroll-anime-streams-block-video-ads-AT6 (Hedged/neutral) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:195` (how-it-works bullet)
- Before: "Never stack extensions on Crunchyroll: Running two adblockers or a standalone Crunchyroll script causes player hangs because one extension breaks the other's IMA surrogate callback."
- Draft: "Use one blocker only. Two blockers can fight over the fake 'ad finished' signal and freeze the player."
- Round 1: approved. Critic notes: Approved: front-loaded instruction, gives the mechanism, plain words.
- Final: "Use one blocker only. Two blockers can fight over the fake 'ad finished' signal and freeze the player."
- Iteration note: R1 approved: 'Never stack extensions' jargon cut to an instruction plus its reason.

### solutions__crunchyroll-anime-streams-block-video-ads-AT7 (Hedged/neutral) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:208` (table row note (Brave/Firefox))
- Before: "Brave / Firefox (Desktop) Yes, strong MV2/Rust & v1.4.1 support Firefox + MV3/uBO remains top community fallback"
- Draft: "Works the same as on Chrome. Use one blocker only."
- Round 1: rejected. Critic notes: C6: 'Works the same as on Chrome' claims a result nobody has tested on Crunchyroll. Say what is the same instead: 'Same block rules and ad-finished stand-in as Chrome. Use one blocker only.'
  - Revised (round 2 proposal): "Same block rules and ad-finished stand-in as Chrome. Use one blocker only."
- Round 2: approved. Critic notes: Approved. R1 changed 'works the same' (untested) to say what is actually the same; R2 approved.
- Final: "Same block rules and ad-finished stand-in as Chrome. Use one blocker only."
- Iteration note: R1 changed 'works the same' (untested) to say what is actually the same; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT8 (Filler, Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:174` (eyebrow pill above h1)
- Before: "v1.4.1 • Crunchyroll Desktop Web Guide"
- Draft: "Delete the pill. If a label is needed: "Crunchyroll guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__crunchyroll-anime-streams-block-video-ads-AT9 (Feature-not-outcome) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:187` (section h2 (how it works))
- Before: "How Crunchyroll Desktop Video Ad Blocking Works in v1.4.1"
- Draft: "What gets blocked on Crunchyroll"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on Crunchyroll' is a template slot; it reads the same on every page. Carry a Crunchyroll detail from the section. Suggested: 'Ad call blocked, player told the ad has finished'.
  - Revised (round 2 proposal): "Ad call blocked, player told the ad has finished"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Ad call blocked, player told the ad has finished"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT10 (Filler) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:217` (amber callout h2)
- Before: "Honest Scope: PC Web Browsers vs Crunchyroll Mobile & TV Apps"
- Draft: "What it cannot block on Crunchyroll"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on Crunchyroll' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'The Crunchyroll phone and TV apps are out of reach'.
  - Revised (round 2 proposal): "The Crunchyroll phone and TV apps are out of reach"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "The Crunchyroll phone and TV apps are out of reach"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT11 (Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:224` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for Crunchyroll in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for Crunchyroll in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to Crunchyroll. Suggested: 'Set up Crunchyroll with one blocker only'.
  - Revised (round 2 proposal): "Set up Crunchyroll with one blocker only"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up Crunchyroll with one blocker only"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__crunchyroll-anime-streams-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:236` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about Crunchyroll"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about Crunchyroll' works on any page. Give scent for what is answered. Suggested: 'Crunchyroll questions: apps and old Funimation links'.
  - Revised (round 2 proposal): "Crunchyroll questions: apps and old Funimation links"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "Crunchyroll questions: apps and old Funimation links"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT13 (Filler, Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:237` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no research is shown; delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__crunchyroll-anime-streams-block-video-ads-AT14 (Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:253` (screenshot section h2)
- Before: "Verified v1.4.1 Screenshots on Desktop Streaming Browsers"
- Draft: "Screenshots from my test browser (not taken on Crunchyroll)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real Crunchyroll captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on Crunchyroll)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on Crunchyroll)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on Crunchyroll)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__crunchyroll-anime-streams-block-video-ads-AT15 (Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:262` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad tags blocked cleanly on desktop browsers without black-screen stalls."
- Draft: "Design mock-up of the extension, not a capture from Crunchyroll. My real Crunchyroll screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real Crunchyroll screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on Crunchyroll: a video ad blocked before it plays.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Crunchyroll."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Crunchyroll."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__crunchyroll-anime-streams-block-video-ads-AT16 (Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:290` (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide))
- Before: "Automatic Reject All cookie consent dismissal across 160 CMP frameworks with smooth scroll preserved."
- Draft: "Design mock-up of the extension, not a capture from Crunchyroll. My real Crunchyroll screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real Crunchyroll screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on Crunchyroll: Reject All clicked on a cookie banner.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on Crunchyroll."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on Crunchyroll."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__crunchyroll-anime-streams-block-video-ads-AT17 (Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:298` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on Crunchyroll free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on Crunchyroll free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the Crunchyroll payoff. Suggested: 'Test it on your next Crunchyroll episode'.
  - Revised (round 2 proposal): "Test it on your next Crunchyroll episode"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Test it on your next Crunchyroll episode"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__crunchyroll-anime-streams-block-video-ads-AT18 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:299` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the Crunchyroll payoff, e.g. 'For 7 days, the ad-finished stand-in runs on Crunchyroll, with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, the ad-finished stand-in runs on Crunchyroll, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, the ad-finished stand-in runs on Crunchyroll, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT19 (Filler, Swap Test fail) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:308` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Related guides and tools'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Related guides and tools"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Related guides and tools"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__crunchyroll-anime-streams-block-video-ads-AT20 (Hedged/neutral) [final]
- Location: `website/solutions/crunchyroll-anime-streams-block-video-ads.html:380` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- 30-second screen recording: Crunchyroll free-tier episode in Chrome, extension off (ad break) vs on (episode starts, no black screen), dated, placed under the answer box
- Dated Crunchyroll before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/crunchyroll-anime-streams-block-video-ads.html:253, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real Crunchyroll page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Front-Load Information** (Needs Work): website/solutions/crunchyroll-anime-streams-block-video-ads.html:176 opens by echoing a search query ('Searching for the best adblocker...'). Fix: Open with the answer: 'On a PC browser you can watch Crunchyroll without ads and without the black screen.'
- **Use Plain, Everyday Language** (Fail): FKGL 11.81 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/crunchyroll-anime-streams-block-video-ads.html:182 and bullets website/solutions/crunchyroll-anime-streams-block-video-ads.html:191-196 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/crunchyroll-anime-streams-block-video-ads.html:182), 'how it works' bullets (website/solutions/crunchyroll-anime-streams-block-video-ads.html:191+) and the table (website/solutions/crunchyroll-anime-streams-block-video-ads.html:202+). The closing CTA paragraph website/solutions/crunchyroll-anime-streams-block-video-ads.html:299 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/crunchyroll-anime-streams-block-video-ads.html:182. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/crunchyroll-anime-streams-block-video-ads.html:187 'How Crunchyroll Desktop Video Ad Blocking Works in v1.4.1'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on Crunchyroll'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/crunchyroll-anime-streams-block-video-ads.html:182) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Mental Model** (Needs Work): Table row :208 recommends 'Firefox + MV3/uBO' as the 'top community fallback' on a page selling Sweepr DeepBlock; uBO on Firefox is not MV3. Fix: Replace the cell with 'Works the same as on Chrome. Use one blocker only.'
- **Cognitive Load** (Fail): Mobile page is 8534px tall with 88 text elements; the answer to 'will it work on Crunchyroll?' is buried in rule IDs at website/solutions/crunchyroll-anime-streams-block-video-ads.html:182. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/crunchyroll-anime-streams-block-video-ads.html:253 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not Crunchyroll); none of the images were captured on Crunchyroll. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/crunchyroll-anime-streams-block-video-ads.html:253 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/crunchyroll-anime-streams-block-video-ads.html:254) leads to site-wide benchmarks, not Crunchyroll. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/crunchyroll-anime-streams-block-video-ads.html:302; nothing follows the answer box (website/solutions/crunchyroll-anime-streams-block-video-ads.html:180) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__crunchyroll-anime-streams-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Benchmarks → 135x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (10 lines over 90ch) in the answer box and section prose (render/solutions__crunchyroll-anime-streams-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__crunchyroll-anime-streams-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- False mechanism claim: Crunchyroll-specific ABP rules are described as part of the protection (website/solutions/crunchyroll-anime-streams-block-video-ads.html:182 and :194; extension/rules/abp_filter_list.txt is not referenced anywhere in the extension (grep 'abp_filter' extension/ = 0 hits; manifest.json rule_resources lists only 5 JSON rulesets)). Fix: Delete both mentions, or load the list (convert to DNR JSON and add to rule_resources) before claiming it.
- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/crunchyroll-anime-streams-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/crunchyroll-anime-streams-block-video-ads.html:380 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Adoption**: Setup step 2 names a settings path with no image (website/solutions/crunchyroll-anime-streams-block-video-ads.html:229 'SWEEPR Settings > Engines'). Fix: Add a cropped popup screenshot showing the Video & Page Ad Blocking toggle beside step 2.
- **Discovery**: No evidence that the extension was tried on Crunchyroll: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/crunchyroll-anime-streams-block-video-ads.html:253 image section uses generic assets only). Fix: Add a dated Crunchyroll before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/crunchyroll-anime-streams-block-video-ads.html:299). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/crunchyroll-anime-streams-block-video-ads.html:175 vs website/solutions/crunchyroll-anime-streams-block-video-ads.html:181). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/crunchyroll-anime-streams-block-video-ads.html:194 ABP filter bullet: describes rules that never run
- website/solutions/crunchyroll-anime-streams-block-video-ads.html:208 'Firefox + MV3/uBO remains top community fallback': sends readers to a competitor with a wrong technical label
- website/solutions/crunchyroll-anime-streams-block-video-ads.html:174 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/crunchyroll-anime-streams-block-video-ads.html:188 'v1.4.x Architecture' pill: no reader value
- website/solutions/crunchyroll-anime-streams-block-video-ads.html:237 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/crunchyroll-anime-streams-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (259, 287): marketing mock-ups presented as verification
- website/solutions/crunchyroll-anime-streams-block-video-ads.html:299 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CL-2026-12-04`: Change the static 'Last verified 4 Dec 2026 (v1.4.1 release tests)' card to say the release tests were not run on crunchyroll.com. Why: The card implies a Crunchyroll-specific check that the page does not evidence
- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Remove the abp_filter_list.txt claims [A / Error Prevention; effort Low, impact High] (website/solutions/crunchyroll-anime-streams-block-video-ads.html): Delete line 194 and the clause 'alongside Crunchyroll rules in abp_filter_list.txt' at line 182.
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/crunchyroll-anime-streams-block-video-ads.html): Rename h2 at line 253 to 'Screenshots from my test browser (not taken on Crunchyroll)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real Crunchyroll proof [A / Proof of Work; effort Med, impact High] (website/solutions/crunchyroll-anime-streams-block-video-ads.html): Record a dated before/after of one Crunchyroll page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/crunchyroll-anime-streams-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/crunchyroll-anime-streams-block-video-ads.html): Line 299: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/crunchyroll-anime-streams-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__crunchyroll-anime-streams-block-video-ads-AT1 (status card heading, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:164`)
- **Before:** Last verified 4 Dec 2026 (v1.4.1 release tests)
- **Final:** Last checked: v1.4.1 release tests, 4 Dec 2026. Not yet tested on a Crunchyroll episode.
- **Iteration note:** R1 removed the suggestion that release tests covered Crunchyroll; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT2 (hero intro, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:176`)
- **Before:** Searching for the best adblocker for Crunchyroll on PC (including legacy Funimation catalog redirects)? Here is how MV3 IMA SDK surrogates and Crunchyroll filter rules prevent ad stalls, and why apps behave differently.
- **Final:** If Crunchyroll's player asks Google's ad service for an ad, Sweepr DeepBlock blocks it and tells the player the ad has finished. That avoids the black screen other blockers can leave. It cannot help in the phone or TV apps.
- **Iteration note:** R1 made the untested ad-free promise depend on Google's ad service; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT3 (answer box h2, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:181`)
- **Before:** How do I block Crunchyroll pre-roll and mid-roll video ads on PC (Chrome/Firefox) without black screens?
- **Final:** Can I block Crunchyroll ads without a black screen?
- **Iteration note:** R1 approved: cut the '(Chrome/Firefox)' and 'pre-roll and mid-roll' clutter from the answer-box question.

### solutions__crunchyroll-anime-streams-block-video-ads-AT4 (answer box paragraph, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:182`)
- **Before:** On desktop browsers, Crunchyroll video ad breaks fail into black screens when an adblocker blocks Google IMA / DoubleClick without returning a clean resume signal. SWEEPR Deepblock v1.4.1 blocks imasdk.googleapis.com (#40) and doubleclick.net (#1) while injecting a MAIN-world window.google.ima surrogate (CONTENT_RESUME_REQUESTED) in deepstealth-main.js so episodes start and resume without hanging, alongside Crunchyroll rules in abp_filter_list.txt.
- **Final:** Yes, in a desktop browser, when the player uses Google's ad service. Many blockers just cut the ad call, so the player waits for an ad that never ends and shows black. Sweepr DeepBlock blocks the call, then tells the player the ad has finished, so the episode starts. I have not yet logged a test on a Crunchyroll episode.
- **Iteration note:** R1 made 'Yes' conditional and added the missing-test disclosure; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT5 (how-it-works bullet (ABP rules), `website/solutions/crunchyroll-anime-streams-block-video-ads.html:194`)
- **Before:** Crunchyroll ABP Filter Definitions: Our maintained extension/rules/abp_filter_list.txt defines Crunchyroll-specific rules (||crunchyroll.com/*/ad_breaks$xmlhttprequest and crunchyroll.com##.erc-ad-banner). Note that extension/manifest.json runs the 36,019 static DNR rules + 100 OTA dynamic rules + DeepStealth/content scripts natively in MV3, whereas abp_filter_list.txt tracks domain filter definitions.
- **Final:** Delete this bullet. The file it cites is never loaded by the extension, so these Crunchyroll rules do not run.
- **Iteration note:** R1 approved deletion of the bullet crediting abp_filter_list.txt, which the extension never loads.

### solutions__crunchyroll-anime-streams-block-video-ads-AT6 (how-it-works bullet, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:195`)
- **Before:** Never stack extensions on Crunchyroll: Running two adblockers or a standalone Crunchyroll script causes player hangs because one extension breaks the other's IMA surrogate callback.
- **Final:** Use one blocker only. Two blockers can fight over the fake 'ad finished' signal and freeze the player.
- **Iteration note:** R1 approved: 'Never stack extensions' jargon cut to an instruction plus its reason.

### solutions__crunchyroll-anime-streams-block-video-ads-AT7 (table row note (Brave/Firefox), `website/solutions/crunchyroll-anime-streams-block-video-ads.html:208`)
- **Before:** Brave / Firefox (Desktop) Yes, strong MV2/Rust & v1.4.1 support Firefox + MV3/uBO remains top community fallback
- **Final:** Same block rules and ad-finished stand-in as Chrome. Use one blocker only.
- **Iteration note:** R1 changed 'works the same' (untested) to say what is actually the same; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT8 (eyebrow pill above h1, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:174`)
- **Before:** v1.4.1 • Crunchyroll Desktop Web Guide
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__crunchyroll-anime-streams-block-video-ads-AT9 (section h2 (how it works), `website/solutions/crunchyroll-anime-streams-block-video-ads.html:187`)
- **Before:** How Crunchyroll Desktop Video Ad Blocking Works in v1.4.1
- **Final:** Ad call blocked, player told the ad has finished
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT10 (amber callout h2, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:217`)
- **Before:** Honest Scope: PC Web Browsers vs Crunchyroll Mobile & TV Apps
- **Final:** The Crunchyroll phone and TV apps are out of reach
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT11 (setup section h2, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:224`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up Crunchyroll with one blocker only
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__crunchyroll-anime-streams-block-video-ads-AT12 (FAQ section h2, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:236`)
- **Before:** Community Questions & Technical Answers
- **Final:** Crunchyroll questions: apps and old Funimation links
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT13 (pill next to FAQ h2, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:237`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__crunchyroll-anime-streams-block-video-ads-AT14 (screenshot section h2, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:253`)
- **Before:** Verified v1.4.1 Screenshots on Desktop Streaming Browsers
- **Final:** Mock-ups and captures (none taken on Crunchyroll)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__crunchyroll-anime-streams-block-video-ads-AT15 (figcaption for slide-2-video-streaming.webp (designed marketing slide), `website/solutions/crunchyroll-anime-streams-block-video-ads.html:262`)
- **Before:** Pre-roll and mid-roll video ad tags blocked cleanly on desktop browsers without black-screen stalls.
- **Final:** Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on Crunchyroll.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__crunchyroll-anime-streams-block-video-ads-AT16 (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide), `website/solutions/crunchyroll-anime-streams-block-video-ads.html:290`)
- **Before:** Automatic Reject All cookie consent dismissal across 160 CMP frameworks with smooth scroll preserved.
- **Final:** Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on Crunchyroll.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__crunchyroll-anime-streams-block-video-ads-AT17 (closing CTA h2, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:298`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Test it on your next Crunchyroll episode
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__crunchyroll-anime-streams-block-video-ads-AT18 (closing CTA paragraph, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:299`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, the ad-finished stand-in runs on Crunchyroll, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__crunchyroll-anime-streams-block-video-ads-AT19 (related links h2, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:308`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Related guides and tools
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__crunchyroll-anime-streams-block-video-ads-AT20 (mobile sticky bar subline, `website/solutions/crunchyroll-anime-streams-block-video-ads.html:380`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.
