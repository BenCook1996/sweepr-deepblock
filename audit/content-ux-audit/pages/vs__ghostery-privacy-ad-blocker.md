# /vs/ghostery-privacy-ad-blocker: audit

**File:** `website/vs/ghostery-privacy-ad-blocker.html`  
**Grade:** D  
**Pillars:** A C, B C, C C, D C, E D

**Why this grade:** Admirably fair to Ghostery (calls it credible and safe), and the scroll-lock repair angle is a real differentiator. But Safari is listed as live, the 'zero browsing history logged' row sits on a page that tags readers for retargeting, and the scroll-repair claim is never shown. [Verifier: lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D]

**Summary:** Fair to the rival, specific on mechanism, but its one differentiator has no demo and it repeats the Safari error.

## AI tells and Swap Test failures (round-1 drafts)

### vs__ghostery-privacy-ad-blocker-AT1 (Em-dash)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:168` (hero lede)
- Before: "Older forum threads still criticize Ghostery for its pre-2017 Evidon (GhostRank) ad-analytics era ... and added Never-Consent—one of the better free GDPR cookie auto-rejectors available."
- Draft: "Ghostery was once owned by an ad-data firm. That ended years ago. Today it is open source and its free Never-Consent feature rejects many cookie pop-ups well."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT2 (Feature-not-outcome, Swap Test fail)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:169` (hero sub)
- Before: "SWEEPR Deepblock v1.4.1 (£29.99/yr Pro) differentiates on cookieAutoClose scroll-lock repair (restoring pages left unscrollable after dismissing banners), Total Tab & RAM Tamer, and 229 tracking parameter URL stripping."
- Draft: "Some sites freeze the page after a cookie pop-up closes. Sweepr DeepBlock unfreezes it. It also sleeps idle tabs and strips 229 tracking tags from links. £29.99 a year."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT3 (Em-dash)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:222` (explainer body)
- Before: "Yes—modern Ghostery is safe for everyday privacy use."
- Draft: "Yes. Today's Ghostery is safe for everyday use."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT4 (Swap Test fail, Swap Test fail)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:249` (CTA band h2)
- Before: "Scroll-Safe Cookie Rejection + Background Tab RAM Taming"
- Draft: "Cookie pop-ups rejected, and the page still scrolls"
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT5 (Swap Test fail)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:209` (table cell: Browsers)
- Before: "Chrome, Edge, Firefox (Desktop & Android), Safari (macOS & iOS), Brave, Opera"
- Draft: "Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT6 (Hedged/neutral)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:209` (table cell: rival browsers)
- Before: "Major desktop browsers (Chrome, Firefox, Edge, Opera)"
- Draft: "[List from ghostery.com download page, checked DD Mon 2026]"
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT7 (Feature-not-outcome)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:313` (demo step 1 desc)
- Before: "Install in Chrome or Edge with no credit card needed."
- Draft: "Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT8 (Filler)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:314` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft: "2. YouTube ads stopped before the video plays"
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT9 (Swap Test fail, Swap Test fail)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:315` (demo step 3 desc)
- Before: "The extension rejects tracking cookies across 160 frameworks."
- Draft: "Sweepr DeepBlock clicks Reject All on 160 named cookie pop-up systems, plus 5 generic ones, so you never tap through a banner."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT10 (Hype adjective)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:316` (demo step 4 title + desc)
- Before: "4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results."
- Draft: "4. AI spam and fake shops flagged in search / Sweepr DeepBlock filters AI-written spam and warns you about fake shops in your results."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT11 (Filler)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:318` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tags are removed automatically."
- Draft: "Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT12 (Hedged/neutral)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:357` (next-step card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from your browser store. No card needed for the 7-day Pro trial."
- Status: draft

### vs__ghostery-privacy-ad-blocker-AT13 (Swap Test fail, Swap Test fail)
- Location: `website/vs/ghostery-privacy-ad-blocker.html:351` (next-step card 1 title)
- Before: "Run 8/8 Adblock Test Lab →"
- Draft: "See what your current blocker lets through →"
- Status: draft


## Proof of work to add

- A 6-second before/after clip or two screenshots of one named site where a cookie banner leaves body{overflow:hidden} and Sweepr DeepBlock restores scroll; place it beside the "How Does Ghostery Never-Consent Compare" h2. This is the page's only real differentiator and it is unshown.

- Link Ghostery's GitHub licence file (MPL-2.0) and the 2018 open-source announcement with dates.


## Content and UX writing issues

- **Focus on User Outcomes, Not Features** (Needs Work): website/vs/ghostery-privacy-ad-blocker.html:169. **Fix:** Lead with the frozen-scroll problem the reader has seen (AT2 draft).

- **Eliminate Redundancy** (Fail): website/vs/ghostery-privacy-ad-blocker.html:180 eyebrow 'Pick X when' repeats the h2 'Choose X if' directly below it; same at website/vs/ghostery-privacy-ad-blocker.html:187. **Fix:** Delete both `div.text-xs.font-semibold` eyebrows inside the two 'Choose' cards.

- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written 'SWEEPR Deepblock' throughout website/vs/ghostery-privacy-ad-blocker.html while the footer, sticky bar and demo say 'Sweepr DeepBlock'; body copy switches between 'we/our' and the sole-trader 'I'. **Fix:** Replace every visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' and every 'our rule engine'/'we block' with 'my rule engine'/'I block'. Leave title/h1 to the tribunal (registry).


## UX law issues

- **Information Scent** (Fail): website/vs/ghostery-privacy-ad-blocker.html:315 shows /screenshots/devtools-network-blocked-real.png (a DevTools network panel) for the Cookies step and website/vs/ghostery-privacy-ad-blocker.html:318 reuses the same image; /store-assets/slide-3-cookie-autoreject.png exists and is unused here. **Fix:** In the steps array set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'. For step 6 capture a real before/after of a link with ?utm_source=x&fbclid=y being cleaned (address bar crop) and save as /screenshots/param-strip-real.webp.

- **Visibility of System Status** (Needs Work): website/vs/ghostery-privacy-ad-blocker.html:330: on step change only src/title/desc change; the img alt stays 'Sweepr DeepBlock popup...', #demoStepCounter has no aria-live and buttons have no aria-pressed. **Fix:** Add `alt` to each steps[] entry and set `img.alt = s.alt`; add aria-live="polite" to #demoStepCounter; set aria-pressed="true"/"false" on .demo-step-btn in the same loop that swaps className.

- **Serial Position Effect** (Fail): #interactiveDemo sits at website/vs/ghostery-privacy-ad-blocker.html:287, after the related-links grid, so the only visual proof on the page is near the end. **Fix:** Move `#interactiveDemo` (and its script) to directly after `#comparison-table`, before the first explainer section.

- **Fogg Behavior Model** (Needs Work): Hero CTAs at website/vs/ghostery-privacy-ad-blocker.html:171: three equal-weight buttons; the rival-specific reader (high motivation, BOFU) gets no line on the trial at the prompt itself, and the next-step 'Start 7-Day Trial' card at website/vs/ghostery-privacy-ad-blocker.html:356 links to /download without the install param. **Fix:** Primary hero button: 'Add to my browser: 7 days free, no card' -> /download?install=1. Put a 1-line ability cue under it: 'Cancel in 1 click at /login. 14-day refund.' Demote the guide link to a text link.

- **Cognitive Bias** (Fail): Rival claims in the table at website/vs/ghostery-privacy-ad-blocker.html:196 carry no source link and no check date; the header eyebrow says 'Verified November 2026' but nothing is cited. **Fix:** Add a final table row or `<tfoot>`: 'Sources: [rival pricing page], [rival store listing], checked DD Mon 2026 by Benjamin Cook.' Link each rival claim cell to its source with a superscript number.


## Responsive

- **desktop**: Lead paragraph and explainer text run past 90 characters per line (evidence: render/vs__ghostery-privacy-ad-blocker.json desktop.longLinesOver90ch>0, maxLineCh 91). **Fix:** On `header .max-w-3xl` and `section .space-y-3` set `max-width: 68ch` (Tailwind `max-w-[68ch]`).

- **mobile**: Three- or four-column comparison table scrolls sideways inside its card; column headers wrap to 3 lines ("SWEEPR DEEPBLOCK V1.4.1") (evidence: screenshots/vs__total-adblock.mobile.fold.jpg (same template); render fontUnder14 > 30). **Fix:** Below 640px render each `tbody tr` as a card: `@media (max-width:639px){#comparison-table thead{display:none}#comparison-table tr{display:block;padding:12px 16px}#comparison-table td{display:block;padding:2px 0}#comparison-table td:first-child{font-weight:700}#comparison-table td:not(:first-child)::before{content:attr(data-label)": ";font-weight:600}}` and add data-label to each td.

- **mobile**: Small text: badges and card labels at 11px (evidence: render/vs__ghostery-privacy-ad-blocker.json mobile.fontUnder12 / fontUnder14). **Fix:** Change `text-[11px]` badges to `text-xs` (12px) and table body `text-sm` to `text-[15px]` on mobile.


## Privacy and pricing trust

- Page claims or implies no browsing data leaves the browser, but the site tags every /vs/ reader into a retargeting audience (evidence: website/nav.js:488-499 (retargeting_audience_hit fires with audience_segment "Competitor_VS_Readers" and page_path on every /vs/ page for visitors without a licence key)). **Fix:** Either stop firing retargeting_audience_hit on /vs/ and /tools/ pages, or add one plain line in the footer: 'This site counts page visits with first-party analytics. The extension itself sends no browsing history.' Log the change to CRM-event-retargeting_audience_hit.

- Safari listed as live in my column (evidence: website/vs/ghostery-privacy-ad-blocker.html:209). **Fix:** Use the canonical list (AT5).

- "zero browsing history logged" in the ownership row, while the extension sends a persistent device_id with funnel telemetry (evidence: website/vs/ghostery-privacy-ad-blocker.html:205; extension/background.js:668-690). **Fix:** Keep "no browsing history" (URL keys are stripped at background.js:675) but add "a random install ID and feature events are sent; see /privacy".


## SaaS lifecycle

- **Discovery**: Reader arrives comparing Ghostery; no falsifiable proof (dated rival screenshot, side-by-side test run) is shown before the install ask (evidence: website/vs/ghostery-privacy-ad-blocker.html has no <img> of Ghostery at all). **Fix:** Add one dated screenshot pair: the same page loaded with Ghostery and with Sweepr DeepBlock, captioned with browser, version and date.


## Technical and SEO

- og:image is not page-specific: /og/ slug falls back to a hashed pick from 8 store assets (evidence: server.js:3383-3405 (/og/<slug>.png has no static file in website/og/, so the server picks one of 8 store assets by slug hash and only appends a tEXt chunk)). **Fix:** Render a real 1200x630 PNG per comparison (rival name + 3 table rows) into website/og/vs-ghostery-privacy-ad-blocker.png so the static branch at server.js:3380 serves it.

- TechArticle dateModified is 2026-11-23 while the visible eyebrow says "Verified November 2026"; no rival-data date (evidence: website/vs/ghostery-privacy-ad-blocker.html:36). **Fix:** When rival facts are re-checked, update dateModified and show "Rival prices checked DD Mon 2026" next to the table.


## What to delete / cut

- Eyebrows 'Pick Ghostery when' and 'Pick SWEEPR Deepblock when' (website/vs/ghostery-privacy-ad-blocker.html:180): repeat the h2 underneath.

- Topic pill badges on each explainer h2 (`span.rounded-full` beside each h2, e.g. website/vs/ghostery-privacy-ad-blocker.html:219): decoration that restates the heading.

- `hover:bg-emerald-50/30` row hover on the comparison table (website/vs/ghostery-privacy-ad-blocker.html:204): implies rows are clickable when they are not.


## Registry conflicts (to tribunal)

- **CL-P1-3**: Move #interactiveDemo above the explainers and swap step 3/5/6 images and copy; keep demo_step_completed event name and payload. Why: The 6-step demo is a logged CRM change; position and images change, tracking does not.

- **CRM-event-retargeting_audience_hit**: Stop firing on /vs/* (or disclose it). Why: Fires on this page while the page promises no browsing history is logged.

- **CL-P1-6**: Replace hashed-pool og:image with a real per-page image at /og/vs-ghostery-privacy-ad-blocker.png. Why: Changelog says unique og:image shipped; in practice it is a hashed store asset.

- **CL-notes-SOT**: Align browser list with canonical facts (Safari = in review). Why: Page contradicts the single source of truth.


## Actions

- **P0** Remove the false Safari availability claim [website/vs/ghostery-privacy-ad-blocker.html] (Pillar A, Cognitive Bias; effort Low, impact High): Edit the Browsers cell as in AT5.

- **P0** Fix the 6-step demo images, alt text and copy [website/vs/ghostery-privacy-ad-blocker.html] (Pillar C, Information Scent; effort Low, impact Med): steps[2].img -> /store-assets/slide-3-cookie-autoreject.png; steps[4].img -> /store-assets/slide-5-ram-tamer-privacy.png; add alt per step and set img.alt in the click handler; replace the 5 step strings with the drafts in aiTells.

- **P1** Source and date every rival claim [website/vs/ghostery-privacy-ad-blocker.html] (Pillar A, Cognitive Bias; effort Med, impact High): Add a sources tfoot with links to the rival's own pricing/store pages and a 'checked DD Mon 2026' date; re-check quarterly.

- **P1** One primary BOFU install prompt with ability cue [website/vs/ghostery-privacy-ad-blocker.html] (Pillar D, Fogg Behavior Model; effort Low, impact High): Hero: single btn-go 'Add to my browser: 7 days free, no card' -> /download?install=1; secondary actions become text links; add 'Cancel in 1 click at /login. 14-day refund.' under it.

- **P2** Stack comparison table into cards under 640px [website/vs/ghostery-privacy-ad-blocker.html] (Pillar E, Cognitive Load; effort Low, impact Med): Use the media query in the responsive section with data-label attributes.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### vs__ghostery-privacy-ad-blocker-AT1 (hero lede, `website/vs/ghostery-privacy-ad-blocker.html:168`)
- **Before:** Older forum threads still criticize Ghostery for its pre-2017 Evidon (GhostRank) ad-analytics era ... and added Never-Consent—one of the better free GDPR cookie auto-rejectors available.
- **Final:** Ghostery was owned by ad-data firm Evidon until 2017. Since 2018 its code has been open source (MPL 2.0), and its free Never-Consent feature rejects cookie pop-ups for you.
- **Iteration note:** R1 restored the 2017/2018 dates and cut 'well'; R2 approved.

### vs__ghostery-privacy-ad-blocker-AT2 (hero sub, `website/vs/ghostery-privacy-ad-blocker.html:169`)
- **Before:** SWEEPR Deepblock v1.4.1 (£29.99/yr Pro) differentiates on cookieAutoClose scroll-lock repair (restoring pages left unscrollable after dismissing banners), Total Tab & RAM Tamer, and 229 tracking parameter URL stripping.
- **Final:** Some sites stay frozen after a cookie pop-up closes. Sweepr DeepBlock removes the scroll lock they leave behind. It also sleeps idle tabs after 10 minutes and strips 229 tracking tags from links, for £29.99 a year.
- **Iteration note:** R1 named the scroll-lock mechanism and fixed the trailing price fragment; R2 approved.

### vs__ghostery-privacy-ad-blocker-AT3 (explainer body, `website/vs/ghostery-privacy-ad-blocker.html:222`)
- **Before:** Yes—modern Ghostery is safe for everyday privacy use.
- **Final:** Yes. Today's Ghostery is safe for everyday use.
- **Iteration note:** R1 approved: removed the em-dash.

### vs__ghostery-privacy-ad-blocker-AT4 (CTA band h2, `website/vs/ghostery-privacy-ad-blocker.html:249`)
- **Before:** Scroll-Safe Cookie Rejection + Background Tab RAM Taming
- **Final:** Cookie pop-ups rejected, and the page still scrolls
- **Iteration note:** R1 approved: turned a jargon h2 into the outcome only Sweepr DeepBlock claims here.

### vs__ghostery-privacy-ad-blocker-AT5 (table cell: Browsers, `website/vs/ghostery-privacy-ad-blocker.html:209`)
- **Before:** Chrome, Edge, Firefox (Desktop & Android), Safari (macOS & iOS), Brave, Opera
- **Final:** Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review.
- **Iteration note:** R1 approved: removed the false live-Safari claim; list now matches the 5 live browsers.

### vs__ghostery-privacy-ad-blocker-AT6 (table cell: rival browsers, `website/vs/ghostery-privacy-ad-blocker.html:209`)
- **Before:** Major desktop browsers (Chrome, Firefox, Edge, Opera)
- **Final:** See ghostery.com for the current list
- **Iteration note:** R1 rejected an unfilled placeholder; R2 approved a link to Ghostery's own list.

### vs__ghostery-privacy-ad-blocker-AT7 (demo step 1 desc, `website/vs/ghostery-privacy-ad-blocker.html:313`)
- **Before:** Install in Chrome or Edge with no credit card needed.
- **Final:** Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.
- **Iteration note:** R1 approved: replaced 'Install in Chrome or Edge' (2 of 5 live browsers) with the full live list and the no-card Pro trial.

### vs__ghostery-privacy-ad-blocker-AT8 (demo step 2 title, `website/vs/ghostery-privacy-ad-blocker.html:314`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube video ads muted and skipped / When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.
- **Iteration note:** R1 caught the false 'stopped before the video plays' (code mutes and skips); R2 approved the real mechanism, registry note moved out of the copy.

### vs__ghostery-privacy-ad-blocker-AT9 (demo step 3 desc, `website/vs/ghostery-privacy-ad-blocker.html:315`)
- **Before:** The extension rejects tracking cookies across 160 frameworks.
- **Final:** Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.
- **Iteration note:** R1 cut the 'never tap through a banner' absolute and separated 160 named systems from 5 generic matchers; R2 approved.

### vs__ghostery-privacy-ad-blocker-AT10 (demo step 4 title + desc, `website/vs/ghostery-privacy-ad-blocker.html:316`)
- **Before:** 4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results.
- **Final:** [DELETE] Step 4 sells AI-slop search filtering and fake-shop warnings, which v1.4.1 does not have. Remove the step, its button and image, and renumber to 5 steps.
- **Iteration note:** R1 rejected the AI-slop/fake-shop step as an invented feature (not in v1.4.1); R2 approved deleting the step.

### vs__ghostery-privacy-ad-blocker-AT11 (demo step 6 desc, `website/vs/ghostery-privacy-ad-blocker.html:318`)
- **Before:** Over 229 UTM and fbclid tags are removed automatically.
- **Final:** Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.
- **Iteration note:** R1 approved: cut the wrong 'Over 229', named two real tags and said when stripping happens (DNR redirect on navigation).

### vs__ghostery-privacy-ad-blocker-AT12 (next-step card 2 body, `website/vs/ghostery-privacy-ad-blocker.html:357`)
- **Before:** Install in 1 click with no credit card needed.
- **Final:** Add it from your browser store. No card needed. Pro features lock on day 8 unless you subscribe.
- **Iteration note:** R1 cut the repeated '7-day' and added the day-8 lock from BRIEF; R2 approved.

### vs__ghostery-privacy-ad-blocker-AT13 (next-step card 1 title, `website/vs/ghostery-privacy-ad-blocker.html:351`)
- **Before:** Run 8/8 Adblock Test Lab →
- **Final:** Run the 8-check Test Lab → / Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.
- **Iteration note:** R1 caught the Test Lab being sold as a fair test of rivals (checks 1 and 7 need Sweepr DeepBlock); R2 approved a label and body that disclose it.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D
- Added UX law issue (Cognitive Bias, Fail): website/vs/ghostery-privacy-ad-blocker.html:351 Next Steps card "Run 8/8 Adblock Test Lab" invites a rival comparison on a test DeepBlock wins by construction: website/tools/test-lab.html:448 (and :598) only pass when document.documentElement.dataset.sweeprExtensionActive === '1', a flag only this extension sets, so any rival scores below 8/8. Fix: At website/vs/ghostery-privacy-ad-blocker.html:351 apply aiTells final vs__ghostery-privacy-ad-blocker-AT13: card title and body become "Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz." Keep href="/tools/test-lab". Use "8/8" again only after the extension-flag checks are removed from scoring (see tools__test-lab actions).
- Added privacy/pricing finding: False feature claim: demo step 4 sells AI-slop search filtering ("4. AI Search Slop Cleansed: Low-quality spam domains are stripped from Google results."), which v1.4.1 does not have. A reader comparing blockers is told about a feature they will not get. Evidence: website/vs/ghostery-privacy-ad-blocker.html:296 (step button "4. AI Slop"), website/vs/ghostery-privacy-ad-blocker.html:316 (steps[3] title/desc, slide-4-scam-shop-search.png); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the step-4 button at website/vs/ghostery-privacy-ad-blocker.html:296 and the steps[3] object at website/vs/ghostery-privacy-ad-blocker.html:316; renumber the remaining buttons "1."-"5." and set #demoStepCounter to "of 5". Do not reuse slide-4-scam-shop-search.png anywhere on the page.
- Added registry conflict `CRM-install-param`: New primary hero install button linking to /download?install=1 (replaces the current hero primary). Why: Adds an install-CTA link target carrying the registered ?install= funnel parameter; keep the parameter name.
- Added registry conflict `CL-P1-3`: 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/ghostery-privacy-ad-blocker.html:316); Next Steps card 1 retitled per aiTells final vs__ghostery-privacy-ad-blocker-AT13 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/ghostery-privacy-ad-blocker.html:351), href unchanged. Why: Step 4 sells a feature v1.4.1 does not have; "8/8" cites a test only this extension can pass.
- Added registry conflict `CRM-event-demo_step_completed`: Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted. Why: Dashboards keyed on step 4-6 will shift by one.
- Added action (P0) **Remove the AI-slop demo step and the 8/8 framing**: 1) Delete website/vs/ghostery-privacy-ad-blocker.html:296 and the steps[3] entry at website/vs/ghostery-privacy-ad-blocker.html:316; renumber to 5 steps. 2) At website/vs/ghostery-privacy-ad-blocker.html:351 apply aiTells final vs__ghostery-privacy-ad-blocker-AT13 ("Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."); href unchanged. Both edits touch CL-P1-3 components (6-step demo, next-step cards): tribunal first.
