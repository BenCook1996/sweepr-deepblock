# /guides/how-to-fix-high-ram-usage-on-vivaldi-browser: audit

- File: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=C, E=C

**Rationale:** Good advice to run only one auto-sleeper and one blocker, and it front-loads Shift+Esc. But the Vivaldi menu paths (Settings > Performance > Memory Saver) and "Hibernate Background Tabs" are asserted with no screenshot, and "40+ stacked tabs" is an unsourced generalisation.

**Summary:** The best-structured RAM answer (diagnose, then fix), weakened by unverified Vivaldi UI paths.

## AI tells and copy rewrites (draft round)

### vivaldi-AT1 (Swap Test fail)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:176` (hero intro)
- Before: "Vivaldi power users routinely keep 40+ stacked and tiled tabs open alongside Mail, Calendar, and Web Panels. Here is how to combine Vivaldi's native hibernation with Manifest V3 ad blocking and Task Manager triage."
- Draft: "Vivaldi keeps Web Panels, Mail and tab stacks loaded in the background. First find what is using memory with Shift+Esc. Then put idle tabs to sleep and block the ad scripts that bloat the rest."

### vivaldi-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:182` (answer box)
- Before: "Start by pressing Shift + Esc in Vivaldi to identify whether a leaked web tab, Web Panel, or GPU Process is holding memory. Next, enable Vivaldi's built-in Memory Saver (Settings > Performance > Memory Saver) or background Tab Stack hibernation, and install SWEEPR Deepblock v1.4.1 (36,019 static DNR rules + Alt+Shift+Z Tab Snooze) to stop ad-auction bloat inside active tabs."
- Draft: "Press Shift+Esc and sort by memory. Close or hibernate the worst tab or Web Panel. Then pick one tab sleeper: Vivaldi's own, or Sweepr DeepBlock's (idle tabs sleep after 10 minutes, or press Alt+Shift+Z, Control+Shift+Z on Mac)."

### vivaldi-AT3 (Em-dash)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:194` (architecture bullet)
- Before: "News portals, wikis, and finance dashboards rotate ad slots every 30–60 seconds."
- Draft: "News sites, wikis and finance pages reload their ads every 30 to 60 seconds."

### vivaldi-AT4 (Filler)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:217` (warning h2)
- Before: "Do Not Stack Vivaldi Built-in Blocker + Multiple Extensions"
- Draft: "Use one ad blocker in Vivaldi, not two"

### vivaldi-AT5 (Hype adjective)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:209` (table cell)
- Before: "Prevents heavy video/ad frames from allocating GPU textures"
- Draft: "Blocked ad videos never load, so they use no graphics memory"

### vivaldi-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:254` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Keep Vivaldi light with fewer ads and sleeping tabs, on up to 5 devices"

### vivaldi-AT7 (Feature-not-outcome)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:255` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks the ad scripts that bloat open tabs and puts idle ones to sleep after 10 minutes. Free for 7 days, no card."

### vivaldi-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:237` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### vivaldi-AT9 (Filler)
- Where: `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:308` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Screenshot of current Vivaldi settings showing the exact memory/hibernation option path (confirm "Settings > Performance > Memory Saver" exists in Vivaldi before publishing).
- Screenshot of Vivaldi's Shift+Esc Task Manager sorted by Memory footprint, with a Web Panel row highlighted.
- Screenshot of vivaldi://discards showing tabs discarded by Sweepr DeepBlock.

## Content (UX writing principles)

- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Needs Work | **evidence:** Vivaldi UI paths at website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:182, website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:195, website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:229 and right-click "Hibernate Background Tabs" at website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:193 have no screenshot or Vivaldi version. | **fix:** Name the Vivaldi version tested and add the settings screenshot (proofOfWork item 1).
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:175); the direct answer box is at website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:181. Mobile doc height 6771px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 11.85 over 473 words (target <= 8). website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:193 "renderer heaps"; website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:194 "Continuous OpenRTB ad refreshes". | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-fix-high-ram-usage-on-vivaldi-browser.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:182, website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:230 tells Mac users to press Alt+Shift+Z; extension/manifest.json:62-66 sets the Mac shortcut to MacCtrl+Shift+Z (Control, not Option). | **fix:** Write the shortcut as "Alt+Shift+Z (Windows, Linux) or Control+Shift+Z (Mac)" everywhere on the page.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:229 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Cognitive Load | **status:** Needs Work | **evidence:** Table at website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:204-210 mixes Vivaldi controls and product features in one grid. | **fix:** Split into "Do this in Vivaldi" (3 bullets) and "What Sweepr DeepBlock adds" (2 bullets).
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:254, 2 buttons), Related cards (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:263, 6 cards) and Next Steps (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:293, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-fix-high-ram-usage-on-vivaldi-browser.json tapUnder24 desktop=2 mobile=2; samples: /download 82x20; Vivaldi Browser Setup Guide 220x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-fix-high-ram-usage-on-vivaldi-browser.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6771px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-fix-high-ram-usage-on-vivaldi-browser.json mobile.docHeightPx; website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-fix-high-ram-usage-on-vivaldi-browser.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Auto-Hibernate Idle Tabs (pro_tab_and_ram_tamer) and Video & Page Ad Blocking, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:303 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:344-347 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Adoption | **issue:** Good: tells the reader not to run two sleepers, which prevents a "tabs keep reloading" support ticket. | **evidence:** website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:195 | **fix:** Keep.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:36 (JSON-LD dateModified) vs website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-fix-high-ram-usage-on-vivaldi-browser.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:188): decorative.
- "Verified Research" badge (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:237): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:293-312): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:293). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-fix-high-ram-usage-on-vivaldi-browser | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Put the answer first (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P0** Fix the Mac shortcut (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html; pillar B; Error Prevention; effort Low, impact Med): Replace each bare "Alt+Shift+Z" with "Alt+Shift+Z (Control+Shift+Z on Mac)".
- **P1** Verify and screenshot Vivaldi paths (website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html; pillar A; Provide Helpful Microcopy at Friction Points; effort Low, impact Med): proofOfWork item 1; correct any path that differs.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### vivaldi-AT1 (hero intro, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:176`)
- **Before:** Vivaldi power users routinely keep 40+ stacked and tiled tabs open alongside Mail, Calendar, and Web Panels. Here is how to combine Vivaldi's native hibernation with Manifest V3 ad blocking and Task Manager triage.
- **Final:** Vivaldi keeps Web Panels, Mail and tab stacks loaded in the background. First find what is using memory with Shift+Esc. Then put idle tabs to sleep and block the ad scripts that bloat the rest.
- **Iteration note:** R1 approved: opens with a Vivaldi-only cause (Web Panels, Mail, stacks) and a concrete first step; passes the Topic Swap Test.

### vivaldi-AT2 (answer box, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:182`)
- **Before:** Start by pressing Shift + Esc in Vivaldi to identify whether a leaked web tab, Web Panel, or GPU Process is holding memory. Next, enable Vivaldi's built-in Memory Saver (Settings > Performance > Memory Saver) or background Tab Stack hibernation, and install SWEEPR Deepblock v1.4.1 (36,019 static DNR rules + Alt+Shift+Z Tab Snooze) to stop ad-auction bloat inside active tabs.
- **Final:** Press Shift+Esc and sort by memory. Close or hibernate the worst tab or Web Panel. Then pick one tab sleeper: Vivaldi's own, or Sweepr DeepBlock's (idle tabs sleep after 10 minutes, or press Alt+Shift+Z, Control+Shift+Z on Mac).
- **Iteration note:** R1 approved: numbered-in-prose steps, 'pick one tab sleeper' gives a clear stance, and the Mac shortcut matches manifest.json.

### vivaldi-AT3 (architecture bullet, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:194`)
- **Before:** News portals, wikis, and finance dashboards rotate ad slots every 30–60 seconds.
- **Final:** News sites, wikis and finance pages reload their ads every 30 to 60 seconds.
- **Iteration note:** R1 approved: plain-word version of the same claim, no jargon ('rotate ad slots').

### vivaldi-AT4 (warning h2, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:217`)
- **Before:** Do Not Stack Vivaldi Built-in Blocker + Multiple Extensions
- **Final:** Use one ad blocker in Vivaldi, not two
- **Iteration note:** R1 approved: shorter, positive instruction instead of 'Do Not Stack...'.

### vivaldi-AT5 (table cell, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:209`)
- **Before:** Prevents heavy video/ad frames from allocating GPU textures
- **Final:** Blocked ad videos never load, so they use no graphics memory
- **Iteration note:** R1 approved: states the outcome (no graphics memory used) instead of 'allocating GPU textures'.

### vivaldi-AT6 (closing CTA block h2, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:254`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Put Vivaldi's idle tabs to sleep, on up to 5 devices
- **Iteration note:** R1 caught: 71 characters with 'Keep Vivaldi light with' plus a list; R2 fixed it and was approved.

### vivaldi-AT7 (closing CTA block paragraph, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:255`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks the ad scripts that bloat open tabs and puts idle ones to sleep after 10 minutes. Free for 7 days, no card.
- **Iteration note:** R1 approved: two DeepBlock facts (ad scripts blocked, 10-minute sleep) and the trial terms.

### vivaldi-AT8 (FAQ section badge, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:237`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### vivaldi-AT9 (Next Steps card 3 microcopy, `website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:308`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep tab sleep in Vivaldi after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected contentIssues[2] -> evidence: "computeFkglFromHtml: FKGL 11.85 over 473 words (target <= 8). website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:193 "renderer heaps"; website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html:194 "Continuous OpenRTB ad refreshes"."
