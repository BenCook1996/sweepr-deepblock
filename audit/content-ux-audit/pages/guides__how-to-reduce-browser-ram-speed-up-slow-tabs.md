# /guides/how-to-reduce-browser-ram-speed-up-slow-tabs: audit

- File: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=C, E=C

**Rationale:** Accurate (5-minute ramTamerCheck alarm at background.js:2223, 10-minute idle, skips pinned/audible/neverSnooze) and refreshingly says it avoids synthetic RAM percentages. But "avoids synthetic percentage claims" is a gap, not a virtue: there is no measured RAM number at all on a RAM guide, and the answer is 2 long sentences of API names.

**Summary:** Honest mechanism, no measurement: the page argues against fake numbers but never shows a real one.

## AI tells and copy rewrites (draft round)

### ram-AT1 (Hype adjective)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:176` (hero intro)
- Before: "Open tabs leak gigabytes of RAM when header-bidding ad auctions, background video players, and WebSocket scripts keep running invisibly. Combine Task Manager triage, ad blocking before heap allocation, and chrome.tabs.discard() hibernation."
- Draft: "Ad scripts and video players keep running in tabs you are not looking at. Find the worst tab with Shift+Esc, block the ad scripts, and let idle tabs sleep."

### ram-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:182` (answer box)
- Before: "Each Chrome tab runs in its own renderer process, and ad-heavy pages load dozens of OpenRTB header-bidding scripts, auto-playing video embeds, and tracking timers before you even scroll. SWEEPR Deepblock v1.4.1 blocks those heavy third-party scripts via 36,019 static DNR rules before they allocate memory, and its Auto-Hibernate Idle Tabs engine (autoRamTamer, manual trigger Alt+Shift+Z) calls native chrome.tabs.discard() on inactive tabs after 10 minutes while preserving pinned, active, audible, and allowlisted tabs."
- Draft: "Press Shift+Esc and sort by memory to find the tab to blame. Then turn on Auto-Hibernate Idle Tabs in Sweepr DeepBlock: tabs you have not used for 10 minutes go to sleep. Pinned tabs and tabs playing sound stay awake."

### ram-AT3 (Em-dash)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:220` (scope box)
- Before: "Actual memory freed depends on the sites you keep open—a heavy Fandom wiki or live chart tab holds far more heap than a plain text page."
- Draft: "How much memory you get back depends on your tabs. A busy wiki uses far more than a plain text page."

### ram-AT4 (Em-dash)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:252` (FAQ answer)
- Before: "Yes—blocking continuous Prebid ad-refresh timers on active tabs and discarding idle tabs via chrome.tabs.discard() stops background JavaScript wakeups, which reduces CPU wakeups and fan spin across Windows, macOS, Linux, and ARM laptops."
- Draft: "Yes. Sleeping tabs run no code, and blocked ads stop waking your CPU every few seconds. That means less fan noise."

### ram-AT5 (Hedged/neutral)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:218` (scope h2)
- Before: "Honest Scope: No Synthetic RAM Percentages & Mobile Browser Limits"
- Draft: "How much memory will I save? It depends on your tabs."

### ram-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:260` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Free up memory on every computer you use, up to 5"

### ram-AT7 (Feature-not-outcome)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:261` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks the ad scripts that fill open tabs and puts idle tabs to sleep after 10 minutes. Free for 7 days, no card."

### ram-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:239` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### ram-AT9 (Filler)
- Where: `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:306` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- A real test: 20 named tabs (list them) in Chrome, Task Manager total memory before, and 15 minutes later with Auto-Hibernate on. Publish both screenshots and the tab list. This is the number the page is missing.
- Popup screenshot with Auto-Hibernate Idle Tabs on and a site in Never Snooze, in step 2.
- Link the matching CSV row from /benchmarks if it exists (CL-P2 benchmarks csv/json).

## Content (UX writing principles)

- **principle:** Focus on User Outcomes, Not Features | **status:** Fail | **evidence:** No measured memory figure anywhere; website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:220 argues against percentages instead. | **fix:** Add the 20-tab test result (proofOfWork item 1) to the answer box as one sentence.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:175); the direct answer box is at website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:181. Mobile doc height 7547px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 11.25 over 609 words (target <= 8). website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:176 "heap allocation", "chrome.tabs.discard() hibernation"; website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:182 "OpenRTB header-bidding scripts". | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-reduce-browser-ram-speed-up-slow-tabs.json desktop: longLinesOver90ch=14, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 2 em-dashes in website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:182, website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:196, website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:232 tells Mac users to press Alt+Shift+Z; extension/manifest.json:62-66 sets the Mac shortcut to MacCtrl+Shift+Z (Control, not Option). | **fix:** Write the shortcut as "Alt+Shift+Z (Windows, Linux) or Control+Shift+Z (Mac)" everywhere on the page.
- **principle:** Prioritize Action-Oriented Labels | **status:** Fail | **evidence:** Step list at website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:226 has no install step; it assumes the extension is already there. | **fix:** Add step 1: "Add Sweepr DeepBlock to your browser" as a button to /download?install=1, then the existing steps.

## UX laws

- **law:** Chunking | **status:** Needs Work | **evidence:** Section h2 "Three-Step Memory Diagnosis" (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:187) lists 4 numbered items (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:193-196). | **fix:** Rename to "Four steps" or merge items 1 and 2.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:260, 2 buttons), Related cards (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:269, 6 cards) and Next Steps (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:291, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-reduce-browser-ram-speed-up-slow-tabs.json tapUnder24 desktop=1 mobile=0; samples: Browser RAM & Tab Bloat Calculator 279x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 14 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-reduce-browser-ram-speed-up-slow-tabs.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 7547px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-reduce-browser-ram-speed-up-slow-tabs.json mobile.docHeightPx; website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-reduce-browser-ram-speed-up-slow-tabs.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Auto-Hibernate Idle Tabs (pro_tab_and_ram_tamer) and Video & Page Ad Blocking, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:301 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:342-345 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Onboarding | **issue:** No install step before "Enable Auto-Hibernate Idle Tabs". | **evidence:** website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:230-232 | **fix:** Add install step button to /download?install=1.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:36 (JSON-LD dateModified) vs website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-reduce-browser-ram-speed-up-slow-tabs.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:188): decorative.
- Table row "Sync Saved Tab Sessions (Optional)" (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:211): off-topic for reducing RAM.
- "Verified Research" badge (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:239): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:291-310): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:291). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-reduce-browser-ram-speed-up-slow-tabs | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Put the answer first (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P0** Fix the Mac shortcut (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html; pillar B; Error Prevention; effort Low, impact Med): Replace each bare "Alt+Shift+Z" with "Alt+Shift+Z (Control+Shift+Z on Mac)".
- **P1** Run and publish the 20-tab memory test (website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html, website/benchmarks.html; pillar A; Focus on User Outcomes, Not Features; effort Med, impact High): proofOfWork item 1.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### ram-AT1 (hero intro, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:176`)
- **Before:** Open tabs leak gigabytes of RAM when header-bidding ad auctions, background video players, and WebSocket scripts keep running invisibly. Combine Task Manager triage, ad blocking before heap allocation, and chrome.tabs.discard() hibernation.
- **Final:** Press Shift+Esc to see which tab is using the most memory. Often it is an ad-heavy page still running auctions and video in the background. Sweepr DeepBlock blocks those scripts and puts tabs you have not used for 10 minutes to sleep.
- **Iteration note:** R1 caught: this is near-identical to the Vivaldi intro ('find what is using memory with Shift+Esc ; R2 fixed it and was approved.

### ram-AT2 (answer box, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:182`)
- **Before:** Each Chrome tab runs in its own renderer process, and ad-heavy pages load dozens of OpenRTB header-bidding scripts, auto-playing video embeds, and tracking timers before you even scroll. SWEEPR Deepblock v1.4.1 blocks those heavy third-party scripts via 36,019 static DNR rules before they allocate memory, and its Auto-Hibernate Idle Tabs engine (autoRamTamer, manual trigger Alt+Shift+Z) calls native chrome.tabs.discard() on inactive tabs after 10 minutes while preserving pinned, active, audible, and allowlisted tabs.
- **Final:** Press Shift+Esc and sort by memory to find the tab to blame. Then turn on Auto-Hibernate Idle Tabs in Sweepr DeepBlock: tabs you have not used for 10 minutes go to sleep. Pinned tabs and tabs playing sound stay awake.
- **Iteration note:** R1 approved: step first, verified 10-minute threshold and pinned/audible exclusions (background.js:32, 2549).

### ram-AT3 (scope box, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:220`)
- **Before:** Actual memory freed depends on the sites you keep open—a heavy Fandom wiki or live chart tab holds far more heap than a plain text page.
- **Final:** How much memory you get back depends on your tabs. A busy wiki uses far more than a plain text page.
- **Iteration note:** R1 approved: removes the em-dash and 'heap'; keeps the honest caveat.

### ram-AT4 (FAQ answer, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:252`)
- **Before:** Yes—blocking continuous Prebid ad-refresh timers on active tabs and discarding idle tabs via chrome.tabs.discard() stops background JavaScript wakeups, which reduces CPU wakeups and fan spin across Windows, macOS, Linux, and ARM laptops.
- **Final:** Yes. Sleeping tabs run no code, and blocked ads stop waking your CPU every 30 to 60 seconds. That means less fan noise.
- **Iteration note:** R1 caught: 'every few seconds' conflicts with the Vivaldi guide's '30 to 60 seconds' ad refresh; R2 fixed it and was approved.

### ram-AT5 (scope h2, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:218`)
- **Before:** Honest Scope: No Synthetic RAM Percentages & Mobile Browser Limits
- **Final:** Why I don't quote a RAM saving figure
- **Iteration note:** R1 caught: 'It depends on your tabs.' is hedged; R2 fixed it and was approved.

### ram-AT6 (closing CTA block h2, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:260`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Put idle tabs to sleep on up to 5 devices
- **Iteration note:** R1 caught: 'on every computer you use, up to 5' contradicts itself; R2 fixed it and was approved.

### ram-AT7 (closing CTA block paragraph, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:261`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks the ad scripts that fill open tabs and puts idle tabs to sleep after 10 minutes. Free for 7 days, no card.
- **Iteration note:** R1 approved: names both mechanisms (ad scripts blocked, 10-minute sleep) and the trial terms.

### ram-AT8 (FAQ section badge, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:239`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### ram-AT9 (Next Steps card 3 microcopy, `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:306`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep tab sleep after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
