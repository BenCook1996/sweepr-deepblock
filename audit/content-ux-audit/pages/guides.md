# /guides: audit

- File: `website/guides/index.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=D, E=C

**Rationale:** A tidy, correctly counted index (4+4+4+5 = 17 cards matching the h1) with honest-ish card blurbs copied from each meta description. But the hero offers 6 equal-weight buttons, the intro is a spec sheet (FKGL 11.98), cards are grouped by technology rather than by the reader's problem, and the Twitch card promises a fix the guide says the product cannot give.

**Summary:** Works as a list, fails as a router: a reader with "YouTube keeps lagging" has to parse 17 technical titles and 6 hero buttons to find their fix.

## AI tells and copy rewrites (draft round)

### hub-AT1 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/index.html:176` (hero intro)
- Before: "17 field-tested engineering guides built around SWEEPR Deepblock v1.4.1: 20,000 EasyList static ad/tracker DNR rules, 18 cryptominer rules, 229 tracking parameter URL stripping, active GDPR cookie rejection, and Total Tab & RAM Tamer across Chrome, Edge, Brave, Opera, and Firefox."
- Draft: "Pick the problem you have. Each guide gives the fix first, then says what Sweepr DeepBlock does and what it can't do. I name the exact rule or file behind every claim."

### hub-AT2 (Filler)
- Where: `website/guides/index.html:174` (hero badge)
- Before: "SWEEPR Deepblock v1.4.1 • 36,019 Static DNR Rules"
- Draft: "Delete. The rule count is repeated in the intro and every guide."

### hub-AT3 (Feature-not-outcome)
- Where: `website/guides/index.html:190` (category h2)
- Before: "Streaming Video & Anti-Adblock Stealth"
- Draft: "YouTube, Twitch and "turn off your ad blocker" walls"

### hub-AT4 (Feature-not-outcome)
- Where: `website/guides/index.html:193` (category description)
- Before: "Chrome Manifest V3 YouTube filtering, CPU lag diagnostics, Twitch SSAI reality, and anti-adblock overlay bypass."
- Draft: "Video ads, a laggy player, and sites that block you for using a blocker."

### hub-AT5 (Hedged/neutral)
- Where: `website/guides/index.html:205` (Twitch card blurb)
- Before: "Why generic MV3 adblockers show purple screens on Twitch SSAI mid-rolls, what SWEEPR v1.4.1 blocks vs VAFT / TTV LOL PRO workarounds."
- Draft: "Sweepr DeepBlock can't remove Twitch's own mid-roll ads. This guide shows what can, and what each option costs you."

### hub-AT6 (Feature-not-outcome)
- Where: `website/guides/index.html:216` (category h2)
- Before: "Search, Finance & Social Feed Filtering"
- Draft: "Google, Yahoo Finance, Reddit and X"

### hub-AT7 (Feature-not-outcome)
- Where: `website/guides/index.html:219` (category description)
- Before: "Google Search Sponsored ads & &udm=14, Yahoo Finance Ad-Shield stealth, Reddit Shreddit/Old Reddit, and X / Twitter."
- Draft: "Ads in Google, Yahoo Finance, Reddit and X."

### hub-AT8 (Feature-not-outcome)
- Where: `website/guides/index.html:245` (category description)
- Before: "Active GDPR CMP rejection with scroll recovery, client-side Meta Pixel blocking, 229 tracking parameters URL stripping, and shopping retargeting."
- Draft: "Cookie banners, the Facebook Pixel, tracking tags in links and shopping ads that follow you."

### hub-AT9 (Em-dash)
- Where: `website/guides/index.html:253` (Meta card blurb)
- Before: "Block client-side connect.facebook.net/fbevents.js via MV3 DNR and strip fbclid links—plus an honest look at server-side Meta Conversions API (CAPI)."
- Draft: "Block the Meta Pixel and strip fbclid from links. Plus the one kind of Meta tracking no extension can block."

### hub-AT10 (Feature-not-outcome)
- Where: `website/guides/index.html:271` (category description)
- Before: "Tab & RAM Tamer (Alt+Shift+Z), Vivaldi memory tuning, 18 cryptominer DNR rules, fake robot captchas, and popunder tab killing."
- Draft: "Slow tabs, hidden miners, fake "I am not a robot" pages and pop-under tabs."

### hub-AT11 (Feature-not-outcome)
- Where: `website/guides/index.html:299` (CTA h2)
- Before: "Test & Install v1.4.1 Across 5 Devices"
- Draft: "Not sure you need it? Test your browser first"

### hub-AT12 (Hedged/neutral, Swap Test fail)
- Where: `website/guides/index.html:300` (CTA paragraph)
- Before: "Run our Free Adblock Test Lab or install SWEEPR Deepblock free on Chrome, Edge, Brave, Opera, and Firefox."
- Draft: "The test lab shows in 30 seconds which ads and trackers get through your current setup. If you want to try Sweepr DeepBlock, it is free for 7 days with no card. After that, plans start at £1.99 for the first month."

### hub-AT13 (Filler)
- Where: `website/guides/index.html:323` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- One thumbnail per guide card, cropped from that guide's before/after screenshot (once made), so the index shows results not titles.
- A "last checked" date per card, pulled from each guide's dateModified, so "Verified" in the h1 means something.

## Content (UX writing principles)

- **principle:** Front-Load Information | **status:** Needs Work | **evidence:** website/guides/index.html:162-168 status card is the first thing in <main>; screenshots/guides.desktop.fold.jpg shows status card, badge, h1, 4-line intro and 6 buttons before the first guide card at ~y=880. | **fix:** Move #glueStatusCard to the page end; cut the intro to AT1; first category starts above the fold at 1440x900.
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml FKGL 11.98 over 524 words; card blurbs reuse meta descriptions ("Next.js Ad-Shield anti-adblock containers", website/guides/index.html:227). | **fix:** Write card blurbs as the reader's symptom (AT5, AT9) rather than reusing meta descriptions.
- **principle:** Focus on User Outcomes, Not Features | **status:** Fail | **evidence:** Category h2s at website/guides/index.html:190, 216, 242, 268 name technologies ("Anti-Adblock Stealth", "Pixels & URL Tracking"). | **fix:** AT3, AT6 rewrites; group by symptom.
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 1 (website/guides/index.html:253). | **fix:** AT9.

## UX laws

- **law:** Hick's Law | **status:** Fail | **evidence:** Hero has 6 equal buttons (website/guides/index.html:178-183): trial, test lab, RAM calculator, benchmarks, vs Total Adblock, pricing; screenshot shows "Pricing" wrapping alone to a second row. | **fix:** Keep "Start 7-Day Free Trial" (.btn-go) and one text link "Test your browser first". Delete the other 4.
- **law:** Information Scent | **status:** Fail | **evidence:** Twitch card title "Blocking Twitch Mid-Roll Ads Without Black or Purple Screens" (website/guides/index.html:204) leads to a guide that says the product ships zero Twitch SSAI rules (guides/how-to-block-twitch-midroll-commercials-without-black-screen.html:182). | **fix:** AT5 blurb.
- **law:** Chunking | **status:** Needs Work | **evidence:** Category 4 has 5 unrelated guides (RAM, Vivaldi, miners, fake captcha, pop-unders) (website/guides/index.html:268-293). | **fix:** Split into "Slow browser" (RAM, Vivaldi, miners) and "Scam pages and pop-ups" (captcha, pop-unders).
- **law:** Serial Position Effect | **status:** Needs Work | **evidence:** The cookie guide, the only UK-specific one and the footer's 2nd guide link, sits 9th in the list (website/guides/index.html:247). | **fix:** Order categories by search demand: YouTube, cookies, slow browser, search/social, scams.

## Responsive

- **viewport:** desktop | **issue:** 3 lines over 90ch (max 91ch) in category descriptions (max-w-6xl container). | **evidence:** render/guides.json desktop.longLinesOver90ch | **fix:** section > p.text-sm { max-width: 68ch; }
- **viewport:** mobile | **issue:** 6 hero buttons stack to 6 rows on 390px; page is 7481px tall. | **evidence:** render/guides.json mobile.docHeightPx; screenshots/guides.mobile.fold.jpg | **fix:** Hick's Law fix above removes 4 buttons.
- **viewport:** desktop | **issue:** No search or filter for 17 items; acceptable now, needed past ~25. | **evidence:** website/guides/index.html:188-294 | **fix:** Add symptom jump links at the top ("YouTube | Cookies | Slow browser | Scams") as anchors.

## Privacy and pricing

- **issue:** CTA says "install SWEEPR Deepblock free" while every guide relies on Pro features that stop on day 8. | **evidence:** website/guides/index.html:300; extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 | **fix:** AT12 rewrite.
- **issue:** Mobile sticky bar: "14-Day Money-Back Guarantee" + "Install Now" vs hero "Start 7-Day Free Trial". | **evidence:** website/guides/index.html:359-362 | **fix:** Sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** Hub pushes trial before the reader has opened a guide (hero .btn-go first). | **evidence:** website/guides/index.html:178 | **fix:** Hub CTA should route to a guide; make the trial a secondary text link.
- **stage:** Adoption | **issue:** No "after you install" path; existing users looking for how-to help get the same trial pitch. | **evidence:** website/guides/index.html:296-306 | **fix:** Add a line under the h1: "Already installed? Start with the YouTube or cookie guide."

## Technical SEO

- **issue:** CollectionPage JSON-LD has no hasPart/ItemList of the 17 guides; the list exists only in HTML. | **evidence:** website/guides/index.html:36 | **fix:** Add an ItemList of 17 URLs to the CollectionPage (registry SEO-guides schema change; tribunal).
- **issue:** No image in <main>; og:image is generated (/og/guides.png 200). | **evidence:** render/guides.json desktop.images=0 | **fix:** Card thumbnails (proofOfWork item 1).

## What to delete / cut

- 4 of 6 hero buttons (website/guides/index.html:180-183: RAM Calculator, Benchmarks, vs Total Adblock, Pricing): off-task on a guide index.
- Hero badge "SWEEPR Deepblock v1.4.1 • 36,019 Static DNR Rules" (website/guides/index.html:174): repeats the intro.
- Next Steps section (website/guides/index.html:307-326): duplicates the CTA block directly above it (registry CL-P1-3).
- "4 Guides" / "5 Guides" count pills (website/guides/index.html:191, 217, 243, 269): the reader can see the cards.

## Registry conflicts (tribunal)

- **registryId:** SEO-guides | **proposedChange:** h1 "Ad-Block, Cookie and RAM Guides: 17 Fixes for Chrome, Edge, Brave, Opera and Firefox" (drop "Technical" and "Verified" unless dates are shown). | **why:** "Verified" is unbacked on the page; "Technical" sets the wrong reader expectation.
- **registryId:** SEO-guides | **proposedChange:** Add ItemList of the 17 guides to CollectionPage JSON-LD. | **why:** Schema matches the visible list.
- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/index.html:162) to the bottom of <main>. | **why:** It is the first element and pushes the list down.
- **registryId:** CL-P1-3 | **proposedChange:** Delete Next Steps (website/guides/index.html:307). | **why:** Duplicate of the CTA block.

## Actions

- **P0** Cut hero to one primary and one secondary action (website/guides/index.html; pillar D; Hick's Law; effort Low, impact High): Delete website/guides/index.html:180-183; keep trial button and test-lab link.
- **P0** Fix the Twitch card promise (website/guides/index.html; pillar A; Information Scent; effort Low, impact Med): AT5.
- **P1** Regroup cards by symptom and rewrite blurbs (website/guides/index.html; pillar B; Focus on User Outcomes, Not Features; effort Med, impact High): AT3-AT10; split category 4; reorder by demand.
- **P1** State the day-8 rule in the CTA (website/guides/index.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact Med): AT12.
- **P2** Add card thumbnails (website/guides/index.html; pillar C; Aesthetic-Usability Effect; effort Med, impact Med): proofOfWork item 1.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### hub-AT1 (hero intro, `website/guides/index.html:176`)
- **Before:** 17 field-tested engineering guides built around SWEEPR Deepblock v1.4.1: 20,000 EasyList static ad/tracker DNR rules, 18 cryptominer rules, 229 tracking parameter URL stripping, active GDPR cookie rejection, and Total Tab & RAM Tamer across Chrome, Edge, Brave, Opera, and Firefox.
- **Final:** 17 guides, one problem each. Every guide starts with the fix, then says plainly what Sweepr DeepBlock v1.4.1 can't do, like Twitch mid-rolls.
- **Iteration note:** R1 caught: 'I name the exact rule or file behind every claim' is a promise the guide rewrites now break (they drop rule numbers for plain words), so cut it; R2 fixed it and was approved.

### hub-AT2 (hero badge, `website/guides/index.html:174`)
- **Before:** SWEEPR Deepblock v1.4.1 • 36,019 Static DNR Rules
- **Final:** Delete. The rule count is repeated in the intro and every guide.
- **Iteration note:** R1 approved the deletion: the 36,019 count already appears in every guide, so the badge was pure repetition.

### hub-AT3 (category h2, `website/guides/index.html:190`)
- **Before:** Streaming Video & Anti-Adblock Stealth
- **Final:** YouTube, Twitch and "turn off your ad blocker" walls
- **Iteration note:** R1 approved: swaps internal jargon ('SSAI', 'Stealth') for the three problems readers actually search for.

### hub-AT4 (category description, `website/guides/index.html:193`)
- **Before:** Chrome Manifest V3 YouTube filtering, CPU lag diagnostics, Twitch SSAI reality, and anti-adblock overlay bypass.
- **Final:** Video ads, a laggy player, and sites that block you for using a blocker.
- **Iteration note:** R1 approved: nav copy that names reader symptoms instead of 'MV3 filtering' and 'SSAI reality'; information scent beats mechanism here.

### hub-AT5 (Twitch card blurb, `website/guides/index.html:205`)
- **Before:** Why generic MV3 adblockers show purple screens on Twitch SSAI mid-rolls, what SWEEPR v1.4.1 blocks vs VAFT / TTV LOL PRO workarounds.
- **Final:** Sweepr DeepBlock can't remove Twitch's own mid-roll ads. This guide shows what can, and what each option costs you.
- **Iteration note:** R1 approved: leads with the honest limit (no Twitch mid-roll blocking), which matches the Twitch guide and builds trust.

### hub-AT6 (category h2, `website/guides/index.html:216`)
- **Before:** Search, Finance & Social Feed Filtering
- **Final:** Google, Yahoo Finance, Reddit and X
- **Iteration note:** R1 approved: plain site names replace 'Search, Finance & Social Feed Filtering'.

### hub-AT7 (category description, `website/guides/index.html:219`)
- **Before:** Google Search Sponsored ads & &udm=14, Yahoo Finance Ad-Shield stealth, Reddit Shreddit/Old Reddit, and X / Twitter.
- **Final:** Sponsored search results, autoplay finance videos and feed ads, plus the ones no extension can remove, like promoted posts on X.
- **Iteration note:** R1 caught: 'Ads in Google, Yahoo Finance, Reddit and X.' repeats the h2 above it word for word; R2 fixed it and was approved.

### hub-AT8 (category description, `website/guides/index.html:245`)
- **Before:** Active GDPR CMP rejection with scroll recovery, client-side Meta Pixel blocking, 229 tracking parameters URL stripping, and shopping retargeting.
- **Final:** Cookie banners, the Facebook Pixel, tracking tags in links and shopping ads that follow you.
- **Iteration note:** R1 approved: four plain reader problems replace the CMP/param jargon list; no em-dash.

### hub-AT9 (Meta card blurb, `website/guides/index.html:253`)
- **Before:** Block client-side connect.facebook.net/fbevents.js via MV3 DNR and strip fbclid links—plus an honest look at server-side Meta Conversions API (CAPI).
- **Final:** Block the Meta Pixel and strip fbclid from links. Plus the one thing no extension can block: Meta's server-side Conversions API.
- **Iteration note:** R1 caught: 'Plus the one kind of Meta tracking no extension can block.' is a teaser fragment; name it; R2 fixed it and was approved.

### hub-AT10 (category description, `website/guides/index.html:271`)
- **Before:** Tab & RAM Tamer (Alt+Shift+Z), Vivaldi memory tuning, 18 cryptominer DNR rules, fake robot captchas, and popunder tab killing.
- **Final:** Slow tabs, hidden miners, fake "I am not a robot" pages and pop-under tabs.
- **Iteration note:** R1 approved: four reader symptoms replace the Alt+Shift+Z / 18-rule spec list.

### hub-AT11 (CTA h2, `website/guides/index.html:299`)
- **Before:** Test & Install v1.4.1 Across 5 Devices
- **Final:** Test your browser before you install anything
- **Iteration note:** R1 caught: 'Not sure you need it?' is a stock sales question; R2 fixed it and was approved.

### hub-AT12 (CTA paragraph, `website/guides/index.html:300`)
- **Before:** Run our Free Adblock Test Lab or install SWEEPR Deepblock free on Chrome, Edge, Brave, Opera, and Firefox.
- **Final:** The 8-point test lab shows in under 30 seconds which ads and trackers get through your current setup. Sweepr DeepBlock is free for 7 days with no card, then £1.99 for the first month and £4.99 a month after, or £29.99 a year.
- **Iteration note:** R1 caught: cut 'If you want to try Sweepr DeepBlock,' (throat-clearing); R2 fixed it and was approved.

### hub-AT13 (Next Steps card 3 microcopy, `website/guides/index.html:323`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep Pro features after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that fit any product; R2 added canonical pricing but overclaimed 'every guide's fix'; R3 scoped it to Pro features after day 7.
