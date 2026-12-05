# /guides/how-to-automatically-reject-cookie-banners-uk: audit

- File: `website/guides/how-to-automatically-reject-cookie-banners-uk.html`
- Grade: **D**
- Pillars: A=C, B=D, C=C, D=C, E=D

**Rationale:** States Safari (macOS & iOS) ships today, which contradicts the canonical fact that Safari is in App Store review. Otherwise the mechanism is real (unlockScrollIfFrozenByModal, queryAllDeep exist in deepblock-content.js) and the pay-or-consent limit is honest. FKGL 13.71, the highest of the guides after the glossary.

**Summary:** The strongest problem-fit guide in the batch (scroll lock, pay-or-consent) undermined by a false Safari claim and selector-level jargon in the first answer.

## AI tells and copy rewrites (draft round)

### cookie-AT1 (Filler)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:176` (hero intro)
- Before: "Simply hiding cookie overlays with CSS often leaves websites frozen with overflow:hidden scroll locks or undecided consent states. Learn how active rejection works and where client-side clickers stop."
- Draft: "Most cookie blockers hide the banner. The site still thinks you have not chosen, and the page often stays frozen. Sweepr DeepBlock clicks "Reject all" for you, then unlocks the page so you can scroll."

### cookie-AT2 (Feature-not-outcome)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:182` (answer box)
- Before: "SWEEPR Deepblock v1.4.1 enables Auto-Decline Cookie Pop-Ups (cookieAutoClose), which scans both standard DOM and Shadow DOM up to depth 4 for official "Reject All" / "Decline" buttons on OneTrust, Cookiebot, Quantcast, Didomi, Usercentrics, Axeptio, Civic UK, and ConsentManager banners, clicks the minimal-consent control, and immediately runs unlockScrollIfFrozenByModal() to restore page scrolling."
- Draft: "Turn on Auto-Decline Cookie Pop-Ups in Sweepr DeepBlock. It finds the real "Reject all" button on banners such as OneTrust, Cookiebot and Didomi, clicks it, and unlocks the page. You never see the banner."

### cookie-AT3 (Hedged/neutral)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:221` (limits box)
- Before: "SWEEPR Deepblock v1.4.1 ships for Chrome, Edge, Brave, Opera (MV3), Firefox (Desktop & Android), and Apple Safari (macOS & iOS)."
- Draft: "Sweepr DeepBlock works on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review and not out yet."

### cookie-AT4 (Em-dash)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:248` (FAQ answer)
- Before: "When a publisher enforces consent server-side—offering only "Subscribe" or "Accept Tracking"—there is no free "Reject All" button in the DOM to click."
- Draft: "Some sites only offer "Subscribe" or "Accept tracking". There is no free "Reject all" button to click, so no extension can click it for you."

### cookie-AT5 (Swap Test fail)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:243` (FAQ question)
- Before: "Why do Redditors prefer Consent-O-Matic or active auto-rejectors over Avast-owned "I Don't Care About Cookies"?"
- Draft: "Is "I Don't Care About Cookies" still safe to use?"

### cookie-AT6 (Feature-not-outcome)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:187` (section h2)
- Before: "How Active CMP Rejection Works vs CSS Banner Hiding"
- Draft: "Why clicking "Reject" beats hiding the banner"

### cookie-AT7 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:260` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Say no to cookie banners on every site, on up to 5 devices"

### cookie-AT8 (Feature-not-outcome)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:261` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock clicks "Reject all" for you on 160 cookie banner systems and unlocks the page. Free for 7 days, no card."

### cookie-AT9 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:239` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### cookie-AT10 (Filler)
- Where: `website/guides/how-to-automatically-reject-cookie-banners-uk.html:331` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Side-by-side screenshot pair on a UK news site using OneTrust: left, banner hidden by a CSS hider with the page frozen; right, Sweepr DeepBlock with the banner gone and the page scrolled. Place under the answer box.
- Screenshot of DevTools Application > Cookies after auto-reject showing the OneTrust consent cookie set to reject (OptanonConsent groups with only C0001). Proves rejection, not hiding.
- Popup screenshot of Settings & Tabs > Engines with "Auto-Decline Cookie Pop-Ups" on, in step 2.
- A short table of the 160 named CMP frameworks (exported from deepblock-content.js) linked from the h2, so "160" is checkable.

## Content (UX writing principles)

- **principle:** Focus on User Outcomes, Not Features | **status:** Fail | **evidence:** website/guides/how-to-automatically-reject-cookie-banners-uk.html:193-196 four bullets open with selector lists before the benefit. | **fix:** Lead each bullet with the outcome ("Banner gone, page scrolls"), push the selectors into a <details> block.
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-automatically-reject-cookie-banners-uk.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-automatically-reject-cookie-banners-uk.html:175); the direct answer box is at website/guides/how-to-automatically-reject-cookie-banners-uk.html:181. Mobile doc height 8158px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 13.71 over 577 words (target <= 8). website/guides/how-to-automatically-reject-cookie-banners-uk.html:182 is one 70-word sentence with cookieAutoClose and unlockScrollIfFrozenByModal(); website/guides/how-to-automatically-reject-cookie-banners-uk.html:193 lists CSS selectors (#onetrust-reject-all-handler, .qc-cmp2-summary-buttons ...). | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-automatically-reject-cookie-banners-uk.json desktop: longLinesOver90ch=15, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 2 em-dashes in website/guides/how-to-automatically-reject-cookie-banners-uk.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-automatically-reject-cookie-banners-uk.html:230 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Mental Model | **status:** Needs Work | **evidence:** website/guides/how-to-automatically-reject-cookie-banners-uk.html:221 promises Safari on iOS; a reader on an iPhone will look for it in the App Store and fail. | **fix:** Use the AT3 rewrite and link /download for the live browser list.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-automatically-reject-cookie-banners-uk.html:260, 2 buttons), Related cards (website/guides/how-to-automatically-reject-cookie-banners-uk.html:269, 6 cards) and Next Steps (website/guides/how-to-automatically-reject-cookie-banners-uk.html:316, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-automatically-reject-cookie-banners-uk.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 15 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-automatically-reject-cookie-banners-uk.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 8158px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-automatically-reject-cookie-banners-uk.json mobile.docHeightPx; website/guides/how-to-automatically-reject-cookie-banners-uk.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-automatically-reject-cookie-banners-uk.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** Cross-page fact conflict: Safari listed as shipping. | **evidence:** website/guides/how-to-automatically-reject-cookie-banners-uk.html:221 vs canonical fact (BRIEF: Safari in App Store review, not live) | **fix:** Use AT3 rewrite.
- **issue:** The steps rely on Auto-Decline Cookie Pop-Ups (pro_cookie_autoreject) and Element Zapper (pro_element_zapper), which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-automatically-reject-cookie-banners-uk.html:326 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-automatically-reject-cookie-banners-uk.html:367-370 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** UK readers searching "reject cookies automatically" get a 70-word technical sentence as the answer. | **evidence:** website/guides/how-to-automatically-reject-cookie-banners-uk.html:182 | **fix:** Use AT2 rewrite: action first, mechanism second.

## Technical SEO

- **issue:** Title "Automatically Reject Cookies (2026): Auto-Decline Popups" and h1 differ in key terms; fine for SEO but meta description repeats browser list instead of the scroll-lock angle. | **evidence:** registry SEO-guides__how-to-automatically-reject-cookie-banners-uk | **fix:** No change now; log for tribunal if the scroll-lock angle tests better.
- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-automatically-reject-cookie-banners-uk.html:36 (JSON-LD dateModified) vs website/guides/how-to-automatically-reject-cookie-banners-uk.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-automatically-reject-cookie-banners-uk.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- The Safari sentence at website/guides/how-to-automatically-reject-cookie-banners-uk.html:221 (false; replace with AT3, do not keep both).
- "v1.4.1 Architecture" pill (website/guides/how-to-automatically-reject-cookie-banners-uk.html:188): decorative, repeats the version already in the status card.
- "Verified Research" badge (website/guides/how-to-automatically-reject-cookie-banners-uk.html:239): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-automatically-reject-cookie-banners-uk.html:316-335): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-automatically-reject-cookie-banners-uk.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-notes-SOT | **proposedChange:** Replace the Safari claim at website/guides/how-to-automatically-reject-cookie-banners-uk.html:221 with "Safari is in App Store review". | **why:** Page contradicts the canonical fact.
- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-automatically-reject-cookie-banners-uk.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-automatically-reject-cookie-banners-uk.html:316). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-automatically-reject-cookie-banners-uk | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Fix the Safari claim (website/guides/how-to-automatically-reject-cookie-banners-uk.html; pillar A; Mental Model; effort Low, impact High): Use AT3 rewrite.
- **P0** Put the answer first (website/guides/how-to-automatically-reject-cookie-banners-uk.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-automatically-reject-cookie-banners-uk.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P1** Add the before/after scroll-lock screenshot pair (website/guides/how-to-automatically-reject-cookie-banners-uk.html; pillar A; Aesthetic-Usability Effect; effort Med, impact High): See proofOfWork item 1; place under the answer box.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### cookie-AT1 (hero intro, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:176`)
- **Before:** Simply hiding cookie overlays with CSS often leaves websites frozen with overflow:hidden scroll locks or undecided consent states. Learn how active rejection works and where client-side clickers stop.
- **Final:** To reject cookie banners automatically, use a tool that clicks "Reject all" instead of hiding the banner. A hidden banner leaves your choice unmade and can freeze the page. Sweepr DeepBlock clicks "Reject all" on 160 banner systems, then unlocks the scroll.
- **Iteration note:** R1 caught: the first sentence 'Most cookie blockers hide the banner' is a claim about rivals (unbacked 'Most'; Consent-O-Matic clicks too), not the answer; R2 fixed it and was approved.

### cookie-AT2 (answer box, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:182`)
- **Before:** SWEEPR Deepblock v1.4.1 enables Auto-Decline Cookie Pop-Ups (cookieAutoClose), which scans both standard DOM and Shadow DOM up to depth 4 for official "Reject All" / "Decline" buttons on OneTrust, Cookiebot, Quantcast, Didomi, Usercentrics, Axeptio, Civic UK, and ConsentManager banners, clicks the minimal-consent control, and immediately runs unlockScrollIfFrozenByModal() to restore page scrolling.
- **Final:** Turn on Auto-Decline Cookie Pop-Ups in Sweepr DeepBlock. It finds the real "Reject all" button on 160 banner systems, including OneTrust, Cookiebot and Didomi, clicks it, and unlocks the page.
- **Iteration note:** R1 caught: 'You never see the banner.' is unbacked: the clicker runs after the banner renders and can flash, and it does nothing where no reject button exists (see AT4); R2 fixed it and was approved.

### cookie-AT3 (limits box, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:221`)
- **Before:** SWEEPR Deepblock v1.4.1 ships for Chrome, Edge, Brave, Opera (MV3), Firefox (Desktop & Android), and Apple Safari (macOS & iOS).
- **Final:** Sweepr DeepBlock works on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review and not out yet.
- **Iteration note:** R1 approved: fixes a false Safari claim (it is in App Store review, not live) and lists the five live browsers exactly.

### cookie-AT4 (FAQ answer, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:248`)
- **Before:** When a publisher enforces consent server-side—offering only "Subscribe" or "Accept Tracking"—there is no free "Reject All" button in the DOM to click.
- **Final:** Some sites only offer "Subscribe" or "Accept tracking". With no free "Reject all" button on the page, no extension can reject for you.
- **Iteration note:** R1 caught: 'no free "Reject all" button to click, so no extension can click it for you' says 'click' twice; R2 fixed it and was approved.

### cookie-AT5 (FAQ question, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:243`)
- **Before:** Why do Redditors prefer Consent-O-Matic or active auto-rejectors over Avast-owned "I Don't Care About Cookies"?
- **Final:** Why not just use "I Don't Care About Cookies"?
- **Iteration note:** R1 caught: the answer below (line 244) is about trust after the Avast/Gen Digital sale and about hiders leaving consent unmade; it never says the tool is unsafe; R2 fixed it and was approved.

### cookie-AT6 (section h2, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:187`)
- **Before:** How Active CMP Rejection Works vs CSS Banner Hiding
- **Final:** Why clicking "Reject" beats hiding the banner
- **Iteration note:** R1 approved: turns a spec heading into a clear stance (clicking beats hiding) that the section then proves.

### cookie-AT7 (closing CTA block h2, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:260`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Reject cookie banners for you on up to 5 devices
- **Iteration note:** R1 caught: 'on every site' contradicts AT4 (pay-or-accept sites have no reject button) and the 160-system coverage; R2 fixed it and was approved.

### cookie-AT8 (closing CTA block paragraph, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:261`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock clicks "Reject all" for you on 160 cookie banner systems and unlocks the page. Free for 7 days, no card.
- **Iteration note:** R1 approved: replaces the 36,019-rule dump with the one fact that matters here (160 banner systems) and the trial terms.

### cookie-AT9 (FAQ section badge, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:239`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### cookie-AT10 (Next Steps card 3 microcopy, `website/guides/how-to-automatically-reject-cookie-banners-uk.html:331`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep cookie rejection after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
