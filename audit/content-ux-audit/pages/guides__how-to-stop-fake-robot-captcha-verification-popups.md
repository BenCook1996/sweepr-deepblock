# /guides/how-to-stop-fake-robot-captcha-verification-popups: audit

- File: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=C, E=C

**Rationale:** Rightly puts the free browser fix (revoke notifications) as step 1 and admits the extension does not hook Notification.requestPermission. Domains cited exist in static_ads_and_trackers.json. But the most dangerous fake-CAPTCHA variant (ClickFix: paste a command into Run/PowerShell) is only mentioned in the last FAQ line, and there is no screenshot of what a fake prompt looks like.

**Summary:** Correct priorities in the steps, wrong priorities in the intro: the malware-grade ClickFix warning is buried.

## AI tells and copy rewrites (draft round)

### captcha-AT1 (Em-dash)
- Where: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:176` (hero intro)
- Before: "Fake "Click Allow to prove you are not a robot" overlays trick users into granting browser push-notification permissions—turning Chrome or Edge into a desktop ad billboard even when tabs are closed."
- Draft: "A real CAPTCHA never asks you to click "Allow" on notifications, and never asks you to paste a command into Windows. If you see either, close the tab. If you already clicked Allow, step 1 below removes it."

### captcha-AT2 (Em-dash)
- Where: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:182` (answer box)
- Before: "Combine network-level ad blocking with a browser notification permission reset. SWEEPR Deepblock v1.4.1 blocks known third-party push-ad and popunder networks (such as rvrpushserv.com, adpushup.com, popads.net, and propellerads.com) and closes spawned popunder tabs via POPUNDER_TAB_URL_REGEX—though it does not hook Notification.requestPermission directly, so you must also revoke any already-granted sites in chrome://settings/content/notifications."
- Draft: "Open chrome://settings/content/notifications and remove any site you do not know. Set the default to "Don't allow sites to send notifications". Then add Sweepr DeepBlock to block the ad networks that send you to these pages. It cannot stop the "Allow" prompt itself."

### captcha-AT3 (Hedged/neutral)
- Where: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:217` (warning h2)
- Before: "If You Already Clicked "Allow", An Adblocker Alone Won't Stop OS Alerts"
- Draft: "Already clicked Allow? Do this first"

### captcha-AT4 (Swap Test fail)
- Where: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:241` (FAQ question)
- Before: "How do I combine network DNR blocking with Chrome permission resets (notifications/location) to stop popunders and fake CAPTCHA traps?"
- Draft: "Do I need both the extension and the browser setting?"

### captcha-AT5 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:254` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Block the ad networks behind fake CAPTCHAs, on up to 5 devices"

### captcha-AT6 (Feature-not-outcome)
- Where: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:255` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks known push-spam and pop-under networks and closes pop-under tabs. You still need to turn off notification prompts (step 1). Free for 7 days, no card."

### captcha-AT7 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:237` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### captcha-AT8 (Filler)
- Where: `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:300` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Annotated screenshot of a fake "Click Allow if you are not a robot" page next to a real Cloudflare Turnstile check, with the tell-tale differences circled. Under the answer box.
- Screenshot of chrome://settings/content/notifications with the "Don't allow" option selected, in step 1.

## Content (UX writing principles)

- **principle:** Front-Load Information | **status:** Fail | **evidence:** ClickFix (paste-a-command scam) appears only at website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:246, the last FAQ answer. | **fix:** Name it in the intro (AT1) and in the answer box.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:175); the direct answer box is at website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:181. Mobile doc height 6875px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 12.83 over 449 words (target <= 8). website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:182 "POPUNDER_TAB_URL_REGEX", "Notification.requestPermission"; website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:194 checkAndClosePopunderTab. | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-stop-fake-robot-captcha-verification-popups.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 2 em-dashes in website/guides/how-to-stop-fake-robot-captcha-verification-popups.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:230 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Error Prevention | **status:** Needs Work | **evidence:** No visual of a fake prompt; readers must match text descriptions (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:176,191). | **fix:** proofOfWork item 1.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:254, 2 buttons), Related cards (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:263, 6 cards) and Next Steps (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:285, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-stop-fake-robot-captcha-verification-popups.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-stop-fake-robot-captcha-verification-popups.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6875px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-stop-fake-robot-captcha-verification-popups.json mobile.docHeightPx; website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-stop-fake-robot-captcha-verification-popups.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:295 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:336-339 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** Good stage fit: free fix first, product third (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:228-230). Keep this order on other guides. | **evidence:** website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:228-230 | **fix:** Keep.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:36 (JSON-LD dateModified) vs website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-stop-fake-robot-captcha-verification-popups.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:188): decorative.
- FAQ at website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:241-242 duplicates the malvertising guide FAQ (guides/how-to-stop-malvertising-popunders-and-redirects.html:241) word for word in its question.
- "Verified Research" badge (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:237): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:285-304): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:285). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-stop-fake-robot-captcha-verification-popups | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Front-load the ClickFix warning (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html; pillar B; Front-Load Information; effort Low, impact High): AT1 rewrite at line 176.
- **P0** Put the answer first (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### captcha-AT1 (hero intro, `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:176`)
- **Before:** Fake "Click Allow to prove you are not a robot" overlays trick users into granting browser push-notification permissions—turning Chrome or Edge into a desktop ad billboard even when tabs are closed.
- **Final:** A real CAPTCHA never asks you to click "Allow" on notifications. If one does, close the tab. If you already clicked Allow, step 1 below removes it.
- **Iteration note:** R1 caught: 'never asks you to paste a command into Windows' is a real threat but this guide has no section on it, and 'step 1 below' only fixes notifications; R2 fixed it and was approved.

### captcha-AT2 (answer box, `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:182`)
- **Before:** Combine network-level ad blocking with a browser notification permission reset. SWEEPR Deepblock v1.4.1 blocks known third-party push-ad and popunder networks (such as rvrpushserv.com, adpushup.com, popads.net, and propellerads.com) and closes spawned popunder tabs via POPUNDER_TAB_URL_REGEX—though it does not hook Notification.requestPermission directly, so you must also revoke any already-granted sites in chrome://settings/content/notifications.
- **Final:** Open chrome://settings/content/notifications and remove any site you do not know. Set the default to "Don't allow sites to send notifications". Then add Sweepr DeepBlock to block the ad networks that send you to these pages. It cannot stop the "Allow" prompt itself.
- **Iteration note:** R1 approved: opens with the exact settings path and Chrome's own label, then states the limit (no hook on the Allow prompt) honestly.

### captcha-AT3 (warning h2, `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:217`)
- **Before:** If You Already Clicked "Allow", An Adblocker Alone Won't Stop OS Alerts
- **Final:** Already clicked Allow? Remove the site's permission first
- **Iteration note:** R1 caught: 'Do this first' hides the action; R2 fixed it and was approved.

### captcha-AT4 (FAQ question, `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:241`)
- **Before:** How do I combine network DNR blocking with Chrome permission resets (notifications/location) to stop popunders and fake CAPTCHA traps?
- **Final:** Do I need both the extension and the browser setting?
- **Iteration note:** R1 approved: the reader's real question replaces a 20-word jargon question.

### captcha-AT5 (closing CTA block h2, `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:254`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Block the ad networks behind fake CAPTCHAs, on up to 5 devices
- **Iteration note:** R1 approved: page-specific outcome that does not overclaim.

### captcha-AT6 (closing CTA block paragraph, `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:255`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks known push-spam and pop-under networks and closes pop-under tabs. You still need to turn off notification prompts (step 1). Free for 7 days, no card.
- **Iteration note:** R1 approved: names both mechanisms and the step the reader still has to do.

### captcha-AT7 (FAQ section badge, `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:237`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### captcha-AT8 (Next Steps card 3 microcopy, `website/guides/how-to-stop-fake-robot-captcha-verification-popups.html:300`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep push-spam network blocking after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
