# /guides/how-to-block-sponsored-ads-on-yahoo-finance: audit

- File: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=C, E=C

**Rationale:** Mechanism verified (rules #4, #5, #64, #180 exist; [id^="sda-"] is in deepblock-content.js:1122-1126), honest about first-party editorial video. But it reads like internal notes: cookie names and Next.js internals in the intro, FKGL 10.97, no screenshot of a cleaned quote page.

**Summary:** Real, Yahoo-specific engineering written for the developer, not the investor who just wants the autoplay video to stop.

## AI tells and copy rewrites (draft round)

### yahoo-AT1 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:176` (hero intro)
- Before: "Yahoo Finance pairs heavy OpenRTB header bidding and autoplay video players with server-side Ad-Shield placeholders. SWEEPR Deepblock v1.4.1 includes dedicated Yahoo Finance stealth logic to stop both ads and layout breaks."
- Draft: "Yahoo Finance plays video ads on its own and fills gaps with ad boxes that come back after you block them. I wrote Yahoo-only code in Sweepr DeepBlock to stop both, without breaking the quote tables."

### yahoo-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:182` (answer box)
- Before: "SWEEPR Deepblock v1.4.1 blocks Yahoo's ad auction endpoints via static DNR rules (#64 ||ads.yahoo.com^, #180 ||pbs.yahoo.com/openrtb2/auction, #4 ||taboola.com^, #5 ||outbrain.com^), collapses server-rendered ad wrappers in deepblock-content.js (.sda-ssr-placeholder, [id^="sda-"], .sda-ad), and runs dedicated Yahoo Ad-Shield neutralization in deepstealth-main.js."
- Draft: "Add Sweepr DeepBlock and reload Yahoo Finance. Video ads, banner slots and the Taboola and Outbrain "around the web" boxes go away, and the blank gaps close up. If a nag banner stays, clear cookies for yahoo.com once."

### yahoo-AT3 (Em-dash)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:219` (tab tip)
- Before: "Enable Auto-Hibernate Idle Tabs and add finance.yahoo.com to neverSnoozeSites only if you monitor live intraday ticks—otherwise let idle tabs discard after 10 minutes."
- Draft: "Turn on Auto-Hibernate Idle Tabs. If you watch live prices all day, add finance.yahoo.com to Never Snooze. Otherwise let idle tabs sleep after 10 minutes."

### yahoo-AT4 (Filler)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:217` (tip h2)
- Before: "Keep Live Stock Charts Awake While Snoozing Unused Research Tabs"
- Draft: "Keep your live chart awake, let other tabs sleep"

### yahoo-AT5 (Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:241` (FAQ question)
- Before: "Which social/finance feed ads can MV3 filters hide automatically vs first-party editorial cards?"
- Draft: "What will still show on Yahoo Finance?"

### yahoo-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:254` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Read Yahoo Finance without autoplay ads on up to 5 devices"

### yahoo-AT7 (Feature-not-outcome)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:255` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks Yahoo's ad auctions and closes the gaps they leave in quote pages. Free for 7 days, no card."

### yahoo-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:237` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### yahoo-AT9 (Filler)
- Where: `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:300` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Before/after screenshot of one finance.yahoo.com/quote page (e.g. a FTSE 100 stock) with autoplay video and sda- ad slots, then clean with the table intact. Under the answer box.
- Short GIF of the quote page scrolling with no layout jump after the ad slots collapse (CLS proof).

## Content (UX writing principles)

- **principle:** Focus on User Outcomes, Not Features | **status:** Fail | **evidence:** website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:191-195 explain benjiSSRContext and cookie names before the reader learns what changes on screen. | **fix:** Open the section with "What you will see: no video ads, no blank boxes, tables in place", then the details inside <details>.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:175); the direct answer box is at website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:181. Mobile doc height 6536px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 10.97 over 396 words (target <= 8). website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:176 "OpenRTB header bidding", "server-side Ad-Shield placeholders"; website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:191 "Next.js server-side rendering (benjiSSRContext)"; website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:194 cookie names thamba, benji_as_bfa. | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-block-sponsored-ads-on-yahoo-finance.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 1 em-dashes in website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:228 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Selective Attention | **status:** Needs Work | **evidence:** website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:204-210 table column "File / Rule Reference" takes a third of the width on desktop. | **fix:** Drop the third column; move file refs to a footnote line under the table.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:254, 2 buttons), Related cards (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:263, 6 cards) and Next Steps (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:285, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-block-sponsored-ads-on-yahoo-finance.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-block-sponsored-ads-on-yahoo-finance.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6536px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-block-sponsored-ads-on-yahoo-finance.json mobile.docHeightPx; website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-block-sponsored-ads-on-yahoo-finance.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking, Auto-Decline Cookie Pop-Ups, Element Zapper and Auto-Hibernate Idle Tabs, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:295 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:336-339 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Adoption | **issue:** Step 2 (clear yahoo.com cookies) gives no path. | **evidence:** website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:229 | **fix:** Add: "Click the padlock left of the address, then Cookies and site data, then Delete."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:36 (JSON-LD dateModified) vs website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-block-sponsored-ads-on-yahoo-finance.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- Third table column "File / Rule Reference" (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:204-210): internal detail; keep in a footnote.
- "Verified Research" badge (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:237): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:285-304): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:285). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-block-sponsored-ads-on-yahoo-finance | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Put the answer first (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P1** Add Yahoo quote page before/after (website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html; pillar A; Aesthetic-Usability Effect; effort Low, impact Med): proofOfWork item 1.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### yahoo-AT1 (hero intro, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:176`)
- **Before:** Yahoo Finance pairs heavy OpenRTB header bidding and autoplay video players with server-side Ad-Shield placeholders. SWEEPR Deepblock v1.4.1 includes dedicated Yahoo Finance stealth logic to stop both ads and layout breaks.
- **Final:** Yahoo Finance autoplays video ads and refills ad boxes after you block them. Sweepr DeepBlock has Yahoo-only code that clears the cookie Yahoo uses to spot blockers, so the boxes stay blocked and the gaps close.
- **Iteration note:** R1 caught: 'I wrote Yahoo-only code' is vague; name what it does (deepstealth-main.js:770-803 clears Yahoo's 'thamba' blocker-detection cookie); R2 fixed it and was approved.

### yahoo-AT2 (answer box, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:182`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks Yahoo's ad auction endpoints via static DNR rules (#64 ||ads.yahoo.com^, #180 ||pbs.yahoo.com/openrtb2/auction, #4 ||taboola.com^, #5 ||outbrain.com^), collapses server-rendered ad wrappers in deepblock-content.js (.sda-ssr-placeholder, [id^="sda-"], .sda-ad), and runs dedicated Yahoo Ad-Shield neutralization in deepstealth-main.js.
- **Final:** Add Sweepr DeepBlock and reload Yahoo Finance. Video ads, banner slots and the Taboola and Outbrain "around the web" boxes go away, and the blank gaps close up. If a nag banner stays, clear cookies for yahoo.com once.
- **Iteration note:** R1 approved: step first, names what disappears (Taboola, Outbrain, video), and keeps the source's one-off cookie tip.

### yahoo-AT3 (tab tip, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:219`)
- **Before:** Enable Auto-Hibernate Idle Tabs and add finance.yahoo.com to neverSnoozeSites only if you monitor live intraday ticks—otherwise let idle tabs discard after 10 minutes.
- **Final:** Turn on Auto-Hibernate Idle Tabs. If you watch live prices all day, open Yahoo Finance and click Keep Site Awake in Sweepr DeepBlock. Other idle tabs sleep after 10 minutes.
- **Iteration note:** R1 caught: there is no 'Never Snooze' list in the UI; the popup button is 'Keep Site Awake' (popup.js:383); R2 fixed it and was approved.

### yahoo-AT4 (tip h2, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:217`)
- **Before:** Keep Live Stock Charts Awake While Snoozing Unused Research Tabs
- **Final:** Keep your live chart awake, let other tabs sleep
- **Iteration note:** R1 approved: halves a 10-word spec heading into a plain instruction.

### yahoo-AT5 (FAQ question, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:241`)
- **Before:** Which social/finance feed ads can MV3 filters hide automatically vs first-party editorial cards?
- **Final:** What will still show on Yahoo Finance?
- **Iteration note:** R1 approved: reader's own question replaces jargon.

### yahoo-AT6 (closing CTA block h2, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:254`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Read Yahoo Finance without autoplay ads on up to 5 devices
- **Iteration note:** R1 approved: page-specific outcome replaces the template CTA heading.

### yahoo-AT7 (closing CTA block paragraph, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:255`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks Yahoo's ad auctions and closes the gaps they leave in quote pages. Free for 7 days, no card.
- **Iteration note:** R1 approved: names the Yahoo mechanism (ad auctions, closed gaps) instead of the 36,019-rule dump; passes the Swap Test.

### yahoo-AT8 (FAQ section badge, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:237`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### yahoo-AT9 (Next Steps card 3 microcopy, `website/guides/how-to-block-sponsored-ads-on-yahoo-finance.html:300`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep Yahoo Finance ad blocking after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
