# /guides/how-to-block-reddit-sponsored-promoted-posts-in-feed: audit

- File: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html`
- Grade: **D**
- Pillars: A=D, B=C, C=C, D=C, E=D

**Rationale:** The core claim does not hold in code: the Reddit selectors live in extension/rules/abp_filter_list.txt, which nothing in manifest.json, background.js or the content scripts loads; the content script's cosmetic CSS has no Reddit ad selectors and dynamic_delta.json extraCosmeticSelectors (100) has none either. The guide tells readers Promoted posts are hidden automatically. Honest scope box is good.

**Summary:** Promises automatic hiding of Reddit Promoted posts that the shipped extension does not appear to do; only the Element Zapper path is real.

## AI tells and copy rewrites (draft round)

### reddit-AT1 (Filler)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:176` (hero intro)
- Before: "Reddit serves "Promoted" posts directly inside its first-party feed and comment threads rather than from external DoubleClick iframes. Here is how cosmetic selectors, Element Zapper, and URL stripping keep your feed clean."
- Draft: "Reddit builds its ads into the feed itself, so blocking ad servers does not remove them. You hide them on the page instead. Here is how to do it once and have it stick."

### reddit-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:182` (answer box)
- Before: "Because Reddit injects promoted cards inside its own first-party feed markup, hiding them requires cosmetic DOM rules rather than third-party domain blocking alone. SWEEPR Deepblock v1.4.1 pairs 36,019 static DNR rules + 229 tracking parameter URL stripping (tracker_params.json) with our ABP filter definitions (reddit.com##.promotedlink for Old Reddit and reddit.com##shreddit-ad-post for New Reddit) and the persistent Hide Element Zapper for newly rotated comment-ad slots."
- Draft: "Right-click a Promoted post and choose "Hide distracting element on this page". Sweepr DeepBlock saves the rule, so that kind of post stays hidden on reddit.com. Links you open from Reddit lose their tracking tags too. (Only claim automatic hiding once the Reddit selectors ship in the content script.)"

### reddit-AT3 (Hype adjective)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:193` (architecture bullet)
- Before: "Our filter definitions in extension/rules/abp_filter_list.txt explicitly target reddit.com##shreddit-ad-post."
- Draft: "Delete until the selector is loaded by the extension. abp_filter_list.txt is not referenced by manifest.json, background.js or any content script."

### reddit-AT4 (Em-dash)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:220` (scope box)
- Before: "Browser extensions filter reddit.com and old.reddit.com inside supported desktop browsers and Firefox Android—they cannot block ads inside the official iOS or Android Reddit mobile apps."
- Draft: "This works on reddit.com and old.reddit.com in desktop browsers and Firefox for Android. It cannot touch ads in the Reddit app."

### reddit-AT5 (Swap Test fail)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:242` (FAQ question)
- Before: "Which social feed ads can MV3 cosmetic filters hide (Reddit/X/Yahoo Finance) vs server-side paywalls or native affiliate links?"
- Draft: "What can't a blocker hide on Reddit?"

### reddit-AT6 (Filler)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:231` (step 3)
- Before: "Use old.reddit.com for lowest RAM usage: Combine SWEEPR with old.reddit.com (or press Alt+Shift+Z on idle tabs) if long media feeds bloat browser memory."
- Draft: "Optional: old.reddit.com uses less memory. To free memory from tabs you are not using, press Alt+Shift+Z (Control+Shift+Z on Mac)."

### reddit-AT7 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:255` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Hide Reddit promoted posts on up to 5 devices"

### reddit-AT8 (Feature-not-outcome)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:256` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock hides promoted posts you can mark once and strips tracking tags from the links you open. Free for 7 days, no card."

### reddit-AT9 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:238` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### reddit-AT10 (Filler)
- Where: `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:301` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Before/after screenshots of the same www.reddit.com feed: Promoted card visible, then hidden after one Element Zapper click. Place in step 2.
- Screenshot of popup Lists & Tabs > Hidden showing the saved reddit.com selector, in step 2.
- If automatic hiding ships: a commit or changelog line showing shreddit-ad-post added to UNIVERSAL_AD_COSMETIC_CSS or the OTA extraCosmeticSelectors, linked from the answer.

## Content (UX writing principles)

- **principle:** Focus on User Outcomes, Not Features | **status:** Fail | **evidence:** website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:182 and website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:208-209 present automatic hiding as shipped; extension/rules/abp_filter_list.txt:357-358 hold the selectors but no extension code loads that file (grep of manifest.json, background.js, content/*.js); extension/rules/dynamic_delta.json extraCosmeticSelectors has 0 Reddit entries. | **fix:** Rewrite the answer around Element Zapper (AT2) until the selectors ship; then restore the automatic claim with a changelog link.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:175); the direct answer box is at website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:181. Mobile doc height 6948px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 11.44 over 459 words (target <= 8). website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:182 answer cites reddit.com##.promotedlink and reddit.com##shreddit-ad-post filter syntax; website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:193 names Web Components. | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-block-reddit-sponsored-promoted-posts-in-feed.json desktop: longLinesOver90ch=12, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 1 em-dashes in website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:231 tells Mac users to press Alt+Shift+Z; extension/manifest.json:62-66 sets the Mac shortcut to MacCtrl+Shift+Z (Control, not Option). | **fix:** Write the shortcut as "Alt+Shift+Z (Windows, Linux) or Control+Shift+Z (Mac)" everywhere on the page.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:229 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Mental Model | **status:** Fail | **evidence:** website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:209 table says Shreddit cards are hidden "without breaking infinite scroll"; a reader who installs sees Promoted posts still there. | **fix:** Table row: "Shreddit Promoted posts | Hide once with Element Zapper | Stays hidden on reddit.com".
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:255, 2 buttons), Related cards (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:264, 6 cards) and Next Steps (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:286, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-block-reddit-sponsored-promoted-posts-in-feed.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 12 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-block-reddit-sponsored-promoted-posts-in-feed.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6948px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-block-reddit-sponsored-promoted-posts-in-feed.json mobile.docHeightPx; website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-block-reddit-sponsored-promoted-posts-in-feed.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking, Tracker-Free Links and Element Zapper, which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:296 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:337-340 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Adoption | **issue:** First-run disappointment: reader installs, Promoted posts still show, trust drops before day 8. | **evidence:** website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:182 vs extension code | **fix:** Lead with the Zapper step; set the expectation in the answer box.

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:36 (JSON-LD dateModified) vs website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-block-reddit-sponsored-promoted-posts-in-feed.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- Bullet at website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:193 naming abp_filter_list.txt as active filtering (not loaded by the extension).
- "v1.4.1 Architecture" pill (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:188): decorative.
- "Verified Research" badge (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:238): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:286-305): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:286). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-block-reddit-sponsored-promoted-posts-in-feed | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Stop claiming automatic Reddit ad hiding (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html; pillar A; Mental Model; effort Low, impact High): Apply AT2/AT3; edit table rows at lines 208-209 to the Zapper path.
- **P0** Put the answer first (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P0** Fix the Mac shortcut (website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html; pillar B; Error Prevention; effort Low, impact Med): Replace each bare "Alt+Shift+Z" with "Alt+Shift+Z (Control+Shift+Z on Mac)".
- **P1** Ship the Reddit selectors in the extension (extension/content/deepblock-content.js, extension/rules/dynamic_delta.json; pillar A; Mental Model; effort Low, impact High): Add shreddit-ad-post and .promotedlink (scoped to reddit.com) to the OTA extraCosmeticSelectors, then restore the automatic claim.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### reddit-AT1 (hero intro, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:176`)
- **Before:** Reddit serves "Promoted" posts directly inside its first-party feed and comment threads rather than from external DoubleClick iframes. Here is how cosmetic selectors, Element Zapper, and URL stripping keep your feed clean.
- **Final:** Reddit builds its ads into the feed itself, so blocking ad servers does not remove them. You hide them on the page instead: right-click a Promoted post, choose "Hide distracting element on this page", then click the post.
- **Iteration note:** R1 caught: first sentence is good (topic-specific fact), but 'Here is how to do it once and have it stick.' is throat-clearing, and 'have it stick' overpromises: the...; R2 fixed it and was approved.

### reddit-AT2 (answer box, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:182`)
- **Before:** Because Reddit injects promoted cards inside its own first-party feed markup, hiding them requires cosmetic DOM rules rather than third-party domain blocking alone. SWEEPR Deepblock v1.4.1 pairs 36,019 static DNR rules + 229 tracking parameter URL stripping (tracker_params.json) with our ABP filter definitions (reddit.com##.promotedlink for Old Reddit and reddit.com##shreddit-ad-post for New Reddit) and the persistent Hide Element Zapper for newly rotated comment-ad slots.
- **Final:** Right-click a Promoted post, choose "Hide distracting element on this page", then click the post. Sweepr DeepBlock saves a rule for that post on reddit.com. Other promoted posts may need their own click. Links you open from Reddit also lose their tracking tags.
- **Iteration note:** R1 caught: the draft ships an editor note inside the copy ('(Only claim automatic hiding once...)'); remove it from the text; R2 fixed it and was approved.

### reddit-AT3 (architecture bullet, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:193`)
- **Before:** Our filter definitions in extension/rules/abp_filter_list.txt explicitly target reddit.com##shreddit-ad-post.
- **Final:** Delete until the selector is loaded by the extension. abp_filter_list.txt is not referenced by manifest.json, background.js or any content script.
- **Iteration note:** R1 approved the deletion: confirmed abp_filter_list.txt is not referenced by manifest.json, background.js or any content script, so the claim is false today.

### reddit-AT4 (scope box, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:220`)
- **Before:** Browser extensions filter reddit.com and old.reddit.com inside supported desktop browsers and Firefox Android—they cannot block ads inside the official iOS or Android Reddit mobile apps.
- **Final:** This works on reddit.com and old.reddit.com in desktop browsers and Firefox for Android. It cannot touch ads in the Reddit app.
- **Iteration note:** R1 approved: same scope, em-dash gone, half the words.

### reddit-AT5 (FAQ question, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:242`)
- **Before:** Which social feed ads can MV3 cosmetic filters hide (Reddit/X/Yahoo Finance) vs server-side paywalls or native affiliate links?
- **Final:** What can't a blocker hide on Reddit?
- **Iteration note:** R1 approved: a question a reader would type, replacing a 20-word jargon question.

### reddit-AT6 (step 3, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:231`)
- **Before:** Use old.reddit.com for lowest RAM usage: Combine SWEEPR with old.reddit.com (or press Alt+Shift+Z on idle tabs) if long media feeds bloat browser memory.
- **Final:** Optional: old.reddit.com uses less memory. To free memory from tabs you are not using, press Alt+Shift+Z (Control+Shift+Z on Mac).
- **Iteration note:** R1 approved: verified Alt+Shift+Z / MacCtrl+Shift+Z in manifest.json:62-67 and added the Mac key the original lacked.

### reddit-AT7 (closing CTA block h2, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:255`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Hide the Reddit ads you pick and clean your links, on up to 5 devices
- **Iteration note:** R1 caught: 'Hide Reddit promoted posts' implies automatic hiding, which v1.4.1 does not do (no Reddit selectors loaded); R2 fixed it and was approved.

### reddit-AT8 (closing CTA block paragraph, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:256`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Right-click a promoted post to hide it, and Sweepr DeepBlock strips tracking tags from the links you open. Free for 7 days, no card.
- **Iteration note:** R1 caught: 'hides promoted posts you can mark once' is hard to parse and overclaims (see AT2); R2 fixed it and was approved.

### reddit-AT9 (FAQ section badge, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:238`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### reddit-AT10 (Next Steps card 3 microcopy, `website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html:301`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep the Reddit hide tool and clean links after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
