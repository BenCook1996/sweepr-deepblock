# /solutions/anilist-myanimelist-tracker-block-video-ads audit

- URL: `/solutions/anilist-myanimelist-tracker-block-video-ads`
- File: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html`
- Grade: **D**  
- Pillars: A D, B D, C C, D D, E C

**Rationale:** Admits AniList is mostly ad-free, which is honest, but every claim about MyAnimeList's 'heavy programmatic' stack is unevidenced, the first FAQ is copied from the anime-portals page (pop-unders, which MAL does not serve), and the page ends in a 25-card link dump (mobile height 9,355px, tallest in batch).

**Summary:** Templated page with a copied FAQ and the heaviest link sprawl in the set.

## AI tells and rewrites (18)

### solutions__anilist-myanimelist-tracker-block-video-ads-AT1 (Feature-not-outcome) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:169` (hero intro)
- Before: "While AniList stays largely uncluttered, MyAnimeList loads heavy programmatic display banners, outstream video slots, and native content feeds that slow down seasonal anime browsing."
- Draft: "AniList shows almost no ads. MyAnimeList is different: banner and video slots load on season and character pages. Here is what Sweepr DeepBlock blocks there, and what it leaves alone."
- Round 1: rejected. Critic notes: Strong and site-specific. One cut: C10, 'Here is what Sweepr DeepBlock blocks there, and what it leaves alone.' is a signpost, not content. Replace it with the mechanism: 'Sweepr DeepBlock blocks the ad networks that fill those slots before they load, and your list updates still save.'
  - Revised (round 2 proposal): "AniList shows almost no ads. MyAnimeList is different: banner and video slots load on season and character pages. Sweepr DeepBlock blocks the ad networks that fill those slots before they load, and your list updates still save."
- Round 2: approved. Critic notes: Approved. R1 swapped the 'Here is what' signpost for the mechanism; R2 approved.
- Final: "AniList shows almost no ads. MyAnimeList is different: banner and video slots load on season and character pages. Sweepr DeepBlock blocks the ad networks that fill those slots before they load, and your list updates still save."
- Iteration note: R1 swapped the 'Here is what' signpost for the mechanism; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT2 (Filler) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:174` (answer box h2)
- Before: "How to Block Video Ads on MyAnimeList & AniList Anime Portals?"
- Draft: "Does it block ads on MyAnimeList?"
- Round 1: rejected. Critic notes: C7: 'it' has no antecedent. This is the answer-box heading that search engines lift on its own. Name the product: 'Does Sweepr DeepBlock block ads on MyAnimeList?'
  - Revised (round 2 proposal): "Does Sweepr DeepBlock block ads on MyAnimeList?"
- Round 2: approved. Critic notes: Approved. R1 named the product in place of a bare 'it'; R2 approved.
- Final: "Does Sweepr DeepBlock block ads on MyAnimeList?"
- Iteration note: R1 named the product in place of a bare 'it'; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT3 (Feature-not-outcome) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks MyAnimeList's programmatic ad stack at the network layer, canceling DoubleClick/GPT (#1, #11), AdSense (#2, #10), Criteo/Rubicon/PubMatic/OpenX (#14–#18), Taboola/Outbrain (#4, #5), and IMA video SDKs (#40), while auto-rejecting cookie banners."
- Draft: "Yes, if the ads come from the big ad networks. Sweepr DeepBlock blocks networks such as DoubleClick, Criteo and Taboola before they load, and rejects the cookie pop-up for you. Your list updates still save."
- Round 1: rejected. Critic notes: C2: 'blocks networks such as DoubleClick, Criteo and Taboola' passes for uBlock Origin Lite. Add the Sweepr DeepBlock fact: 'its 20,000 ad and tracker rules'. C3: 'the big ad networks' is vague; say 'outside ad networks'. C6: 'rejects the cookie pop-up for you' assumes MAL's banner is one of the 160 known frameworks. Say 'clicks Reject All if the cookie pop-up is one of the 160 it knows'.
  - Revised (round 2 proposal): "Yes, when the ads come from outside ad networks. Its 20,000 ad and tracker rules block networks such as DoubleClick, Criteo and Taboola before they load. It clicks Reject All if the cookie pop-up is one of the 160 it knows, and your list updates still save."
- Round 2: approved. Critic notes: Approved. R1 added the 20,000-rule fact and made the cookie claim conditional on the 160 known frameworks; R2 approved.
- Final: "Yes, when the ads come from outside ad networks. Its 20,000 ad and tracker rules block networks such as DoubleClick, Criteo and Taboola before they load. It clicks Reject All if the cookie pop-up is one of the 160 it knows, and your list updates still save."
- Iteration note: R1 added the 20,000-rule fact and made the cookie claim conditional on the 160 known frameworks; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT4 (Feature-not-outcome) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:180` (section h2)
- Before: "Programmatic Ad Stack on Anime Tracking Portals"
- Draft: "What gets blocked on MyAnimeList"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on MyAnimeList' is a template slot; it reads the same on every page. Carry a MyAnimeList detail from the section. Suggested: 'Banner, video and Taboola slots on MyAnimeList'.
  - Revised (round 2 proposal): "Banner, video and Taboola slots on MyAnimeList"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Banner, video and Taboola slots on MyAnimeList"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT5 (Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:235` (FAQ question)
- Before: "How do MV3 DNR and cosmetic filters stop popunders and banner ads on anime web portals without breaking video embeds?"
- Draft: "Will MyAnimeList trailers still play?"
- Round 1: approved. Critic notes: Approved: site-specific, front-loaded, the reader's real worry.
- Final: "Will MyAnimeList trailers still play?"
- Iteration note: R1 approved: replaced a jargon MV3/DNR question with the reader's real one about trailers.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT6 (Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:236` (FAQ answer)
- Before: "Static DNR rules drop external ad-exchange and popunder requests while leaving first-party trailer embeds (such as YouTube trailers on MAL) and anime database APIs intact. Surrogate shims (#9–#12) keep player callbacks clean so pages never freeze."
- Draft: "Yes. Trailers are YouTube embeds, and the block list targets ad networks, not the YouTube player."
- Round 1: approved. Critic notes: Approved: specific (trailers are YouTube embeds), names the mechanism, and is true; the old rule-number shims are gone.
- Final: "Yes. Trailers are YouTube embeds, and the block list targets ad networks, not the YouTube player."
- Iteration note: R1 approved: cut the '#9-#12 surrogate shims' jargon; answers with why trailers survive.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT7 (Filler, Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Anime Database Ad Blocker"
- Draft: "Delete the pill. If a label is needed: "MyAnimeList guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT8 (Filler) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:211` (amber callout h2)
- Before: "Honest Scope: Web Portals vs Mobile Tracking Apps"
- Draft: "What it cannot block on MyAnimeList"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on MyAnimeList' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'It cannot block ads in the MyAnimeList app'.
  - Revised (round 2 proposal): "It cannot block ads in the MyAnimeList app"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "It cannot block ads in the MyAnimeList app"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT9 (Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:218` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for MyAnimeList in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for MyAnimeList in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to MyAnimeList. Suggested: 'Set up for MyAnimeList, then snooze season tabs'.
  - Revised (round 2 proposal): "Set up for MyAnimeList, then snooze season tabs"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up for MyAnimeList, then snooze season tabs"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT10 (Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:230` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about MyAnimeList"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about MyAnimeList' works on any page. Give scent for what is answered. Suggested: 'MyAnimeList questions: trailers and list updates'.
  - Revised (round 2 proposal): "MyAnimeList questions: trailers and list updates"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "MyAnimeList questions: trailers and list updates"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT11 (Filler, Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:231` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:247` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on MyAnimeList)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real MyAnimeList captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on MyAnimeList)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on MyAnimeList)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on MyAnimeList)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:256` (figcaption for slide-2-video-streaming.webp (designed marketing slide))
- Before: "Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers."
- Draft: "Design mock-up of the extension, not a capture from MyAnimeList. My real MyAnimeList screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real MyAnimeList screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on MyAnimeList: a video ad blocked before it plays.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on MyAnimeList."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on MyAnimeList."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT14 (Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:277` (figcaption for slide-1-hero-before-after.webp (designed marketing slide))
- Before: "Before and after view showing clean web pages with ad slots and consent overlays removed."
- Draft: "Design mock-up of the extension, not a capture from MyAnimeList. My real MyAnimeList screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real MyAnimeList screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on MyAnimeList: an ad slot and cookie banner removed.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on MyAnimeList."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on MyAnimeList."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT15 (Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:292` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on MyAnimeList free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on MyAnimeList free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the MyAnimeList payoff. Suggested: 'Browse MyAnimeList without the banner slots'.
  - Revised (round 2 proposal): "Browse MyAnimeList without the banner slots"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Browse MyAnimeList without the banner slots"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT16 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:293` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the MyAnimeList payoff, e.g. 'For 7 days, every Pro feature runs on MyAnimeList, with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, every Pro feature runs on MyAnimeList, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, every Pro feature runs on MyAnimeList, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT17 (Filler, Swap Test fail) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:302` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Guides for other sites'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Guides for other sites"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Guides for other sites"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT18 (Hedged/neutral) [final]
- Location: `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:459` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- Before/after of a MyAnimeList seasonal chart page showing which slots load and which are gone, with the DevTools list of blocked domains for that page
- Dated MyAnimeList before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/anilist-myanimelist-tracker-block-video-ads.html:247, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real MyAnimeList page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Write for Scannability** (Needs Work): website/solutions/anilist-myanimelist-tracker-block-video-ads.html:301-426 related section holds 4 cards plus a 21-card 'Platform Solution' grid. Fix: Cut to 4 related links (Crunchyroll, anime portals, Bilibili, manga readers).
- **Use Plain, Everyday Language** (Fail): FKGL 13.19 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/anilist-myanimelist-tracker-block-video-ads.html:175 and bullets website/solutions/anilist-myanimelist-tracker-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:175), 'how it works' bullets (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:184+) and the table (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:196+). The closing CTA paragraph website/solutions/anilist-myanimelist-tracker-block-video-ads.html:293 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/anilist-myanimelist-tracker-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/anilist-myanimelist-tracker-block-video-ads.html:180 'Programmatic Ad Stack on Anime Tracking Portals'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on MyAnimeList'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Choice Overload** (Fail): website/solutions/anilist-myanimelist-tracker-block-video-ads.html:301-426 25 link cards after the CTA; render mobile docHeightPx 9355. Fix: Keep 4 cards; link 'All guides' to /solutions.
- **Miller's Law** (Fail): 21 'Platform Solution' cards in one grid. Fix: Max 4-6 related links.
- **Cognitive Load** (Fail): Mobile page is 9355px tall with 81 text elements; the answer to 'will it work on MyAnimeList?' is buried in rule IDs at website/solutions/anilist-myanimelist-tracker-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/anilist-myanimelist-tracker-block-video-ads.html:247 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not MyAnimeList); none of the images were captured on MyAnimeList. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/anilist-myanimelist-tracker-block-video-ads.html:247 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:248) leads to site-wide benchmarks, not MyAnimeList. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/anilist-myanimelist-tracker-block-video-ads.html:296; nothing follows the answer box (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__anilist-myanimelist-tracker-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (11 lines over 90ch) in the answer box and section prose (render/solutions__anilist-myanimelist-tracker-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__anilist-myanimelist-tracker-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:459 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on MyAnimeList: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:247 image section uses generic assets only). Fix: Add a dated MyAnimeList before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:293). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Internal link dump dilutes topical relevance (21 unrelated targets incl. Investing, Chess, Roblox) (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:321-425). Fix: Keep 4 topically related links.
- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/anilist-myanimelist-tracker-block-video-ads.html:168 vs website/solutions/anilist-myanimelist-tracker-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/anilist-myanimelist-tracker-block-video-ads.html:321-425 21-card 'Platform Solution' grid: unrelated links (chess, Roblox, Investing)
- website/solutions/anilist-myanimelist-tracker-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/anilist-myanimelist-tracker-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/anilist-myanimelist-tracker-block-video-ads.html:231 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/anilist-myanimelist-tracker-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (253, 274): marketing mock-ups presented as verification
- website/solutions/anilist-myanimelist-tracker-block-video-ads.html:293 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P1** Cut the 21-card link grid and replace copied FAQ [D / Choice Overload; effort Low, impact Med] (website/solutions/anilist-myanimelist-tracker-block-video-ads.html): Delete lines 321-425; replace FAQ at :235-236 with drafts.
- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/anilist-myanimelist-tracker-block-video-ads.html): Rename h2 at line 247 to 'Screenshots from my test browser (not taken on MyAnimeList)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real MyAnimeList proof [A / Proof of Work; effort Med, impact High] (website/solutions/anilist-myanimelist-tracker-block-video-ads.html): Record a dated before/after of one MyAnimeList page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/anilist-myanimelist-tracker-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/anilist-myanimelist-tracker-block-video-ads.html): Line 293: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/anilist-myanimelist-tracker-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__anilist-myanimelist-tracker-block-video-ads-AT1 (hero intro, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:169`)
- **Before:** While AniList stays largely uncluttered, MyAnimeList loads heavy programmatic display banners, outstream video slots, and native content feeds that slow down seasonal anime browsing.
- **Final:** AniList shows almost no ads. MyAnimeList is different: banner and video slots load on season and character pages. Sweepr DeepBlock blocks the ad networks that fill those slots before they load, and your list updates still save.
- **Iteration note:** R1 swapped the 'Here is what' signpost for the mechanism; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT2 (answer box h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:174`)
- **Before:** How to Block Video Ads on MyAnimeList & AniList Anime Portals?
- **Final:** Does Sweepr DeepBlock block ads on MyAnimeList?
- **Iteration note:** R1 named the product in place of a bare 'it'; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT3 (answer box paragraph, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks MyAnimeList's programmatic ad stack at the network layer, canceling DoubleClick/GPT (#1, #11), AdSense (#2, #10), Criteo/Rubicon/PubMatic/OpenX (#14–#18), Taboola/Outbrain (#4, #5), and IMA video SDKs (#40), while auto-rejecting cookie banners.
- **Final:** Yes, when the ads come from outside ad networks. Its 20,000 ad and tracker rules block networks such as DoubleClick, Criteo and Taboola before they load. It clicks Reject All if the cookie pop-up is one of the 160 it knows, and your list updates still save.
- **Iteration note:** R1 added the 20,000-rule fact and made the cookie claim conditional on the 160 known frameworks; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT4 (section h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:180`)
- **Before:** Programmatic Ad Stack on Anime Tracking Portals
- **Final:** Banner, video and Taboola slots on MyAnimeList
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT5 (FAQ question, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:235`)
- **Before:** How do MV3 DNR and cosmetic filters stop popunders and banner ads on anime web portals without breaking video embeds?
- **Final:** Will MyAnimeList trailers still play?
- **Iteration note:** R1 approved: replaced a jargon MV3/DNR question with the reader's real one about trailers.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT6 (FAQ answer, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:236`)
- **Before:** Static DNR rules drop external ad-exchange and popunder requests while leaving first-party trailer embeds (such as YouTube trailers on MAL) and anime database APIs intact. Surrogate shims (#9–#12) keep player callbacks clean so pages never freeze.
- **Final:** Yes. Trailers are YouTube embeds, and the block list targets ad networks, not the YouTube player.
- **Iteration note:** R1 approved: cut the '#9-#12 surrogate shims' jargon; answers with why trailers survive.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT7 (eyebrow pill above h1, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:167`)
- **Before:** v1.4.1 • Anime Database Ad Blocker
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT8 (amber callout h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:211`)
- **Before:** Honest Scope: Web Portals vs Mobile Tracking Apps
- **Final:** It cannot block ads in the MyAnimeList app
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT9 (setup section h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:218`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up for MyAnimeList, then snooze season tabs
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT10 (FAQ section h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:230`)
- **Before:** Community Questions & Technical Answers
- **Final:** MyAnimeList questions: trailers and list updates
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT11 (pill next to FAQ h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:231`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT12 (screenshot section h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:247`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on MyAnimeList)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT13 (figcaption for slide-2-video-streaming.webp (designed marketing slide), `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:256`)
- **Before:** Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- **Final:** Mock-up: a YouTube pre-roll with and without Sweepr DeepBlock. Not taken on MyAnimeList.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT14 (figcaption for slide-1-hero-before-after.webp (designed marketing slide), `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:277`)
- **Before:** Before and after view showing clean web pages with ad slots and consent overlays removed.
- **Final:** Mock-up: YouTube with and without Sweepr DeepBlock, ads and the cookie box gone. Not taken on MyAnimeList.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT15 (closing CTA h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:292`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Browse MyAnimeList without the banner slots
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT16 (closing CTA paragraph, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:293`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, every Pro feature runs on MyAnimeList, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT17 (related links h2, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:302`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Guides for other sites
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__anilist-myanimelist-tracker-block-video-ads-AT18 (mobile sticky bar subline, `website/solutions/anilist-myanimelist-tracker-block-video-ads.html:459`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.
