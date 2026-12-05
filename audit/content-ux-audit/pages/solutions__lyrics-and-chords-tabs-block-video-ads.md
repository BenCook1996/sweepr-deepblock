# /solutions/lyrics-and-chords-tabs-block-video-ads

- File: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Rule IDs check out against static_ads_and_trackers.json (#26, #52, #53, #59, #60 match), but the page is the shared /solutions template with FKGL 14.06, 'Verified' labels on generic store slides, a pipeline artefact in the FAQ answer, and a settings label that does not exist in the extension.

**Summary:** Accurate network list wrapped in templated, jargon-heavy copy that a guitarist cannot use; the proof shown is not from a tab site.

## AI tells and rewrites (round-1 drafts)

### lyrics-and-chords-tabs-block-video-ads-AT1 (Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:169` (hero lead paragraph)
- Before: Trying to play along with chord charts on Ultimate Guitar or lyrics portals is impossible when floating video players, Mediavine/AdThrive banners, and popunder overlays jump across the screen mid-song.
- Draft: Ultimate Guitar and lyrics sites float video players and banners over the chords while you play. Sweepr DeepBlock blocks those ad networks before they load, so the chord sheet stops jumping.
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT2 (Filler, Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:174` (answer box h2)
- Before: How to Block Video Ads on Song Lyrics & Guitar Tab Portals?
- Draft: What gets blocked on guitar tab and lyrics sites
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks the ad stack used by lyrics and guitar tab sites, including Taboola/Outbrain (#4, #5), Mediavine/AdThrive (#52, #53), Teads/Connatix/Primis (#26, #59, #60), and PopAds (#34), collapses #div-gpt-ad banners via UNIVERSAL_AD_COSMETIC_CSS, and lets you zap sticky floating promo bars with Hide Element so chord auto-scroll stays visible.
- Draft: Sweepr DeepBlock blocks the ad networks these sites use, such as Mediavine, AdThrive, Teads and Connatix. The blocks target ad servers, not the tab page, so auto-scroll is left alone. If the site shows its own upgrade banner, right-click it and hide it.
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT4 (Filler)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:239` (FAQ answer)
- Before: Yes, all Ultimate Guitar web tab guides consolidated here are covered on desktop browsers and Firefox Android.
- Draft: Yes. It works on Ultimate Guitar in Chrome, Edge, Brave, Opera and Firefox, and in Firefox on Android. It does not work inside the Ultimate Guitar app.
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT5 (Hedged/neutral)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:223` (setup step 3)
- Before: Protect active practice tabs from snoozing: Keep your active song tab focused or add your favorite chord site to Never Snooze during rehearsal.
- Draft: Keep your practice tab awake: on the chord page, open the Sweepr DeepBlock popup and click Keep Site Awake.
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT6 (Feature-not-outcome)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:200` (table cell)
- Before: Mediavine / AdThrive / GPT bannersStatic DNR (#1, #2, #52, #53) + CSSStops layout shift during song playback
- Draft: Ad slots collapse, so the chords stop moving (add a measured CLS figure here once captured).
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:167` (hero eyebrow badge)
- Before: v1.4.1 • Lyrics, Chords & Ultimate Guitar Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 13 times on this page.
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT8 (Filler, Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT9 (Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on Ultimate Guitar and lyrics sites
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT10 (Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:255` (first screenshot caption)
- Before: Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- Draft: Remove this caption with its image. Replace it only when a real capture from Ultimate Guitar and lyrics sites exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on your tab sites free for 7 days
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT12 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT13 (Filler)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:221` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking and Auto-Decline Cookie Pop-Ups active.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Video & Page Ad Blocking is on.
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT14 (Filler, Swap Test fail)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### lyrics-and-chords-tabs-block-video-ads-AT15 (Feature-not-outcome)
- Where: `website/solutions/lyrics-and-chords-tabs-block-video-ads.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **lyrics-and-chords-tabs-block-video-ads-AT1** approved R2. Before: Trying to play along with chord charts on Ultimate Guitar or lyrics portals is impossible when floating video players, Mediavine/AdThrive banners, and popunder overlays jump across the screen mid-song. -> Final: Ultimate Guitar and lyrics sites float video players and banners over the chords while you play. Sweepr DeepBlock's ad rules stop the Teads, Connatix and Primis players loading and collapse the empty slots, so the chords stay put.. Iteration note: R1 caught a swap-test fail and a network-block/slot-collapse mismatch; R2 names the Teads, Connatix and Primis rules and the slot collapse.
- **lyrics-and-chords-tabs-block-video-ads-AT2** approved R2. Before: How to Block Video Ads on Song Lyrics & Guitar Tab Portals? -> Final: Which video ads Sweepr DeepBlock blocks on tab sites. Iteration note: R1 restored the 'video ads' keyword dropped from the answer-box h2; R2 kept it under 60 characters.
- **lyrics-and-chords-tabs-block-video-ads-AT3** approved R2. Before: SWEEPR Deepblock v1.4.1 blocks the ad stack used by lyrics and guitar tab sites, including Taboola/Outbrain (#4, #5), Mediavine/AdThrive (#52, #53), Teads/Connatix/Primis (#26, #59, #60), and PopAds (#34), collapses #div-gpt-ad banners via UNIVERSAL_AD_COSMETIC_CSS, and lets you zap sticky floating promo bars with Hide Element so chord auto-scroll stays visible. -> Final: Sweepr DeepBlock blocks the ad networks Ultimate Guitar and lyrics sites use, such as Mediavine, AdThrive, Teads and Connatix. The blocks target ad servers, not the tab page, so auto-scroll is left alone. If the site shows its own upgrade banner, right-click it and choose Hide distracting element on this page.. Iteration note: R1 replaced the vague 'these sites' and named the real right-click menu item; R2 applied both.
- **lyrics-and-chords-tabs-block-video-ads-AT6** approved R2. Before: Mediavine / AdThrive / GPT bannersStatic DNR (#1, #2, #52, #53) + CSSStops layout shift during song playback -> Final: Empty ad slots collapse, so the chord lines stop jumping when ads load.. Iteration note: R1 removed an editor note from the cell and the wrong 'chords stop moving'; R2 says the chord lines stop jumping.
- **lyrics-and-chords-tabs-block-video-ads-AT8** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **lyrics-and-chords-tabs-block-video-ads-AT9** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no Ultimate Guitar and lyrics sites captures. When dated captures exist, use: 'Ultimate Guitar and lyrics sites, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **lyrics-and-chords-tabs-block-video-ads-AT11** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Keep the chord sheet still while you play. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **lyrics-and-chords-tabs-block-video-ads-AT12** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Ad blocking, ad-slot collapsing and the right-click hide tool are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **lyrics-and-chords-tabs-block-video-ads-AT13** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking and Auto-Decline Cookie Pop-Ups active. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on an Ultimate Guitar tab and check that Video & Page Ad Blocking is on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **lyrics-and-chords-tabs-block-video-ads-AT14** approved R2. Before: Related Verified Guides & Solutions -> Final: More fixes: SoundCloud, study sites, cookie pop-ups, pop-unders. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- A 20-second screen recording of one Ultimate Guitar tab page with auto-scroll running, DeepBlock off then on, placed in the captures section.
- A CLS reading (Chrome DevTools Performance panel) for the same page with and without DeepBlock, to back 'Stops layout shift'. Put the two numbers in the table row at line 200.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 14.06 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/lyrics-and-chords-tabs-block-video-ads.html:175 packs DNR rule numbers, file names and function names into the first answer (49 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/lyrics-and-chords-tabs-block-video-ads.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on Ultimate Guitar and lyrics sites. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/lyrics-and-chords-tabs-block-video-ads.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on Ultimate Guitar and lyrics sites. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (4 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 13 times inside <main>; 'Verified' 5 times; 'Honest' 2 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:221); 'Inspect Full Benchmarks →' (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:169, website/solutions/lyrics-and-chords-tabs-block-video-ads.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.
- **Front-Load Information** (Needs Work): website/solutions/lyrics-and-chords-tabs-block-video-ads.html:239 'all Ultimate Guitar web tab guides consolidated here are covered' is a leftover from merging pages and does not answer the question. Fix: Use the FAQ answer draft in aiTells.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/lyrics-and-chords-tabs-block-video-ads.html:175 has 49 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__lyrics-and-chords-tabs-block-video-ads.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/lyrics-and-chords-tabs-block-video-ads.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/lyrics-and-chords-tabs-block-video-ads.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of Ultimate Guitar and lyrics sites. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:246) promises evidence for Ultimate Guitar and lyrics sites; the four images are generic store slides (slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png). Fix: Rename to 'What it looks like on Ultimate Guitar and lyrics sites' and show one real capture of Ultimate Guitar and lyrics sites, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/lyrics-and-chords-tabs-block-video-ads.html:288, after about 3431px of desktop scroll (docHeightPx 4131); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/lyrics-and-chords-tabs-block-video-ads.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Error Prevention** (Fail): website/solutions/lyrics-and-chords-tabs-block-video-ads.html:223 sends users to 'Never Snooze'. The popup control is labelled 'Keep Site Awake' (extension/popup.js:383); there is no 'Never Snooze' setting or 'Settings > Never Snooze' path in extension/popup.html. Fix: Name the real control: 'Open the Sweepr DeepBlock popup on this site and click Keep Site Awake.'
- **Mental Model** (Needs Work): website/solutions/lyrics-and-chords-tabs-block-video-ads.html:223 describes a settings path that does not match the popup. Fix: Match the words on the page to the words in the popup.

## Responsive

- **desktop**: Body lines run to 91 characters (11 lines over 90ch). Evidence: render/solutions__lyrics-and-chords-tabs-block-video-ads.json desktop.maxLineCh=91, longLinesOver90ch=11. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__lyrics-and-chords-tabs-block-video-ads.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6804px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__lyrics-and-chords-tabs-block-video-ads.json mobile.docHeightPx=6804; grid at website/solutions/lyrics-and-chords-tabs-block-video-ads.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__lyrics-and-chords-tabs-block-video-ads.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/lyrics-and-chords-tabs-block-video-ads.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/lyrics-and-chords-tabs-block-video-ads.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/lyrics-and-chords-tabs-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/lyrics-and-chords-tabs-block-video-ads.html:249: slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.

## SaaS lifecycle

- **Discovery**: A searcher lands with a Ultimate Guitar and lyrics sites question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/lyrics-and-chords-tabs-block-video-ads.html:175; first in-content CTA website/solutions/lyrics-and-chords-tabs-block-video-ads.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/lyrics-and-chords-tabs-block-video-ads.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.
- **Adoption**: Step 3 names a setting that does not exist, so a new user cannot follow it. Evidence: website/solutions/lyrics-and-chords-tabs-block-video-ads.html:223; extension/popup.js:383. Fix: Name the 'Keep Site Awake' button.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/lyrics-and-chords-tabs-block-video-ads.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/lyrics-and-chords-tabs-block-video-ads". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/lyrics-and-chords-tabs-block-video-ads.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 684 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=684; shared blocks at website/solutions/lyrics-and-chords-tabs-block-video-ads.html:246, website/solutions/lyrics-and-chords-tabs-block-video-ads.html:284, website/solutions/lyrics-and-chords-tabs-block-video-ads.html:293. Fix: Add one block only this page can have: a dated capture or measurement from Ultimate Guitar and lyrics sites (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/lyrics-and-chords-tabs-block-video-ads.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/lyrics-and-chords-tabs-block-video-ads.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/lyrics-and-chords-tabs-block-video-ads.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/lyrics-and-chords-tabs-block-video-ads.html:249: generic Chrome Web Store slides not taken on Ultimate Guitar and lyrics sites; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/lyrics-and-chords-tabs-block-video-ads.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__lyrics-and-chords-tabs-block-video-ads`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/lyrics-and-chords-tabs-block-video-ads.html. Fix: Replace the paragraph at website/solutions/lyrics-and-chords-tabs-block-video-ads.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/lyrics-and-chords-tabs-block-video-ads.html. Fix: Use the aiTells drafts for website/solutions/lyrics-and-chords-tabs-block-video-ads.html:169 and website/solutions/lyrics-and-chords-tabs-block-video-ads.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/lyrics-and-chords-tabs-block-video-ads.html. Fix: Delete the 'Verified Research' badge (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:230); rename the h2 at website/solutions/lyrics-and-chords-tabs-block-video-ads.html:246 to 'What it looks like on Ultimate Guitar and lyrics sites'; delete the store-slide figures.
- **P1** Add one real capture from Ultimate Guitar and lyrics sites (A / Information Scent; effort Med, impact High). Files: website/solutions/lyrics-and-chords-tabs-block-video-ads.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/lyrics-and-chords-tabs-block-video-ads.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/lyrics-and-chords-tabs-block-video-ads.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/lyrics-and-chords-tabs-block-video-ads.html. Fix: website/solutions/lyrics-and-chords-tabs-block-video-ads.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/lyrics-and-chords-tabs-block-video-ads.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- lyrics-and-chords-tabs-block-video-ads-AT1 round 1: rejected. Notes: Competitor Swap fail: 'Sweepr DeepBlock blocks those ad networks before they load' works word-for-word for uBlock Origin Lite or AdGuard. Mechanism mismatch: blocking networks does not stop the sheet 'jumping'; collapsing the empty ad slots does (cosmetic CSS, :187). Name the specific players and the slot collapse, e.g. 'Sweepr DeepBlock's ad rules stop the Teads, Connatix and Primis players loading and collapse the empty slots, so the chords stay put.' Keep sentence 1 as is. Revised: Ultimate Guitar and lyrics sites float video players and banners over the chords while you play. Sweepr DeepBlock's ad rules stop the Teads, Connatix and Primis players loading and collapse the empty slots, so the chords stay put.
- lyrics-and-chords-tabs-block-video-ads-AT2 round 1: rejected. Notes: Information scent: this answer-box h2 answers the page's target query, and the slug and H1 are about 'block video ads'. The draft drops it and becomes the generic 'What Sweepr DeepBlock does on X' pattern used across the batch. Keep the job word and the site, e.g. 'Which video ads Sweepr DeepBlock blocks on tab sites'. Stay under 60 characters. Revised: Which video ads Sweepr DeepBlock blocks on tab sites
- lyrics-and-chords-tabs-block-video-ads-AT3 round 1: rejected. Notes: Criterion 7/8: the answer box opens with 'Sweepr DeepBlock' but then says 'these sites', which has no antecedent when this paragraph is quoted on its own (answer boxes are lifted into search snippets). Replace 'these sites' with 'Ultimate Guitar and lyrics sites'. Competitor Swap: 'right-click it and hide it' is the DeepBlock-specific step; name the actual menu item, 'Hide distracting element on this page', so the reader can find it. Keep 'The blocks target ad servers, not the tab page, so auto-scroll is left alone.' Revised: Sweepr DeepBlock blocks the ad networks Ultimate Guitar and lyrics sites use, such as Mediavine, AdThrive, Teads and Connatix. The blocks target ad servers, not the tab page, so auto-scroll is left alone. If the site shows its own upgrade banner, right-click it and choose Hide distracting element on this page.
- lyrics-and-chords-tabs-block-video-ads-AT4 round 1: approved. Notes: Approved. Front-loaded 'Yes.', the browser list matches the canonical live platforms (no Safari), and the app limitation is honest and site-specific.
- lyrics-and-chords-tabs-block-video-ads-AT5 round 1: approved. Notes: Approved. Uses the real popup control ('Keep Site Awake', popup.js:383), not the non-existent 'Never Snooze' setting; site-specific and a clear action.
- lyrics-and-chords-tabs-block-video-ads-AT6 round 1: rejected. Notes: Two problems. (1) The parenthetical is an editor note mixed into the cell copy; move '(add a measured CLS figure...)' to proofOfWork so the cell can ship as is. (2) 'the chords stop moving' is wrong on a page about auto-scroll: the chords are meant to move. Say what stops: 'Empty ad slots collapse, so the chord lines stop jumping when ads load.' Revised: Empty ad slots collapse, so the chord lines stop jumping when ads load.
- lyrics-and-chords-tabs-block-video-ads-AT7 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 10 times; the higher count includes alt and attribute text.
- lyrics-and-chords-tabs-block-video-ads-AT8 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- lyrics-and-chords-tabs-block-video-ads-AT9 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not Ultimate Guitar and lyrics sites captures, and your own caption note in this batch says no real Ultimate Guitar and lyrics sites capture exists yet. 'What it looks like on Ultimate Guitar and lyrics sites' would present generic slides as Ultimate Guitar and lyrics sites proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated Ultimate Guitar and lyrics sites captures exist, use 'Ultimate Guitar and lyrics sites, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no Ultimate Guitar and lyrics sites captures. When dated captures exist, use: 'Ultimate Guitar and lyrics sites, with and without Sweepr DeepBlock'.
- lyrics-and-chords-tabs-block-video-ads-AT10 round 1: approved. Notes: Approved. Removing a generic caption that implies Ultimate Guitar and lyrics sites proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- lyrics-and-chords-tabs-block-video-ads-AT11 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the Ultimate Guitar and lyrics sites payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Keep the chord sheet still while you play'. Keep it under 50 characters. Revised: Keep the chord sheet still while you play
- lyrics-and-chords-tabs-block-video-ads-AT12 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Ad blocking, ad-slot collapsing and the right-click hide tool are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Ad blocking, ad-slot collapsing and the right-click hide tool are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- lyrics-and-chords-tabs-block-video-ads-AT13 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Add Sweepr DeepBlock to your browser, then open the popup on an Ultimate Guitar tab and check that Video & Page Ad Blocking is on. Revised: Add Sweepr DeepBlock to your browser, then open the popup on an Ultimate Guitar tab and check that Video & Page Ad Blocking is on.
- lyrics-and-chords-tabs-block-video-ads-AT14 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'SoundCloud Web Ad Blocker', 'Student Study Hubs Ad Blocker', 'Auto-Reject Cookie Banners (UK & EU)', 'Stop Malvertising Popunders & Redirects'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes: SoundCloud, study sites, cookie pop-ups, pop-unders'. Revised: More fixes: SoundCloud, study sites, cookie pop-ups, pop-unders
- lyrics-and-chords-tabs-block-video-ads-AT15 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/lyrics-and-chords-tabs-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/lyrics-and-chords-tabs-block-video-ads.html:349)"
