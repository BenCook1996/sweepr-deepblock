# /solutions/dex-token-screeners-block-video-ads audit

- URL: `/solutions/dex-token-screeners-block-video-ads`
- File: `website/solutions/dex-token-screeners-block-video-ads.html`
- Grade: **D**  
- Pillars: A C, B D, C C, D C, E C

**Rationale:** The 'do not zap Boosted rows' warning (:204, :213, :224) is specific and protective, but the answer box and first FAQ are near-copies of the CoinMarketCap page and the chart FAQ makes an absolute 'never blocked' promise. [Verifier: lowered from C because its slide-4 figure (website/solutions/dex-token-screeners-block-video-ads.html:256) claims AI-slop filtering that v1.4.1 does not ship; the six B6/B7 pages with the identical figure (curseforge, fextralife, mangadex, nexus-mods, quora, threads) are D, so a C here was inconsistent]

**Summary:** Useful caution, sibling-swappable copy.

## AI tells and rewrites (17)

### solutions__dex-token-screeners-block-video-ads-AT1 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks third-party crypto ad exchanges via static DNR rules (#214 ||coinzilla.com^, #223 ||a-ads.com^, #1–#3) and 18 cryptominer rules (#101–#118), lets you permanently collapse static header/sidebar promo banners with Hide Element (Element Zapper), and uses autoRamTamer with neverSnoozeSites to hibernate unused tabs without discarding your primary live chart."
- Draft: "Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads and 18 known miner domains. Hide the static banner slots with one right-click. Your main chart stays awake while other tabs sleep."
- Round 1: rejected. Critic notes: C6: 'Your main chart stays awake while other tabs sleep' is false by default. Only the active, pinned or audible tab, or a Keep Site Awake site, is skipped (background.js:2545-2558). Say: 'Click Keep Site Awake on DEX Screener so your chart stays live while other tabs sleep.' Also 'with one right-click' is two actions; say 'from the right-click menu'.
  - Revised (round 2 proposal): "Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads and 18 known miner domains. Hide static banner slots from the right-click menu. Click Keep Site Awake on DEX Screener so your chart stays live while other tabs sleep."
- Round 2: approved. Critic notes: Approved. R1 caught that 'your main chart stays awake' is false without Keep Site Awake; R2 approved.
- Final: "Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads and 18 known miner domains. Hide static banner slots from the right-click menu. Click Keep Site Awake on DEX Screener so your chart stays live while other tabs sleep."
- Iteration note: R1 caught that 'your main chart stays awake' is false without Keep Site Awake; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT2 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:235` (FAQ question)
- Before: "How do MV3 network rules (coinzilla/a-ads) and Tab & RAM Tamer protect multi-tab crypto/chart workflows without breaking live price feeds?"
- Draft: "Will hiding banners hide real token pairs?"
- Round 1: approved. Critic notes: Approved: the reader's real fear on a screener, site-specific.
- Final: "Will hiding banners hide real token pairs?"
- Iteration note: R1 approved: replaced a jargon DNR question with the hidden-pairs worry.

### solutions__dex-token-screeners-block-video-ads-AT3 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:236` (FAQ answer)
- Before: "DNR rules block external crypto ad exchanges while leaving WebSocket price feeds intact, and neverSnoozeSites keeps your primary live chart tab active while discarding idle research tabs."
- Draft: "Only if you zap the table. Use Hide distracting element on the banner wrappers at the top and side, never on table rows."
- Round 1: approved. Critic notes: Approved: front-loaded, gives a rule to follow, matches the page's 'Boosted rows' limit.
- Final: "Only if you zap the table. Use Hide distracting element on the banner wrappers at the top and side, never on table rows."
- Iteration note: R1 approved: turned a jargon answer into a usable rule (zap wrappers, never rows).

### solutions__dex-token-screeners-block-video-ads-AT4 (Hedged/neutral) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:240` (FAQ answer)
- Before: "No. Chart rendering scripts run on first-party/charting endpoints that are never blocked by our ad/tracker rulesets."
- Draft: "No. I do not block TradingView's chart scripts. If an indicator stops loading, pause the site with Alt+Shift+S and email me."
- Round 1: rejected. Critic notes: Good recovery step, and true: no TradingView host is in any ruleset. Two fixes. C9: 'email me' gives no address; write 'email support@sweeprdeepblock.com'. C8: say what Alt+Shift+S does: 'pause Sweepr DeepBlock on that site with Alt+Shift+S' (manifest.json:57).
  - Revised (round 2 proposal): "No. I do not block TradingView's chart scripts. If an indicator stops loading, pause Sweepr DeepBlock on that site with Alt+Shift+S and email support@sweeprdeepblock.com."
- Round 2: approved. Critic notes: Approved. R1 added the support email and what Alt+Shift+S does; R2 approved.
- Final: "No. I do not block TradingView's chart scripts. If an indicator stops loading, pause Sweepr DeepBlock on that site with Alt+Shift+S and email support@sweeprdeepblock.com."
- Iteration note: R1 added the support email and what Alt+Shift+S does; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT5 (Filler, Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • DEXScreener Banner & RAM Shield"
- Draft: "Delete the pill. If a label is needed: "DEX Screener guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__dex-token-screeners-block-video-ads-AT6 (Feature-not-outcome) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:180` (section h2 (how it works))
- Before: "Third-Party Crypto Ad Blocking vs First-Party Screener Rows"
- Draft: "What gets blocked on DEX Screener"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on DEX Screener' is a template slot; it reads the same on every page. Carry a DEX Screener detail from the section. Suggested: 'Coinzilla and A-Ads banners blocked; Boosted rows stay'.
  - Revised (round 2 proposal): "Coinzilla and A-Ads banners blocked; Boosted rows stay"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Coinzilla and A-Ads banners blocked; Boosted rows stay"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT7 (Filler) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:211` (amber callout h2)
- Before: "Honest Limitation: First-Party "Boosted" Rows & Wallet Safety"
- Draft: "What it cannot block on DEX Screener"
- Round 1: rejected. Critic notes: Site Swap fail: 'What it cannot block on DEX Screener' is a template slot, and 'it' has no antecedent. Front-load the actual limit from the callout. Suggested: 'Boosted rows stay. Do not zap them'.
  - Revised (round 2 proposal): "Boosted rows stay. Do not zap them"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.
- Final: "Boosted rows stay. Do not zap them"
- Iteration note: R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT8 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:218` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for DEX Screener in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for DEX Screener in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to DEX Screener. Suggested: 'Set up, then click Keep Site Awake on your chart tab'.
  - Revised (round 2 proposal): "Set up, then click Keep Site Awake on your chart tab"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up, then click Keep Site Awake on your chart tab"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__dex-token-screeners-block-video-ads-AT9 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:230` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about DEX Screener"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about DEX Screener' works on any page. Give scent for what is answered. Suggested: 'DEX Screener questions: token rows and charts'.
  - Revised (round 2 proposal): "DEX Screener questions: token rows and charts"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "DEX Screener questions: token rows and charts"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT10 (Filler, Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:231` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__dex-token-screeners-block-video-ads-AT11 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:247` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on DEX Screener)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real DEX Screener captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on DEX Screener)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on DEX Screener)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on DEX Screener)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__dex-token-screeners-block-video-ads-AT12 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:256` (figcaption for slide-4-scam-shop-search.webp (designed marketing slide))
- Before: "Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."
- Draft: "Design mock-up of the extension, not a capture from DEX Screener. My real DEX Screener screenshots are coming."
- Round 1: rejected. Critic notes: C6 (BRIEF fact correction): slide-4-scam-shop-search.webp shows AI-slop/scam search filtering and fake-shop warnings. Neither is in v1.4.1 (background.js only stores an unused extraSlopDomains list). Any caption, even 'Design mock-up', still advertises a feature that does not exist. Final must be: 'Delete this figure (image and caption).' Add it to deleteList.
  - Revised (round 2 proposal): "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Round 2: approved. Critic notes: Approved. R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.
- Final: "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Iteration note: R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.

### solutions__dex-token-screeners-block-video-ads-AT13 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:277` (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide))
- Before: "Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved."
- Draft: "Design mock-up of the extension, not a capture from DEX Screener. My real DEX Screener screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real DEX Screener screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on DEX Screener: Reject All clicked on a cookie banner.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on DEX Screener."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on DEX Screener."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__dex-token-screeners-block-video-ads-AT14 (Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:285` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on DEX Screener free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on DEX Screener free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the DEX Screener payoff. Suggested: 'Watch DEX Screener pairs without crypto ad banners'.
  - Revised (round 2 proposal): "Watch DEX Screener pairs without crypto ad banners"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Watch DEX Screener pairs without crypto ad banners"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__dex-token-screeners-block-video-ads-AT15 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:286` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the DEX Screener payoff, e.g. 'For 7 days, crypto ad blocking and Keep Site Awake run with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, crypto ad blocking and Keep Site Awake run on DEX Screener, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, crypto ad blocking and Keep Site Awake run on DEX Screener, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT16 (Filler, Swap Test fail) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:295` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Related guides and comparisons'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Related guides and comparisons"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Related guides and comparisons"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__dex-token-screeners-block-video-ads-AT17 (Hedged/neutral) [final]
- Location: `website/solutions/dex-token-screeners-block-video-ads.html:347` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- Annotated DEX Screener screenshot marking which banners are safe to zap and which rows are Boosted (do not zap)
- Dated DEX Screener before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/dex-token-screeners-block-video-ads.html:247, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real DEX Screener page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 13.39 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/dex-token-screeners-block-video-ads.html:175 and bullets website/solutions/dex-token-screeners-block-video-ads.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/dex-token-screeners-block-video-ads.html:175), 'how it works' bullets (website/solutions/dex-token-screeners-block-video-ads.html:184+) and the table (website/solutions/dex-token-screeners-block-video-ads.html:196+). The closing CTA paragraph website/solutions/dex-token-screeners-block-video-ads.html:286 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/dex-token-screeners-block-video-ads.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/dex-token-screeners-block-video-ads.html:180 'Third-Party Crypto Ad Blocking vs First-Party Screener Rows'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on DEX Screener'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/dex-token-screeners-block-video-ads.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Cognitive Load** (Fail): Mobile page is 6930px tall with 80 text elements; the answer to 'will it work on DEX Screener?' is buried in rule IDs at website/solutions/dex-token-screeners-block-video-ads.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/dex-token-screeners-block-video-ads.html:247 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not DEX Screener); none of the images were captured on DEX Screener. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/dex-token-screeners-block-video-ads.html:247 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/dex-token-screeners-block-video-ads.html:248) leads to site-wide benchmarks, not DEX Screener. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/dex-token-screeners-block-video-ads.html:289; nothing follows the answer box (website/solutions/dex-token-screeners-block-video-ads.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__dex-token-screeners-block-video-ads.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (10 lines over 90ch) in the answer box and section prose (render/solutions__dex-token-screeners-block-video-ads.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__dex-token-screeners-block-video-ads.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/dex-token-screeners-block-video-ads.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/dex-token-screeners-block-video-ads.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on DEX Screener: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/dex-token-screeners-block-video-ads.html:247 image section uses generic assets only). Fix: Add a dated DEX Screener before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/dex-token-screeners-block-video-ads.html:286). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/dex-token-screeners-block-video-ads.html:168 vs website/solutions/dex-token-screeners-block-video-ads.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/dex-token-screeners-block-video-ads.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/dex-token-screeners-block-video-ads.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/dex-token-screeners-block-video-ads.html:231 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/dex-token-screeners-block-video-ads.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (253, 274): marketing mock-ups presented as verification
- website/solutions/dex-token-screeners-block-video-ads.html:286 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/dex-token-screeners-block-video-ads.html): Rename h2 at line 247 to 'Screenshots from my test browser (not taken on DEX Screener)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real DEX Screener proof [A / Proof of Work; effort Med, impact High] (website/solutions/dex-token-screeners-block-video-ads.html): Record a dated before/after of one DEX Screener page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/dex-token-screeners-block-video-ads.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/dex-token-screeners-block-video-ads.html): Line 286: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/dex-token-screeners-block-video-ads.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__dex-token-screeners-block-video-ads-AT1 (answer box paragraph, `website/solutions/dex-token-screeners-block-video-ads.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks third-party crypto ad exchanges via static DNR rules (#214 ||coinzilla.com^, #223 ||a-ads.com^, #1–#3) and 18 cryptominer rules (#101–#118), lets you permanently collapse static header/sidebar promo banners with Hide Element (Element Zapper), and uses autoRamTamer with neverSnoozeSites to hibernate unused tabs without discarding your primary live chart.
- **Final:** Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads and 18 known miner domains. Hide static banner slots from the right-click menu. Click Keep Site Awake on DEX Screener so your chart stays live while other tabs sleep.
- **Iteration note:** R1 caught that 'your main chart stays awake' is false without Keep Site Awake; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT2 (FAQ question, `website/solutions/dex-token-screeners-block-video-ads.html:235`)
- **Before:** How do MV3 network rules (coinzilla/a-ads) and Tab & RAM Tamer protect multi-tab crypto/chart workflows without breaking live price feeds?
- **Final:** Will hiding banners hide real token pairs?
- **Iteration note:** R1 approved: replaced a jargon DNR question with the hidden-pairs worry.

### solutions__dex-token-screeners-block-video-ads-AT3 (FAQ answer, `website/solutions/dex-token-screeners-block-video-ads.html:236`)
- **Before:** DNR rules block external crypto ad exchanges while leaving WebSocket price feeds intact, and neverSnoozeSites keeps your primary live chart tab active while discarding idle research tabs.
- **Final:** Only if you zap the table. Use Hide distracting element on the banner wrappers at the top and side, never on table rows.
- **Iteration note:** R1 approved: turned a jargon answer into a usable rule (zap wrappers, never rows).

### solutions__dex-token-screeners-block-video-ads-AT4 (FAQ answer, `website/solutions/dex-token-screeners-block-video-ads.html:240`)
- **Before:** No. Chart rendering scripts run on first-party/charting endpoints that are never blocked by our ad/tracker rulesets.
- **Final:** No. I do not block TradingView's chart scripts. If an indicator stops loading, pause Sweepr DeepBlock on that site with Alt+Shift+S and email support@sweeprdeepblock.com.
- **Iteration note:** R1 added the support email and what Alt+Shift+S does; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT5 (eyebrow pill above h1, `website/solutions/dex-token-screeners-block-video-ads.html:167`)
- **Before:** v1.4.1 • DEXScreener Banner & RAM Shield
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__dex-token-screeners-block-video-ads-AT6 (section h2 (how it works), `website/solutions/dex-token-screeners-block-video-ads.html:180`)
- **Before:** Third-Party Crypto Ad Blocking vs First-Party Screener Rows
- **Final:** Coinzilla and A-Ads banners blocked; Boosted rows stay
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT7 (amber callout h2, `website/solutions/dex-token-screeners-block-video-ads.html:211`)
- **Before:** Honest Limitation: First-Party "Boosted" Rows & Wallet Safety
- **Final:** Boosted rows stay. Do not zap them
- **Iteration note:** R1 replaced the 'What it cannot block' template with the real limit, front-loaded; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT8 (setup section h2, `website/solutions/dex-token-screeners-block-video-ads.html:218`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up, then click Keep Site Awake on your chart tab
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__dex-token-screeners-block-video-ads-AT9 (FAQ section h2, `website/solutions/dex-token-screeners-block-video-ads.html:230`)
- **Before:** Community Questions & Technical Answers
- **Final:** DEX Screener questions: token rows and charts
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT10 (pill next to FAQ h2, `website/solutions/dex-token-screeners-block-video-ads.html:231`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__dex-token-screeners-block-video-ads-AT11 (screenshot section h2, `website/solutions/dex-token-screeners-block-video-ads.html:247`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on DEX Screener)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__dex-token-screeners-block-video-ads-AT12 (figcaption for slide-4-scam-shop-search.webp (designed marketing slide), `website/solutions/dex-token-screeners-block-video-ads.html:256`)
- **Before:** Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows.
- **Final:** [DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have.
- **Iteration note:** R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.

### solutions__dex-token-screeners-block-video-ads-AT13 (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide), `website/solutions/dex-token-screeners-block-video-ads.html:277`)
- **Before:** Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved.
- **Final:** Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on DEX Screener.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__dex-token-screeners-block-video-ads-AT14 (closing CTA h2, `website/solutions/dex-token-screeners-block-video-ads.html:285`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Watch DEX Screener pairs without crypto ad banners
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__dex-token-screeners-block-video-ads-AT15 (closing CTA paragraph, `website/solutions/dex-token-screeners-block-video-ads.html:286`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, crypto ad blocking and Keep Site Awake run on DEX Screener, with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__dex-token-screeners-block-video-ads-AT16 (related links h2, `website/solutions/dex-token-screeners-block-video-ads.html:295`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Related guides and comparisons
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__dex-token-screeners-block-video-ads-AT17 (mobile sticky bar subline, `website/solutions/dex-token-screeners-block-video-ads.html:347`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because its slide-4 figure (website/solutions/dex-token-screeners-block-video-ads.html:256) claims AI-slop filtering that v1.4.1 does not ship; the six B6/B7 pages with the identical figure (curseforge, fextralife, mangadex, nexus-mods, quora, threads) are D, so a C here was inconsistent
- Added privacy/pricing finding: False feature claim: the slide-4 figure says the product filters AI slop ("Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."; alt "filtering AI slop and malvertising search clutter"). v1.4.1 has no AI-slop or scam filtering. Evidence: website/solutions/dex-token-screeners-block-video-ads.html:254 (alt), website/solutions/dex-token-screeners-block-video-ads.html:256 (figcaption); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the whole <figure> at website/solutions/dex-token-screeners-block-video-ads.html:251-257. Do not re-caption it: the slide itself advertises the unshipped feature.
- Added action (P0) **Delete the AI-slop figure**: Remove lines 251-257 (<figure> with slide-4-scam-shop-search.png and its "AI slop" caption).
- Pillar grades now: A C, B D, C C, D C, E D
