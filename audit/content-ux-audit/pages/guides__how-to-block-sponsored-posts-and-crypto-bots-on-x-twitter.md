# /guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter: audit

- File: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=D, E=C

**Rationale:** Unusually honest: it says there is no crypto-bot reply classifier and promoted tweets from X's own API are not removed. But the slug and h1 promise to stop "promoted posts" and "crypto bots", the body says it does neither, and it says rule #6 strips "14 other click IDs" when tracker_params.json lists 229.

**Summary:** Honest body, over-promising headline: readers searching to hide promoted tweets learn halfway down that the product does not.

## AI tells and copy rewrites (draft round)

### x-AT1 (Filler)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:176` (hero intro)
- Before: "X serves promoted posts inline from its own first-party timeline API while attaching twclid tracking and external ad telemetry. Here is what an MV3 extension blocks natively and how to hide timeline clutter."
- Draft: "Short answer: no add-on can reliably remove promoted posts from your X feed. X sends them mixed in with your normal posts. Here is what Sweepr DeepBlock can do: block X's ad tracker, clean links, and hide side boxes."

### x-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:182` (answer box)
- Before: "SWEEPR Deepblock v1.4.1 blocks X's external ad network via static DNR rule #47 (||ads-twitter.com^), strips twclid and utm_* tracking parameters from outbound links via tracker_params.json (rule #6), blocks known malvertising/popunder domains if you click a shady link, and lets you hide sidebar/promo cards using Hide Element (Element Zapper)."
- Draft: "Sweepr DeepBlock cannot remove promoted posts or bot replies from your timeline. It does three things on x.com: blocks ads-twitter.com tracking, strips click tags from links you open, and lets you hide side boxes like "Who to follow" with one right-click. For bot replies, use X's own mute and reply filters."

### x-AT3 (Hedged/neutral)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:194` (architecture bullet)
- Before: "Rule #6 in tracker_params.json removes twclid, utm_source, utm_medium, utm_campaign, utm_term, utm_content, and 14 other click IDs on navigation."
- Draft: "One rule strips 229 tracking tags from links, including twclid and all utm_ tags."

### x-AT4 (Filler)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:191` (section intro)
- Before: "Be clear on how X delivers ads so you know what to expect from any MV3 browser extension:"
- Draft: "What any extension can and can't do on X:"

### x-AT5 (Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:242` (FAQ question)
- Before: "Which social feed ads can MV3 cosmetic filters hide vs native user-submitted spam replies?"
- Draft: "Can it hide crypto bot replies?"

### x-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:255` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Cleaner X links and fewer promo boxes on up to 5 devices"

### x-AT7 (Feature-not-outcome)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:256` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks X's ad tracker, strips click tags from links and hides promo boxes you mark once. Free for 7 days, no card."

### x-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:238` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### x-AT9 (Filler)
- Where: `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:301` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Screenshot of x.com before/after hiding the "Who to follow" and Premium promo boxes with Element Zapper, in step 2.
- Screenshot of an X outbound link before click (with twclid) and the address bar after (clean), in step 3.

## Content (UX writing principles)

- **principle:** Front-Load Information | **status:** Fail | **evidence:** The "no bot classifier, no timeline removal" truth sits at website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:218-220 under an amber box, after the architecture section. | **fix:** Put it in the answer box (AT2).
- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:194 "14 other click IDs" vs extension/rules/tracker_params.json removeParams length 229 and the site-wide 229 figure. | **fix:** Use AT3 rewrite.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:175); the direct answer box is at website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:181. Mobile doc height 6579px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 12.47 over 458 words (target <= 8). website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:182 "static DNR rule #47", "tracker_params.json (rule #6)"; website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:196 POPUNDER_TAB_URL_REGEX. | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:229 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Information Scent | **status:** Fail | **evidence:** h1 website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:175 "How to Stop Spam Ads and Promoted Posts on X" and slug "...crypto-bots..." vs website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:211 "Not filtered by a reply classifier" and website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:243. | **fix:** Keep slug (registry); change the intro and answer so the first screen sets the right expectation (AT1, AT2). Title/h1 change goes to tribunal.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:255, 2 buttons), Related cards (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:264, 6 cards) and Next Steps (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:286, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6579px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.json mobile.docHeightPx; website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking, Tracker-Free Links and Element Zapper, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:296 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:337-340 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** CTA "Start 7-Day Free Trial" asks for install from a reader whose main problem (promoted posts, bot replies) the product does not solve. | **evidence:** website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:259 | **fix:** CTA copy tied to what it does solve: "Try it for clean X links (7 days free)".

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:36 (JSON-LD dateModified) vs website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:188): decorative.
- "Verified Research" badge (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:238): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:286-305): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** SEO-guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter | **proposedChange:** h1 to "What You Can Block on X / Twitter Web (and What You Can't)" | **why:** Current h1 promises results the page says it cannot deliver.
- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:286). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Fix 14 vs 229 parameter count (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html; pillar A; Eliminate Redundancy; effort Low, impact Med): AT3 rewrite at line 194.
- **P0** Move the honest limit into the answer box (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html; pillar B; Front-Load Information; effort Low, impact High): AT2 rewrite at line 182.
- **P0** Put the answer first (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### x-AT1 (hero intro, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:176`)
- **Before:** X serves promoted posts inline from its own first-party timeline API while attaching twclid tracking and external ad telemetry. Here is what an MV3 extension blocks natively and how to hide timeline clutter.
- **Final:** Sweepr DeepBlock can't remove promoted posts from your X feed, because X mixes them in with normal posts. It can block X's ad tracker and strip twclid from links you open.
- **Iteration note:** R1 caught: cut 'Short answer:' (filler); R2 fixed it and was approved.

### x-AT2 (answer box, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:182`)
- **Before:** SWEEPR Deepblock v1.4.1 blocks X's external ad network via static DNR rule #47 (||ads-twitter.com^), strips twclid and utm_* tracking parameters from outbound links via tracker_params.json (rule #6), blocks known malvertising/popunder domains if you click a shady link, and lets you hide sidebar/promo cards using Hide Element (Element Zapper).
- **Final:** Sweepr DeepBlock cannot remove promoted posts or bot replies from your timeline. On x.com it blocks ads-twitter.com tracking, strips twclid from links you open, and hides side boxes like "Who to follow" from the right-click menu. For bot replies, use X's own mute and reply filters.
- **Iteration note:** R1 caught: 'with one right-click' is wrong; the zapper needs right-click, menu choice, then a click on the box; R2 fixed it and was approved.

### x-AT3 (architecture bullet, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:194`)
- **Before:** Rule #6 in tracker_params.json removes twclid, utm_source, utm_medium, utm_campaign, utm_term, utm_content, and 14 other click IDs on navigation.
- **Final:** One rule strips 229 tracking tags from links, including twclid, utm_source and utm_campaign.
- **Iteration note:** R1 caught: 'all utm_ tags' overclaims; the rule lists named utm_ keys, not a wildcard (tracker_params.json removeParams); R2 fixed it and was approved.

### x-AT4 (section intro, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:191`)
- **Before:** Be clear on how X delivers ads so you know what to expect from any MV3 browser extension:
- **Final:** What any extension can and can't do on X:
- **Iteration note:** R1 approved: one short lead-in replaces a hedged 20-word sentence.

### x-AT5 (FAQ question, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:242`)
- **Before:** Which social feed ads can MV3 cosmetic filters hide vs native user-submitted spam replies?
- **Final:** Can it hide crypto bot replies?
- **Iteration note:** R1 approved: the exact question the page title promises to answer.

### x-AT6 (closing CTA block h2, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:255`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Strip X's link tracking on up to 5 devices
- **Iteration note:** R1 caught: no verb, and 'fewer promo boxes' happens only when you hide them yourself; R2 fixed it and was approved.

### x-AT7 (closing CTA block paragraph, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:256`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks X's ad tracker, strips twclid from links and hides any side box you pick. Free for 7 days, no card.
- **Iteration note:** R1 caught: 'hides promo boxes you mark once' is awkward; R2 fixed it and was approved.

### x-AT8 (FAQ section badge, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:238`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### x-AT9 (Next Steps card 3 microcopy, `website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html:301`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep twclid stripping on X after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
