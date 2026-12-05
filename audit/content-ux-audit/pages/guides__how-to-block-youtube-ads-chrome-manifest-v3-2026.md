# /guides/how-to-block-youtube-ads-chrome-manifest-v3-2026: audit

- File: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html`
- Grade: **D**
- Pillars: A=D, B=D, C=C, D=C, E=C

**Rationale:** The mechanism is real and checks out in code (rules #7, #8, #40, #51 and the adPlacements strip in deepstealth-main.js), but the "Watch walkthrough" button leads to a noindex page that shows a still image, the step list has no install step, and the 330,000 rule cap and "Reddit confirms the #1 cause" claims have no source. FKGL 12.61 for a consumer how-to.

**Summary:** Answers the right question (run one blocker) but buries it under a status card and jargon, and promises a video walkthrough that is a single screenshot.

## AI tells and copy rewrites (draft round)

### yt-AT1 (Filler)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:176` (hero intro)
- Before: "Chrome's transition to Manifest V3 replaced blocking webRequest hooks with static declarativeNetRequest rulesets. Understanding why stacked blockers fail, and how DNR plus MAIN-world player sanitization works, keeps YouTube fast and clean."
- Draft: "Run one ad blocker, not two. Two blockers fighting is what makes YouTube show its "ad blockers are not allowed" box. The fix takes 3 steps. Below them I show how Sweepr DeepBlock removes the ads from the video data before the player loads."

### yt-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:185` (answer box)
- Before: "Run one dedicated Manifest V3 blocker rather than stacking multiple extensions. SWEEPR Deepblock v1.4.1 combines static DNR rules targeting YouTube ad endpoints (||youtube.com/api/stats/ads, ||youtube.com/pagead/, ||youtube.com/get_midroll_, and ||imasdk.googleapis.com^) with MAIN-world /youtubei/v1/player payload sanitization and enforcement-modal cleanup in deepstealth-main.js."
- Draft: "Turn off every other ad blocker, then add Sweepr DeepBlock. It blocks the calls YouTube uses to load ads and deletes the ad list from the video data before the player starts. Still see a warning? Clear site data for youtube.com and reload."

### yt-AT3 (Hype adjective)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:178` (hero secondary link)
- Before: "Watch: Block YouTube Ads on Chrome MV3 Walkthrough →"
- Draft: "Remove the link until a real screen recording exists. videos/block-youtube-ads-chrome-mv3.html:141-143 shows one still image (slide-2-video-streaming.png) under "Video Walkthrough Preview"."

### yt-AT4 (Swap Test fail)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:222` (stacking warning)
- Before: "Reddit's r/uBlockOrigin and r/Adblock communities repeatedly confirm the #1 cause of YouTube "Ad blockers are not allowed" popups and 5-second loading delays is stacking two or more adblockers (for example, keeping AdBlock Plus + Privacy Badger + a sponsor extension active alongside SWEEPR)."
- Draft: "Two blockers on one profile is the most common cause of the YouTube warning and the 5-second delay. Each one tries to answer YouTube's ad check, and the second one breaks the first. Keep one."

### yt-AT5 (Hedged/neutral)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:220` (warning h2)
- Before: "Never Stack Adblockers & Know Chrome's 330,000 Rule Cap"
- Draft: "Use one ad blocker per browser profile"

### yt-AT6 (Filler)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:211` (comparison table cell)
- Before: "Good lightweight option; see /vs/ublock-origin-lite"
- Draft: "Free and light. Fewer YouTube fixes than Sweepr DeepBlock. See my uBlock Origin Lite comparison."

### yt-AT7 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:257` (CTA h2 (page tailored))
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Watch YouTube without ad breaks on up to 5 devices"

### yt-AT8 (Feature-not-outcome)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:258` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "One blocker for YouTube, cookie pop-ups and tracking links. Free for 7 days, no card."

### yt-AT9 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:240` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### yt-AT10 (Filler)
- Where: `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:311` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- A 20-30s MP4/WebM screen recording on youtube.com: Chrome with only Sweepr DeepBlock on, a video starting with no pre-roll. Replace the still image on /videos/block-youtube-ads-chrome-mv3 and embed it under the answer box.
- Annotated screenshot of the popup at Settings & Tabs > Engines with "Video & Page Ad Blocking" switched on, placed in step 2.
- DevTools Network screenshot filtered to "pagead|get_midroll" showing requests blocked by the extension, placed in the "Inside v1.4.1" section.
- Screenshot of chrome://extensions with a second blocker turned off, placed in step 1.

## Content (UX writing principles)

- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:185 says enforcement-modal cleanup lives in deepstealth-main.js; website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:198 says initYouTubeAdShield() in deepblock-content.js does it. extension/content/deepblock-content.js:956-957 holds the ytd-enforcement-message-view-model selector. | **fix:** Name the file once, correctly: "deepblock-content.js removes the warning box".
- **principle:** Focus on User Outcomes, Not Features | **status:** Fail | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:196-198 lead with rule numbers (#7, #8, #51, #40, #9-#12) before saying what the reader sees. | **fix:** Lead each bullet with the result ("No pre-roll ads", "No warning box"), then the rule detail inside <details>.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:175); the direct answer box is at website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:184. Mobile doc height 7321px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 184) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 12.61 over 468 words (target <= 8). Intro at website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:176 ("static declarativeNetRequest rulesets", "MAIN-world player sanitization"); answer at website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:185 lists 4 DNR URL patterns before telling the reader what to do. | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Prioritize Action-Oriented Labels | **status:** Fail | **evidence:** Step list at website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:227 has no install step; it assumes the extension is already there. | **fix:** Add step 1: "Add Sweepr DeepBlock to your browser" as a button to /download?install=1, then the existing steps.

## UX laws

- **law:** Information Scent | **status:** Fail | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:178 "Watch: ... Walkthrough" opens a noindex page (videos/block-youtube-ads-chrome-mv3.html, robots noindex) that shows a single PNG and VideoObject schema with contentUrl pointing at the HTML page itself. | **fix:** Remove the link until a real video file exists; then link straight to it.
- **law:** Cognitive Bias | **status:** Needs Work | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:222 "communities repeatedly confirm the #1 cause" with no link; website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:220,244 "330,000 rule cap" with no source. | **fix:** Link the Chrome declarativeNetRequest docs for the rule limit and 2 named Reddit threads, or cut the claims.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:257, 2 buttons), Related cards (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:266, 6 cards) and Next Steps (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:296, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.json tapUnder24 desktop=3 mobile=2; samples: /vs/ublock-origin-lite 164x20; Chromium on Linux & Ubuntu 225x20; Google Chrome MV3 Setup 210x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 7321px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.json mobile.docHeightPx; website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking (pro_ad_and_video_shield), which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:306 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:347-350 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** The reader wants ads gone now, but no step tells them to install; the first install CTA in <main> comes after the FAQ. | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:231-233 (steps start with "Remove or disable competing adblockers"); CTA at website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:261 | **fix:** Step 1 becomes "Add Sweepr DeepBlock to Chrome" with a button to /download?install=1; then the existing 3 steps.
- **stage:** Onboarding | **issue:** Step 3 (clear youtube.com site data) has no "how do I know it worked" check. | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:233 | **fix:** Add: "Reload a video. If it starts with no ad and no warning box, you are done."

## Technical SEO

- **issue:** Guide links a noindex, prune-gated /videos page as if it were a video. | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:178; videos/block-youtube-ads-chrome-mv3.html robots noindex | **fix:** Drop the link until the /videos gate clears (~24 Dec) and the page carries a real video file.
- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:36 (JSON-LD dateModified) vs website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "Watch: Block YouTube Ads on Chrome MV3 Walkthrough" link (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:177-179): leads to a still image, not a video.
- "Verified Research" badge (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:240): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:296-315): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:296). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-block-youtube-ads-chrome-manifest-v3-2026 | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Remove the fake video walkthrough link (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html; pillar A; Information Scent; effort Low, impact High): Delete website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:177-179 until a real recording ships.
- **P0** Add an install step (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html; pillar B; Prioritize Action-Oriented Labels; effort Low, impact High): Insert step 1 "Add Sweepr DeepBlock to Chrome" with a .btn-go link to /download?install=1.
- **P0** Put the answer first (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 184) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P1** Record the YouTube proof clip (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html, website/videos/block-youtube-ads-chrome-mv3.html; pillar A; Aesthetic-Usability Effect; effort Med, impact High): Capture the 20-30s clip and 3 screenshots listed in proofOfWork; embed under the answer box.
- **P1** Source or cut the 330,000 and "#1 cause" claims (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html; pillar A; Cognitive Bias; effort Low, impact Med): Link the Chrome DNR rule-limit docs and named threads, or rewrite as in aiTells AT4/AT5.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### yt-AT1 (hero intro, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:176`)
- **Before:** Chrome's transition to Manifest V3 replaced blocking webRequest hooks with static declarativeNetRequest rulesets. Understanding why stacked blockers fail, and how DNR plus MAIN-world player sanitization works, keeps YouTube fast and clean.
- **Final:** An MV3 blocker can still stop YouTube ads in Chrome. Sweepr DeepBlock deletes the ad list from YouTube's video data before the player loads. Keep it as your only blocker: two blockers fighting can trigger YouTube's warning.
- **Iteration note:** R1 caught: 'Run one ad blocker, not two' works unchanged on the YouTube CPU guide; R2 fixed it and was approved.

### yt-AT2 (answer box, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:185`)
- **Before:** Run one dedicated Manifest V3 blocker rather than stacking multiple extensions. SWEEPR Deepblock v1.4.1 combines static DNR rules targeting YouTube ad endpoints (||youtube.com/api/stats/ads, ||youtube.com/pagead/, ||youtube.com/get_midroll_, and ||imasdk.googleapis.com^) with MAIN-world /youtubei/v1/player payload sanitization and enforcement-modal cleanup in deepstealth-main.js.
- **Final:** Turn off every other ad blocker, then add Sweepr DeepBlock. It blocks the calls YouTube uses to load ads and deletes the ad list from the video data before the player starts. Still see ads? Check Video & Page Ad Blocking is on in the popup.
- **Iteration note:** R1 caught: 'Still see a warning? Clear site data for youtube.com and reload.' is not in this guide's steps (lines 225-229); the real step 2 is checking Video & Page Ad...; R2 fixed it and was approved.

### yt-AT3 (hero secondary link, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:178`)
- **Before:** Watch: Block YouTube Ads on Chrome MV3 Walkthrough →
- **Final:** Remove the link until a real screen recording exists. videos/block-youtube-ads-chrome-mv3.html:141-143 shows one still image (slide-2-video-streaming.png) under "Video Walkthrough Preview".
- **Iteration note:** R1 approved the removal: the 'Watch' link promises a walkthrough but the target shows a single still image.

### yt-AT4 (stacking warning, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:222`)
- **Before:** Reddit's r/uBlockOrigin and r/Adblock communities repeatedly confirm the #1 cause of YouTube "Ad blockers are not allowed" popups and 5-second loading delays is stacking two or more adblockers (for example, keeping AdBlock Plus + Privacy Badger + a sponsor extension active alongside SWEEPR).
- **Final:** Threads on r/uBlockOrigin and r/Adblock often blame two blockers on one profile for the YouTube warning and the 5-second delay. Each tries to answer YouTube's ad check, and the second breaks the first. Keep one.
- **Iteration note:** R1 caught: 'is the most common cause' is unbacked; the source attributes it to r/uBlockOrigin and r/Adblock; R2 fixed it and was approved.

### yt-AT5 (warning h2, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:220`)
- **Before:** Never Stack Adblockers & Know Chrome's 330,000 Rule Cap
- **Final:** Use one ad blocker per browser profile
- **Iteration note:** R1 approved: one clear rule as the heading; the 330,000-cap detail stays in the body where it belongs.

### yt-AT6 (comparison table cell, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:211`)
- **Before:** Good lightweight option; see /vs/ublock-origin-lite
- **Final:** Free, open source and light. See my uBlock Origin Lite comparison for YouTube.
- **Iteration note:** R1 caught: 'Fewer YouTube fixes than Sweepr DeepBlock' is an unbacked comparative about a rival (uBOL has its own YouTube scriptlets); R2 fixed it and was approved.

### yt-AT7 (CTA h2 (page tailored), `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:257`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Watch YouTube without ad breaks on up to 5 devices
- **Iteration note:** R1 approved: page-specific outcome replaces the template heading.

### yt-AT8 (closing CTA block paragraph, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:258`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock deletes YouTube's ad list before the player loads, rejects 160 cookie banner systems and strips 229 link tags. Free for 7 days, no card.
- **Iteration note:** R1 caught: 'One blocker for YouTube, cookie pop-ups and tracking links' fits AdGuard unchanged; R2 fixed it and was approved.

### yt-AT9 (FAQ section badge, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:240`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### yt-AT10 (Next Steps card 3 microcopy, `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html:311`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep YouTube ad blocking after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Added registry conflict `CRM-install-param`: New step 1 button "Add Sweepr DeepBlock to Chrome" linking to /download?install=1. Why: New install-CTA link target with the registered ?install= parameter; keep the name.
