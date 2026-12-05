# /guides/how-to-block-sponsored-ads-on-google-search-2026: audit

- File: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=C, E=C

**Rationale:** Accurate and useful (rules #1, #2, #49, #50 exist; .uEierd is in deepblock-content.js; the udm=14 tip is real and plainly attributed to Google). It correctly says the AI-Overview module is not in v1.4.1, which is true (BRIEF correction) but conflicts with the false "AI Search Slop Cleansed" claim on / and /vs/*. The "Chrome, Edge, Brave & Firefox" h2 gives only Chrome's menu path.

**Summary:** One of the more useful guides (udm=14 is a real fix) and honest about what v1.4.1 does not do, but it hides the answer behind selectors.

## AI tells and copy rewrites (draft round)

### google-AT1 (Em-dash)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:176` (hero intro)
- Before: "Google renders Sponsored text ads, Shopping carousels, and AI Overviews directly inside first-party search HTML. Here is what an MV3 adblocker removes natively—and the clean &udm=14 browser trick power users rely on."
- Draft: "Google builds Sponsored ads, Shopping rows and AI Overviews into its own results page. Sweepr DeepBlock hides the ads. For AI Overviews, one change to your search settings (&udm=14) turns them off at the source."

### google-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:182` (answer box)
- Before: "SWEEPR Deepblock v1.4.1 blocks Google's ad-serving domains (||adservice.google.com^, ||doubleclick.net^, ||googlesyndication.com^) via static DNR rules, hides top and bottom Sponsored ad blocks with injected cosmetic CSS (#tads, #tadsb, #bottomads, [data-text-ad], .uEierd in deepblock-content.js), strips gclid/gclsrc/utm_* tracking parameters on click, and provides Hide Element for persistent shopping boxes. To hide AI Overviews, set a custom browser search URL with &udm=14."
- Draft: "Two changes. 1) Add Sweepr DeepBlock: Sponsored results at the top and bottom of Google disappear. 2) Add Google with &udm=14 as your search engine: AI Overviews stop showing. If a Shopping row is still there, right-click it and hide it once."

### google-AT3 (Hedged/neutral)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:196` (architecture bullet)
- Before: "Why SWEEPR v1.4.1 does not ship an automatic AI-Overview module: Dedicated search-cleansing scrapers were removed from v1.4.1 for stability and store compliance."
- Draft: "I took my AI Overview remover out of v1.4.1. Google changes the box too often and the fix kept breaking. The &udm=14 setting below is more reliable."

### google-AT4 (Em-dash)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:243` (FAQ answer)
- Before: "Using https://www.google.com/search?q=%s&udm=14 requests Google's official "Web" filter at the server level—preventing the AI summary from even generating—while uBO users also hide google.com##.hdzaWe or div[jsname="VTheBc"]."
- Draft: "The &udm=14 address asks Google for its plain "Web" results, so the AI summary is never made. That is why it keeps working when Google changes the page."

### google-AT5 (Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:242` (FAQ question)
- Before: "Why do Reddit users rely on &udm=14 or uBO cosmetic rules for Google AI Overviews instead of browser search-cleanser modules?"
- Draft: "Why use &udm=14 instead of an extension to hide AI Overviews?"

### google-AT6 (Hedged/neutral)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:218` (udm section h2)
- Before: "How to Configure &udm=14 in Chrome, Edge, Brave & Firefox"
- Draft: "Turn off AI Overviews in Chrome, Edge and Brave"

### google-AT7 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:255` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Search Google without Sponsored results on up to 5 devices"

### google-AT8 (Feature-not-outcome)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:256` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock hides Sponsored results and strips Google's click tags. Free for 7 days, no card."

### google-AT9 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:238` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### google-AT10 (Filler)
- Where: `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:301` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Before/after screenshot of the same Google query ("cheap flights london") with Sponsored rows visible, then hidden. Place under the answer box.
- Screenshot of chrome://settings/searchEngines with the "Google Web" entry and &udm=14 URL filled in, inside the udm section.
- Firefox equivalent screenshot (about:preferences#search) or drop Firefox from the h2.

## Content (UX writing principles)

- **principle:** Practice Progressive Disclosure | **status:** Needs Work | **evidence:** website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:220 gives only the Chrome menu path under an h2 that names Edge, Brave and Firefox (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:218). | **fix:** Add per-browser paths in a 3-row list, or rename the h2 (AT6).
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:175); the direct answer box is at website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:181. Mobile doc height 7075px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 10.82 over 457 words (target <= 8). website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:182 answer lists 3 DNR patterns and 5 CSS selectors (#tads, #tadsb, #bottomads, [data-text-ad], .uEierd). | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-block-sponsored-ads-on-google-search-2026.json desktop: longLinesOver90ch=13, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 3 em-dashes in website/guides/how-to-block-sponsored-ads-on-google-search-2026.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:229 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Mental Model | **status:** Needs Work | **evidence:** website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:196 "removed from v1.4.1" (accurate) vs website/index.html:403 and website/vs/*.html steps[3] "AI Search Slop Cleansed" (false); extension/background.js:290 stores extraSlopDomains but no content script reads it. | **fix:** Keep this guide's statement. Remove the false claim elsewhere (home and /vs P0 actions). Here, add one plain line after the answer: "Sweepr DeepBlock does not hide AI answers or AI-written sites. Use udm=14 for that."
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:255, 2 buttons), Related cards (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:264, 6 cards) and Next Steps (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:286, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-block-sponsored-ads-on-google-search-2026.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 13 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-block-sponsored-ads-on-google-search-2026.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 7075px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-block-sponsored-ads-on-google-search-2026.json mobile.docHeightPx; website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-block-sponsored-ads-on-google-search-2026.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking, Tracker-Free Links and Element Zapper, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:296 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:337-340 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** Good stage fit: the free udm=14 tip builds trust before the trial CTA. Keep it above the CTA. | **evidence:** website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:218-220 | **fix:** No change; add the screenshot.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:36 (JSON-LD dateModified) vs website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-block-sponsored-ads-on-google-search-2026.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- FAQ answer clause naming uBO selectors google.com##.hdzaWe / div[jsname="VTheBc"] (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:243): competitor internals the reader cannot use with this product.
- "Verified Research" badge (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:238): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:286-305): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-notes-SOT | **proposedChange:** None for this page; confirm CL-notes-SOT lists no AI-slop/scam filtering for v1.4.1 (BRIEF correction). | **why:** Two pages state opposite product facts.
- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:286). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-block-sponsored-ads-on-google-search-2026 | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Resolve AI-Overview / AI-slop contradiction (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html, notes.md; pillar A; Mental Model; effort Low, impact High): No tribunal needed for this page. Add after the answer box (line 196): "Sweepr DeepBlock does not hide AI answers or AI-written sites. Use udm=14 for that." The false claims are removed by the home and /vs P0 actions.
- **P0** Put the answer first (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P1** Add Google before/after screenshot (website/guides/how-to-block-sponsored-ads-on-google-search-2026.html; pillar A; Aesthetic-Usability Effect; effort Low, impact High): proofOfWork item 1 under the answer box.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### google-AT1 (hero intro, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:176`)
- **Before:** Google renders Sponsored text ads, Shopping carousels, and AI Overviews directly inside first-party search HTML. Here is what an MV3 adblocker removes natively—and the clean &udm=14 browser trick power users rely on.
- **Final:** Sweepr DeepBlock hides the Sponsored blocks at the top and bottom of Google with page rules. To drop AI Overviews too, set your browser's search engine to Google with &udm=14 on the end.
- **Iteration note:** R1 caught: '&udm=14' is not 'a change to your search settings'; it is your browser's search engine address; R2 fixed it and was approved.

### google-AT2 (answer box, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:182`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks Google's ad-serving domains (||adservice.google.com^, ||doubleclick.net^, ||googlesyndication.com^) via static DNR rules, hides top and bottom Sponsored ad blocks with injected cosmetic CSS (#tads, #tadsb, #bottomads, [data-text-ad], .uEierd in deepblock-content.js), strips gclid/gclsrc/utm_* tracking parameters on click, and provides Hide Element for persistent shopping boxes. To hide AI Overviews, set a custom browser search URL with &udm=14.
- **Final:** Two changes. 1) Add Sweepr DeepBlock: Sponsored results at the top and bottom of Google disappear. 2) Add Google with &udm=14 as your search engine: AI Overviews stop showing. If a Shopping row is still there, right-click it and hide it once.
- **Iteration note:** R1 approved: answer-first, two numbered actions, matches the #tads/#bottomads cosmetic rules and the zapper for Shopping rows.

### google-AT3 (architecture bullet, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:196`)
- **Before:** Why SWEEPR v1.4.1 does not ship an automatic AI-Overview module: Dedicated search-cleansing scrapers were removed from v1.4.1 for stability and store compliance.
- **Final:** I took the AI Overview hider out of v1.4.1. It kept breaking and risked store rules. The &udm=14 setting below does the job with no extension.
- **Iteration note:** R1 caught: the source says the module was removed 'for stability and store compliance' (line 196); R2 fixed it and was approved.

### google-AT4 (FAQ answer, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:243`)
- **Before:** Using https://www.google.com/search?q=%s&udm=14 requests Google's official "Web" filter at the server level—preventing the AI summary from even generating—while uBO users also hide google.com##.hdzaWe or div[jsname="VTheBc"].
- **Final:** The &udm=14 address asks Google for its plain "Web" results, so no AI summary appears. That is why it keeps working when Google changes the page.
- **Iteration note:** R1 caught: 'so the AI summary is never made' asserts what Google's servers do, which we can't check; R2 fixed it and was approved.

### google-AT5 (FAQ question, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:242`)
- **Before:** Why do Reddit users rely on &udm=14 or uBO cosmetic rules for Google AI Overviews instead of browser search-cleanser modules?
- **Final:** Why use &udm=14 instead of an extension to hide AI Overviews?
- **Iteration note:** R1 approved: drops the Reddit name-drop and asks the reader's real question.

### google-AT6 (udm section h2, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:218`)
- **Before:** How to Configure &udm=14 in Chrome, Edge, Brave & Firefox
- **Final:** Turn off AI Overviews in Chrome, Edge, Brave and Firefox
- **Iteration note:** R1 caught: the section still covers Firefox (original heading and steps), so the new heading drops a browser the section supports; R2 fixed it and was approved.

### google-AT7 (closing CTA block h2, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:255`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Search Google without Sponsored results on up to 5 devices
- **Iteration note:** R1 approved: page-specific outcome heading replaces the template 'Run Clean, Light Manifest V3 Filtering'.

### google-AT8 (closing CTA block paragraph, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:256`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock hides Sponsored results and strips gclid and 228 other tracking tags from links. Free for 7 days, no card.
- **Iteration note:** R1 caught: 'hides Sponsored results and strips Google's click tags' works for AdGuard; R2 fixed it and was approved.

### google-AT9 (FAQ section badge, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:238`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### google-AT10 (Next Steps card 3 microcopy, `website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:301`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep Google ad hiding after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected uxLawIssues[0] -> evidence: "website/guides/how-to-block-sponsored-ads-on-google-search-2026.html:196 "removed from v1.4.1" (accurate) vs website/index.html:403 and website/vs/*.html steps[3] "AI Search Slop Cleansed" (false); extension/background.js:290 stores extraSlopDomains but no content script reads it."; fix: "Keep this guide's statement. Remove the false claim elsewhere (home and /vs P0 actions). Here, add one plain line after the answer: "Sweepr DeepBlock does not hide AI answers or AI-written sites. Use udm=14 for that.""
- Corrected registryConflicts[0] -> proposedChange: "None for this page; confirm CL-notes-SOT lists no AI-slop/scam filtering for v1.4.1 (BRIEF correction)."
- Corrected actions[0] -> fix: "No tribunal needed for this page. Add after the answer box (line 196): "Sweepr DeepBlock does not hide AI answers or AI-written sites. Use udm=14 for that." The false claims are removed by the home and /vs P0 actions."
- Corrected gradeRationale: "Accurate and useful (rules #1, #2, #49, #50 exist; .uEierd is in deepblock-content.js; the udm=14 tip is real and plainly attributed to Google). It correctly says the AI-Overview module is not in v1.4.1, which is true (BRIEF correction) but conflicts with the false "AI Search Slop Cleansed" claim on / and /vs/*. The "Chrome, Edge, Brave & Firefox" h2 gives only Chrome's menu path."
- Corrected summary: "One of the more useful guides (udm=14 is a real fix) and honest about what v1.4.1 does not do, but it hides the answer behind selectors."
