# /solutions/manga-comic-readers-block-video-ads

- File: `website/solutions/manga-comic-readers-block-video-ads.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Rule IDs are real (#34-#36, #68, #76, #219, #278 match the ruleset) and the scope note is fair, but the page reads as generated: a keyword-stuffed question H2, a stray ' ,  ' left by em-dash stripping, a cryptominer overclaim, and a FAQ question copied onto two sibling pages.

**Summary:** The popunder tab-killer is a genuine differentiator, but it is buried under rule numbers and template blocks shared with the MangaDex and Webtoon pages.

## AI tells and rewrites (round-1 drafts)

### manga-comic-readers-block-video-ads-AT1 (Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:169` (hero lead paragraph)
- Before: Unofficial manga and comic reader portals frequently overlay chapter pages with click-triggered popunders, explicit ad frames, and forced redirect tabs.
- Draft: Unofficial manga sites often open a new ad tab when you tap a page. Sweepr DeepBlock blocks the pop-under networks they use and closes any ad tab that still opens.
- Status: final

### manga-comic-readers-block-video-ads-AT2 (Filler, Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:174` (answer box h2)
- Before: How does SWEEPR Deepblock address "how to block ads on manga sites" (Stop Pop-Unders & Redirects on Manga Readers)?
- Draft: What Sweepr DeepBlock does on manga reader sites
- Status: final

### manga-comic-readers-block-video-ads-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks the ad and popunder networks common on manga portals via static DNR rules (popads.net #34, popcash.net #35, propellerads.com #36, exoclick.com #68, juicyads.com #76, adsterra.com #219, adsco.re #278), auto-closes spawned popunder tabs via POPUNDER_TAB_URL_REGEX, and blocks 18 cryptominers (#101–#118) while leaving chapter image CDNs untouched.
- Draft: It blocks the pop-under networks these sites use, such as PopAds, PopCash, PropellerAds and Adsterra. If an ad tab still opens, it closes it and takes you back to your chapter. Chapter images come from the site itself, so they still load.
- Status: final

### manga-comic-readers-block-video-ads-AT4 (Em-dash)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:201` (table cell)
- Before: PopAds / PopCash / Adsterra / ExoClickStatic DNR (#34-#36, #68, #76, #219, #278)None , chapter panels load normally
- Draft: None. Chapter images load as normal.
- Status: final

### manga-comic-readers-block-video-ads-AT5 (Feature-not-outcome)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:188` (bullet)
- Before: Cryptominer protection: cryptominers.json (#101–#118) drops WebAssembly/WebSocket mining scripts before CPU spikes occur.
- Draft: Crypto-miner blocking: 18 known mining domains are blocked, so their scripts never download and your fan stays quiet.
- Status: final

### manga-comic-readers-block-video-ads-AT6 (Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:235` (FAQ h3)
- Before: How do MV3 cosmetic filters and Element Zapper remove promotional end-cards and popups on webcomic/novel sites without breaking chapter images?
- Draft: Will hiding an ad break the chapter images?
- Status: final

### manga-comic-readers-block-video-ads-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:167` (hero eyebrow badge)
- Before: v1.4.1 • Manga Reader Pop-Under Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 15 times on this page.
- Status: final

### manga-comic-readers-block-video-ads-AT8 (Filler, Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:231` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### manga-comic-readers-block-video-ads-AT9 (Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:247` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on manga reader sites
- Status: final

### manga-comic-readers-block-video-ads-AT10 (Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:256` (first screenshot caption)
- Before: Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- Draft: Remove this caption with its image. Replace it only when a real capture from manga reader sites exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### manga-comic-readers-block-video-ads-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:285` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on manga reader sites free for 7 days
- Status: final

### manga-comic-readers-block-video-ads-AT12 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:286` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### manga-comic-readers-block-video-ads-AT13 (Filler)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:222` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking enabled.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Video & Page Ad Blocking is on.
- Status: final

### manga-comic-readers-block-video-ads-AT14 (Filler, Swap Test fail)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:295` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### manga-comic-readers-block-video-ads-AT15 (Feature-not-outcome)
- Where: `website/solutions/manga-comic-readers-block-video-ads.html:347` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 3)

- **manga-comic-readers-block-video-ads-AT1** approved R3. Before: Unofficial manga and comic reader portals frequently overlay chapter pages with click-triggered popunders, explicit ad frames, and forced redirect tabs. -> Final: Unofficial manga sites often open a new ad tab when you click a page. Sweepr DeepBlock blocks the pop-under networks they use. If a PopAds, PopCash or PropellerAds tab still opens, it closes it and takes you back to your chapter.. Iteration note: R1 scoped the tab closer to known networks; R2 split the run-on; R3 approved it naming the three networks the tab closer matches.

## Proof of work to add

- A short recording on one unofficial manga reader: tap a page with DeepBlock off (ad tab opens), then on (tab opens and closes, focus returns). Caption with site type, date and browser, not the site name if it hosts pirated content.
- A DevTools Network screenshot filtered to 'popads|propellerads|adsterra' showing (blocked:other) on a manga reader page.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 13.23 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/manga-comic-readers-block-video-ads.html:175 packs DNR rule numbers, file names and function names into the first answer (48 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/manga-comic-readers-block-video-ads.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on manga reader sites. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/manga-comic-readers-block-video-ads.html:286 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on manga reader sites. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (6 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/manga-comic-readers-block-video-ads.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 15 times inside <main>; 'Verified' 5 times; 'Honest' 1 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/manga-comic-readers-block-video-ads.html:222); 'Inspect Full Benchmarks →' (website/solutions/manga-comic-readers-block-video-ads.html:248); secondary CTA 'Compare Pro Plans' (website/solutions/manga-comic-readers-block-video-ads.html:290). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/manga-comic-readers-block-video-ads.html:169, website/solutions/manga-comic-readers-block-video-ads.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.
- **Front-Load Information** (Needs Work): website/solutions/manga-comic-readers-block-video-ads.html:174 answer h2 quotes a search query in quote marks and repeats the title in brackets. Fix: Use the answer-box h2 draft.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/manga-comic-readers-block-video-ads.html:175 has 48 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__manga-comic-readers-block-video-ads.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/manga-comic-readers-block-video-ads.html:231, 'Verified v1.4.1 Product & Network Captures' website/solutions/manga-comic-readers-block-video-ads.html:247, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of manga reader sites. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/manga-comic-readers-block-video-ads.html:247) promises evidence for manga reader sites; the four images are generic store slides (slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png). Fix: Rename to 'What it looks like on manga reader sites' and show one real capture of manga reader sites, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/manga-comic-readers-block-video-ads.html:289, after about 3418px of desktop scroll (docHeightPx 4118); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/manga-comic-readers-block-video-ads.html:316 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/manga-comic-readers-block-video-ads.html:316) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/manga-comic-readers-block-video-ads.html:346), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Information Scent** (Fail): website/solutions/manga-comic-readers-block-video-ads.html:235 reuses a stock FAQ question shared with mangadex-web-reader-block-video-ads and webtoon-manhwa-readers-block-video-ads; it does not name manga readers. Fix: Replace with a question a real visitor to this site asks (draft in aiTells).

## Responsive

- **desktop**: Body lines run to 91 characters (11 lines over 90ch). Evidence: render/solutions__manga-comic-readers-block-video-ads.json desktop.maxLineCh=91, longLinesOver90ch=11. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__manga-comic-readers-block-video-ads.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6799px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__manga-comic-readers-block-video-ads.json mobile.docHeightPx=6799; grid at website/solutions/manga-comic-readers-block-video-ads.html:250 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__manga-comic-readers-block-video-ads.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/manga-comic-readers-block-video-ads.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/manga-comic-readers-block-video-ads.html:285-290. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/manga-comic-readers-block-video-ads.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/manga-comic-readers-block-video-ads.html:350). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/manga-comic-readers-block-video-ads.html:250: slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.

## SaaS lifecycle

- **Discovery**: A searcher lands with a manga reader sites question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/manga-comic-readers-block-video-ads.html:175; first in-content CTA website/solutions/manga-comic-readers-block-video-ads.html:289. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/manga-comic-readers-block-video-ads.html:289; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/manga-comic-readers-block-video-ads.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/manga-comic-readers-block-video-ads". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/manga-comic-readers-block-video-ads.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 636 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=636; shared blocks at website/solutions/manga-comic-readers-block-video-ads.html:247, website/solutions/manga-comic-readers-block-video-ads.html:285, website/solutions/manga-comic-readers-block-video-ads.html:294. Fix: Add one block only this page can have: a dated capture or measurement from manga reader sites (see proofOfWork).
- Keyword cannibalisation: this page, /solutions/mangadex-web-reader-block-video-ads and /solutions/webtoon-manhwa-readers-block-video-ads share the same answer pattern, rule list and FAQ question. Evidence: website/solutions/manga-comic-readers-block-video-ads.html:175 vs mangadex :175 and webtoon :175 (same rule list #34-#36, #68, #219). Fix: Keep this page as the general manga page. Give MangaDex and Webtoon pages only content unique to those sites, and link them from here.

## What to delete / cut

- Hero badge website/solutions/manga-comic-readers-block-video-ads.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/manga-comic-readers-block-video-ads.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/manga-comic-readers-block-video-ads.html:231: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/manga-comic-readers-block-video-ads.html:250: generic Chrome Web Store slides not taken on manga reader sites; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/manga-comic-readers-block-video-ads.html:319-338: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__manga-comic-readers-block-video-ads`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.
- `SEO-solutions__manga-comic-readers-block-video-ads`: Slug says 'block-video-ads' but the page is about pop-unders; consider a 301 to a '-stop-popunders' slug after the prune gate. Why: Information scent: the slug promises video ads that the page never covers. Defender should weigh the existing ranking for the current slug.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/manga-comic-readers-block-video-ads.html. Fix: Replace the paragraph at website/solutions/manga-comic-readers-block-video-ads.html:286 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/manga-comic-readers-block-video-ads.html. Fix: Use the aiTells drafts for website/solutions/manga-comic-readers-block-video-ads.html:169 and website/solutions/manga-comic-readers-block-video-ads.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/manga-comic-readers-block-video-ads.html. Fix: Delete the 'Verified Research' badge (website/solutions/manga-comic-readers-block-video-ads.html:231); rename the h2 at website/solutions/manga-comic-readers-block-video-ads.html:247 to 'What it looks like on manga reader sites'; delete the store-slide figures.
- **P1** Add one real capture from manga reader sites (A / Information Scent; effort Med, impact High). Files: website/solutions/manga-comic-readers-block-video-ads.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/manga-comic-readers-block-video-ads.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/manga-comic-readers-block-video-ads.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/manga-comic-readers-block-video-ads.html. Fix: website/solutions/manga-comic-readers-block-video-ads.html:346: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/manga-comic-readers-block-video-ads.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- manga-comic-readers-block-video-ads-AT1 round 1: rejected. Notes: Criterion 6 (overclaim): 'closes any ad tab that still opens' is not true. The tab closer only matches known pop-under addresses (POPUNDER_TAB_URL_REGEX, background.js:2296), and Adsterra, named in the answer box, is not in that list. Also 'tap' implies phone; most readers click. Use: 'closes ad tabs from known pop-under networks and takes you back to your chapter' (background.js refocuses the opener tab, :2341). That refocus is also the DeepBlock-specific fact that passes the Swap Test. Revised: Unofficial manga sites often open a new ad tab when you click a page. Sweepr DeepBlock blocks the pop-under networks they use, closes ad tabs from known pop-under networks, and takes you back to your chapter.
- manga-comic-readers-block-video-ads-AT1 round 2: rejected. Notes: Criterion 5 and 10: sentence 2 is now a three-verb run that says 'pop-under networks' twice ('blocks the pop-under networks they use, closes ad tabs from known pop-under networks, and takes you back'). Split it into two sentences and say it once: 'Sweepr DeepBlock blocks the pop-under networks they use. If one of their ad tabs still opens, it closes it and takes you back to your chapter.' Revised: Unofficial manga sites often open a new ad tab when you click a page. Sweepr DeepBlock blocks the pop-under networks they use. If a PopAds, PopCash or PropellerAds tab still opens, it closes it and takes you back to your chapter.
- manga-comic-readers-block-video-ads-AT2 round 1: rejected. Notes: Information scent: this answer-box h2 answers the page's target query, and the slug and H1 are about 'block ads and pop-under redirects'. The draft drops it and becomes the generic 'What Sweepr DeepBlock does on X' pattern used across the batch. Keep the job word and the site, e.g. 'How Sweepr DeepBlock stops pop-unders on manga sites'. Stay under 60 characters. Revised: How Sweepr DeepBlock stops pop-unders on manga sites
- manga-comic-readers-block-video-ads-AT2 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- manga-comic-readers-block-video-ads-AT3 round 1: rejected. Notes: Criterion 7/8: the answer box opens with 'It', which has no antecedent when this paragraph is quoted on its own (answer boxes are lifted into search snippets). Start with 'Sweepr DeepBlock'. (2) 'If an ad tab still opens, it closes it' overclaims; scope it to the networks the tab closer knows: 'If a PopAds, PopCash or PropellerAds tab opens, it closes it and takes you back to your chapter.' (3) 'Chapter images come from the site itself' is often false: many readers serve images from separate image hosts. Say what is true: 'Chapter images are not on ad-network addresses, so they still load.' Revised: Sweepr DeepBlock blocks the pop-under networks manga sites use, such as PopAds, PopCash, PropellerAds and Adsterra. If a PopAds, PopCash or PropellerAds tab opens, it closes it and takes you back to your chapter. Chapter images are not on ad-network addresses, so they still load.
- manga-comic-readers-block-video-ads-AT3 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- manga-comic-readers-block-video-ads-AT4 round 1: approved. Notes: Approved. Answers the 'side effect' column in the first word and drops the em-dash-style comma splice.
- manga-comic-readers-block-video-ads-AT5 round 1: approved. Notes: Approved. '18' matches cryptominers.json exactly (rules 101-118, all mining domains), the mechanism is stated (scripts never download), and the outcome is plain.
- manga-comic-readers-block-video-ads-AT6 round 1: approved. Notes: Approved. The existing answer (:236) answers this question exactly (only the picked box is hidden, chapter images stay), and 'chapter images' keeps it specific to manga readers.
- manga-comic-readers-block-video-ads-AT7 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 12 times; the higher count includes alt and attribute text.
- manga-comic-readers-block-video-ads-AT8 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- manga-comic-readers-block-video-ads-AT8 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- manga-comic-readers-block-video-ads-AT9 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not manga reader sites captures, and your own caption note in this batch says no real manga reader sites capture exists yet. 'What it looks like on manga reader sites' would present generic slides as manga reader sites proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated manga reader sites captures exist, use 'manga reader sites, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no manga reader sites captures. When dated captures exist, use: 'Manga reader sites, with and without Sweepr DeepBlock'.
- manga-comic-readers-block-video-ads-AT9 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- manga-comic-readers-block-video-ads-AT10 round 1: approved. Notes: Approved. Removing a generic caption that implies manga reader sites proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- manga-comic-readers-block-video-ads-AT11 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the manga reader sites payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Read the next chapter without a pop-under tab'. Keep it under 50 characters. Revised: Read the next chapter without a pop-under tab
- manga-comic-readers-block-video-ads-AT11 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- manga-comic-readers-block-video-ads-AT12 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Pop-under blocking, ad-tab closing and miner blocking are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Pop-under blocking, ad-tab closing and miner blocking are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- manga-comic-readers-block-video-ads-AT12 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- manga-comic-readers-block-video-ads-AT13 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Add Sweepr DeepBlock to your browser, then open the popup on your manga reader and check that Video & Page Ad Blocking is on. Revised: Add Sweepr DeepBlock to your browser, then open the popup on your manga reader and check that Video & Page Ad Blocking is on.
- manga-comic-readers-block-video-ads-AT13 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- manga-comic-readers-block-video-ads-AT14 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'MangaDex Web Reader Clean Mode', 'Webtoon & Manhwa Ad Blocker', 'Stop Malvertising Popunders & Redirects', 'Block In-Browser Crypto Miners'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes for manga and webtoon readers'. Revised: More fixes for manga and webtoon readers
- manga-comic-readers-block-video-ads-AT14 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- manga-comic-readers-block-video-ads-AT15 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/manga-comic-readers-block-video-ads.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/manga-comic-readers-block-video-ads.html:350)"
