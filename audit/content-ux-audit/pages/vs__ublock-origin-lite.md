# /vs/ublock-origin-lite: audit

**File:** `website/vs/ublock-origin-lite.html`  
**Grade:** D  
**Pillars:** A C, B B, C C, D C, E C

**Why this grade:** Short, honest and in my own voice ('works well if you only want basic rules'); the clearest copy in the batch. But the title sells an 'Honest MV3 Test' and there is no test on the page, 'Daily OTA rule updates' is asserted without a changelog, and the screenshots are generic. [Verifier: lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D]

**Summary:** Good honest tone; no evidence behind 'test' or 'daily'.

## AI tells and Swap Test failures (round-1 drafts)

### vs__ublock-origin-lite-AT1 (Hedged/neutral)
- Location: `website/vs/ublock-origin-lite.html:204` (table row label)
- Before: "Daily OTA Rule Updates"
- Draft: "Rule fixes between store releases"
- Status: draft

### vs__ublock-origin-lite-AT2 (Feature-not-outcome)
- Location: `website/vs/ublock-origin-lite.html:205` (table cell)
- Before: "Yes, 100 live rules push fixes between store reviews"
- Draft: "Yes. I can push up to 100 extra rules without waiting for a store review, so a broken YouTube fix reaches you in [hours/days, from the OTA log]."
- Status: draft

### vs__ublock-origin-lite-AT3 (Swap Test fail, Swap Test fail)
- Location: `website/vs/ublock-origin-lite.html:221` (screenshot caption)
- Before: "Chrome stops ad scripts natively before page layout starts."
- Draft: "DevTools shows outbrain.js and two other ad scripts blocked before they load. uBlock Origin Lite does this too; the difference is on cookie pop-ups, next."
- Status: draft

### vs__ublock-origin-lite-AT4 (Filler)
- Location: `website/vs/ublock-origin-lite.html:236` (When to pick card)
- Before: "Pick Sweepr DeepBlock if you want automatic Reject All on cookie pop-ups, fast OTA YouTube fixes, idle tab RAM saving, and direct email support from me."
- Draft: "Pick Sweepr DeepBlock if you are tired of clicking cookie pop-ups, want YouTube fixes between store releases, want idle tabs to sleep, and want to email the person who wrote it."
- Status: draft

### vs__ublock-origin-lite-AT5 (Filler)
- Location: `website/vs/ublock-origin-lite.html:321` (next-step card 3)
- Before: "Check flat plans covered by a 14-day refund promise."
- Draft: "See all plans. Every plan has a 14-day refund."
- Status: draft

### vs__ublock-origin-lite-AT6 (Feature-not-outcome)
- Location: `website/vs/ublock-origin-lite.html:266` (demo step 1 desc)
- Before: "Install in Chrome or Edge with no card needed."
- Draft: "Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card."
- Status: draft

### vs__ublock-origin-lite-AT7 (Filler)
- Location: `website/vs/ublock-origin-lite.html:267` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft: "2. YouTube ads stopped before the video plays"
- Status: draft

### vs__ublock-origin-lite-AT8 (Swap Test fail, Swap Test fail)
- Location: `website/vs/ublock-origin-lite.html:268` (demo step 3 desc)
- Before: "The extension rejects tracking cookies across 160 frameworks."
- Draft: "Sweepr DeepBlock clicks Reject All on 160 named cookie pop-up systems, plus 5 generic ones, so you never tap through a banner."
- Status: draft

### vs__ublock-origin-lite-AT9 (Hype adjective)
- Location: `website/vs/ublock-origin-lite.html:269` (demo step 4 title + desc)
- Before: "4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results."
- Draft: "4. AI spam and fake shops flagged in search / Sweepr DeepBlock filters AI-written spam and warns you about fake shops in your results."
- Status: draft

### vs__ublock-origin-lite-AT10 (Filler)
- Location: `website/vs/ublock-origin-lite.html:271` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tags are removed automatically."
- Draft: "Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads."
- Status: draft

### vs__ublock-origin-lite-AT11 (Hedged/neutral)
- Location: `website/vs/ublock-origin-lite.html:316` (next-step card 2 body)
- Before: "Install in 1 click with no credit card required."
- Draft: "Add it from your browser store. No card needed for the 7-day Pro trial."
- Status: draft

### vs__ublock-origin-lite-AT12 (Swap Test fail, Swap Test fail)
- Location: `website/vs/ublock-origin-lite.html:310` (next-step card 1 title)
- Before: "Run 8/8 Adblock Test Lab →"
- Draft: "See what your current blocker lets through →"
- Status: draft


## Proof of work to add

- The "test" the title promises: run d3ward toolz and my Test Lab (after it is made fair) with uBOL only and with Sweepr DeepBlock only, same Chrome version, same date; publish both score screenshots side by side under #compare-ubol.

- Public OTA changelog: date and reason for each of the 100 dynamic rules pushed via /api/filters/delta (e.g. /benchmarks/ota-log.json), linked from the "Rule fixes between store releases" row. This makes "daily" falsifiable.


## Content and UX writing issues

- **Write for Scannability** (Needs Work): website/vs/ublock-origin-lite.html:231. **Fix:** The two "When to pick" cards are single paragraphs; convert each to 3 bullets with bold lead-ins.


## UX law issues

- **Information Scent** (Fail): website/vs/ublock-origin-lite.html:268 shows /screenshots/devtools-network-blocked-real.png (a DevTools network panel) for the Cookies step and website/vs/ublock-origin-lite.html:271 reuses the same image; /store-assets/slide-3-cookie-autoreject.png exists and is unused here. **Fix:** In the steps array set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'. For step 6 capture a real before/after of a link with ?utm_source=x&fbclid=y being cleaned (address bar crop) and save as /screenshots/param-strip-real.webp.

- **Visibility of System Status** (Needs Work): website/vs/ublock-origin-lite.html:283: on step change only src/title/desc change; the img alt stays 'Sweepr DeepBlock popup...', #demoStepCounter has no aria-live and buttons have no aria-pressed. **Fix:** Add `alt` to each steps[] entry and set `img.alt = s.alt`; add aria-live="polite" to #demoStepCounter; set aria-pressed="true"/"false" on .demo-step-btn in the same loop that swaps className.

- **Information Scent** (Fail): website/vs/ublock-origin-lite.html:7 title 'Honest MV3 Test' and /vs card at website/vs/index.html:225 promising 'what uBOL kept vs classic uBO, ... element picker support': neither exists on this page. **Fix:** Either add the test (proofOfWork) or retitle (tribunal) and rewrite the /vs card.

- **Fitts's Law** (Fail): render/vs__ublock-origin-lite.json mobile.tapUnder24 = 6 (Compare Features 108x16, When to Pick uBOL 111x16). **Fix:** Jump links min-height:44px.

- **Fogg Behavior Model** (Needs Work): No install button in the hero (website/vs/ublock-origin-lite.html:175 area has only jump links). **Fix:** Add btn-go "Try it free for 7 days" -> /download?install=1 under the lede.


## Responsive

- **mobile**: Jump links 16px tall (evidence: render mobile.tapSamples). **Fix:** `header a{min-height:44px;display:inline-flex;align-items:center}`

- **desktop**: Images oversized for slot (evidence: render desktop.imgOversized = 2). **Fix:** Add sizes/srcset.


## Privacy and pricing trust

- Retargeting segment fires on this page (evidence: website/nav.js:488-499 (retargeting_audience_hit fires with audience_segment "Competitor_VS_Readers" and page_path on every /vs/ page for visitors without a licence key)). **Fix:** website/nav.js:488-499: delete the branch that sends retargeting_audience_hit for page_path starting "/vs/" and "/tools/" (audience_segment "Competitor_VS_Readers" / "TestLab_Runners_NoPurchase"). If the owner keeps it, add this line to the footer of /vs/* and /tools/*: "This site counts visits with first-party analytics and groups visitors who read comparison pages. The extension sends no browsing history." Tribunal: CRM-event-retargeting_audience_hit.


## SaaS lifecycle

- **Adoption**: "Direct email support from me" is the strongest human differentiator but has no link (evidence: website/vs/ublock-origin-lite.html:236). **Fix:** Link to mailto:support@sweeprdeepblock.com or /support.


## Technical and SEO

- Title has "[Just Updated]" and "Honest MV3 Test" with no test (evidence: website/vs/ublock-origin-lite.html:7). **Fix:** Title: "Sweepr DeepBlock vs uBlock Origin Lite: What You Get for £29.99" (tribunal).


## What to delete / cut

- The DevTools screenshot card (website/vs/ublock-origin-lite.html:220): both blockers do this, so it does not help the reader choose. Replace with the cookie pop-up before/after only.


## Registry conflicts (to tribunal)

- **SEO-vs__ublock-origin-lite**: Drop "Honest MV3 Test [Just Updated]" from title unless the test is published. Why: Title promises an artifact that does not exist.

- **CL-P1-4**: Small copy edits to an already rewritten page. Why: Keep FKGL and I voice.

- **CL-P1-3**: Fix demo images/copy. Why: Logged demo.


## Actions

- **P1** Publish the uBOL vs Sweepr DeepBlock test, or retitle [website/vs/ublock-origin-lite.html] (Pillar A, Information Scent; effort Med, impact High): See proofOfWork; tribunal for title.

- **P1** Publish the OTA rule log to back "daily" [website/vs/ublock-origin-lite.html, server.js] (Pillar A, Cognitive Bias; effort Med, impact Med): Serve /benchmarks/ota-log.json from the delta pipeline and link it.

- **P0** Fix demo images/copy [website/vs/ublock-origin-lite.html] (Pillar C, Information Scent; effort Low, impact Med): Demo steps array in website/vs/ublock-origin-lite.html (steps start near :265): set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'; add an alt to each step and set img.alt = s.alt in the click handler; add aria-live="polite" to #demoStepCounter.

- **P2** 44px jump links + hero install button [website/vs/ublock-origin-lite.html] (Pillar D, Fogg Behavior Model; effort Low, impact Med): As above.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### vs__ublock-origin-lite-AT1 (table row label, `website/vs/ublock-origin-lite.html:204`)
- **Before:** Daily OTA Rule Updates
- **Final:** Rule fixes between store releases
- **Iteration note:** R1 approved: removed the unbacked 'Daily'.

### vs__ublock-origin-lite-AT2 (table cell, `website/vs/ublock-origin-lite.html:205`)
- **Before:** Yes, 100 live rules push fixes between store reviews
- **Final:** Yes. I can push up to 100 rules without waiting for a store review.
- **Iteration note:** R1 removed an OTA speed placeholder and the garbled 'broken YouTube fix'; R2 approved.

### vs__ublock-origin-lite-AT3 (screenshot caption, `website/vs/ublock-origin-lite.html:221`)
- **Before:** Chrome stops ad scripts natively before page layout starts.
- **Final:** On my v1.4.0 test page, DevTools shows outbrain.js and two other scripts blocked before they load. uBlock Origin Lite does this too. The difference is cookie pop-ups.
- **Iteration note:** R1 matched the caption to the screenshot (v1.4.0 test page) and kept the fair concession to uBOL; R2 approved.

### vs__ublock-origin-lite-AT4 (When to pick card, `website/vs/ublock-origin-lite.html:236`)
- **Before:** Pick Sweepr DeepBlock if you want automatic Reject All on cookie pop-ups, fast OTA YouTube fixes, idle tab RAM saving, and direct email support from me.
- **Final:** Pick Sweepr DeepBlock if you are tired of clicking cookie pop-ups, want YouTube fixes between store releases, want idle tabs to sleep, and want to email the person who wrote it.
- **Iteration note:** R1 approved: replaced feature nouns with what the reader is tired of.

### vs__ublock-origin-lite-AT5 (next-step card 3, `website/vs/ublock-origin-lite.html:321`)
- **Before:** Check flat plans covered by a 14-day refund promise.
- **Final:** Every plan has a 14-day refund and 1-click cancel.
- **Iteration note:** R1 cut body text that repeated the card title; R2 approved.

### vs__ublock-origin-lite-AT6 (demo step 1 desc, `website/vs/ublock-origin-lite.html:266`)
- **Before:** Install in Chrome or Edge with no card needed.
- **Final:** Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.
- **Iteration note:** R1 approved: replaced 'Install in Chrome or Edge' (2 of 5 live browsers) with the full live list and the no-card Pro trial.

### vs__ublock-origin-lite-AT7 (demo step 2 title, `website/vs/ublock-origin-lite.html:267`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube video ads muted and skipped / When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.
- **Iteration note:** R1 caught the false 'stopped before the video plays' (code mutes and skips); R2 approved the real mechanism, registry note moved out of the copy.

### vs__ublock-origin-lite-AT8 (demo step 3 desc, `website/vs/ublock-origin-lite.html:268`)
- **Before:** The extension rejects tracking cookies across 160 frameworks.
- **Final:** Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.
- **Iteration note:** R1 cut the 'never tap through a banner' absolute and separated 160 named systems from 5 generic matchers; R2 approved.

### vs__ublock-origin-lite-AT9 (demo step 4 title + desc, `website/vs/ublock-origin-lite.html:269`)
- **Before:** 4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results.
- **Final:** [DELETE] Step 4 sells AI-slop search filtering and fake-shop warnings, which v1.4.1 does not have. Remove the step, its button and image, and renumber to 5 steps.
- **Iteration note:** R1 rejected the AI-slop/fake-shop step as an invented feature (not in v1.4.1); R2 approved deleting the step.

### vs__ublock-origin-lite-AT10 (demo step 6 desc, `website/vs/ublock-origin-lite.html:271`)
- **Before:** Over 229 UTM and fbclid tags are removed automatically.
- **Final:** Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.
- **Iteration note:** R1 approved: cut the wrong 'Over 229', named two real tags and said when stripping happens (DNR redirect on navigation).

### vs__ublock-origin-lite-AT11 (next-step card 2 body, `website/vs/ublock-origin-lite.html:316`)
- **Before:** Install in 1 click with no credit card required.
- **Final:** Add it from your browser store. No card needed. Pro features lock on day 8 unless you subscribe.
- **Iteration note:** R1 cut the repeated '7-day' and added the day-8 lock from BRIEF; R2 approved.

### vs__ublock-origin-lite-AT12 (next-step card 1 title, `website/vs/ublock-origin-lite.html:310`)
- **Before:** Run 8/8 Adblock Test Lab →
- **Final:** Run the 8-check Test Lab → / Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.
- **Iteration note:** R1 caught the Test Lab being sold as a fair test of rivals (checks 1 and 7 need Sweepr DeepBlock); R2 approved a label and body that disclose it.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D
- Added UX law issue (Cognitive Bias, Fail): website/vs/ublock-origin-lite.html:310 Next Steps card "Run 8/8 Adblock Test Lab" invites a rival comparison on a test DeepBlock wins by construction: website/tools/test-lab.html:448 (and :598) only pass when document.documentElement.dataset.sweeprExtensionActive === '1', a flag only this extension sets, so any rival scores below 8/8. Fix: At website/vs/ublock-origin-lite.html:310 apply aiTells final vs__ublock-origin-lite-AT12: card title and body become "Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz." Keep href="/tools/test-lab". Use "8/8" again only after the extension-flag checks are removed from scoring (see tools__test-lab actions).
- Corrected privacyPricing[0] -> fix: "website/nav.js:488-499: delete the branch that sends retargeting_audience_hit for page_path starting "/vs/" and "/tools/" (audience_segment "Competitor_VS_Readers" / "TestLab_Runners_NoPurchase"). If the owner keeps it, add this line to the footer of /vs/* and /tools/*: "This site counts visits with first-party analytics and groups visitors who read comparison pages. The extension sends no browsing history." Tribunal: CRM-event-retargeting_audience_hit."
- Added privacy/pricing finding: False feature claim: demo step 4 sells AI-slop search filtering ("4. AI Search Slop Cleansed: Low-quality spam domains are stripped from Google results."), which v1.4.1 does not have. A reader comparing blockers is told about a feature they will not get. Evidence: website/vs/ublock-origin-lite.html:249 (step button "4. AI Slop"), website/vs/ublock-origin-lite.html:269 (steps[3] title/desc, slide-4-scam-shop-search.png); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the step-4 button at website/vs/ublock-origin-lite.html:249 and the steps[3] object at website/vs/ublock-origin-lite.html:269; renumber the remaining buttons "1."-"5." and set #demoStepCounter to "of 5". Do not reuse slide-4-scam-shop-search.png anywhere on the page.
- Added registry conflict `CRM-install-param`: New hero install button linking to /download?install=1. Why: New install-CTA link target with the registered ?install= parameter.
- Added registry conflict `CL-P1-3`: 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/ublock-origin-lite.html:269); Next Steps card 1 retitled per aiTells final vs__ublock-origin-lite-AT12 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/ublock-origin-lite.html:310), href unchanged. Why: Step 4 sells a feature v1.4.1 does not have; "8/8" cites a test only this extension can pass.
- Added registry conflict `CRM-event-demo_step_completed`: Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted. Why: Dashboards keyed on step 4-6 will shift by one.
- Corrected actions[2] -> fix: "Demo steps array in website/vs/ublock-origin-lite.html (steps start near :265): set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'; add an alt to each step and set img.alt = s.alt in the click handler; add aria-live="polite" to #demoStepCounter."
- Corrected actions[3] -> fix: "Jump links at website/vs/ublock-origin-lite.html:175-177: add class 'inline-flex items-center min-h-[44px] px-3'. Hero: add one btn-go 'Add to my browser: 7 days free, no card' -> /download?install=1 with 'Cancel in 1 click at /login. 14-day refund.' under it (tribunal CRM-install-param)."
- Added action (P0) **Remove the AI-slop demo step and the 8/8 framing**: 1) Delete website/vs/ublock-origin-lite.html:249 and the steps[3] entry at website/vs/ublock-origin-lite.html:269; renumber to 5 steps. 2) At website/vs/ublock-origin-lite.html:310 apply aiTells final vs__ublock-origin-lite-AT12 ("Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."); href unchanged. Both edits touch CL-P1-3 components (6-step demo, next-step cards): tribunal first.
- Pillar grades now: A C, B B, C C, D C, E D
