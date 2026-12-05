# /vs: audit

**File:** `website/vs/index.html`  
**Grade:** D  
**Pillars:** A D, B D, C C, D C, E D

**Why this grade:** The hub states Total Adblock's price differently from the flagship page (£1.99 intro vs £19), lists Safari as live twice, and its uBOL card promises content (element picker, uBO vs uBOL) that the uBOL page does not have. The lead is a 130-word spec dump.

**Summary:** A useful 8-row matrix buried under a spec paragraph and undermined by cross-page contradictions.

## AI tells and Swap Test failures (round-1 drafts)

### vs-AT1 (Feature-not-outcome)
- Location: `website/vs/index.html:169` (hero sub (spec dump))
- Before: "Shipped ground truth: SWEEPR Deepblock v1.4.1 runs 36,019 static declarativeNetRequest rules across 5 rulesets (...) ... with 1-click portal cancellation and a 14-day money-back guarantee."
- Draft: "Every page below says when you are better off with the other tool. If you want the numbers behind Sweepr DeepBlock, they are on /benchmarks."
- Status: draft

### vs-AT2 (Filler)
- Location: `website/vs/index.html:168` (hero lede)
- Before: "Each guide below compares SWEEPR Deepblock v1.4.1 against one real competitor on Manifest V3 architecture, renewal pricing, cookie-banner automation, and when you are genuinely better off keeping the alternative."
- Draft: "I compare Sweepr DeepBlock with 8 other blockers. Each page tells you when to keep the other one."
- Status: draft

### vs-AT3 (Hedged/neutral)
- Location: `website/vs/index.html:186` (matrix cell: Total Adblock price)
- Before: "Free 7-day trial, then top-15k site paywall; £1.99 intro -> ~$99/yr renewal"
- Draft: "[Same sourced GBP figure as /vs/total-adblock, checked date]"
- Status: draft

### vs-AT4 (Hedged/neutral)
- Location: `website/vs/index.html:190` (matrix cell: Pie trade-off)
- Before: "Monetized via ad-rewards network and Ryan Hudson / Honey co-founder lineage"
- Draft: "Paid by advertisers and shops, not by you"
- Status: draft

### vs-AT5 (Swap Test fail, Swap Test fail)
- Location: `website/vs/index.html:225` (uBOL card body)
- Before: "Candid breakdown of what uBOL kept vs classic uBO, store-bundled list updates, element picker support, and when a paid suite adds value."
- Draft: "Free and open source. Where it is enough, and where cookie pop-ups and idle tabs make paying worth it."
- Status: draft

### vs-AT6 (Swap Test fail, Swap Test fail)
- Location: `website/vs/index.html:258` (CTA band h2)
- Before: "Flat £29.99/yr Renewal. 5 Devices. 1-Click Cancellation."
- Draft: "£29.99 a year, the same at renewal. Cancel in 1 click."
- Status: draft

### vs-AT7 (Hedged/neutral)
- Location: `website/vs/index.html:259` (CTA band body)
- Before: "Try the extension with a no-card 7-day full Pro trial across Chrome, Edge, Firefox, Safari, Brave, or Opera plus a 14-day money-back guarantee and zero Year-2 price hikes."
- Draft: "Try every Pro feature free for 7 days, no card, on Chrome, Edge, Brave, Opera or Firefox. Safari is in App Store review. 14-day refund if you pay and change your mind."
- Status: draft

### vs-AT8 (Filler)
- Location: `website/vs/index.html:172` (hero primary button)
- Before: "Flagship: vs Total Adblock"
- Draft: "Switching from Total Adblock?"
- Status: draft

### vs-AT9 (Feature-not-outcome)
- Location: `website/vs/index.html:314` (demo step 1 desc)
- Before: "Install in Chrome or Edge with no credit card needed."
- Draft: "Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card."
- Status: draft

### vs-AT10 (Filler)
- Location: `website/vs/index.html:315` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft: "2. YouTube ads stopped before the video plays"
- Status: draft

### vs-AT11 (Swap Test fail, Swap Test fail)
- Location: `website/vs/index.html:316` (demo step 3 desc)
- Before: "The extension rejects tracking cookies across 160 frameworks."
- Draft: "Sweepr DeepBlock clicks Reject All on 160 named cookie pop-up systems, plus 5 generic ones, so you never tap through a banner."
- Status: draft

### vs-AT12 (Hype adjective)
- Location: `website/vs/index.html:317` (demo step 4 title + desc)
- Before: "4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results."
- Draft: "4. AI spam and fake shops flagged in search / Sweepr DeepBlock filters AI-written spam and warns you about fake shops in your results."
- Status: draft

### vs-AT13 (Filler)
- Location: `website/vs/index.html:319` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tags are removed automatically."
- Draft: "Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads."
- Status: draft

### vs-AT14 (Hedged/neutral)
- Location: `website/vs/index.html:358` (next-step card 2 body)
- Before: "Install in 1 click with no credit card required."
- Draft: "Add it from your browser store. No card needed for the 7-day Pro trial."
- Status: draft

### vs-AT15 (Swap Test fail, Swap Test fail)
- Location: `website/vs/index.html:352` (next-step card 1 title)
- Before: "Run 8/8 Adblock Test Lab →"
- Draft: "See what your current blocker lets through →"
- Status: draft


## Proof of work to add

- A "Sources and check dates" column (or footnotes) on #comparison-matrix with one link per rival to its own pricing or store page.

- One measured row once the harness runs: "Memory, 10 heavy tabs (median of 3)" for each rival you can load unpacked.


## Content and UX writing issues

- **Front-Load Information** (Fail): website/vs/index.html:169. **Fix:** Move the spec paragraph to /benchmarks; lead with the matrix (AT1, AT2).

- **Practice Progressive Disclosure** (Fail): website/vs/index.html:169. **Fix:** Put the ruleset breakdown in a <details><summary>What is inside Sweepr DeepBlock</summary> below the matrix.

- **Eliminate Redundancy** (Needs Work): website/vs/index.html:200: the 8 cards repeat the 8 matrix rows above. **Fix:** Make matrix competitor names links and delete the three card grids.


## UX law issues

- **Information Scent** (Fail): website/vs/index.html:316 shows /screenshots/devtools-network-blocked-real.png (a DevTools network panel) for the Cookies step and website/vs/index.html:319 reuses the same image; /store-assets/slide-3-cookie-autoreject.png exists and is unused here. **Fix:** In the steps array set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'. For step 6 capture a real before/after of a link with ?utm_source=x&fbclid=y being cleaned (address bar crop) and save as /screenshots/param-strip-real.webp.

- **Visibility of System Status** (Needs Work): website/vs/index.html:331: on step change only src/title/desc change; the img alt stays 'Sweepr DeepBlock popup...', #demoStepCounter has no aria-live and buttons have no aria-pressed. **Fix:** Add `alt` to each steps[] entry and set `img.alt = s.alt`; add aria-live="polite" to #demoStepCounter; set aria-pressed="true"/"false" on .demo-step-btn in the same loop that swaps className.

- **Information Scent** (Fail): website/vs/index.html:225 and website/vs/index.html:205: cards promise topics (element picker, Firefox availability) absent from the target pages. **Fix:** Rewrite each card from the target page's actual H2s.

- **Law of Similarity** (Needs Work): website/vs/index.html:200. **Fix:** AdGuard (free extension) sits under "Paid & Mainstream"; regroup as "Paid blockers", "Free blockers", "Built into a browser or VPN".

- **Cognitive Load** (Fail): render/vs.json desktop: 4-column matrix with 32-35 text nodes under 14px. **Fix:** Cut matrix to 3 columns: Competitor, Price (sourced), Pick them if.


## Responsive

- **mobile**: 4-column matrix scrolls sideways inside its card at 390px (evidence: render/vs.json mobile fontUnder14 = 37). **Fix:** Stacked-card media query on #comparison-matrix.

- **desktop**: Spec paragraph exceeds 90ch (evidence: render/vs.json desktop.longLinesOver90ch = 2). **Fix:** max-width:68ch.


## Privacy and pricing trust

- Safari listed as live twice (evidence: website/vs/index.html:169; website/vs/index.html:259). **Fix:** website/vs/index.html:169 and :259: replace the Safari mention with the canonical list: 'Live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review.'

- Total Adblock price differs from /vs/total-adblock and /benchmarks (evidence: website/vs/index.html:186). **Fix:** website/vs/index.html:186: replace the Total Adblock price with the one dated GBP figure chosen in vs__total-adblock action 0 (from a checkout screenshot), written as '£X intro, then £Y a year (checked DD Mon 2026)'. Until that screenshot exists, delete the price cell text and write 'See their pricing page'.

- Retargeting segment fires on /vs/* (hub path /vs does not start with /vs/, so check: it does not fire here, but fires on every child page linked from here) (evidence: website/nav.js:488-499 (retargeting_audience_hit fires with audience_segment "Competitor_VS_Readers" and page_path on every /vs/ page for visitors without a licence key)). **Fix:** website/nav.js:488-499: delete the branch that sends retargeting_audience_hit for page_path starting "/vs/" and "/tools/" (audience_segment "Competitor_VS_Readers" / "TestLab_Runners_NoPurchase"). If the owner keeps it, add this line to the footer of /vs/* and /tools/*: "This site counts visits with first-party analytics and groups visitors who read comparison pages. The extension sends no browsing history." Tribunal: CRM-event-retargeting_audience_hit.


## SaaS lifecycle

- **Discovery**: Hub has 3 hero buttons, an 8-row matrix, 8 cards, a CTA band, 4 related cards, a 6-step demo and 3 next-step cards: 30+ choices (evidence: render/vs.json desktop.navLinks + card count). **Fix:** Matrix + one CTA band + demo; delete card grids and related grid.


## Technical and SEO

- No dateModified in JSON-LD although the matrix carries rival prices (evidence: website/vs/index.html:36 (no dateModified found)). **Fix:** Add dateModified and a visible "Rival facts checked DD Mon 2026".


## What to delete / cut

- Three card grids 'Paid & Mainstream', 'FOSS, MV3 & Privacy', 'Built-in Browser & DNS' (website/vs/index.html:200 to website/vs/index.html:240): duplicate the matrix.

- Spec paragraph 'Shipped ground truth' (website/vs/index.html:169): belongs on /benchmarks.

- Section count badges '(3)', '(2)' (website/vs/index.html:200): noise.


## Registry conflicts (to tribunal)

- **CL-notes-SOT**: Remove Safari from live-browser lists. Why: Contradicts canonical fact.

- **CL-P1-3**: Fix demo images/copy. Why: Logged demo.


## Actions

- **P0** Unify Total Adblock price and fix Safari claims [website/vs/index.html] (Pillar A, Cognitive Bias; effort Low, impact High): Use the sourced figure from /vs/total-adblock; canonical browser list.

- **P1** Rebuild the hub as matrix-first [website/vs/index.html] (Pillar D, Hick's Law; effort Med, impact Med): Delete spec paragraph and card grids; link competitor names in the matrix; one CTA band.

- **P1** Rewrite hub cards to match target pages [website/vs/index.html] (Pillar D, Information Scent; effort Low, impact Med): Draft from each page's H2s (AT5).

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### vs-AT1 (hero sub (spec dump), `website/vs/index.html:169`)
- **Before:** Shipped ground truth: SWEEPR Deepblock v1.4.1 runs 36,019 static declarativeNetRequest rules across 5 rulesets (...) ... with 1-click portal cancellation and a 14-day money-back guarantee.
- **Final:** The rule counts and prices behind Sweepr DeepBlock are on the benchmarks page.
- **Iteration note:** R1 cut a lede that repeated vs-AT2 and replaced the raw path with link text; R2 approved.

### vs-AT2 (hero lede, `website/vs/index.html:168`)
- **Before:** Each guide below compares SWEEPR Deepblock v1.4.1 against one real competitor on Manifest V3 architecture, renewal pricing, cookie-banner automation, and when you are genuinely better off keeping the alternative.
- **Final:** I compare Sweepr DeepBlock with 8 other blockers. Each page tells you when to keep the other one.
- **Iteration note:** R1 approved: cut the jargon list and led with the stance that each page says when to keep the rival.

### vs-AT3 (matrix cell: Total Adblock price, `website/vs/index.html:186`)
- **Before:** Free 7-day trial, then top-15k site paywall; £1.99 intro -> ~$99/yr renewal
- **Final:** Price not checked yet
- **Iteration note:** R1 banned an undated rival price; R2 caught a pointer to prices that were never checked; R3 approved 'Price not checked yet'.

### vs-AT4 (matrix cell: Pie trade-off, `website/vs/index.html:190`)
- **Before:** Monetized via ad-rewards network and Ryan Hudson / Honey co-founder lineage
- **Final:** Earns from opt-in ads and shopping offers (per Pie's own site)
- **Iteration note:** R1 replaced our inference about Pie's revenue with Pie's own words, attributed; R2 approved.

### vs-AT5 (uBOL card body, `website/vs/index.html:225`)
- **Before:** Candid breakdown of what uBOL kept vs classic uBO, store-bundled list updates, element picker support, and when a paid suite adds value.
- **Final:** Free and open source. Where it is enough, and where cookie pop-ups and idle tabs make paying worth it.
- **Iteration note:** R1 approved: cut 'Candid breakdown' throat-clearing; card now says where uBOL is enough.

### vs-AT6 (CTA band h2, `website/vs/index.html:258`)
- **Before:** Flat £29.99/yr Renewal. 5 Devices. 1-Click Cancellation.
- **Final:** £29.99 a year, the same at renewal. Cancel in 1 click.
- **Iteration note:** R1 approved: removed Title Case slogan rhythm; kept price, renewal and cancel facts.

### vs-AT7 (CTA band body, `website/vs/index.html:259`)
- **Before:** Try the extension with a no-card 7-day full Pro trial across Chrome, Edge, Firefox, Safari, Brave, or Opera plus a 14-day money-back guarantee and zero Year-2 price hikes.
- **Final:** Try every Pro feature free for 7 days, no card, on Chrome, Edge, Brave, Opera or Firefox. Safari is in App Store review. 14-day refund if you pay and change your mind.
- **Iteration note:** R1 approved: removed live-Safari claim and 'zero Year-2 hikes' hype; kept trial and refund facts.

### vs-AT8 (hero primary button, `website/vs/index.html:172`)
- **Before:** Flagship: vs Total Adblock
- **Final:** Compare with Total Adblock →
- **Iteration note:** R1 turned a question button into an action label; R2 approved.

### vs-AT9 (demo step 1 desc, `website/vs/index.html:314`)
- **Before:** Install in Chrome or Edge with no credit card needed.
- **Final:** Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.
- **Iteration note:** R1 approved: replaced 'Install in Chrome or Edge' (2 of 5 live browsers) with the full live list and the no-card Pro trial.

### vs-AT10 (demo step 2 title, `website/vs/index.html:315`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube video ads muted and skipped / When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.
- **Iteration note:** R1 caught the false 'stopped before the video plays' (code mutes and skips); R2 approved the real mechanism, registry note moved out of the copy.

### vs-AT11 (demo step 3 desc, `website/vs/index.html:316`)
- **Before:** The extension rejects tracking cookies across 160 frameworks.
- **Final:** Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.
- **Iteration note:** R1 cut the 'never tap through a banner' absolute and separated 160 named systems from 5 generic matchers; R2 approved.

### vs-AT12 (demo step 4 title + desc, `website/vs/index.html:317`)
- **Before:** 4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results.
- **Final:** [DELETE] Step 4 sells AI-slop search filtering and fake-shop warnings, which v1.4.1 does not have. Remove the step, its button and image, and renumber to 5 steps.
- **Iteration note:** R1 rejected the AI-slop/fake-shop step as an invented feature (not in v1.4.1); R2 approved deleting the step.

### vs-AT13 (demo step 6 desc, `website/vs/index.html:319`)
- **Before:** Over 229 UTM and fbclid tags are removed automatically.
- **Final:** Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.
- **Iteration note:** R1 approved: cut the wrong 'Over 229', named two real tags and said when stripping happens (DNR redirect on navigation).

### vs-AT14 (next-step card 2 body, `website/vs/index.html:358`)
- **Before:** Install in 1 click with no credit card required.
- **Final:** Add it from your browser store. No card needed. Pro features lock on day 8 unless you subscribe.
- **Iteration note:** R1 cut the repeated '7-day' and added the day-8 lock from BRIEF; R2 approved.

### vs-AT15 (next-step card 1 title, `website/vs/index.html:352`)
- **Before:** Run 8/8 Adblock Test Lab →
- **Final:** Run the 8-check Test Lab → / Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.
- **Iteration note:** R1 caught the Test Lab being sold as a fair test of rivals (checks 1 and 7 need Sweepr DeepBlock); R2 approved a label and body that disclose it.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Added UX law issue (Cognitive Bias, Fail): website/vs/index.html:352 Next Steps card "Run 8/8 Adblock Test Lab" invites a rival comparison on a test DeepBlock wins by construction: website/tools/test-lab.html:448 (and :598) only pass when document.documentElement.dataset.sweeprExtensionActive === '1', a flag only this extension sets, so any rival scores below 8/8. Fix: At website/vs/index.html:352 apply aiTells final vs-AT15: card title and body become "Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz." Keep href="/tools/test-lab". Use "8/8" again only after the extension-flag checks are removed from scoring (see tools__test-lab actions).
- Corrected privacyPricing[0] -> fix: "website/vs/index.html:169 and :259: replace the Safari mention with the canonical list: 'Live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review.'"
- Corrected privacyPricing[1] -> fix: "website/vs/index.html:186: replace the Total Adblock price with the one dated GBP figure chosen in vs__total-adblock action 0 (from a checkout screenshot), written as '£X intro, then £Y a year (checked DD Mon 2026)'. Until that screenshot exists, delete the price cell text and write 'See their pricing page'."
- Corrected privacyPricing[2] -> fix: "website/nav.js:488-499: delete the branch that sends retargeting_audience_hit for page_path starting "/vs/" and "/tools/" (audience_segment "Competitor_VS_Readers" / "TestLab_Runners_NoPurchase"). If the owner keeps it, add this line to the footer of /vs/* and /tools/*: "This site counts visits with first-party analytics and groups visitors who read comparison pages. The extension sends no browsing history." Tribunal: CRM-event-retargeting_audience_hit."
- Added privacy/pricing finding: False feature claim: demo step 4 sells AI-slop search filtering ("4. AI Search Slop Cleansed: Low-quality spam domains are stripped from Google results."), which v1.4.1 does not have. A reader comparing blockers is told about a feature they will not get. Evidence: website/vs/index.html:297 (step button "4. AI Slop"), website/vs/index.html:317 (steps[3] title/desc, slide-4-scam-shop-search.png); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the step-4 button at website/vs/index.html:297 and the steps[3] object at website/vs/index.html:317; renumber the remaining buttons "1."-"5." and set #demoStepCounter to "of 5". Do not reuse slide-4-scam-shop-search.png anywhere on the page.
- Added registry conflict `CL-P1-3`: 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/index.html:317); Next Steps card 1 retitled per aiTells final vs-AT15 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/index.html:352), href unchanged. Why: Step 4 sells a feature v1.4.1 does not have; "8/8" cites a test only this extension can pass.
- Added registry conflict `CRM-event-demo_step_completed`: Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted. Why: Dashboards keyed on step 4-6 will shift by one.
- Added action (P0) **Remove the AI-slop demo step and the 8/8 framing**: 1) Delete website/vs/index.html:297 and the steps[3] entry at website/vs/index.html:317; renumber to 5 steps. 2) At website/vs/index.html:352 apply aiTells final vs-AT15 ("Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."); href unchanged. Both edits touch CL-P1-3 components (6-step demo, next-step cards): tribunal first.
