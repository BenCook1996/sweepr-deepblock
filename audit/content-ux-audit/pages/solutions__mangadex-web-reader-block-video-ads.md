# /solutions/mangadex-web-reader-block-video-ads

- File: `website/solutions/mangadex-web-reader-block-video-ads.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** The page takes a useful stance (the real site has no ads; pop-ups mean a copy site) but states unbacked facts about MangaDex's funding, has an answer h2 about video ads the page itself says do not exist, and shows a store slide captioned 'AI slop' that actually shows the tracking-link stripper.

**Summary:** A good idea for a page (check the domain) let down by unsourced claims and a mismatched slug, h2 and screenshots.

## AI tells and rewrites (round-1 drafts)

### mangadex-web-reader-block-video-ads-AT1 (Filler)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:169` (hero lead paragraph)
- Before: Important truth up front: the official mangadex.org reader is completely ad-free. Users only hit popunders and video ads when landing on unofficial MangaDex clone/mirror domains or clicking outbound tracker links.
- Draft: If you see pop-unders while reading MangaDex, check the address bar. Copy sites use pop-under ad networks. Sweepr DeepBlock blocks those networks and closes the ad tabs that get through.
- Status: final

### mangadex-web-reader-block-video-ads-AT2 (Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:174` (answer box h2)
- Before: How to Block Video Ads on MangaDex & Digital Manga Readers?
- Draft: Why you see pop-ups when you look for MangaDex
- Status: final

### mangadex-web-reader-block-video-ads-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:175` (answer box paragraph)
- Before: Official mangadex.org runs zero programmatic display or video ads. When users encounter popunders or redirects searching for MangaDex, they have usually landed on an unofficial clone/mirror domain. SWEEPR Deepblock v1.4.1 blocks popunder networks (#34–#36, #68, #219, #278) on clone sites, closes spawned popunder tabs via POPUNDER_TAB_URL_REGEX, strips 229 tracking parameters on outbound creator/NamiComi links, and snoozes multi-chapter tabs with Alt+Shift+Z.
- Draft: Pop-ups usually come from copy sites, not mangadex.org. Sweepr DeepBlock blocks the pop-under networks those copies use. It also strips tracking tags from links you click, and Alt+Shift+Z puts old chapter tabs to sleep.
- Status: final

### mangadex-web-reader-block-video-ads-AT4 (Hedged/neutral)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:186` (bullet)
- Before: Official mangadex.org (Ad-Free): Supported by community donations and official links rather than third-party ad exchanges. Keep an eye on your address bar so you stay on the real mangadex.org domain.
- Draft: The real site: mangadex.org. Bookmark it and check the address bar before you sign in. (State who funds MangaDex only with a link to MangaDex's own page.)
- Status: final

### mangadex-web-reader-block-video-ads-AT5 (Filler)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:235` (FAQ answer)
- Before: Because official MangaDex has no ad slots, SWEEPR leaves chapter image readers completely untouched; on third-party manga/webcomic portals, Element Zapper and DNR rules isolate only ad containers and popunder scripts.
- Draft: Will hiding an ad break chapter images? No. Hiding an ad removes only the box you pick. Chapter images are left alone.
- Status: final

### mangadex-web-reader-block-video-ads-AT6 (Filler, Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:167` (hero eyebrow badge)
- Before: v1.4.1 • Official vs Clone Mirror Protection
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 14 times on this page.
- Status: final

### mangadex-web-reader-block-video-ads-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### mangadex-web-reader-block-video-ads-AT8 (Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on MangaDex
- Status: final

### mangadex-web-reader-block-video-ads-AT9 (Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:255` (first screenshot caption)
- Before: Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows.
- Draft: Remove this caption with its image. Replace it only when a real capture from MangaDex exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### mangadex-web-reader-block-video-ads-AT10 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on MangaDex free for 7 days
- Status: final

### mangadex-web-reader-block-video-ads-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### mangadex-web-reader-block-video-ads-AT12 (Filler)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:222` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download to block popunders on external links and strip 229 tracking parameters.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Video & Page Ad Blocking is on.
- Status: final

### mangadex-web-reader-block-video-ads-AT13 (Filler, Swap Test fail)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### mangadex-web-reader-block-video-ads-AT14 (Feature-not-outcome)
- Where: `website/solutions/mangadex-web-reader-block-video-ads.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 3)

- **mangadex-web-reader-block-video-ads-AT1** critic rewrite R3. Before: Important truth up front: the official mangadex.org reader is completely ad-free. Users only hit popunders and video ads when landing on unofficial MangaDex clone/mirror domains or clicking outbound tracker links. -> Final: The real mangadex.org shows no ads. If you see pop-unders, you are on a copy site. Sweepr DeepBlock blocks the pop-under networks copy sites use, and if a known pop-under tab still opens, it closes it.. Iteration note: R3 critic rewrite: R1 front-loaded the 'mangadex.org shows no ads' fact and scoped the tab closer; R2 cut the repeated phrase; R3 fixed the dangling 'those networks'.
- **mangadex-web-reader-block-video-ads-AT5** approved R3. Before: Because official MangaDex has no ad slots, SWEEPR leaves chapter image readers completely untouched; on third-party manga/webcomic portals, Element Zapper and DNR rules isolate only ad containers and popunder scripts. -> Final: Q: Can Sweepr DeepBlock tell me if a MangaDex site is fake? A: No. It blocks the pop-under networks copy sites use, but it does not check web addresses. Bookmark mangadex.org.. Iteration note: R1/R2 replaced an off-target, then duplicate, FAQ; R3 approved an honest question no other FAQ covers.

## Proof of work to add

- A DevTools Network capture of a mangadex.org chapter with the request list filtered to third-party domains, dated, to back the 'ad-free' claim.
- A side-by-side of mangadex.org and a typical copy domain's address bar, to teach the domain check (blur the copy domain).

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 12.72 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/mangadex-web-reader-block-video-ads.html:175 packs DNR rule numbers, file names and function names into the first answer (60 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/mangadex-web-reader-block-video-ads.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on MangaDex. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/mangadex-web-reader-block-video-ads.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on MangaDex. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (6 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/mangadex-web-reader-block-video-ads.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 14 times inside <main>; 'Verified' 5 times; 'Honest' 1 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/mangadex-web-reader-block-video-ads.html:222); 'Inspect Full Benchmarks →' (website/solutions/mangadex-web-reader-block-video-ads.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/mangadex-web-reader-block-video-ads.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/mangadex-web-reader-block-video-ads.html:169, website/solutions/mangadex-web-reader-block-video-ads.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.
- **Eliminate Redundancy** (Fail): website/solutions/mangadex-web-reader-block-video-ads.html:169 opens with 'Important truth up front:'. Fix: Start with the fact itself (lead draft).

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/mangadex-web-reader-block-video-ads.html:175 has 60 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__mangadex-web-reader-block-video-ads.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/mangadex-web-reader-block-video-ads.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/mangadex-web-reader-block-video-ads.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of MangaDex. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/mangadex-web-reader-block-video-ads.html:246) promises evidence for MangaDex; the four images are generic store slides (slide-4-scam-shop-search.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-3-cookie-autoreject.png). Fix: Rename to 'What it looks like on MangaDex' and show one real capture of MangaDex, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/mangadex-web-reader-block-video-ads.html:288, after about 3502px of desktop scroll (docHeightPx 4202); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/mangadex-web-reader-block-video-ads.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/mangadex-web-reader-block-video-ads.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/mangadex-web-reader-block-video-ads.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Information Scent** (Fail): Answer h2 website/solutions/mangadex-web-reader-block-video-ads.html:174 'How to Block Video Ads on MangaDex' contradicts the lead website/solutions/mangadex-web-reader-block-video-ads.html:169 'the official mangadex.org reader is completely ad-free'. Fix: Use the answer-box h2 draft.
- **Cognitive Bias** (Fail): Alt text at website/solutions/mangadex-web-reader-block-video-ads.html:253 says 'filtering AI slop' but slide-4-scam-shop-search.png shows 'Strip Tracking Links & Zap Clutter Locally' and a v1.4.0 badge. Fix: Delete the figure or correct alt and caption to what the image shows.

## Responsive

- **desktop**: Body lines run to 91 characters (11 lines over 90ch). Evidence: render/solutions__mangadex-web-reader-block-video-ads.json desktop.maxLineCh=91, longLinesOver90ch=11. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__mangadex-web-reader-block-video-ads.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6998px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__mangadex-web-reader-block-video-ads.json mobile.docHeightPx=6998; grid at website/solutions/mangadex-web-reader-block-video-ads.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__mangadex-web-reader-block-video-ads.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/mangadex-web-reader-block-video-ads.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/mangadex-web-reader-block-video-ads.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/mangadex-web-reader-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/mangadex-web-reader-block-video-ads.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/mangadex-web-reader-block-video-ads.html:249: slide-4-scam-shop-search.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-3-cookie-autoreject.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.
- Unsourced factual claims about a named third party (ads, funding). Evidence: website/solutions/mangadex-web-reader-block-video-ads.html:175 'runs zero programmatic display or video ads'; website/solutions/mangadex-web-reader-block-video-ads.html:186 'Supported by community donations'. Fix: Back with a dated DevTools capture of mangadex.org, or reword as 'When I checked mangadex.org on <date>, it loaded no ad networks' once that capture exists.

## SaaS lifecycle

- **Discovery**: A searcher lands with a MangaDex question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/mangadex-web-reader-block-video-ads.html:175; first in-content CTA website/solutions/mangadex-web-reader-block-video-ads.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/mangadex-web-reader-block-video-ads.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/mangadex-web-reader-block-video-ads.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/mangadex-web-reader-block-video-ads". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/mangadex-web-reader-block-video-ads.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 686 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=686; shared blocks at website/solutions/mangadex-web-reader-block-video-ads.html:246, website/solutions/mangadex-web-reader-block-video-ads.html:284, website/solutions/mangadex-web-reader-block-video-ads.html:293. Fix: Add one block only this page can have: a dated capture or measurement from MangaDex (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/mangadex-web-reader-block-video-ads.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/mangadex-web-reader-block-video-ads.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/mangadex-web-reader-block-video-ads.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/mangadex-web-reader-block-video-ads.html:249: generic Chrome Web Store slides not taken on MangaDex; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/mangadex-web-reader-block-video-ads.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__mangadex-web-reader-block-video-ads`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.
- `SEO-solutions__mangadex-web-reader-block-video-ads`: Slug and meta promise video-ad blocking on a site the page says has no ads; propose a slug about copy sites and pop-ups after the prune gate. Why: Slug, h2 and content disagree.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/mangadex-web-reader-block-video-ads.html. Fix: Replace the paragraph at website/solutions/mangadex-web-reader-block-video-ads.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/mangadex-web-reader-block-video-ads.html. Fix: Use the aiTells drafts for website/solutions/mangadex-web-reader-block-video-ads.html:169 and website/solutions/mangadex-web-reader-block-video-ads.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/mangadex-web-reader-block-video-ads.html. Fix: Delete the 'Verified Research' badge (website/solutions/mangadex-web-reader-block-video-ads.html:230); rename the h2 at website/solutions/mangadex-web-reader-block-video-ads.html:246 to 'What it looks like on MangaDex'; delete the store-slide figures.
- **P1** Add one real capture from MangaDex (A / Information Scent; effort Med, impact High). Files: website/solutions/mangadex-web-reader-block-video-ads.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/mangadex-web-reader-block-video-ads.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/mangadex-web-reader-block-video-ads.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/mangadex-web-reader-block-video-ads.html. Fix: website/solutions/mangadex-web-reader-block-video-ads.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/mangadex-web-reader-block-video-ads.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- mangadex-web-reader-block-video-ads-AT1 round 1: rejected. Notes: Criterion 7 (front-load): the page's strongest fact, that the real mangadex.org runs no ads, is buried as an inference ('check the address bar'). Lead with it: 'The real mangadex.org shows no ads. If you see pop-unders, you are on a copy site.' Then the DeepBlock line. Criterion 6: 'closes the ad tabs that get through' overclaims; the tab closer only knows listed pop-under networks. Say 'closes ad tabs from known pop-under networks'. Revised: The real mangadex.org shows no ads. If you see pop-unders, you are on a copy site. Sweepr DeepBlock blocks the pop-under networks those copies use and closes ad tabs from known pop-under networks.
- mangadex-web-reader-block-video-ads-AT1 round 2: rejected. Notes: Close, but sentence 3 says 'pop-under networks' twice. Tighten it to: 'Sweepr DeepBlock blocks those networks, and if one of their ad tabs still opens, it closes it.' Revised: The real mangadex.org shows no ads. If you see pop-unders, you are on a copy site. Sweepr DeepBlock blocks those networks, and if a known pop-under tab still opens, it closes it.
- mangadex-web-reader-block-video-ads-AT2 round 1: approved. Notes: Approved. A question the page answers honestly, front-loaded and specific to MangaDex; it takes a clear stance (the pop-ups are not MangaDex's).
- mangadex-web-reader-block-video-ads-AT3 round 1: approved. Notes: Approved. Front-loads the copy-site truth, names the DeepBlock-specific shortcut (Alt+Shift+Z, manifest commands), and stays within facts on the page.
- mangadex-web-reader-block-video-ads-AT4 round 1: rejected. Notes: The two sentences are good and the unverified funding claim is rightly gone. But the parenthetical '(State who funds MangaDex only with a link...)' is an editor note inside the copy; move it to proofOfWork so the bullet can ship verbatim. Final copy should be the two sentences only. Revised: The real site: mangadex.org. Bookmark it and check the address bar before you sign in.
- mangadex-web-reader-block-video-ads-AT4 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- mangadex-web-reader-block-video-ads-AT5 round 1: rejected. Notes: Site Swap fail: 'Will hiding an ad break chapter images? No...' is the same Q&A as the manga-readers page and would work unchanged on any reader site. On a page whose point is that mangadex.org has no ads, a question about hiding ads on MangaDex is off-target. Answer this page's real question, e.g. why MangaDex tabs still use memory with no ads, and point to Alt+Shift+Z. Revised: Why do MangaDex tabs still use memory with no ads? Each open chapter holds its page images in memory. Press Alt+Shift+Z to put the chapters you have finished to sleep. They reload when you click them.
- mangadex-web-reader-block-video-ads-AT5 round 2: rejected. Notes: My R1 suggestion caused a duplicate, so this one is on the critic: this page already has an FAQ at :238, 'Why does MangaDex still use noticeable RAM if it has no ads?'. Criterion 6 too: Alt+Shift+Z puts every background tab to sleep, not just 'the chapters you have finished'. Use a question no other FAQ covers, e.g. 'Q: Can Sweepr DeepBlock tell me if a MangaDex site is fake? A: No. It blocks the pop-under networks copy sites use, but it does not check web addresses. Bookmark mangadex.org.' Revised: Q: Can Sweepr DeepBlock tell me if a MangaDex site is fake? A: No. It blocks the pop-under networks copy sites use, but it does not check web addresses. Bookmark mangadex.org.
- mangadex-web-reader-block-video-ads-AT6 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 11 times; the higher count includes alt and attribute text.
- mangadex-web-reader-block-video-ads-AT7 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- mangadex-web-reader-block-video-ads-AT7 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- mangadex-web-reader-block-video-ads-AT8 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not MangaDex captures, and your own caption note in this batch says no real MangaDex capture exists yet. 'What it looks like on MangaDex' would present generic slides as MangaDex proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated MangaDex captures exist, use 'MangaDex, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no MangaDex captures. When dated captures exist, use: 'MangaDex, with and without Sweepr DeepBlock'.
- mangadex-web-reader-block-video-ads-AT8 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- mangadex-web-reader-block-video-ads-AT9 round 1: approved. Notes: Approved. Removing a generic caption that implies MangaDex proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- mangadex-web-reader-block-video-ads-AT10 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the MangaDex payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Keep MangaDex tabs light and your links clean'. Keep it under 50 characters. Revised: Keep MangaDex tabs light and your links clean
- mangadex-web-reader-block-video-ads-AT10 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- mangadex-web-reader-block-video-ads-AT11 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Pop-under blocking, link cleaning and Alt+Shift+Z tab sleeping are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Pop-under blocking, link cleaning and Alt+Shift+Z tab sleeping are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- mangadex-web-reader-block-video-ads-AT11 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- mangadex-web-reader-block-video-ads-AT12 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Add Sweepr DeepBlock to your browser, then open the popup and check that Video & Page Ad Blocking and Tracker-Free Links are on. This page covers pop-unders and link tags, so checking only Video & Page Ad Blocking misses half of it. Revised: Add Sweepr DeepBlock to your browser, then open the popup on mangadex.org and check that Video & Page Ad Blocking and Tracker-Free Links are on.
- mangadex-web-reader-block-video-ads-AT12 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- mangadex-web-reader-block-video-ads-AT13 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'Manga Reader Sites Ad Blocker', 'Webtoon & Manhwa Ad Blocker', 'Reduce Browser RAM & Speed Up Tabs', 'Strip UTM, fbclid & gclid Trackers'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes for manga readers'. Revised: More fixes for manga readers
- mangadex-web-reader-block-video-ads-AT13 round 2: approved. Notes: Approved. The R1 notes are fully applied; the facts match BRIEF and the code; it passes the Competitor and Site Swap tests; there are no editor notes in the copy.
- mangadex-web-reader-block-video-ads-AT14 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/mangadex-web-reader-block-video-ads.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/mangadex-web-reader-block-video-ads.html:349)"
- Added privacy/pricing finding: False feature claim: the slide-4 figure says the product filters AI slop ("Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."; alt "filtering AI slop and malvertising search clutter"). v1.4.1 has no AI-slop or scam filtering. Evidence: website/solutions/mangadex-web-reader-block-video-ads.html:253 (alt), website/solutions/mangadex-web-reader-block-video-ads.html:255 (figcaption); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the whole <figure> at website/solutions/mangadex-web-reader-block-video-ads.html:250-256. Do not re-caption it: the slide itself advertises the unshipped feature.
- Added action (P0) **Delete the AI-slop figure**: Remove lines 250-256 (<figure> with slide-4-scam-shop-search.png and its "AI slop" caption).
