# /solutions/threads-web-feed-stop-malvertising-popunders

- File: `website/solutions/threads-web-feed-stop-malvertising-popunders.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Contradicts itself on a canonical fact: 'fbclid, igshid, and 18 other parameters' (bullet) vs '229 tracking parameters' (table) on the same page. The slug and h2 promise malvertising/pop-unders; the body is about outbound link tags and the Meta Pixel on other sites.

**Summary:** Useful outbound-tracking angle, but a self-contradicting parameter count and a mismatched promise.

## AI tells and rewrites (round-1 drafts)

### threads-web-feed-stop-malvertising-popunders-AT1 (Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:169` (hero lead paragraph)
- Before: Browsing Threads on desktop web attaches fbclid and igshid parameters to shared links and keeps heavy React media feeds resident in RAM.
- Draft: When you click a link on Threads, Meta adds tags like fbclid so the next site knows where you came from. Sweepr DeepBlock strips those tags and blocks the Meta Pixel on the sites you land on.
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT2 (Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:174` (answer box h2)
- Before: How to Stop Malvertising & Pop-Unders on Meta Threads Web & Desktop Feed Permanently?
- Draft: What Sweepr DeepBlock does when you browse Threads
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks external Meta Pixel scripts on visited outbound sites via static DNR rule #48 (||connect.facebook.net/*/fbevents.js) alongside Google Analytics/GTM (#43–#44), strips fbclid, igshid, and utm_* via tracker_params.json (#6), lets you hide unwanted sidebar widgets with Hide Element, and discards idle feed tabs via autoRamTamer.
- Draft: It removes tracking tags such as fbclid and igshid from links you click, and blocks the Meta Pixel on other websites. It cannot remove posts Meta puts in your feed, and it does not work in the Threads app.
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT4 (Hedged/neutral)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:186` (bullet)
- Before: Outbound fbclid / igshid stripping: tracker_params.json (#6) strips fbclid, igshid, and 18 other parameters on navigation so destination websites cannot link your visit back to Meta referral IDs.
- Draft: Clean links: fbclid, igshid and the other tracking tags (229 in total) are removed when you click, so the next site cannot tie your visit to Threads.
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT5 (Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:234` (FAQ h3)
- Before: How do cosmetic rules and URL parameter stripping clean social feeds without breaking embedded media or infinite scroll?
- Draft: Does stripping fbclid break the link?
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT6 (Filler, Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:167` (hero eyebrow badge)
- Before: v1.4.1 • Threads Web Tracker & Param Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 13 times on this page.
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT8 (Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on Threads
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT9 (Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:255` (first screenshot caption)
- Before: Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows.
- Draft: Remove this caption with its image. Replace it only when a real capture from Threads exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT10 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on Threads free for 7 days
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT12 (Filler)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:221` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking and Tracker-Free Links active.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Tracker-Free Links is on.
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT13 (Filler, Swap Test fail)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### threads-web-feed-stop-malvertising-popunders-AT14 (Feature-not-outcome)
- Where: `website/solutions/threads-web-feed-stop-malvertising-popunders.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **threads-web-feed-stop-malvertising-popunders-AT2** approved R2. Before: How to Stop Malvertising & Pop-Unders on Meta Threads Web & Desktop Feed Permanently? -> Final: How Sweepr DeepBlock cleans the links you click on Threads. Iteration note: R1 restored the link-tracking keyword in the answer-box h2; R2 applied it.
- **threads-web-feed-stop-malvertising-popunders-AT3** approved R2. Before: SWEEPR Deepblock v1.4.1 blocks external Meta Pixel scripts on visited outbound sites via static DNR rule #48 (||connect.facebook.net/*/fbevents.js) alongside Google Analytics/GTM (#43–#44), strips fbclid, igshid, and utm_* via tracker_params.json (#6), lets you hide unwanted sidebar widgets with Hide Element, and discards idle feed tabs via autoRamTamer. -> Final: Sweepr DeepBlock removes tracking tags such as fbclid and igshid from links you click on Threads, and blocks the Meta Pixel on other websites. It cannot remove posts Meta puts in your feed, and it does not work in the Threads app.. Iteration note: R1 fixed the 'It' opener; R2 applied it.
- **threads-web-feed-stop-malvertising-popunders-AT4** approved R2. Before: Outbound fbclid / igshid stripping: tracker_params.json (#6) strips fbclid, igshid, and 18 other parameters on navigation so destination websites cannot link your visit back to Meta referral IDs. -> Final: Clean links: fbclid, igshid and the other tracking tags (229 in total) are removed when you click, so the next site cannot use fbclid to tie your visit to your Meta account.. Iteration note: R1 kept the 229 fix but caught the referrer overclaim; R2 limits the claim to fbclid.
- **threads-web-feed-stop-malvertising-popunders-AT5** approved R2. Before: How do cosmetic rules and URL parameter stripping clean social feeds without breaking embedded media or infinite scroll? -> Final: Q: Does stripping fbclid break the link? A: No. fbclid only labels where you came from. The page opens the same without it.. Iteration note: R1 caught an h3 with a mismatched answer; R2 pairs it with a plain answer.
- **threads-web-feed-stop-malvertising-popunders-AT7** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **threads-web-feed-stop-malvertising-popunders-AT8** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no Threads captures. When dated captures exist, use: 'Threads, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **threads-web-feed-stop-malvertising-popunders-AT10** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Click Threads links without the fbclid tag. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **threads-web-feed-stop-malvertising-popunders-AT11** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Link cleaning and Meta Pixel blocking are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **threads-web-feed-stop-malvertising-popunders-AT12** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking and Tracker-Free Links active. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on threads.net and check that Tracker-Free Links is on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **threads-web-feed-stop-malvertising-popunders-AT13** approved R2. Before: Related Verified Guides & Solutions -> Final: More fixes for Meta trackers and social feeds. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- A real Threads outbound link shown before and after (fbclid/igshid removed), dated.
- DevTools capture of connect.facebook.net/…/fbevents.js blocked on a site reached from Threads.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 13.08 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/threads-web-feed-stop-malvertising-popunders.html:175 packs DNR rule numbers, file names and function names into the first answer (46 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/threads-web-feed-stop-malvertising-popunders.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on Threads. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/threads-web-feed-stop-malvertising-popunders.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on Threads. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (4 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/threads-web-feed-stop-malvertising-popunders.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 13 times inside <main>; 'Verified' 5 times; 'Honest' 2 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/threads-web-feed-stop-malvertising-popunders.html:221); 'Inspect Full Benchmarks →' (website/solutions/threads-web-feed-stop-malvertising-popunders.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/threads-web-feed-stop-malvertising-popunders.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/threads-web-feed-stop-malvertising-popunders.html:169, website/solutions/threads-web-feed-stop-malvertising-popunders.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/threads-web-feed-stop-malvertising-popunders.html:175 has 46 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__threads-web-feed-stop-malvertising-popunders.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/threads-web-feed-stop-malvertising-popunders.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/threads-web-feed-stop-malvertising-popunders.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of Threads. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/threads-web-feed-stop-malvertising-popunders.html:246) promises evidence for Threads; the four images are generic store slides (slide-4-scam-shop-search.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-3-cookie-autoreject.png). Fix: Rename to 'What it looks like on Threads' and show one real capture of Threads, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/threads-web-feed-stop-malvertising-popunders.html:288, after about 3363px of desktop scroll (docHeightPx 4063); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/threads-web-feed-stop-malvertising-popunders.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/threads-web-feed-stop-malvertising-popunders.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/threads-web-feed-stop-malvertising-popunders.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Information Scent** (Fail): Slug '...-stop-malvertising-popunders' and h2 website/solutions/threads-web-feed-stop-malvertising-popunders.html:174 'How to Stop Malvertising & Pop-Unders on Meta Threads ... Permanently?' vs a body about link tags. Fix: Use the answer-box h2 draft.
- **Information Scent** (Fail): website/solutions/threads-web-feed-stop-malvertising-popunders.html:234 reuses a stock FAQ question shared with tiktok, tumblr and x-twitter solution pages; it does not name Threads. Fix: Replace with a question a real visitor to this site asks (draft in aiTells).

## Responsive

- **desktop**: Body lines run to 91 characters (10 lines over 90ch). Evidence: render/solutions__threads-web-feed-stop-malvertising-popunders.json desktop.maxLineCh=91, longLinesOver90ch=10. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__threads-web-feed-stop-malvertising-popunders.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6662px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__threads-web-feed-stop-malvertising-popunders.json mobile.docHeightPx=6662; grid at website/solutions/threads-web-feed-stop-malvertising-popunders.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__threads-web-feed-stop-malvertising-popunders.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/threads-web-feed-stop-malvertising-popunders.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/threads-web-feed-stop-malvertising-popunders.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/threads-web-feed-stop-malvertising-popunders.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/threads-web-feed-stop-malvertising-popunders.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/threads-web-feed-stop-malvertising-popunders.html:249: slide-4-scam-shop-search.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-3-cookie-autoreject.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.
- Parameter count contradiction on one page (20 vs 229). Evidence: website/solutions/threads-web-feed-stop-malvertising-popunders.html:186 vs website/solutions/threads-web-feed-stop-malvertising-popunders.html:200; extension/rules/tracker_params.json removeParams length 229. Fix: Use 229 everywhere (bullet draft).

## SaaS lifecycle

- **Discovery**: A searcher lands with a Threads question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/threads-web-feed-stop-malvertising-popunders.html:175; first in-content CTA website/solutions/threads-web-feed-stop-malvertising-popunders.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/threads-web-feed-stop-malvertising-popunders.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/threads-web-feed-stop-malvertising-popunders.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/threads-web-feed-stop-malvertising-popunders". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/threads-web-feed-stop-malvertising-popunders.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 631 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=631; shared blocks at website/solutions/threads-web-feed-stop-malvertising-popunders.html:246, website/solutions/threads-web-feed-stop-malvertising-popunders.html:284, website/solutions/threads-web-feed-stop-malvertising-popunders.html:293. Fix: Add one block only this page can have: a dated capture or measurement from Threads (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/threads-web-feed-stop-malvertising-popunders.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/threads-web-feed-stop-malvertising-popunders.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/threads-web-feed-stop-malvertising-popunders.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/threads-web-feed-stop-malvertising-popunders.html:249: generic Chrome Web Store slides not taken on Threads; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/threads-web-feed-stop-malvertising-popunders.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__threads-web-feed-stop-malvertising-popunders`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.
- `SEO-solutions__threads-web-feed-stop-malvertising-popunders`: Align slug with tracker content after the prune gate (301). Why: Slug promises pop-unders; title/h1 are about trackers and RAM.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/threads-web-feed-stop-malvertising-popunders.html. Fix: Replace the paragraph at website/solutions/threads-web-feed-stop-malvertising-popunders.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/threads-web-feed-stop-malvertising-popunders.html. Fix: Use the aiTells drafts for website/solutions/threads-web-feed-stop-malvertising-popunders.html:169 and website/solutions/threads-web-feed-stop-malvertising-popunders.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/threads-web-feed-stop-malvertising-popunders.html. Fix: Delete the 'Verified Research' badge (website/solutions/threads-web-feed-stop-malvertising-popunders.html:230); rename the h2 at website/solutions/threads-web-feed-stop-malvertising-popunders.html:246 to 'What it looks like on Threads'; delete the store-slide figures.
- **P1** Add one real capture from Threads (A / Information Scent; effort Med, impact High). Files: website/solutions/threads-web-feed-stop-malvertising-popunders.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/threads-web-feed-stop-malvertising-popunders.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/threads-web-feed-stop-malvertising-popunders.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/threads-web-feed-stop-malvertising-popunders.html. Fix: website/solutions/threads-web-feed-stop-malvertising-popunders.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/threads-web-feed-stop-malvertising-popunders.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- threads-web-feed-stop-malvertising-popunders-AT1 round 1: approved. Notes: Approved. Explains the mechanism in plain words (what fbclid does), names the Meta Pixel block (rule 48), and is specific to Threads.
- threads-web-feed-stop-malvertising-popunders-AT2 round 1: rejected. Notes: Information scent: this answer-box h2 answers the page's target query, and the slug and H1 are about 'block outbound trackers'. The draft drops it and becomes the generic 'What Sweepr DeepBlock does on X' pattern used across the batch. Keep the job word and the site, e.g. 'How Sweepr DeepBlock cleans the links you click on Threads'. Stay under 60 characters. Revised: How Sweepr DeepBlock cleans the links you click on Threads
- threads-web-feed-stop-malvertising-popunders-AT3 round 1: rejected. Notes: Criterion 7/8: the answer box opens with 'It', which has no antecedent when this paragraph is quoted on its own (answer boxes are lifted into search snippets). Start with 'Sweepr DeepBlock'. The content is accurate and the limits are honest. Revised: Sweepr DeepBlock removes tracking tags such as fbclid and igshid from links you click on Threads, and blocks the Meta Pixel on other websites. It cannot remove posts Meta puts in your feed, and it does not work in the Threads app.
- threads-web-feed-stop-malvertising-popunders-AT4 round 1: rejected. Notes: Good fix of the false '18 other parameters' to the canonical 229. But criterion 6: 'so the next site cannot tie your visit to Threads' overclaims. The browser still sends the referrer, so the site can see you came from threads.net. Say what is true: 'so the next site cannot use fbclid to tie your visit to your Meta account'. Revised: Clean links: fbclid, igshid and the other tracking tags (229 in total) are removed when you click, so the next site cannot use fbclid to tie your visit to your Meta account.
- threads-web-feed-stop-malvertising-popunders-AT5 round 1: rejected. Notes: The FAQ answer under this h3 (:235) is not rewritten and answers a different question: 'URL parameter stripping runs only on outbound navigation requests, and Element Zapper hides outer static containers'. A new question over the old answer reads as a non-answer. Either supply the paired answer in the same item, or pick a question the existing answer actually answers. Pair it with: 'No. fbclid only labels where you came from. The page opens the same without it.' Revised: Q: Does stripping fbclid break the link? A: No. fbclid only labels where you came from. The page opens the same without it.
- threads-web-feed-stop-malvertising-popunders-AT6 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 10 times; the higher count includes alt and attribute text.
- threads-web-feed-stop-malvertising-popunders-AT7 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- threads-web-feed-stop-malvertising-popunders-AT8 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not Threads captures, and your own caption note in this batch says no real Threads capture exists yet. 'What it looks like on Threads' would present generic slides as Threads proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated Threads captures exist, use 'Threads, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no Threads captures. When dated captures exist, use: 'Threads, with and without Sweepr DeepBlock'.
- threads-web-feed-stop-malvertising-popunders-AT9 round 1: approved. Notes: Approved. Removing a generic caption that implies Threads proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- threads-web-feed-stop-malvertising-popunders-AT10 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the Threads payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Click Threads links without the fbclid tag'. Keep it under 50 characters. Revised: Click Threads links without the fbclid tag
- threads-web-feed-stop-malvertising-popunders-AT11 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Link cleaning and Meta Pixel blocking are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Link cleaning and Meta Pixel blocking are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- threads-web-feed-stop-malvertising-popunders-AT12 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Toggle is right. Name the site: 'Add Sweepr DeepBlock to your browser, then open the popup on threads.net and check that Tracker-Free Links is on.' Revised: Add Sweepr DeepBlock to your browser, then open the popup on threads.net and check that Tracker-Free Links is on.
- threads-web-feed-stop-malvertising-popunders-AT13 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'Block Meta Pixel Tracking Beacons', 'Strip UTM, fbclid & gclid Trackers', 'X (Twitter) Feed Ad Blocker', 'TikTok Web Ad & RAM Optimization'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes for Meta trackers and social feeds'. Revised: More fixes for Meta trackers and social feeds
- threads-web-feed-stop-malvertising-popunders-AT14 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/threads-web-feed-stop-malvertising-popunders.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/threads-web-feed-stop-malvertising-popunders.html:349)"
- Added privacy/pricing finding: False feature claim: the slide-4 figure says the product filters AI slop ("Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."; alt "filtering AI slop and malvertising search clutter"). v1.4.1 has no AI-slop or scam filtering. Evidence: website/solutions/threads-web-feed-stop-malvertising-popunders.html:253 (alt), website/solutions/threads-web-feed-stop-malvertising-popunders.html:255 (figcaption); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the whole <figure> at website/solutions/threads-web-feed-stop-malvertising-popunders.html:250-256. Do not re-caption it: the slide itself advertises the unshipped feature.
- Added action (P0) **Delete the AI-slop figure**: Remove lines 250-256 (<figure> with slide-4-scam-shop-search.png and its "AI slop" caption).
