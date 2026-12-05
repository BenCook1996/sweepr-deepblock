# /solutions/tiktok-web-reels-reduce-browser-ram-usage

- File: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Discard-based RAM saving is real (chrome.tabs.discard, audible tabs skipped), but TikTok cookie selectors are credited to the ABP list that is not loaded, the answer h2 is an imperative with a question mark, and the battery claim has no measurement. Includes the two Task Manager captures, the closest thing to proof in this batch, but neither shows TikTok.

**Summary:** The RAM angle fits; the cookie claim is not shipped and the screenshots are not of TikTok.

## AI tells and rewrites (round-1 drafts)

### tiktok-web-reels-reduce-browser-ram-usage-AT1 (Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:169` (hero lead paragraph)
- Before: Leaving TikTok web tabs open in the background keeps hardware video decoders and WebGL canvases hot in memory, while shared links attach ttclid tracking tags.
- Draft: A TikTok tab left open keeps playing video in the background and uses memory. Sweepr DeepBlock puts it to sleep after 10 idle minutes, or right away with Alt+Shift+Z, and strips the ttclid tag from links.
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT2 (Filler, Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:174` (answer box h2)
- Before: Stop TikTok Web & Desktop Feed From Draining Laptop RAM & Battery?
- Draft: How to stop a TikTok tab using memory in the background
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks third-party analytics and retargeting pixels (#43–#48), strips ttclid and utm_* parameters via tracker_params.json (#6), targets TikTok's cookie banners via cookieAutoClose (and our abp_filter_list.txt definitions tiktok.com##[class*="DivCookieBanner"] and tiktok.com##tiktok-cookie-banner), and discards idle background video tabs via autoRamTamer (Alt+Shift+Z).
- Draft: Sweepr DeepBlock puts idle tabs to sleep after 10 minutes, and Alt+Shift+Z does it now. A tab you are watching, or one playing sound, is left alone. It also rejects the cookie pop-up and strips ttclid from links.
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT4 (Feature-not-outcome)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:186` (bullet)
- Before: Cookie banner handling: processCookieBanners() clicks Decline/Reject controls automatically, while abp_filter_list.txt tracks TikTok-specific banner selectors (DivCookieBanner, tiktok-cookie-banner).
- Draft: Cookie pop-ups: Sweepr DeepBlock clicks Decline or Reject for you.
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT5 (Feature-not-outcome)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:200` (table cell)
- Before: GDPR cookie bannerscookieAutoClose + ABP definitionsAuto-declines & cleans banner clutter
- Draft: Automatic Reject click
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT6 (Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:234` (FAQ h3)
- Before: How do cosmetic rules and URL parameter stripping clean social feeds without breaking embedded media or infinite scroll?
- Draft: Does putting a TikTok tab to sleep lose my place?
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:167` (hero eyebrow badge)
- Before: v1.4.1 • TikTok Web Cookie & RAM Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 11 times on this page.
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT8 (Filler, Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT9 (Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on TikTok
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT10 (Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:255` (first screenshot caption)
- Before: Chrome Task Manager (Shift+Esc) verifying low extension memory while background tabs hibernate.
- Draft: Remove this caption with its image. Replace it only when a real capture from TikTok exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on TikTok free for 7 days
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT12 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT13 (Filler)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:221` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Auto-Decline Cookie Pop-Ups, Tracker-Free Links, and Auto-Hibernate Idle Tabs active.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Auto-Hibernate Idle Tabs and Tracker-Free Links are on.
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT14 (Filler, Swap Test fail)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### tiktok-web-reels-reduce-browser-ram-usage-AT15 (Feature-not-outcome)
- Where: `website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **tiktok-web-reels-reduce-browser-ram-usage-AT1** approved R2. Before: Leaving TikTok web tabs open in the background keeps hardware video decoders and WebGL canvases hot in memory, while shared links attach ttclid tracking tags. -> Final: A TikTok tab you leave paused in the background still holds video in memory. Sweepr DeepBlock puts it to sleep after 10 idle minutes, or right away with Alt+Shift+Z, and strips the ttclid tag from links.. Iteration note: R1 caught a contradiction (audible tabs never sleep); R2 describes the paused tab that does sleep.
- **tiktok-web-reels-reduce-browser-ram-usage-AT4** approved R2. Before: Cookie banner handling: processCookieBanners() clicks Decline/Reject controls automatically, while abp_filter_list.txt tracks TikTok-specific banner selectors (DivCookieBanner, tiktok-cookie-banner). -> Final: Cookie pop-ups: TikTok's own cookie banner is one of the 160 Sweepr DeepBlock knows, so it clicks Decline for you.. Iteration note: R1 caught a site-agnostic bullet; R2 cites TikTok's named banner entry in the CMP list.
- **tiktok-web-reels-reduce-browser-ram-usage-AT6** approved R2. Before: How do cosmetic rules and URL parameter stripping clean social feeds without breaking embedded media or infinite scroll? -> Final: Q: Does putting a TikTok tab to sleep lose my place? A: It reloads when you click it, so the feed starts again. A tab you are watching never sleeps.. Iteration note: R1 caught a mismatched answer and asked for honesty about reloads; R2 says the feed restarts.
- **tiktok-web-reels-reduce-browser-ram-usage-AT8** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **tiktok-web-reels-reduce-browser-ram-usage-AT9** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no TikTok captures. When dated captures exist, use: 'TikTok, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **tiktok-web-reels-reduce-browser-ram-usage-AT10** approved R2. Before: Chrome Task Manager (Shift+Esc) verifying low extension memory while background tabs hibernate. -> Final: Remove this caption with its image. Replace it only when a real capture from TikTok exists, and caption it with the page shown, the date taken, and the tab's memory before and after it was put to sleep.. Iteration note: R1 caught an ad-page measure ('what was blocked') on a RAM page; R2 asks for tab memory before and after sleep.
- **tiktok-web-reels-reduce-browser-ram-usage-AT11** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Leave TikTok open without it holding memory. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **tiktok-web-reels-reduce-browser-ram-usage-AT12** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Tab sleeping, cookie rejection and ttclid stripping are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **tiktok-web-reels-reduce-browser-ram-usage-AT13** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Auto-Decline Cookie Pop-Ups, Tracker-Free Links, and Auto-Hibernate Idle Tabs active. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on tiktok.com and check that Auto-Hibernate Idle Tabs and Auto-Decline Cookie Pop-Ups are on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **tiktok-web-reels-reduce-browser-ram-usage-AT14** approved R2. Before: Related Verified Guides & Solutions -> Final: More fixes for social feeds and tab memory. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- Chrome Task Manager capture of a TikTok tab before and after Alt+Shift+Z, dated, replacing the generic Task Manager image.
- Before/after URL of a shared TikTok link with ttclid removed.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 13.3 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:175 packs DNR rule numbers, file names and function names into the first answer (40 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on TikTok. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on TikTok. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (3 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 11 times inside <main>; 'Verified' 5 times; 'Honest' 2 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:221); 'Inspect Full Benchmarks →' (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:169, website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.
- **Front-Load Information** (Fail): website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:174 'Stop TikTok Web & Desktop Feed From Draining Laptop RAM & Battery?' is a command with a question mark; battery is not measured anywhere. Fix: Use the answer-box h2 draft; drop 'battery'.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:175 has 40 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__tiktok-web-reels-reduce-browser-ram-usage.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of TikTok. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:246) promises evidence for TikTok; the four images are generic store slides (chrome-task-manager-ram-real.png, slide-5-ram-tamer-privacy.png, devtools-network-blocked-real.png, deepblock-popup-real.png). Fix: Rename to 'What it looks like on TikTok' and show one real capture of TikTok, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:288, after about 3402px of desktop scroll (docHeightPx 4102); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'

## Responsive

- **desktop**: Body lines run to 91 characters (10 lines over 90ch). Evidence: render/solutions__tiktok-web-reels-reduce-browser-ram-usage.json desktop.maxLineCh=91, longLinesOver90ch=10. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__tiktok-web-reels-reduce-browser-ram-usage.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6653px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__tiktok-web-reels-reduce-browser-ram-usage.json mobile.docHeightPx=6653; grid at website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__tiktok-web-reels-reduce-browser-ram-usage.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.
- **tablet**: Extra in-copy link under 24px tall: X/Twitter Feed Ad Blocker 201x20. Evidence: render/solutions__tiktok-web-reels-reduce-browser-ram-usage.json tablet.tapSamples. Fix: Move the link out of the sentence into a full-width 'Related' card, or give it min-height:44px.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:249: chrome-task-manager-ram-real.png, slide-5-ram-tamer-privacy.png, devtools-network-blocked-real.png, deepblock-popup-real.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.
- TikTok cookie selectors credited to an unloaded ABP list. Evidence: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:175, website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:186; extension/rules/abp_filter_list.txt is not referenced by extension/manifest.json or any extension/*.js file (grep for 'abp_filter' returns nothing outside the file itself), so the selectors quoted from it do not run in v1.4.1.. Fix: Remove the ABP claims or ship the selectors.

## SaaS lifecycle

- **Discovery**: A searcher lands with a TikTok question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:175; first in-content CTA website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/tiktok-web-reels-reduce-browser-ram-usage". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 591 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=591; shared blocks at website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:246, website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:284, website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:293. Fix: Add one block only this page can have: a dated capture or measurement from TikTok (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:249: generic Chrome Web Store slides not taken on TikTok; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__tiktok-web-reels-reduce-browser-ram-usage`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html. Fix: Replace the paragraph at website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html. Fix: Use the aiTells drafts for website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:169 and website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html. Fix: Delete the 'Verified Research' badge (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:230); rename the h2 at website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:246 to 'What it looks like on TikTok'; delete the store-slide figures.
- **P1** Add one real capture from TikTok (A / Information Scent; effort Med, impact High). Files: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html. Fix: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- tiktok-web-reels-reduce-browser-ram-usage-AT1 round 1: rejected. Notes: Criterion 6 (contradiction): 'keeps playing video in the background ... puts it to sleep after 10 idle minutes'. A tab playing sound is audible, and audible tabs are never put to sleep (background.js:2549); your own answer box says so. Describe the tab that does sleep: 'A TikTok tab you leave paused in the background still holds video in memory.' Revised: A TikTok tab you leave paused in the background still holds video in memory. Sweepr DeepBlock puts it to sleep after 10 idle minutes, or right away with Alt+Shift+Z, and strips the ttclid tag from links.
- tiktok-web-reels-reduce-browser-ram-usage-AT2 round 1: approved. Notes: Approved. Plain how-to that names the site and the job, and the answer box answers it.
- tiktok-web-reels-reduce-browser-ram-usage-AT3 round 1: approved. Notes: Approved. Accurate to the code (10-minute idle timer, active and audible tabs skipped), DeepBlock-specific shortcut, and ttclid is in the 229-param list.
- tiktok-web-reels-reduce-browser-ram-usage-AT4 round 1: rejected. Notes: Site Swap fail: 'clicks Decline or Reject for you' reads the same on any site. The code has a named TikTok entry ('tiktok-cookie-banner', deepblock-content.js:122). Use it: 'Cookie pop-ups: TikTok's own cookie banner is one of the 160 Sweepr DeepBlock knows, so it clicks Decline for you.' Revised: Cookie pop-ups: TikTok's own cookie banner is one of the 160 Sweepr DeepBlock knows, so it clicks Decline for you.
- tiktok-web-reels-reduce-browser-ram-usage-AT5 round 1: approved. Notes: Approved. A terse outcome fits the table column; the row header already names the banner.
- tiktok-web-reels-reduce-browser-ram-usage-AT6 round 1: rejected. Notes: The FAQ answer under this h3 (:235) is not rewritten and answers a different question: 'tracker_params.json strips ttclid on navigation without interfering with video chunk loading...'. A new question over the old answer reads as a non-answer. Either supply the paired answer in the same item, or pick a question the existing answer actually answers. Criterion 6: answer honestly. A slept tab reloads when you click it, so the TikTok feed starts again. Pair: 'It reloads when you click it, so the feed starts again. A tab you are watching never sleeps.' Revised: Q: Does putting a TikTok tab to sleep lose my place? A: It reloads when you click it, so the feed starts again. A tab you are watching never sleeps.
- tiktok-web-reels-reduce-browser-ram-usage-AT7 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 9 times; the higher count includes alt and attribute text.
- tiktok-web-reels-reduce-browser-ram-usage-AT8 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- tiktok-web-reels-reduce-browser-ram-usage-AT9 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not TikTok captures, and your own caption note in this batch says no real TikTok capture exists yet. 'What it looks like on TikTok' would present generic slides as TikTok proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated TikTok captures exist, use 'TikTok, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no TikTok captures. When dated captures exist, use: 'TikTok, with and without Sweepr DeepBlock'.
- tiktok-web-reels-reduce-browser-ram-usage-AT10 round 1: rejected. Notes: Removing the generic caption is right, but the replacement brief measures the wrong thing for a RAM page: 'what the capture shows was blocked' fits an ad page. A TikTok capture should show tab memory before and after the tab sleeps (Chrome Task Manager, Shift+Esc), with the date and the number of tabs open. Change the last clause to: 'and caption it with the page shown, the date taken, and the tab's memory before and after it was put to sleep.' Revised: Remove this caption with its image. Replace it only when a real capture from TikTok exists, and caption it with the page shown, the date taken, and the tab's memory before and after it was put to sleep.
- tiktok-web-reels-reduce-browser-ram-usage-AT11 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the TikTok payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Leave TikTok open without it holding memory'. Keep it under 50 characters. Revised: Leave TikTok open without it holding memory
- tiktok-web-reels-reduce-browser-ram-usage-AT12 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Tab sleeping, cookie rejection and ttclid stripping are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Tab sleeping, cookie rejection and ttclid stripping are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- tiktok-web-reels-reduce-browser-ram-usage-AT13 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Toggle mismatch: the H1 leads with 'Auto-Reject TikTok Web Cookie Banners', but the draft drops Auto-Decline Cookie Pop-Ups. Check Auto-Hibernate Idle Tabs and Auto-Decline Cookie Pop-Ups, on tiktok.com. Revised: Add Sweepr DeepBlock to your browser, then open the popup on tiktok.com and check that Auto-Hibernate Idle Tabs and Auto-Decline Cookie Pop-Ups are on.
- tiktok-web-reels-reduce-browser-ram-usage-AT14 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'Threads Web Tracker & Ad Shield', 'Reduce Browser RAM & Speed Up Tabs', 'Strip UTM, fbclid & gclid Trackers', 'Auto-Reject Cookie Banners (UK & EU)'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes for social feeds and tab memory'. Revised: More fixes for social feeds and tab memory
- tiktok-web-reels-reduce-browser-ram-usage-AT15 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/tiktok-web-reels-reduce-browser-ram-usage.html:349)"
