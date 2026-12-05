# /guides/how-to-block-twitch-midroll-commercials-without-black-screen: audit

- File: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html`
- Grade: **C**
- Pillars: A=B, B=C, C=C, D=D, E=D

**Rationale:** The most honest page in the batch: it says the product ships zero Twitch SSAI rules and names the tools that work. But the closing CTA sells a trial to readers just told it will not solve their problem, it omits that static rule #13923 blocks edge.ads.twitch.tv on twitch.tv itself, and the glossary says SSAI is handled cleanly.

**Summary:** Honest answer, wrong ending: the reader learns the product does not fix Twitch, then gets a generic trial pitch.

## AI tells and copy rewrites (draft round)

### twitch-AT1 (Em-dash)
- Where: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:176` (hero intro)
- Before: "Twitch injects commercials directly into live HLS video playlists (Server-Side Ad Insertion). Here is the honest engineering breakdown of why static MV3 rules cannot strip Twitch SSAI natively—and what actually works."
- Draft: "Short answer: Sweepr DeepBlock can't block Twitch's mid-roll ads, and neither can most Chrome ad blockers. Twitch puts the ads inside the live video. Below are the tools that do work and what each costs you."

### twitch-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:182` (answer box)
- Before: "Live Twitch pre-roll and mid-roll commercials are stitched server-side into the HLS stream via usher.ttvnw.net, not loaded from third-party ad networks like DoubleClick. SWEEPR Deepblock v1.4.1 ships zero Twitch HLS SSAI proxy rules; it blocks third-party display/VAST banners and popunders on embedded wikis, while live Twitch stream mid-rolls require community-maintained scriptlets like ryanbr/TwitchAdSolutions (VAFT) or a proxy like TTV LOL PRO."
- Draft: "Twitch adds its ads to the live video itself, so blocking ad servers does nothing. Your options: Twitch Turbo or a channel sub (no ads at all), TTV LOL PRO (keeps quality, can stutter) or the VAFT script (drops to 360p during ads). Sweepr DeepBlock does not fix this."

### twitch-AT3 (Em-dash)
- Where: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:195` (architecture bullet)
- Before: "What live Twitch streams require: Dedicated HLS-playlist manipulators—specifically video-swap-new or VAFT from github.com/ryanbr/TwitchAdSolutions (typically loaded via uBlock Origin on Firefox or Violentmonkey userscripts) or TTV LOL PRO proxy routing."
- Draft: "What works on live streams: a tool that swaps the video during ads. VAFT (a userscript) or TTV LOL PRO (a proxy)."

### twitch-AT4 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:254` (CTA h2 (page tailored))
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Block ads on game wikis and stream portals on up to 5 devices"

### twitch-AT5 (Swap Test fail)
- Where: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:241` (FAQ question)
- Before: "Why do generic MV3 adblockers show Twitch purple screens or 360p drops without VAFT/TTV LOL PRO workarounds?"
- Draft: "Why do I get a purple screen on Twitch?"

### twitch-AT6 (Feature-not-outcome)
- Where: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:255` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock can't remove Twitch's own mid-rolls. It does block video ads and pop-unders on Fandom, Fextralife and other wikis. Free for 7 days, no card."

### twitch-AT7 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:237` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### twitch-AT8 (Filler)
- Where: `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:300` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Disclose rule #13923 (||edge.ads.twitch.tv^ in extension/rules/static_ads_and_trackers.json:13239) and test whether it causes the purple screen; publish the result with a screenshot.
- Screenshot of the popup site toggle paused on twitch.tv (Alt+Shift+S), in step 1.

## Content (UX writing principles)

- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Fail | **evidence:** website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:182 "ships zero Twitch HLS SSAI proxy rules" vs website/glossary/index.html:270 "cleans residual pre-roll containers without tripping player warnings" under the SSAI definition. | **fix:** Glossary SSAI entry must say Twitch is not covered (see glossary audit).
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:175); the direct answer box is at website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:181. Mobile doc height 7066px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 12.55 over 542 words (target <= 8). website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:182 "stitched server-side into the HLS stream via usher.ttvnw.net"; website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:195 "HLS-playlist manipulators". | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-block-twitch-midroll-commercials-without-black-screen.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 2 em-dashes in website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:219, website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:228 tells Mac users to press Alt+Shift+S; extension/manifest.json:62-66 sets the Mac shortcut to MacCtrl+Shift+S (Control, not Option). | **fix:** Write the shortcut as "Alt+Shift+S (Windows, Linux) or Control+Shift+S (Mac)" everywhere on the page.
- **principle:** Prioritize Action-Oriented Labels | **status:** Fail | **evidence:** Step list at website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:224 has no install step; it assumes the extension is already there. | **fix:** Add step 1: "Add Sweepr DeepBlock to your browser" as a button to /download?install=1, then the existing steps.

## UX laws

- **law:** Fogg Behavior Model | **status:** Fail | **evidence:** CTA website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:258 "Start 7-Day Free Trial" after the page says the product cannot do the job (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:207). | **fix:** Tailored CTA (AT4 + cta_p draft) aimed at wiki and portal ads, or a soft link "See what it does block".
- **law:** Peak-End Rule | **status:** Needs Work | **evidence:** Page ends on a generic 36,019-rule pitch (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:255). | **fix:** End with the comparison table recap and the wiki use case.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:254, 2 buttons), Related cards (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:263, 6 cards) and Next Steps (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:285, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-block-twitch-midroll-commercials-without-black-screen.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 7066px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-block-twitch-midroll-commercials-without-black-screen.json mobile.docHeightPx; website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-block-twitch-midroll-commercials-without-black-screen.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking and Element Zapper (for wiki embeds only), which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:295 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:336-339 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** Wrong-stage CTA: trial pitch for a problem it does not solve risks refunds and churn on day 8. | **evidence:** website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:258 | **fix:** See uxLawIssues Fogg fix.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:36 (JSON-LD dateModified) vs website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-block-twitch-midroll-commercials-without-black-screen.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:188): decorative.
- "Verified Research" badge (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:237): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:285-304): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:285). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-block-twitch-midroll-commercials-without-black-screen | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Tailor the Twitch CTA (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html; pillar E; Fogg Behavior Model; effort Low, impact Med): Replace CTA h2 and paragraph with AT4 and the tailored paragraph.
- **P0** Put the answer first (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P0** Fix the Mac shortcut (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html; pillar B; Error Prevention; effort Low, impact Med): Replace each bare "Alt+Shift+S" with "Alt+Shift+S (Control+Shift+S on Mac)".
- **P1** Disclose and test rule #13923 on twitch.tv (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html, extension/rules/static_ads_and_trackers.json; pillar A; Error Prevention; effort Med, impact Med): proofOfWork item 1.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### twitch-AT1 (hero intro, `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:176`)
- **Before:** Twitch injects commercials directly into live HLS video playlists (Server-Side Ad Insertion). Here is the honest engineering breakdown of why static MV3 rules cannot strip Twitch SSAI natively—and what actually works.
- **Final:** To skip Twitch mid-rolls without a purple screen, you need Twitch Turbo or a tool that gets around the ads in the stream (VAFT or TTV LOL PRO). Sweepr DeepBlock can't do it, because Twitch puts the ads inside the live video.
- **Iteration note:** R1 caught: cut 'Short answer:' and 'Below are the tools...'; R2 fixed it and was approved.

### twitch-AT2 (answer box, `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:182`)
- **Before:** Live Twitch pre-roll and mid-roll commercials are stitched server-side into the HLS stream via usher.ttvnw.net, not loaded from third-party ad networks like DoubleClick. SWEEPR Deepblock v1.4.1 ships zero Twitch HLS SSAI proxy rules; it blocks third-party display/VAST banners and popunders on embedded wikis, while live Twitch stream mid-rolls require community-maintained scriptlets like ryanbr/TwitchAdSolutions (VAFT) or a proxy like TTV LOL PRO.
- **Final:** Twitch adds its ads to the live video itself, so blocking ad servers does nothing. Your options: Twitch Turbo (no ads anywhere) or a channel sub (no ads on that channel), TTV LOL PRO (keeps quality, can stutter) or the VAFT script (drops to 360p during ads). Sweepr DeepBlock does not fix this.
- **Iteration note:** R1 caught: 'a channel sub (no ads at all)' is wrong; a sub removes ads on that channel only; R2 fixed it and was approved.

### twitch-AT3 (architecture bullet, `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:195`)
- **Before:** What live Twitch streams require: Dedicated HLS-playlist manipulators—specifically video-swap-new or VAFT from github.com/ryanbr/TwitchAdSolutions (typically loaded via uBlock Origin on Firefox or Violentmonkey userscripts) or TTV LOL PRO proxy routing.
- **Final:** What works on live streams: VAFT, a userscript that switches to a backup stream during ads, or TTV LOL PRO, a proxy that fetches the stream from an ad-free region.
- **Iteration note:** R1 caught: TTV LOL PRO does not 'swap the video'; it proxies the playlist through an ad-free region (table at line ~205); R2 fixed it and was approved.

### twitch-AT4 (CTA h2 (page tailored), `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:254`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Block ads on game wikis and stream portals on up to 5 devices
- **Iteration note:** R1 approved: makes the CTA honest by naming what DeepBlock does help with around Twitch (wikis, portals).

### twitch-AT5 (FAQ question, `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:241`)
- **Before:** Why do generic MV3 adblockers show Twitch purple screens or 360p drops without VAFT/TTV LOL PRO workarounds?
- **Final:** Why do I get a purple screen on Twitch?
- **Iteration note:** R1 approved: the reader's literal symptom as the question.

### twitch-AT6 (closing CTA block paragraph, `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:255`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock can't remove Twitch's own mid-rolls. It does block video ads and pop-unders on Fandom, Fextralife and other wikis. Free for 7 days, no card.
- **Iteration note:** R1 approved: honest lead plus two named wikis from the page's own steps; passes the Swap Test.

### twitch-AT7 (FAQ section badge, `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:237`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### twitch-AT8 (Next Steps card 3 microcopy, `website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:300`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep ad blocking on game wikis after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
