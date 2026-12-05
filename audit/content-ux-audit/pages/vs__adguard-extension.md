# /vs/adguard-extension: audit

**File:** `website/vs/adguard-extension.html`  
**Grade:** D  
**Pillars:** A C, B C, C C, D C, E C

**Why this grade:** Fair separation of AdGuard's free MV3 extension from its paid desktop app and an honest 'both stay in the sandbox' line, but the page drifts into an off-topic Avast section, uses unsourced rival claims and never shows either product running. [Verifier: lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D]

**Summary:** Honest framing undercut by an unrelated Avast tangent, internal jargon and zero evidence.

## AI tells and Swap Test failures (round-1 drafts)

### vs__adguard-extension-AT1 (Filler)
- Location: `website/vs/adguard-extension.html:168` (hero lede)
- Before: "Comparing SWEEPR Deepblock to AdGuard requires separating two very different products: the free AdGuard Browser Extension (MV3)..."
- Draft: "AdGuard is two products. The free browser extension works inside your browser, like mine. The paid desktop app filters your whole computer by installing its own security certificate."
- Status: draft

### vs__adguard-extension-AT2 (Em-dash)
- Location: `website/vs/adguard-extension.html:169` (hero sub)
- Before: "SWEEPR Deepblock v1.4.1 stays 100% sandboxed inside the browser—zero root TLS certificates and zero VPN socket conflicts—while adding OTA delta rules, automated GDPR cookie rejection with scroll-lock repair, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock stays inside your browser. It installs no certificate, so it cannot clash with your VPN or work network. On top of blocking, it rejects cookie pop-ups and sleeps idle tabs."
- Status: draft

### vs__adguard-extension-AT3 (Hype adjective)
- Location: `website/vs/adguard-extension.html:192` (Choose card bullet)
- Before: "You want built-in Total Tab & RAM Tamer (Alt+Shift+Z) alongside ad, tracker, and cookie-banner automation in one lightweight extension."
- Draft: "You want idle tabs put to sleep after 10 minutes (or now, with Alt+Shift+Z) in the same extension that blocks ads and cookie pop-ups."
- Status: draft

### vs__adguard-extension-AT4 (Swap Test fail, Swap Test fail)
- Location: `website/vs/adguard-extension.html:252` (CTA band h2)
- Before: "Browser-Sandboxed MV3 Blocking Without Root Certificates"
- Draft: "Blocking that never touches your network settings"
- Status: draft

### vs__adguard-extension-AT5 (Feature-not-outcome)
- Location: `website/vs/adguard-extension.html:253` (CTA band body)
- Before: "Run 36,019 static DNR rules, OTA filter deltas, GDPR cookie rejection, and Total Tab & RAM Tamer cleanly alongside any VPN."
- Draft: "Keep your VPN on. Sweepr DeepBlock works inside the browser with 36,019 built-in rules plus 100 rules I can update between store releases."
- Status: draft

### vs__adguard-extension-AT6 (Filler)
- Location: `website/vs/adguard-extension.html:244` (Avast section)
- Before: "Users also ask whether switching to a security-suite fork like Avast Secure Browser ... carries historical privacy skepticism from Avast's Jumpshot data-brokerage controversy."
- Draft: "(Delete section. It is not about AdGuard. If kept, move to its own /vs page with a dated source link for the Jumpshot claim.)"
- Status: draft

### vs__adguard-extension-AT7 (Filler)
- Location: `website/vs/adguard-extension.html:220` (section pill)
- Before: "r/privacy Question"
- Draft: "(delete pill)"
- Status: draft

### vs__adguard-extension-AT8 (Feature-not-outcome)
- Location: `website/vs/adguard-extension.html:318` (demo step 1 desc)
- Before: "Install in Chrome or Edge with no credit card needed."
- Draft: "Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card."
- Status: draft

### vs__adguard-extension-AT9 (Filler)
- Location: `website/vs/adguard-extension.html:319` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft: "2. YouTube ads stopped before the video plays"
- Status: draft

### vs__adguard-extension-AT10 (Swap Test fail, Swap Test fail)
- Location: `website/vs/adguard-extension.html:320` (demo step 3 desc)
- Before: "The extension rejects tracking cookies across 160 frameworks."
- Draft: "Sweepr DeepBlock clicks Reject All on 160 named cookie pop-up systems, plus 5 generic ones, so you never tap through a banner."
- Status: draft

### vs__adguard-extension-AT11 (Hype adjective)
- Location: `website/vs/adguard-extension.html:321` (demo step 4 title + desc)
- Before: "4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results."
- Draft: "4. AI spam and fake shops flagged in search / Sweepr DeepBlock filters AI-written spam and warns you about fake shops in your results."
- Status: draft

### vs__adguard-extension-AT12 (Filler)
- Location: `website/vs/adguard-extension.html:323` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tags are removed automatically."
- Draft: "Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads."
- Status: draft

### vs__adguard-extension-AT13 (Hedged/neutral)
- Location: `website/vs/adguard-extension.html:362` (next-step card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from your browser store. No card needed for the 7-day Pro trial."
- Status: draft

### vs__adguard-extension-AT14 (Swap Test fail, Swap Test fail)
- Location: `website/vs/adguard-extension.html:356` (next-step card 1 title)
- Before: "Run 8/8 Adblock Test Lab →"
- Draft: "See what your current blocker lets through →"
- Status: draft


## Proof of work to add

- A short screen recording or 2 screenshots: corporate-VPN or Docker proxy error with a root-certificate filter vs normal browsing with Sweepr DeepBlock, placed under the root-certificate h2. If you cannot reproduce it, soften the claim to "can conflict, per AdGuard's own docs" with a link.

- Link AdGuard's own documentation page on HTTPS filtering and its Quick Fixes filter in the explainer paragraphs, with a check date.


## Content and UX writing issues

- **Practice Progressive Disclosure** (Fail): website/vs/adguard-extension.html:240. **Fix:** Remove the Avast section entirely from this page (see deleteList).

- **Use Plain, Everyday Language** (Fail): website/vs/adguard-extension.html:205: MITM, DNR, OTA delta, socket. **Fix:** Replace with "installs its own security certificate to read your web traffic" and "rules I can update without a store release".

- **Eliminate Redundancy** (Fail): website/vs/adguard-extension.html:180 eyebrow 'Pick X when' repeats the h2 'Choose X if' directly below it; same at website/vs/adguard-extension.html:188. **Fix:** Delete both `div.text-xs.font-semibold` eyebrows inside the two 'Choose' cards.

- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written 'SWEEPR Deepblock' throughout website/vs/adguard-extension.html while the footer, sticky bar and demo say 'Sweepr DeepBlock'; body copy switches between 'we/our' and the sole-trader 'I'. **Fix:** Replace every visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' and every 'our rule engine'/'we block' with 'my rule engine'/'I block'. Leave title/h1 to the tribunal (registry).


## UX law issues

- **Information Scent** (Fail): website/vs/adguard-extension.html:320 shows /screenshots/devtools-network-blocked-real.png (a DevTools network panel) for the Cookies step and website/vs/adguard-extension.html:323 reuses the same image; /store-assets/slide-3-cookie-autoreject.png exists and is unused here. **Fix:** In the steps array set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'. For step 6 capture a real before/after of a link with ?utm_source=x&fbclid=y being cleaned (address bar crop) and save as /screenshots/param-strip-real.webp.

- **Visibility of System Status** (Needs Work): website/vs/adguard-extension.html:335: on step change only src/title/desc change; the img alt stays 'Sweepr DeepBlock popup...', #demoStepCounter has no aria-live and buttons have no aria-pressed. **Fix:** Add `alt` to each steps[] entry and set `img.alt = s.alt`; add aria-live="polite" to #demoStepCounter; set aria-pressed="true"/"false" on .demo-step-btn in the same loop that swaps className.

- **Serial Position Effect** (Fail): #interactiveDemo sits at website/vs/adguard-extension.html:292, after the related-links grid, so the only visual proof on the page is near the end. **Fix:** Move `#interactiveDemo` (and its script) to directly after `#comparison-table`, before the first explainer section.

- **Fogg Behavior Model** (Needs Work): Hero CTAs at website/vs/adguard-extension.html:171: three equal-weight buttons; the rival-specific reader (high motivation, BOFU) gets no line on the trial at the prompt itself, and the next-step 'Start 7-Day Trial' card at website/vs/adguard-extension.html:361 links to /download without the install param. **Fix:** Primary hero button: 'Add to my browser: 7 days free, no card' -> /download?install=1. Put a 1-line ability cue under it: 'Cancel in 1 click at /login. 14-day refund.' Demote the guide link to a text link.

- **Cognitive Bias** (Fail): Rival claims in the table at website/vs/adguard-extension.html:197 carry no source link and no check date; the header eyebrow says 'Verified November 2026' but nothing is cited. **Fix:** Add a final table row or `<tfoot>`: 'Sources: [rival pricing page], [rival store listing], checked DD Mon 2026 by Benjamin Cook.' Link each rival claim cell to its source with a superscript number.

- **Von Restorff Effect** (Fail): website/vs/adguard-extension.html:172: the green primary in the hero is the Test Lab, not install. **Fix:** Swap: Install is btn-go; Test Lab becomes a text link (and only after the Test Lab is made fair, see tools__test-lab).


## Responsive

- **desktop**: Lead paragraph and explainer text run past 90 characters per line (evidence: render/vs__adguard-extension.json desktop.longLinesOver90ch>0, maxLineCh 91). **Fix:** On `header .max-w-3xl` and `section .space-y-3` set `max-width: 68ch` (Tailwind `max-w-[68ch]`).

- **mobile**: Three- or four-column comparison table scrolls sideways inside its card; column headers wrap to 3 lines ("SWEEPR DEEPBLOCK V1.4.1") (evidence: screenshots/vs__total-adblock.mobile.fold.jpg (same template); render fontUnder14 > 30). **Fix:** Below 640px render each `tbody tr` as a card: `@media (max-width:639px){#comparison-table thead{display:none}#comparison-table tr{display:block;padding:12px 16px}#comparison-table td{display:block;padding:2px 0}#comparison-table td:first-child{font-weight:700}#comparison-table td:not(:first-child)::before{content:attr(data-label)": ";font-weight:600}}` and add data-label to each td.

- **mobile**: Small text: badges and card labels at 11px (evidence: render/vs__adguard-extension.json mobile.fontUnder12 / fontUnder14). **Fix:** Change `text-[11px]` badges to `text-xs` (12px) and table body `text-sm` to `text-[15px]` on mobile.


## Privacy and pricing trust

- Page claims or implies no browsing data leaves the browser, but the site tags every /vs/ reader into a retargeting audience (evidence: website/nav.js:488-499 (retargeting_audience_hit fires with audience_segment "Competitor_VS_Readers" and page_path on every /vs/ page for visitors without a licence key)). **Fix:** Either stop firing retargeting_audience_hit on /vs/ and /tools/ pages, or add one plain line in the footer: 'This site counts page visits with first-party analytics. The extension itself sends no browsing history.' Log the change to CRM-event-retargeting_audience_hit.

- "Paid Personal or Family license" for AdGuard desktop has no price or date, while my price is exact (evidence: website/vs/adguard-extension.html:210). **Fix:** Add the AdGuard price from its site with a check date, or say "Paid (see adguard.com, checked DD Mon 2026)".


## SaaS lifecycle

- **Discovery**: Reader arrives comparing AdGuard; no falsifiable proof (dated rival screenshot, side-by-side test run) is shown before the install ask (evidence: website/vs/adguard-extension.html has no <img> of AdGuard at all). **Fix:** Add one dated screenshot pair: the same page loaded with AdGuard and with Sweepr DeepBlock, captioned with browser, version and date.


## Technical and SEO

- og:image is not page-specific: /og/ slug falls back to a hashed pick from 8 store assets (evidence: server.js:3383-3405 (/og/<slug>.png has no static file in website/og/, so the server picks one of 8 store assets by slug hash and only appends a tEXt chunk)). **Fix:** Render a real 1200x630 PNG per comparison (rival name + 3 table rows) into website/og/vs-adguard-extension.png so the static branch at server.js:3380 serves it.

- TechArticle dateModified is 2026-11-23 while the visible eyebrow says "Verified November 2026"; no rival-data date (evidence: website/vs/adguard-extension.html:36). **Fix:** When rival facts are re-checked, update dateModified and show "Rival prices checked DD Mon 2026" next to the table.


## What to delete / cut

- Eyebrows 'Pick AdGuard when' and 'Pick SWEEPR Deepblock when' (website/vs/adguard-extension.html:180): repeat the h2 underneath.

- Topic pill badges on each explainer h2 (`span.rounded-full` beside each h2, e.g. website/vs/adguard-extension.html:220): decoration that restates the heading.

- `hover:bg-emerald-50/30` row hover on the comparison table (website/vs/adguard-extension.html:205): implies rows are clickable when they are not.

- Whole 'What About Browser-Bundled Blockers Like Avast Secure Browser?' section (website/vs/adguard-extension.html:240): off-topic, unsourced allegation about a third company.


## Registry conflicts (to tribunal)

- **CL-P1-3**: Move #interactiveDemo above the explainers and swap step 3/5/6 images and copy; keep demo_step_completed event name and payload. Why: The 6-step demo is a logged CRM change; position and images change, tracking does not.

- **CRM-event-retargeting_audience_hit**: Stop firing on /vs/* (or disclose it). Why: Fires on this page while the page promises no browsing history is logged.

- **CL-P1-6**: Replace hashed-pool og:image with a real per-page image at /og/vs-adguard-extension.png. Why: Changelog says unique og:image shipped; in practice it is a hashed store asset.


## Actions

- **P0** Fix the 6-step demo images, alt text and copy [website/vs/adguard-extension.html] (Pillar C, Information Scent; effort Low, impact Med): steps[2].img -> /store-assets/slide-3-cookie-autoreject.png; steps[4].img -> /store-assets/slide-5-ram-tamer-privacy.png; add alt per step and set img.alt in the click handler; replace the 5 step strings with the drafts in aiTells.

- **P1** Source and date every rival claim [website/vs/adguard-extension.html] (Pillar A, Cognitive Bias; effort Med, impact High): Add a sources tfoot with links to the rival's own pricing/store pages and a 'checked DD Mon 2026' date; re-check quarterly.

- **P1** One primary BOFU install prompt with ability cue [website/vs/adguard-extension.html] (Pillar D, Fogg Behavior Model; effort Low, impact High): Hero: single btn-go 'Add to my browser: 7 days free, no card' -> /download?install=1; secondary actions become text links; add 'Cancel in 1 click at /login. 14-day refund.' under it.

- **P2** Stack comparison table into cards under 640px [website/vs/adguard-extension.html] (Pillar E, Cognitive Load; effort Low, impact Med): Use the media query in the responsive section with data-label attributes.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### vs__adguard-extension-AT1 (hero lede, `website/vs/adguard-extension.html:168`)
- **Before:** Comparing SWEEPR Deepblock to AdGuard requires separating two very different products: the free AdGuard Browser Extension (MV3)...
- **Final:** Two AdGuard products matter here. The free browser extension works inside your browser, like mine. The paid desktop app filters your whole computer by installing its own security certificate.
- **Iteration note:** R1 corrected 'AdGuard is two products' (it ships more); R2 approved.

### vs__adguard-extension-AT2 (hero sub, `website/vs/adguard-extension.html:169`)
- **Before:** SWEEPR Deepblock v1.4.1 stays 100% sandboxed inside the browser—zero root TLS certificates and zero VPN socket conflicts—while adding OTA delta rules, automated GDPR cookie rejection with scroll-lock repair, and Total Tab & RAM Tamer.
- **Final:** Like AdGuard's extension, Sweepr DeepBlock installs no certificate. The difference: it clicks Reject All on 160 cookie pop-up systems and sleeps idle tabs after 10 minutes.
- **Iteration note:** R1 caught a lead claim AdGuard's own extension shares and led with the real differences; R2 approved.

### vs__adguard-extension-AT3 (Choose card bullet, `website/vs/adguard-extension.html:192`)
- **Before:** You want built-in Total Tab & RAM Tamer (Alt+Shift+Z) alongside ad, tracker, and cookie-banner automation in one lightweight extension.
- **Final:** You want idle tabs put to sleep after 10 minutes (or now, with Alt+Shift+Z) in the same extension that blocks ads and cookie pop-ups.
- **Iteration note:** R1 approved: cut 'lightweight' and 'Total' jargon; named the 10-minute rule and the shortcut.

### vs__adguard-extension-AT4 (CTA band h2, `website/vs/adguard-extension.html:252`)
- **Before:** Browser-Sandboxed MV3 Blocking Without Root Certificates
- **Final:** No certificate, and your idle tabs sleep after 10 minutes
- **Iteration note:** R1 fixed a swap-test fail by naming tab sleep instead of 'no network changes'; R2 approved.

### vs__adguard-extension-AT5 (CTA band body, `website/vs/adguard-extension.html:253`)
- **Before:** Run 36,019 static DNR rules, OTA filter deltas, GDPR cookie rejection, and Total Tab & RAM Tamer cleanly alongside any VPN.
- **Final:** Keep your VPN on. Sweepr DeepBlock works inside the browser with 36,019 built-in rules plus 100 rules I can update between store releases.
- **Iteration note:** R1 approved: led with the VPN reassurance and kept the two canonical rule counts.

### vs__adguard-extension-AT6 (Avast section, `website/vs/adguard-extension.html:244`)
- **Before:** Users also ask whether switching to a security-suite fork like Avast Secure Browser ... carries historical privacy skepticism from Avast's Jumpshot data-brokerage controversy.
- **Final:** (Delete section. It is not about AdGuard. If kept, move to its own /vs page with a dated source link for the Jumpshot claim.)
- **Iteration note:** R1 approved: off-topic Avast section with an unsourced claim deleted.

### vs__adguard-extension-AT7 (section pill, `website/vs/adguard-extension.html:220`)
- **Before:** r/privacy Question
- **Final:** (delete pill)
- **Iteration note:** R1 approved: unlinked 'r/privacy Question' pill deleted.

### vs__adguard-extension-AT8 (demo step 1 desc, `website/vs/adguard-extension.html:318`)
- **Before:** Install in Chrome or Edge with no credit card needed.
- **Final:** Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.
- **Iteration note:** R1 approved: replaced 'Install in Chrome or Edge' (2 of 5 live browsers) with the full live list and the no-card Pro trial.

### vs__adguard-extension-AT9 (demo step 2 title, `website/vs/adguard-extension.html:319`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube video ads muted and skipped / When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.
- **Iteration note:** R1 caught the false 'stopped before the video plays' (code mutes and skips); R2 approved the real mechanism, registry note moved out of the copy.

### vs__adguard-extension-AT10 (demo step 3 desc, `website/vs/adguard-extension.html:320`)
- **Before:** The extension rejects tracking cookies across 160 frameworks.
- **Final:** Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.
- **Iteration note:** R1 cut the 'never tap through a banner' absolute and separated 160 named systems from 5 generic matchers; R2 approved.

### vs__adguard-extension-AT11 (demo step 4 title + desc, `website/vs/adguard-extension.html:321`)
- **Before:** 4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results.
- **Final:** [DELETE] Step 4 sells AI-slop search filtering and fake-shop warnings, which v1.4.1 does not have. Remove the step, its button and image, and renumber to 5 steps.
- **Iteration note:** R1 rejected the AI-slop/fake-shop step as an invented feature (not in v1.4.1); R2 approved deleting the step.

### vs__adguard-extension-AT12 (demo step 6 desc, `website/vs/adguard-extension.html:323`)
- **Before:** Over 229 UTM and fbclid tags are removed automatically.
- **Final:** Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.
- **Iteration note:** R1 approved: cut the wrong 'Over 229', named two real tags and said when stripping happens (DNR redirect on navigation).

### vs__adguard-extension-AT13 (next-step card 2 body, `website/vs/adguard-extension.html:362`)
- **Before:** Install in 1 click with no credit card needed.
- **Final:** Add it from your browser store. No card needed. Pro features lock on day 8 unless you subscribe.
- **Iteration note:** R1 cut the repeated '7-day' and added the day-8 lock from BRIEF; R2 approved.

### vs__adguard-extension-AT14 (next-step card 1 title, `website/vs/adguard-extension.html:356`)
- **Before:** Run 8/8 Adblock Test Lab →
- **Final:** Run the 8-check Test Lab → / Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.
- **Iteration note:** R1 caught the Test Lab being sold as a fair test of rivals (checks 1 and 7 need Sweepr DeepBlock); R2 approved a label and body that disclose it.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because demo step 4 sells AI-slop search filtering that v1.4.1 does not ship (trust-eroding false feature claim on a comparison page), the same defect that holds /vs, /vs/pie-adblock and /vs/total-adblock at D
- Added UX law issue (Cognitive Bias, Fail): website/vs/adguard-extension.html:356 Next Steps card "Run 8/8 Adblock Test Lab" invites a rival comparison on a test DeepBlock wins by construction: website/tools/test-lab.html:448 (and :598) only pass when document.documentElement.dataset.sweeprExtensionActive === '1', a flag only this extension sets, so any rival scores below 8/8. Fix: At website/vs/adguard-extension.html:356 apply aiTells final vs__adguard-extension-AT14: card title and body become "Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz." Keep href="/tools/test-lab". Use "8/8" again only after the extension-flag checks are removed from scoring (see tools__test-lab actions).
- Added privacy/pricing finding: False feature claim: demo step 4 sells AI-slop search filtering ("4. AI Search Slop Cleansed: Low-quality spam domains are stripped from Google results."), which v1.4.1 does not have. A reader comparing blockers is told about a feature they will not get. Evidence: website/vs/adguard-extension.html:301 (step button "4. AI Slop"), website/vs/adguard-extension.html:321 (steps[3] title/desc, slide-4-scam-shop-search.png); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the step-4 button at website/vs/adguard-extension.html:301 and the steps[3] object at website/vs/adguard-extension.html:321; renumber the remaining buttons "1."-"5." and set #demoStepCounter to "of 5". Do not reuse slide-4-scam-shop-search.png anywhere on the page.
- Added registry conflict `CRM-install-param`: New primary hero install button linking to /download?install=1 (replaces the current hero primary). Why: Adds an install-CTA link target carrying the registered ?install= funnel parameter; keep the parameter name.
- Added registry conflict `CL-P1-3`: 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/adguard-extension.html:321); Next Steps card 1 retitled per aiTells final vs__adguard-extension-AT14 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/adguard-extension.html:356), href unchanged. Why: Step 4 sells a feature v1.4.1 does not have; "8/8" cites a test only this extension can pass.
- Added registry conflict `CRM-event-demo_step_completed`: Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted. Why: Dashboards keyed on step 4-6 will shift by one.
- Added action (P0) **Remove the AI-slop demo step and the 8/8 framing**: 1) Delete website/vs/adguard-extension.html:301 and the steps[3] entry at website/vs/adguard-extension.html:321; renumber to 5 steps. 2) At website/vs/adguard-extension.html:356 apply aiTells final vs__adguard-extension-AT14 ("Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."); href unchanged. Both edits touch CL-P1-3 components (6-step demo, next-step cards): tribunal first.
- Pillar grades now: A C, B C, C C, D C, E D
