# /guides/strip-utm-fbclid-gclid-tracking-links: audit

- File: `website/guides/strip-utm-fbclid-gclid-tracking-links.html`
- Grade: **D**
- Pillars: A=C, B=C, C=C, D=C, E=D

**Rationale:** The 229-parameter rule is real and the "test it yourself" step is excellent. But the page says stripping happens "on every main_frame and sub_frame request" while tracker_params.json excludes sweeprdeepblock.com, sweeprcleaner.com and sweeprvpn.com, the maker's own sites, from stripping. For a privacy tool that exception must be disclosed. 5 em-dashes.

**Summary:** A good, testable guide with one undisclosed exception that hits trust hardest: the maker's own domains keep their tracking tags.

## AI tells and copy rewrites (draft round)

### utm-AT1 (Filler)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:176` (hero intro)
- Before: "Clicking links from search engines, social feeds, or newsletters appends tracking IDs that tie your session across domains. Learn how MV3 declarativeNetRequest strips 229 tracking parameters natively without stacking ClearURLs extensions."
- Draft: "Links from Google, Facebook and newsletters carry tags like utm_source and fbclid that tell sites where you came from. Sweepr DeepBlock removes 229 of them before the page loads. Test it in 10 seconds below."

### utm-AT2 (Hedged/neutral)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:182` (answer box)
- Before: "On every main_frame and sub_frame request, the browser strips 229 tracking parameters—including utm_*, fbclid, gclid, ttclid, twclid, msclkid, and mc_eid—before the URL loads."
- Draft: "Turn on Tracker-Free Links. Your browser then removes 229 tracking tags, like utm_source, fbclid and gclid, from every link before it loads. One exception: links to my own sites (sweeprdeepblock.com, sweeprvpn.com, sweeprcleaner.com) keep their tags."

### utm-AT3 (Em-dash)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:195` (list note)
- Before: "Notice that rule #6 intentionally targets tracking identifiers only—it leaves functional query keys like q=, v=, page=, order=, and token= untouched so login callbacks, search queries, and e-commerce checkouts continue working cleanly."
- Draft: "It only removes tracking tags. Search terms, video IDs, page numbers and login codes stay, so sign-ins and checkouts keep working."

### utm-AT4 (Em-dash)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:209` (table cell)
- Before: "Never stripped — OAuth logins & carts work normally"
- Draft: "Never removed. Logins and baskets work as normal."

### utm-AT5 (Em-dash)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:241` (FAQ answer)
- Before: "queryTransform.removeParams performs an explicit allow/deny parameter surgery in C++ inside the browser network stack—removing only the named 229 tracking keys while preserving every other query parameter (such as OAuth code, cart IDs, or payment tokens) and without touching path segments."
- Draft: "The browser removes only the 229 named tags. Every other part of the link, such as login codes and basket IDs, stays as it is."

### utm-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:253` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Clean every link you open, on up to 5 devices"

### utm-AT7 (Feature-not-outcome)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:254` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock strips 229 tracking tags from links before the page loads. Free for 7 days, no card."

### utm-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:236` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### utm-AT9 (Filler)
- Where: `website/guides/strip-utm-fbclid-gclid-tracking-links.html:299` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Two address-bar screenshots: "example.com/?utm_source=test&fbclid=123" typed, then the clean URL after load. Step 2 already asks the reader to do this; show it.
- Publish the full 229-parameter list as a plain text file (/params.txt, generated from tracker_params.json) and link it from the h2.
- Disclose the excludedRequestDomains list from extension/rules/tracker_params.json on the page.

## Content (UX writing principles)

- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/guides/strip-utm-fbclid-gclid-tracking-links.html:182 "On every main_frame and sub_frame request" vs extension/rules/tracker_params.json condition.excludedRequestDomains: sweeprdeepblock.com, www.sweeprdeepblock.com, sweeprcleaner.com, www.sweeprcleaner.com, sweeprvpn.com, www.sweeprvpn.com. | **fix:** AT2 rewrite discloses the exception.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/strip-utm-fbclid-gclid-tracking-links.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/strip-utm-fbclid-gclid-tracking-links.html:175); the direct answer box is at website/guides/strip-utm-fbclid-gclid-tracking-links.html:181. Mobile doc height 6513px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 12.22 over 372 words (target <= 8). website/guides/strip-utm-fbclid-gclid-tracking-links.html:182 "queryTransform.removeParams", "main_frame and sub_frame request"; website/guides/strip-utm-fbclid-gclid-tracking-links.html:241 "explicit allow/deny parameter surgery in C++". | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__strip-utm-fbclid-gclid-tracking-links.json desktop: longLinesOver90ch=9, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 5 em-dashes in website/guides/strip-utm-fbclid-gclid-tracking-links.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/guides/strip-utm-fbclid-gclid-tracking-links.html:245 tells Mac users to press Alt+Shift+S; extension/manifest.json:62-66 sets the Mac shortcut to MacCtrl+Shift+S (Control, not Option). | **fix:** Write the shortcut as "Alt+Shift+S (Windows, Linux) or Control+Shift+S (Mac)" everywhere on the page.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/strip-utm-fbclid-gclid-tracking-links.html:227 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Cognitive Bias | **status:** Fail | **evidence:** Undisclosed self-exemption on a privacy feature reads as self-serving if found. | **fix:** Disclose (AT2) or remove the exemption in the next release and say so.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/strip-utm-fbclid-gclid-tracking-links.html:253, 2 buttons), Related cards (website/guides/strip-utm-fbclid-gclid-tracking-links.html:262, 6 cards) and Next Steps (website/guides/strip-utm-fbclid-gclid-tracking-links.html:284, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__strip-utm-fbclid-gclid-tracking-links.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 9 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__strip-utm-fbclid-gclid-tracking-links.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6513px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__strip-utm-fbclid-gclid-tracking-links.json mobile.docHeightPx; website/guides/strip-utm-fbclid-gclid-tracking-links.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__strip-utm-fbclid-gclid-tracking-links.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** Own-domain exemption from tracking-parameter stripping is not disclosed. | **evidence:** extension/rules/tracker_params.json (excludedRequestDomains) | **fix:** Disclose on this page and in /privacy; consider removing the exemption.
- **issue:** The steps rely on Tracker-Free Links (pro_tracker_param_stripping), which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/strip-utm-fbclid-gclid-tracking-links.html:294 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/strip-utm-fbclid-gclid-tracking-links.html:335-338 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Adoption | **issue:** Strong: step 2 gives a 10-second self-test with a visible result. | **evidence:** website/guides/strip-utm-fbclid-gclid-tracking-links.html:228 | **fix:** Keep; add the screenshot.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/strip-utm-fbclid-gclid-tracking-links.html:36 (JSON-LD dateModified) vs website/guides/strip-utm-fbclid-gclid-tracking-links.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__strip-utm-fbclid-gclid-tracking-links.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/strip-utm-fbclid-gclid-tracking-links.html:188): decorative.
- "Verified Research" badge (website/guides/strip-utm-fbclid-gclid-tracking-links.html:236): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/strip-utm-fbclid-gclid-tracking-links.html:284-303): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/strip-utm-fbclid-gclid-tracking-links.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CRM-ga4-firstparty | **proposedChange:** Disclose that own domains are exempt from param stripping (preserves ?ref= and UTM attribution into sweeprdeepblock.com). | **why:** Likely exists to keep funnel attribution; must be disclosed on a privacy guide.
- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/strip-utm-fbclid-gclid-tracking-links.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/strip-utm-fbclid-gclid-tracking-links.html:284). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__strip-utm-fbclid-gclid-tracking-links | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Disclose the own-domain exemption (website/guides/strip-utm-fbclid-gclid-tracking-links.html, website/privacy.html; pillar E; Cognitive Bias; effort Low, impact High): AT2 rewrite; same line in /privacy.
- **P0** Put the answer first (website/guides/strip-utm-fbclid-gclid-tracking-links.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/strip-utm-fbclid-gclid-tracking-links.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P0** Fix the Mac shortcut (website/guides/strip-utm-fbclid-gclid-tracking-links.html; pillar B; Error Prevention; effort Low, impact Med): Replace each bare "Alt+Shift+S" with "Alt+Shift+S (Control+Shift+S on Mac)".
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### utm-AT1 (hero intro, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:176`)
- **Before:** Clicking links from search engines, social feeds, or newsletters appends tracking IDs that tie your session across domains. Learn how MV3 declarativeNetRequest strips 229 tracking parameters natively without stacking ClearURLs extensions.
- **Final:** Sweepr DeepBlock strips 229 kinds of tracking tag, like utm_source, fbclid and gclid, from links before the page loads. Links from Google, Facebook and newsletters use these tags to tell sites where you came from.
- **Iteration note:** R1 caught: put the answer first; R2 fixed it and was approved.

### utm-AT2 (answer box, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:182`)
- **Before:** On every main_frame and sub_frame request, the browser strips 229 tracking parameters—including utm_*, fbclid, gclid, ttclid, twclid, msclkid, and mc_eid—before the URL loads.
- **Final:** Turn on Tracker-Free Links. Your browser then removes 229 tracking tags, like utm_source, fbclid and gclid, from every link before it loads. One exception: links to my own sites (sweeprdeepblock.com, sweeprvpn.com, sweeprcleaner.com) keep their tags.
- **Iteration note:** R1 approved: step first ('Turn on Tracker-Free Links', verified popup.html:1069), 229 count correct, and it discloses the own-domain exception from tracker_params.json.

### utm-AT3 (list note, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:195`)
- **Before:** Notice that rule #6 intentionally targets tracking identifiers only—it leaves functional query keys like q=, v=, page=, order=, and token= untouched so login callbacks, search queries, and e-commerce checkouts continue working cleanly.
- **Final:** It only removes tracking tags. Search terms, video IDs, page numbers and login codes stay, so sign-ins and checkouts keep working.
- **Iteration note:** R1 approved: plain-word list of what stays, no query-key jargon.

### utm-AT4 (table cell, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:209`)
- **Before:** Never stripped — OAuth logins & carts work normally
- **Final:** Never removed. Logins and baskets work as normal.
- **Iteration note:** R1 approved: UK 'baskets', no OAuth jargon.

### utm-AT5 (FAQ answer, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:241`)
- **Before:** queryTransform.removeParams performs an explicit allow/deny parameter surgery in C++ inside the browser network stack—removing only the named 229 tracking keys while preserving every other query parameter (such as OAuth code, cart IDs, or payment tokens) and without touching path segments.
- **Final:** The browser removes only the 229 named tags. Every other part of the link, such as login codes and basket IDs, stays as it is.
- **Iteration note:** R1 approved: drops 'parameter surgery in C++' for the plain fact, keeps the 229 count.

### utm-AT6 (closing CTA block h2, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:253`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Clean every link you open, on up to 5 devices
- **Iteration note:** R1 approved: page-specific outcome heading.

### utm-AT7 (closing CTA block paragraph, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:254`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock strips 229 tracking tags from links before the page loads. Free for 7 days, no card.
- **Iteration note:** R1 approved: one DeepBlock number (229) replaces the full rule dump.

### utm-AT8 (FAQ section badge, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:236`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### utm-AT9 (Next Steps card 3 microcopy, `website/guides/strip-utm-fbclid-gclid-tracking-links.html:299`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep link cleaning after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
