# /guides/how-to-stop-facebook-meta-pixel-tracking: audit

- File: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html`
- Grade: **C**
- Pillars: A=C, B=D, C=C, D=C, E=D

**Rationale:** The CAPI limit is the honest, differentiating point and rule #48 is real. But it has 8 em-dashes (most in the batch, including the meta description), says rule #6 strips "fbclid, igshid, and 18 other parameters" when tracker_params.json has 229, and the Pixel guide sits on a site that runs GA4 through a first-party /metrics proxy.

**Summary:** Good honest boundary (client pixel vs server CAPI) let down by a wrong parameter count, em-dash heavy copy, and a privacy irony on the site itself.

## AI tells and copy rewrites (draft round)

### meta-AT1 (Em-dash)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:176` (hero intro)
- Before: "Retailers and publishers embed Meta Pixel scripts to report page views and cart activity back to Meta. Here is what a browser extension blocks cleanly—and why server-side Conversions API (CAPI) behaves differently."
- Draft: "Shops add Meta's Pixel to tell Facebook what you look at and buy. A browser extension can block it. It cannot block what the shop's own server sends to Meta later."

### meta-AT2 (Em-dash)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:193` (architecture bullet)
- Before: "Client-side Meta Pixel (fbevents.js) — Blocked:"
- Draft: "Meta Pixel in your browser: blocked."

### meta-AT3 (Hedged/neutral)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:194` (architecture bullet)
- Before: "Rule #6 in tracker_params.json automatically strips fbclid, igshid, and 18 other parameters on navigation so visited sites cannot tie your session back to a Facebook or Instagram ad click."
- Draft: "One rule strips 229 tracking tags from links, including fbclid and igshid. The site you land on can't tell you came from a Facebook or Instagram ad."

### meta-AT4 (Em-dash)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:195` (architecture bullet)
- Before: "Server-Side Meta Conversions API (CAPI) — Server-to-Server:"
- Draft: "Meta Conversions API (from the shop's server): not blockable."

### meta-AT5 (Em-dash)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:207` (table cells)
- Before: "Yes — Static DNR rule #48 blocks script load"
- Draft: "Yes. Rule #48 blocks the script."

### meta-AT6 (Em-dash)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:241` (FAQ answer)
- Before: "The client-side Meta Pixel runs JavaScript inside your browser and sends telemetry straight to facebook.com—so DNR rule #48 stops it completely."
- Draft: "The Pixel runs in your browser, so blocking its script stops it. Meta's Conversions API runs on the shop's server, after you buy, so no extension can see it."

### meta-AT7 (Em-dash)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:15` (meta description)
- Before: "Block client-side connect.facebook.net/fbevents.js via MV3 DNR and strip fbclid links—plus an honest look at server-side Meta Conversions API (CAPI)."
- Draft: "Block the Meta Pixel script and strip fbclid from links. Plus what no extension can block: Meta's server-side Conversions API."

### meta-AT8 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:253` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Stop the Meta Pixel on every site, on up to 5 devices"

### meta-AT9 (Feature-not-outcome)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:254` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks Meta's tracking script and strips fbclid from links. It cannot stop a shop's own server from telling Meta. Free for 7 days, no card."

### meta-AT10 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:236` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### meta-AT11 (Filler)
- Where: `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:299` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- DevTools Network screenshot on a named UK shop showing connect.facebook.net/.../fbevents.js blocked (ERR_BLOCKED_BY_CLIENT). Step 2 already asks the reader to do this; show them what it looks like.
- Meta Pixel Helper (Chrome extension) screenshot showing "No pixel found" with Sweepr DeepBlock on, beside one with it off.
- A diagram (SVG) with two arrows: browser to Meta (blocked) and shop server to Meta (not blockable).

## Content (UX writing principles)

- **principle:** Eliminate Redundancy | **status:** Fail | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:194 "18 other parameters" vs extension/rules/tracker_params.json removeParams length 229 and website/guides/how-to-stop-facebook-meta-pixel-tracking.html:182 context. | **fix:** AT3 rewrite.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:175); the direct answer box is at website/guides/how-to-stop-facebook-meta-pixel-tracking.html:181. Mobile doc height 6497px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 13.34 over 462 words (target <= 8). website/guides/how-to-stop-facebook-meta-pixel-tracking.html:182 "static DNR rule #48 (||connect.facebook.net/*/fbevents.js)"; website/guides/how-to-stop-facebook-meta-pixel-tracking.html:195 "hashed email/order metadata ... over its backend network". | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-stop-facebook-meta-pixel-tracking.json desktop: longLinesOver90ch=11, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 8 em-dashes in website/guides/how-to-stop-facebook-meta-pixel-tracking.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:227 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Cognitive Bias | **status:** Needs Work | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:241 "stops it completely" while the site itself loads GA4 via /metrics first-party proxy (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:37-67), designed to work even in tracker-blocking browsers (nav.js:50-60). | **fix:** Drop "completely". Separately, disclose the site's own analytics on this page: "This site uses Google Analytics through its own domain. Details in the privacy policy."
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:253, 2 buttons), Related cards (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:262, 6 cards) and Next Steps (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:284, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-stop-facebook-meta-pixel-tracking.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 11 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-stop-facebook-meta-pixel-tracking.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6497px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-stop-facebook-meta-pixel-tracking.json mobile.docHeightPx; website/guides/how-to-stop-facebook-meta-pixel-tracking.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-stop-facebook-meta-pixel-tracking.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** Irony: a guide to stopping cross-site trackers on a page that runs GA4 through a first-party proxy built to survive tracker blockers. | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:37-67 (gtag config transport_url /metrics, first_party_collection: true); registry CRM-ga4-firstparty | **fix:** Add a one-line disclosure under the answer box and link /privacy; tribunal on whether privacy guides should load GA4 at all.
- **issue:** The steps rely on Video & Page Ad Blocking (rule #48) and Tracker-Free Links, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-stop-facebook-meta-pixel-tracking.html:294 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:335-338 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** Honest CAPI limit builds trust before the CTA. Keep it in the answer box. | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:182 | **fix:** Keep.

## Technical SEO

- **issue:** Meta description contains an em-dash (registry field). | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:15 | **fix:** AT7 rewrite via tribunal.
- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-stop-facebook-meta-pixel-tracking.html:36 (JSON-LD dateModified) vs website/guides/how-to-stop-facebook-meta-pixel-tracking.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-stop-facebook-meta-pixel-tracking.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:188): decorative.
- "Verified Research" badge (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:236): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:284-303): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** SEO-guides__how-to-stop-facebook-meta-pixel-tracking | **proposedChange:** Meta description: remove the em-dash (AT7). | **why:** House style; same keywords kept.
- **registryId:** CRM-ga4-firstparty | **proposedChange:** Disclose (or drop) GA4 on privacy guides. | **why:** Page sells tracker blocking while proxying GA4 to evade tracker blockers.
- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-stop-facebook-meta-pixel-tracking.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-stop-facebook-meta-pixel-tracking.html:284). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-stop-facebook-meta-pixel-tracking | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Fix 18 vs 229 parameter count (website/guides/how-to-stop-facebook-meta-pixel-tracking.html; pillar A; Eliminate Redundancy; effort Low, impact Med): AT3 at line 194.
- **P0** Remove 8 em-dashes (website/guides/how-to-stop-facebook-meta-pixel-tracking.html; pillar A; Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Low): AT1, AT2, AT4-AT7.
- **P0** Put the answer first (website/guides/how-to-stop-facebook-meta-pixel-tracking.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-stop-facebook-meta-pixel-tracking.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### meta-AT1 (hero intro, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:176`)
- **Before:** Retailers and publishers embed Meta Pixel scripts to report page views and cart activity back to Meta. Here is what a browser extension blocks cleanly—and why server-side Conversions API (CAPI) behaves differently.
- **Final:** Shops add Meta's Pixel to tell Facebook what you look at and buy. Sweepr DeepBlock blocks the Pixel's script file before it loads. No extension can block what the shop's own server sends to Meta later.
- **Iteration note:** R1 caught: 'A browser extension can block it' never names Sweepr DeepBlock or how; R2 fixed it and was approved.

### meta-AT2 (architecture bullet, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:193`)
- **Before:** Client-side Meta Pixel (fbevents.js) — Blocked:
- **Final:** Meta Pixel in your browser: blocked.
- **Iteration note:** R1 approved: removes the em-dash and file jargon; scannable label.

### meta-AT3 (architecture bullet, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:194`)
- **Before:** Rule #6 in tracker_params.json automatically strips fbclid, igshid, and 18 other parameters on navigation so visited sites cannot tie your session back to a Facebook or Instagram ad click.
- **Final:** One rule strips 229 tracking tags from links, including fbclid and igshid. The site you land on can't match your visit to the ad you clicked.
- **Iteration note:** R1 caught: 'can't tell you came from a Facebook or Instagram ad' is false; the referrer can still show facebook.com; R2 fixed it and was approved.

### meta-AT4 (architecture bullet, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:195`)
- **Before:** Server-Side Meta Conversions API (CAPI) — Server-to-Server:
- **Final:** Meta Conversions API (from the shop's server): not blockable.
- **Iteration note:** R1 approved: plain label that states the honest limit.

### meta-AT5 (table cells, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:207`)
- **Before:** Yes — Static DNR rule #48 blocks script load
- **Final:** Yes. Rule #48 blocks the script.
- **Iteration note:** R1 approved: em-dash removed, same fact in five words.

### meta-AT6 (FAQ answer, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:241`)
- **Before:** The client-side Meta Pixel runs JavaScript inside your browser and sends telemetry straight to facebook.com—so DNR rule #48 stops it completely.
- **Final:** The Pixel runs in your browser, so blocking its script stops it. Meta's Conversions API runs on the shop's server, so no extension can see it.
- **Iteration note:** R1 caught: 'after you buy' is too narrow; Conversions API sends page views and sign-ups too, not only purchases; R2 fixed it and was approved.

### meta-AT7 (meta description, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:15`)
- **Before:** Block client-side connect.facebook.net/fbevents.js via MV3 DNR and strip fbclid links—plus an honest look at server-side Meta Conversions API (CAPI).
- **Final:** Block the Meta Pixel script and strip fbclid from links. Plus what no extension can block: Meta's server-side Conversions API.
- **Iteration note:** R1 approved: keeps the primary keyword 'Meta Pixel' and fbclid, removes the em-dash, about 118 characters. Registry item (meta description): must be listed in registryConflicts for the tribunal.

### meta-AT8 (closing CTA block h2, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:253`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Block the Meta Pixel script on up to 5 devices
- **Iteration note:** R1 caught: 'on every site' fails where a shop proxies the Pixel through its own domain; R2 fixed it and was approved.

### meta-AT9 (closing CTA block paragraph, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:254`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks Meta's tracking script and strips fbclid from links. It cannot stop a shop's own server from telling Meta. Free for 7 days, no card.
- **Iteration note:** R1 approved: names the block, the strip and the honest limit, then the trial terms.

### meta-AT10 (FAQ section badge, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:236`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### meta-AT11 (Next Steps card 3 microcopy, `website/guides/how-to-stop-facebook-meta-pixel-tracking.html:299`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep Meta Pixel blocking after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
