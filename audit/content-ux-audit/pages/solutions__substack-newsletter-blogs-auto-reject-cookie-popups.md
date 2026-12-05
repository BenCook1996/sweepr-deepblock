# /solutions/substack-newsletter-blogs-auto-reject-cookie-popups

- File: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html`
- Grade: **C**
- Pillars: A C, B D, C C, D C, E D

**Rationale:** Takes a clear, specific stance (Substack posts rarely carry banner ads; the friction is cookies, subscribe modals and email tags) and the rules check out (#43-#46, #48; mc_eid, _hsenc in tracker_params.json). Template bloat, a keyword-stuffed h2 and a copied FAQ keep it at C.

**Summary:** The point of view is right; strip the template and show one real Substack email link before and after.

## AI tells and rewrites (round-1 drafts)

### substack-newsletter-blogs-auto-reject-cookie-popups-AT1 (Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:169` (hero lead paragraph)
- Before: Substack publications rarely run third-party programmatic display ads, but reading them in the UK/EU still triggers cookie consent bars, newsletter subscribe modals, and mc_eid/utm tracking links.
- Draft: Substack posts rarely carry banner ads. What you get instead is a cookie bar, a subscribe pop-up, and tracking tags on every email link. Sweepr DeepBlock rejects the cookies, strips the tags, and lets you hide the pop-up.
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT2 (Filler, Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:174` (answer box h2)
- Before: How does SWEEPR Deepblock address "automatically reject cookies" on Substack & Newsletter Publication Hubs?
- Draft: What Sweepr DeepBlock does on Substack
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 automatically declines GDPR cookie popups via cookieAutoClose and restores scrolling via unlockScrollIfFrozenByModal(), blocks third-party analytics pixels via static DNR rules (#43–#48 Google Analytics, Tag Manager, Hotjar, Clarity, Meta Pixel), strips utm_*, mc_eid, _hsenc, and fbclid via tracker_params.json (#6), and hides sticky subscribe overlays with Hide Element.
- Draft: It clicks Reject on cookie pop-ups, blocks outside trackers such as Google Analytics and Meta Pixel, and removes tags like utm and mc_eid from email links. Right-click a subscribe pop-up to hide it for good.
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT4 (Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:235` (FAQ h3)
- Before: How can developers and students remove sticky video/sidebar ads and login overlays on study/tech portals without breaking code snippets?
- Draft: Will hiding the subscribe pop-up stop me subscribing later?
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT5 (Filler)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:184` (section intro)
- Before: Be accurate about newsletter platforms: Substack itself does not run third-party RTB banner auctions. Instead, readers encounter three friction points:
- Draft: Substack does not run banner auctions. You meet three other things instead:
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT6 (Filler, Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:167` (hero eyebrow badge)
- Before: v1.4.1 • Substack Cookie & Tracker Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 14 times on this page.
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:231` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT8 (Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:247` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on Substack
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT9 (Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:256` (first screenshot caption)
- Before: Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved.
- Draft: Remove this caption with its image. Replace it only when a real capture from Substack exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT10 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:285` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on Substack free for 7 days
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:286` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT12 (Filler)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:222` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Auto-Decline Cookie Pop-Ups and Tracker-Free Links active.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Auto-Decline Cookie Pop-Ups and Tracker-Free Links are on.
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT13 (Filler, Swap Test fail)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:295` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### substack-newsletter-blogs-auto-reject-cookie-popups-AT14 (Feature-not-outcome)
- Where: `website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:347` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **substack-newsletter-blogs-auto-reject-cookie-popups-AT1** approved R2. Before: Substack publications rarely run third-party programmatic display ads, but reading them in the UK/EU still triggers cookie consent bars, newsletter subscribe modals, and mc_eid/utm tracking links. -> Final: Substack posts rarely carry banner ads. Sweepr DeepBlock clicks Reject on the cookie bar and strips mc_eid and utm tags from email links.. Iteration note: R1 cut two rhetorical triplets and an 'every link' overclaim; R2 is two plain, mechanism-led sentences.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT2** approved R2. Before: How does SWEEPR Deepblock address "automatically reject cookies" on Substack & Newsletter Publication Hubs? -> Final: How Sweepr DeepBlock rejects cookie pop-ups on Substack. Iteration note: R1 restored the cookie keyword in the answer-box h2; R2 applied it.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT3** approved R2. Before: SWEEPR Deepblock v1.4.1 automatically declines GDPR cookie popups via cookieAutoClose and restores scrolling via unlockScrollIfFrozenByModal(), blocks third-party analytics pixels via static DNR rules (#43–#48 Google Analytics, Tag Manager, Hotjar, Clarity, Meta Pixel), strips utm_*, mc_eid, _hsenc, and fbclid via tracker_params.json (#6), and hides sticky subscribe overlays with Hide Element. -> Final: Sweepr DeepBlock clicks Reject on cookie pop-ups, blocks outside trackers such as Google Analytics and Meta Pixel, and removes tags like utm and mc_eid from email links. Right-click a subscribe pop-up to hide it on that site. Undo it under Lists & Tabs > Hidden.. Iteration note: R1 fixed the 'It' opener and the 'for good' overclaim; R2 scopes the hide to the site and adds the undo path.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT4** approved R2. Before: How can developers and students remove sticky video/sidebar ads and login overlays on study/tech portals without breaking code snippets? -> Final: Q: Will hiding the subscribe pop-up stop me subscribing later? A: No. Only the pop-up box is hidden. The subscribe button in the post still works, and you can undo the hide under Lists & Tabs > Hidden in the popup.. Iteration note: R1 caught an h3 with a mismatched answer; R2 pairs it with an accurate answer.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT7** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT8** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no Substack captures. When dated captures exist, use: 'Substack, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT10** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Read Substack with the cookie pop-up rejected. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT11** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Cookie rejection, link cleaning and the right-click hide tool are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT12** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Auto-Decline Cookie Pop-Ups and Tracker-Free Links active. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on a Substack post and check that Auto-Decline Cookie Pop-Ups and Tracker-Free Links are on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **substack-newsletter-blogs-auto-reject-cookie-popups-AT13** approved R2. Before: Related Verified Guides & Solutions -> Final: More cookie pop-up fixes for blogs and news. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- One real Substack email link shown before and after (utm_source, mc_eid removed), with the domain kept and the post path blurred.
- A screenshot of the cookie bar on a custom-domain Substack with DeepBlock off, then the clean page with it on.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 13.3 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:175 packs DNR rule numbers, file names and function names into the first answer (49 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on Substack. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:286 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on Substack. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (5 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 14 times inside <main>; 'Verified' 5 times; 'Honest' 1 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:222); 'Inspect Full Benchmarks →' (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:248); secondary CTA 'Compare Pro Plans' (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:290). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:169, website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:175 has 49 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__substack-newsletter-blogs-auto-reject-cookie-popups.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:231, 'Verified v1.4.1 Product & Network Captures' website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:247, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of Substack. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:247) promises evidence for Substack; the four images are generic store slides (slide-3-cookie-autoreject.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png). Fix: Rename to 'What it looks like on Substack' and show one real capture of Substack, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:289, after about 3448px of desktop scroll (docHeightPx 4148); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:316 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:316) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:346), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Information Scent** (Fail): website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:235 reuses a stock FAQ question shared with quora, student-study-hubs and tech-gadget solution pages; it does not name Substack. Fix: Replace with a question a real visitor to this site asks (draft in aiTells).

## Responsive

- **desktop**: Body lines run to 91 characters (11 lines over 90ch). Evidence: render/solutions__substack-newsletter-blogs-auto-reject-cookie-popups.json desktop.maxLineCh=91, longLinesOver90ch=11. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__substack-newsletter-blogs-auto-reject-cookie-popups.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6819px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__substack-newsletter-blogs-auto-reject-cookie-popups.json mobile.docHeightPx=6819; grid at website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:250 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__substack-newsletter-blogs-auto-reject-cookie-popups.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:285-290. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:350). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:250: slide-3-cookie-autoreject.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.

## SaaS lifecycle

- **Discovery**: A searcher lands with a Substack question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:175; first in-content CTA website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:289. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:289; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/substack-newsletter-blogs-auto-reject-cookie-popups". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 638 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=638; shared blocks at website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:247, website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:285, website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:294. Fix: Add one block only this page can have: a dated capture or measurement from Substack (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:231: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:250: generic Chrome Web Store slides not taken on Substack; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:319-338: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__substack-newsletter-blogs-auto-reject-cookie-popups`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html. Fix: Replace the paragraph at website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:286 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html. Fix: Use the aiTells drafts for website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:169 and website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html. Fix: Delete the 'Verified Research' badge (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:231); rename the h2 at website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:247 to 'What it looks like on Substack'; delete the store-slide figures.
- **P1** Add one real capture from Substack (A / Information Scent; effort Med, impact High). Files: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html. Fix: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:346: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- substack-newsletter-blogs-auto-reject-cookie-popups-AT1 round 1: rejected. Notes: Criterion 5: two triplets in a row ('a cookie bar, a subscribe pop-up, and tracking tags' / 'rejects the cookies, strips the tags, and lets you hide'). Criterion 6: 'every email link' overclaims. Keep sentence 1 (good stance) and give one DeepBlock-specific mechanism, e.g. 'Sweepr DeepBlock clicks Reject on the cookie bar and strips mc_eid and utm tags from email links.' Revised: Substack posts rarely carry banner ads. Sweepr DeepBlock clicks Reject on the cookie bar and strips mc_eid and utm tags from email links.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT2 round 1: rejected. Notes: Information scent: this answer-box h2 answers the page's target query, and the slug and H1 are about 'auto-reject cookie pop-ups'. The draft drops it and becomes the generic 'What Sweepr DeepBlock does on X' pattern used across the batch. Keep the job word and the site, e.g. 'How Sweepr DeepBlock rejects cookie pop-ups on Substack'. Stay under 60 characters. Revised: How Sweepr DeepBlock rejects cookie pop-ups on Substack
- substack-newsletter-blogs-auto-reject-cookie-popups-AT3 round 1: rejected. Notes: Criterion 7/8: the answer box opens with 'It', which has no antecedent when this paragraph is quoted on its own (answer boxes are lifted into search snippets). Start with 'Sweepr DeepBlock'. Criterion 6: 'hide it for good' overclaims; the hide rule is saved per site (deepblock-content.js:436) but stops matching if Substack changes its page code. Say 'hide it on that site' and point to Lists & Tabs > Hidden to undo. Revised: Sweepr DeepBlock clicks Reject on cookie pop-ups, blocks outside trackers such as Google Analytics and Meta Pixel, and removes tags like utm and mc_eid from email links. Right-click a subscribe pop-up to hide it on that site. Undo it under Lists & Tabs > Hidden.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT4 round 1: rejected. Notes: The FAQ answer under this h3 (:236) is not rewritten and answers a different question: 'Element Zapper lets you click and hide sticky newsletter/login overlays cleanly without altering embedded code blocks or quotes'. A new question over the old answer reads as a non-answer. Either supply the paired answer in the same item, or pick a question the existing answer actually answers. Pair it with: 'No. Only the pop-up box is hidden. The subscribe button in the post still works, and you can undo the hide under Lists & Tabs > Hidden in the popup.' Revised: Q: Will hiding the subscribe pop-up stop me subscribing later? A: No. Only the pop-up box is hidden. The subscribe button in the post still works, and you can undo the hide under Lists & Tabs > Hidden in the popup.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT5 round 1: approved. Notes: Approved. Takes a clear, accurate stance about Substack and leads into the three-item list without filler.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT6 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 11 times; the higher count includes alt and attribute text.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT7 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT8 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not Substack captures, and your own caption note in this batch says no real Substack capture exists yet. 'What it looks like on Substack' would present generic slides as Substack proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated Substack captures exist, use 'Substack, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no Substack captures. When dated captures exist, use: 'Substack, with and without Sweepr DeepBlock'.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT9 round 1: approved. Notes: Approved. Removing a generic caption that implies Substack proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT10 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the Substack payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Read Substack with the cookie pop-up already rejected'. Keep it under 50 characters. Revised: Read Substack with the cookie pop-up rejected
- substack-newsletter-blogs-auto-reject-cookie-popups-AT11 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Cookie rejection, link cleaning and the right-click hide tool are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Cookie rejection, link cleaning and the right-click hide tool are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT12 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Toggles are right for this page. Name the site: 'Add Sweepr DeepBlock to your browser, then open the popup on a Substack post and check that Auto-Decline Cookie Pop-Ups and Tracker-Free Links are on.' Revised: Add Sweepr DeepBlock to your browser, then open the popup on a Substack post and check that Auto-Decline Cookie Pop-Ups and Tracker-Free Links are on.
- substack-newsletter-blogs-auto-reject-cookie-popups-AT13 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'Tech Review Sites Cookie Auto-Reject', 'UK News Cookie Banner Auto-Reject', 'Auto-Reject Cookie Banners (UK & EU)', 'Strip UTM, fbclid & gclid Trackers'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More cookie pop-up fixes for blogs and news'. Revised: More cookie pop-up fixes for blogs and news
- substack-newsletter-blogs-auto-reject-cookie-popups-AT14 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/substack-newsletter-blogs-auto-reject-cookie-popups.html:350)"
