# /vs/total-adblock: audit

**File:** `website/vs/total-adblock.html`  
**Grade:** D  
**Pillars:** A D, B C, C C, D C, E D

**Why this grade:** The flagship comparison contradicts itself on the rival's price: the hero says 'starts at £19 and jumps near £99', the table says '£19 intro, then ~$99/yr', and /vs says '£1.99 intro -> ~$99/yr'; none is sourced or dated. The H1 promises 'Speed' and the 'RAM Proof' section shows only my own extension's memory, with no Total Adblock measurement.

**Summary:** Clean, short, first-person and the cancel guide is genuinely useful, but the core pricing claim is unsourced and inconsistent and the 'proof' compares nothing.

## AI tells and Swap Test failures (round-1 drafts)

### vs__total-adblock-AT1 (Hedged/neutral)
- Location: `website/vs/total-adblock.html:179` (hero lede)
- Before: "Sweepr DeepBlock gives you a 7-day free Pro trial with no credit card needed, then flat £29.99/yr pricing. Total Adblock often starts at £19 and jumps near £99 in Year 2."
- Draft: "Try Sweepr DeepBlock free for 7 days, no card. Then it is £29.99 a year, and it stays £29.99 when you renew. Total Adblock charged [£X] in year 1 and [£Y] at renewal when I checked on [date] ([link to screenshot])."
- Status: draft

### vs__total-adblock-AT2 (Hedged/neutral)
- Location: `website/vs/total-adblock.html:208` (table cell: rival price)
- Before: "£19 intro Year 1, then ~$99/yr in Year 2"
- Draft: "[£X] year 1, [£Y] year 2 (Total Adblock checkout, checked [date])"
- Status: draft

### vs__total-adblock-AT3 (Filler)
- Location: `website/vs/total-adblock.html:207` (table cell: my price)
- Before: "£29.99/yr flat (£1.99 first month intro option)"
- Draft: "£29.99 a year, same at renewal. Or £1.99 first month, then £4.99 a month."
- Status: draft

### vs__total-adblock-AT4 (Hedged/neutral)
- Location: `website/vs/total-adblock.html:203` (table cell: rival trial)
- Before: "7-day trial often limits popular top-15k domains"
- Draft: "[What the free tier blocks, quoted from Total Adblock's own FAQ, checked date]"
- Status: draft

### vs__total-adblock-AT5 (Hedged/neutral)
- Location: `website/vs/total-adblock.html:213` (table cell: rival cancel)
- Before: "Multi-step retention funnel or support request"
- Draft: "[Number] screens to cancel when I tested on [date] (see screenshots below)"
- Status: draft

### vs__total-adblock-AT6 (Swap Test fail, Swap Test fail)
- Location: `website/vs/total-adblock.html:226` (section h2)
- Before: "Verified Browser Screenshots"
- Draft: "What Sweepr DeepBlock looks like in Chrome"
- Status: draft

### vs__total-adblock-AT7 (Feature-not-outcome)
- Location: `website/vs/total-adblock.html:230` (screenshot caption)
- Before: "Chrome Task Manager shows Sweepr DeepBlock using 41,924K RAM."
- Draft: "The extension itself uses about 41 MB in Chrome Task Manager. I have not yet measured Total Adblock the same way."
- Status: draft

### vs__total-adblock-AT8 (Filler)
- Location: `website/vs/total-adblock.html:245` (demo h2)
- Before: "Walk Through Sweepr DeepBlock in 6 Steps"
- Draft: "What happens after you install, in 6 steps"
- Status: draft

### vs__total-adblock-AT9 (Filler)
- Location: `website/vs/total-adblock.html:335` (next-step card 3)
- Before: "See Flat Pricing → / Keep Year-2 renewals flat with 1-click cancel."
- Draft: "See all plans → / £29.99 a year, same price at renewal. Cancel in 1 click at /login."
- Status: draft

### vs__total-adblock-AT10 (Feature-not-outcome)
- Location: `website/vs/total-adblock.html:269` (demo step 1 desc)
- Before: "Install in Chrome or Edge with no card needed."
- Draft: "Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card."
- Status: draft

### vs__total-adblock-AT11 (Filler)
- Location: `website/vs/total-adblock.html:270` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft: "2. YouTube ads stopped before the video plays"
- Status: draft

### vs__total-adblock-AT12 (Swap Test fail, Swap Test fail)
- Location: `website/vs/total-adblock.html:271` (demo step 3 desc)
- Before: "The extension rejects tracking cookies across 160 frameworks."
- Draft: "Sweepr DeepBlock clicks Reject All on 160 named cookie pop-up systems, plus 5 generic ones, so you never tap through a banner."
- Status: draft

### vs__total-adblock-AT13 (Hype adjective)
- Location: `website/vs/total-adblock.html:272` (demo step 4 title + desc)
- Before: "4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results."
- Draft: "4. AI spam and fake shops flagged in search / Sweepr DeepBlock filters AI-written spam and warns you about fake shops in your results."
- Status: draft

### vs__total-adblock-AT14 (Filler)
- Location: `website/vs/total-adblock.html:274` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tags are removed automatically."
- Draft: "Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads."
- Status: draft

### vs__total-adblock-AT15 (Hedged/neutral)
- Location: `website/vs/total-adblock.html:331` (next-step card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from your browser store. No card needed for the 7-day Pro trial."
- Status: draft

### vs__total-adblock-AT16 (Swap Test fail, Swap Test fail)
- Location: `website/vs/total-adblock.html:325` (next-step card 1 title)
- Before: "Run 8/8 Adblock Test Lab →"
- Draft: "See what your current blocker lets through →"
- Status: draft


## Proof of work to add

- Dated screenshots of Total Adblock's checkout (year-1 price) and its renewal terms (year-2 price) in GBP, saved as /screenshots/total-adblock-pricing-YYYY-MM-DD.webp and placed in the Year 1 & Year 2 row. This single artifact settles the page's main claim.

- Screenshot sequence of the Total Adblock cancel flow (each screen numbered) under #cancel-total, so step 2 is evidence not assertion.

- Run scripts/ram-benchmark-harness.mjs with Total Adblock loaded as a third mode on the same 10 URLs, and put the medians in a new "Measured RAM, 10 tabs" table row; until then rename the "RAM Proof" jump link and remove "Speed" from the H1 (tribunal).


## Content and UX writing issues

- **Eliminate Redundancy** (Fail): website/vs/total-adblock.html:164 and website/vs/total-adblock.html:175: two different date badges in the first screen. **Fix:** Keep one: "Checked 4 Dec 2026 by Benjamin Cook" in the header; remove #glueStatusCard on this page (tribunal: CL-2026-12-04).

- **Front-Load Information** (Needs Work): website/vs/total-adblock.html:179. **Fix:** Lead with the renewal difference and its source (AT1).

- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): website/vs/total-adblock.html:208. **Fix:** Mixed currencies (£ in hero, $ in table) on one claim; use GBP throughout.


## UX law issues

- **Information Scent** (Fail): website/vs/total-adblock.html:271 shows /screenshots/devtools-network-blocked-real.png (a DevTools network panel) for the Cookies step and website/vs/total-adblock.html:274 reuses the same image; /store-assets/slide-3-cookie-autoreject.png exists and is unused here. **Fix:** In the steps array set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'. For step 6 capture a real before/after of a link with ?utm_source=x&fbclid=y being cleaned (address bar crop) and save as /screenshots/param-strip-real.webp.

- **Visibility of System Status** (Needs Work): website/vs/total-adblock.html:286: on step change only src/title/desc change; the img alt stays 'Sweepr DeepBlock popup...', #demoStepCounter has no aria-live and buttons have no aria-pressed. **Fix:** Add `alt` to each steps[] entry and set `img.alt = s.alt`; add aria-live="polite" to #demoStepCounter; set aria-pressed="true"/"false" on .demo-step-btn in the same loop that swaps className.

- **Information Scent** (Fail): website/vs/total-adblock.html:183 jump link and H1 'Pricing & Speed' (website/vs/total-adblock.html:177): no speed or comparative RAM data on the page. **Fix:** Rename jump link to "Screenshots"; propose H1 "Sweepr DeepBlock vs Total Adblock: Price at Renewal and How to Cancel" (tribunal).

- **Fogg Behavior Model** (Fail): Mobile first screen (screenshots/vs__total-adblock.mobile.fold.jpg) shows two date cards and three 16px-tall text links; the only install prompt is the sticky 'Install Now' bar, which promises nothing about price or trial. **Fix:** Add under the hero lede: btn-go "Start 7-day free trial" -> /download?install=1 with micro line "No card. £29.99 a year after, same at renewal."

- **Fitts's Law** (Fail): render/vs__total-adblock.json mobile.tapUnder24 = 9: 'Jump to Table 82x16', 'RAM Proof 63x16', 'How to Cancel Total Adblock 168x16'. **Fix:** Give `header .flex.flex-wrap.gap-3 a` `display:inline-flex; min-height:44px; align-items:center; padding:0 8px`.

- **Cognitive Bias** (Fail): website/vs/total-adblock.html:208. **Fix:** Anchoring on an unsourced competitor price reads as manipulation; source it or remove it.


## Responsive

- **mobile**: Comparison table header "SWEEPR DEEPBLOCK V1.4.1" wraps to 3 lines; cells cramped at 390px (evidence: screenshots/vs__total-adblock.mobile.fold.jpg). **Fix:** Use the stacked-card media query (see vs pages) on `#compare-table`.

- **desktop**: Screenshot images served larger than displayed (evidence: render/vs__total-adblock.json desktop.imgOversized = 3). **Fix:** Add `sizes="(min-width:768px) 300px, 100vw"` and a 600w srcset variant for the three #proof images.

- **mobile**: Jump links are 16px tall tap targets (evidence: render mobile.tapSamples). **Fix:** min-height:44px as in Fitts fix.


## Privacy and pricing trust

- Three different Total Adblock prices across the site: "£19 ... near £99" (hero), "£19 intro, then ~$99/yr" (table), "£1.99 intro -> ~$99/yr" (/vs), "£19 intro, spikes ~£99/yr" (/benchmarks) (evidence: website/vs/total-adblock.html:179; website/vs/total-adblock.html:208; website/vs/index.html:186; website/benchmarks.html:295). **Fix:** One sourced, dated figure in GBP, stored once (e.g. in the pricing JSON the server already uses) and reused on all four pages.

- "£29.99/yr flat (£1.99 first month intro option)" merges the annual and monthly plans (evidence: website/vs/total-adblock.html:207). **Fix:** AT3 draft.

- Retargeting segment fires on this page (evidence: website/nav.js:488-499 (retargeting_audience_hit fires with audience_segment "Competitor_VS_Readers" and page_path on every /vs/ page for visitors without a licence key)). **Fix:** website/nav.js:488-499: delete the branch that sends retargeting_audience_hit for page_path starting "/vs/" and "/tools/" (audience_segment "Competitor_VS_Readers" / "TestLab_Runners_NoPurchase"). If the owner keeps it, add this line to the footer of /vs/* and /tools/*: "This site counts visits with first-party analytics and groups visitors who read comparison pages. The extension sends no browsing history." Tribunal: CRM-event-retargeting_audience_hit.


## SaaS lifecycle

- **Discovery**: The highest-intent page in the funnel (title targets switchers) rests on an unverifiable price claim (evidence: website/vs/total-adblock.html:179). **Fix:** Ship the dated pricing screenshot before any other change.

- **Retention/Renewal**: The page sells "1-click cancel" but links /login with rel=nofollow and no screenshot of the cancel button (evidence: website/vs/total-adblock.html:212). **Fix:** Add a cropped screenshot of the /login Cancel button beside the Total Adblock cancel steps; this is the page's strongest contrast.


## Technical and SEO

- Title uses clickbait suffix "[Just Updated]" (evidence: website/vs/total-adblock.html:7, :24, :29). **Fix:** Title: "Sweepr DeepBlock vs Total Adblock: Renewal Price and How to Cancel" (tribunal SEO-vs__total-adblock).

- og:image is a generic marquee promo, not the comparison (evidence: website/vs/total-adblock.html:26). **Fix:** Create /og/vs-total-adblock.png showing the price-at-renewal row.


## What to delete / cut

- #glueStatusCard (website/vs/total-adblock.html:162): duplicates the 'Updated 3 December 2026' badge two lines below and pushes the H1 below the fold on mobile.

- 'Chrome Task Manager shows ... 41,924K' proof card (website/vs/total-adblock.html:229) from a section labelled RAM Proof: it measures only my extension, so it proves nothing against Total Adblock. Keep it on /benchmarks.


## Registry conflicts (to tribunal)

- **SEO-vs__total-adblock**: H1 "Pricing & Speed" -> "Renewal Price and How to Cancel"; title drop "[Just Updated]". Why: No speed data on page; bracket bait erodes trust.

- **CL-P1-4**: Rewrite hero lede and table cells (already rewritten once to FKGL 8.5 / I voice). Why: Sourcing fix, not a voice change; keep FKGL and first person.

- **CL-2026-12-04**: Remove #glueStatusCard on this page (or merge with the Updated badge). Why: Two date stamps in one screen.

- **CL-P1-3**: Fix demo images/copy; keep demo_step_completed. Why: Demo is a logged change.

- **CRM-event-retargeting_audience_hit**: Stop firing on /vs/*. Why: Contradicts the privacy pitch.


## Actions

- **P0** Source, date and unify the Total Adblock price [website/vs/total-adblock.html, website/vs/index.html, website/benchmarks.html] (Pillar A, Cognitive Bias; effort Low, impact High): Screenshot the Total Adblock checkout and renewal terms; replace all four price strings with the one GBP figure plus "checked DD Mon 2026" and a link to the screenshot.

- **P0** Fix demo images and copy [website/vs/total-adblock.html] (Pillar C, Information Scent; effort Low, impact Med): As in other vs pages (step 3/5 images, alt, copy).

- **P1** Measure Total Adblock RAM with the harness or drop "Speed" [website/vs/total-adblock.html, scripts/ram-benchmark-harness.mjs] (Pillar A, Information Scent; effort Med, impact High): Add a third --modes value that loads Total Adblock unpacked; publish medians; otherwise H1 change via tribunal.

- **P1** Add hero install prompt with trial cue [website/vs/total-adblock.html] (Pillar D, Fogg Behavior Model; effort Low, impact High): btn-go "Start 7-day free trial" -> /download?install=1 + "No card. £29.99 a year after, same at renewal."

- **P2** 44px jump links and stacked mobile table [website/vs/total-adblock.html] (Pillar E, Fitts's Law; effort Low, impact Med): CSS in responsive section.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### vs__total-adblock-AT1 (hero lede, `website/vs/total-adblock.html:179`)
- **Before:** Sweepr DeepBlock gives you a 7-day free Pro trial with no credit card needed, then flat £29.99/yr pricing. Total Adblock often starts at £19 and jumps near £99 in Year 2.
- **Final:** Try Sweepr DeepBlock free for 7 days, no card. Then it is £29.99 a year, and it stays £29.99 when you renew.
- **Iteration note:** R1 removed unfilled rival-price placeholders; R2 approved the provable half (our price, flat at renewal).

### vs__total-adblock-AT2 (table cell: rival price, `website/vs/total-adblock.html:208`)
- **Before:** £19 intro Year 1, then ~$99/yr in Year 2
- **Final:** Not checked yet
- **Iteration note:** R1 banned an undated rival price; R2 approved an honest 'Not checked yet'.

### vs__total-adblock-AT3 (table cell: my price, `website/vs/total-adblock.html:207`)
- **Before:** £29.99/yr flat (£1.99 first month intro option)
- **Final:** £29.99 a year, same at renewal. Or £1.99 first month, then £4.99 a month.
- **Iteration note:** R1 approved: spelled out the full monthly path (£1.99 then £4.99), which the before hid.

### vs__total-adblock-AT4 (table cell: rival trial, `website/vs/total-adblock.html:203`)
- **Before:** 7-day trial often limits popular top-15k domains
- **Final:** Not checked yet
- **Iteration note:** R1 banned an unsourced trial-limit claim; R2 approved 'Not checked yet'.

### vs__total-adblock-AT5 (table cell: rival cancel, `website/vs/total-adblock.html:213`)
- **Before:** Multi-step retention funnel or support request
- **Final:** Not tested yet
- **Iteration note:** R1 rejected a cancel-step count with no screenshots behind it; R2 approved 'Not tested yet'.

### vs__total-adblock-AT6 (section h2, `website/vs/total-adblock.html:226`)
- **Before:** Verified Browser Screenshots
- **Final:** What Sweepr DeepBlock looks like in Chrome
- **Iteration note:** R1 approved: cut 'Verified' and said what the screenshots show.

### vs__total-adblock-AT7 (screenshot caption, `website/vs/total-adblock.html:230`)
- **Before:** Chrome Task Manager shows Sweepr DeepBlock using 41,924K RAM.
- **Final:** This screenshot shows the extension's own process in Chrome Task Manager. I have not measured Total Adblock the same way yet.
- **Iteration note:** R1 and R2 caught a RAM figure that is not a canonical fact; R3 approved a caption that leaves the number to the screenshot.

### vs__total-adblock-AT8 (demo h2, `website/vs/total-adblock.html:245`)
- **Before:** Walk Through Sweepr DeepBlock in 6 Steps
- **Final:** What happens after you install, in 6 steps
- **Iteration note:** R1 approved: refocused the h2 on what happens after install.

### vs__total-adblock-AT9 (next-step card 3, `website/vs/total-adblock.html:335`)
- **Before:** See Flat Pricing → / Keep Year-2 renewals flat with 1-click cancel.
- **Final:** See all plans → / £29.99 a year, same price at renewal. Cancel in 1 click from your account.
- **Iteration note:** R1 swapped the raw /login path for words; R2 approved.

### vs__total-adblock-AT10 (demo step 1 desc, `website/vs/total-adblock.html:269`)
- **Before:** Install in Chrome or Edge with no card needed.
- **Final:** Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.
- **Iteration note:** R1 approved: replaced 'Install in Chrome or Edge' (2 of 5 live browsers) with the full live list and the no-card Pro trial.

### vs__total-adblock-AT11 (demo step 2 title, `website/vs/total-adblock.html:270`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube video ads muted and skipped / When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.
- **Iteration note:** R1 caught the false 'stopped before the video plays' (code mutes and skips); R2 approved the real mechanism, registry note moved out of the copy.

### vs__total-adblock-AT12 (demo step 3 desc, `website/vs/total-adblock.html:271`)
- **Before:** The extension rejects tracking cookies across 160 frameworks.
- **Final:** Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.
- **Iteration note:** R1 cut the 'never tap through a banner' absolute and separated 160 named systems from 5 generic matchers; R2 approved.

### vs__total-adblock-AT13 (demo step 4 title + desc, `website/vs/total-adblock.html:272`)
- **Before:** 4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results.
- **Final:** [DELETE] Step 4 sells AI-slop search filtering and fake-shop warnings, which v1.4.1 does not have. Remove the step, its button and image, and renumber to 5 steps.
- **Iteration note:** R1 rejected the AI-slop/fake-shop step as an invented feature (not in v1.4.1); R2 approved deleting the step.

### vs__total-adblock-AT14 (demo step 6 desc, `website/vs/total-adblock.html:274`)
- **Before:** Over 229 UTM and fbclid tags are removed automatically.
- **Final:** Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.
- **Iteration note:** R1 approved: cut the wrong 'Over 229', named two real tags and said when stripping happens (DNR redirect on navigation).

### vs__total-adblock-AT15 (next-step card 2 body, `website/vs/total-adblock.html:331`)
- **Before:** Install in 1 click with no credit card needed.
- **Final:** Add it from your browser store. No card needed. Pro features lock on day 8 unless you subscribe.
- **Iteration note:** R1 cut the repeated '7-day' and added the day-8 lock from BRIEF; R2 approved.

### vs__total-adblock-AT16 (next-step card 1 title, `website/vs/total-adblock.html:325`)
- **Before:** Run 8/8 Adblock Test Lab →
- **Final:** Run the 8-check Test Lab → / Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.
- **Iteration note:** R1 caught the Test Lab being sold as a fair test of rivals (checks 1 and 7 need Sweepr DeepBlock); R2 approved a label and body that disclose it.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Added UX law issue (Cognitive Bias, Fail): website/vs/total-adblock.html:325 Next Steps card "Run 8/8 Adblock Test Lab" invites a rival comparison on a test DeepBlock wins by construction: website/tools/test-lab.html:448 (and :598) only pass when document.documentElement.dataset.sweeprExtensionActive === '1', a flag only this extension sets, so any rival scores below 8/8. Fix: At website/vs/total-adblock.html:325 apply aiTells final vs__total-adblock-AT16: card title and body become "Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz." Keep href="/tools/test-lab". Use "8/8" again only after the extension-flag checks are removed from scoring (see tools__test-lab actions).
- Corrected privacyPricing[2] -> fix: "website/nav.js:488-499: delete the branch that sends retargeting_audience_hit for page_path starting "/vs/" and "/tools/" (audience_segment "Competitor_VS_Readers" / "TestLab_Runners_NoPurchase"). If the owner keeps it, add this line to the footer of /vs/* and /tools/*: "This site counts visits with first-party analytics and groups visitors who read comparison pages. The extension sends no browsing history." Tribunal: CRM-event-retargeting_audience_hit."
- Added privacy/pricing finding: False feature claim: demo step 4 sells AI-slop search filtering ("4. AI Search Slop Cleansed: Low-quality spam domains are stripped from Google results."), which v1.4.1 does not have. A reader comparing blockers is told about a feature they will not get. Evidence: website/vs/total-adblock.html:252 (step button "4. AI Slop"), website/vs/total-adblock.html:272 (steps[3] title/desc, slide-4-scam-shop-search.png); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the step-4 button at website/vs/total-adblock.html:252 and the steps[3] object at website/vs/total-adblock.html:272; renumber the remaining buttons "1."-"5." and set #demoStepCounter to "of 5". Do not reuse slide-4-scam-shop-search.png anywhere on the page.
- Added registry conflict `CRM-install-param`: New primary hero install button linking to /download?install=1 (replaces the current hero primary). Why: Adds an install-CTA link target carrying the registered ?install= funnel parameter; keep the parameter name.
- Added registry conflict `CL-P1-3`: 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/total-adblock.html:272); Next Steps card 1 retitled per aiTells final vs__total-adblock-AT16 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/total-adblock.html:325), href unchanged. Why: Step 4 sells a feature v1.4.1 does not have; "8/8" cites a test only this extension can pass.
- Added registry conflict `CRM-event-demo_step_completed`: Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted. Why: Dashboards keyed on step 4-6 will shift by one.
- Added action (P0) **Remove the AI-slop demo step and the 8/8 framing**: 1) Delete website/vs/total-adblock.html:252 and the steps[3] entry at website/vs/total-adblock.html:272; renumber to 5 steps. 2) At website/vs/total-adblock.html:325 apply aiTells final vs__total-adblock-AT16 ("Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."); href unchanged. Both edits touch CL-P1-3 components (6-step demo, next-step cards): tribunal first.
