# /solutions/tradingview-charts-web-reduce-browser-ram-usage

- File: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html`
- Grade: **D**
- Pillars: A D, B D, C C, D C, E D

**Rationale:** Honest that chart memory comes from TradingView itself, but it claims TradingView's free tier carries Coinzilla and A-Ads crypto ads with no evidence, has the worst readability in the batch (FKGL 14.92), a broken question-mark h2, and refers to a 'Never Snooze' setting that does not exist. Overlaps with /solutions/investing-tradingview-charts-filter-ai-slop-and-scams.

**Summary:** Right stance on where the RAM goes; unbacked ad-network claims and a wrong setting name.

## AI tells and rewrites (round-1 drafts)

### tradingview-charts-web-reduce-browser-ram-usage-AT1 (Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:169` (hero lead paragraph)
- Before: Active traders keep multiple TradingView chart windows open all day. Blocking external ad networks and separating primary charts from idle symbol research tabs keeps your workstation responsive.
- Draft: Most of TradingView's memory use comes from its own live charts, not from ads. Sweepr DeepBlock blocks the outside ad networks and puts research tabs to sleep, while you keep your main chart awake.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT2 (Filler, Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:174` (answer box h2)
- Before: Stop TradingView Real-Time Financial Charts From Draining Laptop RAM & Battery?
- Draft: How to keep TradingView fast with many chart tabs open
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT3 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:175` (answer box paragraph)
- Before: SWEEPR Deepblock v1.4.1 blocks third-party ad networks on TradingView's free tier via static DNR rules (#1, #2, #10, #11, #214 coinzilla.com, #223 a-ads.com, #43–#46), lets you hide static free-tier banner containers with Hide Element (Element Zapper), and uses autoRamTamer with neverSnoozeSites to keep your main chart tabs alive while hibernating secondary lookup tabs.
- Draft: Block the outside ads, then choose which tabs sleep. Sweepr DeepBlock puts idle tabs to sleep after 10 minutes. On your main chart, open the popup and click Keep Site Awake so alerts keep running.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT4 (Hedged/neutral)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:188` (bullet)
- Before: Smart tab management with neverSnoozeSites: Add tradingview.com to Never Snooze if you rely on background browser price-alert tabs, OR leave it off so secondary symbol tabs automatically discard after 10 minutes idle via chrome.tabs.discard().
- Draft: Choose what sleeps: click Keep Site Awake in the popup on tradingview.com if you rely on alerts in a background tab. Otherwise idle chart tabs sleep after 10 minutes.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT5 (Hedged/neutral)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:222` (setup step 2)
- Before: Decide your Never Snooze rule for tradingview.com: If you need background TradingView alert tabs live all day, add tradingview.com to Never Snooze; otherwise let idle research charts snooze automatically.
- Draft: Decide if TradingView should sleep: if you need alerts in a background tab, click Keep Site Awake in the popup on tradingview.com.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT6 (Em-dash)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:212` (scope paragraph)
- Before: Blocking ads removes third-party ad-network overhead, but TradingView's live candlestick canvas and Pine Script indicators still require real GPU/CPU memory from the browser. Also, first-party "Upgrade to Pro" toast notifications are part of TradingView's own UI, avoid zapping chart toolbars and use neverSnoozeSites carefully if you depend on browser-tab alerts.
- Draft: Blocking ads removes outside ad code. Live charts and Pine Script indicators still need memory. 'Upgrade to Pro' pop-ups are part of TradingView itself, so do not hide chart toolbars by mistake.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT7 (Filler, Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:167` (hero eyebrow badge)
- Before: v1.4.1 • TradingView Ad & Multi-Tab RAM
- Draft: Delete the badge. The H1 already names the site, and the version number is repeated 11 times on this page.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT8 (Filler, Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:230` (FAQ section badge)
- Before: Verified Research
- Draft: Delete the badge. If you want a label, use: "Answers from Ben, who builds Sweepr DeepBlock".
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT9 (Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:246` (screenshot section h2)
- Before: Verified v1.4.1 Product & Network Captures
- Draft: What it looks like on TradingView
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT10 (Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:255` (first screenshot caption)
- Before: Chrome Task Manager (Shift+Esc) verifying low extension memory while background tabs hibernate.
- Draft: Remove this caption with its image. Replace it only when a real capture from TradingView exists, and caption it with the page shown, the date taken, and what the capture shows was blocked.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT11 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:284` (closing CTA h2)
- Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices
- Draft: Try it on TradingView free for 7 days
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT12 (Feature-not-outcome, Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:285` (closing CTA paragraph)
- Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- Draft: Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT13 (Filler)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:221` (setup step 1)
- Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking active.
- Draft: Add Sweepr DeepBlock to your browser. Open the popup and check that Video & Page Ad Blocking is on.
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT14 (Filler, Swap Test fail)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:294` (related links h2)
- Before: Related Verified Guides & Solutions
- Draft: More guides for similar sites
- Status: final

### tradingview-charts-web-reduce-browser-ram-usage-AT15 (Feature-not-outcome)
- Where: `website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:346` (mobile sticky bar reassurance line)
- Before: 14-Day Money-Back Guarantee
- Draft: Free for 7 days. No card needed.
- Status: final

## Copy iteration (Editorial Critic, round 2)

- **tradingview-charts-web-reduce-browser-ram-usage-AT1** approved R2. Before: Active traders keep multiple TradingView chart windows open all day. Blocking external ad networks and separating primary charts from idle symbol research tabs keeps your workstation responsive. -> Final: TradingView's live charts use memory that blocking ads cannot remove. Sweepr DeepBlock blocks the outside ad networks and puts idle research tabs to sleep. Pin your main chart tab and it never sleeps.. Iteration note: R1 caught an unmeasured memory claim and a missing mechanism; R2 softens the claim and uses tab pinning.
- **tradingview-charts-web-reduce-browser-ram-usage-AT3** approved R2. Before: SWEEPR Deepblock v1.4.1 blocks third-party ad networks on TradingView's free tier via static DNR rules (#1, #2, #10, #11, #214 coinzilla.com, #223 a-ads.com, #43–#46), lets you hide static free-tier banner containers with Hide Element (Element Zapper), and uses autoRamTamer with neverSnoozeSites to keep your main chart tabs alive while hibernating secondary lookup tabs. -> Final: Sweepr DeepBlock blocks the outside ads on TradingView, then puts idle tabs to sleep after 10 minutes. Pin your main chart tab and it never sleeps. Other TradingView tabs sleep as normal.. Iteration note: R1 caught that Keep Site Awake keeps every TradingView tab awake; R2 uses pinning for the main chart.
- **tradingview-charts-web-reduce-browser-ram-usage-AT4** approved R2. Before: Smart tab management with neverSnoozeSites: Add tradingview.com to Never Snooze if you rely on background browser price-alert tabs, OR leave it off so secondary symbol tabs automatically discard after 10 minutes idle via chrome.tabs.discard(). -> Final: Choose what sleeps: click Keep Site Awake in the popup on tradingview.com and every TradingView tab stays awake. To keep just one chart awake, pin its tab.. Iteration note: R1 asked for the per-site catch to be stated; R2 names it and adds pinning.
- **tradingview-charts-web-reduce-browser-ram-usage-AT5** approved R2. Before: Decide your Never Snooze rule for tradingview.com: If you need background TradingView alert tabs live all day, add tradingview.com to Never Snooze; otherwise let idle research charts snooze automatically. -> Final: Pin your main chart tab. Pinned tabs never sleep; other TradingView tabs sleep after 10 idle minutes.. Iteration note: R1 cut a near-copy of the bullet; R2 makes the step the pinning action.
- **tradingview-charts-web-reduce-browser-ram-usage-AT6** approved R2. Before: Blocking ads removes third-party ad-network overhead, but TradingView's live candlestick canvas and Pine Script indicators still require real GPU/CPU memory from the browser. Also, first-party "Upgrade to Pro" toast notifications are part of TradingView's own UI, avoid zapping chart toolbars and use neverSnoozeSites carefully if you depend on browser-tab alerts. -> Final: Blocking ads removes outside ad code. Live charts and Pine Script indicators still need memory. 'Upgrade to Pro' pop-ups come from TradingView itself, so blocking cannot stop them. If you hide one with a right-click, pick the pop-up, not the chart toolbar.. Iteration note: R1 fixed a non-sequitur; R2 separates the Pro pop-up point from the toolbar warning.
- **tradingview-charts-web-reduce-browser-ram-usage-AT8** approved R2. Before: Verified Research -> Final: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.. Iteration note: R1 rejected a two-option draft and a non-canonical 'Ben' byline; R2 committed to deleting the badge.
- **tradingview-charts-web-reduce-browser-ram-usage-AT9** approved R2. Before: Verified v1.4.1 Product & Network Captures -> Final: [DELETE] Remove this h2 with the generic gallery, which shows no TradingView captures. When dated captures exist, use: 'TradingView, with and without Sweepr DeepBlock'.. Iteration note: R1 caught a heading that would label generic store images as site proof; R2 deletes it until dated site captures exist.
- **tradingview-charts-web-reduce-browser-ram-usage-AT10** approved R2. Before: Chrome Task Manager (Shift+Esc) verifying low extension memory while background tabs hibernate. -> Final: Remove this caption with its image. Replace it only when a real capture from TradingView exists, and caption it with the page shown, the date taken, and the tab's memory before and after it was put to sleep.. Iteration note: R1 caught an ad-page measure ('what was blocked') on a RAM page; R2 asks for tab memory before and after sleep.
- **tradingview-charts-web-reduce-browser-ram-usage-AT11** approved R2. Before: Run Clean, Light Manifest V3 Filtering Across 5 Devices -> Final: Keep your main chart live while others sleep. Iteration note: R1 cut the 'free for 7 days' repeat of the button below; R2 turned the h2 into the site-specific payoff.
- **tradingview-charts-web-reduce-browser-ram-usage-AT12** approved R2. Before: 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer. -> Final: Ad blocking and tab sleeping are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.. Iteration note: R1 caught a paragraph identical on 20 pages and a raw /login path; R2 names this page's Pro features and links 'your account page'.
- **tradingview-charts-web-reduce-browser-ram-usage-AT13** approved R2. Before: Install SWEEPR Deepblock v1.4.1: Add v1.4.1 from /download with Video & Page Ad Blocking active. -> Final: Add Sweepr DeepBlock to your browser, then open the popup on tradingview.com and check that Video & Page Ad Blocking and Auto-Hibernate Idle Tabs are on.. Iteration note: R1 caught a site-agnostic step (and wrong or duplicate toggles where noted); R2 names the site and the right toggles.
- **tradingview-charts-web-reduce-browser-ram-usage-AT14** approved R2. Before: Related Verified Guides & Solutions -> Final: Other finance and crypto chart sites. Iteration note: R1 caught the inaccurate 'similar sites' label; R2 names what the four links share.

## Proof of work to add

- DevTools Network capture of tradingview.com free tier showing which ad hosts actually load, dated.
- Task Manager capture of 6 chart tabs: main chart kept awake, 5 asleep, memory column visible.

## Content issues (10 UX writing principles)

- **Use Plain, Everyday Language** (Fail): FKGL 14.92 for main prose (master-harness computeFkglFromHtml; target is 8 or below). website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:175 packs DNR rule numbers, file names and function names into the first answer (53 words in one block). Fix: Rewrite the hero lead and the answer box to the drafts in aiTells (FKGL 8 or below). Move every rule number, file name and function name (tracker_params.json, POPUNDER_TAB_URL_REGEX, autoRamTamer, pro_element_zapper) into one <details><summary>Technical detail for this page</summary> block placed after the table.
- **Practice Progressive Disclosure** (Fail): website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:175 (answer box) and the bullet list in the first glass-card section show rule IDs before the reader knows what the product does on TradingView. Fix: Answer box: plain answer only (40 words or fewer). Bullets: one outcome sentence each. Rule IDs and internals go inside a closed <details> element.
- **Focus on User Outcomes, Not Features** (Fail): Closing CTA website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:285 lists '36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES...)' instead of what changes for the reader on TradingView. Fix: Replace with the closing CTA draft in aiTells, which states what the reader gets and what it costs.
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Body copy says 'SWEEPR Deepblock' (4 times in <main>) while the nav says 'Sweepr DeepBlock' (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:92). Voice switches between third person ('SWEEPR Deepblock v1.4.1 blocks...'), 'our' and 'we' with no named maker. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy. Write as the maker in first person where the site speaks ('I keep these rules up to date'), and to the reader as 'you'.
- **Eliminate Redundancy** (Fail): 'v1.4.1' appears 11 times inside <main>; 'Verified' 5 times; 'Honest' 2 times. The sr-only table caption repeats the H1 plus 'technical breakdown'. Fix: Keep the version number once (in the technical <details> block). Remove 'Verified' and 'Honest' from headings and badges; let the content show it.
- **Prioritize Action-Oriented Labels** (Needs Work): Step 1 link text is the raw path '/download' (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:221); 'Inspect Full Benchmarks →' (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:247); secondary CTA 'Compare Pro Plans' (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:289). Fix: Link text 'Add to your browser' for /download; 'See the benchmark method' for /benchmarks; 'See prices' for /pricing.
- **Provide Helpful Microcopy at Friction Points** (Fail): Every mechanism on this page maps to a Pro entitlement (extension/background.js:854-861: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer) and Pro features are gated from day 8 (notes.md:10). The page never says this. Fix: Add the closing CTA paragraph draft in aiTells, which states the 7-day trial, the day-8 price and 1-click cancel.
- **Write Conversationally** (Needs Work): Hero lead and answer box are third-person spec sentences (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:169, website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:175). Fix: Use 'you' and short sentences, as in the aiTells drafts.

## UX law issues

- **Cognitive Load** (Fail): Answer box website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:175 has 53 words with rule numbers, file names and function names inline. Fix: Plain answer first; rule detail behind <details>.
- **Fitts's Law** (Fail): render/solutions__tradingview-charts-web-reduce-browser-ram-usage.json mobile tapSamples: /download 82x20, Inspect Full Benchmarks → 158x16 (under 24px tall, below WCAG 2.2 2.5.8). Fix: main ol a, #verifiedCapturesHeading + a, main p a { display:inline-flex; align-items:center; min-height:44px; padding-block:10px; } (or replace the inline '/download' link with a full button).
- **Cognitive Bias** (Fail): 'Verified' x5 ('Verified Research' badge website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:230, 'Verified v1.4.1 Product & Network Captures' website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:246, 'Related Verified Guides') sits on Chrome Web Store marketing slides, not captures of TradingView. Fix: Remove the word 'Verified' unless a dated capture of this site sits next to it.
- **Information Scent** (Fail): The h2 'Verified v1.4.1 Product & Network Captures' (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:246) promises evidence for TradingView; the four images are generic store slides (chrome-task-manager-ram-real.png, slide-5-ram-tamer-privacy.png, devtools-network-blocked-real.png, deepblock-popup-real.png). Fix: Rename to 'What it looks like on TradingView' and show one real capture of TradingView, or delete the section.
- **Fogg Behavior Model** (Needs Work): The only in-content prompt is at website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:288, after about 3506px of desktop scroll (docHeightPx 4206); step 1 asks for the install with a 20px-tall '/download' text link. Fix: Add one 'Add to your browser' button (href=/download?install=1) directly under the answer box, and make step 1 the same button.
- **Aesthetic-Usability Effect** (Needs Work): Same glass-card/pill template as every /solutions page: 3 gradient and 4 blur elements, 4 decorative pills, emerald and amber left-border callouts (screenshots/solutions__crunchyroll-anime-streams-block-video-ads.desktop.full.jpg shows the shared layout). Fix: Drop the pills and the backdrop blur on content cards (.glass-card { backdrop-filter:none; }); keep one callout style.
- **Hick's Law** (Needs Work): Footer block website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:315 shows 18 links under 'Popular Ad Blocker Guides & Comparisons' after 4 related cards and 2 CTAs. Fix: Cut the footer list to 6 links (Pricing, Download, Support, Refund, Terms, Privacy). Keep the related cards.
- **Peak-End Rule** (Needs Work): Page ends on the 18-link footer list (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:315) and a sticky bar that says '14-Day Money-Back Guarantee' (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:345), not on a clear next step. Fix: End <main> with the rewritten CTA block (price stated) and change the sticky line to 'Free for 7 days. No card needed.'
- **Error Prevention** (Fail): website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:222 sends users to 'Never Snooze'. The popup control is labelled 'Keep Site Awake' (extension/popup.js:383); there is no 'Never Snooze' setting or 'Settings > Never Snooze' path in extension/popup.html. Fix: Name the real control: 'Open the Sweepr DeepBlock popup on this site and click Keep Site Awake.'
- **Mental Model** (Needs Work): website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:222 describes a settings path that does not match the popup. Fix: Match the words on the page to the words in the popup.

## Responsive

- **desktop**: Body lines run to 91 characters (11 lines over 90ch). Evidence: render/solutions__tradingview-charts-web-reduce-browser-ram-usage.json desktop.maxLineCh=91, longLinesOver90ch=11. Fix: main section p, main section li, main section ol { max-width: 68ch; }
- **mobile**: Two text links are under 24px tall. Evidence: render/solutions__tradingview-charts-web-reduce-browser-ram-usage.json mobile.tapUnder24=2, tapSamples=['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Give these links min-height:44px with display:inline-flex; align-items:center (see Fitts's Law fix).
- **mobile**: Page is 6936px tall at 390px; about a third is the 4-image stock screenshot grid that stacks in one column. Evidence: render/solutions__tradingview-charts-web-reduce-browser-ram-usage.json mobile.docHeightPx=6936; grid at website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:249 uses grid-cols-1 md:grid-cols-2. Fix: Show one capture (the one specific to this site) and delete the other three figures.
- **desktop**: 5 text elements under 12px (pill badges text-[11px], related-card labels). Evidence: render/solutions__tradingview-charts-web-reduce-browser-ram-usage.json desktop.fontUnder12=5. Fix: Replace text-[11px] and text-[10px] with text-xs (12px) on any badge you keep; delete the decorative ones.

## Privacy and pricing

- The page sells tracker blocking but loads Google Analytics 4 (G-01MNBQSL9K) through a first-party /metrics proxy built to keep working in tracker-blocking browsers, and says nothing about it. Evidence: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:37-67 (gtag config with transport_url /metrics, lazy loader for /metrics/js); registry CRM-ga4-firstparty; nav.js:50-60 comment. Fix: Add one footer line on every page: 'This site counts visits with Google Analytics, sent through my own server. See /privacy.' Do not remove the hook without a tribunal ruling.
- Nothing on the page says the features it describes stop at day 8 without a paid plan. Evidence: extension/background.js:854-861 (all described features are Pro entitlements); notes.md:10 'Day 8 gates'; CTA block website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:284-289. Fix: Use the closing CTA paragraph draft in aiTells (trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel at /login).
- Mobile sticky bar leads with a refund promise for a product the visitor can try free, which reads as if payment comes first. Evidence: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:349). Fix: Line 1 'Sweepr DeepBlock', line 2 'Free for 7 days. No card needed.' Button 'Add to browser'. Keep id and href.
- Screenshot slides on this page carry marketing badges such as 'Zero Data Collected' and '100% On-Device' while the page itself runs GA4. Evidence: Images in figures from website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:249: chrome-task-manager-ram-real.png, slide-5-ram-tamer-privacy.png, devtools-network-blocked-real.png, deepblock-popup-real.png (store-assets slides show 'Zero Data Collected' footer). Fix: Remove the store slides from this page (see deleteList). If kept anywhere, the claim must say 'The extension collects no browsing data', not 'Zero data'.
- Claims TradingView's free tier serves Coinzilla (#214) and A-Ads (#223) crypto ads without evidence. Evidence: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:175, table website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:200. Fix: Name only networks seen in a dated DevTools capture of tradingview.com; otherwise say 'outside ad networks'.

## SaaS lifecycle

- **Discovery**: A searcher lands with a TradingView question and gets rule numbers first; the install prompt is near the bottom. Evidence: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:175; first in-content CTA website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:288. Fix: Plain answer, then an 'Add to your browser' button under it.
- **Signup/Checkout**: 'Start 7-Day Free Trial' is clear, but the price after day 8 is not on the page. Evidence: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:288; registry CL-2026-12-04 (keep the CTA label). Fix: Keep the label and href; add the price paragraph above it.
- **Adoption**: Users told to set a 'Never Snooze rule' cannot find it. Evidence: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:222. Fix: Name 'Keep Site Awake'.

## Technical SEO

- SoftwareApplication node reuses the site-wide @id '#software' but sets url to this solution page, so 98 pages each claim to be the canonical home of the same entity. Evidence: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:36 JSON-LD: "@id":"https://sweeprdeepblock.com/#software", "url":"https://sweeprdeepblock.com/solutions/tradingview-charts-web-reduce-browser-ram-usage". Fix: Set SoftwareApplication.url to https://sweeprdeepblock.com/ on every page (or reference it by @id only). Schema types stay the same.
- AggregateOffer lists 'Monthly Plan (1st Month Intro)' at 1.99 with no sign of the £4.99 that follows. Evidence: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:36 JSON-LD offers[0]. Fix: Add description 'First month £1.99, then £4.99 a month' to that Offer, or add a second Offer at 4.99.
- Thin unique content: about 689 words total, roughly half of it shared template (answer-box frame, setup steps, captures, CTA, related, footer). Evidence: manifest.json words=689; shared blocks at website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:246, website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:284, website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:293. Fix: Add one block only this page can have: a dated capture or measurement from TradingView (see proofOfWork).
- Overlaps with /solutions/investing-tradingview-charts-filter-ai-slop-and-scams (same platform, different promise). Evidence: manifest.json both slugs in sitemap. Fix: Cross-link with distinct intents (RAM on this page; sponsored clutter and pop-unders on the Investing/TradingView page, which must drop its AI-slop claims) or merge after the prune gate via tribunal.

## What to delete / cut

- Hero badge website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:167: invented product name, repeats the version.
- 'v1.4.1 Architecture' pill website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:181: decoration with no information.
- 'Verified Research' badge website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:230: unbacked claim.
- Three of the four figures in the captures grid from website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:249: generic Chrome Web Store slides not taken on TradingView; keep at most the DevTools network capture until a site-specific one exists.
- Footer link list website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:318-337: 18 links duplicate the nav and related cards; keep 6.

## Registry conflicts (to tribunal)

- `SEO-solutions__tradingview-charts-web-reduce-browser-ram-usage`: Change SoftwareApplication.url in JSON-LD to the homepage and add a description to the £1.99 Offer. Why: Fixes entity conflation across 98 pages and makes the price in rich results honest. Schema types unchanged.

## Actions

- **P0** State the day-8 Pro gate and price in the closing CTA block (E / Provide Helpful Microcopy at Friction Points; effort Low, impact High). Files: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html. Fix: Replace the paragraph at website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:285 with: "Everything on this page is part of Pro. You get all of it free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click at /login." Keep 'Start 7-Day Free Trial' and its href (CL-2026-12-04, CRM-install-param).
- **P0** Rewrite the hero lead and answer box in plain language; move rule IDs into <details> (B / Use Plain, Everyday Language; effort Low, impact High). Files: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html. Fix: Use the aiTells drafts for website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:169 and website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:175; add <details><summary>Technical detail for this page</summary>...</details> after the table holding the current rule numbers.
- **P0** Remove 'Verified' framing and generic store slides from the captures section (A / Cognitive Bias; effort Low, impact High). Files: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html. Fix: Delete the 'Verified Research' badge (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:230); rename the h2 at website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:246 to 'What it looks like on TradingView'; delete the store-slide figures.
- **P1** Add one real capture from TradingView (A / Information Scent; effort Med, impact High). Files: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html. Fix: See proofOfWork. Caption with page URL, date, browser and what was blocked.
- **P1** Raise in-copy link tap targets to 44px and cap line length at 68ch (C / Fitts's Law; effort Low, impact Med). Files: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html, website/style.css. Fix: main section p, main section li { max-width:68ch } ; main ol a, #verifiedCapturesHeading + a { display:inline-flex; align-items:center; min-height:44px }
- **P1** Use one brand spelling in visible copy (B / Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med). Files: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html. Fix: Replace visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' in <main> (leave title/schema to the tribunal).
- **P2** Rewrite mobile sticky reassurance line (E / Peak-End Rule; effort Low, impact Med). Files: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html. Fix: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:345: 'Free for 7 days. No card needed.'; button text 'Add to browser'; keep id mobileStickyDownloadBtn and href.
- **P2** Fix SoftwareApplication url and £1.99 Offer description in JSON-LD (E / Error Prevention; effort Low, impact Low). Files: website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html. Fix: Tribunal first (SEO registry). Set url to homepage; add Offer description 'First month £1.99, then £4.99 a month'.

## Editorial rounds

- tradingview-charts-web-reduce-browser-ram-usage-AT1 round 1: rejected. Notes: Criterion 6: 'Most of TradingView's memory use comes from its own live charts' is an unmeasured claim; back it with a Task Manager figure or soften to 'TradingView's live charts use memory that blocking ads cannot remove'. Criterion 3: 'while you keep your main chart awake' has no mechanism. Keep Site Awake works per site, so it would keep every TradingView tab awake. To keep one chart awake, pin it: pinned tabs are never put to sleep (background.js:2549). Revised: TradingView's live charts use memory that blocking ads cannot remove. Sweepr DeepBlock blocks the outside ad networks and puts idle research tabs to sleep. Pin your main chart tab and it never sleeps.
- tradingview-charts-web-reduce-browser-ram-usage-AT2 round 1: approved. Notes: Approved. Plain how-to, site-named, matches the user's situation.
- tradingview-charts-web-reduce-browser-ram-usage-AT3 round 1: rejected. Notes: Criterion 6 (mechanism error): Keep Site Awake adds tradingview.com to a per-site list (neverSnoozeSites holds host names, background.js:2556), so clicking it on your main chart keeps ALL TradingView tabs awake, research tabs included. That defeats the point of the paragraph. The per-tab control is pinning: pinned tabs are skipped (background.js:2549). Rewrite: 'Pin your main chart tab and it never sleeps. Other TradingView tabs sleep after 10 idle minutes.' Also drop 'so alerts keep running': the page has no evidence alerts depend on an open tab. Revised: Sweepr DeepBlock blocks the outside ads on TradingView, then puts idle tabs to sleep after 10 minutes. Pin your main chart tab and it never sleeps. Other TradingView tabs sleep as normal.
- tradingview-charts-web-reduce-browser-ram-usage-AT4 round 1: rejected. Notes: Accurate, but it hides the catch: Keep Site Awake applies to every TradingView tab, not one. Add the per-tab option: 'To keep just one chart awake, pin its tab.' (pinned tabs are skipped, background.js:2549). Revised: Choose what sleeps: click Keep Site Awake in the popup on tradingview.com and every TradingView tab stays awake. To keep just one chart awake, pin its tab.
- tradingview-charts-web-reduce-browser-ram-usage-AT5 round 1: rejected. Notes: Criterion 10: this setup step repeats the bullet above almost word for word. Make the step the action: 'Pin your main chart tab. Pinned tabs never sleep; other TradingView tabs sleep after 10 idle minutes.' Revised: Pin your main chart tab. Pinned tabs never sleep; other TradingView tabs sleep after 10 idle minutes.
- tradingview-charts-web-reduce-browser-ram-usage-AT6 round 1: rejected. Notes: Sentences 1-2 are good. Sentence 3 is a non-sequitur: 'pop-ups are part of TradingView itself, so do not hide chart toolbars' does not follow. Split the point: "'Upgrade to Pro' pop-ups come from TradingView itself, so blocking cannot stop them. If you hide one with a right-click, pick the pop-up, not the chart toolbar." Revised: Blocking ads removes outside ad code. Live charts and Pine Script indicators still need memory. 'Upgrade to Pro' pop-ups come from TradingView itself, so blocking cannot stop them. If you hide one with a right-click, pick the pop-up, not the chart toolbar.
- tradingview-charts-web-reduce-browser-ram-usage-AT7 round 1: approved. Notes: Approved. Deleting the templated eyebrow is right: the H1 already names the site and the version label adds nothing for the reader. Rationale nit only: visible text shows 'v1.4.1' 9 times; the higher count includes alt and attribute text.
- tradingview-charts-web-reduce-browser-ram-usage-AT8 round 1: rejected. Notes: Criterion 10 (decision, filler): the draft offers two options; the copy needs one. Delete the badge with no replacement. Drop the alternative 'Answers from Ben, who builds Sweepr DeepBlock': 'Ben' is not the canonical owner name (Benjamin Cook), it switches to third person where the site speaks as the maker ('I built...'), and a byline label over an FAQ adds nothing. Revised text: 'Delete the badge.' Revised: [DELETE] Remove the badge with no replacement. It claims verification that nothing on the page shows.
- tradingview-charts-web-reduce-browser-ram-usage-AT9 round 1: rejected. Notes: Criterion 6 (truth): the four images under this heading are generic product captures (store slide, DevTools panel, popup, generic before/after), not TradingView captures, and your own caption note in this batch says no real TradingView capture exists yet. 'What it looks like on TradingView' would present generic slides as TradingView proof. Make the heading depend on the proof: delete this h2 with the generic gallery now; when dated TradingView captures exist, use 'TradingView, with and without Sweepr DeepBlock'. Revised: [DELETE] Remove this h2 with the generic gallery, which shows no TradingView captures. When dated captures exist, use: 'TradingView, with and without Sweepr DeepBlock'.
- tradingview-charts-web-reduce-browser-ram-usage-AT10 round 1: rejected. Notes: Removing the generic caption is right, but the replacement brief measures the wrong thing for a RAM page: 'what the capture shows was blocked' fits an ad page. A TradingView capture should show tab memory before and after the tab sleeps (Chrome Task Manager, Shift+Esc), with the date and the number of tabs open. Change the last clause to: 'and caption it with the page shown, the date taken, and the tab's memory before and after it was put to sleep.' Revised: Remove this caption with its image. Replace it only when a real capture from TradingView exists, and caption it with the page shown, the date taken, and the tab's memory before and after it was put to sleep.
- tradingview-charts-web-reduce-browser-ram-usage-AT11 round 1: rejected. Notes: Criterion 10 (redundancy): 'free for 7 days' repeats the button directly below ('Start 7-Day Free Trial') and sentence 2 of the closing paragraph, so the reader sees the offer three times in one block. Criterion 4: the last heading before the button should state the TradingView payoff and leave the offer to the button. Rewrite as an outcome built only from facts on this page, e.g. 'Keep your main chart live while research tabs sleep'. Keep it under 50 characters. Revised: Keep your main chart live while others sleep
- tradingview-charts-web-reduce-browser-ram-usage-AT12 round 1: rejected. Notes: Facts check out against BRIEF (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel), but: (1) Site Swap fail: this paragraph is word-for-word identical on all 20 /solutions pages. Replace 'Everything on this page is part of Pro.' with the features this page actually describes, e.g. 'Ad blocking and tab sleeping are all Pro features.' (2) 'at /login' is a raw URL path in reader copy; write 'from your account page' and link those words to /login. (3) Keep 'free for 7 days, with no card' here only once the h2 stops repeating it (see the CTA h2 note). Revised: Ad blocking and tab sleeping are both Pro features. You get them free for 7 days, with no card. From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year. It covers 5 devices, and you can cancel in one click from <a href="/login">your account page</a>.
- tradingview-charts-web-reduce-browser-ram-usage-AT13 round 1: rejected. Notes: Site Swap fail: this step is word-for-word the same across the batch and names no site. Toggle mismatch: this is a RAM page ('Manage Multi-Tab RAM' in the H1), but the draft checks only Video & Page Ad Blocking. Check Video & Page Ad Blocking and Auto-Hibernate Idle Tabs, on tradingview.com. Revised: Add Sweepr DeepBlock to your browser, then open the popup on tradingview.com and check that Video & Page Ad Blocking and Auto-Hibernate Idle Tabs are on.
- tradingview-charts-web-reduce-browser-ram-usage-AT14 round 1: rejected. Notes: Criterion 6 and Site Swap: 'similar sites' is inaccurate here. The four links below are: 'DEXScreener Ad & Banner Blocker', 'CoinMarketCap Pop-Under Shield', 'Block Yahoo Finance Video Ads', 'Reduce Browser RAM & Speed Up Tabs'. Some are general guides, not similar sites, and the label would read the same on any page. Name what the links have in common, e.g. 'Other finance and crypto chart sites'. Revised: Other finance and crypto chart sites
- tradingview-charts-web-reduce-browser-ram-usage-AT15 round 1: approved. Notes: Approved. It front-loads the canonical 7-day, no-card trial, which matters more next to 'Install Now' than the 14-day refund. Site Swap does not apply: this is site-wide terms microcopy, not a claim about the site. It fits the bar at 32 characters.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> evidence: "website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:346 '14-Day Money-Back Guarantee' beside 'Install Now' (website/solutions/tradingview-charts-web-reduce-browser-ram-usage.html:349)"
- Corrected technicalSeo[3] -> fix: "Cross-link with distinct intents (RAM on this page; sponsored clutter and pop-unders on the Investing/TradingView page, which must drop its AI-slop claims) or merge after the prune gate via tribunal."
