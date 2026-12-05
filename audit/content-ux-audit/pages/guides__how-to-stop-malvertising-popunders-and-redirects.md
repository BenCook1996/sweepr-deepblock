# /guides/how-to-stop-malvertising-popunders-and-redirects: audit

- File: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=C, E=C

**Rationale:** Real three-layer mechanism (popunder logic appears 52 times in deepstealth-main.js, 9 in background.js) and a smart "if it happens on every site, it is an extension" diagnosis. But the answer is a 70-word list of networks and prototypes, FAQ 1 is copied from the captcha guide, and "defeat most anti-adblock probes" is unmeasured.

**Summary:** Strong diagnosis buried under a network list; the most useful sentence (check your extensions) is in an amber box halfway down.

## AI tells and copy rewrites (draft round)

### malvert-AT1 (Filler)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:176` (hero intro)
- Before: "High-risk streaming portals, file hosts, and mirror sites wrap video players in invisible overlays that fire pop-under tabs and fake software updates on your first click. Here is how v1.4.1 stops them at three layers."
- Draft: "If new tabs open on every site, even Google, the problem is an extension or your search setting, not the site. If it only happens on streaming and file sites, an ad blocker that closes pop-unders will fix it."

### malvert-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:182` (answer box)
- Before: "SWEEPR Deepblock v1.4.1 stops popunders and hijack redirects across three coordinated layers: 20,000 static DNR rules block major popunder networks (popads.net, popcash.net, propellerads.com, exoclick.com, juicyads.com, clickadu.com, hilltopads.net, adsco.re); deepstealth-main.js locks Event.prototype.stopImmediatePropagation and Function.prototype.bind against Monetag/PopAds disarm tricks; and background.js closes spawned popunder tabs matching POPUNDER_TAB_URL_REGEX while refocusing your original tab."
- Draft: "Sweepr DeepBlock does three things. It blocks the big pop-under ad networks. It stops the hidden click layer that opens them. If a tab still opens, it shuts it and takes you back."

### malvert-AT3 (Em-dash)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:195` (architecture bullet)
- Before: "Monitors newly spawned tabs with checkAndClosePopunderTab() against POPUNDER_TAB_URL_REGEX—closing malicious new-tab ad redirects and restoring focus to your active window."
- Draft: "Watches for new ad tabs, closes them and puts you back where you were."

### malvert-AT4 (Em-dash)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:246` (FAQ answer)
- Before: "Keep SWEEPR enabled—its deepstealth-main.js shims defeat most anti-adblock probes. Only use the temporary Pause 5m (Fix) button in the popup on sites you explicitly trust."
- Draft: "Keep Sweepr DeepBlock on. It gets past most "turn off your ad blocker" checks. If one still blocks you, use "Pause 5m (Fix)" in the popup, and only on a site you trust."

### malvert-AT5 (Swap Test fail)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:241` (FAQ question)
- Before: "How do I combine network DNR blocking with Chrome permission resets (notifications/location) to stop popunders and fake CAPTCHA traps?"
- Draft: "Do pop-unders and fake CAPTCHA pages need different fixes?"

### malvert-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:254` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Stop pop-unders and redirect tabs on up to 5 devices"

### malvert-AT7 (Feature-not-outcome)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:255` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks the main pop-under networks and closes the tabs they open. Free for 7 days, no card."

### malvert-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:237` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### malvert-AT9 (Filler)
- Where: `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:300` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- 15s screen capture on a test page that fires a pop-under: tab opens and closes within a second, focus returns. Under the answer box.
- Screenshot of chrome://extensions with an unknown "PDF converter" flagged, in the "Audit chrome://extensions" box.

## Content (UX writing principles)

- **principle:** Front-Load Information | **status:** Needs Work | **evidence:** The fastest diagnosis (redirects on every site = adware extension) is at website/guides/how-to-stop-malvertising-popunders-and-redirects.html:217-219, after the architecture and table. | **fix:** AT1 rewrite puts it in the intro.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-stop-malvertising-popunders-and-redirects.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:175); the direct answer box is at website/guides/how-to-stop-malvertising-popunders-and-redirects.html:181. Mobile doc height 6654px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 11.84 over 406 words (target <= 8). website/guides/how-to-stop-malvertising-popunders-and-redirects.html:182 "locks Event.prototype.stopImmediatePropagation and Function.prototype.bind against Monetag/PopAds disarm tricks"; website/guides/how-to-stop-malvertising-popunders-and-redirects.html:193 lists 11 rule IDs. | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-stop-malvertising-popunders-and-redirects.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 2 em-dashes in website/guides/how-to-stop-malvertising-popunders-and-redirects.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-stop-malvertising-popunders-and-redirects.html:228 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Jakob's Law | **status:** Needs Work | **evidence:** FAQ question at website/guides/how-to-stop-malvertising-popunders-and-redirects.html:241 is identical to the captcha guide (guides/how-to-stop-fake-robot-captcha-verification-popups.html:241). | **fix:** Keep it on one page; use AT5 here.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:254, 2 buttons), Related cards (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:263, 6 cards) and Next Steps (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:285, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-stop-malvertising-popunders-and-redirects.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-stop-malvertising-popunders-and-redirects.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6654px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-stop-malvertising-popunders-and-redirects.json mobile.docHeightPx; website/guides/how-to-stop-malvertising-popunders-and-redirects.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-stop-malvertising-popunders-and-redirects.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking and Element Zapper, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-stop-malvertising-popunders-and-redirects.html:295 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-stop-malvertising-popunders-and-redirects.html:336-339 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** Reader with adware gets a trial pitch that will not help them. | **evidence:** website/guides/how-to-stop-malvertising-popunders-and-redirects.html:217-219 vs CTA website/guides/how-to-stop-malvertising-popunders-and-redirects.html:258 | **fix:** After the extensions box add: "If redirects stop after removing an extension, you may not need a blocker for this."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-stop-malvertising-popunders-and-redirects.html:36 (JSON-LD dateModified) vs website/guides/how-to-stop-malvertising-popunders-and-redirects.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-stop-malvertising-popunders-and-redirects.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:188): decorative.
- Rule ID list "Rules #34-#36, #68, #76, #78-#81, #219, and #278" (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:193): unreadable; move to <details>.
- "Verified Research" badge (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:237): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:285-304): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-stop-malvertising-popunders-and-redirects.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-stop-malvertising-popunders-and-redirects.html:285). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-stop-malvertising-popunders-and-redirects | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Put the answer first (website/guides/how-to-stop-malvertising-popunders-and-redirects.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-stop-malvertising-popunders-and-redirects.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P1** Show a pop-under being closed (website/guides/how-to-stop-malvertising-popunders-and-redirects.html; pillar A; Visibility of System Status; effort Med, impact High): proofOfWork item 1.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### malvert-AT1 (hero intro, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:176`)
- **Before:** High-risk streaming portals, file hosts, and mirror sites wrap video players in invisible overlays that fire pop-under tabs and fake software updates on your first click. Here is how v1.4.1 stops them at three layers.
- **Final:** If new tabs open on every site, even Google, the problem is an extension or your search setting, not the site. If it only happens on streaming and file sites, Sweepr DeepBlock blocks the pop-under networks and closes tabs that still open.
- **Iteration note:** R1 caught: 'an ad blocker that closes pop-unders will fix it' never names Sweepr DeepBlock, and 'will fix it' overclaims; R2 fixed it and was approved.

### malvert-AT2 (answer box, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:182`)
- **Before:** SWEEPR Deepblock v1.4.1 stops popunders and hijack redirects across three coordinated layers: 20,000 static DNR rules block major popunder networks (popads.net, popcash.net, propellerads.com, exoclick.com, juicyads.com, clickadu.com, hilltopads.net, adsco.re); deepstealth-main.js locks Event.prototype.stopImmediatePropagation and Function.prototype.bind against Monetag/PopAds disarm tricks; and background.js closes spawned popunder tabs matching POPUNDER_TAB_URL_REGEX while refocusing your original tab.
- **Final:** Install Sweepr DeepBlock and reload. It blocks pop-under networks such as PopAds, PropellerAds and ExoClick, and stops the hidden click layer that opens them. It also closes new tabs that match known pop-under addresses and takes you back.
- **Iteration note:** R1 caught: 'does three things' is set-up, not an answer, and 'the big pop-under ad networks' is vague; R2 fixed it and was approved.

### malvert-AT3 (architecture bullet, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:195`)
- **Before:** Monitors newly spawned tabs with checkAndClosePopunderTab() against POPUNDER_TAB_URL_REGEX—closing malicious new-tab ad redirects and restoring focus to your active window.
- **Final:** Closes new tabs whose address matches a known pop-under pattern, then takes you back to your tab.
- **Iteration note:** R1 caught: say how it knows a tab is an ad; R2 fixed it and was approved.

### malvert-AT4 (FAQ answer, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:246`)
- **Before:** Keep SWEEPR enabled—its deepstealth-main.js shims defeat most anti-adblock probes. Only use the temporary Pause 5m (Fix) button in the popup on sites you explicitly trust.
- **Final:** Keep Sweepr DeepBlock on. It gets past most "turn off your ad blocker" checks. If one still blocks you, use "Pause 5m (Fix)" in the popup, and only on a site you trust.
- **Iteration note:** R1 approved: 'Pause 5m (Fix)' matches the popup label (popup.js:372) and the trust caveat stays.

### malvert-AT5 (FAQ question, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:241`)
- **Before:** How do I combine network DNR blocking with Chrome permission resets (notifications/location) to stop popunders and fake CAPTCHA traps?
- **Final:** Do pop-unders and fake CAPTCHA pages need different fixes?
- **Iteration note:** R1 approved: the reader's question in plain words.

### malvert-AT6 (closing CTA block h2, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:254`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Stop pop-unders and redirect tabs on up to 5 devices
- **Iteration note:** R1 approved: page-specific outcome.

### malvert-AT7 (closing CTA block paragraph, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:255`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks the main pop-under networks and closes the tabs they open. Free for 7 days, no card.
- **Iteration note:** R1 approved: two DeepBlock mechanisms (networks blocked, tabs closed) and trial terms.

### malvert-AT8 (FAQ section badge, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:237`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### malvert-AT9 (Next Steps card 3 microcopy, `website/guides/how-to-stop-malvertising-popunders-and-redirects.html:300`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep pop-under blocking after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
