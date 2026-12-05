# /solutions/soundcloud-audio-player-block-video-ads

- File: `website/solutions/soundcloud-audio-player-block-video-ads.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Real rules (#210 targetspot.com, #40 IMA) and a correct audible-tab check (background.js:2549 skips tab.audible), but the hero promises blocking 'mid-stream audio ads' that the scope note says may not be blockable, and four SoundCloud selectors are credited to an ABP list the extension does not load.

**Summary:** Overpromises in the hero, then walks it back; the 'daily maintained' ABP list is not shipped.

## AI tells and rewrites (round-1 drafts)

### soundcloud-audio-player-block-video-ads-AT1 (Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:169` (hero lead paragraph)
- Before: Listening to mixes and podcasts on SoundCloud desktop web often gets interrupted by mid-stream audio ads, Targetspot ad calls, and banner overlays.
- Draft: On soundcloud.com, Sweepr DeepBlock blocks the outside ad servers, such as Targetspot and Google's video ad server. Some audio ads come from SoundCloud's own servers, and those may still play.
- Status: final

### soundcloud-audio-player-block-video-ads-AT2 (Filler, Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:174` (answer box h2)
- Before: Which browser extension blocks audio ads and banner popups on SoundCloud Web Player?
- Draft: Can a browser extension block SoundCloud audio ads?
- Status: final

### soundcloud-audio-player-block-video-ads-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks SoundCloud's external audio/display ad infrastructure via static DNR rules (#210 ||targetspot.com^, #40 ||imasdk.googleapis.com^, #1–#3, #43–#44) while our maintained abp_filter_list.txt defines SoundCloud-specific selectors (||ads.soundcloud.com^$third-party, ||api-v2.soundcloud.com/ads*$xmlhttprequest, soundcloud.com##.adPlaceholder, soundcloud.com##.l-listen-ad).
- Draft: Partly. Sweepr DeepBlock blocks outside audio and banner ad servers on soundcloud.com. Ads sent from SoundCloud's own servers, and all ads in the app, are out of reach. Music in a background tab never gets put to sleep.
- Status: final

### soundcloud-audio-player-block-video-ads-AT4 (Feature-not-outcome)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:187` (bullet)
- Before: SoundCloud ABP Filter Definitions: Our daily maintained extension/rules/abp_filter_list.txt defines ||ads.soundcloud.com^$third-party, ||api-v2.soundcloud.com/ads*$xmlhttprequest, soundcloud.com##.adPlaceholder, and soundcloud.com##.l-listen-ad.
- Draft: Delete this bullet until the SoundCloud selectors ship in a loaded ruleset.
- Status: final

### soundcloud-audio-player-block-video-ads-AT5 (Filler, Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:184` (section intro)
- Before: Here is the exact technical split between what executes natively in MV3 and what lives in our filter definitions:
- Draft: What runs on soundcloud.com:
- Status: final

### soundcloud-audio-player-block-video-ads-AT6 (Filler, Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:167` (hero eyebrow badge)
- Before: v1.4.1 • SoundCloud Desktop Audio & Banner Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 13 times on this page.
- Status: final

### soundcloud-audio-player-block-video-ads-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### soundcloud-audio-player-block-video-ads-AT8 (Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on SoundCloud
- Status: final

### soundcloud-audio-player-block-video-ads-AT9 (Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:255` (first screenshot caption)
- Before: Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- Draft: Remove this caption with its image. Replace it only when a real capture from SoundCloud exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### soundcloud-audio-player-block-video-ads-AT10 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on SoundCloud free for 7 days
- Status: final

### soundcloud-audio-player-block-video-ads-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### soundcloud-audio-player-block-video-ads-AT12 (Filler)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:221` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download on Chrome, Edge, Brave, Opera, or Firefox.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Video & Page Ad Blocking is on.
- Status: final

### soundcloud-audio-player-block-video-ads-AT13 (Filler, Swap Test fail)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### soundcloud-audio-player-block-video-ads-AT14 (Feature-not-outcome)
- Where: `website/solutions/soundcloud-audio-player-block-video-ads.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 3)

- **soundcloud-audio-player-block-video-ads-AT1** approved R3. Before: Listening to mixes and podcasts on SoundCloud desktop web often gets interrupted by mid-stream audio ads, Targetspot ad calls, and banner overlays. -> Final: On soundcloud.com, Sweepr DeepBlock blocks outside ad servers such as Targetspot. Some audio ads come from SoundCloud's own servers and may still play. Its tab sleeper skips tabs playing sound, so your music keeps going.. Iteration note: R1 asked for a DeepBlock-specific fact; R2 overcorrected to lead with tab sleeping; R3 approved the version that leads with ads and keeps the audible-tab reassurance.
- **soundcloud-audio-player-block-video-ads-AT10** approved R3. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Play SoundCloud without outside ad servers. Iteration note: R1 cut the trial repeat; R2 caught a non-DeepBlock outcome; R3 approved the ad-server payoff.
- **soundcloud-audio-player-block-video-ads-AT11** approved R3. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Outside ad blocking and tab sleeping (which skips tabs playing sound) are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 made the paragraph page-specific and linked the account page; R2 replaced the made-up 'audible-tab protection' feature; R3 approved it.

## Proof of work to add

- DevTools Network capture of soundcloud.com showing targetspot.com blocked, dated.
- A note of how many tracks you played with DeepBlock on and how many audio ads still played, as a simple count.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 12.54 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/soundcloud-audio-player-block-video-ads.html:175 packs DNR rule numbers, file names and function names into the first answer (30 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/soundcloud-audio-player-block-video-ads.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on SoundCloud. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/soundcloud-audio-player-block-video-ads.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on SoundCloud. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (4 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/soundcloud-audio-player-block-video-ads.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 13 times inside <main>; 'Verified' 5 times; 'Honest' 2 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/soundcloud-audio-player-block-video-ads.html:221); 'Inspect Full Benchmarks →' (website/solutions/soundcloud-audio-player-block-video-ads.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/soundcloud-audio-player-block-video-ads.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/soundcloud-audio-player-block-video-ads.html:169, website/solutions/soundcloud-audio-player-block-video-ads.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/soundcloud-audio-player-block-video-ads.html:175 has 30 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__soundcloud-audio-player-block-video-ads.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/soundcloud-audio-player-block-video-ads.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/soundcloud-audio-player-block-video-ads.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of SoundCloud. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/soundcloud-audio-player-block-video-ads.html:246) promises evidence for SoundCloud; the four images are generic store slides (slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png). Fix: Rename to 'What it looks like on SoundCloud' and show one real capture of SoundCloud, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/soundcloud-audio-player-block-video-ads.html:288, after about 3476px of desktop scroll (docHeightPx 4176); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/soundcloud-audio-player-block-video-ads.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/soundcloud-audio-player-block-video-ads.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/soundcloud-audio-player-block-video-ads.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Error Prevention** (Fail): Hero website/solutions/soundcloud-audio-player-block-video-ads.html:169 promises to stop 'mid-stream audio ads'; scope website/solutions/soundcloud-audio-player-block-video-ads.html:212 says server-inserted audio spots 'cannot be stripped'. Fix: Lead draft states the limit up front.

## Responsive

- **desktop**: Body lines run to 91 characters (8 lines over 90ch). Evidence: render/solutions__soundcloud-audio-player-block-video-ads.json desktop.maxLineCh=91, longLinesOver90ch=8. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__soundcloud-audio-player-block-video-ads.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 7035px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__soundcloud-audio-player-block-video-ads.json mobile.docHeightPx=7035; grid at website/solutions/soundcloud-audio-player-block-video-ads.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__soundcloud-audio-player-block-video-ads.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/soundcloud-audio-player-block-video-ads.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/soundcloud-audio-player-block-video-ads.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/soundcloud-audio-player-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/soundcloud-audio-player-block-video-ads.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/soundcloud-audio-player-block-video-ads.html:249: slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.
- SoundCloud selectors are credited to a 'daily maintained' ABP list the extension does not load. Evidence: website/solutions/soundcloud-audio-player-block-video-ads.html:175, website/solutions/soundcloud-audio-player-block-video-ads.html:187; extension/rules/abp_filter_list.txt is not referenced by extension/manifest.json or any extension/*.js file (grep for 'abp_filter' returns nothing outside the file itself), so the selectors quoted from it do not run in v1.4.1.. Fix: Remove the ABP claims or ship the selectors as cosmetic rules in the content script.

## SaaS lifecycle

- **Discovery**: A searcher lands with a SoundCloud question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/soundcloud-audio-player-block-video-ads.html:175; first in-content CTA website/solutions/soundcloud-audio-player-block-video-ads.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/soundcloud-audio-player-block-video-ads.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/soundcloud-audio-player-block-video-ads.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/soundcloud-audio-player-block-video-ads". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/soundcloud-audio-player-block-video-ads.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 623 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=623; shared blocks at website/solutions/soundcloud-audio-player-block-video-ads.html:246, website/solutions/soundcloud-audio-player-block-video-ads.html:284, website/solutions/soundcloud-audio-player-block-video-ads.html:293. Fix: Add one block only this page can have: a dated capture or measurement from SoundCloud (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/soundcloud-audio-player-block-video-ads.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/soundcloud-audio-player-block-video-ads.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/soundcloud-audio-player-block-video-ads.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/soundcloud-audio-player-block-video-ads.html:249: generic Chrome Web Store slides not taken on SoundCloud; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/soundcloud-audio-player-block-video-ads.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__soundcloud-audio-player-block-video-ads`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.
- `SEO-solutions__soundcloud-audio-player-block-video-ads`: Slug says 'block-video-ads' for an audio player page; leave slug, but align meta description to say outside ad servers only. Why: Meta description promises more than the product does.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/soundcloud-audio-player-block-video-ads.html. Fix: Replace the paragraph at website/solutions/soundcloud-audio-player-block-video-ads.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/soundcloud-audio-player-block-video-ads.html. Fix: Use the aiTells drafts for website/solutions/soundcloud-audio-player-block-video-ads.html:169 and website/solutions/soundcloud-audio-player-block-video-ads.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/soundcloud-audio-player-block-video-ads.html. Fix: Delete the 'Verified Research' badge (website/solutions/soundcloud-audio-player-block-video-ads.html:230); rename the h2 at website/solutions/soundcloud-audio-player-block-video-ads.html:246 to 'What it looks like on SoundCloud'; delete the store-slide figures.
- **P1** Add one real capture from SoundCloud (A / Information Scent; effort Med, impact High). Files: website/solutions/soundcloud-audio-player-block-video-ads.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/soundcloud-audio-player-block-video-ads.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/soundcloud-audio-player-block-video-ads.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/soundcloud-audio-player-block-video-ads.html. Fix: website/solutions/soundcloud-audio-player-block-video-ads.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/soundcloud-audio-player-block-video-ads.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- soundcloud-audio-player-block-video-ads-AT1 round 1: rejected. Notes: Competitor Swap fail: 'blocks the outside ad servers, such as Targetspot' works word-for-word for AdGuard. 'Google's video ad server' reads oddly on an audio page. Lead with the listener's payoff and the DeepBlock-only fact the answer box already has: background tabs playing sound are never put to sleep (background.js:2549 checks tab.audible). Keep the honest last sentence. Revised: Leave SoundCloud playing in a background tab and Sweepr DeepBlock never puts it to sleep, because it skips tabs playing sound. It also blocks outside ad servers such as Targetspot. Some audio ads come from SoundCloud's own servers, and those may still play.
- soundcloud-audio-player-block-video-ads-AT1 round 2: rejected. Notes: Criterion 7: on an ad-blocker page ('SoundCloud Ad Blocker' in the H1), the hero now leads with tab sleeping, and 'never puts it to sleep' describes what the browser does anyway without DeepBlock. My R1 note pushed this too far. Lead with the ads, keep the honest limit, and make sleeping the reassurance: 'On soundcloud.com, Sweepr DeepBlock blocks outside ad servers such as Targetspot. Some audio ads come from SoundCloud's own servers and may still play. Its tab sleeper skips tabs playing sound, so your music keeps going.' Also, the second 'it' was ambiguous (the tab or DeepBlock?) Revised: On soundcloud.com, Sweepr DeepBlock blocks outside ad servers such as Targetspot. Some audio ads come from SoundCloud's own servers and may still play. Its tab sleeper skips tabs playing sound, so your music keeps going.
- soundcloud-audio-player-block-video-ads-AT2 round 1: approved. Notes: Approved. The exact question listeners ask; the paragraph answers 'Partly.' straight away.
- soundcloud-audio-player-block-video-ads-AT3 round 1: approved. Notes: Approved. Front-loaded 'Partly.', honest about first-party and app ads, and ends on a DeepBlock-only fact verified in code (audible tabs are skipped, background.js:2549).
- soundcloud-audio-player-block-video-ads-AT4 round 1: approved. Notes: Approved. abp_filter_list.txt is not in manifest rule_resources and no script loads it, so the bullet describes rules that do not run.
- soundcloud-audio-player-block-video-ads-AT5 round 1: approved. Notes: Approved. Short, site-specific lead-in that drops the 'exact technical split' filler.
- soundcloud-audio-player-block-video-ads-AT6 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 10 times; the higher count includes alt and attribute text.
- soundcloud-audio-player-block-video-ads-AT7 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- soundcloud-audio-player-block-video-ads-AT7 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- soundcloud-audio-player-block-video-ads-AT8 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not SoundCloud captures, and your own caption note in this batch says no real SoundCloud capture exists yet. 'What it looks like on SoundCloud' would present generic slides as SoundCloud proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated SoundCloud captures exist, use 'SoundCloud, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no SoundCloud captures. When dated captures exist, use: 'SoundCloud, with and without Sweepr DeepBlock'.
- soundcloud-audio-player-block-video-ads-AT8 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- soundcloud-audio-player-block-video-ads-AT9 round 1: approved. Notes: Approved. Removing a generic caption that implies SoundCloud proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- soundcloud-audio-player-block-video-ads-AT10 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the SoundCloud payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Keep SoundCloud playing in a background tab'. Keep it under 50 characters. Revised: Keep SoundCloud playing in a background tab
- soundcloud-audio-player-block-video-ads-AT10 round 2: rejected. Notes: Criterion 6: a background tab keeps playing without DeepBlock too, so this is not a DeepBlock outcome. My R1 example was wrong. Make the payoff the ad block: 'Play SoundCloud without outside ad servers' (under 45 characters). Revised: Play SoundCloud without outside ad servers
- soundcloud-audio-player-block-video-ads-AT11 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Outside ad blocking and audible-tab protection are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Outside ad blocking and audible-tab protection are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- soundcloud-audio-player-block-video-ads-AT11 round 2: rejected. Notes: 'audible-tab protection' is not a feature; it is an exception in the tab sleeper. Name the real Pro features: 'Outside ad blocking and tab sleeping (which skips tabs playing sound) are both Pro features.' Keep the rest as is. Revised: Outside ad blocking and tab sleeping (which skips tabs playing sound) are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- soundcloud-audio-player-block-video-ads-AT12 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Step 2 (:222) already says 'Keep Video & Page Ad Blocking enabled', so the draft duplicates it. Keep step 1 to the install, named for this site: 'Add Sweepr DeepBlock to the browser you play soundcloud.com in.' Revised: Add Sweepr DeepBlock to the browser you play soundcloud.com in.
- soundcloud-audio-player-block-video-ads-AT12 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- soundcloud-audio-player-block-video-ads-AT13 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'Lyrics & Guitar Tabs Ad Blocker', 'Dailymotion & Vimeo Embed Ad Blocker', 'Reduce Browser RAM & Speed Up Tabs', 'Mozilla Firefox (Desktop & Android)'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes for music and video sites'. Revised: More fixes for music and video sites
- soundcloud-audio-player-block-video-ads-AT13 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- soundcloud-audio-player-block-video-ads-AT14 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/soundcloud-audio-player-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/soundcloud-audio-player-block-video-ads.html:349)"
