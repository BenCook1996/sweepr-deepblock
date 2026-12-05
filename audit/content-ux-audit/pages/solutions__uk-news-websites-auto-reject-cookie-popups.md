# /solutions/uk-news-websites-auto-reject-cookie-popups

- File: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Strong honest note on Pay-or-Consent walls and real rules (#164 Snigel, #168 Pub.network, #185 Kargo), but 'Several major UK newspapers' are unnamed, newspaper selectors are credited to the unloaded ABP list, the hero uses 'massive' and 'freezes', and FKGL is 14.75.

**Summary:** Right topic for a UK maker; name the papers you tested and drop the claims about the ABP list.

## AI tells and rewrites (round-1 drafts)

### uk-news-websites-auto-reject-cookie-popups-AT1 (Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:169` (hero lead paragraph)
- Before: UK regional papers and US news portals combine massive GDPR/CCPA consent modals with floating outstream video players and heavy RTB header bidding that freezes mobile and desktop scroll.
- Draft: UK news sites often hit you with a cookie wall and a floating video before you read a line. Sweepr DeepBlock clicks Reject for you and blocks the video ad networks. Sites that offer only pay or accept still need your choice.
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT2 (Filler, Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:174` (answer box h2)
- Before: How does SWEEPR Deepblock address "automatically reject cookies" on UK & US Online Newspapers?
- Draft: What Sweepr DeepBlock does on UK news sites
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 auto-rejects OneTrust, Quantcast, Didomi, and Usercentrics cookie overlays via Shadow-DOM traversal (cookieAutoClose) and restores scrolling via unlockScrollIfFrozenByModal(), while blocking news ad stacks including Teads (#26), Taboola/Outbrain (#4, #5), Mediavine/AdThrive (#52, #53), Snigel (#164), Pub.Network (#168), Kargo (#185), and Funding Choices (#41).
- Draft: It clicks Reject on OneTrust, Quantcast, Didomi and Usercentrics pop-ups and unlocks scrolling. It blocks floating video and ad auctions from Teads, Snigel, Kargo and Pub.network. It cannot get past pay-or-accept walls or paywalls.
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT4 (Feature-not-outcome)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:187` (bullet clause)
- Before: News-specific SSP & video blocks: Static DNR rules block DoubleClick/AdSense (#1–#2), Taboola/Outbrain (#4–#5), Teads (#26), Funding Choices (#41), Snigel (#164), Pub.Network (#168), and Kargo (#185), complementing newspaper rules defined in abp_filter_list.txt (e.g., .snigel-ad-unit, .freestar-ad-slot).
- Draft: News ad blocks: Google, Taboola, Outbrain, Teads, Snigel, Pub.network and Kargo are blocked before they load.
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT5 (Hedged/neutral)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:212` (scope paragraph)
- Before: Several major UK newspapers now enforce server-side Pay or Consent cookie walls (offering only "Subscribe" or "Accept Personalized Ads") as well as hard subscriber paywalls. Because there is no free Reject All button in the DOM or full article text sent to unauthenticated browsers, SWEEPR v1.4.1 does not bypass Pay-or-Consent or hard paywalls.
- Draft: Some UK papers now give you two choices: pay, or accept ads. There is no Reject button to click, so Sweepr DeepBlock leaves the choice to you. (Name the papers you have checked, with the date.)
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT6 (Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:234` (FAQ h3)
- Before: How do static DNR rules and automated cookie auto-reject stop header-bidding lag and sticky video ads on media portals?
- Draft: Why do I still see a cookie wall on some UK papers?
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:167` (hero eyebrow badge)
- Before: v1.4.1 • UK/US News Cookie & Video Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 14 times on this page.
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT8 (Filler, Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT9 (Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on UK news sites
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT10 (Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:255` (first screenshot caption)
- Before: Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved.
- Draft: Remove this caption with its image. Replace it only when a real capture from UK news sites exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on UK news sites free for 7 days
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT12 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT13 (Filler)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:221` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking and Auto-Decline Cookie Pop-Ups active.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Auto-Decline Cookie Pop-Ups and Tracker-Free Links are on.
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT14 (Filler, Swap Test fail)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### uk-news-websites-auto-reject-cookie-popups-AT15 (Feature-not-outcome)
- Where: `website/solutions/uk-news-websites-auto-reject-cookie-popups.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **uk-news-websites-auto-reject-cookie-popups-AT1** approved R2. Before: UK regional papers and US news portals combine massive GDPR/CCPA consent modals with floating outstream video players and heavy RTB header bidding that freezes mobile and desktop scroll. -> Final: UK news sites often hit you with a cookie pop-up and a floating video before you read a line. Sweepr DeepBlock clicks Reject on 160 known cookie pop-up types and blocks the video ad networks. Sites that offer only pay or accept still need your choice.. Iteration note: R1 caught 'cookie wall' contradicting the Reject click and added the 160 count; R2 applied both.
- **uk-news-websites-auto-reject-cookie-popups-AT2** approved R2. Before: How does SWEEPR Deepblock address "automatically reject cookies" on UK & US Online Newspapers? -> Final: How Sweepr DeepBlock rejects cookie pop-ups on UK news. Iteration note: R1 restored the cookie keyword in the answer-box h2; R2 applied it.
- **uk-news-websites-auto-reject-cookie-popups-AT3** approved R2. Before: SWEEPR Deepblock v1.4.1 auto-rejects OneTrust, Quantcast, Didomi, and Usercentrics cookie overlays via Shadow-DOM traversal (cookieAutoClose) and restores scrolling via unlockScrollIfFrozenByModal(), while blocking news ad stacks including Teads (#26), Taboola/Outbrain (#4, #5), Mediavine/AdThrive (#52, #53), Snigel (#164), Pub.Network (#168), Kargo (#185), and Funding Choices (#41). -> Final: Sweepr DeepBlock clicks Reject on OneTrust, Quantcast, Didomi and Usercentrics pop-ups and unlocks scrolling. It blocks floating video and ad auctions from Teads, Snigel, Kargo and Pub.network. It cannot get past pay-or-accept walls or paywalls.. Iteration note: R1 fixed the 'It' opener; R2 applied it.
- **uk-news-websites-auto-reject-cookie-popups-AT5** approved R2. Before: Several major UK newspapers now enforce server-side Pay or Consent cookie walls (offering only "Subscribe" or "Accept Personalized Ads") as well as hard subscriber paywalls. Because there is no free Reject All button in the DOM or full article text sent to unauthenticated browsers, SWEEPR v1.4.1 does not bypass Pay-or-Consent or hard paywalls. -> Final: Some UK papers now give you two choices: pay, or accept ads. There is no Reject button to click, so Sweepr DeepBlock leaves the choice to you.. Iteration note: R1 moved an editor note out of the copy; R2 ships the two sentences only.
- **uk-news-websites-auto-reject-cookie-popups-AT6** approved R2. Before: How do static DNR rules and automated cookie auto-reject stop header-bidding lag and sticky video ads on media portals? -> Final: Q: Does it stop the floating video on news articles? A: Yes, when the video comes from Teads, Snigel, Kargo or Pub.network. Those players are blocked before they load, so the article stays still.. Iteration note: R1 caught a duplicate FAQ with a mismatched answer; R2 asks about floating video and names the blocked networks.
- **uk-news-websites-auto-reject-cookie-popups-AT8** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **uk-news-websites-auto-reject-cookie-popups-AT9** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no UK news sites captures. When dated captures exist, use: 'UK news sites, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **uk-news-websites-auto-reject-cookie-popups-AT11** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Open UK news with the cookie pop-up rejected. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **uk-news-websites-auto-reject-cookie-popups-AT12** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Cookie rejection, scroll unlocking and news ad blocking are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **uk-news-websites-auto-reject-cookie-popups-AT13** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking and Auto-Decline Cookie Pop-Ups active. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on a news site and check that Auto-Decline Cookie Pop-Ups and Video & Page Ad Blocking are on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **uk-news-websites-auto-reject-cookie-popups-AT14** approved R2. Before: Related Verified Guides & Solutions -> Final: More cookie pop-up fixes for blogs and tech sites. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- A table of 5 named UK news sites you tested on a stated date: banner type (OneTrust etc.), auto-rejected yes/no, Pay-or-Consent yes/no.
- Before/after screenshot of one of those sites.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 14.75 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/uk-news-websites-auto-reject-cookie-popups.html:175 packs DNR rule numbers, file names and function names into the first answer (44 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/uk-news-websites-auto-reject-cookie-popups.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on UK news sites. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/uk-news-websites-auto-reject-cookie-popups.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on UK news sites. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (5 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 14 times inside <main>; 'Verified' 5 times; 'Honest' 2 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:221); 'Inspect Full Benchmarks →' (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:169, website/solutions/uk-news-websites-auto-reject-cookie-popups.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/uk-news-websites-auto-reject-cookie-popups.html:175 has 44 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__uk-news-websites-auto-reject-cookie-popups.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/uk-news-websites-auto-reject-cookie-popups.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/uk-news-websites-auto-reject-cookie-popups.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of UK news sites. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:246) promises evidence for UK news sites; the four images are generic store slides (slide-3-cookie-autoreject.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png). Fix: Rename to 'What it looks like on UK news sites' and show one real capture of UK news sites, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/uk-news-websites-auto-reject-cookie-popups.html:288, after about 3502px of desktop scroll (docHeightPx 4202); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/uk-news-websites-auto-reject-cookie-popups.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Information Scent** (Fail): website/solutions/uk-news-websites-auto-reject-cookie-popups.html:234 reuses a stock FAQ question shared with smart-tv-web-browsers-block-video-ads; it does not name UK news sites. Fix: Replace with a question a real visitor to this site asks (draft in aiTells).

## Responsive

- **desktop**: Body lines run to 91 characters (10 lines over 90ch). Evidence: render/solutions__uk-news-websites-auto-reject-cookie-popups.json desktop.maxLineCh=91, longLinesOver90ch=10. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__uk-news-websites-auto-reject-cookie-popups.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 7026px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__uk-news-websites-auto-reject-cookie-popups.json mobile.docHeightPx=7026; grid at website/solutions/uk-news-websites-auto-reject-cookie-popups.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__uk-news-websites-auto-reject-cookie-popups.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.
- **desktop**: Extra in-copy link under 24px tall: Complete Cookie Auto-Reject Guide 279x20. Evidence: render/solutions__uk-news-websites-auto-reject-cookie-popups.json desktop.tapSamples. Fix: Move the link out of the sentence into a full-width 'Related' card, or give it min-height:44px.
- **tablet**: Extra in-copy link under 24px tall: Complete Cookie Auto-Reject Guide 279x20. Evidence: render/solutions__uk-news-websites-auto-reject-cookie-popups.json tablet.tapSamples. Fix: Move the link out of the sentence into a full-width 'Related' card, or give it min-height:44px.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/uk-news-websites-auto-reject-cookie-popups.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/uk-news-websites-auto-reject-cookie-popups.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/uk-news-websites-auto-reject-cookie-popups.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/uk-news-websites-auto-reject-cookie-popups.html:249: slide-3-cookie-autoreject.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.
- Newspaper cosmetic selectors credited to the unloaded ABP list. Evidence: website/solutions/uk-news-websites-auto-reject-cookie-popups.html:187; extension/rules/abp_filter_list.txt is not referenced by extension/manifest.json or any extension/*.js file (grep for 'abp_filter' returns nothing outside the file itself), so the selectors quoted from it do not run in v1.4.1.. Fix: Remove the clause or ship the selectors.

## SaaS lifecycle

- **Discovery**: A searcher lands with a UK news sites question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/uk-news-websites-auto-reject-cookie-popups.html:175; first in-content CTA website/solutions/uk-news-websites-auto-reject-cookie-popups.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/uk-news-websites-auto-reject-cookie-popups.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/uk-news-websites-auto-reject-cookie-popups.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/uk-news-websites-auto-reject-cookie-popups". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/uk-news-websites-auto-reject-cookie-popups.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 694 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=694; shared blocks at website/solutions/uk-news-websites-auto-reject-cookie-popups.html:246, website/solutions/uk-news-websites-auto-reject-cookie-popups.html:284, website/solutions/uk-news-websites-auto-reject-cookie-popups.html:293. Fix: Add one block only this page can have: a dated capture or measurement from UK news sites (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/uk-news-websites-auto-reject-cookie-popups.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/uk-news-websites-auto-reject-cookie-popups.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/uk-news-websites-auto-reject-cookie-popups.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/uk-news-websites-auto-reject-cookie-popups.html:249: generic Chrome Web Store slides not taken on UK news sites; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/uk-news-websites-auto-reject-cookie-popups.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__uk-news-websites-auto-reject-cookie-popups`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/uk-news-websites-auto-reject-cookie-popups.html. Fix: Replace the paragraph at website/solutions/uk-news-websites-auto-reject-cookie-popups.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/uk-news-websites-auto-reject-cookie-popups.html. Fix: Use the aiTells drafts for website/solutions/uk-news-websites-auto-reject-cookie-popups.html:169 and website/solutions/uk-news-websites-auto-reject-cookie-popups.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/uk-news-websites-auto-reject-cookie-popups.html. Fix: Delete the 'Verified Research' badge (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:230); rename the h2 at website/solutions/uk-news-websites-auto-reject-cookie-popups.html:246 to 'What it looks like on UK news sites'; delete the store-slide figures.
- **P1** Add one real capture from UK news sites (A / Information Scent; effort Med, impact High). Files: website/solutions/uk-news-websites-auto-reject-cookie-popups.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/uk-news-websites-auto-reject-cookie-popups.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/uk-news-websites-auto-reject-cookie-popups.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/uk-news-websites-auto-reject-cookie-popups.html. Fix: website/solutions/uk-news-websites-auto-reject-cookie-popups.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/uk-news-websites-auto-reject-cookie-popups.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- uk-news-websites-auto-reject-cookie-popups-AT1 round 1: rejected. Notes: Criterion 6: 'cookie wall' and 'clicks Reject for you' contradict each other. A wall has no Reject button, which is the point of your own third sentence. Say 'cookie pop-up' in sentence 1. Competitor Swap: add the DeepBlock number ('one of 160 known cookie pop-up types'). Revised: UK news sites often hit you with a cookie pop-up and a floating video before you read a line. Sweepr DeepBlock clicks Reject on 160 known cookie pop-up types and blocks the video ad networks. Sites that offer only pay or accept still need your choice.
- uk-news-websites-auto-reject-cookie-popups-AT2 round 1: rejected. Notes: Information scent: this answer-box h2 answers the page's target query, and the slug and H1 are about 'auto-reject cookie pop-ups'. The draft drops it and becomes the generic 'What Sweepr DeepBlock does on X' pattern used across the batch. Keep the job word and the site, e.g. 'How Sweepr DeepBlock rejects cookie pop-ups on UK news'. Stay under 60 characters. Revised: How Sweepr DeepBlock rejects cookie pop-ups on UK news
- uk-news-websites-auto-reject-cookie-popups-AT3 round 1: rejected. Notes: Criterion 7/8: the answer box opens with 'It', which has no antecedent when this paragraph is quoted on its own (answer boxes are lifted into search snippets). Start with 'Sweepr DeepBlock'. The rest is accurate: all four CMPs are named in the content script, and Snigel, Kargo and Pub.network match rules 164, 185 and 168. Revised: Sweepr DeepBlock clicks Reject on OneTrust, Quantcast, Didomi and Usercentrics pop-ups and unlocks scrolling. It blocks floating video and ad auctions from Teads, Snigel, Kargo and Pub.network. It cannot get past pay-or-accept walls or paywalls.
- uk-news-websites-auto-reject-cookie-popups-AT4 round 1: approved. Notes: Approved. Every network named matches a loaded static rule (1-2, 4-5, 26, 164, 168, 185), and the abp_filter_list.txt reference is gone.
- uk-news-websites-auto-reject-cookie-popups-AT5 round 1: rejected. Notes: The copy is good: front-loaded, honest, calm. But '(Name the papers you have checked, with the date.)' is an editor note inside the copy. Move it to proofOfWork so the two sentences can ship as written. Revised: Some UK papers now give you two choices: pay, or accept ads. There is no Reject button to click, so Sweepr DeepBlock leaves the choice to you.
- uk-news-websites-auto-reject-cookie-popups-AT6 round 1: rejected. Notes: The FAQ answer under this h3 (:235) is not rewritten and answers a different question: 'DNR rules stop RTB auction bidders and outstream video players from loading...'. A new question over the old answer reads as a non-answer. Either supply the paired answer in the same item, or pick a question the existing answer actually answers. It also duplicates the next FAQ (:238, 'Why does a cookie wall still appear on UK newspapers that ask me to Pay or Accept?'). Choose a question the page does not already ask, e.g. 'Does it stop the floating video on news articles?' Revised: Q: Does it stop the floating video on news articles? A: Yes, when the video comes from Teads, Snigel, Kargo or Pub.network. Those players are blocked before they load, so the article stays still.
- uk-news-websites-auto-reject-cookie-popups-AT7 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 11 times; the higher count includes alt and attribute text.
- uk-news-websites-auto-reject-cookie-popups-AT8 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- uk-news-websites-auto-reject-cookie-popups-AT9 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not UK news sites captures, and your own caption note in this batch says no real UK news sites capture exists yet. 'What it looks like on UK news sites' would present generic slides as UK news sites proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated UK news sites captures exist, use 'UK news sites, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no UK news sites captures. When dated captures exist, use: 'UK news sites, with and without Sweepr DeepBlock'.
- uk-news-websites-auto-reject-cookie-popups-AT10 round 1: approved. Notes: Approved. Removing a generic caption that implies UK news sites proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- uk-news-websites-auto-reject-cookie-popups-AT11 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the UK news sites payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Open UK news with the cookie pop-up already rejected'. Keep it under 50 characters. Revised: Open UK news with the cookie pop-up rejected
- uk-news-websites-auto-reject-cookie-popups-AT12 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Cookie rejection, scroll unlocking and news ad blocking are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Cookie rejection, scroll unlocking and news ad blocking are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- uk-news-websites-auto-reject-cookie-popups-AT13 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Toggle mismatch: the H1 includes 'Block Floating Video Ads', but the draft swaps Video & Page Ad Blocking for Tracker-Free Links. Check Auto-Decline Cookie Pop-Ups and Video & Page Ad Blocking, on a news site. Revised: Add Sweepr DeepBlock to your browser, then open the popup on a news site and check that Auto-Decline Cookie Pop-Ups and Video & Page Ad Blocking are on.
- uk-news-websites-auto-reject-cookie-popups-AT14 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'Auto-Reject Cookie Banners (UK & EU)', 'Tech Review Sites Cookie Auto-Reject', 'Substack Cookie Popup Auto-Reject', 'Handle Anti-Adblock Overlays'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More cookie pop-up fixes for blogs and tech sites'. Revised: More cookie pop-up fixes for blogs and tech sites
- uk-news-websites-auto-reject-cookie-popups-AT15 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/uk-news-websites-auto-reject-cookie-popups.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/uk-news-websites-auto-reject-cookie-popups.html:349)"
