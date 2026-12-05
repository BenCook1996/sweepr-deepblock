# /solutions/fandom-game-wikis-reduce-browser-ram-usage audit

- URL: `/solutions/fandom-game-wikis-reduce-browser-ram-usage`
- File: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Has a real point of view ('Instead of inventing synthetic RAM percentages', :184) and a useful Indie Wiki Buddy tip, but body says v1.4.0 18 times against schema 1.4.1, step 2 promises a zap 'across all Fandom wikis' that the per-hostname zapper cannot do, and it cites ABP Fandom rules that never load.

**Summary:** Protected winner with good instincts and three factual errors; fixes must go through the tribunal.

## AI tells and rewrites (20)

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT1 (Hype adjective) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:169` (hero intro)
- Before: "Fandom game wikis are notorious for bogging down laptops with dozens of header-bidding ad auctions, Amazon TAM scripts, Outbrain widgets, and sticky auto-playing video players, especially when you keep 10+ wiki tabs open while gaming."
- Draft: "Fandom wiki tabs eat RAM because each one runs ad auctions and a sticky video player. Keep 10 open while you game and your laptop feels it."
- Round 1: rejected. Critic notes: Protected page: 'Fandom' and 'RAM' kept, good. C3: 'your laptop feels it' is a feeling, not a mechanism. With no brand in it, the copy is not specific to Sweepr DeepBlock. The cause is rightly front-loaded. Replace sentence 2 with the fix: 'Sweepr DeepBlock blocks those auctions before they load and puts tabs to sleep after 10 minutes idle.' Do not imply a measured RAM figure.
  - Revised (round 2 proposal): "Fandom wiki tabs eat RAM because each one runs ad auctions and a sticky video player. Sweepr DeepBlock blocks those auctions before they load and puts tabs to sleep after 10 minutes idle."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Fandom wiki tabs eat RAM because each one runs ad auctions and a sticky video player. Sweepr DeepBlock blocks those auctions before they load and puts tabs to sleep after 10 minutes idle."
- Iteration note: R1 replaced 'your laptop feels it' with the fix; R2 adds blocking before load and 10-minute sleep. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT2 (Feature-not-outcome) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:175` (answer box paragraph)
- Before: "Fandom pages load a heavy stack of continuous OpenRTB header-bidding scripts (Prebid, Google Publisher Tag, Amazon TAM), Outbrain recommendations, and sticky JWPlayer/IMA video units that keep allocating JavaScript heap and video buffers in every open tab. SWEEPR Deepblock v1.4.0 blocks those third-party ad/video networks via 20,000 static DNR rules (#1, #11, #13 amazon-adsystem, #16–#18, #40 imasdk) and discards idle wiki tabs via chrome.tabs.discard() (Alt+Shift+Z). For the cleanest long-term fix, Redditors also pair Indie Wiki Buddy to redirect to ad-free independent wikis."
- Draft: "Each Fandom tab runs ad auctions and a sticky video player that keep using memory. Sweepr DeepBlock v1.4.1 blocks the big ad networks before they load and puts idle tabs to sleep after 10 minutes, or straight away with Alt+Shift+Z. For the cleanest fix, add Indie Wiki Buddy, which sends you to ad-free community wikis."
- Round 1: rejected. Critic notes: Protected page (keep 'Fandom' and 'RAM'/'memory'). C6: 'ad-free community wikis' is not true for every Indie Wiki Buddy target (wiki.gg pages carry ads); say 'independent wikis'. C3: 'the big ad networks' is vague; name them as the before does: 'Amazon's and Google's ad auctions, Outbrain and Google's video ad server'. C10: sentence 1 repeats the hero intro almost word for word; start with 'Sweepr DeepBlock v1.4.1 blocks...'. 'the cleanest fix' is an untested superlative; use 'To leave Fandom wikis behind, add Indie Wiki Buddy'. The 10-minute and Alt+Shift+Z facts are correct (AUTO_RAM_IDLE_MS, manifest command): keep them.
  - Revised (round 2 proposal): "Sweepr DeepBlock v1.4.1 blocks Amazon's and Google's ad auctions, Outbrain and Google's video ad server before they load. It puts Fandom tabs to sleep after 10 idle minutes, or straight away with Alt+Shift+Z, to free memory. To leave Fandom wikis behind, add Indie Wiki Buddy, which sends you to independent wikis."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Sweepr DeepBlock v1.4.1 blocks Amazon's and Google's ad auctions, Outbrain and Google's video ad server before they load. It puts Fandom tabs to sleep after 10 idle minutes, or straight away with Alt+Shift+Z, to free memory. To leave Fandom wikis behind, add Indie Wiki Buddy, which sends you to independent wikis."
- Iteration note: R1 caught 'ad-free wikis', vague networks and a repeat of the intro; R2 names the networks and says 'independent wikis'. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT3 (Filler) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:187` (how-it-works bullet (sticky video))
- Before: "Sticky Video Player & IMA Ads: Rule #40 (imasdk.googleapis.com) plus deepstealth-main.js IMA stubs block third-party video ad calls, while our maintained extension/rules/abp_filter_list.txt defines Fandom rules (||services.fandom.com/icbm/api/*, ||vid.fandom.com^, fandom.com###featured-video-player,.top-ads-container,.bottom-ads-container,.rail-module.ad-slot). Use Hide Element (Element Zapper) on fandom.com if a sticky video box still appears under MV3 static rules."
- Draft: "Sticky video player: I block Google's video ad server, so the ad slot stays empty. If the video box still shows, right-click it and choose Hide distracting element."
- Round 1: rejected. Critic notes: C6: blocking Google's IMA server stops the pre-roll, but Fandom's own featured video (vid.fandom.com, first-party) still loads, so 'the ad slot stays empty' is wrong. Voice: 'I block' makes the maker the blocker; write 'Sweepr DeepBlock blocks'. The menu item only starts zapper mode (background.js:2120, 2447-2450); the hide happens when you then click the box (deepblock-content.js:585-617). Element Zapper is Pro-gated (background.js:2448 checks proActive). Suggested: 'Sticky video: Sweepr DeepBlock blocks Google's video ad server, so the pre-roll never plays. Fandom's own video box still loads. To hide it, right-click it, choose Hide distracting element on this page, then click the box.' Protected page: body only.
  - Revised (round 2 proposal): "Sticky video: Sweepr DeepBlock blocks Google's video ad server, so the pre-roll never plays. Fandom's own video box still loads. To hide it, right-click it, choose Hide distracting element on this page, then click the box (a Pro feature)."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Sticky video: Sweepr DeepBlock blocks Google's video ad server, so the pre-roll never plays. Fandom's own video box still loads. To hide it, right-click it, choose Hide distracting element on this page, then click the box (a Pro feature)."
- Iteration note: R1 caught a wrong 'slot stays empty' claim and the missing click step; R2 states both correctly and flags Pro. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT4 (Filler) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:212` (community paragraph (ABP note))
- Before: "Across r/gaming and r/uBlockOrigin, players consistently recommend pairing a lightweight MV3 blocker with Indie Wiki Buddy (which automatically redirects Fandom search results to community-run independent wikis like wiki.gg, Weird Gloop, or UESP, or opens BreezeWiki mirrors). Note also that abp_filter_list.txt rules are maintained filter definitions, whereas MV3 runtime execution relies on our 36,019 static DNR rules, OTA dynamic rules, Element Zapper, and chrome.tabs.discard()."
- Draft: "Delete the second sentence ('Note also that abp_filter_list.txt...'). Link the Reddit threads you mean instead of 'players consistently recommend'."
- Round 1: rejected. Critic notes: Protected page. Cutting the abp_filter_list.txt sentence is right (that file is never loaded). But for sentence 1 the draft gives an instruction, not copy. 'Link the Reddit threads' is a proof-of-work artifact you do not have yet: write the sentence that ships now and put the links in proofOfWork. Cut 'lightweight' (unbacked) and 'consistently' (unmeasured). Suggested: 'On r/gaming and r/uBlockOrigin, players often suggest Indie Wiki Buddy. It sends Fandom search results to independent wikis such as wiki.gg and UESP, or to BreezeWiki.'
  - Revised (round 2 proposal): "On r/gaming and r/uBlockOrigin, players often suggest Indie Wiki Buddy. It sends Fandom search results to independent wikis such as wiki.gg and UESP, or to BreezeWiki."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "On r/gaming and r/uBlockOrigin, players often suggest Indie Wiki Buddy. It sends Fandom search results to independent wikis such as wiki.gg and UESP, or to BreezeWiki."
- Iteration note: R1 cut the abp_filter_list.txt sentence and the unbacked adjectives; R2 ships real copy. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT5 (Filler) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:221` (setup step 1)
- Before: "Install SWEEPR Deepblock v1.4.0: Add v1.4.0 from /download with Video & Page Ad Blocking and Auto-Hibernate Idle Tabs enabled."
- Draft: "Install Sweepr DeepBlock v1.4.1 from /download. Video & Page Ad Blocking and Auto-Hibernate Idle Tabs are on by default."
- Round 1: approved. Critic notes: Pass: fixes v1.4.0 to v1.4.1 and is accurate: both engines switch on when the automatic trial starts (startAutomatic7DayTrial sets adBlocking and autoRamTamer to true, background.js:988-992).
- Final: "Install Sweepr DeepBlock v1.4.1 from /download. Video & Page Ad Blocking and Auto-Hibernate Idle Tabs are on by default."
- Iteration note: R1 pass: corrected the version and the engine names to match the popup. Protected winner (SEO-solutions__fandom-game-wikis-reduce-browser-ram-usage): 'Fandom' and 'RAM' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT6 (Hedged/neutral) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:222` (setup step 2)
- Before: "Zap any sticky Fandom featured video frame once: If a first-party Fandom featured video container appears above an article, right-click it and choose Hide distracting element on this page to hide it across all Fandom wikis."
- Draft: "Hide the sticky video box: right-click it and choose Hide distracting element on this page. Each Fandom wiki has its own address, so do this once on each wiki you use."
- Round 1: rejected. Critic notes: Protected page. Good: it fixes the false 'across all Fandom wikis' claim. Hides are saved per hostname (deepblock-content.js:434, 613), and each wiki has its own subdomain. Missing step: The menu item only starts zapper mode (background.js:2120, 2447-2450); the hide happens when you then click the box (deepblock-content.js:585-617). Element Zapper is Pro-gated (background.js:2448 checks proActive). Rewrite: 'Hide the sticky video box: right-click it, choose Hide distracting element on this page, then click the box. Each Fandom wiki has its own address, so do this once per wiki.'
  - Revised (round 2 proposal): "Hide the sticky video box: right-click it, choose Hide distracting element on this page, then click the box. Each Fandom wiki has its own address, so do this once per wiki."
- Round 2: approved. Critic notes: R2 pass: R1 notes applied; facts match the code and BRIEF, mechanism named, no hype.
- Final: "Hide the sticky video box: right-click it, choose Hide distracting element on this page, then click the box. Each Fandom wiki has its own address, so do this once per wiki."
- Iteration note: R1 added the missing click step; R2 keeps the per-wiki fact from the code. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT7 (Hedged/neutral) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:295` (CTA button)
- Before: "Install Free Extension"
- Draft: "Start 7-day free trial"
- Round 1: approved. Critic notes: Pass: 'Install Free Extension' was false (day 8 gates Pro features; revokeProState turns protection off). 'Start 7-day free trial' says what happens next and fits a button. Keep the existing href and its analytics event.
- Final: "Start 7-day free trial"
- Iteration note: R1 pass: replaced a false 'Free' claim with the real 7-day trial. Protected winner (SEO-solutions__fandom-game-wikis-reduce-browser-ram-usage): 'Fandom' and 'RAM' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT8 (Filler, Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:167` (eyebrow pill above h1)
- Before: "v1.4.0 • Fandom Bloat & Indie Wiki Guide"
- Draft: "Delete the pill. If a label is needed: "Fandom guide""
- Round 1: rejected. Critic notes: C10/C4: the draft offers two outcomes ('Delete the pill' or a fallback label), so the builder must choose. Commit to one: 'Delete the pill.' The version string and 'Shield' add nothing the h1 does not already say. Drop the fallback.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: R2 pass: one clear action. Final normalised to the [DELETE] form.
- Final: "[DELETE] Eyebrow pill repeats the h1 and adds a version string."
- Iteration note: R1 caught a two-option instruction; R2 committed to deleting the pill. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT9 (Feature-not-outcome) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:180` (section h2 (how it works))
- Before: "Real Technical Cause of Fandom Memory Bloat & v1.4.0 Fixes"
- Draft: "What gets blocked on Fandom"
- Round 1: rejected. Critic notes: Site Swap fail: swap the site name and the heading still works. It also drops the mechanism the before named. Name what happens on this site: e.g. 'What fills RAM in a Fandom tab, and what gets blocked'. Protected page: keep 'Fandom' and 'RAM'.
  - Revised (round 2 proposal): "What fills RAM in a Fandom tab, and what gets blocked"
- Round 2: approved. Critic notes: R2 pass: site-specific result with its mechanism; under 70 characters.
- Final: "What fills RAM in a Fandom tab, and what gets blocked"
- Iteration note: R1 caught a site-swappable heading; R2 names the on-site result. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT10 (Filler) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:210` (amber callout h2)
- Before: "Community Consensus: Pair Indie Wiki Buddy or BreezeWiki Where Available"
- Draft: "Add Indie Wiki Buddy for ad-free wikis"
- Round 1: rejected. Critic notes: C6: 'ad-free wikis' is not true for every Indie Wiki Buddy target (wiki.gg runs ads). Protected page. Suggest 'Add Indie Wiki Buddy to reach independent wikis'.
  - Revised (round 2 proposal): "Add Indie Wiki Buddy to reach independent wikis"
- Round 2: approved. Critic notes: R2 pass: puts the real limit in the heading.
- Final: "Add Indie Wiki Buddy to reach independent wikis"
- Iteration note: R1 caught a hedge that dropped the named limit; R2 states it. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT11 (Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:217` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for Fandom in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for X in 3 steps' fits every guide. Front-load the step that is specific to this site: e.g. 'Set up for Fandom, then hide the sticky video box'.
  - Revised (round 2 proposal): "Set up for Fandom, then hide the sticky video box"
- Round 2: approved. Critic notes: R2 pass: front-loads the site-specific step.
- Final: "Set up for Fandom, then hide the sticky video box"
- Iteration note: R1 caught a site-swappable setup heading; R2 front-loads the site-specific step. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT12 (Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:229` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about Fandom"
- Round 1: rejected. Critic notes: Site Swap fail and weak information scent: 'Questions about X' fits any page. Name the questions the section answers: e.g. 'Indie Wiki Buddy and keeping a map tab awake'. Also on this page: the copy names 'Never Snooze'; the real control is 'Keep Site Awake' (popup.js:383). Raise it as its own aiTell.
  - Revised (round 2 proposal): "Indie Wiki Buddy and keeping a map tab awake"
- Round 2: approved. Critic notes: R2 pass: names the questions the section answers.
- Final: "Indie Wiki Buddy and keeping a map tab awake"
- Iteration note: R1 caught a site-swappable FAQ heading; R2 names the actual questions. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT13 (Filler, Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:230` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Pass: 'Verified Research' claims a test that no artifact on the page backs (C6). Deleting is correct.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 pass: removes an unbacked 'Verified Research' badge.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT14 (Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:246` (screenshot section h2)
- Before: "Verified v1.4.0 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on Fandom)"
- Round 1: rejected. Critic notes: Rule breach: never call marketing mock-ups 'screenshots'. This section mixes store-asset slides (designed mock-ups showing YouTube and a sample news site) with a DevTools capture and a popup capture; 'Screenshots from my test browser' calls the mock-ups screenshots, and 'my test browser' cannot be checked. Rewrite as 'Mock-ups and captures of the extension (none taken on Fandom)'. Keep it under ~60 characters.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on Fandom)"
- Round 2: approved. Critic notes: R2 pass: no longer calls mock-ups screenshots; says where they were not taken.
- Final: "Mock-ups and captures (none taken on Fandom)"
- Iteration note: R1 caught mock-ups labelled as screenshots; R2 labels them as mock-ups and captures. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT15 (Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:262` (figcaption for slide-5-ram-tamer-privacy.webp (designed marketing slide))
- Before: "Total Tab & RAM Tamer snoozing idle tabs alongside 229-parameter URL tracker stripping."
- Draft: "Design mock-up of the extension, not a capture from Fandom. My real Fandom screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on Fandom.'
  - Revised (round 2 proposal): "Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on Fandom."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: the Tab & RAM Tamer panel putting tabs to sleep after 10 minutes idle. Not taken on Fandom."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT16 (Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:283` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from Fandom. My real Fandom screenshots are coming."
- Round 1: rejected. Critic notes: C6/C10: drop 'My real ... screenshots are coming'. It is a promise with no date or artifact, and the template breaks grammar on plural names ('My real motorsport news sites screenshots'). Site Swap: the caption says nothing about the image. Describe what the mock-up shows, then the disclaimer: 'Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Fandom.'
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Fandom."
- Round 2: approved. Critic notes: R2 pass: describes what the mock-up shows, drops the undated promise, keeps the disclaimer.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on Fandom."
- Iteration note: R1 caught a generic caption with an undated promise; R2 says what the mock-up shows. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT17 (Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:291` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on Fandom free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: the same trial offer appears on all 40 guides, only the name changes. It also repeats the paragraph below ('Every Pro feature is free for 7 days'), C10. Make the h2 the result on this site and leave the offer to the paragraph: e.g. 'Keep Fandom tabs open; idle ones sleep after 10 minutes'. Under 60 characters.
  - Revised (round 2 proposal): "Keep Fandom tabs open; idle ones sleep after 10 minutes"
- Round 2: approved. Critic notes: R2 pass: names the result on this site and no longer repeats the 7-day offer in the paragraph.
- Final: "Keep Fandom tabs open; idle ones sleep after 10 minutes"
- Iteration note: R1 caught a site-swappable CTA that repeated the trial line; R2 names the on-site result. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT18 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:292` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: approved. Critic notes: Pass: every figure matches BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Replaces a rule-count dump the reader cannot act on. Competitor Swap passes on the no-card trial and prices. The site hook belongs in the h2 above, which must not repeat the 7-day offer.
- Final: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Iteration note: R1 pass: swapped a 36,019-rule spec dump for the exact trial and price facts. Protected winner (SEO-solutions__fandom-game-wikis-reduce-browser-ram-usage): 'Fandom' and 'RAM' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT19 (Filler, Swap Test fail) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:301` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: C9 information scent: 'More guides like this' does not say what is behind the links (Fextralife, CurseForge, RAM guide and RAM calculator). Name the topics: e.g. 'More game wiki and tab memory guides'.
  - Revised (round 2 proposal): "More game wiki and tab memory guides"
- Round 2: approved. Critic notes: R2 pass: names the linked topics, so the heading has information scent.
- Final: "More game wiki and tab memory guides"
- Iteration note: R1 caught a vague 'more guides' label; R2 names the linked topics. Protected winner: keyword kept, slug/title/h1 untouched; body edit goes to the tribunal.

### solutions__fandom-game-wikis-reduce-browser-ram-usage-AT20 (Hedged/neutral) [final]
- Location: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:353` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Pass: pairs with the 'Install Now' button, front-loaded, 5 words, accurate (no card at install). The refund line belongs after purchase, not before install.
- Final: "7 days free. No card."
- Iteration note: R1 pass: swapped a refund line for the no-card trial fact that matters before install. Protected winner (SEO-solutions__fandom-game-wikis-reduce-browser-ram-usage): 'Fandom' and 'RAM' kept; slug/title/h1 unchanged; body edit goes to the tribunal via the logged registry conflict.

## Proof of work to add

- Chrome Task Manager capture: 10 Fandom wiki tabs open, extension off vs on, plus after Alt+Shift+Z, with tab count, date and machine noted (replaces the 'instead of inventing percentages' promise with a real number)
- Dated Fandom before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:246, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real Fandom page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 14.84 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:175 and bullets website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:175), 'how it works' bullets (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:184+) and the table (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:195+). The closing CTA paragraph website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:292 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:180 'Real Technical Cause of Fandom Memory Bloat & v1.4.0 Fixes'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on Fandom'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Error Prevention** (Fail): website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:222 says one zap hides the box 'across all Fandom wikis'; Element Zapper saves selectors per exact hostname (extension/content/deepblock-content.js:434-438, customMap[currentHost]), and each wiki is its own subdomain (e.g. eldenring.fandom.com). Fix: Use the step 2 draft so readers expect to zap once per wiki.
- **Law of Similarity** (Needs Work): website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:295 'Install Free Extension' where sibling pages use 'Start 7-Day Free Trial' for the same /download target. Fix: Use 'Start 7-day free trial' on every solutions page.
- **Cognitive Load** (Fail): Mobile page is 7947px tall with 80 text elements; the answer to 'will it work on Fandom?' is buried in rule IDs at website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:246 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not Fandom); none of the images were captured on Fandom. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:246 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:247) leads to site-wide benchmarks, not Fandom. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:295; nothing follows the answer box (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__fandom-game-wikis-reduce-browser-ram-usage.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (10 lines over 90ch) in the answer box and section prose (render/solutions__fandom-game-wikis-reduce-browser-ram-usage.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__fandom-game-wikis-reduce-browser-ram-usage.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Version contradiction on the same page (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html: 'v1.4.0' x18 in body, JSON-LD softwareVersion 1.4.1, hub card /solutions:228 says 'v1.4.1'). Fix: Tribunal: body to v1.4.1.
- ABP Fandom rules described as protection (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:187, :212; extension/rules/abp_filter_list.txt is not referenced anywhere in the extension (grep 'abp_filter' extension/ = 0 hits; manifest.json rule_resources lists only 5 JSON rulesets)). Fix: Delete those clauses.
- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:353 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on Fandom: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:246 image section uses generic assets only). Fix: Add a dated Fandom before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:292). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:168 vs website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:212 sentence about abp_filter_list.txt vs runtime: internal note, not reader help
- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:230 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (259, 280): marketing mock-ups presented as verification
- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:292 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `SEO-solutions__fandom-game-wikis-reduce-browser-ram-usage`: Body edits: v1.4.0 -> v1.4.1, fix step 2 zap scope, remove ABP clauses, intro/answer drafts. Why: Protected winner; edits correct false claims without touching title, h1 or slug
- `CL-v141`: Apply v1.4.1 parity to this frozen page. Why: Changelog says v1.4.1 parity everywhere; winner freeze left v1.4.0 in body
- `CL-notes-winners`: Permit factual-correction edits on this winner. Why: False zapper claim will generate support tickets
- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Correct the 'across all Fandom wikis' zap claim [B / Error Prevention; effort Low, impact Med] (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html): Replace line 222 with the step 2 draft (via tribunal).
- **P1** Version parity v1.4.0 -> v1.4.1 [E / Cross-Page Consistency; effort Low, impact Med] (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html): Replace all 18 'v1.4.0' strings in body (via tribunal).
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html): Rename h2 at line 246 to 'Screenshots from my test browser (not taken on Fandom)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real Fandom proof [A / Proof of Work; effort Med, impact High] (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html): Record a dated before/after of one Fandom page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html): Line 292: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.
