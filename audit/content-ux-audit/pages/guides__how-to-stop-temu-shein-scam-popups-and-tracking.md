# /guides/how-to-stop-temu-shein-scam-popups-and-tracking: audit

- File: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html`
- Grade: **C**
- Pillars: A=D, B=C, C=C, D=D, E=D

**Rationale:** The body is accurate: it says v1.4.1 has no scam-store or countdown detector, which matches the code (extraSlopDomains stored at background.js:290 but read by no content script; BRIEF correction). The weakness is scent: the slug says "scam-popups" while the limit sits low at line 217-219, and no Temu or Shein rule exists (0 matches in static_ads_and_trackers.json), so the page relies on generic pixel and param blocking. FKGL 13.65, 3 em-dashes, status card above the h1. [Verifier: raised from D because its D rested on a contradiction with a "fake-shop warnings" feature that does not exist (BRIEF correction); the page is accurate, and its remaining defects (slug scent, FKGL 13.65, status card above h1) match the C-graded X/Twitter guide, whose slug also promises protection the body declines]

**Summary:** Accurate, honest body under a slug that over-promises scam protection; the false claims sit on other pages (/, /pricing, /vs/*), not here.

## AI tells and copy rewrites (draft round)

### temu-AT1 (Filler)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:176` (hero intro)
- Before: "Aggressive e-commerce platforms follow you across news sites with retargeting banners, wrap shared links in multi-tag affiliate parameters, and drop spin-the-wheel overlays on arrival. Here is exactly what an MV3 blocker stops."
- Draft: "Looked at Temu once and now see it everywhere? That is retargeting. Sweepr DeepBlock blocks the trackers that make it work and strips tags from shop links. It does not judge whether a shop is a scam; you still check that yourself."

### temu-AT2 (Em-dash)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:219` (scope box)
- Before: "SWEEPR Deepblock v1.4.1 does not include a merchant trustworthiness scanner, fake-review analyzer, or countdown-timer detector—it is a pure Manifest V3 ad blocker, cookie auto-rejector, URL parameter stripper, and tab RAM manager."
- Draft: "Sweepr DeepBlock v1.4.1 does not check whether a shop is real, spot fake reviews or flag fake countdowns. It blocks ads and trackers, rejects cookie banners, cleans links and puts idle tabs to sleep."

### temu-AT3 (Em-dash)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:230` (step 3)
- Before: "Check merchant credibility manually before checkout: Do not rely on any adblocker to vet storefront legitimacy—check independent reviews, return addresses, and use credit card / PayPal buyer protection."
- Draft: "Check the shop before you pay. Read reviews on other sites. Look for a UK return address. Pay by credit card or PayPal so you can get your money back."

### temu-AT4 (Em-dash)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:246` (FAQ answer)
- Before: "Yes—unless you accidentally zap the page body or checkout wrapper."
- Draft: "Yes, unless you hid the whole page by mistake. To undo, open Sweepr DeepBlock, go to Lists & Tabs > Hidden and remove the last rule for that site."

### temu-AT5 (Swap Test fail)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:241` (FAQ question)
- Before: "What can an MV3 adblocker actually stop on Temu/Shein (third-party pixels, tracking params, popup overlays) vs manual merchant checks?"
- Draft: "What can it stop on Temu and Shein?"

### temu-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:254` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Stop shopping ads following you, on up to 5 devices"

### temu-AT7 (Feature-not-outcome)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:255` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks the retargeting pixels and strips tracking tags from shop links. Free for 7 days, no card."

### temu-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:237` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### temu-AT9 (Filler)
- Where: `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:300` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Screenshot of a UK news page with a Temu retargeting banner, then the same page with Sweepr DeepBlock on.
- Screenshot of a shared Temu link before and after (tags stripped in the address bar).
- Before/after of the spin-the-wheel modal hidden with Element Zapper on temu.com.

## Content (UX writing principles)

- **principle:** Front-Load Information | **status:** Fail | **evidence:** "No scam-store detector" sits at website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:217-219; the h1 (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:175) and slug say "scam popups". | **fix:** AT1 rewrite puts the limit in the intro.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:175); the direct answer box is at website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:181. Mobile doc height 6741px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 13.65 over 475 words (target <= 8). website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:182 lists bat.bing.com, fbevents.js, yclid; website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:193 lists 6 rule ID ranges. | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-stop-temu-shein-scam-popups-and-tracking.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 3 em-dashes in website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:228 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Information Scent | **status:** Fail | **evidence:** Slug "...stop-temu-shein-scam-popups..." vs website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:219 "does not include a merchant trustworthiness scanner". | **fix:** Keep slug (registry); fix intro and answer now; tribunal the title.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:254, 2 buttons), Related cards (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:263, 6 cards) and Next Steps (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:285, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-stop-temu-shein-scam-popups-and-tracking.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-stop-temu-shein-scam-popups-and-tracking.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6741px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-stop-temu-shein-scam-popups-and-tracking.json mobile.docHeightPx; website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-stop-temu-shein-scam-popups-and-tracking.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** Other pages sell the scam/AI-slop protection this guide correctly says does not exist (/, /pricing, /vs/*, 10 /solutions pages). | **evidence:** website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:217-219 (accurate) vs website/index.html:403, website/pricing.html:404, website/vs/adblock-plus.html:331 (false); extension/background.js:290-300 extraSlopDomains unused by content scripts. | **fix:** No change to this page's limitation text. Fix the false claims on the other pages (see their P0 actions). Move the limit into the intro with aiTells final temu-AT1.
- **issue:** The steps rely on Video & Page Ad Blocking, Tracker-Free Links and Element Zapper, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:295 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:336-339 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Retention/Renewal | **issue:** A reader who installed because / or /vs/* promised AI-slop filtering lands here and learns it does not exist: refund risk created by the other pages. | **evidence:** website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:219 | **fix:** Delete the false AI-slop claims at website/index.html:340/403 and website/pricing.html:404 (their P0 actions); keep this page's honest limit.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:36 (JSON-LD dateModified) vs website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-stop-temu-shein-scam-popups-and-tracking.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:188): decorative.
- Table row "Merchant legitimacy / product quality" (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:210): repeats the scope box.
- "Verified Research" badge (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:237): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:285-304): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-notes-SOT | **proposedChange:** None for this page. Confirm in CL-notes-SOT that AI-slop/scam filtering and fake-shop warnings are not v1.4.1 features (already corrected in BRIEF, 4 Dec). | **why:** Keeps the source of truth aligned with this guide, which is accurate.
- **registryId:** SEO-guides__how-to-stop-temu-shein-scam-popups-and-tracking | **proposedChange:** Title to "Block Temu & Shein Retargeting Ads and Tracking Links" (drop "Popups" scam framing). | **why:** Title promises scam protection the body denies.
- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:285). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-stop-temu-shein-scam-popups-and-tracking | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Put the honest scope in the intro (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html, notes.md; pillar A; Information Scent; effort Low, impact High): Apply aiTells final temu-AT1 at website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:181 so the "does not judge whether a shop is a scam" limit is in the first screen. No CL-notes-SOT change needed for this page.
- **P0** Put the answer first (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### temu-AT1 (hero intro, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:176`)
- **Before:** Aggressive e-commerce platforms follow you across news sites with retargeting banners, wrap shared links in multi-tag affiliate parameters, and drop spin-the-wheel overlays on arrival. Here is exactly what an MV3 blocker stops.
- **Final:** Temu ads follow you because tracking pixels on other sites report what you viewed. Sweepr DeepBlock blocks those pixels and strips tags like fbclid and ttclid from shop links. It does not judge whether a shop is a scam; you still check that yourself.
- **Iteration note:** R1 caught: opening with a question delays the answer; R2 fixed it and was approved.

### temu-AT2 (scope box, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:219`)
- **Before:** SWEEPR Deepblock v1.4.1 does not include a merchant trustworthiness scanner, fake-review analyzer, or countdown-timer detector—it is a pure Manifest V3 ad blocker, cookie auto-rejector, URL parameter stripper, and tab RAM manager.
- **Final:** Sweepr DeepBlock v1.4.1 does not check whether a shop is real, spot fake reviews or flag fake countdowns. It blocks ads and trackers, rejects cookie banners, cleans links and puts idle tabs to sleep.
- **Iteration note:** R1 approved: honest non-feature list that matches the brief's correction (no scam or fake-shop checks in v1.4.1); em-dash gone.

### temu-AT3 (step 3, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:230`)
- **Before:** Check merchant credibility manually before checkout: Do not rely on any adblocker to vet storefront legitimacy—check independent reviews, return addresses, and use credit card / PayPal buyer protection.
- **Final:** Check the shop before you pay. Read reviews on other sites. Look for a UK return address. Pay by credit card or PayPal so you can claim a refund if the order never comes.
- **Iteration note:** R1 caught: 'so you can get your money back' guarantees an outcome; R2 fixed it and was approved.

### temu-AT4 (FAQ answer, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:246`)
- **Before:** Yes—unless you accidentally zap the page body or checkout wrapper.
- **Final:** Yes, unless you hid the whole page by mistake. To undo, open Sweepr DeepBlock, go to Lists & Tabs > Hidden and remove the last rule for that site.
- **Iteration note:** R1 approved: adds the exact undo path (Lists & Tabs > Hidden), verified in popup.html:1047, 1102.

### temu-AT5 (FAQ question, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:241`)
- **Before:** What can an MV3 adblocker actually stop on Temu/Shein (third-party pixels, tracking params, popup overlays) vs manual merchant checks?
- **Final:** What can it stop on Temu and Shein?
- **Iteration note:** R1 approved: short reader question.

### temu-AT6 (closing CTA block h2, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:254`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Stop shopping ads following you, on up to 5 devices
- **Iteration note:** R1 approved: names the reader's problem (retargeting) as the outcome.

### temu-AT7 (closing CTA block paragraph, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:255`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks the retargeting pixels and strips tracking tags from shop links. Free for 7 days, no card.
- **Iteration note:** R1 approved: two DeepBlock mechanisms and no scam-filter claim.

### temu-AT8 (FAQ section badge, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:237`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### temu-AT9 (Next Steps card 3 microcopy, `website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:300`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep retargeting pixel blocking after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade D -> C.** raised from D because its D rested on a contradiction with a "fake-shop warnings" feature that does not exist (BRIEF correction); the page is accurate, and its remaining defects (slug scent, FKGL 13.65, status card above h1) match the C-graded X/Twitter guide, whose slug also promises protection the body declines
- Corrected privacyPricing[0] -> issue: "Other pages sell the scam/AI-slop protection this guide correctly says does not exist (/, /pricing, /vs/*, 10 /solutions pages)."; evidence: "website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:217-219 (accurate) vs website/index.html:403, website/pricing.html:404, website/vs/adblock-plus.html:331 (false); extension/background.js:290-300 extraSlopDomains unused by content scripts."; fix: "No change to this page's limitation text. Fix the false claims on the other pages (see their P0 actions). Move the limit into the intro with aiTells final temu-AT1."
- Corrected lifecycle[0] -> issue: "A reader who installed because / or /vs/* promised AI-slop filtering lands here and learns it does not exist: refund risk created by the other pages."; fix: "Delete the false AI-slop claims at website/index.html:340/403 and website/pricing.html:404 (their P0 actions); keep this page's honest limit."
- Corrected registryConflicts[0] -> proposedChange: "None for this page. Confirm in CL-notes-SOT that AI-slop/scam filtering and fake-shop warnings are not v1.4.1 features (already corrected in BRIEF, 4 Dec)."; why: "Keeps the source of truth aligned with this guide, which is accurate."
- Corrected actions[0] -> title: "Put the honest scope in the intro"; fix: "Apply aiTells final temu-AT1 at website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html:181 so the "does not judge whether a shop is a scam" limit is in the first screen. No CL-notes-SOT change needed for this page."
- Corrected gradeRationale: "The body is accurate: it says v1.4.1 has no scam-store or countdown detector, which matches the code (extraSlopDomains stored at background.js:290 but read by no content script; BRIEF correction). The weakness is scent: the slug says "scam-popups" while the limit sits low at line 217-219, and no Temu or Shein rule exists (0 matches in static_ads_and_trackers.json), so the page relies on generic pixel and param blocking. FKGL 13.65, 3 em-dashes, status card above the h1. [Verifier: raised from D because its D rested on a contradiction with a "fake-shop warnings" feature that does not exist (BRIEF correction); the page is accurate, and its remaining defects (slug scent, FKGL 13.65, status card above h1) match the C-graded X/Twitter guide, whose slug also promises protection the body declines]"
- Corrected summary: "Accurate, honest body under a slug that over-promises scam protection; the false claims sit on other pages (/, /pricing, /vs/*), not here."
