# /guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock: audit

- File: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=C, E=C

**Rationale:** Practical extras (Ambient Mode, hardware acceleration caveat) show real experience, and the stacking diagnosis is sound. But there is no install step, the 120ms throttle and "eliminates retry loops" are stated without a before/after CPU measurement, and it overlaps heavily with the YouTube MV3 guide.

**Summary:** Useful troubleshooting with no proof: a CPU guide with no CPU numbers.

## AI tells and copy rewrites (draft round)

### ytcpu-AT1 (Filler)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:176` (hero intro)
- Before: "When YouTube detects a partially blocked ad call, its player scripts spin in retry loops, throttle video buffering, and freeze tab scrolling. Here is what causes the CPU spike and how v1.4.1 stops it."
- Draft: "If YouTube stutters and your fan roars, the usual cause is a blocker that half-blocks ads. YouTube's player keeps retrying. The fix: one blocker that answers the ad check, and Ambient Mode off."

### ytcpu-AT2 (Em-dash)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:182` (answer box)
- Before: "YouTube CPU spikes happen when an adblocker cancels network ad requests without returning valid IMA/AdSense stubs, causing YouTube's player script to retry in a tight loop—or when multiple stacked extensions run overlapping DOM MutationObservers on every comment and frame update."
- Draft: "Turn off every ad blocker but one. Then turn off Ambient Mode in the player settings. Half-blocked ads make YouTube retry over and over, and two blockers double the work on every page change."

### ytcpu-AT3 (Hype adjective)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:182` (answer box claim)
- Before: "SWEEPR Deepblock v1.4.1 eliminates retry loops via deepstealth-main.js IMA SDK surrogates (ALL_ADS_COMPLETED), /youtubei/v1/player JSON sanitization, and a throttled 120ms observer in deepblock-content.js."
- Draft: "Sweepr DeepBlock gives YouTube a fake "ads finished" signal, so the player stops retrying. Add a measured number here (CPU % before and after) or drop "eliminates"."

### ytcpu-AT4 (Em-dash)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:245` (FAQ answer)
- Before: "Usually disabling hardware acceleration forces software VP9/AV1 decoding onto the CPU, which increases CPU load—so only toggle it off if Shift + Esc shows the GPU Process leaking gigabytes of memory."
- Draft: "Usually no. Turning it off moves video decoding to your CPU, which makes things worse. Only try it if Shift+Esc shows the GPU Process using more than 1 GB."

### ytcpu-AT5 (Filler)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:195` (architecture bullet)
- Before: "Competing Extensions: Running a separate Enhancer, SponsorBlock-conflict, or second adblocker multiplies layout recalculations and can collide with Chrome's 330k MV3 DNR budget."
- Draft: "Other add-ons: a second blocker or a YouTube add-on doubles the work. Keep one."

### ytcpu-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:253` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Keep YouTube smooth on up to 5 devices"

### ytcpu-AT7 (Feature-not-outcome)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:254` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "One blocker that answers YouTube's ad check, so the player stops retrying and your CPU calms down. Free for 7 days, no card."

### ytcpu-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:236` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### ytcpu-AT9 (Filler)
- Where: `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:299` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Two Chrome Task Manager screenshots on the same 1080p video for 60s: two blockers on vs Sweepr DeepBlock alone, with CPU column visible. Under the answer box.
- Screenshot of the YouTube player settings with Ambient mode toggled off, in step 3.

## Content (UX writing principles)

- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** Stacking advice and the 330k cap repeat the YouTube MV3 guide (guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:220-222) nearly word for word (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:195,227). | **fix:** Keep the CPU-specific content here; link to the MV3 guide for stacking in one sentence.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:175); the direct answer box is at website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:181. Mobile doc height 6796px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 12.1 over 482 words (target <= 8). website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:182 "IMA SDK surrogates (ALL_ADS_COMPLETED)", "throttled 120ms observer"; website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:194 "Polymer/Lit SPA". | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock.json desktop: longLinesOver90ch=11, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 2 em-dashes in website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:229 tells Mac users to press Alt+Shift+Z; extension/manifest.json:62-66 sets the Mac shortcut to MacCtrl+Shift+Z (Control, not Option). | **fix:** Write the shortcut as "Alt+Shift+Z (Windows, Linux) or Control+Shift+Z (Mac)" everywhere on the page.
- **principle:** Prioritize Action-Oriented Labels | **status:** Fail | **evidence:** Step list at website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:223 has no install step; it assumes the extension is already there. | **fix:** Add step 1: "Add Sweepr DeepBlock to your browser" as a button to /download?install=1, then the existing steps.

## UX laws

- **law:** Visibility of System Status | **status:** Needs Work | **evidence:** Step 2 (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:228) says "confirm ... stay calm" with no number to compare. | **fix:** Give a target: "The YouTube tab should sit under 30% CPU while a 1080p video plays." (only after measuring it; see proofOfWork).
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:253, 2 buttons), Related cards (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:262, 6 cards) and Next Steps (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:284, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.

## Responsive

- **viewport:** desktop | **issue:** 11 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6796px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock.json mobile.docHeightPx; website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking and Auto-Hibernate Idle Tabs, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:294 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:335-338 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** No install step; the reader is told to keep "only SWEEPR Deepblock v1.4.1 active" before being told to add it. | **evidence:** website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:227 | **fix:** Add step 0 "Add Sweepr DeepBlock" button to /download?install=1.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:36 (JSON-LD dateModified) vs website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:188): decorative.
- Clause "can collide with Chrome's 330k MV3 DNR budget" (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:195): unsourced and not about CPU.
- "Verified Research" badge (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:236): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:284-303): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:284). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Put the answer first (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P0** Fix the Mac shortcut (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html; pillar B; Error Prevention; effort Low, impact Med): Replace each bare "Alt+Shift+Z" with "Alt+Shift+Z (Control+Shift+Z on Mac)".
- **P1** Measure and show CPU before/after (website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html; pillar A; Visibility of System Status; effort Med, impact High): proofOfWork item 1; then add the number to the answer box.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### ytcpu-AT1 (hero intro, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:176`)
- **Before:** When YouTube detects a partially blocked ad call, its player scripts spin in retry loops, throttle video buffering, and freeze tab scrolling. Here is what causes the CPU spike and how v1.4.1 stops it.
- **Final:** Use one ad blocker that answers YouTube's ad check, and turn off Ambient Mode. A blocker that only cancels ad requests can leave YouTube's player retrying in a loop, which spikes your CPU.
- **Iteration note:** R1 caught: the fix sits in sentence three, and 'the usual cause' is unbacked; 'your fan roars' is a flourish; R2 fixed it and was approved.

### ytcpu-AT2 (answer box, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:182`)
- **Before:** YouTube CPU spikes happen when an adblocker cancels network ad requests without returning valid IMA/AdSense stubs, causing YouTube's player script to retry in a tight loop—or when multiple stacked extensions run overlapping DOM MutationObservers on every comment and frame update.
- **Final:** Turn off every ad blocker but one. Then turn off Ambient Mode in the player settings. Half-blocked ads make YouTube retry over and over, and two blockers double the work on every page change.
- **Iteration note:** R1 approved: two concrete steps first (one blocker, Ambient Mode off), then the cause; passes the Topic Swap Test via Ambient Mode.

### ytcpu-AT3 (answer box claim, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:182`)
- **Before:** SWEEPR Deepblock v1.4.1 eliminates retry loops via deepstealth-main.js IMA SDK surrogates (ALL_ADS_COMPLETED), /youtubei/v1/player JSON sanitization, and a throttled 120ms observer in deepblock-content.js.
- **Final:** Sweepr DeepBlock answers with stand-in ad scripts that report "all ads finished", so the player stops retrying.
- **Iteration note:** R1 caught: the draft contains an editor instruction ('Add a measured number here ; R2 fixed it and was approved.

### ytcpu-AT4 (FAQ answer, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:245`)
- **Before:** Usually disabling hardware acceleration forces software VP9/AV1 decoding onto the CPU, which increases CPU load—so only toggle it off if Shift + Esc shows the GPU Process leaking gigabytes of memory.
- **Final:** Usually no. Turning it off moves video decoding to your CPU, which makes things worse. Only try it if Shift+Esc shows the GPU Process using several gigabytes.
- **Iteration note:** R1 caught: 'more than 1 GB' is not in the source, which says 'gigabytes'; R2 fixed it and was approved.

### ytcpu-AT5 (architecture bullet, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:195`)
- **Before:** Competing Extensions: Running a separate Enhancer, SponsorBlock-conflict, or second adblocker multiplies layout recalculations and can collide with Chrome's 330k MV3 DNR budget.
- **Final:** Other add-ons: a second blocker or a YouTube tweak add-on adds its own work on every page change. Keep one ad blocker.
- **Iteration note:** R1 caught: 'Keep one.' One what?; R2 fixed it and was approved.

### ytcpu-AT6 (closing CTA block h2, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:253`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Stop YouTube's ad-retry loop on up to 5 devices
- **Iteration note:** R1 caught: 'Keep YouTube smooth' is an adjective any blocker can claim; R2 fixed it and was approved.

### ytcpu-AT7 (closing CTA block paragraph, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:254`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** One blocker that answers YouTube's ad check, so the player stops retrying and your CPU calms down. Free for 7 days, no card.
- **Iteration note:** R1 approved: names the mechanism (answers the ad check so the player stops retrying) instead of the generic rule dump.

### ytcpu-AT8 (FAQ section badge, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:236`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### ytcpu-AT9 (Next Steps card 3 microcopy, `website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html:299`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep YouTube ad blocking after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
