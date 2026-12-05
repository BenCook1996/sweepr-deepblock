# /vs/pie-adblock: audit

**File:** `website/vs/pie-adblock.html`  
**Grade:** D  
**Pillars:** A D, B C, C C, D C, E D

**Why this grade:** Names a private individual and links him to Honey 'affiliate-link practices' and 'open-source licensing disputes' with no source, on a page that monetises the comparison: a trust and legal risk. Its own 'Permissions Transparency' row omits identity and identity.email from my manifest, and Safari is listed as live.

**Summary:** The business-model argument is sound, but unsourced claims about a named founder and an incomplete permission list make this page trust-eroding.

## AI tells and Swap Test failures (round-1 drafts)

### vs__pie-adblock-AT1 (Filler)
- Location: `website/vs/pie-adblock.html:168` (hero lede)
- Before: "Searches around Pie Adblock almost always ask the same question: "Is Pie Adblock legit or a scam?" Pie Adblock (pie.org) was co-founded by Ryan Hudson (co-founder of the Honey browser extension acquired by PayPal)..."
- Draft: "Pie Adblock is free because advertisers and shops pay it. You can opt in to see paid ads and earn rewards. [Source: pie.org how-it-works page, checked DD Mon 2026]"
- Status: draft

### vs__pie-adblock-AT2 (Swap Test fail, Swap Test fail)
- Location: `website/vs/pie-adblock.html:169` (hero sub)
- Before: "SWEEPR Deepblock v1.4.1 uses the opposite incentive structure: a direct user-paid Pro subscription (£29.99/yr across 5 devices) with zero replacement ads, zero shopping-rewards networks, and zero browsing history logged."
- Draft: "I charge you instead: £29.99 a year for 5 devices. No ads swapped in, no shopping deals, and the extension never sends your browsing history."
- Status: draft

### vs__pie-adblock-AT3 (Em-dash)
- Location: `website/vs/pie-adblock.html:190` (Choose card bullet)
- Before: "You prefer paying a transparent £29.99/yr subscription so the product works solely for you—never an ad-rewards or shopping network."
- Draft: "You would rather pay £29.99 a year than be paid in ad rewards."
- Status: draft

### vs__pie-adblock-AT4 (Hedged/neutral)
- Location: `website/vs/pie-adblock.html:222` (explainer body)
- Before: "Community skepticism ... stems from three verifiable factors: aggressive paid YouTube ad campaigns ..., co-founder Ryan Hudson's history with Honey (whose affiliate-link practices faced widespread creator criticism), and open-source licensing disputes raised by adblock maintainers."
- Draft: "Reddit users raise three points: [1 linked source], [2 linked source], [3 linked source]. Judge them yourself. (Remove any point you cannot link to a dated public source.)"
- Status: draft

### vs__pie-adblock-AT5 (Hedged/neutral)
- Location: `website/vs/pie-adblock.html:232` (explainer body)
- Before: "you pay £29.99/yr (or £1.99 first-month intro) directly, and we block ads, trackers, and cookie banners without trying to monetize your shopping clicks."
- Draft: "You pay me £29.99 a year, or £1.99 for the first month then £4.99 a month. I block ads, trackers and cookie pop-ups. I earn nothing from your shopping."
- Status: draft

### vs__pie-adblock-AT6 (Em-dash)
- Location: `website/vs/pie-adblock.html:242` (permissions explainer)
- Before: "Both Pie Adblock and SWEEPR Deepblock request <all_urls> host permissions—which Chrome labels as "Read and change all your data on all websites.""
- Draft: "Both ask Chrome to "read and change all your data on all websites". Any blocker that hides ads or clicks cookie buttons on every site needs this."
- Status: draft

### vs__pie-adblock-AT7 (Swap Test fail, Swap Test fail)
- Location: `website/vs/pie-adblock.html:250` (CTA band h2)
- Before: "Direct Subscription Blocking. Zero Reward Ads. Zero History Logging."
- Draft: "You pay me, so I work for you"
- Status: draft

### vs__pie-adblock-AT8 (Swap Test fail)
- Location: `website/vs/pie-adblock.html:209` (table cell: Supported Browsers)
- Before: "Chrome, Edge, Firefox (Desktop & Android), Safari (macOS & iOS), Brave, Opera"
- Draft: "Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review."
- Status: draft

### vs__pie-adblock-AT9 (Feature-not-outcome)
- Location: `website/vs/pie-adblock.html:314` (demo step 1 desc)
- Before: "Install in Chrome or Edge with no credit card needed."
- Draft: "Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card."
- Status: draft

### vs__pie-adblock-AT10 (Filler)
- Location: `website/vs/pie-adblock.html:315` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft: "2. YouTube ads stopped before the video plays"
- Status: draft

### vs__pie-adblock-AT11 (Swap Test fail, Swap Test fail)
- Location: `website/vs/pie-adblock.html:316` (demo step 3 desc)
- Before: "The extension rejects tracking cookies across 160 frameworks."
- Draft: "Sweepr DeepBlock clicks Reject All on 160 named cookie pop-up systems, plus 5 generic ones, so you never tap through a banner."
- Status: draft

### vs__pie-adblock-AT12 (Hype adjective)
- Location: `website/vs/pie-adblock.html:317` (demo step 4 title + desc)
- Before: "4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results."
- Draft: "4. AI spam and fake shops flagged in search / Sweepr DeepBlock filters AI-written spam and warns you about fake shops in your results."
- Status: draft

### vs__pie-adblock-AT13 (Filler)
- Location: `website/vs/pie-adblock.html:319` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tags are removed automatically."
- Draft: "Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads."
- Status: draft

### vs__pie-adblock-AT14 (Hedged/neutral)
- Location: `website/vs/pie-adblock.html:358` (next-step card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from your browser store. No card needed for the 7-day Pro trial."
- Status: draft

### vs__pie-adblock-AT15 (Swap Test fail, Swap Test fail)
- Location: `website/vs/pie-adblock.html:352` (next-step card 1 title)
- Before: "Run 8/8 Adblock Test Lab →"
- Draft: "See what your current blocker lets through →"
- Status: draft


## Proof of work to add

- A full, honest permission table generated from extension/manifest.json (declarativeNetRequest, declarativeNetRequestWithHostAccess, storage, alarms, tabs, contextMenus, scripting, identity, identity.email, <all_urls>, optional clipboardRead), each with one plain sentence of why, placed in the Permissions Transparency row or linked from it.

- Footnoted, dated links for every claim about Pie and its founders (pie.org pages, press coverage); delete any claim without one.


## Content and UX writing issues

- **Provide Helpful Microcopy at Friction Points** (Fail): website/vs/pie-adblock.html:207. **Fix:** List every permission from extension/manifest.json with a reason; identity.email in particular needs "used only to sign you in to your licence" (or whatever its true use is).

- **Keep Voice Consistent, Adapt Tone to Context** (Fail): website/vs/pie-adblock.html:222. **Fix:** Comparing business models is fair; attacking a named founder is not. Keep the incentive argument, remove personal claims.

- **Eliminate Redundancy** (Fail): website/vs/pie-adblock.html:180 eyebrow 'Pick X when' repeats the h2 'Choose X if' directly below it; same at website/vs/pie-adblock.html:187. **Fix:** Delete both `div.text-xs.font-semibold` eyebrows inside the two 'Choose' cards.

- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand written 'SWEEPR Deepblock' throughout website/vs/pie-adblock.html while the footer, sticky bar and demo say 'Sweepr DeepBlock'; body copy switches between 'we/our' and the sole-trader 'I'. **Fix:** Replace every visible 'SWEEPR Deepblock' with 'Sweepr DeepBlock' and every 'our rule engine'/'we block' with 'my rule engine'/'I block'. Leave title/h1 to the tribunal (registry).


## UX law issues

- **Information Scent** (Fail): website/vs/pie-adblock.html:316 shows /screenshots/devtools-network-blocked-real.png (a DevTools network panel) for the Cookies step and website/vs/pie-adblock.html:319 reuses the same image; /store-assets/slide-3-cookie-autoreject.png exists and is unused here. **Fix:** In the steps array set step 3 img to '/store-assets/slide-3-cookie-autoreject.png' and step 5 to '/store-assets/slide-5-ram-tamer-privacy.png'. For step 6 capture a real before/after of a link with ?utm_source=x&fbclid=y being cleaned (address bar crop) and save as /screenshots/param-strip-real.webp.

- **Visibility of System Status** (Needs Work): website/vs/pie-adblock.html:331: on step change only src/title/desc change; the img alt stays 'Sweepr DeepBlock popup...', #demoStepCounter has no aria-live and buttons have no aria-pressed. **Fix:** Add `alt` to each steps[] entry and set `img.alt = s.alt`; add aria-live="polite" to #demoStepCounter; set aria-pressed="true"/"false" on .demo-step-btn in the same loop that swaps className.

- **Serial Position Effect** (Fail): #interactiveDemo sits at website/vs/pie-adblock.html:288, after the related-links grid, so the only visual proof on the page is near the end. **Fix:** Move `#interactiveDemo` (and its script) to directly after `#comparison-table`, before the first explainer section.

- **Fogg Behavior Model** (Needs Work): Hero CTAs at website/vs/pie-adblock.html:171: three equal-weight buttons; the rival-specific reader (high motivation, BOFU) gets no line on the trial at the prompt itself, and the next-step 'Start 7-Day Trial' card at website/vs/pie-adblock.html:357 links to /download without the install param. **Fix:** Primary hero button: 'Add to my browser: 7 days free, no card' -> /download?install=1. Put a 1-line ability cue under it: 'Cancel in 1 click at /login. 14-day refund.' Demote the guide link to a text link.

- **Cognitive Bias** (Fail): Rival claims in the table at website/vs/pie-adblock.html:196 carry no source link and no check date; the header eyebrow says 'Verified November 2026' but nothing is cited. **Fix:** Add a final table row or `<tfoot>`: 'Sources: [rival pricing page], [rival store listing], checked DD Mon 2026 by Benjamin Cook.' Link each rival claim cell to its source with a superscript number.


## Responsive

- **desktop**: Lead paragraph and explainer text run past 90 characters per line (evidence: render/vs__pie-adblock.json desktop.longLinesOver90ch>0, maxLineCh 91). **Fix:** On `header .max-w-3xl` and `section .space-y-3` set `max-width: 68ch` (Tailwind `max-w-[68ch]`).

- **mobile**: Three- or four-column comparison table scrolls sideways inside its card; column headers wrap to 3 lines ("SWEEPR DEEPBLOCK V1.4.1") (evidence: screenshots/vs__total-adblock.mobile.fold.jpg (same template); render fontUnder14 > 30). **Fix:** Below 640px render each `tbody tr` as a card: `@media (max-width:639px){#comparison-table thead{display:none}#comparison-table tr{display:block;padding:12px 16px}#comparison-table td{display:block;padding:2px 0}#comparison-table td:first-child{font-weight:700}#comparison-table td:not(:first-child)::before{content:attr(data-label)": ";font-weight:600}}` and add data-label to each td.

- **mobile**: Small text: badges and card labels at 11px (evidence: render/vs__pie-adblock.json mobile.fontUnder12 / fontUnder14). **Fix:** Change `text-[11px]` badges to `text-xs` (12px) and table body `text-sm` to `text-[15px]` on mobile.


## Privacy and pricing trust

- Page claims or implies no browsing data leaves the browser, but the site tags every /vs/ reader into a retargeting audience (evidence: website/nav.js:488-499 (retargeting_audience_hit fires with audience_segment "Competitor_VS_Readers" and page_path on every /vs/ page for visitors without a licence key)). **Fix:** Either stop firing retargeting_audience_hit on /vs/ and /tools/ pages, or add one plain line in the footer: 'This site counts page visits with first-party analytics. The extension itself sends no browsing history.' Log the change to CRM-event-retargeting_audience_hit.

- Permissions row lists 4 permissions; manifest has 9 plus <all_urls> and optional clipboardRead, including identity and identity.email (evidence: website/vs/pie-adblock.html:207; extension/manifest.json permissions). **Fix:** Publish the full list with reasons; a page selling permission honesty must not omit the most sensitive one.

- "£1.99 first-month intro" presented as an alternative to £29.99/yr without the £4.99/mo that follows (evidence: website/vs/pie-adblock.html:232). **Fix:** Always pair it: "£1.99 first month, then £4.99 a month".

- Safari listed as live (evidence: website/vs/pie-adblock.html:209). **Fix:** Canonical list (AT8).


## SaaS lifecycle

- **Discovery**: Reader arrives comparing Pie Adblock; no falsifiable proof (dated rival screenshot, side-by-side test run) is shown before the install ask (evidence: website/vs/pie-adblock.html has no <img> of Pie Adblock at all). **Fix:** Add one dated screenshot pair: the same page loaded with Pie Adblock and with Sweepr DeepBlock, captioned with browser, version and date.


## Technical and SEO

- og:image is not page-specific: /og/ slug falls back to a hashed pick from 8 store assets (evidence: server.js:3383-3405 (/og/<slug>.png has no static file in website/og/, so the server picks one of 8 store assets by slug hash and only appends a tEXt chunk)). **Fix:** Render a real 1200x630 PNG per comparison (rival name + 3 table rows) into website/og/vs-pie-adblock.png so the static branch at server.js:3380 serves it.

- TechArticle dateModified is 2026-11-23 while the visible eyebrow says "Verified November 2026"; no rival-data date (evidence: website/vs/pie-adblock.html:36). **Fix:** When rival facts are re-checked, update dateModified and show "Rival prices checked DD Mon 2026" next to the table.


## What to delete / cut

- Eyebrows 'Pick Pie Adblock when' and 'Pick SWEEPR Deepblock when' (website/vs/pie-adblock.html:180): repeat the h2 underneath.

- Topic pill badges on each explainer h2 (`span.rounded-full` beside each h2, e.g. website/vs/pie-adblock.html:219): decoration that restates the heading.

- `hover:bg-emerald-50/30` row hover on the comparison table (website/vs/pie-adblock.html:204): implies rows are clickable when they are not.

- Founder-lineage framing in the table row 'Founder / Corporate Context' (website/vs/pie-adblock.html:205) and in /vs/index Primary Trade-off cell: a person is not a product trade-off.


## Registry conflicts (to tribunal)

- **CL-P1-3**: Move #interactiveDemo above the explainers and swap step 3/5/6 images and copy; keep demo_step_completed event name and payload. Why: The 6-step demo is a logged CRM change; position and images change, tracking does not.

- **CRM-event-retargeting_audience_hit**: Stop firing on /vs/* (or disclose it). Why: Fires on this page while the page promises no browsing history is logged.

- **CL-P1-6**: Replace hashed-pool og:image with a real per-page image at /og/vs-pie-adblock.png. Why: Changelog says unique og:image shipped; in practice it is a hashed store asset.

- **SEO-vs__pie-adblock**: Meta description: replace "Honey-founder background" with "how it makes money". Why: Removes unsourced personal framing from the SERP snippet.

- **CL-notes-SOT**: Align browser list with canonical facts (Safari = in review). Why: Page contradicts the single source of truth.


## Actions

- **P0** Remove or source every claim about named individuals; publish full permission list [website/vs/pie-adblock.html, website/vs/index.html] (Pillar A, Cognitive Bias; effort Low, impact High): Delete the Honey/affiliate and licensing-dispute assertions unless each has a dated public link; replace the permissions cell with the full manifest list and reasons; fix Safari.

- **P0** Fix the 6-step demo images, alt text and copy [website/vs/pie-adblock.html] (Pillar C, Information Scent; effort Low, impact Med): steps[2].img -> /store-assets/slide-3-cookie-autoreject.png; steps[4].img -> /store-assets/slide-5-ram-tamer-privacy.png; add alt per step and set img.alt in the click handler; replace the 5 step strings with the drafts in aiTells.

- **P1** Source and date every rival claim [website/vs/pie-adblock.html] (Pillar A, Cognitive Bias; effort Med, impact High): Add a sources tfoot with links to the rival's own pricing/store pages and a 'checked DD Mon 2026' date; re-check quarterly.

- **P1** One primary BOFU install prompt with ability cue [website/vs/pie-adblock.html] (Pillar D, Fogg Behavior Model; effort Low, impact High): Hero: single btn-go 'Add to my browser: 7 days free, no card' -> /download?install=1; secondary actions become text links; add 'Cancel in 1 click at /login. 14-day refund.' under it.

- **P2** Stack comparison table into cards under 640px [website/vs/pie-adblock.html] (Pillar E, Cognitive Load; effort Low, impact Med): Use the media query in the responsive section with data-label attributes.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### vs__pie-adblock-AT1 (hero lede, `website/vs/pie-adblock.html:168`)
- **Before:** Searches around Pie Adblock almost always ask the same question: "Is Pie Adblock legit or a scam?" Pie Adblock (pie.org) was co-founded by Ryan Hudson (co-founder of the Honey browser extension acquired by PayPal)...
- **Final:** Pie Adblock is free. Its own site says you can opt in to see paid ads and earn rewards.
- **Iteration note:** R1 removed a placeholder source and an inferred revenue claim; R2 approved Pie's own claim, attributed.

### vs__pie-adblock-AT2 (hero sub, `website/vs/pie-adblock.html:169`)
- **Before:** SWEEPR Deepblock v1.4.1 uses the opposite incentive structure: a direct user-paid Pro subscription (£29.99/yr across 5 devices) with zero replacement ads, zero shopping-rewards networks, and zero browsing history logged.
- **Final:** I charge you instead: £29.99 a year for 5 devices. No ads swapped in, no shopping deals, and the extension never sends your browsing history.
- **Iteration note:** R1 approved: cut 'zero x three times' rhythm; kept price, devices and the history claim.

### vs__pie-adblock-AT3 (Choose card bullet, `website/vs/pie-adblock.html:190`)
- **Before:** You prefer paying a transparent £29.99/yr subscription so the product works solely for you—never an ad-rewards or shopping network.
- **Final:** You would rather pay £29.99 a year than be paid in ad rewards.
- **Iteration note:** R1 approved: cut the em-dash and 'transparent', down to one line.

### vs__pie-adblock-AT4 (explainer body, `website/vs/pie-adblock.html:222`)
- **Before:** Community skepticism ... stems from three verifiable factors: aggressive paid YouTube ad campaigns ..., co-founder Ryan Hudson's history with Honey (whose affiliate-link practices faced widespread creator criticism), and open-source licensing disputes raised by adblock maintainers.
- **Final:** Pie Adblock is a real extension, not malware. Read its permission list and its own site, then decide.
- **Iteration note:** R1 removed editor notes and unsourced Reddit claims; R2 cut the filler; R3 approved.

### vs__pie-adblock-AT5 (explainer body, `website/vs/pie-adblock.html:232`)
- **Before:** you pay £29.99/yr (or £1.99 first-month intro) directly, and we block ads, trackers, and cookie banners without trying to monetize your shopping clicks.
- **Final:** You pay me £29.99 a year, or £1.99 for the first month then £4.99 a month. I block ads, trackers and cookie pop-ups. I earn nothing from your shopping.
- **Iteration note:** R1 approved: replaced 'monetize your shopping clicks' with plain words; prices now complete (£4.99 after month 1).

### vs__pie-adblock-AT6 (permissions explainer, `website/vs/pie-adblock.html:242`)
- **Before:** Both Pie Adblock and SWEEPR Deepblock request <all_urls> host permissions—which Chrome labels as "Read and change all your data on all websites."
- **Final:** Both ask Chrome to "read and change all your data on all websites". Any blocker that hides ads or clicks cookie buttons on every site needs this.
- **Iteration note:** R1 approved: removed the em-dash and '<all_urls>' jargon.

### vs__pie-adblock-AT7 (CTA band h2, `website/vs/pie-adblock.html:250`)
- **Before:** Direct Subscription Blocking. Zero Reward Ads. Zero History Logging.
- **Final:** £29.99 a year from you. Nothing from advertisers.
- **Iteration note:** R1 fixed a swap-test fail with the price and 'nothing from advertisers'; R2 approved.

### vs__pie-adblock-AT8 (table cell: Supported Browsers, `website/vs/pie-adblock.html:209`)
- **Before:** Chrome, Edge, Firefox (Desktop & Android), Safari (macOS & iOS), Brave, Opera
- **Final:** Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari is in App Store review.
- **Iteration note:** R1 approved: removed the false live-Safari claim; list now matches the 5 live browsers.

### vs__pie-adblock-AT9 (demo step 1 desc, `website/vs/pie-adblock.html:314`)
- **Before:** Install in Chrome or Edge with no credit card needed.
- **Final:** Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.
- **Iteration note:** R1 approved: replaced 'Install in Chrome or Edge' (2 of 5 live browsers) with the full live list and the no-card Pro trial.

### vs__pie-adblock-AT10 (demo step 2 title, `website/vs/pie-adblock.html:315`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube video ads muted and skipped / When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.
- **Iteration note:** R1 caught the false 'stopped before the video plays' (code mutes and skips); R2 approved the real mechanism, registry note moved out of the copy.

### vs__pie-adblock-AT11 (demo step 3 desc, `website/vs/pie-adblock.html:316`)
- **Before:** The extension rejects tracking cookies across 160 frameworks.
- **Final:** Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.
- **Iteration note:** R1 cut the 'never tap through a banner' absolute and separated 160 named systems from 5 generic matchers; R2 approved.

### vs__pie-adblock-AT12 (demo step 4 title + desc, `website/vs/pie-adblock.html:317`)
- **Before:** 4. AI Search Slop Cleansed / Low-quality spam domains are stripped from Google results.
- **Final:** [DELETE] Step 4 sells AI-slop search filtering and fake-shop warnings, which v1.4.1 does not have. Remove the step, its button and image, and renumber to 5 steps.
- **Iteration note:** R1 rejected the AI-slop/fake-shop step as an invented feature (not in v1.4.1); R2 approved deleting the step.

### vs__pie-adblock-AT13 (demo step 6 desc, `website/vs/pie-adblock.html:319`)
- **Before:** Over 229 UTM and fbclid tags are removed automatically.
- **Final:** Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.
- **Iteration note:** R1 approved: cut the wrong 'Over 229', named two real tags and said when stripping happens (DNR redirect on navigation).

### vs__pie-adblock-AT14 (next-step card 2 body, `website/vs/pie-adblock.html:358`)
- **Before:** Install in 1 click with no credit card needed.
- **Final:** Add it from your browser store. No card needed. Pro features lock on day 8 unless you subscribe.
- **Iteration note:** R1 cut the repeated '7-day' and added the day-8 lock from BRIEF; R2 approved.

### vs__pie-adblock-AT15 (next-step card 1 title, `website/vs/pie-adblock.html:352`)
- **Before:** Run 8/8 Adblock Test Lab →
- **Final:** Run the 8-check Test Lab → / Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.
- **Iteration note:** R1 caught the Test Lab being sold as a fair test of rivals (checks 1 and 7 need Sweepr DeepBlock); R2 approved a label and body that disclose it.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Added UX law issue (Cognitive Bias, Fail): website/vs/pie-adblock.html:352 Next Steps card "Run 8/8 Adblock Test Lab" invites a rival comparison on a test DeepBlock wins by construction: website/tools/test-lab.html:448 (and :598) only pass when document.documentElement.dataset.sweeprExtensionActive === '1', a flag only this extension sets, so any rival scores below 8/8. Fix: At website/vs/pie-adblock.html:352 apply aiTells final vs__pie-adblock-AT15: card title and body become "Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz." Keep href="/tools/test-lab". Use "8/8" again only after the extension-flag checks are removed from scoring (see tools__test-lab actions).
- Added privacy/pricing finding: False feature claim: demo step 4 sells AI-slop search filtering ("4. AI Search Slop Cleansed: Low-quality spam domains are stripped from Google results."), which v1.4.1 does not have. A reader comparing blockers is told about a feature they will not get. Evidence: website/vs/pie-adblock.html:297 (step button "4. AI Slop"), website/vs/pie-adblock.html:317 (steps[3] title/desc, slide-4-scam-shop-search.png); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the step-4 button at website/vs/pie-adblock.html:297 and the steps[3] object at website/vs/pie-adblock.html:317; renumber the remaining buttons "1."-"5." and set #demoStepCounter to "of 5". Do not reuse slide-4-scam-shop-search.png anywhere on the page.
- Added registry conflict `CRM-install-param`: New primary hero install button linking to /download?install=1 (replaces the current hero primary). Why: Adds an install-CTA link target carrying the registered ?install= funnel parameter; keep the parameter name.
- Added registry conflict `CL-P1-3`: 6-step demo becomes 5 steps (delete step 4 "AI Search Slop Cleansed", website/vs/pie-adblock.html:317); Next Steps card 1 retitled per aiTells final vs__pie-adblock-AT15 ("Run the 8-check Test Lab" + disclosure that checks 1 and 7 need Sweepr DeepBlock) (website/vs/pie-adblock.html:352), href unchanged. Why: Step 4 sells a feature v1.4.1 does not have; "8/8" cites a test only this extension can pass.
- Added registry conflict `CRM-event-demo_step_completed`: Event name and payload keys unchanged; step values become 1-5 after the AI-slop step is deleted. Why: Dashboards keyed on step 4-6 will shift by one.
- Added action (P0) **Remove the AI-slop demo step and the 8/8 framing**: 1) Delete website/vs/pie-adblock.html:297 and the steps[3] entry at website/vs/pie-adblock.html:317; renumber to 5 steps. 2) At website/vs/pie-adblock.html:352 apply aiTells final vs__pie-adblock-AT15 ("Run the 8-check Test Lab &rarr;" with the body "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."); href unchanged. Both edits touch CL-P1-3 components (6-step demo, next-step cards): tribunal first.
