# /solutions/anime-streaming-portals-stop-malvertising-popunders audit

- URL: `/solutions/anime-streaming-portals-stop-malvertising-popunders`
- File: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html`
- Grade: **D**  
- Pillars: A C, B D, C C, D C, E C

**Rationale:** Every named mechanism checks out (rules #34-36, #68, #78, #219, #278 and cryptominers #101-118 exist; POPUNDER_TAB_URL_REGEX at background.js:2296), and the pop-under explanation is genuinely useful, but it is written for developers (FKGL 14.3), promises 'Permanently', and uses mock-ups as proof. [Verifier: lowered from C because its slide-4 figure (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:256) claims AI-slop filtering that v1.4.1 does not ship; the six B6/B7 pages with the identical figure (curseforge, fextralife, mangadex, nexus-mods, quora, threads) are D, so a C here was inconsistent]

**Summary:** Accurate and specific, but unreadable for the audience it targets.

## AI tells and rewrites (18)

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT1 (Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:169` (hero intro)
- Before: "Unofficial and ad-supported anime web portals frequently wrap video embeds in invisible click-jacking layers that spawn popunder windows and crypto-miner scripts."
- Draft: "Free anime sites often hide a see-through layer over the play button. Click it and a pop-under ad opens behind your window. Here is how Sweepr DeepBlock stops that, and the crypto miners some of these sites run."
- Round 1: rejected. Critic notes: Good concrete opening. C10: 'Here is how Sweepr DeepBlock stops that, and ...' is a signpost. State the mechanism: 'Sweepr DeepBlock blocks the pop-under ad networks, and closes a pop-under tab from a known ad host the moment it opens. It also blocks 18 known crypto-miner domains.'
  - Revised (round 2 proposal): "Free anime sites often hide a see-through layer over the play button. Click it and a pop-under ad opens behind your window. Sweepr DeepBlock blocks the pop-under ad networks, and closes a pop-under tab from a known ad host the moment it opens. It also blocks 18 known crypto-miner domains."
- Round 2: approved. Critic notes: Approved. R1 swapped the signpost for the mechanism (known-host tab closing, 18 miner domains); R2 approved.
- Final: "Free anime sites often hide a see-through layer over the play button. Click it and a pop-under ad opens behind your window. Sweepr DeepBlock blocks the pop-under ad networks, and closes a pop-under tab from a known ad host the moment it opens. It also blocks 18 known crypto-miner domains."
- Iteration note: R1 swapped the signpost for the mechanism (known-host tab closing, 18 miner domains); R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT2 (Hype adjective) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:174` (answer box h2)
- Before: "How to Stop Malvertising & Pop-Unders on Free Anime Streaming Portals Permanently?"
- Draft: "How do I stop pop-unders on free anime sites?"
- Round 1: approved. Critic notes: Approved: plain question, drops 'Permanently', matches search intent.
- Final: "How do I stop pop-unders on free anime sites?"
- Iteration note: R1 approved: cut 'Permanently' and 'Malvertising' jargon from the answer-box question.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT3 (Feature-not-outcome) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks major popunder and malvertising networks via static DNR rules (popads.net #34, popcash.net #35, propellerads.com #36, exoclick.com #68, adsterra.com #219, clickadu.com #78, adsco.re #278), kills spawned popunder tabs via POPUNDER_TAB_URL_REGEX, and blocks 18 cryptominer domains (#101–#118) while keeping video embeds playable."
- Draft: "It blocks the main pop-under networks (PopAds, PopCash, PropellerAds, ExoClick, Adsterra, Clickadu) before they load. If a pop-under tab still opens, it closes it and brings your video tab back. It also blocks 18 known crypto-miner domains."
- Round 1: rejected. Critic notes: C7: starts with 'It' in an answer box read on its own; open with 'Sweepr DeepBlock'. C6: 'If a pop-under tab still opens, it closes it' overclaims; background.js:2333 closes only tabs whose URL matches its list of pop-under ad hosts, and only in the trial or on Pro. Say 'If a pop-under tab from a known ad host still opens, it closes it and brings your video tab back.' The six network names and 18 miner domains check out (static_ads_and_trackers.json, cryptominers.json).
  - Revised (round 2 proposal): "Sweepr DeepBlock blocks the main pop-under networks (PopAds, PopCash, PropellerAds, ExoClick, Adsterra, Clickadu) before they load. If a pop-under tab from a known ad host still opens, it closes it and brings your video tab back. It also blocks 18 known crypto-miner domains."
- Round 2: approved. Critic notes: Approved. R1 opened with the product name and limited tab closing to known ad hosts; R2 approved.
- Final: "Sweepr DeepBlock blocks the main pop-under networks (PopAds, PopCash, PropellerAds, ExoClick, Adsterra, Clickadu) before they load. If a pop-under tab from a known ad host still opens, it closes it and brings your video tab back. It also blocks 18 known crypto-miner domains."
- Iteration note: R1 opened with the product name and limited tab closing to known ad hosts; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT4 (Feature-not-outcome) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:240` (FAQ answer)
- Before: "That is checkAndClosePopunderTab() in background.js matching the newly spawned URL against POPUNDER_TAB_URL_REGEX, immediately closing the popunder tab and returning focus to your original tab."
- Draft: "That is Sweepr DeepBlock closing a pop-under tab the moment it opens, then sending you back to your video."
- Round 1: rejected. Critic notes: Right tone, but C3: give the reason the tab closed, not just the fact. Suggested: 'The new tab's address matched Sweepr DeepBlock's list of pop-under ad hosts, so it closed the tab and brought your video tab back.' (background.js:2333-2344). This also passes the Competitor Swap; the draft does not.
  - Revised (round 2 proposal): "The new tab's address matched Sweepr DeepBlock's list of pop-under ad hosts, so it closed the tab and brought your video tab back."
- Round 2: approved. Critic notes: Approved. R1 added why the tab closed (URL matched the pop-under host list); R2 approved.
- Final: "The new tab's address matched Sweepr DeepBlock's list of pop-under ad hosts, so it closed the tab and brought your video tab back."
- Iteration note: R1 added why the tab closed (URL matched the pop-under host list); R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT5 (Filler, Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Popunder & Malvertising Shield"
- Draft: "Delete the pill. If a label is needed: "free anime sites guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT6 (Feature-not-outcome) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:180` (section h2 (how it works))
- Before: "How Popunders, Script Locks & Cryptominers Are Neutralized"
- Draft: "What gets blocked on free anime sites"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on free anime sites' is a template slot; it reads the same on every page. Carry a free anime sites detail from the section. Suggested: 'Pop-under networks and miner scripts, blocked before they load'.
  - Revised (round 2 proposal): "Pop-under networks and miner scripts, blocked before they load"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Pop-under networks and miner scripts, blocked before they load"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT7 (Filler) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:211` (amber callout h2)
- Before: "Honest Scope: Desktop Browsers vs Smart TV & Mobile Apps"
- Draft: "What it cannot block on free anime sites"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on free anime sites' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'It cannot block ads in anime TV or phone apps'.
  - Revised (round 2 proposal): "It cannot block ads in anime TV or phone apps"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "It cannot block ads in anime TV or phone apps"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT8 (Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:218` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for free anime sites in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for free anime sites in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to free anime sites. Suggested: 'Set it up, then never click Allow on notification prompts'.
  - Revised (round 2 proposal): "Set it up, then never click Allow on notification prompts"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set it up, then never click Allow on notification prompts"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT9 (Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:230` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about free anime sites"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about free anime sites' works on any page. Give scent for what is answered. Suggested: 'Free anime site questions: playback and flashing tabs'.
  - Revised (round 2 proposal): "Free anime site questions: playback and flashing tabs"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "Free anime site questions: playback and flashing tabs"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT10 (Filler, Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:231` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT11 (Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:247` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on free anime sites)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real free anime sites captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on free anime sites)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on free anime sites)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on free anime sites)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT12 (Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:256` (figcaption for slide-4-scam-shop-search.webp (designed marketing slide))
- Before: "Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."
- Draft: "Design mock-up of the extension, not a capture from free anime sites. My real free anime sites screenshots are coming."
- Round 1: rejected. Critic notes: C6 (BRIEF fact correction): slide-4-scam-shop-search.webp shows AI-slop/scam search filtering and fake-shop warnings. Neither is in v1.4.1 (background.js only stores an unused extraSlopDomains list). Any caption, even 'Design mock-up', still advertises a feature that does not exist. Final must be: 'Delete this figure (image and caption).' Add it to deleteList.
  - Revised (round 2 proposal): "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Round 2: approved. Critic notes: Approved. R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.
- Final: "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Iteration note: R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT13 (Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:277` (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide))
- Before: "Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved."
- Draft: "Design mock-up of the extension, not a capture from free anime sites. My real free anime sites screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real free anime sites screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on free anime sites: Reject All clicked on a cookie banner.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on free anime sites."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on free anime sites."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT14 (Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:284` (figcaption for slide-5-ram-tamer-privacy.webp (designed marketing slide))
- Before: "Total Tab & RAM Tamer snoozing idle tabs alongside 229-parameter URL tracker stripping."
- Draft: "Design mock-up of the extension, not a capture from free anime sites. My real free anime sites screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real free anime sites screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on free anime sites: idle tabs put to sleep after 10 minutes.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on free anime sites."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on free anime sites."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT15 (Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:292` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on free anime sites free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on free anime sites free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. It also says 'free' twice ('free anime sites free for 7 days'). Let the button carry the trial and make the heading the free anime sites payoff. Suggested: 'Watch free anime without pop-under tabs'.
  - Revised (round 2 proposal): "Stop pop-unders from known ad hosts on free anime sites"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Stop pop-unders from known ad hosts on free anime sites"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT16 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:293` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the free anime sites payoff, e.g. 'For 7 days, pop-under tab closing and every other Pro feature are yours, with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, pop-under tab closing and every other Pro feature are yours, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, pop-under tab closing and every other Pro feature are yours, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT17 (Filler, Swap Test fail) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:302` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Guides for other sites'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Guides for other sites"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Guides for other sites"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT18 (Hedged/neutral) [final]
- Location: `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:404` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- Screen recording on a test page that fires a pop-under: tab opens and closes within a second, focus returns; dated
- Dated free anime sites before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:247, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real free anime sites page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 14.27 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:175 and bullets website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:175), 'how it works' bullets (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:184+) and the table (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:196+). The closing CTA paragraph website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:293 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:180 'How Popunders, Script Locks & Cryptominers Are Neutralized'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on free anime sites'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Cognitive Load** (Fail): Mobile page is 8343px tall with 82 text elements; the answer to 'will it work on free anime sites?' is buried in rule IDs at website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:247 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not free anime sites); none of the images were captured on free anime sites. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:247 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:248) leads to site-wide benchmarks, not free anime sites. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:296; nothing follows the answer box (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__anime-streaming-portals-stop-malvertising-popunders.json mobile tapUnder44=2 tapUnder24=3; samples ['/download 82x20', 'Fake Robot Captcha Guide 204x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (12 lines over 90ch) in the answer box and section prose (render/solutions__anime-streaming-portals-stop-malvertising-popunders.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__anime-streaming-portals-stop-malvertising-popunders.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:404 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on free anime sites: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:247 image section uses generic assets only). Fix: Add a dated free anime sites before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:293). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:168 vs website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:301-371 related grid of 14 cards: cut to 4 (manga readers, Webtoon, crypto miners, malvertising guide)
- website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:231 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/anime-streaming-portals-stop-malvertising-popunders.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (253, 274, 281): marketing mock-ups presented as verification
- website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:293 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html): Rename h2 at line 247 to 'Screenshots from my test browser (not taken on free anime sites)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real free anime sites proof [A / Proof of Work; effort Med, impact High] (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html): Record a dated before/after of one free anime sites page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html): Line 293: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT1 (hero intro, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:169`)
- **Before:** Unofficial and ad-supported anime web portals frequently wrap video embeds in invisible click-jacking layers that spawn popunder windows and crypto-miner scripts.
- **Final:** Free anime sites often hide a see-through layer over the play button. Click it and a pop-under ad opens behind your window. Sweepr DeepBlock blocks the pop-under ad networks, and closes a pop-under tab from a known ad host the moment it opens. It also blocks 18 known crypto-miner domains.
- **Iteration note:** R1 swapped the signpost for the mechanism (known-host tab closing, 18 miner domains); R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT2 (answer box h2, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:174`)
- **Before:** How to Stop Malvertising & Pop-Unders on Free Anime Streaming Portals Permanently?
- **Final:** How do I stop pop-unders on free anime sites?
- **Iteration note:** R1 approved: cut 'Permanently' and 'Malvertising' jargon from the answer-box question.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT3 (answer box paragraph, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks major popunder and malvertising networks via static DNR rules (popads.net #34, popcash.net #35, propellerads.com #36, exoclick.com #68, adsterra.com #219, clickadu.com #78, adsco.re #278), kills spawned popunder tabs via POPUNDER_TAB_URL_REGEX, and blocks 18 cryptominer domains (#101–#118) while keeping video embeds playable.
- **Final:** Sweepr DeepBlock blocks the main pop-under networks (PopAds, PopCash, PropellerAds, ExoClick, Adsterra, Clickadu) before they load. If a pop-under tab from a known ad host still opens, it closes it and brings your video tab back. It also blocks 18 known crypto-miner domains.
- **Iteration note:** R1 opened with the product name and limited tab closing to known ad hosts; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT4 (FAQ answer, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:240`)
- **Before:** That is checkAndClosePopunderTab() in background.js matching the newly spawned URL against POPUNDER_TAB_URL_REGEX, immediately closing the popunder tab and returning focus to your original tab.
- **Final:** The new tab's address matched Sweepr DeepBlock's list of pop-under ad hosts, so it closed the tab and brought your video tab back.
- **Iteration note:** R1 added why the tab closed (URL matched the pop-under host list); R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT5 (eyebrow pill above h1, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:167`)
- **Before:** v1.4.1 • Popunder & Malvertising Shield
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT6 (section h2 (how it works), `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:180`)
- **Before:** How Popunders, Script Locks & Cryptominers Are Neutralized
- **Final:** Pop-under networks and miner scripts, blocked before they load
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT7 (amber callout h2, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:211`)
- **Before:** Honest Scope: Desktop Browsers vs Smart TV & Mobile Apps
- **Final:** It cannot block ads in anime TV or phone apps
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT8 (setup section h2, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:218`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set it up, then never click Allow on notification prompts
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT9 (FAQ section h2, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:230`)
- **Before:** Community Questions & Technical Answers
- **Final:** Free anime site questions: playback and flashing tabs
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT10 (pill next to FAQ h2, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:231`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT11 (screenshot section h2, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:247`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on free anime sites)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT12 (figcaption for slide-4-scam-shop-search.webp (designed marketing slide), `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:256`)
- **Before:** Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows.
- **Final:** [DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have.
- **Iteration note:** R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT13 (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide), `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:277`)
- **Before:** Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved.
- **Final:** Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on free anime sites.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT14 (figcaption for slide-5-ram-tamer-privacy.webp (designed marketing slide), `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:284`)
- **Before:** Total Tab & RAM Tamer snoozing idle tabs alongside 229-parameter URL tracker stripping.
- **Final:** Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on free anime sites.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT15 (closing CTA h2, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:292`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Stop pop-unders from known ad hosts on free anime sites
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT16 (closing CTA paragraph, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:293`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, pop-under tab closing and every other Pro feature are yours, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT17 (related links h2, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:302`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Guides for other sites
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__anime-streaming-portals-stop-malvertising-popunders-AT18 (mobile sticky bar subline, `website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:404`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because its slide-4 figure (website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:256) claims AI-slop filtering that v1.4.1 does not ship; the six B6/B7 pages with the identical figure (curseforge, fextralife, mangadex, nexus-mods, quora, threads) are D, so a C here was inconsistent
- Added privacy/pricing finding: False feature claim: the slide-4 figure says the product filters AI slop ("Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."; alt "filtering AI slop and malvertising search clutter"). v1.4.1 has no AI-slop or scam filtering. Evidence: website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:254 (alt), website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:256 (figcaption); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the whole <figure> at website/solutions/anime-streaming-portals-stop-malvertising-popunders.html:251-257. Do not re-caption it: the slide itself advertises the unshipped feature.
- Added action (P0) **Delete the AI-slop figure**: Remove lines 251-257 (<figure> with slide-4-scam-shop-search.png and its "AI slop" caption).
- Pillar grades now: A C, B D, C C, D C, E D
