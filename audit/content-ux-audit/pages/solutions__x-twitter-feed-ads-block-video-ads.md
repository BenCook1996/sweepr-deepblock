# /solutions/x-twitter-feed-ads-block-video-ads

- File: `website/solutions/x-twitter-feed-ads-block-video-ads.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Honest about first-party promoted posts and #47 ads-twitter.com is real, but the page says 'twclid and 19 other tracking parameters' and '229' in the same table, credits ads-twitter.com to the unloaded ABP list, and the slug and answer h2 promise video-ad blocking the body never covers.

**Summary:** Good honesty about promoted posts undone by a self-contradicting number and a video-ads promise.

## AI tells and rewrites (round-1 drafts)

### x-twitter-feed-ads-block-video-ads-AT1 (Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:169` (hero lead paragraph)
- Before: Reading X (formerly Twitter) on the web triggers external ads-twitter.com telemetry, twclid URL tracking on shared links, and sidebar promo cards.
- Draft: On x.com, Sweepr DeepBlock blocks X's outside ad tracker (ads-twitter.com) and strips twclid from links you click. Promoted posts come from X itself, so it cannot remove them all.
- Status: final

### x-twitter-feed-ads-block-video-ads-AT2 (Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:174` (answer box h2)
- Before: How to Block Video Ads on X / Twitter Web Feeds?
- Draft: What Sweepr DeepBlock can and cannot block on X
- Status: final

### x-twitter-feed-ads-block-video-ads-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks X's external ad and telemetry domain via static DNR rule #47 (||ads-twitter.com^) alongside Google/analytics beacons (#1, #43–#44), strips twclid, utm_*, fbclid, and gclid on outbound links via tracker_params.json (#6), and lets you hide sidebar "Who to follow" or promo widgets using Hide Element (Element Zapper).
- Draft: It blocks ads-twitter.com and strips tracking tags such as twclid from links. You can right-click side panels like 'Who to follow' to hide them. Promoted posts in the timeline come from X itself, so some will still show.
- Status: final

### x-twitter-feed-ads-block-video-ads-AT4 (Hedged/neutral)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:187` (bullet)
- Before: twclid & utm_* parameter stripping (#6): Outbound links clicked from X have twclid and 19 other tracking parameters stripped automatically before loading the destination page.
- Draft: Clean links: twclid, utm tags and the rest of the 229 tracking tags are removed before the next page loads.
- Status: final

### x-twitter-feed-ads-block-video-ads-AT5 (Filler, Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:184` (section intro)
- Before: Transparency matters on X because of how promoted tweets are served in 2026:
- Draft: Here is what Sweepr DeepBlock blocks on X, and what it cannot:
- Status: final

### x-twitter-feed-ads-block-video-ads-AT6 (Feature-not-outcome)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:186` (bullet clause)
- Before: External telemetry & ad servers blocked (#47): Static DNR rule #47 (and abp_filter_list.txt) blocks ||ads-twitter.com^ at the network layer before ad-conversion pings leave your browser.
- Draft: Rule #47 blocks ads-twitter.com before tracking pings leave your browser.
- Status: final

### x-twitter-feed-ads-block-video-ads-AT7 (Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:235` (FAQ h3)
- Before: How do cosmetic rules and URL parameter stripping clean social feeds without breaking embedded media or infinite scroll?
- Draft: Will hiding the side panel break my timeline?
- Status: final

### x-twitter-feed-ads-block-video-ads-AT8 (Filler, Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:167` (hero eyebrow badge)
- Before: v1.4.1 • X (Twitter) Web Tracker & Ad Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 13 times on this page.
- Status: final

### x-twitter-feed-ads-block-video-ads-AT9 (Filler, Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:231` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### x-twitter-feed-ads-block-video-ads-AT10 (Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:247` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on X (Twitter)
- Status: final

### x-twitter-feed-ads-block-video-ads-AT11 (Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:256` (first screenshot caption)
- Before: Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.
- Draft: Remove this caption with its image. Replace it only when a real capture from X (Twitter) exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### x-twitter-feed-ads-block-video-ads-AT12 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:285` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on X (Twitter) free for 7 days
- Status: final

### x-twitter-feed-ads-block-video-ads-AT13 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:286` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### x-twitter-feed-ads-block-video-ads-AT14 (Filler)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:222` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking and Tracker-Free Links active.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Tracker-Free Links is on.
- Status: final

### x-twitter-feed-ads-block-video-ads-AT15 (Filler, Swap Test fail)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:295` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### x-twitter-feed-ads-block-video-ads-AT16 (Feature-not-outcome)
- Where: `website/solutions/x-twitter-feed-ads-block-video-ads.html:347` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **x-twitter-feed-ads-block-video-ads-AT3** approved R2. Before: SWEEPR Deepblock v1.4.1 blocks X's external ad and telemetry domain via static DNR rule #47 (||ads-twitter.com^) alongside Google/analytics beacons (#1, #43–#44), strips twclid, utm_*, fbclid, and gclid on outbound links via tracker_params.json (#6), and lets you hide sidebar "Who to follow" or promo widgets using Hide Element (Element Zapper). -> Final: Sweepr DeepBlock cannot remove every promoted post, because X serves them with your timeline. It does block ads-twitter.com and strips tracking tags such as twclid from links. You can right-click side panels like 'Who to follow' and choose Hide distracting element on this page.. Iteration note: R1 fixed the 'It' opener and a repeat of the hero; R2 leads with the honest limit.
- **x-twitter-feed-ads-block-video-ads-AT9** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **x-twitter-feed-ads-block-video-ads-AT10** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no X captures. When dated captures exist, use: 'X, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **x-twitter-feed-ads-block-video-ads-AT12** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Click X links without the twclid tag. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **x-twitter-feed-ads-block-video-ads-AT13** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Blocking ads-twitter.com and link cleaning are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **x-twitter-feed-ads-block-video-ads-AT14** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking and Tracker-Free Links active. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on x.com and check that Tracker-Free Links is on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **x-twitter-feed-ads-block-video-ads-AT15** approved R2. Before: Related Verified Guides & Solutions -> Final: More fixes for X and other social feeds. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- Before/after of one x.com outbound link with twclid removed, dated.
- DevTools capture with ads-twitter.com blocked on x.com.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 14.66 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/x-twitter-feed-ads-block-video-ads.html:175 packs DNR rule numbers, file names and function names into the first answer (49 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/x-twitter-feed-ads-block-video-ads.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on X (Twitter). Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/x-twitter-feed-ads-block-video-ads.html:286 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on X (Twitter). Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (4 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/x-twitter-feed-ads-block-video-ads.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 13 times inside <main>; 'Verified' 5 times; 'Honest' 2 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/x-twitter-feed-ads-block-video-ads.html:222); 'Inspect Full Benchmarks →' (website/solutions/x-twitter-feed-ads-block-video-ads.html:248); secondary CTA 'Compare Pro Plans' (website/solutions/x-twitter-feed-ads-block-video-ads.html:290). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/x-twitter-feed-ads-block-video-ads.html:169, website/solutions/x-twitter-feed-ads-block-video-ads.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/x-twitter-feed-ads-block-video-ads.html:175 has 49 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__x-twitter-feed-ads-block-video-ads.json mobile tapSamples: /download 82x20, X / Twitter Guide 129x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/x-twitter-feed-ads-block-video-ads.html:231, 'Verified v1.4.1 Product & Network Captures' website/solutions/x-twitter-feed-ads-block-video-ads.html:247, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of X (Twitter). Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/x-twitter-feed-ads-block-video-ads.html:247) promises evidence for X (Twitter); the four images are generic store slides (slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png). Fix: Rename to 'What it looks like on X (Twitter)' and show one real capture of X (Twitter), or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/x-twitter-feed-ads-block-video-ads.html:289, after about 3434px of desktop scroll (docHeightPx 4134); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/x-twitter-feed-ads-block-video-ads.html:316 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/x-twitter-feed-ads-block-video-ads.html:316) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/x-twitter-feed-ads-block-video-ads.html:346), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Information Scent** (Fail): Slug '...-block-video-ads' and h2 website/solutions/x-twitter-feed-ads-block-video-ads.html:174 'How to Block Video Ads on X / Twitter Web Feeds?' while the body covers trackers and side panels only. Fix: Use the answer-box h2 draft.
- **Information Scent** (Fail): website/solutions/x-twitter-feed-ads-block-video-ads.html:235 reuses a stock FAQ question shared with threads, tiktok and tumblr solution pages; it does not name X. Fix: Replace with a question a real visitor to this site asks (draft in aiTells).

## Responsive

- **desktop**: Body lines run to 91 characters (10 lines over 90ch). Evidence: render/solutions__x-twitter-feed-ads-block-video-ads.json desktop.maxLineCh=91, longLinesOver90ch=10. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__x-twitter-feed-ads-block-video-ads.json mobile.tapUnder24=3, tapSamples=['/download 82x20', 'X / Twitter Guide 129x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6888px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__x-twitter-feed-ads-block-video-ads.json mobile.docHeightPx=6888; grid at website/solutions/x-twitter-feed-ads-block-video-ads.html:250 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__x-twitter-feed-ads-block-video-ads.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.
- **desktop**: Extra in-copy link under 24px tall: X / Twitter Guide 129x20, URL Parameter Stripping Guide 239x20. Evidence: render/solutions__x-twitter-feed-ads-block-video-ads.json desktop.tapSamples. Fix: Move the link out of the sentence into a full-width 'Related' card, or give it min-height:44px.
- **tablet**: Extra in-copy link under 24px tall: X / Twitter Guide 129x20. Evidence: render/solutions__x-twitter-feed-ads-block-video-ads.json tablet.tapSamples. Fix: Move the link out of the sentence into a full-width 'Related' card, or give it min-height:44px.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/x-twitter-feed-ads-block-video-ads.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/x-twitter-feed-ads-block-video-ads.html:285-290. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/x-twitter-feed-ads-block-video-ads.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/x-twitter-feed-ads-block-video-ads.html:350). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/x-twitter-feed-ads-block-video-ads.html:250: slide-2-video-streaming.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-1-hero-before-after.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.
- Parameter count contradiction (20 vs 229) on one page, and an ABP credit for a list that is not loaded. Evidence: website/solutions/x-twitter-feed-ads-block-video-ads.html:187 vs website/solutions/x-twitter-feed-ads-block-video-ads.html:202; extension/rules/abp_filter_list.txt is not referenced by extension/manifest.json or any extension/*.js file (grep for 'abp_filter' returns nothing outside the file itself), so the selectors quoted from it do not run in v1.4.1.. Fix: Use 229; drop the ABP mention.

## SaaS lifecycle

- **Discovery**: A searcher lands with a X (Twitter) question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/x-twitter-feed-ads-block-video-ads.html:175; first in-content CTA website/solutions/x-twitter-feed-ads-block-video-ads.html:289. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/x-twitter-feed-ads-block-video-ads.html:289; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/x-twitter-feed-ads-block-video-ads.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/x-twitter-feed-ads-block-video-ads". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/x-twitter-feed-ads-block-video-ads.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 691 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=691; shared blocks at website/solutions/x-twitter-feed-ads-block-video-ads.html:247, website/solutions/x-twitter-feed-ads-block-video-ads.html:285, website/solutions/x-twitter-feed-ads-block-video-ads.html:294. Fix: Add one block only this page can have: a dated capture or measurement from X (Twitter) (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/x-twitter-feed-ads-block-video-ads.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/x-twitter-feed-ads-block-video-ads.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/x-twitter-feed-ads-block-video-ads.html:231: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/x-twitter-feed-ads-block-video-ads.html:250: generic Chrome Web Store slides not taken on X (Twitter); keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/x-twitter-feed-ads-block-video-ads.html:319-338: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__x-twitter-feed-ads-block-video-ads`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.
- `SEO-solutions__x-twitter-feed-ads-block-video-ads`: Slug promises video ads; align after the prune gate (301) or add tested video-ad content. Why: Information scent; title/h1 already say trackers.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/x-twitter-feed-ads-block-video-ads.html. Fix: Replace the paragraph at website/solutions/x-twitter-feed-ads-block-video-ads.html:286 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/x-twitter-feed-ads-block-video-ads.html. Fix: Use the aiTells drafts for website/solutions/x-twitter-feed-ads-block-video-ads.html:169 and website/solutions/x-twitter-feed-ads-block-video-ads.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/x-twitter-feed-ads-block-video-ads.html. Fix: Delete the 'Verified Research' badge (website/solutions/x-twitter-feed-ads-block-video-ads.html:231); rename the h2 at website/solutions/x-twitter-feed-ads-block-video-ads.html:247 to 'What it looks like on X (Twitter)'; delete the store-slide figures.
- **P1** Add one real capture from X (Twitter) (A / Information Scent; effort Med, impact High). Files: website/solutions/x-twitter-feed-ads-block-video-ads.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/x-twitter-feed-ads-block-video-ads.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/x-twitter-feed-ads-block-video-ads.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/x-twitter-feed-ads-block-video-ads.html. Fix: website/solutions/x-twitter-feed-ads-block-video-ads.html:346: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/x-twitter-feed-ads-block-video-ads.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- x-twitter-feed-ads-block-video-ads-AT1 round 1: approved. Notes: Approved. Names the exact domain blocked (rule 47) and the param stripped, and states the honest limit on promoted posts. Site-specific and DeepBlock-specific.
- x-twitter-feed-ads-block-video-ads-AT2 round 1: approved. Notes: Approved. An honest, opinionated label that frames the can/cannot split the section delivers.
- x-twitter-feed-ads-block-video-ads-AT3 round 1: rejected. Notes: Criterion 7/8: the answer box opens with 'It', which has no antecedent when this paragraph is quoted on its own (answer boxes are lifted into search snippets). Start with 'Sweepr DeepBlock'. Also, sentence 1 repeats the hero almost verbatim. In the answer box, lead with the limit readers search for: 'Sweepr DeepBlock cannot remove every promoted post, because X serves them with your timeline...' and follow with what it does block. Revised: Sweepr DeepBlock cannot remove every promoted post, because X serves them with your timeline. It does block ads-twitter.com and strips tracking tags such as twclid from links. You can right-click side panels like 'Who to follow' and choose Hide distracting element on this page.
- x-twitter-feed-ads-block-video-ads-AT4 round 1: approved. Notes: Approved. Fixes the false '19 other parameters' to the canonical 229, and the mechanism (removed before the page loads) is accurate.
- x-twitter-feed-ads-block-video-ads-AT5 round 1: approved. Notes: Approved. Drops the '2026 transparency' preamble for a direct can/cannot lead-in.
- x-twitter-feed-ads-block-video-ads-AT6 round 1: approved. Notes: Approved. Rule 47 ('||ads-twitter.com^') is verified in static_ads_and_trackers.json, and the abp_filter_list.txt claim is gone.
- x-twitter-feed-ads-block-video-ads-AT7 round 1: approved. Notes: Approved. The existing answer (:236) answers it (hiding sidebar boxes leaves the timeline scrolling).
- x-twitter-feed-ads-block-video-ads-AT8 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 10 times; the higher count includes alt and attribute text.
- x-twitter-feed-ads-block-video-ads-AT9 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- x-twitter-feed-ads-block-video-ads-AT10 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not X (Twitter) captures, and your own caption note in this batch says no real X (Twitter) capture exists yet. 'What it looks like on X (Twitter)' would present generic slides as X (Twitter) proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated X (Twitter) captures exist, use 'X (Twitter), with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no X captures. When dated captures exist, use: 'X, with and without Sweepr DeepBlock'.
- x-twitter-feed-ads-block-video-ads-AT11 round 1: approved. Notes: Approved. Removing a generic caption that implies X (Twitter) proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- x-twitter-feed-ads-block-video-ads-AT12 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the X (Twitter) payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Click X links without the twclid tag'. Keep it under 50 characters. Revised: Click X links without the twclid tag
- x-twitter-feed-ads-block-video-ads-AT13 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'ads-twitter.com blocking and link cleaning are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Blocking ads-twitter.com and link cleaning are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- x-twitter-feed-ads-block-video-ads-AT14 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Toggle is right. Name the site: 'Add Sweepr DeepBlock to your browser, then open the popup on x.com and check that Tracker-Free Links is on.' Revised: Add Sweepr DeepBlock to your browser, then open the popup on x.com and check that Tracker-Free Links is on.
- x-twitter-feed-ads-block-video-ads-AT15 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'Block Promoted Posts on X / Twitter', 'Threads Web Tracker & Ad Shield', 'LinkedIn Promoted Feed Ad Blocker', 'Strip UTM, fbclid & gclid Trackers'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes for X and other social feeds'. Revised: More fixes for X and other social feeds
- x-twitter-feed-ads-block-video-ads-AT16 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/x-twitter-feed-ads-block-video-ads.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/x-twitter-feed-ads-block-video-ads.html:350)"
