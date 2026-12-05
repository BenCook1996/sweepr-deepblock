# /solutions/nexus-mods-community-stop-malvertising-popunders

- File: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Good honest limit on the 5-second free-tier wait and nxm:// links, but the slug and answer h2 promise pop-under protection the body never covers, the lead names Playwire which has no rule in static_ads_and_trackers.json, and the FAQ is copied from the Fandom page.

**Summary:** The modlist-tabs angle is real and specific; the malvertising promise, the Playwire claim and the off-topic FAQ undo it.

## AI tells and rewrites (round-1 drafts)

### nexus-mods-community-stop-malvertising-popunders-AT1 (Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:169` (hero lead paragraph)
- Before: Modding Skyrim, Fallout, Cyberpunk, or Stardew Valley on Nexus Mods means opening dozens of mod tabs filled with Venatus/Playwire banners and sticky video players.
- Draft: A big modlist can mean dozens of Nexus Mods tabs, each with banners and a sticky video player. Sweepr DeepBlock blocks those ads, and Alt+Shift+Z puts idle mod tabs to sleep.
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT2 (Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:174` (answer box h2)
- Before: How to Stop Malvertising & Pop-Unders on Nexus Mods & Gaming Mod Hubs Permanently?
- Draft: What Sweepr DeepBlock blocks on Nexus Mods
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks Nexus Mods' third-party ad networks via static DNR rules (#1–#3, #13–#31, #168 pub.network, #40 imasdk.googleapis.com, #41 fundingchoicesmessages.google.com), neutralizes anti-adblock onerror probes in deepstealth-main.js, and frees RAM across 20+ open mod tabs using autoRamTamer (Alt+Shift+Z).
- Draft: It blocks the ad networks on Nexus Mods pages, such as Google's ad servers, Amazon and Pub.network, and it hides the anti-adblock check. Press Alt+Shift+Z to put idle mod tabs to sleep. It does not skip the free download wait.
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT4 (Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:234` (FAQ h3)
- Before: How do MV3 cosmetic rules and Tab RAM Tamer tame Fandom/mod-hub tabs, and when should users also pair Indie Wiki Buddy?
- Draft: Will putting tabs to sleep stop a mod download?
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT5 (Em-dash)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:212` (scope paragraph)
- Before: SWEEPR Deepblock v1.4.1 removes visual ad clutter and sticky video units on nexusmods.com, but it does not bypass Nexus Mods' server-side free-tier download speed cap or 5-second "Slow Download" countdown timer, those are enforced on Nexus Mods' download servers.
- Draft: Sweepr DeepBlock removes ads and sticky video players on nexusmods.com. It does not skip the free-tier speed cap or the 5-second wait. Nexus Mods runs those on its own servers.
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT6 (Hedged/neutral, Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:184` (section intro)
- Before: Modding sessions routinely leave 30–50 Nexus Mods tabs open while testing load orders. v1.4.1 keeps pages clean and memory under control:
- Draft: A modlist build can leave dozens of tabs open. Here is what Sweepr DeepBlock does in each one:
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:167` (hero eyebrow badge)
- Before: v1.4.1 • Nexus Mods Web & RAM Shield
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 14 times on this page.
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT8 (Filler, Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT9 (Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on Nexus Mods
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT10 (Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:255` (first screenshot caption)
- Before: Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows.
- Draft: Remove this caption with its image. Replace it only when a real capture from Nexus Mods exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on Nexus Mods free for 7 days
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT12 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT13 (Filler)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:221` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking enabled.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Video & Page Ad Blocking is on.
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT14 (Filler, Swap Test fail)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### nexus-mods-community-stop-malvertising-popunders-AT15 (Feature-not-outcome)
- Where: `website/solutions/nexus-mods-community-stop-malvertising-popunders.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **nexus-mods-community-stop-malvertising-popunders-AT3** approved R2. Before: SWEEPR Deepblock v1.4.1 blocks Nexus Mods' third-party ad networks via static DNR rules (#1–#3, #13–#31, #168 pub.network, #40 imasdk.googleapis.com, #41 fundingchoicesmessages.google.com), neutralizes anti-adblock onerror probes in deepstealth-main.js, and frees RAM across 20+ open mod tabs using autoRamTamer (Alt+Shift+Z). -> Final: Sweepr DeepBlock blocks the ad networks on Nexus Mods pages, such as Google's ad servers, Amazon and Pub.network. It answers the site's ad-blocker check with stand-in ad scripts, so no 'turn off your ad blocker' box appears. Press Alt+Shift+Z to put idle mod tabs to sleep. It does not skip the free download wait.. Iteration note: R1 fixed the 'It' opener and the wrong 'hides the check' mechanism; R2 names the DeepStealth stand-in scripts.
- **nexus-mods-community-stop-malvertising-popunders-AT4** approved R2. Before: How do MV3 cosmetic rules and Tab RAM Tamer tame Fandom/mod-hub tabs, and when should users also pair Indie Wiki Buddy? -> Final: Q: Will putting tabs to sleep stop a mod download? A: No. Your active tab never sleeps, and a download keeps running in the browser after its tab sleeps.. Iteration note: R1 caught an h3 with a mismatched answer; R2 pairs it with an accurate answer about downloads.
- **nexus-mods-community-stop-malvertising-popunders-AT6** approved R2. Before: Modding sessions routinely leave 30–50 Nexus Mods tabs open while testing load orders. v1.4.1 keeps pages clean and memory under control: -> Final: In each Nexus Mods tab, Sweepr DeepBlock:. Iteration note: R1 cut a near-copy of the hero sentence; R2 is a one-line lead-in.
- **nexus-mods-community-stop-malvertising-popunders-AT8** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **nexus-mods-community-stop-malvertising-popunders-AT9** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no Nexus Mods captures. When dated captures exist, use: 'Nexus Mods, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **nexus-mods-community-stop-malvertising-popunders-AT11** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Build your modlist without sticky video ads. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **nexus-mods-community-stop-malvertising-popunders-AT12** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Ad blocking, the DeepStealth answer to ad-blocker checks and Alt+Shift+Z are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **nexus-mods-community-stop-malvertising-popunders-AT13** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking enabled. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on nexusmods.com and check that Video & Page Ad Blocking is on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **nexus-mods-community-stop-malvertising-popunders-AT14** approved R2. Before: Related Verified Guides & Solutions -> Final: More fixes for modders and game wikis. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- Chrome Task Manager capture with 25 nexusmods.com tabs open, before and after Alt+Shift+Z, with the memory column visible. Caption with the date and machine.
- DevTools Network capture of one Nexus Mods mod page with the ad requests marked blocked.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 11.79 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/nexus-mods-community-stop-malvertising-popunders.html:175 packs DNR rule numbers, file names and function names into the first answer (38 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/nexus-mods-community-stop-malvertising-popunders.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on Nexus Mods. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/nexus-mods-community-stop-malvertising-popunders.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on Nexus Mods. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (4 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 14 times inside <main>; 'Verified' 5 times; 'Honest' 2 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:221); 'Inspect Full Benchmarks →' (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:169, website/solutions/nexus-mods-community-stop-malvertising-popunders.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/nexus-mods-community-stop-malvertising-popunders.html:175 has 38 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__nexus-mods-community-stop-malvertising-popunders.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/nexus-mods-community-stop-malvertising-popunders.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/nexus-mods-community-stop-malvertising-popunders.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of Nexus Mods. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:246) promises evidence for Nexus Mods; the four images are generic store slides (slide-4-scam-shop-search.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-3-cookie-autoreject.png). Fix: Rename to 'What it looks like on Nexus Mods' and show one real capture of Nexus Mods, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/nexus-mods-community-stop-malvertising-popunders.html:288, after about 3323px of desktop scroll (docHeightPx 4023); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/nexus-mods-community-stop-malvertising-popunders.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Information Scent** (Fail): Slug '...-stop-malvertising-popunders' and h2 website/solutions/nexus-mods-community-stop-malvertising-popunders.html:174 'How to Stop Malvertising & Pop-Unders on Nexus Mods ... Permanently?' are not answered anywhere in the body (no pop-under rule or tab-killer mentioned). Fix: Use the answer-box h2 draft; if Nexus Mods pop-unders are real, add a dated capture and the tab-killer explanation.
- **Information Scent** (Fail): website/solutions/nexus-mods-community-stop-malvertising-popunders.html:234 reuses a stock FAQ question shared with roblox-web-community-filter-ai-slop-and-scams and the Fandom solution page; it does not name Nexus Mods. Fix: Replace with a question a real visitor to this site asks (draft in aiTells).

## Responsive

- **desktop**: Body lines run to 91 characters (10 lines over 90ch). Evidence: render/solutions__nexus-mods-community-stop-malvertising-popunders.json desktop.maxLineCh=91, longLinesOver90ch=10. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__nexus-mods-community-stop-malvertising-popunders.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6756px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__nexus-mods-community-stop-malvertising-popunders.json mobile.docHeightPx=6756; grid at website/solutions/nexus-mods-community-stop-malvertising-popunders.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__nexus-mods-community-stop-malvertising-popunders.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/nexus-mods-community-stop-malvertising-popunders.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/nexus-mods-community-stop-malvertising-popunders.html:249: slide-4-scam-shop-search.png, devtools-network-blocked-real.png, deepblock-popup-real.png, slide-3-cookie-autoreject.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.
- Lead names Playwire as blocked; no Playwire domain exists in any static ruleset, and Venatus is covered only by rule #2879, which the page does not cite. Evidence: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:169; python scan of extension/rules/*.json: 'playwire' 0 matches, 'venatus' 1 match (static #2879). Fix: Remove 'Playwire' or add the rule. Name only networks you can point to in the ruleset.

## SaaS lifecycle

- **Discovery**: A searcher lands with a Nexus Mods question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:175; first in-content CTA website/solutions/nexus-mods-community-stop-malvertising-popunders.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/nexus-mods-community-stop-malvertising-popunders". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 631 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=631; shared blocks at website/solutions/nexus-mods-community-stop-malvertising-popunders.html:246, website/solutions/nexus-mods-community-stop-malvertising-popunders.html:284, website/solutions/nexus-mods-community-stop-malvertising-popunders.html:293. Fix: Add one block only this page can have: a dated capture or measurement from Nexus Mods (see proofOfWork).

## What to delete / cut

- Hero badge website/solutions/nexus-mods-community-stop-malvertising-popunders.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/nexus-mods-community-stop-malvertising-popunders.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/nexus-mods-community-stop-malvertising-popunders.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/nexus-mods-community-stop-malvertising-popunders.html:249: generic Chrome Web Store slides not taken on Nexus Mods; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/nexus-mods-community-stop-malvertising-popunders.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__nexus-mods-community-stop-malvertising-popunders`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.
- `SEO-solutions__nexus-mods-community-stop-malvertising-popunders`: Slug promises pop-unders; page is about sticky ads and tab RAM. Either add real pop-under content or 301 to an ads/RAM slug after the prune gate. Why: Information scent; current title/h1 already say 'Sticky Video & Banner Ads'.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/nexus-mods-community-stop-malvertising-popunders.html. Fix: Replace the paragraph at website/solutions/nexus-mods-community-stop-malvertising-popunders.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/nexus-mods-community-stop-malvertising-popunders.html. Fix: Use the aiTells drafts for website/solutions/nexus-mods-community-stop-malvertising-popunders.html:169 and website/solutions/nexus-mods-community-stop-malvertising-popunders.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/nexus-mods-community-stop-malvertising-popunders.html. Fix: Delete the 'Verified Research' badge (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:230); rename the h2 at website/solutions/nexus-mods-community-stop-malvertising-popunders.html:246 to 'What it looks like on Nexus Mods'; delete the store-slide figures.
- **P1** Add one real capture from Nexus Mods (A / Information Scent; effort Med, impact High). Files: website/solutions/nexus-mods-community-stop-malvertising-popunders.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/nexus-mods-community-stop-malvertising-popunders.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/nexus-mods-community-stop-malvertising-popunders.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/nexus-mods-community-stop-malvertising-popunders.html. Fix: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/nexus-mods-community-stop-malvertising-popunders.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- nexus-mods-community-stop-malvertising-popunders-AT1 round 1: approved. Notes: Approved. Site-specific scenario (modlist, dozens of tabs), and Alt+Shift+Z is a DeepBlock-only control (manifest 'snooze-inactive-tabs'), so it passes both swap tests.
- nexus-mods-community-stop-malvertising-popunders-AT2 round 1: approved. Notes: Approved. Keeps the job word ('blocks') and the site, and the paragraph below answers it.
- nexus-mods-community-stop-malvertising-popunders-AT3 round 1: rejected. Notes: Criterion 7/8: the answer box opens with 'It', which has no antecedent when this paragraph is quoted on its own (answer boxes are lifted into search snippets). Start with 'Sweepr DeepBlock'. (2) 'it hides the anti-adblock check' misstates the mechanism: DeepStealth does not hide the check, it feeds it stand-in ad scripts so the check passes (deepstealth-main.js surrogates). Say: 'It answers the site's ad-blocker check with stand-in ad scripts, so no "turn off your ad blocker" box appears.' That is also the DeepBlock-specific detail that passes the Swap Test. Revised: Sweepr DeepBlock blocks the ad networks on Nexus Mods pages, such as Google's ad servers, Amazon and Pub.network. It answers the site's ad-blocker check with stand-in ad scripts, so no 'turn off your ad blocker' box appears. Press Alt+Shift+Z to put idle mod tabs to sleep. It does not skip the free download wait.
- nexus-mods-community-stop-malvertising-popunders-AT4 round 1: rejected. Notes: The FAQ answer under this h3 (:235) is not rewritten and answers a different question: 'DNR blocking strips heavy RTB auction scripts ... Pair Indie Wiki Buddy'. A new question over the old answer reads as a non-answer. Either supply the paired answer in the same item, or pick a question the existing answer actually answers. It also overlaps the next FAQ (:238, 'Will blocking ads break ... download links?'). If you keep the sleep question, pair it with: 'No. Your active tab never sleeps, and a download keeps running in the browser after its tab sleeps.' Revised: Q: Will putting tabs to sleep stop a mod download? A: No. Your active tab never sleeps, and a download keeps running in the browser after its tab sleeps.
- nexus-mods-community-stop-malvertising-popunders-AT5 round 1: approved. Notes: Approved. Front-loaded, honest scope, names the 5-second wait from the source, and the comma splice is gone.
- nexus-mods-community-stop-malvertising-popunders-AT6 round 1: rejected. Notes: Criterion 10: 'A modlist build can leave dozens of tabs open' repeats the hero's first sentence almost word for word, and 'Here is what ... does' is filler. Cut to the lead-in the list needs, e.g. 'In each Nexus Mods tab, Sweepr DeepBlock:' Revised: In each Nexus Mods tab, Sweepr DeepBlock:
- nexus-mods-community-stop-malvertising-popunders-AT7 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 11 times; the higher count includes alt and attribute text.
- nexus-mods-community-stop-malvertising-popunders-AT8 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- nexus-mods-community-stop-malvertising-popunders-AT9 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not Nexus Mods captures, and your own caption note in this batch says no real Nexus Mods capture exists yet. 'What it looks like on Nexus Mods' would present generic slides as Nexus Mods proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated Nexus Mods captures exist, use 'Nexus Mods, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no Nexus Mods captures. When dated captures exist, use: 'Nexus Mods, with and without Sweepr DeepBlock'.
- nexus-mods-community-stop-malvertising-popunders-AT10 round 1: approved. Notes: Approved. Removing a generic caption that implies Nexus Mods proof is right, and the replacement brief (page shown, date, what was blocked) sets a falsifiable bar for the capture.
- nexus-mods-community-stop-malvertising-popunders-AT11 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the Nexus Mods payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Build your modlist without sticky video ads'. Keep it under 50 characters. Revised: Build your modlist without sticky video ads
- nexus-mods-community-stop-malvertising-popunders-AT12 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Ad blocking, the DeepStealth anti-adblock answer and Alt+Shift+Z are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Ad blocking, the DeepStealth answer to ad-blocker checks and Alt+Shift+Z are all Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- nexus-mods-community-stop-malvertising-popunders-AT13 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Add Sweepr DeepBlock to your browser, then open the popup on nexusmods.com and check that Video & Page Ad Blocking is on. Revised: Add Sweepr DeepBlock to your browser, then open the popup on nexusmods.com and check that Video & Page Ad Blocking is on.
- nexus-mods-community-stop-malvertising-popunders-AT14 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'CurseForge Mods Pop-Under Shield', 'Fandom Wikis RAM & Ad Blocker', 'Reduce Browser RAM & Speed Up Tabs', 'Handle Anti-Adblock Overlays'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'More fixes for modders and game wikis'. Revised: More fixes for modders and game wikis
- nexus-mods-community-stop-malvertising-popunders-AT15 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/nexus-mods-community-stop-malvertising-popunders.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/nexus-mods-community-stop-malvertising-popunders.html:349)"
- Added privacy/pricing finding: False feature claim: the slide-4 figure says the product filters AI slop ("Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."; alt "filtering AI slop and malvertising search clutter"). v1.4.1 has no AI-slop or scam filtering. Evidence: website/solutions/nexus-mods-community-stop-malvertising-popunders.html:253 (alt), website/solutions/nexus-mods-community-stop-malvertising-popunders.html:255 (figcaption); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the whole <figure> at website/solutions/nexus-mods-community-stop-malvertising-popunders.html:250-256. Do not re-caption it: the slide itself advertises the unshipped feature.
- Added action (P0) **Delete the AI-slop figure**: Remove lines 250-256 (<figure> with slide-4-scam-shop-search.png and its "AI slop" caption).
