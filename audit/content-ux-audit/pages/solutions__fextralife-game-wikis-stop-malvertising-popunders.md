# /solutions/fextralife-game-wikis-stop-malvertising-popunders audit

- URL: `/solutions/fextralife-game-wikis-stop-malvertising-popunders`
- File: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html`
- Grade: **D**  
- Pillars: A C, B D, C C, D D, E C

**Rationale:** Names real games and the Twitch embed, which is site-specific, but twice promises a zap that is 'domain-wide on fextralife.com' / 'permanent' (:187, :212) when the zapper saves per exact hostname and each game wiki is a subdomain. The answer h2 says pop-unders while the h1 says embeds; FAQ 1 is about Fandom and mod hubs.

**Summary:** Specific subject, wrong instruction on how the zap persists.

## AI tells and rewrites (19)

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT1 (Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:174` (answer box h2)
- Before: "How to Stop Malvertising & Pop-Unders on Fextralife RPG & Gaming Wikis Permanently?"
- Draft: "How do I hide the Twitch player and ads on Fextralife?"
- Round 1: approved. Critic notes: Pass: names the two things readers want gone on this site; Site Swap passes (the Twitch embed is Fextralife's signature). The 'pop-unders' keyword is still in the h1/slug.
- Final: "How do I hide the Twitch player and ads on Fextralife?"
- Iteration note: R1 pass: swapped 'Permanently' hype for the reader's real question about the Twitch box.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT2 (Feature-not-outcome) [revise]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks Fextralife's third-party Prebid/GPT/SSP networks (#1–#3, #13–#31, #168 pub.network) and imasdk.googleapis.com (#40), collapses standard ad slots via UNIVERSAL_AD_COSMETIC_CSS, lets you remove the embedded Twitch player container persistently with Hide Element (Element Zapper), and hibernates idle quest tabs via Alt+Shift+Z."
- Draft: "Sweepr DeepBlock blocks the ad auction networks and Google's video ad server before they load. The Twitch player is part of the page, so right-click it once and choose Hide distracting element. It stays hidden on that wiki. Press Alt+Shift+Z to put idle guide tabs to sleep."
- Round 1: rejected. Critic notes: Test before shipping: the Twitch player is a cross-origin iframe and the content script runs in all frames (manifest.json:121). A click inside the video lands in the Twitch frame, so the hide is saved for player.twitch.tv, not the wiki, and the empty frame stays. Tell the reader to click the box's edge or title bar, not the video, and confirm on a live wiki. Also: 'The Twitch player is part of the page' is loose: the site embeds it, so network rules leave it alone. The menu item only starts zapper mode (background.js:2120, 2447-2450); the hide happens when you then click the box (deepblock-content.js:585-617). Element Zapper is Pro-gated (background.js:2448 checks proActive). C3: 'the ad auction networks' is vague; name one or two (Google, pub.network).
  - Revised (round 2 proposal): "Sweepr DeepBlock blocks ad servers such as Google's and pub.network's, and Google's video ad server, before they load. Fextralife embeds the Twitch player, so network rules leave it alone. To hide it, right-click, choose Hide distracting element on this page, then click the box's edge, not the video. Press Alt+Shift+Z to sleep idle guide tabs."
- Round 2: rejected. Critic notes: R2 rejected: C10, 'ad servers such as Google's and pub.network's, and Google's video ad server' repeats Google; write 'Sweepr DeepBlock blocks Google's and pub.network's ad and video servers before they load.' 'right-click, choose' has no object: write 'right-click the Twitch box's edge, choose Hide distracting element on this page, then click the edge again'. Add '(a Pro feature)' as on the other pages. At about 60 words, cut where you can.
  - Revised (round 3 proposal): "Sweepr DeepBlock blocks Google's and pub.network's ad and video servers before they load. Fextralife embeds the Twitch player, so network rules leave it alone. To hide it (a Pro feature), right-click the Twitch box's edge, choose Hide distracting element on this page, then click the edge again. Press Alt+Shift+Z to sleep idle guide tabs."
- Final: pending Editorial Critic

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT3 (Hedged/neutral) [revise]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:187` (how-it-works bullet)
- Before: "Element Zapper for the embedded Twitch box: Because the Twitch player widget is embedded via first-party iframe markup on Fextralife, right-click the player container and choose Hide distracting element on this page to save a domain-wide selector on fextralife.com."
- Draft: "Twitch box: right-click it and choose Hide distracting element. It is saved for that wiki's address only, so repeat it once on each game's wiki."
- Round 1: rejected. Critic notes: Test before shipping: the Twitch player is a cross-origin iframe and the content script runs in all frames (manifest.json:121). A click inside the video lands in the Twitch frame, so the hide is saved for player.twitch.tv, not the wiki, and the empty frame stays. Tell the reader to click the box's edge or title bar, not the video, and confirm on a live wiki. The menu item only starts zapper mode (background.js:2120, 2447-2450); the hide happens when you then click the box (deepblock-content.js:585-617). Element Zapper is Pro-gated (background.js:2448 checks proActive). Keep 'saved for that wiki's address only, so repeat it once on each game's wiki' only if the test confirms it.
  - Revised (round 2 proposal): "Twitch box (a Pro feature): right-click, choose Hide distracting element on this page, then click the box's edge, not the video. A click inside the video saves the hide for player.twitch.tv instead of the wiki. Hides are saved per wiki address, so repeat this on each game's wiki."
- Round 2: rejected. Critic notes: R2 rejected: 'right-click, choose' has no object; write 'right-click the box's edge'. C8: 'saves the hide for player.twitch.tv instead of the wiki' is accurate but heavy; plainer: 'A click on the video itself hides the wrong thing.' Keep the per-wiki sentence.
  - Revised (round 3 proposal): "Twitch box (a Pro feature): right-click the box's edge, choose Hide distracting element on this page, then click the edge again. A click on the video itself hides the wrong thing. Hides are saved per wiki address, so repeat this on each game's wiki."
- Final: pending Editorial Critic

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT4 (Hedged/neutral) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:212` (limits paragraph)
- Before: "Network DNR rules block third-party ad exchanges automatically, whereas Fextralife's embedded Twitch stream frame loads as a widget inside the page, use Hide Element once on fextralife.com to remove that container permanently, and consider Indie Wiki Buddy where independent RPG wikis exist."
- Draft: "Ad networks are blocked for you. The Twitch box is part of the page, so hide it once on each game's wiki. Indie Wiki Buddy can send you to independent wikis where they exist."
- Round 1: rejected. Critic notes: Competitor Swap fail: 'Ad networks are blocked for you' fits any blocker. Name the mechanism: 'Sweepr DeepBlock blocks Google's and pub.network's ad servers before they load.' 'part of the page': see AT2. Keep 'hide it once on each game's wiki': the zapper saves per hostname.
  - Revised (round 2 proposal): "Sweepr DeepBlock blocks Google's and pub.network's ad servers before they load. Fextralife embeds the Twitch box itself, so you hide it once on each game's wiki. Indie Wiki Buddy can send you to independent wikis where they exist."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Sweepr DeepBlock blocks Google's and pub.network's ad servers before they load. Fextralife embeds the Twitch box itself, so you hide it once on each game's wiki. Indie Wiki Buddy can send you to independent wikis where they exist."
- Iteration note: R1 caught a swappable 'ad networks are blocked'; R2 names Google and pub.network.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT5 (Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:234` (FAQ question)
- Before: "How do MV3 cosmetic rules and Tab RAM Tamer tame Fandom/mod-hub tabs, and when should users also pair Indie Wiki Buddy?"
- Draft: "Do I need to hide the stream on every Fextralife wiki?"
- Round 1: approved. Critic notes: Pass: names the real friction (one hide per wiki); passes both swap tests; under 60 characters.
- Final: "Do I need to hide the stream on every Fextralife wiki?"
- Iteration note: R1 pass: swapped a Fandom/mod-hub jargon question for the Fextralife-specific one.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT6 (Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:235` (FAQ answer)
- Before: "DNR blocking stops heavy RTB ad scripts, Element Zapper hides the embedded video container, and chrome.tabs.discard() suspends idle tabs. Pair Indie Wiki Buddy if you prefer automatic redirects to independent community wikis."
- Draft: "Yes, once per wiki. Each game has its own address, such as eldenring.wiki.fextralife.com, and hidden items are saved per address."
- Round 1: approved. Critic notes: Pass: 'Yes, once per wiki' front-loaded; matches the code (zapper key = location.hostname without www, deepblock-content.js:434); concrete example host. Depends on AT2/AT3 telling the reader to click the box edge, not the video.
- Final: "Yes, once per wiki. Each game has its own address, such as eldenring.wiki.fextralife.com, and hidden items are saved per address."
- Iteration note: R1 pass: replaced a generic three-feature answer with the per-address fact from the code.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT7 (Filler, Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Fextralife Embed & Pop-Under Shield"
- Draft: "Delete the pill. If a label is needed: "Fextralife guide""
- Round 1: rejected. Critic notes: C10/C4: the draft offers two outcomes ('Delete the pill' or a fallback label), so the builder must choose. Commit to one: 'Delete the pill.' The version string and 'Shield' add nothing the h1 does not already say. Drop the fallback.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: R2 pass: one clear action. Final normalised to the [DELETE] form.
- Final: "[DELETE] Eyebrow pill repeats the h1 and adds a version string."
- Iteration note: R1 caught a two-option instruction; R2 committed to deleting the pill.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT8 (Feature-not-outcome) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:180` (section h2 (how it works))
- Before: "Clearing Fextralife Ad Auctions & Embedded Stream Containers"
- Draft: "What gets blocked on Fextralife"
- Round 1: rejected. Critic notes: Site Swap fail: swap the site name and the heading still works. It also drops the mechanism the before named. Name what happens on this site: e.g. 'Fextralife: ad auctions blocked, the Twitch box hidden by you'.
  - Revised (round 2 proposal): "Fextralife: ad auctions blocked, the Twitch box hidden by you"
- Round 2: approved. Critic notes: R2 pass: site-specific result with its mechanism; under 70 characters.
- Final: "Fextralife: ad auctions blocked, the Twitch box hidden by you"
- Iteration note: R1 caught a site-swappable heading; R2 names the on-site result.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT9 (Filler) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:210` (amber callout h2)
- Before: "Honest Limitation: First-Party Twitch Embeds Need Element Zapper"
- Draft: "What it cannot block on Fextralife"
- Round 1: rejected. Critic notes: The draft misstates the limit: the Twitch box can be hidden, it just is not blocked by network rules. 'What it cannot block' is also a Site Swap fail. Suggest 'The Twitch box needs one hide per wiki'.
  - Revised (round 2 proposal): "The Twitch box needs one hide per wiki"
- Round 2: approved. Critic notes: R2 pass: puts the real limit in the heading.
- Final: "The Twitch box needs one hide per wiki"
- Iteration note: R1 caught a hedge that dropped the named limit; R2 states it.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT10 (Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for Fextralife in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for X in 3 steps' fits every guide. Front-load the step that is specific to this site: e.g. 'Set up for Fextralife, then hide the Twitch box'.
  - Revised (round 2 proposal): "Set up for Fextralife, then hide the Twitch box"
- Round 2: approved. Critic notes: R2 pass: front-loads the site-specific step.
- Final: "Set up for Fextralife, then hide the Twitch box"
- Iteration note: R1 caught a site-swappable setup heading; R2 front-loads the site-specific step.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT11 (Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about Fextralife"
- Round 1: rejected. Critic notes: Site Swap fail and weak information scent: 'Questions about X' fits any page. Name the questions the section answers: e.g. 'Hiding the Twitch box: your questions'.
  - Revised (round 2 proposal): "Hiding the Twitch box: your questions"
- Round 2: approved. Critic notes: R2 pass: names the questions the section answers.
- Final: "Hiding the Twitch box: your questions"
- Iteration note: R1 caught a site-swappable FAQ heading; R2 names the actual questions.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT12 (Filler, Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Pass: 'Verified Research' claims a test that no artifact on the page backs (C6). Deleting is correct.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 pass: removes an unbacked 'Verified Research' badge.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT13 (Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:246` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on Fextralife)"
- Round 1: rejected. Critic notes: Rule breach: never call marketing mock-ups 'screenshots'. This section mixes store-asset slides (designed mock-ups showing YouTube and a sample news site) with a DevTools capture and a popup capture; 'Screenshots from my test browser' calls the mock-ups screenshots, and 'my test browser' cannot be checked. Rewrite as 'Mock-ups and captures of the extension (none taken on Fextralife)'. Keep it under ~60 characters.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on Fextralife)"
- Round 2: approved. Critic notes: R2 pass: no longer calls mock-ups screenshots; says where they were not taken.
- Final: "Mock-ups and captures (none taken on Fextralife)"
- Iteration note: R1 caught mock-ups labelled as screenshots; R2 labels them as mock-ups and captures.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT14 (Swap Test fail) [revise]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:255` (figcaption for slide-4-scam-shop-search.webp (designed marketing slide))
- Before: "Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."
- Draft: "Design mock-up of the extension, not a capture from Fextralife. My real Fextralife screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: Sweepr DeepBlock stripping tracking tags from a link and hiding a page element. Not taken on Fextralife.' The slide shows link stripping and Hide Element, not AI-slop or scam filtering. Those features are not implemented in v1.4.1, so the caption must not mention them.
  - Revised (round 2 proposal): "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Round 2: rejected. Critic notes: R2 rejected: the stated reason is wrong. slide-4-scam-shop-search (.webp and .png) does not show AI-slop or fake-shop features; it shows the 229-parameter link stripper and Element Zapper, labelled v1.4.0. Deleting the figure is fine, but give the true reason: '[DELETE] Remove this figure (image and caption): the slide-4 mock-up shows link stripping and the zapper, is labelled v1.4.0, and shows nothing about Fextralife.'
  - Revised (round 3 proposal): "[DELETE] Remove this figure (image and caption): the slide-4 mock-up shows link stripping and the zapper, is labelled v1.4.0, and shows nothing about Fextralife."
- Final: pending Editorial Critic

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT15 (Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:276` (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide))
- Before: "Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved."
- Draft: "Design mock-up of the extension, not a capture from Fextralife. My real Fextralife screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on Fextralife.'
  - Revised (round 2 proposal): "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on Fextralife."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on Fextralife."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT16 (Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:284` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on Fextralife free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: the same trial offer appears on all 40 guides, only the name changes. It also repeats the paragraph below ('Every Pro feature is free for 7 days'), C10. Make the h2 the result on this site and leave the offer to the paragraph: e.g. 'Read Fextralife guides without the ad auctions'. Under 60 characters.
  - Revised (round 2 proposal): "Read Fextralife guides without the ad auctions"
- Round 2: approved. Critic notes: R2 pass: names the result on this site and no longer repeats the 7-day offer in the paragraph.
- Final: "Read Fextralife guides without the ad auctions"
- Iteration note: R1 caught a site-swappable CTA that repeated the trial line; R2 names the on-site result.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT17 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:285` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: approved. Critic notes: Pass: every figure matches BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Replaces a rule-count dump the reader cannot act on. Competitor Swap passes on the no-card trial and prices. The site hook belongs in the h2 above, which must not repeat the 7-day offer.
- Final: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Iteration note: R1 pass: swapped a 36,019-rule spec dump for the exact trial and price facts.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT18 (Filler, Swap Test fail) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:294` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: C9 information scent: 'More guides like this' does not say what is behind the links (Fandom, CurseForge, Twitch mid-roll and RAM guides). Name the topics: e.g. 'More game wiki and Twitch guides'.
  - Revised (round 2 proposal): "More game wiki and Twitch guides"
- Round 2: approved. Critic notes: R2 pass: names the linked topics, so the heading has information scent.
- Final: "More game wiki and Twitch guides"
- Iteration note: R1 caught a vague 'more guides' label; R2 names the linked topics.

### solutions__fextralife-game-wikis-stop-malvertising-popunders-AT19 (Hedged/neutral) [final]
- Location: `website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:346` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Pass: pairs with the 'Install Now' button, front-loaded, 5 words, accurate (no card at install). The refund line belongs after purchase, not before install.
- Final: "7 days free. No card."
- Iteration note: R1 pass: swapped a refund line for the no-card trial fact that matters before install.

## Proof of work to add

- Two screenshots of an Elden Ring Fextralife page: stream box visible, then hidden after one zap
- Dated Fextralife before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real Fextralife page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 14.19 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:175 and bullets website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:175), 'how it works' bullets (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:184+) and the table (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:195+). The closing CTA paragraph website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:285 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:180 'Clearing Fextralife Ad Auctions & Embedded Stream Containers'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on Fextralife'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Error Prevention** (Fail): website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:187 'save a domain-wide selector on fextralife.com' and :212 'remove that container permanently'; Element Zapper saves selectors per exact hostname (extension/content/deepblock-content.js:434-438, customMap[currentHost]). Fix: Use the drafts that say 'once per wiki'.
- **Cognitive Load** (Fail): Mobile page is 6796px tall with 79 text elements; the answer to 'will it work on Fextralife?' is buried in rule IDs at website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not Fextralife); none of the images were captured on Fextralife. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:247) leads to site-wide benchmarks, not Fextralife. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:288; nothing follows the answer box (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__fextralife-game-wikis-stop-malvertising-popunders.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (9 lines over 90ch) in the answer box and section prose (render/solutions__fextralife-game-wikis-stop-malvertising-popunders.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__fextralife-game-wikis-stop-malvertising-popunders.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on Fextralife: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:246 image section uses generic assets only). Fix: Add a dated Fextralife before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:285). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:168 vs website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (252, 273): marketing mock-ups presented as verification
- website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:285 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Correct the zap-scope promise [B / Error Prevention; effort Low, impact Med] (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html): Replace :187, :212 and FAQ :234-235 with drafts.
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on Fextralife)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real Fextralife proof [A / Proof of Work; effort Med, impact High] (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html): Record a dated before/after of one Fextralife page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html): Line 285: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

Editorial Critic rounds 1-3. Every item is final: before -> final, with its iteration note.

- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT1** (answer box h2): "How to Stop Malvertising & Pop-Unders on Fextralife RPG & Gaming Wikis Permanently?" -> "How do I hide the Twitch player and ads on Fextralife?"  
  Iteration note: R1 pass: swapped 'Permanently' hype for the reader's real question about the Twitch box.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT2** (answer box paragraph): "SWEEPR Deepblock v1.4.1 blocks Fextralife's third-party Prebid/GPT/SSP networks (#1–#3, #13–#31, #168 pub.network) and imasdk.googleapis.com (#40), collapses standard ad slots via UNIVERSAL_AD_COSMETIC_CSS, lets you remove the embedded Twitch player container persistently with Hide Element (Element Zapper), and hibernates idle quest tabs via Alt+Shift+Z." -> "Sweepr DeepBlock blocks Google's and pub.network's ad and video servers before they load. Fextralife embeds the Twitch player, so network rules leave it alone. To hide it (a Pro feature), right-click the Twitch box's edge, choose Hide distracting element on this page, then click the edge again. Press Alt+Shift+Z to sleep idle guide tabs."  
  Iteration note: R1 caught the iframe trap and the missing click step; R2 left Google repeated and the right-click without an object; R3 fixed both.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT3** (how-it-works bullet): "Element Zapper for the embedded Twitch box: Because the Twitch player widget is embedded via first-party iframe markup on Fextralife, right-click the player container and choose Hide distracting element on this page to save a domain-wide selector on fextralife.com." -> "Twitch box (a Pro feature): right-click the box's edge, choose Hide distracting element on this page, then click the edge again. A click on the video itself hides the wrong thing. Hides are saved per wiki address, so repeat this on each game's wiki."  
  Iteration note: R1 caught the iframe trap; R2 added the missing object and plainer wording; R3 approved.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT4** (limits paragraph): "Network DNR rules block third-party ad exchanges automatically, whereas Fextralife's embedded Twitch stream frame loads as a widget inside the page, use Hide Element once on fextralife.com to remove that container permanently, and consider Indie Wiki Buddy where independent RPG wikis exist." -> "Sweepr DeepBlock blocks Google's and pub.network's ad servers before they load. Fextralife embeds the Twitch box itself, so you hide it once on each game's wiki. Indie Wiki Buddy can send you to independent wikis where they exist."  
  Iteration note: R1 caught a swappable 'ad networks are blocked'; R2 names Google and pub.network.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT5** (FAQ question): "How do MV3 cosmetic rules and Tab RAM Tamer tame Fandom/mod-hub tabs, and when should users also pair Indie Wiki Buddy?" -> "Do I need to hide the stream on every Fextralife wiki?"  
  Iteration note: R1 pass: swapped a Fandom/mod-hub jargon question for the Fextralife-specific one.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT6** (FAQ answer): "DNR blocking stops heavy RTB ad scripts, Element Zapper hides the embedded video container, and chrome.tabs.discard() suspends idle tabs. Pair Indie Wiki Buddy if you prefer automatic redirects to independent community wikis." -> "Yes, once per wiki. Each game has its own address, such as eldenring.wiki.fextralife.com, and hidden items are saved per address."  
  Iteration note: R1 pass: replaced a generic three-feature answer with the per-address fact from the code.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT7** (eyebrow pill above h1): "v1.4.1 • Fextralife Embed & Pop-Under Shield" -> "[DELETE] Eyebrow pill repeats the h1 and adds a version string."  
  Iteration note: R1 caught a two-option instruction; R2 committed to deleting the pill.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT8** (section h2 (how it works)): "Clearing Fextralife Ad Auctions & Embedded Stream Containers" -> "Fextralife: ad auctions blocked, the Twitch box hidden by you"  
  Iteration note: R1 caught a site-swappable heading; R2 names the on-site result.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT9** (amber callout h2): "Honest Limitation: First-Party Twitch Embeds Need Element Zapper" -> "The Twitch box needs one hide per wiki"  
  Iteration note: R1 caught a hedge that dropped the named limit; R2 states it.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT10** (setup section h2): "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers" -> "Set up for Fextralife, then hide the Twitch box"  
  Iteration note: R1 caught a site-swappable setup heading; R2 front-loads the site-specific step.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT11** (FAQ section h2): "Community Questions & Technical Answers" -> "Hiding the Twitch box: your questions"  
  Iteration note: R1 caught a site-swappable FAQ heading; R2 names the actual questions.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT12** (pill next to FAQ h2): "Verified Research" -> "Delete. FAQ answers are not research and nothing on the page shows a test."  
  Iteration note: R1 pass: removes an unbacked 'Verified Research' badge.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT13** (screenshot section h2): "Verified v1.4.1 Product & Network Captures" -> "Mock-ups and captures (none taken on Fextralife)"  
  Iteration note: R1 caught mock-ups labelled as screenshots; R2 labels them as mock-ups and captures.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT14** (figcaption for slide-4-scam-shop-search.webp (designed marketing slide)): "Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows." -> "[DELETE] Remove this figure (image and caption): the slide-4 mock-up shows link stripping and the zapper, is labelled v1.4.0, and shows nothing about Fextralife."  
  Iteration note: R1 caught a generic caption; R2 gave a wrong delete reason (AI-slop); R3 states what the slide really shows.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT15** (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide)): "Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved." -> "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on Fextralife."  
  Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT16** (closing CTA h2): "Run Clean, Light Manifest V3 Filtering Across 5 Devices" -> "Read Fextralife guides without the ad auctions"  
  Iteration note: R1 caught a site-swappable CTA that repeated the trial line; R2 names the on-site result.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT17** (closing CTA paragraph): "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer." -> "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."  
  Iteration note: R1 pass: swapped a 36,019-rule spec dump for the exact trial and price facts.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT18** (related links h2): "Related Verified Guides & Solutions" -> "More game wiki and Twitch guides"  
  Iteration note: R1 caught a vague 'more guides' label; R2 names the linked topics.
- **solutions__fextralife-game-wikis-stop-malvertising-popunders-AT19** (mobile sticky bar subline): "14-Day Money-Back Guarantee" -> "7 days free. No card."  
  Iteration note: R1 pass: swapped a refund line for the no-card trial fact that matters before install.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Added privacy/pricing finding: False feature claim: the slide-4 figure says the product filters AI slop ("Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."; alt "filtering AI slop and malvertising search clutter"). v1.4.1 has no AI-slop or scam filtering. Evidence: website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:253 (alt), website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:255 (figcaption); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the whole <figure> at website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html:250-256. Do not re-caption it: the slide itself advertises the unshipped feature.
- Added action (P0) **Delete the AI-slop figure**: Remove lines 250-256 (<figure> with slide-4-scam-shop-search.png and its "AI slop" caption).
- Pillar grades now: A C, B D, C C, D D, E D
