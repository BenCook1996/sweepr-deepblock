# /vs/adblock-plus: audit

**File:** `website/vs/adblock-plus.html`  
**Grade:** D  
**Pillars:** A C, B C, C C, D C, E C

**Why this grade:** Useful, specific explainer on Acceptable Ads and the AdBlock/ABP ownership link, but every rival price (~$4/mo, ~$40/yr) is unsourced and in a different currency from mine, and the page shows no test of ABP at all. Templated card/pill layout and 3 em-dashes. [Verifier: lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D]

**Summary:** Best-argued of the templated /vs pages, but it asks readers to trust unsourced US-dollar rival prices and offers no side-by-side evidence.

## AI tells and Swap Test failures (round-1 drafts)

### vs__adblock-plus-AT1 (Hedged/neutral)
- Location: `website/vs/adblock-plus.html:168` (hero lede)
- Before: "AdBlock Plus (developed by eyeo GmbH) remains one of the most installed browser extensions, but two long-running friction points drive users to switch: the Allow Acceptable Ads whitelist enabled by default, and the ABP Premium paywall (~$4/mo or ~$40/yr) required to block cookie banners and floating videos."
- Draft: "AdBlock Plus lets some ads through by default. Its Acceptable Ads setting is on when you install it. Blocking cookie pop-ups costs extra with ABP Premium ([price], checked [date] on [ABP pricing page link])."
- Status: draft

### vs__adblock-plus-AT2 (Feature-not-outcome, Swap Test fail)
- Location: `website/vs/adblock-plus.html:169` (hero sub)
- Before: "SWEEPR Deepblock v1.4.1 never sells paid ad whitelists and includes automated GDPR cookie rejection, 229 tracking parameter URL stripping, and Total Tab & RAM Tamer in a single £29.99/yr Pro plan covering 5 devices."
- Draft: "I never take money to let ads through. For £29.99 a year you get cookie pop-ups rejected for you, 229 tracking tags stripped from links, and idle tabs put to sleep after 10 minutes, on up to 5 devices."
- Status: draft

### vs__adblock-plus-AT3 (Em-dash)
- Location: `website/vs/adblock-plus.html:191` (Choose card bullet)
- Before: "You want zero paid ad whitelisting out of the box—no sponsor ads on Google Search or publishers."
- Draft: "You want no paid exceptions. No advertiser can pay me to show you ads."
- Status: draft

### vs__adblock-plus-AT4 (Em-dash)
- Location: `website/vs/adblock-plus.html:225` (Acceptable Ads explainer)
- Before: "SWEEPR Deepblock has no Acceptable Ads program at all—paid ad exemptions do not exist in our rule engine."
- Draft: "Sweepr DeepBlock has no Acceptable Ads scheme. My rules have no paid exceptions."
- Status: draft

### vs__adblock-plus-AT5 (Swap Test fail, Swap Test fail)
- Location: `website/vs/adblock-plus.html:252` (CTA band h2)
- Before: "Zero Acceptable Ads. Automated Cookie Reject Included."
- Draft: "No paid ad exceptions. Cookie pop-ups rejected for you."
- Status: draft

### vs__adblock-plus-AT6 (Em-dash)
- Location: `website/vs/adblock-plus.html:253` (CTA band body)
- Before: "Get clean Manifest V3 blocking, URL tracker stripping, and Total Tab & RAM Tamer for £29.99/yr—less than ABP Premium."
- Draft: "Ad blocking, link cleaning and idle-tab sleep for £29.99 a year. Compare that with ABP Premium at [price, checked date]."
- Status: draft

### vs__adblock-plus-AT7 (Hedged/neutral)
- Location: `website/vs/adblock-plus.html:208` (table cell (rival MV3 engine))
- Before: "MV3-migrated DNR filter engine; legacy filter overhead historically noted on multi-tab RAM"
- Draft: "MV3 rule engine. RAM not yet measured side by side (see /benchmarks)."
- Status: draft

### vs__adblock-plus-AT8 (Filler)
- Location: `website/vs/adblock-plus.html:241` (explainer h2)
- Before: "Why Do Users Switch Away From ABP on Chrome Manifest V3 YouTube?"
- Draft: "Why does YouTube break when you run ABP with a second blocker?"
- Status: draft

### vs__adblock-plus-AT9 (Feature-not-outcome)
- Location: `website/vs/adblock-plus.html:328` (demo step 1 desc)
- Before: "Install in Chrome or Edge with no credit card needed."
- Draft: "Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card."
- Status: draft

### vs__adblock-plus-AT10 (Filler)
- Location: `website/vs/adblock-plus.html:329` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft: "2. YouTube ads stopped before the video plays"
- Status: draft

### vs__adblock-plus-AT11 (Swap Test fail, Swap Test fail)
- Location: `website/vs/adblock-plus.html:330` (demo step 3 desc)
- Before: "The extension rejects tracking cookies across 160 frameworks."
- Draft: "Sweepr DeepBlock clicks Reject All on 160 named cookie pop-up systems, plus 5 generic ones, so you never tap through a banner."
- Status: draft

### vs__adblock-plus-AT12 (Hype adjective)
- Location: `website/vs/adblock-plus.html:331` (demo step 4 title + desc)
- Before: "4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results."
- Draft: "4. AI spam and fake shops flagged in search / Sweepr DeepBlock filters AI-written spam and warns you about fake shops in your results."
- Status: draft

### vs__adblock-plus-AT13 (Filler)
- Location: `website/vs/adblock-plus.html:333` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tags are removed automatically."
- Draft: "Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads."
- Status: draft

### vs__adblock-plus-AT14 (Hedged/neutral)
- Location: `website/vs/adblock-plus.html:372` (next-step card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from your browser store. No card needed for the 7-day Pro trial."
- Status: draft

### vs__adblock-plus-AT15 (Swap Test fail, Swap Test fail)
- Location: `website/vs/adblock-plus.html:366` (next-step card 1 title)
- Before: "Run 8/8 Adblock Test Lab →"
- Draft: "See what your current blocker lets through →"
- Status: draft


## Proof of work to add

- Dated screenshot of ABP's own Premium price on the ABP site (currency shown), placed in the Pricing row of #comparison-table with 'checked DD Mon 2026'.

- Side-by-side capture: google.com search for a commercial query with ABP (Acceptable Ads on) vs Sweepr DeepBlock, placed under the 'Why Is AdBlock Plus Still Showing...' h2.

- Run scripts/ram-benchmark-harness.mjs with --modes extended to ABP (load ABP unpacked) and publish medians in a 'Measured RAM' row; until then remove RAM from the meta description claim.


## Content and UX writing issues

- **Front-Load Information** (Needs Work): website/vs/adblock-plus.html:168. **Fix:** Open with the outcome: "AdBlock Plus lets some ads through by default." (see AT1 draft).

- **Use Plain, Everyday Language** (Needs Work): website/vs/adblock-plus.html:207 uses internal names (cookieAutoClose, youtubeAdShield, tracker_params.json, DNR). **Fix:** Replace internal identifiers in table cells with plain words: "Clicks Reject All on 160 named cookie pop-up systems" etc.; keep file names only on /benchmarks.

- **Eliminate Redundancy** (Fail): website/vs/adblock-plus.html:180 eyebrow 'Pick X when' repeats the h2 'Choose X if' directly below it; same at website/vs/adblock-plus.html:188. **Fix:** Delete both `div.text-xs.font-semibold` eyebrows inside the two 'Choose' cards.

- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written 'SWEEPR Deepblock' throughout website/vs/adblock-plus.html while the footer, sticky bar and demo say 'Sweepr DeepBlock'; body copy switches between 'we/our' and the sole-trader 'I'. **Fix:** Replace every visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' and every 'our rule engine'/'we block' with 'my rule engine'/'I block'. Leave title/h1 to the tribunal (registry).


## UX law issues

- **Information Scent** (Fail): website/vs/adblock-plus.html:330 shows /screenshots/devtools-network-blocked-real.png (a DevTools network panel) for the Cookies step and website/vs/adblock-plus.html:333 reuses the same image; /store-assets/slide-3-cookie-autoreject.png exists and is unused here. **Fix:** In the steps array set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'. For step 6 capture a real before/after of a link with ?utm_source=x&fbclid=y being cleaned (address bar crop) and save as /screenshots/param-strip-real.webp.

- **Visibility of System Status** (Needs Work): website/vs/adblock-plus.html:345: on step change only src/title/desc change; the img alt stays 'Sweepr DeepBlock popup...', #demoStepCounter has no aria-live and buttons have no aria-pressed. **Fix:** Add `alt` to each steps[] entry and set `img.alt = s.alt`; add aria-live="polite" to #demoStepCounter; set aria-pressed="true"/"false" on .demo-step-btn in the same loop that swaps className.

- **Serial Position Effect** (Fail): #interactiveDemo sits at website/vs/adblock-plus.html:302, after the related-links grid, so the only visual proof on the page is near the end. **Fix:** Move `#interactiveDemo` (and its script) to directly after `#comparison-table`, before the first explainer section.

- **Fogg Behavior Model** (Needs Work): Hero CTAs at website/vs/adblock-plus.html:171: three equal-weight buttons; the rival-specific reader (high motivation, BOFU) gets no line on the trial at the prompt itself, and the next-step 'Start 7-Day Trial' card at website/vs/adblock-plus.html:371 links to /download without the install param. **Fix:** Primary hero button: 'Add to my browser: 7 days free, no card' -> /download?install=1. Put a 1-line ability cue under it: 'Cancel in 1 click at /login. 14-day refund.' Demote the guide link to a text link.

- **Cognitive Bias** (Fail): Rival claims in the table at website/vs/adblock-plus.html:198 carry no source link and no check date; the header eyebrow says 'Verified November 2026' but nothing is cited. **Fix:** Add a final table row or `<tfoot>`: 'Sources: [rival pricing page], [rival store listing], checked DD Mon 2026 by Benjamin Cook.' Link each rival claim cell to its source with a superscript number.


## Responsive

- **desktop**: Lead paragraph and explainer text run past 90 characters per line (evidence: render/vs__adblock-plus.json desktop.longLinesOver90ch>0, maxLineCh 91). **Fix:** On `header .max-w-3xl` and `section .space-y-3` set `max-width: 68ch` (Tailwind `max-w-[68ch]`).

- **mobile**: Three- or four-column comparison table scrolls sideways inside its card; column headers wrap to 3 lines ("SWEEPR DEEPBLOCK V1.4.1") (evidence: screenshots/vs__total-adblock.mobile.fold.jpg (same template); render fontUnder14 > 30). **Fix:** Below 640px render each `tbody tr` as a card: `@media (max-width:639px){#comparison-table thead{display:none}#comparison-table tr{display:block;padding:12px 16px}#comparison-table td{display:block;padding:2px 0}#comparison-table td:first-child{font-weight:700}#comparison-table td:not(:first-child)::before{content:attr(data-label)": ";font-weight:600}}` and add data-label to each td.

- **mobile**: Small text: badges and card labels at 11px (evidence: render/vs__adblock-plus.json mobile.fontUnder12 / fontUnder14). **Fix:** Change `text-[11px]` badges to `text-xs` (12px) and table body `text-sm` to `text-[15px]` on mobile.


## Privacy and pricing trust

- Page claims or implies no browsing data leaves the browser, but the site tags every /vs/ reader into a retargeting audience (evidence: website/nav.js:488-499 (retargeting_audience_hit fires with audience_segment "Competitor_VS_Readers" and page_path on every /vs/ page for visitors without a licence key)). **Fix:** Either stop firing retargeting_audience_hit on /vs/ and /tools/ pages, or add one plain line in the footer: 'This site counts page visits with first-party analytics. The extension itself sends no browsing history.' Log the change to CRM-event-retargeting_audience_hit.

- Rival prices shown in USD (~$4/mo, ~$40/yr) beside my GBP £29.99, then "less than ABP Premium" asserted (evidence: website/vs/adblock-plus.html:168, website/vs/adblock-plus.html:253). **Fix:** Show ABP Premium in GBP from the ABP UK checkout with a check date, or drop the "less than" comparison.

- "£1.99 1st-mo intro" placed in the annual price cell; the £1.99 offer belongs to the monthly plan (£1.99 first month then £4.99/mo) (evidence: website/vs/adblock-plus.html:211). **Fix:** Cell: "7-day Pro trial, no card. Then £29.99/yr, or £1.99 first month then £4.99/mo. 5 devices."


## SaaS lifecycle

- **Discovery**: Reader arrives comparing AdBlock Plus; no falsifiable proof (dated rival screenshot, side-by-side test run) is shown before the install ask (evidence: website/vs/adblock-plus.html has no <img> of AdBlock Plus at all). **Fix:** Add one dated screenshot pair: the same page loaded with AdBlock Plus and with Sweepr DeepBlock, captioned with browser, version and date.


## Technical and SEO

- og:image is not page-specific: /og/ slug falls back to a hashed pick from 8 store assets (evidence: server.js:3383-3405 (/og/<slug>.png has no static file in website/og/, so the server picks one of 8 store assets by slug hash and only appends a tEXt chunk)). **Fix:** Render a real 1200x630 PNG per comparison (rival name + 3 table rows) into website/og/vs-adblock-plus.png so the static branch at server.js:3380 serves it.

- TechArticle dateModified is 2026-11-23 while the visible eyebrow says "Verified November 2026"; no rival-data date (evidence: website/vs/adblock-plus.html:36). **Fix:** When rival facts are re-checked, update dateModified and show "Rival prices checked DD Mon 2026" next to the table.


## What to delete / cut

- Eyebrows 'Pick AdBlock Plus when' and 'Pick SWEEPR Deepblock when' (website/vs/adblock-plus.html:180): repeat the h2 underneath.

- Topic pill badges on each explainer h2 (`span.rounded-full` beside each h2, e.g. website/vs/adblock-plus.html:221): decoration that restates the heading.

- `hover:bg-emerald-50/30` row hover on the comparison table (website/vs/adblock-plus.html:206): implies rows are clickable when they are not.

- Third hero button 'Block Google Sponsored Ads' (website/vs/adblock-plus.html:174): off-intent for a comparison reader; it is already in the related grid.


## Registry conflicts (to tribunal)

- **CL-P1-3**: Move #interactiveDemo above the explainers and swap step 3/5/6 images and copy; keep demo_step_completed event name and payload. Why: The 6-step demo is a logged CRM change; position and images change, tracking does not.

- **CRM-event-retargeting_audience_hit**: Stop firing on /vs/* (or disclose it). Why: Fires on this page while the page promises no browsing history is logged.

- **CL-P1-6**: Replace hashed-pool og:image with a real per-page image at /og/vs-adblock-plus.png. Why: Changelog says unique og:image shipped; in practice it is a hashed store asset.

- **SEO-vs__adblock-plus**: Meta description mentions "RAM" with no RAM data on page; change to drop RAM until harness data exists. Why: Meta promises a comparison the page does not contain.


## Actions

- **P0** Fix the 6-step demo images, alt text and copy [website/vs/adblock-plus.html] (Pillar C, Information Scent; effort Low, impact Med): steps[2].img -> /store-assets/slide-3-cookie-autoreject.png; steps[4].img -> /store-assets/slide-5-ram-tamer-privacy.png; add alt per step and set img.alt in the click handler; replace the 5 step strings with the drafts in aiTells.

- **P1** Source and date every rival claim [website/vs/adblock-plus.html] (Pillar A, Cognitive Bias; effort Med, impact High): Add a sources tfoot with links to the rival's own pricing/store pages and a 'checked DD Mon 2026' date; re-check quarterly.

- **P1** One primary BOFU install prompt with ability cue [website/vs/adblock-plus.html] (Pillar D, Fogg Behavior Model; effort Low, impact High): Hero: single btn-go 'Add to my browser: 7 days free, no card' -> /download?install=1; secondary actions become text links; add 'Cancel in 1 click at /login. 14-day refund.' under it.

- **P2** Stack comparison table into cards under 640px [website/vs/adblock-plus.html] (Pillar E, Cognitive Load; effort Low, impact Med): Use the media query in the responsive section with data-label attributes.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### vs__adblock-plus-AT1 (hero lede, `website/vs/adblock-plus.html:168`)
- **Before:** AdBlock Plus (developed by eyeo GmbH) remains one of the most installed browser extensions, but two long-running friction points drive users to switch: the Allow Acceptable Ads whitelist enabled by default, and the ABP Premium paywall (~$4/mo or ~$40/yr) required to block cookie banners and floating videos.
- **Final:** AdBlock Plus lets some ads through by default: Acceptable Ads is on when you install it. Blocking cookie pop-ups needs ABP Premium, a paid add-on (see ABP's own pricing page).
- **Iteration note:** R1 removed unfilled rival-price placeholders and pointed to ABP's own pricing page; R2 approved.

### vs__adblock-plus-AT2 (hero sub, `website/vs/adblock-plus.html:169`)
- **Before:** SWEEPR Deepblock v1.4.1 never sells paid ad whitelists and includes automated GDPR cookie rejection, 229 tracking parameter URL stripping, and Total Tab & RAM Tamer in a single £29.99/yr Pro plan covering 5 devices.
- **Final:** I never take money to let ads through. For £29.99 a year you get cookie pop-ups rejected for you, 229 tracking tags stripped from links, and idle tabs put to sleep after 10 minutes, on up to 5 devices.
- **Iteration note:** R1 approved: replaced 'Total Tab & RAM Tamer' jargon with what each feature does, numbers kept.

### vs__adblock-plus-AT3 (Choose card bullet, `website/vs/adblock-plus.html:191`)
- **Before:** You want zero paid ad whitelisting out of the box—no sponsor ads on Google Search or publishers.
- **Final:** You want no paid exceptions. No advertiser can pay me to show you ads.
- **Iteration note:** R1 approved: removed the em-dash and the unprovable 'no sponsor ads on Google Search' promise.

### vs__adblock-plus-AT4 (Acceptable Ads explainer, `website/vs/adblock-plus.html:225`)
- **Before:** SWEEPR Deepblock has no Acceptable Ads program at all—paid ad exemptions do not exist in our rule engine.
- **Final:** Sweepr DeepBlock has no Acceptable Ads scheme. My rules have no paid exceptions.
- **Iteration note:** R1 approved: removed the em-dash and 'rule engine' jargon.

### vs__adblock-plus-AT5 (CTA band h2, `website/vs/adblock-plus.html:252`)
- **Before:** Zero Acceptable Ads. Automated Cookie Reject Included.
- **Final:** No paid ad exceptions. Reject All clicked on 160 cookie systems.
- **Iteration note:** R1 fixed a swap-test fail by adding the 160 cookie systems; R2 approved.

### vs__adblock-plus-AT6 (CTA band body, `website/vs/adblock-plus.html:253`)
- **Before:** Get clean Manifest V3 blocking, URL tracker stripping, and Total Tab & RAM Tamer for £29.99/yr—less than ABP Premium.
- **Final:** Ad blocking, cookie pop-up rejection and idle-tab sleep for £29.99 a year, on 5 devices.
- **Iteration note:** R1 dropped the undated ABP Premium price comparison; R2 approved.

### vs__adblock-plus-AT7 (table cell (rival MV3 engine), `website/vs/adblock-plus.html:208`)
- **Before:** MV3-migrated DNR filter engine; legacy filter overhead historically noted on multi-tab RAM
- **Final:** MV3 rule engine. RAM not yet measured side by side (see /benchmarks).
- **Iteration note:** R1 approved: removed the unsourced RAM insinuation about ABP; states the gap honestly.

### vs__adblock-plus-AT8 (explainer h2, `website/vs/adblock-plus.html:241`)
- **Before:** Why Do Users Switch Away From ABP on Chrome Manifest V3 YouTube?
- **Final:** Why does YouTube break when you run ABP with a second blocker?
- **Iteration note:** R1 approved: refocused the h2 on the real cause (two blockers), not on ABP.

### vs__adblock-plus-AT9 (demo step 1 desc, `website/vs/adblock-plus.html:328`)
- **Before:** Install in Chrome or Edge with no credit card needed.
- **Final:** Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.
- **Iteration note:** R1 approved: replaced 'Install in Chrome or Edge' (2 of 5 live browsers) with the full live list and the no-card Pro trial.

### vs__adblock-plus-AT10 (demo step 2 title, `website/vs/adblock-plus.html:329`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube video ads muted and skipped / When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.
- **Iteration note:** R1 caught the false 'stopped before the video plays' (code mutes and skips); R2 approved the real mechanism, registry note moved out of the copy.

### vs__adblock-plus-AT11 (demo step 3 desc, `website/vs/adblock-plus.html:330`)
- **Before:** The extension rejects tracking cookies across 160 frameworks.
- **Final:** Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.
- **Iteration note:** R1 cut the 'never tap through a banner' absolute and separated 160 named systems from 5 generic matchers; R2 approved.

### vs__adblock-plus-AT12 (demo step 4 title + desc, `website/vs/adblock-plus.html:331`)
- **Before:** 4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results.
- **Final:** [DELETE] Step 4 sells AI-slop search filtering and fake-shop warnings, which v1.4.1 does not have. Remove the step, its button and image, and renumber to 5 steps.
- **Iteration note:** R1 rejected the AI-slop/fake-shop step as an invented feature (not in v1.4.1); R2 approved deleting the step.

### vs__adblock-plus-AT13 (demo step 6 desc, `website/vs/adblock-plus.html:333`)
- **Before:** Over 229 UTM and fbclid tags are removed automatically.
- **Final:** Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.
- **Iteration note:** R1 approved: cut the wrong 'Over 229', named two real tags and said when stripping happens (DNR redirect on navigation).

### vs__adblock-plus-AT14 (next-step card 2 body, `website/vs/adblock-plus.html:372`)
- **Before:** Install in 1 click with no credit card needed.
- **Final:** Add it from your browser store. No card needed. Pro features lock on day 8 unless you subscribe.
- **Iteration note:** R1 cut the repeated '7-day' and added the day-8 lock from BRIEF; R2 approved.

### vs__adblock-plus-AT15 (next-step card 1 title, `website/vs/adblock-plus.html:366`)
- **Before:** Run 8/8 Adblock Test Lab →
- **Final:** Run the 8-check Test Lab → / Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.
- **Iteration note:** R1 caught the Test Lab being sold as a fair test of rivals (checks 1 and 7 need Sweepr DeepBlock); R2 approved a label and body that disclose it.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D
- Added UX law issue (Cognitive Bias, Fail): website/vs/adblock-plus.html:366 Next Steps card "Run 8/8 Adblock Test Lab" invites a rival comparison on a test DeepBlock wins by construction: website/tools/test-lab.html:448 (and :598) only pass when document.documentElement.dataset.sweeprExtensionActive === '1', a flag only this extension sets, so any rival scores below 8/8. Fix: At website/vs/adblock-plus.html:366 apply aiTells final vs__adblock-plus-AT15: card title and body become "Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz." Keep href="/tools/test-lab". Use "8/8" again only after the extension-flag checks are removed from scoring (see tools__test-lab actions).
- Added privacy/pricing finding: False feature claim: demo step 4 sells AI-slop search filtering ("4. AI Search Slop Cleansed: Low-quality spam domains are stripped from Google results."), which v1.4.1 does not have. A reader comparing blockers is told about a feature they will not get. Evidence: website/vs/adblock-plus.html:311 (step button "4. AI Slop"), website/vs/adblock-plus.html:331 (steps[3] title/desc, slide-4-scam-shop-search.png); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the step-4 button at website/vs/adblock-plus.html:311 and the steps[3] object at website/vs/adblock-plus.html:331; renumber the remaining buttons "1."-"5." and set #demoStepCounter to "of 5". Do not reuse slide-4-scam-shop-search.png anywhere on the page.
- Added registry conflict `CRM-install-param`: New primary hero install button linking to /download?install=1 (replaces the current hero primary). Why: Adds an install-CTA link target carrying the registered ?install= funnel parameter; keep the parameter name.
- Added registry conflict `CL-P1-3`: 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/adblock-plus.html:331); Next Steps card 1 retitled per aiTells final vs__adblock-plus-AT15 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/adblock-plus.html:366), href unchanged. Why: Step 4 sells a feature v1.4.1 does not have; "8/8" cites a test only this extension can pass.
- Added registry conflict `CRM-event-demo_step_completed`: Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted. Why: Dashboards keyed on step 4-6 will shift by one.
- Added action (P0) **Remove the AI-slop demo step and the 8/8 framing**: 1) Delete website/vs/adblock-plus.html:311 and the steps[3] entry at website/vs/adblock-plus.html:331; renumber to 5 steps. 2) At website/vs/adblock-plus.html:366 apply aiTells final vs__adblock-plus-AT15 ("Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."); href unchanged. Both edits touch CL-P1-3 components (6-step demo, next-step cards): tribunal first.
- Pillar grades now: A C, B C, C C, D C, E D
