# /solutions/curseforge-gaming-mods-stop-malvertising-popunders audit

- URL: `/solutions/curseforge-gaming-mods-stop-malvertising-popunders`
- File: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Claims to block Playwire (:169, :175, meta description) but no rule anywhere in extension/rules mentions playwire; FAQ 1 is about Fandom and Indie Wiki Buddy. The download-timer FAQ (:238-239) and Overwolf scope note are useful and specific.

**Summary:** One false network claim and a copied FAQ around some genuinely useful CurseForge detail.

## AI tells and rewrites (19)

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT1 (Feature-not-outcome) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:169` (hero intro)
- Before: "Building a Minecraft, WoW, or Sims modpack on CurseForge.com means opening 30+ dependency tabs weighed down by Venatus/Playwire auctions and sticky floating video players."
- Draft: "Building a modpack on CurseForge means 30 or more dependency tabs, each with banner auctions and a floating video. Here is how to clear them and keep your PC responsive."
- Round 1: rejected. Critic notes: C6: 'means 30 or more dependency tabs' is a made-up figure stated as fact. C3: 'keep your PC responsive' is an outcome with no mechanism. C10: 'Here is how' is a signpost. Suggested: 'A CurseForge modpack can mean dozens of open dependency tabs, each running banner auctions and a floating video. Sweepr DeepBlock blocks the auctions and sleeps tabs you have not used for 10 minutes.'
  - Revised (round 2 proposal): "A CurseForge modpack can mean dozens of open dependency tabs, each running banner auctions and a floating video. Sweepr DeepBlock blocks the auctions and sleeps tabs you have not used for 10 minutes."
- Round 2: approved. Critic notes: Approved. R1 cut the made-up '30 or more' and the signpost and added the 10-minute mechanism; R2 approved.
- Final: "A CurseForge modpack can mean dozens of open dependency tabs, each running banner auctions and a floating video. Sweepr DeepBlock blocks the auctions and sleeps tabs you have not used for 10 minutes."
- Iteration note: R1 cut the made-up '30 or more' and the signpost and added the 10-minute mechanism; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT2 (Hype adjective) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:174` (answer box h2)
- Before: "How to Stop Malvertising & Pop-Unders on CurseForge & Gaming Mod Directories Permanently?"
- Draft: "How do I stop ads and pop-unders on CurseForge?"
- Round 1: approved. Critic notes: Approved: plain, keeps the slug's pop-under keyword, drops 'Permanently'.
- Final: "How do I stop ads and pop-unders on CurseForge?"
- Iteration note: R1 approved: cut 'Permanently' and 'Malvertising' from the answer-box question.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT3 (Feature-not-outcome) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks CurseForge's programmatic ad stack, covering Venatus/Playwire/SSPs (#1–#3, #13–#31, #168 pub.network, #185 kargo.com) and popunder networks (#34–#36), collapses sticky #div-gpt-ad video boxes via UNIVERSAL_AD_COSMETIC_CSS, and hibernates idle mod tabs via autoRamTamer (Alt+Shift+Z)."
- Draft: "Sweepr DeepBlock blocks the main ad auction networks and known pop-under networks before they load, and hides the sticky video box. Press Alt+Shift+Z to put your open mod tabs to sleep."
- Round 1: rejected. Critic notes: C3/C2: 'the main ad auction networks' is vague and passes for uBlock Origin Lite; name two that are in the rules (pub.network and Kargo, static_ads_and_trackers.json). C6: Alt+Shift+Z sleeps every inactive tab, not just 'your open mod tabs', and never the tab you are on. Say 'Press Alt+Shift+Z to sleep every tab except the one you are on.'
  - Revised (round 2 proposal): "Sweepr DeepBlock blocks ad auction networks such as pub.network and Kargo, and known pop-under networks, before they load. It hides the sticky video box. Press Alt+Shift+Z to sleep every tab except the one you are on."
- Round 2: approved. Critic notes: Approved. R1 named pub.network and Kargo and fixed what Alt+Shift+Z sleeps; R2 approved.
- Final: "Sweepr DeepBlock blocks ad auction networks such as pub.network and Kargo, and known pop-under networks, before they load. It hides the sticky video box. Press Alt+Shift+Z to sleep every tab except the one you are on."
- Iteration note: R1 named pub.network and Kargo and fixed what Alt+Shift+Z sleeps; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT4 (Hype adjective) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:222` (setup step)
- Before: "Enable Auto-Hibernate Idle Tabs: Turn on Auto-Hibernate Idle Tabs in Settings so browsing 25 mod pages never freezes your system RAM."
- Draft: "Turn on Auto-Hibernate Idle Tabs in Settings. Tabs you have not used for 10 minutes go to sleep."
- Round 1: rejected. Critic notes: C6: the toggle is in the popup (popup.html:1083), not 'Settings', and it already starts on in the trial (background.js:992). Telling people to 'turn on' a switch that is on causes them to switch it off. Suggested: 'Check Auto-Hibernate Idle Tabs is on in the popup. It starts on in the trial. Tabs you have not used for 10 minutes then sleep.'
  - Revised (round 2 proposal): "Check Auto-Hibernate Idle Tabs is on in the popup. It starts on in the trial. Tabs you have not used for 10 minutes then sleep."
- Round 2: approved. Critic notes: Approved. R1 moved the toggle to the popup and noted it starts on in the trial; R2 approved.
- Final: "Check Auto-Hibernate Idle Tabs is on in the popup. It starts on in the trial. Tabs you have not used for 10 minutes then sleep."
- Iteration note: R1 moved the toggle to the popup and noted it starts on in the trial; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT5 (Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:234` (FAQ question)
- Before: "How do MV3 cosmetic rules and Tab RAM Tamer tame Fandom/mod-hub tabs, and when should users also pair Indie Wiki Buddy?"
- Draft: "Will mod downloads still work?"
- Round 1: approved. Critic notes: Approved: the reader's real worry on a mod site.
- Final: "Will mod downloads still work?"
- Iteration note: R1 approved: replaced a Fandom/Indie Wiki Buddy question that was off-topic.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT6 (Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:235` (FAQ answer)
- Before: "Static DNR rules prevent heavy ad-auction scripts from executing across open tabs, and chrome.tabs.discard() frees memory on idle dependency tabs. For game wikis (Fandom/Fextralife), pairing Indie Wiki Buddy also redirects searches to lighter independent wikis."
- Draft: "Yes. Only the ads around the download are blocked. The download itself comes from CurseForge."
- Round 1: approved. Critic notes: Approved: short, true, gives the reason.
- Final: "Yes. Only the ads around the download are blocked. The download itself comes from CurseForge."
- Iteration note: R1 approved: cut the off-topic Indie Wiki Buddy answer for a direct one about downloads.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT7 (Filler, Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • CurseForge Web & Mod Hub Shield"
- Draft: "Delete the pill. If a label is needed: "CurseForge guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT8 (Feature-not-outcome) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:180` (section h2 (how it works))
- Before: "Mod Hub Ad Auctions & Multi-Tab Modpack RAM Control"
- Draft: "What gets blocked on CurseForge"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on CurseForge' is a template slot; it reads the same on every page. Carry a CurseForge detail from the section. Suggested: 'Banner auctions and the floating video, blocked'.
  - Revised (round 2 proposal): "Banner auctions and the floating video, blocked"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Banner auctions and the floating video, blocked"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT9 (Filler) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:210` (amber callout h2)
- Before: "Honest Scope: CurseForge.com Browser vs Overwolf Desktop App"
- Draft: "What it cannot block on CurseForge"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on CurseForge' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'The CurseForge desktop app is out of reach'.
  - Revised (round 2 proposal): "The CurseForge desktop app is out of reach"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "The CurseForge desktop app is out of reach"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT10 (Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for CurseForge in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for CurseForge in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to CurseForge. Suggested: 'Set up for CurseForge, then let mod tabs sleep'.
  - Revised (round 2 proposal): "Set up for CurseForge, then let mod tabs sleep"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up for CurseForge, then let mod tabs sleep"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT11 (Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about CurseForge"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about CurseForge' works on any page. Give scent for what is answered. Suggested: 'CurseForge questions: downloads and the 5-second timer'.
  - Revised (round 2 proposal): "CurseForge questions: downloads and the 5-second timer"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "CurseForge questions: downloads and the 5-second timer"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT12 (Filler, Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT13 (Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:246` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on CurseForge)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real CurseForge captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on CurseForge)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on CurseForge)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on CurseForge)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT14 (Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:255` (figcaption for slide-4-scam-shop-search.webp (designed marketing slide))
- Before: "Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."
- Draft: "Design mock-up of the extension, not a capture from CurseForge. My real CurseForge screenshots are coming."
- Round 1: rejected. Critic notes: C6 (BRIEF fact correction): slide-4-scam-shop-search.webp shows AI-slop/scam search filtering and fake-shop warnings. Neither is in v1.4.1 (background.js only stores an unused extraSlopDomains list). Any caption, even 'Design mock-up', still advertises a feature that does not exist. Final must be: 'Delete this figure (image and caption).' Add it to deleteList.
  - Revised (round 2 proposal): "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Round 2: approved. Critic notes: Approved. R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.
- Final: "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Iteration note: R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT15 (Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:276` (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide))
- Before: "Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved."
- Draft: "Design mock-up of the extension, not a capture from CurseForge. My real CurseForge screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real CurseForge screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on CurseForge: Reject All clicked on a cookie banner.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on CurseForge."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on CurseForge."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT16 (Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:284` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on CurseForge free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on CurseForge free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the CurseForge payoff. Suggested: 'Build your next modpack without ad-heavy tabs'.
  - Revised (round 2 proposal): "Build your next modpack without ad-heavy tabs"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Build your next modpack without ad-heavy tabs"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT17 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:285` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the CurseForge payoff, e.g. 'For 7 days, ad blocking and tab sleeping run on CurseForge, with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, ad blocking and tab sleeping run on your CurseForge tabs, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, ad blocking and tab sleeping run on your CurseForge tabs, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT18 (Filler, Swap Test fail) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:294` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Related guides and comparisons'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Related guides and comparisons"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Related guides and comparisons"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT19 (Hedged/neutral) [final]
- Location: `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:346` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- DevTools capture of a curseforge.com mod page showing which ad domains load and which are blocked
- Dated CurseForge before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real CurseForge page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 13 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:175 and bullets website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:175), 'how it works' bullets (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:184+) and the table (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:195+). The closing CTA paragraph website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:285 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:180 'Mod Hub Ad Auctions & Multi-Tab Modpack RAM Control'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on CurseForge'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Cognitive Load** (Fail): Mobile page is 6734px tall with 79 text elements; the answer to 'will it work on CurseForge?' is buried in rule IDs at website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not CurseForge); none of the images were captured on CurseForge. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:247) leads to site-wide benchmarks, not CurseForge. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:288; nothing follows the answer box (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__curseforge-gaming-mods-stop-malvertising-popunders.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (10 lines over 90ch) in the answer box and section prose (render/solutions__curseforge-gaming-mods-stop-malvertising-popunders.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__curseforge-gaming-mods-stop-malvertising-popunders.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Names an ad network the extension does not block (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:169, :175 and meta description 'Block Venatus, Playwire'; grep -l playwire extension/rules/*.json = none). Fix: Remove 'Playwire' or add a rule for its domains first.
- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on CurseForge: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:246 image section uses generic assets only). Fix: Add a dated CurseForge before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:285). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:168 vs website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (252, 273): marketing mock-ups presented as verification
- website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:285 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `SEO-solutions__curseforge-gaming-mods-stop-malvertising-popunders`: Meta description: remove 'Playwire'. Why: Claims a network with no blocking rule
- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Remove the Playwire claim [A / Error Prevention; effort Low, impact Med] (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html): Edit :169, :175, :200 and meta description (tribunal for meta).
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on CurseForge)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real CurseForge proof [A / Proof of Work; effort Med, impact High] (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html): Record a dated before/after of one CurseForge page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html): Line 285: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT1 (hero intro, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:169`)
- **Before:** Building a Minecraft, WoW, or Sims modpack on CurseForge.com means opening 30+ dependency tabs weighed down by Venatus/Playwire auctions and sticky floating video players.
- **Final:** A CurseForge modpack can mean dozens of open dependency tabs, each running banner auctions and a floating video. Sweepr DeepBlock blocks the auctions and sleeps tabs you have not used for 10 minutes.
- **Iteration note:** R1 cut the made-up '30 or more' and the signpost and added the 10-minute mechanism; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT2 (answer box h2, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:174`)
- **Before:** How to Stop Malvertising & Pop-Unders on CurseForge & Gaming Mod Directories Permanently?
- **Final:** How do I stop ads and pop-unders on CurseForge?
- **Iteration note:** R1 approved: cut 'Permanently' and 'Malvertising' from the answer-box question.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT3 (answer box paragraph, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks CurseForge's programmatic ad stack, covering Venatus/Playwire/SSPs (#1–#3, #13–#31, #168 pub.network, #185 kargo.com) and popunder networks (#34–#36), collapses sticky #div-gpt-ad video boxes via UNIVERSAL_AD_COSMETIC_CSS, and hibernates idle mod tabs via autoRamTamer (Alt+Shift+Z).
- **Final:** Sweepr DeepBlock blocks ad auction networks such as pub.network and Kargo, and known pop-under networks, before they load. It hides the sticky video box. Press Alt+Shift+Z to sleep every tab except the one you are on.
- **Iteration note:** R1 named pub.network and Kargo and fixed what Alt+Shift+Z sleeps; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT4 (setup step, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:222`)
- **Before:** Enable Auto-Hibernate Idle Tabs: Turn on Auto-Hibernate Idle Tabs in Settings so browsing 25 mod pages never freezes your system RAM.
- **Final:** Check Auto-Hibernate Idle Tabs is on in the popup. It starts on in the trial. Tabs you have not used for 10 minutes then sleep.
- **Iteration note:** R1 moved the toggle to the popup and noted it starts on in the trial; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT5 (FAQ question, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:234`)
- **Before:** How do MV3 cosmetic rules and Tab RAM Tamer tame Fandom/mod-hub tabs, and when should users also pair Indie Wiki Buddy?
- **Final:** Will mod downloads still work?
- **Iteration note:** R1 approved: replaced a Fandom/Indie Wiki Buddy question that was off-topic.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT6 (FAQ answer, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:235`)
- **Before:** Static DNR rules prevent heavy ad-auction scripts from executing across open tabs, and chrome.tabs.discard() frees memory on idle dependency tabs. For game wikis (Fandom/Fextralife), pairing Indie Wiki Buddy also redirects searches to lighter independent wikis.
- **Final:** Yes. Only the ads around the download are blocked. The download itself comes from CurseForge.
- **Iteration note:** R1 approved: cut the off-topic Indie Wiki Buddy answer for a direct one about downloads.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT7 (eyebrow pill above h1, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:167`)
- **Before:** v1.4.1 • CurseForge Web & Mod Hub Shield
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT8 (section h2 (how it works), `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:180`)
- **Before:** Mod Hub Ad Auctions & Multi-Tab Modpack RAM Control
- **Final:** Banner auctions and the floating video, blocked
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT9 (amber callout h2, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:210`)
- **Before:** Honest Scope: CurseForge.com Browser vs Overwolf Desktop App
- **Final:** The CurseForge desktop app is out of reach
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT10 (setup section h2, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:217`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up for CurseForge, then let mod tabs sleep
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT11 (FAQ section h2, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:229`)
- **Before:** Community Questions & Technical Answers
- **Final:** CurseForge questions: downloads and the 5-second timer
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT12 (pill next to FAQ h2, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:230`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT13 (screenshot section h2, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:246`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on CurseForge)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT14 (figcaption for slide-4-scam-shop-search.webp (designed marketing slide), `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:255`)
- **Before:** Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows.
- **Final:** [DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have.
- **Iteration note:** R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT15 (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide), `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:276`)
- **Before:** Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved.
- **Final:** Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on CurseForge.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT16 (closing CTA h2, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:284`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Build your next modpack without ad-heavy tabs
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT17 (closing CTA paragraph, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:285`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, ad blocking and tab sleeping run on your CurseForge tabs, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT18 (related links h2, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:294`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Related guides and comparisons
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__curseforge-gaming-mods-stop-malvertising-popunders-AT19 (mobile sticky bar subline, `website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:346`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Added privacy/pricing finding: False feature claim: the slide-4 figure says the product filters AI slop ("Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."; alt "filtering AI slop and malvertising search clutter"). v1.4.1 has no AI-slop or scam filtering. Evidence: website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:253 (alt), website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:255 (figcaption); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the whole <figure> at website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html:250-256. Do not re-caption it: the slide itself advertises the unshipped feature.
- Added action (P0) **Delete the AI-slop figure**: Remove lines 250-256 (<figure> with slide-4-scam-shop-search.png and its "AI slop" caption).
