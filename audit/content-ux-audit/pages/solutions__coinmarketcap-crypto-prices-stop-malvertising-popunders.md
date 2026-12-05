# /solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders audit

- URL: `/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders`
- File: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html`
- Grade: **D**  
- Pillars: A C, B D, C C, D C, E C

**Rationale:** Rules #214 coinzilla and #223 a-ads exist and the wallet-safety notice (:211-213) is a real point of view, but the answer and FAQ are near-copies of the DEX Screener page and there is no evidence CoinMarketCap runs Coinzilla or A-Ads at all. [Verifier: lowered from C because its slide-4 figure (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:256) claims AI-slop filtering that v1.4.1 does not ship; the six B6/B7 pages with the identical figure (curseforge, fextralife, mangadex, nexus-mods, quora, threads) are D, so a C here was inconsistent]

**Summary:** Good safety stance; sibling-swappable copy and unverified site claims.

## AI tells and rewrites (19)

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT1 (Swap Test fail) [revise]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:169` (hero intro)
- Before: "Crypto price aggregators run specialized crypto ad networks (Coinzilla, A-Ads) alongside sticky banners and multi-tab price watchlists that stay open all day."
- Draft: "CoinMarketCap and CoinGecko are pages people leave open all day. Here is how to keep them free of crypto ad banners and pop-unders without your live prices going to sleep."
- Round 1: rejected. Critic notes: C8: 'pages people leave open' is third person; speak to 'you'. C10: 'Here is how to ...' is a signpost. C3: name the control. Suggested: 'You probably leave CoinMarketCap open all day. Sweepr DeepBlock blocks crypto ad networks such as Coinzilla and A-Ads, and Keep Site Awake stops that tab sleeping while others do.'
  - Revised (round 2 proposal): "You probably leave CoinMarketCap open all day. Sweepr DeepBlock blocks crypto ad networks such as Coinzilla and A-Ads, and Keep Site Awake stops that tab sleeping while others do."
- Round 2: rejected. Critic notes: C6: Keep Site Awake works per site, not per tab (neverSnoozeSites holds hostnames, background.js:2556), so 'stops that tab sleeping' is wrong when several CoinMarketCap tabs are open. C4: 'You probably' hedges. Suggested: 'If you leave CoinMarketCap open all day, Sweepr DeepBlock blocks crypto ad networks such as Coinzilla and A-Ads. Keep Site Awake stops CoinMarketCap tabs sleeping while other tabs do.'
  - Revised (round 3 proposal): "If you leave CoinMarketCap open all day, Sweepr DeepBlock blocks crypto ad networks such as Coinzilla and A-Ads. Keep Site Awake stops CoinMarketCap tabs sleeping while other tabs do."
- Final: pending Editorial Critic

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT2 (Hype adjective) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:174` (answer box h2)
- Before: "How to Stop Malvertising & Pop-Unders on CoinMarketCap & CoinGecko Crypto Portals Permanently?"
- Draft: "How do I block crypto ads on CoinMarketCap and CoinGecko?"
- Round 1: approved. Critic notes: Approved: plain, drops 'Permanently', matches search intent.
- Final: "How do I block crypto ads on CoinMarketCap and CoinGecko?"
- Iteration note: R1 approved: cut 'Permanently' and 'Malvertising' from the answer-box question.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT3 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:175` (answer box paragraph)
- Before: "SWEEPR Deepblock v1.4.1 blocks crypto-specific and programmatic ad networks via static DNR rules (#214 ||coinzilla.com^, #223 ||a-ads.com^, #1–#5, #13–#25) plus 18 cryptominer rules (#101–#118), hides banner wrappers via extraCosmeticSelectors (.coinzilla-ad,.a-ads-banner), and keeps your primary price tabs awake via neverSnoozeSites."
- Draft: "Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads, the common ad networks, and 18 known crypto-miner domains. It hides empty ad boxes. Add your main price tab to Never Snooze so it stays live while other tabs sleep."
- Round 1: rejected. Critic notes: Reject: names a 'Never Snooze' setting that does not exist; the popup control is 'Keep Site Awake' (popup.js:383). It works per site, not per tab (neverSnoozeSites holds hosts, background.js:2556). Fix: 'Open the popup on CoinMarketCap and click Keep Site Awake, so it stays live while other tabs sleep.' Also 'It hides empty ad boxes': say how ('hides the empty Coinzilla and A-Ads boxes').
  - Revised (round 2 proposal): "Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads, other outside ad networks, and 18 known crypto-miner domains. It hides the empty Coinzilla and A-Ads boxes. Open the popup on CoinMarketCap and click Keep Site Awake, so it stays live while other tabs sleep."
- Round 2: approved. Critic notes: Approved. R1 replaced the non-existent 'Never Snooze' with Keep Site Awake; R2 approved.
- Final: "Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads, other outside ad networks, and 18 known crypto-miner domains. It hides the empty Coinzilla and A-Ads boxes. Open the popup on CoinMarketCap and click Keep Site Awake, so it stays live while other tabs sleep."
- Iteration note: R1 replaced the non-existent 'Never Snooze' with Keep Site Awake; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT4 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:235` (FAQ question)
- Before: "How do MV3 network rules (coinzilla/a-ads) and Tab & RAM Tamer protect multi-tab crypto/chart workflows without breaking live price feeds?"
- Draft: "Will my live prices stop updating?"
- Round 1: approved. Critic notes: Approved: the reader's real fear, short, site-specific.
- Final: "Will my live prices stop updating?"
- Iteration note: R1 approved: replaced a jargon DNR question with the live-price worry.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT5 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:236` (FAQ answer)
- Before: "Static DNR rules #214 and #223 block external crypto ad networks while leaving first-party price WebSockets untouched. Meanwhile, autoRamTamer discards idle secondary tabs after 10 minutes while skipping active tabs and neverSnoozeSites."
- Draft: "No. Prices come from the site itself and are not blocked. Idle tabs sleep after 10 minutes, so add your main price tab to Never Snooze."
- Round 1: rejected. Critic notes: Reject: 'Never Snooze' is not a real control; use 'Keep Site Awake' (popup.js:383). Also tell the reader how: 'No. Prices come from CoinMarketCap itself and are not blocked. Tabs left idle for 10 minutes do sleep, so open the popup on CoinMarketCap and click Keep Site Awake.' Pinned tabs are also skipped (background.js:2549), which is a useful tip.
  - Revised (round 2 proposal): "No. Prices come from CoinMarketCap itself and are not blocked. Tabs left idle for 10 minutes do sleep, so open the popup on CoinMarketCap and click Keep Site Awake. Pinned tabs are skipped too."
- Round 2: approved. Critic notes: Approved. R1 replaced 'Never Snooze' with Keep Site Awake and added the pinned-tab tip; R2 approved.
- Final: "No. Prices come from CoinMarketCap itself and are not blocked. Tabs left idle for 10 minutes do sleep, so open the popup on CoinMarketCap and click Keep Site Awake. Pinned tabs are skipped too."
- Iteration note: R1 replaced 'Never Snooze' with Keep Site Awake and added the pinned-tab tip; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT6 (Feature-not-outcome) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:240` (FAQ answer)
- Before: "Yes. The cryptominers_and_heavy_scripts static DNR ruleset is enabled in extension/manifest.json alongside ads_and_trackers."
- Draft: "Yes. They are on by default. You do not need to turn anything on."
- Round 1: rejected. Critic notes: C6: 'on by default' is only true while the trial or Pro is active; the miner ruleset is in TRACKER_RULESET_IDS and is switched off with the ad rules when Pro lapses (background.js:19, 474-487). C10: 'on by default' and 'You do not need to turn anything on' say the same thing. Suggested: 'Yes, while your trial or Pro plan is active. There is no switch to find.'
  - Revised (round 2 proposal): "Yes, while your trial or Pro plan is active. There is no switch to find."
- Round 2: approved. Critic notes: Approved. R1 limited 'on by default' to the trial and Pro and cut the repeat; R2 approved.
- Final: "Yes, while your trial or Pro plan is active. There is no switch to find."
- Iteration note: R1 limited 'on by default' to the trial and Pro and cut the repeat; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT7 (Filler, Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:167` (eyebrow pill above h1)
- Before: "v1.4.1 • Crypto Portal Ad & Miner Shield"
- Draft: "Delete the pill. If a label is needed: "CoinMarketCap guide""
- Round 1: rejected. Critic notes: C10: the draft offers two options ('Delete the pill. If a label is needed: ...'); a final must be one decision. The fallback label fails the Site Swap Test and repeats the h1 and breadcrumb. Final should read: 'Delete the pill.' The version number belongs in the footer.
  - Revised (round 2 proposal): "Delete the pill."
- Round 2: approved. Critic notes: Approved. R1 forced one decision instead of two options; R2 deletes the pill.
- Final: "[DELETE] The pill repeats the h1, and the version number belongs in the footer."
- Iteration note: R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT8 (Feature-not-outcome) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:180` (section h2 (how it works))
- Before: "Crypto Ad Network Blocking & Watchlist RAM Control"
- Draft: "What gets blocked on CoinMarketCap"
- Round 1: rejected. Critic notes: Site Swap fail: 'What gets blocked on CoinMarketCap' is a template slot; it reads the same on every page. Carry a CoinMarketCap detail from the section. Suggested: 'Coinzilla, A-Ads and miner scripts, blocked before they load'.
  - Revised (round 2 proposal): "Coinzilla, A-Ads and miner scripts, blocked before they load"
- Round 2: approved. Critic notes: Approved. R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.
- Final: "Coinzilla, A-Ads and miner scripts, blocked before they load"
- Iteration note: R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT9 (Filler) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:211` (amber callout h2)
- Before: "Security Notice: Ad Blocking Does Not Verify Token Contracts or Wallet Signatures"
- Draft: "Blocking ads does not check tokens or wallet prompts"
- Round 1: approved. Critic notes: Approved: front-loaded safety limit, plain words, calm tone. It works because it says what blocking cannot do, which no 'ultimate protection' competitor line does.
- Final: "Blocking ads does not check tokens or wallet prompts"
- Iteration note: R1 approved: turned a 'Security Notice' title into a plain one-line limit.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT10 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:218` (setup section h2)
- Before: "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers"
- Draft: "Set it up for CoinMarketCap in 3 steps"
- Round 1: rejected. Critic notes: Site Swap fail: 'Set it up for CoinMarketCap in 3 steps' is a slot-filled template, and '3 steps' is filler (the list shows the count). Name the one step that is specific to CoinMarketCap. Suggested: 'Set up, then click Keep Site Awake on your price tab'.
  - Revised (round 2 proposal): "Set up, then click Keep Site Awake on your price tab"
- Round 2: approved. Critic notes: Approved. R1 cut the '3 steps' template; R2 names the site-specific setup step.
- Final: "Set up, then click Keep Site Awake on your price tab"
- Iteration note: R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT11 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:230` (FAQ section h2)
- Before: "Community Questions & Technical Answers"
- Draft: "Questions about CoinMarketCap"
- Round 1: rejected. Critic notes: Site Swap fail: 'Questions about CoinMarketCap' works on any page. Give scent for what is answered. Suggested: 'CoinMarketCap questions: live prices and miners'.
  - Revised (round 2 proposal): "CoinMarketCap questions: live prices and miners"
- Round 2: approved. Critic notes: Approved. R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.
- Final: "CoinMarketCap questions: live prices and miners"
- Iteration note: R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT12 (Filler, Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:231` (pill next to FAQ h2)
- Before: "Verified Research"
- Draft: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Round 1: approved. Critic notes: Approved: no test is shown on the page, so 'Verified Research' is an unbacked trust badge. Delete.
- Final: "Delete. FAQ answers are not research and nothing on the page shows a test."
- Iteration note: R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT13 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:247` (screenshot section h2)
- Before: "Verified v1.4.1 Product & Network Captures"
- Draft: "Screenshots from my test browser (not taken on CoinMarketCap)"
- Round 1: rejected. Critic notes: C6 / mock-up rule: the images here are designed marketing slides (slide-*.webp), not captures from a test browser, so 'Screenshots from my test browser' is false. It also contradicts the figcaptions ('Design mock-up'). Preferred: delete the section until real CoinMarketCap captures exist (log in proofOfWork). Otherwise: 'Design mock-ups of Sweepr DeepBlock (not taken on CoinMarketCap)'.
  - Revised (round 2 proposal): "Mock-ups and captures (none taken on CoinMarketCap)"
- Round 2: approved. Critic notes: Approved. R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.
- Final: "Mock-ups and captures (none taken on CoinMarketCap)"
- Iteration note: R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT14 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:256` (figcaption for slide-4-scam-shop-search.webp (designed marketing slide))
- Before: "Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."
- Draft: "Design mock-up of the extension, not a capture from CoinMarketCap. My real CoinMarketCap screenshots are coming."
- Round 1: rejected. Critic notes: C6 (BRIEF fact correction): slide-4-scam-shop-search.webp shows AI-slop/scam search filtering and fake-shop warnings. Neither is in v1.4.1 (background.js only stores an unused extraSlopDomains list). Any caption, even 'Design mock-up', still advertises a feature that does not exist. Final must be: 'Delete this figure (image and caption).' Add it to deleteList.
  - Revised (round 2 proposal): "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Round 2: approved. Critic notes: Approved. R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.
- Final: "[DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have."
- Iteration note: R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT15 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:277` (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide))
- Before: "Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved."
- Draft: "Design mock-up of the extension, not a capture from CoinMarketCap. My real CoinMarketCap screenshots are coming."
- Round 1: rejected. Critic notes: C10: 'My real CoinMarketCap screenshots are coming' is an undated promise, repeats under every figure, and reads badly when the slot is a category. Cut the second sentence. Make the caption carry what the mock-up shows. Suggested: 'Design mock-up, not taken on CoinMarketCap: Reject All clicked on a cookie banner.' Never call it a screenshot.
  - Revised (round 2 proposal): "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on CoinMarketCap."
- Round 2: approved. Critic notes: Approved. R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.
- Final: "Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on CoinMarketCap."
- Iteration note: R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT16 (Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:285` (closing CTA h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Try it on CoinMarketCap free for 7 days"
- Round 1: rejected. Critic notes: Site Swap fail: 'Try it on CoinMarketCap free for 7 days' works on any page by changing the slot. C10: it repeats the button beside it ('Start 7-Day Free Trial') and the paragraph below, so the card says 'free for 7 days' three times. Let the button carry the trial and make the heading the CoinMarketCap payoff. Suggested: 'Keep CoinMarketCap open without crypto ad banners'.
  - Revised (round 2 proposal): "Keep CoinMarketCap open without crypto ad banners"
- Round 2: approved. Critic notes: Approved. R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.
- Final: "Keep CoinMarketCap open without crypto ad banners"
- Iteration note: R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT17 (Feature-not-outcome, Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:286` (closing CTA paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Every Pro feature is free for 7 days, with no card. After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year. It works on 5 devices and you can cancel in one click."
- Round 1: rejected. Critic notes: Facts check out (7-day no-card trial, £1.99 then £4.99/mo, £29.99/yr, 5 devices, 1-click cancel). Fails on: (1) Site Swap: the paragraph is the same on every solutions page; open with the CoinMarketCap payoff, e.g. 'For 7 days, crypto ad blocking and Keep Site Awake run with no card.' (2) Missing friction microcopy: say 'On day 8 the Pro features stop unless you subscribe', because blocking itself is Pro-gated (background.js:446-451). (3) C10: 'free for 7 days' repeats the heading and the 'Start 7-Day Free Trial' button. Keep it to 3 sentences.
  - Revised (round 2 proposal): "For 7 days, crypto ad blocking and Keep Site Awake run with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Round 2: approved. Critic notes: Approved. R1 added a site-specific lead and the day-8 gate; R2 approved.
- Final: "For 7 days, crypto ad blocking and Keep Site Awake run with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click."
- Iteration note: R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT18 (Filler, Swap Test fail) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:295` (related links h2)
- Before: "Related Verified Guides & Solutions"
- Draft: "More guides like this"
- Round 1: rejected. Critic notes: Information Scent: 'More guides like this' is inaccurate. The cards below link to guides for other, unrelated sites and to /vs or tool pages, not guides 'like this'. Name what the list holds: 'Related guides and comparisons'. Site Swap is waived for a nav label.
  - Revised (round 2 proposal): "Related guides and comparisons"
- Round 2: approved. Critic notes: Approved. R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.
- Final: "Related guides and comparisons"
- Iteration note: R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT19 (Hedged/neutral) [final]
- Location: `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:347` (mobile sticky bar subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "7 days free. No card."
- Round 1: approved. Critic notes: Approved: true (7-day trial, no card), fits the 11px truncating line, and matches the 'Install Now' button. Site Swap is waived because this is a shared sticky component; the no-card trial is the Sweepr DeepBlock-specific fact.
- Final: "7 days free. No card."
- Iteration note: R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Proof of work to add

- DevTools capture of coinmarketcap.com and coingecko.com listing the ad domains seen, dated
- Dated CoinMarketCap before/after screenshot pair (Chrome, extension off/on), placed in the screenshot section at website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:247, replacing the store-assets/slide-* mock-ups
- DevTools Network capture on a real CoinMarketCap page filtered to blocked requests, so the named networks on this page are shown, not asserted

## Content (UX writing) issues

- **Use Plain, Everyday Language** (Fail): FKGL 13.18 (tests/e2e-seo-master harness computeFkglFromHtml; house target <= 8). Answer box website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:175 and bullets website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:184-189 are built from rule IDs (#1, #40), file names (deepstealth-main.js, tracker_params.json) and function names (unlockScrollIfFrozenByModal()). Fix: Lead every block with one plain sentence a non-developer can act on (what disappears, what keeps working). Move rule IDs, file names and function names into a single <details><summary>Technical detail for the curious</summary> block at the end of the 'What gets blocked' section.
- **Eliminate Redundancy** (Fail): The same rule list appears three times: answer box (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:175), 'how it works' bullets (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:184+) and the table (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:196+). The closing CTA paragraph website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:286 repeats the ruleset breakdown again.. Fix: Keep the table as the single source of 'what is blocked / what is not'. Cut the bullets to 2 outcome sentences. Replace the CTA paragraph with the pricing/trial sentence (see aiTells).
- **Practice Progressive Disclosure** (Fail): Internal implementation detail shown at full weight above the fold: answer box website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:175. Fix: Collapse implementation detail into <details> (closed by default). Above the fold keep: what it blocks on this site, what it cannot block, one install button.
- **Focus on User Outcomes, Not Features** (Needs Work): Headings name mechanisms not results: website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:180 'Crypto Ad Network Blocking & Watchlist RAM Control'. Fix: Rewrite each h2 as the result the reader gets (see aiTells drafts), e.g. 'What gets blocked on CoinMarketCap'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written as 'SWEEPR Deepblock' in body (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:175) but 'Sweepr DeepBlock' in nav and figcaptions; page speaks as 'Our'/'SWEEPR' not the sole-trader 'I' voice used on /, /pricing (changelog CL-P1-4).. Fix: Use 'Sweepr DeepBlock' everywhere in visible copy and switch to first person ('I block...', 'I have not tested...').

## UX law issues

- **Cognitive Load** (Fail): Mobile page is 7119px tall with 80 text elements; the answer to 'will it work on CoinMarketCap?' is buried in rule IDs at website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:175. Fix: Answer box: 2 sentences max, plain words, then the install button. Technical detail behind <details>.
- **Cognitive Bias** (Fail): Section h2 website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:247 labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides (slide-2 shows a YouTube mock-up, not CoinMarketCap); none of the images were captured on CoinMarketCap. Fix: Rename the section (see aiTells) and either remove the slide-* mock-ups or caption them as illustrations. Never use 'Verified' without a dated capture from the named site.
- **Information Scent** (Needs Work): Image section website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:247 promises screenshots for this site but shows generic assets; 'Inspect Full Benchmarks' link (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:248) leads to site-wide benchmarks, not CoinMarketCap. Fix: Only promise what is behind the link: 'See my test results for all sites' for /benchmarks.
- **Fogg Behavior Model** (Needs Work): First in-content install prompt is the closing CTA at website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:289; nothing follows the answer box (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:173) where motivation peaks. Fix: Add one 'Start 7-day free trial' button (href=/download?install=1) directly under the answer box. Keep the existing href and cta_click tracking.
- **Fitts's Law** (Needs Work): render/solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders.json mobile tapUnder44=2 tapUnder24=2; samples ['/download 82x20', 'Inspect Full Benchmarks → 158x16']. Fix: Inline text links in steps and the 'Inspect Benchmarks' link: add .py-3 .inline-block (min-height 44px) or wrap as full-width buttons on <640px.
- **Aesthetic-Usability Effect** (Needs Work): 8 stacked bordered .glass-card sections each with an uppercase 11px pill (render fontUnder12=5); reads as a template, not a hand-made guide. Fix: Remove the pills, drop the border on prose sections (keep it only on the table and CTA), and use spacing (mt-12) to separate sections.

## Responsive

- **desktop**: Body lines up to 91ch (11 lines over 90ch) in the answer box and section prose (render/solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders.json desktop.maxLineCh/longLinesOver90ch). Fix: Add max-w-[68ch] to the answer box <div> and section prose wrappers (.space-y-4.text-sm).
- **mobile**: 5 text elements under 12px (11px pills/eyebrows) (render/solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders.json mobile.fontUnder12). Fix: Replace text-[11px] with text-xs (12px) on remaining labels, or delete the pills (see deleteList).

## Privacy, pricing and trust

- Site-specific claim without evidence (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:169 'Crypto price aggregators run specialized crypto ad networks (Coinzilla, A-Ads)'). Fix: Show a CoinMarketCap network capture with these domains, or say 'crypto sites often use'.
- Page sells tracker blocking but loads GA4 through a first-party /metrics proxy designed to survive blockers, with no disclosure on the page (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:41 gtag config transport_url '/metrics'; registry CRM-ga4-firstparty). Fix: Add one line in the footer: 'This site counts visits with Google Analytics, routed through my own server. No ad pixels.' with a link to /privacy. Removing GA is a tribunal item (registryConflicts).
- Mobile sticky bar sells a refund guarantee at the install step, where the real offer is a no-card trial (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:347 '14-Day Money-Back Guarantee' beside 'Install Now' -> /download?install=1). Fix: Change the subline to '7 days free. No card.' Keep the 14-day refund on /pricing and checkout where money changes hands.

## SaaS lifecycle

- **Discovery**: No evidence that the extension was tried on CoinMarketCap: no dated capture, no before/after, no list of what was actually seen loading on the site (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:247 image section uses generic assets only). Fix: Add a dated CoinMarketCap before/after pair and a DevTools capture filtered to the site (see proofOfWork).
- **Signup/Checkout**: Closing CTA does not say what happens on day 8 (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:286). Fix: Use the CTA paragraph draft in aiTells, which states trial length, no card, then prices and 1-click cancel.

## Technical SEO

- Answer-box h2 restates the h1 as a question (keyword duplication) and adds a second near-identical heading (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:168 vs website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:174). Fix: Turn the answer box h2 into a short plain question (see aiTells) or a <p class=font-bold>; keep the h1 unchanged.

## What to delete / cut

- website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:167 eyebrow pill: decorative, repeats the version badge on every page
- website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:181 'v1.4.x Architecture' pill: no reader value
- website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:231 'Verified Research' pill: self-certifying label with no research shown
- website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html: store-assets/slide-*.webp figures in the 'Verified' screenshot grid (253, 274): marketing mock-ups presented as verification
- website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:286 ruleset breakdown in the CTA: fourth repeat of the rule counts on this page

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Disclose GA4 via /metrics on the page footer, or drop GA4 from /solutions/* pages. Why: A tracker-blocking guide that routes analytics around blockers undermines the privacy claim

## Actions

- **P0** Stop calling marketing mock-ups 'Verified screenshots' [A / Cognitive Bias; effort Low, impact High] (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html): Rename h2 at line 247 to 'Screenshots from my test browser (not taken on CoinMarketCap)'; delete or re-caption every store-assets/slide-*.webp figure as 'Design mock-up'.
- **P1** Capture real CoinMarketCap proof [A / Proof of Work; effort Med, impact High] (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html): Record a dated before/after of one CoinMarketCap page in Chrome with Sweepr DeepBlock off/on plus a DevTools Network capture filtered to blocked requests; replace the slide-* figures with them (WebP, width/height set).
- **P1** Move implementation detail behind <details> [B / Practice Progressive Disclosure; effort Low, impact Med] (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html): Wrap rule IDs, file names and function names in one closed <details> per page; rewrite the visible text to FKGL <= 8.
- **P1** Replace rule-count CTA paragraph with trial and price facts [E / Provide Helpful Microcopy at Friction Points; effort Low, impact Med] (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html): Line 286: use the CTA paragraph draft (7 days free, no card, £1.99 then £4.99/mo or £29.99/yr, 5 devices, 1-click cancel).
- **P2** Remove decorative pills and lift 11px text [C / Aesthetic-Usability Effect; effort Low, impact Low] (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html): Delete the eyebrow and section pills; change remaining text-[11px] to text-xs; add max-w-[68ch] to prose.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT1 (hero intro, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:169`)
- **Before:** Crypto price aggregators run specialized crypto ad networks (Coinzilla, A-Ads) alongside sticky banners and multi-tab price watchlists that stay open all day.
- **Final:** Sweepr DeepBlock blocks crypto ad networks such as Coinzilla and A-Ads on CoinMarketCap. If you keep it open all day, click Keep Site Awake so CoinMarketCap tabs stay live while other tabs sleep.
- **Iteration note:** R3 critic rewrite: R1 cut 'people' and the signpost, R2 made Keep Site Awake per site, R3 moved the misplaced 'if' clause and added the click action.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT2 (answer box h2, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:174`)
- **Before:** How to Stop Malvertising & Pop-Unders on CoinMarketCap & CoinGecko Crypto Portals Permanently?
- **Final:** How do I block crypto ads on CoinMarketCap and CoinGecko?
- **Iteration note:** R1 approved: cut 'Permanently' and 'Malvertising' from the answer-box question.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT3 (answer box paragraph, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:175`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks crypto-specific and programmatic ad networks via static DNR rules (#214 ||coinzilla.com^, #223 ||a-ads.com^, #1–#5, #13–#25) plus 18 cryptominer rules (#101–#118), hides banner wrappers via extraCosmeticSelectors (.coinzilla-ad,.a-ads-banner), and keeps your primary price tabs awake via neverSnoozeSites.
- **Final:** Sweepr DeepBlock blocks the crypto ad networks Coinzilla and A-Ads, other outside ad networks, and 18 known crypto-miner domains. It hides the empty Coinzilla and A-Ads boxes. Open the popup on CoinMarketCap and click Keep Site Awake, so it stays live while other tabs sleep.
- **Iteration note:** R1 replaced the non-existent 'Never Snooze' with Keep Site Awake; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT4 (FAQ question, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:235`)
- **Before:** How do MV3 network rules (coinzilla/a-ads) and Tab & RAM Tamer protect multi-tab crypto/chart workflows without breaking live price feeds?
- **Final:** Will my live prices stop updating?
- **Iteration note:** R1 approved: replaced a jargon DNR question with the live-price worry.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT5 (FAQ answer, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:236`)
- **Before:** Static DNR rules #214 and #223 block external crypto ad networks while leaving first-party price WebSockets untouched. Meanwhile, autoRamTamer discards idle secondary tabs after 10 minutes while skipping active tabs and neverSnoozeSites.
- **Final:** No. Prices come from CoinMarketCap itself and are not blocked. Tabs left idle for 10 minutes do sleep, so open the popup on CoinMarketCap and click Keep Site Awake. Pinned tabs are skipped too.
- **Iteration note:** R1 replaced 'Never Snooze' with Keep Site Awake and added the pinned-tab tip; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT6 (FAQ answer, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:240`)
- **Before:** Yes. The cryptominers_and_heavy_scripts static DNR ruleset is enabled in extension/manifest.json alongside ads_and_trackers.
- **Final:** Yes, while your trial or Pro plan is active. There is no switch to find.
- **Iteration note:** R1 limited 'on by default' to the trial and Pro and cut the repeat; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT7 (eyebrow pill above h1, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:167`)
- **Before:** v1.4.1 • Crypto Portal Ad & Miner Shield
- **Final:** [DELETE] The pill repeats the h1, and the version number belongs in the footer.
- **Iteration note:** R1 forced one decision instead of two options; R2 deletes the pill.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT8 (section h2 (how it works), `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:180`)
- **Before:** Crypto Ad Network Blocking & Watchlist RAM Control
- **Final:** Coinzilla, A-Ads and miner scripts, blocked before they load
- **Iteration note:** R1 replaced the 'What gets blocked on X' template with a site-specific detail; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT9 (amber callout h2, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:211`)
- **Before:** Security Notice: Ad Blocking Does Not Verify Token Contracts or Wallet Signatures
- **Final:** Blocking ads does not check tokens or wallet prompts
- **Iteration note:** R1 approved: turned a 'Security Notice' title into a plain one-line limit.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT10 (setup section h2, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:218`)
- **Before:** Step-by-Step Setup on Supported Desktop & Firefox Android Browsers
- **Final:** Set up, then click Keep Site Awake on your price tab
- **Iteration note:** R1 cut the '3 steps' template; R2 names the site-specific setup step.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT11 (FAQ section h2, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:230`)
- **Before:** Community Questions & Technical Answers
- **Final:** CoinMarketCap questions: live prices and miners
- **Iteration note:** R1 replaced 'Questions about X' with the topics the FAQ answers; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT12 (pill next to FAQ h2, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:231`)
- **Before:** Verified Research
- **Final:** Delete. FAQ answers are not research and nothing on the page shows a test.
- **Iteration note:** R1 approved deletion of the unbacked 'Verified Research' label.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT13 (screenshot section h2, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:247`)
- **Before:** Verified v1.4.1 Product & Network Captures
- **Final:** Mock-ups and captures (none taken on CoinMarketCap)
- **Iteration note:** R1 stopped mock-ups being called screenshots; R2 labels mock-ups and real captures, none from this site.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT14 (figcaption for slide-4-scam-shop-search.webp (designed marketing slide), `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:256`)
- **Before:** Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows.
- **Final:** [DELETE] Remove this figure (image and caption): the slide-4 scam-shop mock-up advertises AI-slop and fake-shop features that v1.4.1 does not have.
- **Iteration note:** R1 caught a mock-up of AI-slop and fake-shop features v1.4.1 lacks; R2 deletes the figure.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT15 (figcaption for slide-3-cookie-autoreject.webp (designed marketing slide), `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:277`)
- **Before:** Automated Reject All cookie consent handling across 160 CMP frameworks with smooth scroll preserved.
- **Final:** Mock-up: Sweepr DeepBlock clicking Reject All on a sample UK news site. Not taken on CoinMarketCap.
- **Iteration note:** R1 cut the undated 'real screenshots are coming' promise; R2 says what the mock-up shows and that it was not taken here.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT16 (closing CTA h2, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:285`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Keep CoinMarketCap open without crypto ad banners
- **Iteration note:** R1 cut the third 'free for 7 days' and the site-slot template; R2 states the site-specific payoff.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT17 (closing CTA paragraph, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:286`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** For 7 days, crypto ad blocking and Keep Site Awake run with no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.
- **Iteration note:** R1 added a site-specific lead and the day-8 gate; R2 approved.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT18 (related links h2, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:295`)
- **Before:** Related Verified Guides & Solutions
- **Final:** Related guides and comparisons
- **Iteration note:** R1 fixed 'More guides like this', which misdescribed the mixed links; R2 names what the list holds.

### solutions__coinmarketcap-crypto-prices-stop-malvertising-popunders-AT19 (mobile sticky bar subline, `website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:347`)
- **Before:** 14-Day Money-Back Guarantee
- **Final:** 7 days free. No card.
- **Iteration note:** R1 approved: swapped the refund line for the no-card trial fact that matches the 'Install Now' button; Site Swap waived for the shared sticky bar.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because its slide-4 figure (website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:256) claims AI-slop filtering that v1.4.1 does not ship; the six B6/B7 pages with the identical figure (curseforge, fextralife, mangadex, nexus-mods, quora, threads) are D, so a C here was inconsistent
- Added privacy/pricing finding: False feature claim: the slide-4 figure says the product filters AI slop ("Low-quality AI slop and sponsored malvertising redirects filtered cleanly from browsing workflows."; alt "filtering AI slop and malvertising search clutter"). v1.4.1 has no AI-slop or scam filtering. Evidence: website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:254 (alt), website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:256 (figcaption); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the whole <figure> at website/solutions/coinmarketcap-crypto-prices-stop-malvertising-popunders.html:251-257. Do not re-caption it: the slide itself advertises the unshipped feature.
- Added action (P0) **Delete the AI-slop figure**: Remove lines 251-257 (<figure> with slide-4-scam-shop-search.png and its "AI slop" caption).
- Pillar grades now: A C, B D, C C, D C, E D
