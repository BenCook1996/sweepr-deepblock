# /solutions/online-chess-gaming-block-video-ads

- File: `website/solutions/online-chess-gaming-block-video-ads.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Correct rule IDs (#14 Criteo, #17 PubMatic, #18 OpenX, #40 IMA) and a fair note that Lichess is ad-free, but performance claims ('frame drops', 'main-thread jank') have no measurement, step 2 points to a settings path that does not exist, and step 3 links to an unrelated Fextralife page.

**Summary:** A clear stance (WebSockets untouched) let down by unmeasured speed claims and a broken setup step.

## AI tells and rewrites (round-1 drafts)

### online-chess-gaming-block-video-ads-AT1 (Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:169` (hero lead paragraph)
- Before: Blitz and bullet chess games demand zero distraction, sidebar banners and between-game video ad auctions cause frame drops right when you are flagging in time trouble.
- Draft: On Chess.com, ads load in the sidebar and between games. Sweepr DeepBlock blocks the ad networks behind them. Your moves and clock run on Chess.com's own connection, which it leaves alone.
- Status: final

### online-chess-gaming-block-video-ads-AT2 (Filler, Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:174` (answer box h2)
- Before: How to Block Video Ads on Online Chess & Board Game Portals?
- Draft: What Sweepr DeepBlock blocks on Chess.com
- Status: final

### online-chess-gaming-block-video-ads-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks programmatic GPT/AdSense/Prebid ad auctions on online chess portals (including Chess.com) via static DNR rules (#1–#3, #10–#11, #14–#25, #40 imasdk.googleapis.com) without touching live WebSocket game boards, and lets you protect active blitz tabs with neverSnoozeSites.
- Draft: It blocks the Google, Criteo, PubMatic and OpenX ad calls around the board, plus video ads between games. It does not touch the live game connection. To keep a second game tab awake, open the popup on chess.com and click Keep Site Awake.
- Status: final

### online-chess-gaming-block-video-ads-AT4 (Hedged/neutral)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:222` (setup step 2)
- Before: Add chess.com to Never Snooze if playing multiple tabs: Open SWEEPR > Settings > Never Snooze and add chess.com so background analysis or daily-game tabs stay live.
- Draft: Keep game tabs awake: on chess.com, open the Sweepr DeepBlock popup and click Keep Site Awake.
- Status: final

### online-chess-gaming-block-video-ads-AT5 (Hype adjective)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:235` (FAQ answer)
- Before: SWEEPR blocks third-party Prebid/GPT/IMA ad scripts at the MV3 DNR network layer before they initialize timers or render video frames, reducing main-thread jank during 1-minute bullet and 3-minute blitz games.
- Draft: Ad scripts are blocked before they load, so they never run while you play. (Add a measured figure here once you have a Performance trace.)
- Status: final

### online-chess-gaming-block-video-ads-AT6 (Filler, Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:223` (setup step 3 link)
- Before: Hide any static upsell banner with Element Zapper: Right-click any first-party membership promo banner and select Hide distracting element on this page. For more multi-tab gaming RAM tips, see our Fextralife Wikis Shield.
- Draft: Delete this sentence. Fextralife wikis are not related to chess.
- Status: final

### online-chess-gaming-block-video-ads-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:167` (hero eyebrow badge)
- Before: v1.4.1 • Chess.com & Board Portals Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 13 times on this page.
- Status: final

### online-chess-gaming-block-video-ads-AT8 (Filler, Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### online-chess-gaming-block-video-ads-AT9 (Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on Chess.com
- Status: final

### online-chess-gaming-block-video-ads-AT10 (Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:255` (first screenshot caption)
- Before: Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- Draft: Remove this caption with its image. Replace it only when a real capture from Chess.com exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### online-chess-gaming-block-video-ads-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on Chess.com free for 7 days
- Status: final

### online-chess-gaming-block-video-ads-AT12 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### online-chess-gaming-block-video-ads-AT13 (Filler)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:221` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking enabled.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Video & Page Ad Blocking is on.
- Status: final

### online-chess-gaming-block-video-ads-AT14 (Filler, Swap Test fail)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### online-chess-gaming-block-video-ads-AT15 (Feature-not-outcome)
- Where: `website/solutions/online-chess-gaming-block-video-ads.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **online-chess-gaming-block-video-ads-AT1** approved R2. Before: Blitz and bullet chess games demand zero distraction, sidebar banners and between-game video ad auctions cause frame drops right when you are flagging in time trouble. -> Final: On Chess.com, ads load in the sidebar and between games. Sweepr DeepBlock blocks Google's video ad server (IMA) and the sidebar ad networks before they load. Your moves and clock run on Chess.com's own connection, which it leaves alone.. Iteration note: R1 caught a swap-test fail; R2 names the IMA video ad server block.
- **online-chess-gaming-block-video-ads-AT3** approved R2. Before: SWEEPR Deepblock v1.4.1 blocks programmatic GPT/AdSense/Prebid ad auctions on online chess portals (including Chess.com) via static DNR rules (#1–#3, #10–#11, #14–#25, #40 imasdk.googleapis.com) without touching live WebSocket game boards, and lets you protect active blitz tabs with neverSnoozeSites. -> Final: Sweepr DeepBlock blocks the Google, Criteo, PubMatic and OpenX ad calls around the board, plus video ads between games. It does not touch the live game connection. To keep a second game tab awake, open the popup on chess.com and click Keep Site Awake.. Iteration note: R1 fixed the 'It' opener; R2 applied it.
- **online-chess-gaming-block-video-ads-AT5** approved R2. Before: SWEEPR blocks third-party Prebid/GPT/IMA ad scripts at the MV3 DNR network layer before they initialize timers or render video frames, reducing main-thread jank during 1-minute bullet and 3-minute blitz games. -> Final: Add Sweepr DeepBlock and check that Video & Page Ad Blocking is on. The sidebar and between-game ads are stopped before they load, and the connection that carries your moves and clock is not touched.. Iteration note: R1 caught a generic answer that skipped the how-to and an inline editor note; R2 gives the step and the untouched game connection.
- **online-chess-gaming-block-video-ads-AT8** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **online-chess-gaming-block-video-ads-AT9** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no Chess.com captures. When dated captures exist, use: 'Chess.com, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **online-chess-gaming-block-video-ads-AT11** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Play your next blitz game without sidebar ads. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **online-chess-gaming-block-video-ads-AT12** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Ad blocking and Keep Site Awake are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **online-chess-gaming-block-video-ads-AT13** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking enabled. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on chess.com and check that Video & Page Ad Blocking is on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **online-chess-gaming-block-video-ads-AT14** approved R2. Before: Related Verified Guides & Solutions -> Final: More fixes for game sites and busy tabs. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- A Chrome Performance trace of a 1-minute game on chess.com with DeepBlock off and on: long-task count and total blocking time, posted as a two-row table.
- DevTools Network capture of the Chess.com sidebar with criteo/pubmatic requests shown as blocked.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 12.53 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/online-chess-gaming-block-video-ads.html:175 packs DNR rule numbers, file names and function names into the first answer (38 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/online-chess-gaming-block-video-ads.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on Chess.com. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/online-chess-gaming-block-video-ads.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on Chess.com. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (6 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/online-chess-gaming-block-video-ads.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 13 times inside <main>; 'Verified' 5 times; 'Honest' 1 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/online-chess-gaming-block-video-ads.html:221); 'Inspect Full Benchmarks →' (website/solutions/online-chess-gaming-block-video-ads.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/online-chess-gaming-block-video-ads.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/online-chess-gaming-block-video-ads.html:169, website/solutions/online-chess-gaming-block-video-ads.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.
- **Front-Load Information** (Needs Work): website/solutions/online-chess-gaming-block-video-ads.html:169 opens with 'demand zero distraction,' followed by a comma splice and an unmeasured claim ('cause frame drops'). Fix: Use the lead draft.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/online-chess-gaming-block-video-ads.html:175 has 38 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__online-chess-gaming-block-video-ads.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/online-chess-gaming-block-video-ads.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/online-chess-gaming-block-video-ads.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of Chess.com. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/online-chess-gaming-block-video-ads.html:246) promises evidence for Chess.com; the four images are generic store slides (slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png). Fix: Rename to 'What it looks like on Chess.com' and show one real capture of Chess.com, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/online-chess-gaming-block-video-ads.html:288, after about 3407px of desktop scroll (docHeightPx 4107); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/online-chess-gaming-block-video-ads.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/online-chess-gaming-block-video-ads.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/online-chess-gaming-block-video-ads.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Error Prevention** (Fail): website/solutions/online-chess-gaming-block-video-ads.html:222 sends users to 'Never Snooze'. The popup control is labelled 'Keep Site Awake' (extension/popup.js:383); there is no 'Never Snooze' setting or 'Settings > Never Snooze' path in extension/popup.html. Fix: Name the real control: 'Open the Sweepr DeepBlock popup on this site and click Keep Site Awake.'
- **Mental Model** (Needs Work): website/solutions/online-chess-gaming-block-video-ads.html:222 describes a settings path that does not match the popup. Fix: Match the words on the page to the words in the popup.

## Responsive

- **desktop**: Body lines run to 91 characters (10 lines over 90ch). Evidence: render/solutions__online-chess-gaming-block-video-ads.json desktop.maxLineCh=91, longLinesOver90ch=10. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__online-chess-gaming-block-video-ads.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6656px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__online-chess-gaming-block-video-ads.json mobile.docHeightPx=6656; grid at website/solutions/online-chess-gaming-block-video-ads.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__online-chess-gaming-block-video-ads.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.
- **desktop**: Extra in-copy link under 24px tall: Fextralife Wikis Shield 171x20. Evidence: render/solutions__online-chess-gaming-block-video-ads.json desktop.tapSamples. Fix: Move the link out of the sentence into a full-width 'Related' card, or give it min-height:44px.
- **tablet**: Extra in-copy link under 24px tall: Fextralife Wikis Shield 171x20. Evidence: render/solutions__online-chess-gaming-block-video-ads.json tablet.tapSamples. Fix: Move the link out of the sentence into a full-width 'Related' card, or give it min-height:44px.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/online-chess-gaming-block-video-ads.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/online-chess-gaming-block-video-ads.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/online-chess-gaming-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/online-chess-gaming-block-video-ads.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/online-chess-gaming-block-video-ads.html:249: slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.

## SaaS lifecycle

- **Discovery**: A searcher lands with a Chess.com question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/online-chess-gaming-block-video-ads.html:175; first in-content CTA website/solutions/online-chess-gaming-block-video-ads.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/online-chess-gaming-block-video-ads.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.
- **Adoption**: Step 2 sends the user to a path that is not in the popup. Evidence: website/solutions/online-chess-gaming-block-video-ads.html:222. Fix: Name 'Keep Site Awake'.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/online-chess-gaming-block-video-ads.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/online-chess-gaming-block-video-ads". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/online-chess-gaming-block-video-ads.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 640 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=640; shared blocks at website/solutions/online-chess-gaming-block-video-ads.html:246, website/solutions/online-chess-gaming-block-video-ads.html:284, website/solutions/online-chess-gaming-block-video-ads.html:293. Fix: Add one block only this page can have: a dated capture or measurement from Chess.com (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/online-chess-gaming-block-video-ads.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/online-chess-gaming-block-video-ads.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/online-chess-gaming-block-video-ads.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/online-chess-gaming-block-video-ads.html:249: generic Chrome Web Store slides not taken on Chess.com; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/online-chess-gaming-block-video-ads.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__online-chess-gaming-block-video-ads`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/online-chess-gaming-block-video-ads.html. Fix: Replace the paragraph at website/solutions/online-chess-gaming-block-video-ads.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/online-chess-gaming-block-video-ads.html. Fix: Use the aiTells drafts for website/solutions/online-chess-gaming-block-video-ads.html:169 and website/solutions/online-chess-gaming-block-video-ads.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/online-chess-gaming-block-video-ads.html. Fix: Delete the 'Verified Research' badge (website/solutions/online-chess-gaming-block-video-ads.html:230); rename the h2 at website/solutions/online-chess-gaming-block-video-ads.html:246 to 'What it looks like on Chess.com'; delete the store-slide figures.
- **P1** Add one real capture from Chess.com (A / Information Scent; effort Med, impact High). Files: website/solutions/online-chess-gaming-block-video-ads.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/online-chess-gaming-block-video-ads.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/online-chess-gaming-block-video-ads.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/online-chess-gaming-block-video-ads.html. Fix: website/solutions/online-chess-gaming-block-video-ads.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/online-chess-gaming-block-video-ads.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- online-chess-gaming-block-video-ads-AT1 round 1: rejected. Notes: Competitor Swap fail: 'Sweepr DeepBlock blocks the ad networks behind them' works word-for-word for AdGuard. Add a DeepBlock-only fact from this page, e.g. the 20,000-rule ads ruleset or that it blocks Google's video ad server (IMA) between games. Keep sentence 3; it is the reassurance blitz players need. Revised: On Chess.com, ads load in the sidebar and between games. Sweepr DeepBlock blocks Google's video ad server (IMA) and the sidebar ad networks before they load. Your moves and clock run on Chess.com's own connection, which it leaves alone.
- online-chess-gaming-block-video-ads-AT2 round 1: approved. Notes: Approved. Keeps 'blocks' and the site, short, and the paragraph below answers it.
- online-chess-gaming-block-video-ads-AT3 round 1: rejected. Notes: Criterion 7/8: the answer box opens with 'It', which has no antecedent when this paragraph is quoted on its own (answer boxes are lifted into search snippets). Start with 'Sweepr DeepBlock'. The rest is good: the named networks match rules 14-18, and the Keep Site Awake step is the real control. Revised: Sweepr DeepBlock blocks the Google, Criteo, PubMatic and OpenX ad calls around the board, plus video ads between games. It does not touch the live game connection. To keep a second game tab awake, open the popup on chess.com and click Keep Site Awake.
- online-chess-gaming-block-video-ads-AT4 round 1: approved. Notes: Approved. Names the real popup button (Keep Site Awake), not the non-existent Settings > Never Snooze path, and keeps chess.com in the step.
- online-chess-gaming-block-video-ads-AT5 round 1: rejected. Notes: Three problems. (1) Competitor Swap fail: 'Ad scripts are blocked before they load' is true of every blocker. (2) It does not answer the h3 ('How do I block ... without slowing down blitz games?'): give the step, e.g. install and check Video & Page Ad Blocking, and say the game connection is untouched. (3) The parenthetical is an editor note inside the copy; move it to proofOfWork. Revised: Add Sweepr DeepBlock and check that Video & Page Ad Blocking is on. The sidebar and between-game ads are stopped before they load, and the connection that carries your moves and clock is not touched.
- online-chess-gaming-block-video-ads-AT6 round 1: approved. Notes: Approved. Cutting an irrelevant cross-link (Fextralife wikis on a chess page) removes noise from a setup step.
- online-chess-gaming-block-video-ads-AT7 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 10 times; the higher count includes alt and attribute text.
- online-chess-gaming-block-video-ads-AT8 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- online-chess-gaming-block-video-ads-AT9 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not Chess.com captures, and your own caption note in this batch says no real Chess.com capture exists yet. 'What it looks like on Chess.com' would present generic slides as Chess.com proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated Chess.com captures exist, use 'Chess.com, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no Chess.com captures. When dated captures exist, use: 'Chess.com, with and without Sweepr DeepBlock'.
- online-chess-gaming-block-video-ads-AT10 round 1: approved. Notes: Approved. Removing a generic caption that implies Chess.com proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- online-chess-gaming-block-video-ads-AT11 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the Chess.com payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Play your next blitz game without sidebar ads'. Keep it under 50 characters. Revised: Play your next blitz game without sidebar ads
- online-chess-gaming-block-video-ads-AT12 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Ad blocking and Keep Site Awake are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Ad blocking and Keep Site Awake are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- online-chess-gaming-block-video-ads-AT13 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Add Sweepr DeepBlock to your browser, then open the popup on chess.com and check that Video & Page Ad Blocking is on. Revised: Add Sweepr DeepBlock to your browser, then open the popup on chess.com and check that Video & Page Ad Blocking is on.
- online-chess-gaming-block-video-ads-AT14 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'Fandom Wikis RAM & Ad Blocker', 'Reduce Browser RAM & Speed Up Tabs', 'Auto-Reject Cookie Banners (UK & EU)', 'Free Adblock Test Lab'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes for game sites and busy tabs'. Revised: More fixes for game sites and busy tabs
- online-chess-gaming-block-video-ads-AT15 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/online-chess-gaming-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/online-chess-gaming-block-video-ads.html:349)"
