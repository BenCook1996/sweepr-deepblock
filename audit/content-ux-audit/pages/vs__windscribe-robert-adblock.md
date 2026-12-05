# /vs/windscribe-robert-adblock: audit

**File:** `website/vs/windscribe-robert-adblock.html`  
**Grade:** D  
**Pillars:** A C, B C, C C, D C, E D

**Why this grade:** Clear, correct DNS-vs-browser mechanism and a sensible 'use both' stance. But it contradicts itself (R.O.B.E.R.T. is 'server-side' in the table yet 'drops domains before packets leave your machine' in the body), overclaims that Sweepr DeepBlock 'blocks' SSAI YouTube ads, lists Safari as live and carries 9 em-dashes. [Verifier: lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D]

**Summary:** The best mechanism explainer in the set, weakened by an internal contradiction and an SSAI overclaim.

## AI tells and Swap Test failures (round-1 drafts)

### vs__windscribe-robert-adblock-AT1 (Em-dash)
- Location: `website/vs/windscribe-robert-adblock.html:168` (hero lede)
- Before: "Windscribe's R.O.B.E.R.T. (like NextDNS or Pi-hole) is a server-side DNS sinkhole built into Windscribe VPN. It excels at blocking third-party ad, malware, and telemetry domains across every app on your operating system—and you can run it alongside one browser ad blocker without conflict."
- Draft: "R.O.B.E.R.T. blocks bad domains for every app while Windscribe VPN is on. It only sees domain names. Keep it, and add one browser blocker for what it cannot see."
- Status: draft

### vs__windscribe-robert-adblock-AT2 (Hype adjective)
- Location: `website/vs/windscribe-robert-adblock.html:169` (hero sub)
- Before: "SWEEPR Deepblock v1.4.1 handles that browser and DOM layer cleanly."
- Draft: "Sweepr DeepBlock works inside the page: it hides empty ad boxes, clicks Reject All on cookie pop-ups and strips tracking tags from links."
- Status: draft

### vs__windscribe-robert-adblock-AT3 (Hedged/neutral)
- Location: `website/vs/windscribe-robert-adblock.html:205` (table cell: YouTube SSAI)
- Before: "Blocks & hides (youtubeAdShield + DNR + surrogates)"
- Draft: "Blocks YouTube ads loaded as separate requests. Ads stitched into the video stream (SSAI) are harder; see my Test Lab notes."
- Status: draft

### vs__windscribe-robert-adblock-AT4 (Swap Test fail)
- Location: `website/vs/windscribe-robert-adblock.html:243` (explainer body)
- Before: "R.O.B.E.R.T. drops OS-level tracking domains before packets leave your machine, while SWEEPR Deepblock handles YouTube ads..."
- Draft: "R.O.B.E.R.T. refuses to look up tracking domains on Windscribe's servers. Sweepr DeepBlock handles YouTube ads, link tags, cookie pop-ups and idle tabs inside your browser."
- Status: draft

### vs__windscribe-robert-adblock-AT5 (Em-dash)
- Location: `website/vs/windscribe-robert-adblock.html:209` (table cell)
- Before: "Yes — DNS + 1 browser extension is the cleanest layered stack"
- Draft: "Yes. DNS filtering plus one browser blocker do not clash."
- Status: draft

### vs__windscribe-robert-adblock-AT6 (Swap Test fail, Swap Test fail)
- Location: `website/vs/windscribe-robert-adblock.html:250` (CTA band h2)
- Before: "Complete the Browser Layer Behind Windscribe R.O.B.E.R.T."
- Draft: "Keep R.O.B.E.R.T. on. Add the part DNS cannot do."
- Status: draft

### vs__windscribe-robert-adblock-AT7 (Swap Test fail)
- Location: `website/vs/windscribe-robert-adblock.html:208` (table cell)
- Before: "Browser only (Chrome, Edge, Firefox, Safari macOS & iOS, Brave, Opera; no-card 7-day full Pro trial)"
- Draft: "Browser only: Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review."
- Status: draft

### vs__windscribe-robert-adblock-AT8 (Feature-not-outcome)
- Location: `website/vs/windscribe-robert-adblock.html:306` (demo step 1 desc)
- Before: "Install in Chrome or Edge with no credit card needed."
- Draft: "Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card."
- Status: draft

### vs__windscribe-robert-adblock-AT9 (Filler)
- Location: `website/vs/windscribe-robert-adblock.html:307` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft: "2. YouTube ads stopped before the video plays"
- Status: draft

### vs__windscribe-robert-adblock-AT10 (Swap Test fail, Swap Test fail)
- Location: `website/vs/windscribe-robert-adblock.html:308` (demo step 3 desc)
- Before: "The extension rejects tracking cookies across 160 frameworks."
- Draft: "Sweepr DeepBlock clicks Reject All on 160 named cookie pop-up systems, plus 5 generic ones, so you never tap through a banner."
- Status: draft

### vs__windscribe-robert-adblock-AT11 (Hype adjective)
- Location: `website/vs/windscribe-robert-adblock.html:309` (demo step 4 title + desc)
- Before: "4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results."
- Draft: "4. AI spam and fake shops flagged in search / Sweepr DeepBlock filters AI-written spam and warns you about fake shops in your results."
- Status: draft

### vs__windscribe-robert-adblock-AT12 (Filler)
- Location: `website/vs/windscribe-robert-adblock.html:311` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tags are removed automatically."
- Draft: "Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads."
- Status: draft

### vs__windscribe-robert-adblock-AT13 (Hedged/neutral)
- Location: `website/vs/windscribe-robert-adblock.html:350` (next-step card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from your browser store. No card needed for the 7-day Pro trial."
- Status: draft

### vs__windscribe-robert-adblock-AT14 (Swap Test fail, Swap Test fail)
- Location: `website/vs/windscribe-robert-adblock.html:344` (next-step card 1 title)
- Before: "Run 8/8 Adblock Test Lab →"
- Draft: "See what your current blocker lets through →"
- Status: draft


## Proof of work to add

- DevTools Network capture of one YouTube watch page with Windscribe R.O.B.E.R.T. only vs with Sweepr DeepBlock: show which ad requests each stopped. Date it and note Chrome version.

- Screenshot of a cookie banner still showing with R.O.B.E.R.T. on, then auto-rejected with Sweepr DeepBlock.


## Content and UX writing issues

- **Front-Load Information** (Needs Work): website/vs/windscribe-robert-adblock.html:168. **Fix:** Lead with "Keep it, add one browser blocker" (AT1).

- **Eliminate Redundancy** (Fail): website/vs/windscribe-robert-adblock.html:180 eyebrow 'Pick X when' repeats the h2 'Choose X if' directly below it; same at website/vs/windscribe-robert-adblock.html:187. **Fix:** Delete both `div.text-xs.font-semibold` eyebrows inside the two 'Choose' cards.

- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written 'SWEEPR Deepblock' throughout website/vs/windscribe-robert-adblock.html while the footer, sticky bar and demo say 'Sweepr DeepBlock'; body copy switches between 'we/our' and the sole-trader 'I'. **Fix:** Replace every visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' and every 'our rule engine'/'we block' with 'my rule engine'/'I block'. Leave title/h1 to the tribunal (registry).


## UX law issues

- **Information Scent** (Fail): website/vs/windscribe-robert-adblock.html:308 shows /screenshots/devtools-network-blocked-real.png (a DevTools network panel) for the Cookies step and website/vs/windscribe-robert-adblock.html:311 reuses the same image; /store-assets/slide-3-cookie-autoreject.png exists and is unused here. **Fix:** In the steps array set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'. For step 6 capture a real before/after of a link with ?utm_source=x&fbclid=y being cleaned (address bar crop) and save as /screenshots/param-strip-real.webp.

- **Visibility of System Status** (Needs Work): website/vs/windscribe-robert-adblock.html:323: on step change only src/title/desc change; the img alt stays 'Sweepr DeepBlock popup...', #demoStepCounter has no aria-live and buttons have no aria-pressed. **Fix:** Add `alt` to each steps[] entry and set `img.alt = s.alt`; add aria-live="polite" to #demoStepCounter; set aria-pressed="true"/"false" on .demo-step-btn in the same loop that swaps className.

- **Serial Position Effect** (Fail): #interactiveDemo sits at website/vs/windscribe-robert-adblock.html:280, after the related-links grid, so the only visual proof on the page is near the end. **Fix:** Move `#interactiveDemo` (and its script) to directly after `#comparison-table`, before the first explainer section.

- **Fogg Behavior Model** (Needs Work): Hero CTAs at website/vs/windscribe-robert-adblock.html:171: three equal-weight buttons; the rival-specific reader (high motivation, BOFU) gets no line on the trial at the prompt itself, and the next-step 'Start 7-Day Trial' card at website/vs/windscribe-robert-adblock.html:349 links to /download without the install param. **Fix:** Primary hero button: 'Add to my browser: 7 days free, no card' -> /download?install=1. Put a 1-line ability cue under it: 'Cancel in 1 click at /login. 14-day refund.' Demote the guide link to a text link.

- **Cognitive Bias** (Fail): Rival claims in the table at website/vs/windscribe-robert-adblock.html:196 carry no source link and no check date; the header eyebrow says 'Verified November 2026' but nothing is cited. **Fix:** Add a final table row or `<tfoot>`: 'Sources: [rival pricing page], [rival store listing], checked DD Mon 2026 by Benjamin Cook.' Link each rival claim cell to its source with a superscript number.

- **Mental Model** (Fail): website/vs/windscribe-robert-adblock.html:204 vs website/vs/windscribe-robert-adblock.html:243. **Fix:** Make both say server-side lookup refusal (AT4).


## Responsive

- **desktop**: Lead paragraph and explainer text run past 90 characters per line (evidence: render/vs__windscribe-robert-adblock.json desktop.longLinesOver90ch>0, maxLineCh 91). **Fix:** On `header .max-w-3xl` and `section .space-y-3` set `max-width: 68ch` (Tailwind `max-w-[68ch]`).

- **mobile**: Three- or four-column comparison table scrolls sideways inside its card; column headers wrap to 3 lines ("SWEEPR DEEPBLOCK V1.4.1") (evidence: screenshots/vs__total-adblock.mobile.fold.jpg (same template); render fontUnder14 > 30). **Fix:** Below 640px render each `tbody tr` as a card: `@media (max-width:639px){#comparison-table thead{display:none}#comparison-table tr{display:block;padding:12px 16px}#comparison-table td{display:block;padding:2px 0}#comparison-table td:first-child{font-weight:700}#comparison-table td:not(:first-child)::before{content:attr(data-label)": ";font-weight:600}}` and add data-label to each td.

- **mobile**: Small text: badges and card labels at 11px (evidence: render/vs__windscribe-robert-adblock.json mobile.fontUnder12 / fontUnder14). **Fix:** Change `text-[11px]` badges to `text-xs` (12px) and table body `text-sm` to `text-[15px]` on mobile.


## Privacy and pricing trust

- Page claims or implies no browsing data leaves the browser, but the site tags every /vs/ reader into a retargeting audience (evidence: website/nav.js:488-499 (retargeting_audience_hit fires with audience_segment "Competitor_VS_Readers" and page_path on every /vs/ page for visitors without a licence key)). **Fix:** Either stop firing retargeting_audience_hit on /vs/ and /tools/ pages, or add one plain line in the footer: 'This site counts page visits with first-party analytics. The extension itself sends no browsing history.' Log the change to CRM-event-retargeting_audience_hit.

- Safari listed as live (evidence: website/vs/windscribe-robert-adblock.html:208). **Fix:** Canonical list (AT7).


## SaaS lifecycle

- **Discovery**: Reader arrives comparing Windscribe R.O.B.E.R.T.; no falsifiable proof (dated rival screenshot, side-by-side test run) is shown before the install ask (evidence: website/vs/windscribe-robert-adblock.html has no <img> of Windscribe R.O.B.E.R.T. at all). **Fix:** Add one dated screenshot pair: the same page loaded with Windscribe R.O.B.E.R.T. and with Sweepr DeepBlock, captioned with browser, version and date.


## Technical and SEO

- og:image is not page-specific: /og/ slug falls back to a hashed pick from 8 store assets (evidence: server.js:3383-3405 (/og/<slug>.png has no static file in website/og/, so the server picks one of 8 store assets by slug hash and only appends a tEXt chunk)). **Fix:** Render a real 1200x630 PNG per comparison (rival name + 3 table rows) into website/og/vs-windscribe-robert-adblock.png so the static branch at server.js:3380 serves it.

- TechArticle dateModified is 2026-11-23 while the visible eyebrow says "Verified November 2026"; no rival-data date (evidence: website/vs/windscribe-robert-adblock.html:36). **Fix:** When rival facts are re-checked, update dateModified and show "Rival prices checked DD Mon 2026" next to the table.

- Meta, og and twitter descriptions contain an em-dash; JSON-LD repeats it (evidence: website/vs/windscribe-robert-adblock.html:15, :25, :30, :36). **Fix:** Replace "banners—and how" with "banners, and how" (registry: SEO-vs__windscribe-robert-adblock).


## What to delete / cut

- Eyebrows 'Pick Windscribe R.O.B.E.R.T. when' and 'Pick SWEEPR Deepblock when' (website/vs/windscribe-robert-adblock.html:180): repeat the h2 underneath.

- Topic pill badges on each explainer h2 (`span.rounded-full` beside each h2, e.g. website/vs/windscribe-robert-adblock.html:219): decoration that restates the heading.

- `hover:bg-emerald-50/30` row hover on the comparison table (website/vs/windscribe-robert-adblock.html:204): implies rows are clickable when they are not.


## Registry conflicts (to tribunal)

- **CL-P1-3**: Move #interactiveDemo above the explainers and swap step 3/5/6 images and copy; keep demo_step_completed event name and payload. Why: The 6-step demo is a logged CRM change; position and images change, tracking does not.

- **CRM-event-retargeting_audience_hit**: Stop firing on /vs/* (or disclose it). Why: Fires on this page while the page promises no browsing history is logged.

- **CL-P1-6**: Replace hashed-pool og:image with a real per-page image at /og/vs-windscribe-robert-adblock.png. Why: Changelog says unique og:image shipped; in practice it is a hashed store asset.

- **SEO-vs__windscribe-robert-adblock**: Remove em-dash from meta description (wording otherwise unchanged). Why: House style; zero keyword impact.

- **CL-notes-SOT**: Align browser list with canonical facts (Safari = in review). Why: Page contradicts the single source of truth.


## Actions

- **P0** Fix the server-side contradiction, SSAI overclaim and Safari claim [website/vs/windscribe-robert-adblock.html] (Pillar A, Mental Model; effort Low, impact High): Apply AT3, AT4, AT7 drafts.

- **P0** Fix the 6-step demo images, alt text and copy [website/vs/windscribe-robert-adblock.html] (Pillar C, Information Scent; effort Low, impact Med): steps[2].img -> /store-assets/slide-3-cookie-autoreject.png; steps[4].img -> /store-assets/slide-5-ram-tamer-privacy.png; add alt per step and set img.alt in the click handler; replace the 5 step strings with the drafts in aiTells.

- **P1** Source and date every rival claim [website/vs/windscribe-robert-adblock.html] (Pillar A, Cognitive Bias; effort Med, impact High): Add a sources tfoot with links to the rival's own pricing/store pages and a 'checked DD Mon 2026' date; re-check quarterly.

- **P1** One primary BOFU install prompt with ability cue [website/vs/windscribe-robert-adblock.html] (Pillar D, Fogg Behavior Model; effort Low, impact High): Hero: single btn-go 'Add to my browser: 7 days free, no card' -> /download?install=1; secondary actions become text links; add 'Cancel in 1 click at /login. 14-day refund.' under it.

- **P2** Stack comparison table into cards under 640px [website/vs/windscribe-robert-adblock.html] (Pillar E, Cognitive Load; effort Low, impact Med): Use the media query in the responsive section with data-label attributes.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### vs__windscribe-robert-adblock-AT1 (hero lede, `website/vs/windscribe-robert-adblock.html:168`)
- **Before:** Windscribe's R.O.B.E.R.T. (like NextDNS or Pi-hole) is a server-side DNS sinkhole built into Windscribe VPN. It excels at blocking third-party ad, malware, and telemetry domains across every app on your operating system—and you can run it alongside one browser ad blocker without conflict.
- **Final:** R.O.B.E.R.T. blocks bad domains for every app while Windscribe VPN is on. It only sees domain names. Keep it, and add one browser blocker for what it cannot see.
- **Iteration note:** R1 approved: removed the em-dash and 'excels'; kept the fair 'keep it' stance.

### vs__windscribe-robert-adblock-AT2 (hero sub, `website/vs/windscribe-robert-adblock.html:169`)
- **Before:** SWEEPR Deepblock v1.4.1 handles that browser and DOM layer cleanly.
- **Final:** Sweepr DeepBlock works in your browser: it hides empty ad boxes, clicks Reject All on 160 cookie pop-up systems and strips 229 tracking tags from links.
- **Iteration note:** R1 added the 160 and 229 counts to pass the swap test; R2 approved.

### vs__windscribe-robert-adblock-AT3 (table cell: YouTube SSAI, `website/vs/windscribe-robert-adblock.html:205`)
- **Before:** Blocks & hides (youtubeAdShield + DNR + surrogates)
- **Final:** Mutes and skips video ads when the YouTube player flags one, and hides feed ads. Not yet tested on ads stitched into the stream (SSAI).
- **Iteration note:** R1 replaced a wrong YouTube mechanism with mute-and-skip and an honest SSAI caveat; R2 approved.

### vs__windscribe-robert-adblock-AT4 (explainer body, `website/vs/windscribe-robert-adblock.html:243`)
- **Before:** R.O.B.E.R.T. drops OS-level tracking domains before packets leave your machine, while SWEEPR Deepblock handles YouTube ads...
- **Final:** R.O.B.E.R.T. refuses to look up tracking domains on Windscribe's servers. Sweepr DeepBlock handles YouTube ads, link tags, cookie pop-ups and idle tabs inside your browser.
- **Iteration note:** R1 approved: replaced 'before packets leave your machine' (wrong for server DNS) with the real mechanism.

### vs__windscribe-robert-adblock-AT5 (table cell, `website/vs/windscribe-robert-adblock.html:209`)
- **Before:** Yes — DNS + 1 browser extension is the cleanest layered stack
- **Final:** Yes. DNS filtering plus one browser blocker do not clash.
- **Iteration note:** R1 approved: removed the em-dash and 'cleanest' superlative.

### vs__windscribe-robert-adblock-AT6 (CTA band h2, `website/vs/windscribe-robert-adblock.html:250`)
- **Before:** Complete the Browser Layer Behind Windscribe R.O.B.E.R.T.
- **Final:** Keep R.O.B.E.R.T. on. Add cookie Reject All and YouTube ad skipping.
- **Iteration note:** R1 named the browser-only features in place of 'the part DNS cannot do'; R2 approved.

### vs__windscribe-robert-adblock-AT7 (table cell, `website/vs/windscribe-robert-adblock.html:208`)
- **Before:** Browser only (Chrome, Edge, Firefox, Safari macOS & iOS, Brave, Opera; no-card 7-day full Pro trial)
- **Final:** Browser only: Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review.
- **Iteration note:** R1 approved: removed the false live-Safari claim.

### vs__windscribe-robert-adblock-AT8 (demo step 1 desc, `website/vs/windscribe-robert-adblock.html:306`)
- **Before:** Install in Chrome or Edge with no credit card needed.
- **Final:** Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.
- **Iteration note:** R1 approved: replaced 'Install in Chrome or Edge' (2 of 5 live browsers) with the full live list and the no-card Pro trial.

### vs__windscribe-robert-adblock-AT9 (demo step 2 title, `website/vs/windscribe-robert-adblock.html:307`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube video ads muted and skipped / When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.
- **Iteration note:** R1 caught the false 'stopped before the video plays' (code mutes and skips); R2 approved the real mechanism, registry note moved out of the copy.

### vs__windscribe-robert-adblock-AT10 (demo step 3 desc, `website/vs/windscribe-robert-adblock.html:308`)
- **Before:** The extension rejects tracking cookies across 160 frameworks.
- **Final:** Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.
- **Iteration note:** R1 cut the 'never tap through a banner' absolute and separated 160 named systems from 5 generic matchers; R2 approved.

### vs__windscribe-robert-adblock-AT11 (demo step 4 title + desc, `website/vs/windscribe-robert-adblock.html:309`)
- **Before:** 4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results.
- **Final:** [DELETE] Step 4 sells AI-slop search filtering and fake-shop warnings, which v1.4.1 does not have. Remove the step, its button and image, and renumber to 5 steps.
- **Iteration note:** R1 rejected the AI-slop/fake-shop step as an invented feature (not in v1.4.1); R2 approved deleting the step.

### vs__windscribe-robert-adblock-AT12 (demo step 6 desc, `website/vs/windscribe-robert-adblock.html:311`)
- **Before:** Over 229 UTM and fbclid tags are removed automatically.
- **Final:** Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.
- **Iteration note:** R1 approved: cut the wrong 'Over 229', named two real tags and said when stripping happens (DNR redirect on navigation).

### vs__windscribe-robert-adblock-AT13 (next-step card 2 body, `website/vs/windscribe-robert-adblock.html:350`)
- **Before:** Install in 1 click with no credit card needed.
- **Final:** Add it from your browser store. No card needed. Pro features lock on day 8 unless you subscribe.
- **Iteration note:** R1 cut the repeated '7-day' and added the day-8 lock from BRIEF; R2 approved.

### vs__windscribe-robert-adblock-AT14 (next-step card 1 title, `website/vs/windscribe-robert-adblock.html:344`)
- **Before:** Run 8/8 Adblock Test Lab →
- **Final:** Run the 8-check Test Lab → / Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.
- **Iteration note:** R1 caught the Test Lab being sold as a fair test of rivals (checks 1 and 7 need Sweepr DeepBlock); R2 approved a label and body that disclose it.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D
- Added UX law issue (Cognitive Bias, Fail): website/vs/windscribe-robert-adblock.html:344 Next Steps card "Run 8/8 Adblock Test Lab" invites a rival comparison on a test DeepBlock wins by construction: website/tools/test-lab.html:448 (and :598) only pass when document.documentElement.dataset.sweeprExtensionActive === '1', a flag only this extension sets, so any rival scores below 8/8. Fix: At website/vs/windscribe-robert-adblock.html:344 apply aiTells final vs__windscribe-robert-adblock-AT14: card title and body become "Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz." Keep href="/tools/test-lab". Use "8/8" again only after the extension-flag checks are removed from scoring (see tools__test-lab actions).
- Added privacy/pricing finding: False feature claim: demo step 4 sells AI-slop search filtering ("4. AI Search Slop Cleansed: Low-quality spam domains are stripped from Google results."), which v1.4.1 does not have. A reader comparing blockers is told about a feature they will not get. Evidence: website/vs/windscribe-robert-adblock.html:289 (step button "4. AI Slop"), website/vs/windscribe-robert-adblock.html:309 (steps[3] title/desc, slide-4-scam-shop-search.png); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the step-4 button at website/vs/windscribe-robert-adblock.html:289 and the steps[3] object at website/vs/windscribe-robert-adblock.html:309; renumber the remaining buttons "1."-"5." and set #demoStepCounter to "of 5". Do not reuse slide-4-scam-shop-search.png anywhere on the page.
- Added registry conflict `CRM-install-param`: New primary hero install button linking to /download?install=1 (replaces the current hero primary). Why: Adds an install-CTA link target carrying the registered ?install= funnel parameter; keep the parameter name.
- Added registry conflict `CL-P1-3`: 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/windscribe-robert-adblock.html:309); Next Steps card 1 retitled per aiTells final vs__windscribe-robert-adblock-AT14 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/windscribe-robert-adblock.html:344), href unchanged. Why: Step 4 sells a feature v1.4.1 does not have; "8/8" cites a test only this extension can pass.
- Added registry conflict `CRM-event-demo_step_completed`: Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted. Why: Dashboards keyed on step 4-6 will shift by one.
- Added action (P0) **Remove the AI-slop demo step and the 8/8 framing**: 1) Delete website/vs/windscribe-robert-adblock.html:289 and the steps[3] entry at website/vs/windscribe-robert-adblock.html:309; renumber to 5 steps. 2) At website/vs/windscribe-robert-adblock.html:344 apply aiTells final vs__windscribe-robert-adblock-AT14 ("Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."); href unchanged. Both edits touch CL-P1-3 components (6-step demo, next-step cards): tribunal first.
