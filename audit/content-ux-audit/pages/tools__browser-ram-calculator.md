# /tools/browser-ram-calculator: audit

**File:** `website/tools/browser-ram-calculator.html`  
**Grade:** D  
**Pillars:** A D, B C, C C, D D, E D

**Why this grade:** Called 'Live', it reads nothing from the browser: it multiplies tabs by an uncalibrated 125/165/210 MB, applies a fixed 55% saving to every tab regardless of workload, and invents '140 RTB calls per tab per hour' (lines 228-232). scripts/ram-benchmark-harness.mjs now exists to produce real constants but has not been run (no data/benchmarks/). On mobile the sticky install bar covers the result.

**Summary:** A lead-gen widget dressed as a measurement tool; the honest fix is to run the harness and say so.

## AI tells and Swap Test failures (round-1 drafts)

### tools__browser-ram-calculator-AT1 (Hype adjective)
- Location: `website/tools/browser-ram-calculator.html:167` (h1)
- Before: "Live Browser RAM & Tab Bloat Calculator"
- Draft: "Browser RAM Estimator: How Much Memory Your Tabs Use"
- Status: draft

### tools__browser-ram-calculator-AT2 (Feature-not-outcome)
- Location: `website/tools/browser-ram-calculator.html:168` (hero lede)
- Before: "Adjust your open tab count and typical browsing mix below to estimate system RAM consumed by Chromium per-site renderer processes, Prebid/OpenRTB ad iframes, and idle background tabs."
- Draft: "Set how many tabs you keep open and what kind of sites they are. You get a rough estimate of the memory they use, and how much Sweepr DeepBlock could free up."
- Status: draft

### tools__browser-ram-calculator-AT3 (Filler)
- Location: `website/tools/browser-ram-calculator.html:198` (result label)
- Before: "Estimated Unshielded RAM"
- Draft: "Memory your tabs use now (estimate)"
- Status: draft

### tools__browser-ram-calculator-AT4 (Hedged/neutral)
- Location: `website/tools/browser-ram-calculator.html:206` (result label)
- Before: "Estimated Background Ad Calls / Hr"
- Draft: "Ad requests blocked per page load (measured median: [n] from harness run [date])"
- Status: draft

### tools__browser-ram-calculator-AT5 (Hype adjective)
- Location: `website/tools/browser-ram-calculator.html:219` (upsell h)
- Before: "Total Tab & RAM Tamer Included FREE with Pro"
- Draft: "Tab & RAM Tamer is part of Pro"
- Status: draft

### tools__browser-ram-calculator-AT6 (Filler)
- Location: `website/tools/browser-ram-calculator.html:222` (upsell CTA)
- Before: "Get Deepblock Pro (£29.99/yr) →"
- Draft: "Try it free for 7 days →"
- Status: draft

### tools__browser-ram-calculator-AT7 (Em-dash)
- Location: `website/tools/browser-ram-calculator.html:213` (methodology body)
- Before: "...autoRamTamer calls native chrome.tabs.discard after 10 minutes of inactivity—automatically protecting active, pinned, audible, and neverSnoozeSites tabs (manual trigger: Alt+Shift+Z)."
- Draft: "Tab & RAM Tamer puts a tab to sleep after 10 minutes unused. It never sleeps the tab you are on, pinned tabs, tabs playing sound, or sites you add to your keep-awake list. Press Alt+Shift+Z to sleep tabs now."
- Status: draft

### tools__browser-ram-calculator-AT8 (Swap Test fail, Swap Test fail)
- Location: `website/tools/browser-ram-calculator.html:244` (CTA band h2)
- Before: "Block Ads, Trackers & Idle Tab Bloat Automatically"
- Draft: "Get this memory back"
- Status: draft


## Proof of work to add

- Run `node scripts/ram-benchmark-harness.mjs --tabs=10 --runs=5` (and again with --tabs=30) on a named machine; commit data/benchmarks/ram-benchmark-<stamp>.json + .csv and publish them at /benchmarks/ram-<date>.json. Replace the constants: option values 125/165/210 -> suggestedCalculatorConstants.perTabMb per workload (run once per URL list: news/video, mixed, dev docs); 0.55 -> suggestedCalculatorConstants.ramSavingFraction; 140 -> blockedRequestsPerTab (and relabel per page load, not per hour, because the harness counts requests over the settle window, not per hour).

- The harness measures blocking only, with all tabs active. The calculator's 55% implicitly includes Tab & RAM Tamer discards, which the harness does not measure. Add a 'discard' mode (open N tabs, wait, call chrome.tabs.discard on all but one, re-measure) or split the calculator output into 'saved by blocking' (harness) and 'saved by sleeping idle tabs' (separate measured figure).

- Under the result cards, print the source line: 'Based on [n] runs, Chrome [version], [OS], [date]. Raw data: link.' Until the harness has run, label every figure 'illustrative' in the card itself, not only in the methodology box.


## Content and UX writing issues

- **Use Plain, Everyday Language** (Fail): website/tools/browser-ram-calculator.html:168; website/tools/browser-ram-calculator.html:213; 'Unshielded', 'RTB Calls'. **Fix:** Plain labels (AT2-AT4).

- **Provide Helpful Microcopy at Friction Points** (Fail): website/tools/browser-ram-calculator.html:213: the only caveat is inside the methodology box below the results. **Fix:** Under the three result cards: "Estimate. Not read from your browser. Real figures: [link]."

- **Focus on User Outcomes, Not Features** (Needs Work): website/tools/browser-ram-calculator.html:202. **Fix:** Translate GB into an outcome the reader feels: "About [n] more tabs before your laptop slows" only if a measured basis exists; otherwise just GB.


## UX law issues

- **Postel's Law** (Fail): website/tools/browser-ram-calculator.html:178: slider only, 5-120 in steps of 1, 16px tall; no number input; anyone with 150 tabs cannot enter it. **Fix:** Add `<input type="number" inputmode="numeric" min="1" max="500">` bound to the slider; clamp and accept pasted values like "40 tabs" via parseInt.

- **Visibility of System Status** (Needs Work): website/tools/browser-ram-calculator.html:226. **Fix:** Results update silently; add aria-live="polite" to the results grid and a brief highlight on change.

- **Error Prevention** (Needs Work): website/tools/browser-ram-calculator.html:231. **Fix:** Saving is 55% of all tabs even at 5 tabs; cap the "sleeping" share by the number of tabs idle > 10 min (add an input "Tabs you have not looked at for 10+ minutes").

- **Fogg Behavior Model** (Fail): website/tools/browser-ram-calculator.html:222: the calculator's main CTA asks for £29.99 straight to checkout, skipping the free trial the page mentions one line above. **Fix:** CTA -> /download?install=1&src=ram_calculator, label "Try it free for 7 days" (tribunal: CRM-src-param, CRM-install-param).

- **Peak-End Rule** (Needs Work): No share or copy of the result. **Fix:** Add "Copy my result" that copies a URL with ?tabs=40&mix=165 and read those params on load.

- **Fitts's Law** (Fail): render/tools__browser-ram-calculator.json mobile.tapSamples "INPUT 308x16". **Fix:** Range input: `height:44px` with a 24px thumb (`input[type=range]::-webkit-slider-thumb{width:24px;height:24px}`).


## Responsive

- **mobile**: Fixed sticky "Install Now" bar covers the "Estimated RAM Reclaimed" result card (evidence: screenshots/tools__browser-ram-calculator.mobile.full.jpg (bar over the second result card)). **Fix:** Hide the sticky bar while #ramSavedVal is in view (IntersectionObserver), or add `scroll-margin-bottom:80px` and `padding-bottom:88px` to the results section.

- **mobile**: Select option text truncated ("Mixed SaaS, Social Feeds, Shoppir") (evidence: screenshots/tools__browser-ram-calculator.mobile.full.jpg). **Fix:** Shorten options: "Video, wikis and news", "Mixed: social, shopping, docs", "Docs and research".

- **mobile**: 1 text node under 12px, 28 under 14px (evidence: render mobile.fontUnder12/14). **Fix:** Result labels `text-xs` -> `text-sm`.


## Privacy and pricing trust

- "£2.50/mo eq." beside a CTA that charges £29.99 today (evidence: website/tools/browser-ram-calculator.html:218). **Fix:** Keep per-month framing only with "billed £29.99 yearly".

- "Privacy Policy (zero browsing history logged)" on a page tagged TestLab_Runners_NoPurchase (evidence: website/tools/browser-ram-calculator.html:220; website/nav.js:488-499 (retargeting_audience_hit with audience_segment "TestLab_Runners_NoPurchase" and page_path fires on /tools/* for visitors without a licence key)). **Fix:** See /tools fix.


## SaaS lifecycle

- **Signup/Checkout**: Calculator sends warm visitors to paid checkout before any trial (evidence: website/tools/browser-ram-calculator.html:222). **Fix:** Route to trial install (tribunal).

- **Adoption**: No link from the result to how to turn on/adjust Tab & RAM Tamer after install (evidence: website/tools/browser-ram-calculator.html). **Fix:** Add "After install: open the popup > Settings & Tabs to set your keep-awake sites".


## Technical and SEO

- H1 "Live" is false and the title says "Calculator" (evidence: website/tools/browser-ram-calculator.html:7, website/tools/browser-ram-calculator.html:167). **Fix:** Tribunal SEO-tools__browser-ram-calculator.

- Initial HTML hard-codes results (4.03 GB, 2.22 GB, ~3,500) that crawlers index as facts (evidence: website/tools/browser-ram-calculator.html:199, website/tools/browser-ram-calculator.html:203). **Fix:** Render "-" placeholders server-side; compute on load.


## What to delete / cut

- Duplicate CTA band 'Block Ads, Trackers & Idle Tab Bloat Automatically' (website/tools/browser-ram-calculator.html:244): the upsell box 20 lines above already asks; two asks back to back.

- 'Also see the Complete Security Suite' link inside the upsell (website/tools/browser-ram-calculator.html:220): a third offer at the decision point.


## Registry conflicts (to tribunal)

- **CRM-src-param**: Keep &src=ram_calculator but move it to /download?install=1&src=ram_calculator. Why: Trial-first CTA; attribution kept.

- **CRM-checkout-plan-param**: Remove /order?plan=annual link from calculator. Why: Trial before paywall.

- **SEO-tools__browser-ram-calculator**: H1 drop "Live"; meta keep keywords. Why: "Live" is false.


## Actions

- **P0** Label figures as estimates in the result cards [website/tools/browser-ram-calculator.html] (Pillar A, Cognitive Bias; effort Low, impact High): Under the grid: "Estimate. Not read from your browser." until harness data lands.

- **P1** Run the harness and replace 165 / 0.55 / 140 [website/tools/browser-ram-calculator.html, scripts/ram-benchmark-harness.mjs, website/benchmarks.html] (Pillar A, Pareto Principle; effort Med, impact High): See proofOfWork; publish JSON/CSV and cite it under the cards.

- **P1** Trial-first CTA [website/tools/browser-ram-calculator.html] (Pillar D, Fogg Behavior Model; effort Low, impact High): /download?install=1&src=ram_calculator, "Try it free for 7 days".

- **P1** Number input + idle-tab input + shareable URL [website/tools/browser-ram-calculator.html] (Pillar D, Postel's Law; effort Med, impact Med): website/tools/browser-ram-calculator.html:178: add <input type="number" inputmode="numeric" min="1" max="500"> bound both ways to the slider (parseInt on paste); add a second number input 'Tabs idle for 10+ minutes'; write both values to location.search (?tabs=40&idle=25) with history.replaceState and read them on load. Keep the existing &src=ram_calculator CTA param unchanged.

- **P2** Stop sticky bar covering results on mobile [website/tools/browser-ram-calculator.html] (Pillar E, Selective Attention; effort Low, impact Med): IntersectionObserver hide.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### tools__browser-ram-calculator-AT1 (h1, `website/tools/browser-ram-calculator.html:167`)
- **Before:** Live Browser RAM & Tab Bloat Calculator
- **Final:** Browser RAM Calculator: How Much Memory Your Tabs Use
- **Iteration note:** R1 restored the protected keyword 'Browser RAM Calculator' that 'Estimator' dropped; R2 approved.

### tools__browser-ram-calculator-AT2 (hero lede, `website/tools/browser-ram-calculator.html:168`)
- **Before:** Adjust your open tab count and typical browsing mix below to estimate system RAM consumed by Chromium per-site renderer processes, Prebid/OpenRTB ad iframes, and idle background tabs.
- **Final:** Set your tab count and the kind of sites you keep open to get a rough memory estimate. The saving shown is a fixed guess until I publish measured test runs.
- **Iteration note:** R1 caught the fixed 55% saving shown as a result; R2 approved copy that calls it a guess.

### tools__browser-ram-calculator-AT3 (result label, `website/tools/browser-ram-calculator.html:198`)
- **Before:** Estimated Unshielded RAM
- **Final:** Memory your tabs use now (estimate)
- **Iteration note:** R1 approved: swapped 'Unshielded RAM' jargon for plain words and kept the estimate flag.

### tools__browser-ram-calculator-AT4 (result label, `website/tools/browser-ram-calculator.html:206`)
- **Before:** Estimated Background Ad Calls / Hr
- **Final:** [DELETE] The tile shows a made-up ad-calls figure (tabs × 140). Remove it until measured data exists.
- **Iteration note:** R1 caught a label that no longer matched its number (tabs × 140) plus placeholders; R2 approved deleting the tile.

### tools__browser-ram-calculator-AT5 (upsell h, `website/tools/browser-ram-calculator.html:219`)
- **Before:** Total Tab & RAM Tamer Included FREE with Pro
- **Final:** Pro puts idle tabs to sleep after 10 minutes
- **Iteration note:** R1 added the 10-minute mechanism to a bare 'part of Pro'; R2 approved.

### tools__browser-ram-calculator-AT6 (upsell CTA, `website/tools/browser-ram-calculator.html:222`)
- **Before:** Get Deepblock Pro (£29.99/yr) →
- **Final:** Try it free for 7 days →
- **Iteration note:** R1 caught a trial label on an annual-checkout link; R2 approved after the href moved to /download.

### tools__browser-ram-calculator-AT7 (methodology body, `website/tools/browser-ram-calculator.html:213`)
- **Before:** ...autoRamTamer calls native chrome.tabs.discard after 10 minutes of inactivity—automatically protecting active, pinned, audible, and neverSnoozeSites tabs (manual trigger: Alt+Shift+Z).
- **Final:** Tab & RAM Tamer uses Chrome's own tab discard to sleep a tab after 10 minutes unused. It skips the tab you are on, pinned tabs, tabs playing sound and sites you mark Keep Site Awake. Press Alt+Shift+Z to sleep tabs now. Desktop only.
- **Iteration note:** R1 restored Chrome's tab discard mechanism, the real 'Keep Site Awake' label and 'desktop only'; R2 approved.

### tools__browser-ram-calculator-AT8 (CTA band h2, `website/tools/browser-ram-calculator.html:244`)
- **Before:** Block Ads, Trackers & Idle Tab Bloat Automatically
- **Final:** Put idle tabs to sleep after 10 minutes
- **Iteration note:** R1 replaced a swap-test headline that promised the guessed saving with the 10-minute rule; R2 approved.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[1] -> fix: "Either remove /tools/ from the retargeting branch at website/nav.js:488-499 (tribunal CRM-event-retargeting_audience_hit), or change website/tools/browser-ram-calculator.html:220 'Privacy Policy (zero browsing history logged)' to 'Privacy Policy'."
- Corrected actions[3] -> fix: "website/tools/browser-ram-calculator.html:178: add <input type="number" inputmode="numeric" min="1" max="500"> bound both ways to the slider (parseInt on paste); add a second number input 'Tabs idle for 10+ minutes'; write both values to location.search (?tabs=40&idle=25) with history.replaceState and read them on load. Keep the existing &src=ram_calculator CTA param unchanged."
