# /setup/microsoft-edge-windows-11 audit

- URL: `/setup/microsoft-edge-windows-11`
- File: `website/setup/microsoft-edge-windows-11.html`
- Grade: **C**
- Pillars: A C, B C, C C, D D, E D

**Rationale.** Sends users to the right store (Edge Add-ons listing pbidlabhfmaoghmofkaegcgjgmaajhop) with useful Edge-only tips (Sleeping Tabs, MSN feed), but the steps sit at y=2896px on mobile, the Tracking Prevention claims are absolute and unsourced, and the primary Edge Add-ons click is not tracked as an install start (nav.js:512-517).

**Summary.** Good Edge-specific advice, standard template friction, and a silent analytics gap on the one button that matters.

## AI tells and rewrites (draft, round 1)

### setup__microsoft-edge-windows-11-AT1 · Em-dash
- Location: `website/setup/microsoft-edge-windows-11.html:174` (hero subhead p)
- Before: "Edge Tracking Prevention uses Disconnect.me tracker lists—leaving YouTube video ads, native ad widgets, and GDPR cookie walls untouched."
- Draft: "Edge Tracking Prevention stops many trackers. It does not remove YouTube ads or click Reject on cookie banners. Sweepr DeepBlock does both."
- Status: draft

### setup__microsoft-edge-windows-11-AT2 · Filler · Swap Test fail
- Location: `website/setup/microsoft-edge-windows-11.html:183` (callout h2)
- Before: "Direct Answer: Does Edge Strict Tracking Prevention Block Video Ads or Cookie Banners?"
- Draft: "Does Edge on Strict block YouTube ads or cookie banners?"
- Status: draft

### setup__microsoft-edge-windows-11-AT3 · Em-dash
- Location: `website/setup/microsoft-edge-windows-11.html:184` (Direct Answer paragraph)
- Before: "No—Microsoft Edge’s built-in Tracking Prevention is not a full ad blocker."
- Draft: "No. Tracking Prevention is not an ad blocker. Even on Strict, YouTube video ads and cookie banners still show."
- Status: draft

### setup__microsoft-edge-windows-11-AT4 · Em-dash
- Location: `website/setup/microsoft-edge-windows-11.html:189` (tips bullet 2)
- Before: "Edge’s built-in New Tab (edge://newtab) news/promo widgets are browser UI—click the New Tab page gear icon and switch layout to Focused with content off to declutter it."
- Draft: "The MSN feed on a new tab is part of Edge, so no extension can block it. Click the gear on a new tab and turn Content off."
- Status: draft

### setup__microsoft-edge-windows-11-AT5 · Hedged/neutral
- Location: `website/setup/microsoft-edge-windows-11.html:221` (install step 1)
- Before: "Open edge://extensions and install SWEEPR Deepblock v1.4.1 from Microsoft Edge Add-ons (works identically on Windows 11 and macOS)."
- Draft: "Open Sweepr DeepBlock on Edge Add-ons and click Get, then Add extension. It is the same on Windows 11 and Mac."
- Status: draft

### setup__microsoft-edge-windows-11-AT6 · Filler
- Location: `website/setup/microsoft-edge-windows-11.html:224` (install step 4)
- Before: "Your no-card 7-day full Pro trial starts automatically on install (activate your Pro license key before day 7 to keep Pro unlocked) and verify blocking at Live Anti-Detection Test Lab."
- Draft: "Your 7-day Pro trial starts on install, no card. Open the 8-point test lab to check it works."
- Status: draft

### setup__microsoft-edge-windows-11-AT7 · Swap Test fail · Swap Test fail
- Location: `website/setup/microsoft-edge-windows-11.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Edge: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__microsoft-edge-windows-11-AT8 · Swap Test fail · Swap Test fail
- Location: `website/setup/microsoft-edge-windows-11.html:249` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Edge and 4 more devices"
- Status: draft

### setup__microsoft-edge-windows-11-AT9 · Feature-not-outcome
- Location: `website/setup/microsoft-edge-windows-11.html:250` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__microsoft-edge-windows-11-AT10 · Filler · Swap Test fail
- Location: `website/setup/microsoft-edge-windows-11.html:290` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Edge Add-ons. The 7-day trial needs no card."
- Status: draft

### setup__microsoft-edge-windows-11-AT11 · Hedged/neutral · Swap Test fail
- Location: `website/setup/microsoft-edge-windows-11.html:295` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__microsoft-edge-windows-11-AT12 · Filler · Swap Test fail
- Location: `website/setup/microsoft-edge-windows-11.html:331` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Edge is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Edge-specific screenshot: the Edge Add-ons listing with the "Get" button and the Edge permission dialog, annotated.
- Dated before/after screenshot of one UK news site on Edge Strict vs Edge + Sweepr DeepBlock (cookie banner and ad slots visible).
- Annotated screenshot of the real Edge Add-ons listing and its permission dialog on Edge (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Edge profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Write for Scannability · **status:** Needs Work · **evidence:** Step 3 at website/setup/microsoft-edge-windows-11.html:223 mixes an optional MSN tweak into the required install list. · **fix:** Move the MSN tip out of the <ol> into the tips list; keep the <ol> to 3 required steps.
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/microsoft-edge-windows-11.html:220 start at y=2896px of 6435px on mobile 390 (3.4 screens down) and y=1703px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Edge in 4 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 10.44 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/microsoft-edge-windows-11.html:250 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Edge Add-ons prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Edge Add-ons will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/microsoft-edge-windows-11.html:250). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/microsoft-edge-windows-11.html:259), "Next Steps" (website/setup/microsoft-edge-windows-11.html:280). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/microsoft-edge-windows-11.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 3 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Cognitive Bias · **status:** Needs Work · **evidence:** website/setup/microsoft-edge-windows-11.html:184 asserts Edge "still allows ... banner slots" with no source or screenshot, framing Edge as worse than it may be on Strict. · **fix:** Add a dated side-by-side screenshot of one news site on Edge Strict vs Edge + Sweepr DeepBlock, or soften to the two things you can show: YouTube ads and cookie banners.
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Edge". The numbered steps start 3.4 mobile screens down (y=2896px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__microsoft-edge-windows-11.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Edge Add-ons →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/microsoft-edge-windows-11.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__microsoft-edge-windows-11.json mobile.tapUnder24=1, tapUnder44=2; samples ['Microsoft Edge Add-ons 188x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Edge Add-ons listing. · **fix:** If detectedPlatform does not match Edge, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Edge Add-ons badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/microsoft-edge-windows-11.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/microsoft-edge-windows-11.html:283) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Edge, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/microsoft-edge-windows-11.html:259), Next Steps, then an 18-link footer. Mobile doc height 6435px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Edge users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Edge Add-ons dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/microsoft-edge-windows-11.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (11 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__microsoft-edge-windows-11.json desktop.maxLineCh=91, longLinesOver90ch=11 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 1 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__microsoft-edge-windows-11.json mobile.tapSamples=['Microsoft Edge Add-ons 188x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__microsoft-edge-windows-11.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6435px tall on a 844px screen and the install steps sit at y=2896px. · **evidence:** headless Chrome 390x844 measurement; render/setup__microsoft-edge-windows-11.json mobile.docHeightPx=6435 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Edge extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/microsoft-edge-windows-11.html:333 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/microsoft-edge-windows-11.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/microsoft-edge-windows-11.html:294, website/setup/microsoft-edge-windows-11.html:295 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.4 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=2896px (mobile), y=1703px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/microsoft-edge-windows-11.html:220 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Edge version. A person replies, not a bot."

## Technical SEO

- **issue:** Clicks on the Edge Add-ons button fire no extension_install_started event; nav.js only matches chromewebstore.google.com, addons.mozilla.org and /download. · **evidence:** website/nav.js:512-517; hero link website/setup/microsoft-edge-windows-11.html:176 · **fix:** Add microsoftedge.microsoft.com to the store-host check in nav.js (registry conflict CRM-event-extension_install_started).
- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/microsoft-edge-windows-11.html:36 JSON-LD dateModified vs website/setup/microsoft-edge-windows-11.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/microsoft-edge-windows-11.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Install step 3 "Optional: Click the gear icon..." (website/setup/microsoft-edge-windows-11.html:223): optional tip inside the required steps; move it to the tips list.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/microsoft-edge-windows-11.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/microsoft-edge-windows-11.html:250): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/microsoft-edge-windows-11.html:259): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CRM-event-extension_install_started · **proposedChange:** Treat microsoftedge.microsoft.com links as official_store installs in nav.js:512-517. · **why:** The Edge page primary CTA is invisible in install attribution.
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Edge-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__microsoft-edge-windows-11 · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Track Edge Add-ons clicks as install starts** (website/nav.js; pillar E; Visibility of System Status; effort Low; impact High): Add `|| href.includes('microsoftedge.microsoft.com')` to the store condition and isStore check (after tribunal on CRM-event-extension_install_started).
- **P0 · Move the Edge install steps into the first screen** (website/setup/microsoft-edge-windows-11.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/microsoft-edge-windows-11.html:220) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/microsoft-edge-windows-11.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Edge Add-ons will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/microsoft-edge-windows-11.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/microsoft-edge-windows-11.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Edge add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__microsoft-edge-windows-11-AT1** (final, R1): "Edge Tracking Prevention uses Disconnect.me tracker lists—leaving YouTube video ads, native ad widgets, and GDPR cookie walls untouched." -> "Edge Tracking Prevention stops many trackers. It does not remove YouTube ads or click Reject on cookie banners. Sweepr DeepBlock does both."  
  Iteration: R1 approved: em-dash and 'Disconnect.me' jargon cut; names Edge Tracking Prevention and the two gaps it leaves.
- **setup__microsoft-edge-windows-11-AT2** (final, R1): "Direct Answer: Does Edge Strict Tracking Prevention Block Video Ads or Cookie Banners?" -> "Does Edge on Strict block YouTube ads or cookie banners?"  
  Iteration: R1 approved: 'Direct Answer:' label cut; Edge-specific question kept.
- **setup__microsoft-edge-windows-11-AT3** (final, R1): "No—Microsoft Edge’s built-in Tracking Prevention is not a full ad blocker." -> "No. Tracking Prevention is not an ad blocker. Even on Strict, YouTube video ads and cookie banners still show."  
  Iteration: R1 approved: answer front-loaded and the 'Strict' setting named.
- **setup__microsoft-edge-windows-11-AT4** (final, R1): "Edge’s built-in New Tab (edge://newtab) news/promo widgets are browser UI—click the New Tab page gear icon and switch layout to Focused with content off to declutter it." -> "The MSN feed on a new tab is part of Edge, so no extension can block it. Click the gear on a new tab and turn Content off."  
  Iteration: R1 approved: honest 'no extension can block it' plus the Edge gear path.
- **setup__microsoft-edge-windows-11-AT5** (final, R1): "Open edge://extensions and install SWEEPR Deepblock v1.4.1 from Microsoft Edge Add-ons (works identically on Windows 11 and macOS)." -> "Open Sweepr DeepBlock on Edge Add-ons and click Get, then Add extension. It is the same on Windows 11 and Mac."  
  Iteration: R1 approved: uses the real Edge Add-ons button names (Get, Add extension).
- **setup__microsoft-edge-windows-11-AT6** (final, R2): "Your no-card 7-day full Pro trial starts automatically on install (activate your Pro license key before day 7 to keep Pro unlocked) and verify blocking at Live Anti-Detection Test Lab." -> "Your 7-day Pro trial starts on install, no card. Click the puzzle icon, then the eye next to Sweepr DeepBlock to show it on the toolbar, and open the 8-point test lab."  
  Iteration: R1 caught a step copied from Brave; R2 approved with the Edge toolbar-eye path.
- **setup__microsoft-edge-windows-11-AT7** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Check edge://extensions shows one ad blocker switched on, then run the 8-point test lab."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__microsoft-edge-windows-11-AT8** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "One licence: Edge on Windows 11 or Mac, plus 4 more devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__microsoft-edge-windows-11-AT9** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Edge from Edge Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__microsoft-edge-windows-11-AT10** (final, R2): "Install in 1 click with no credit card needed." -> "Add it from Edge Add-ons. No card for 7 days."  
  Iteration: R1 fixed store grammar and the 'AMO' jargon; R2 approved.
- **setup__microsoft-edge-windows-11-AT11** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for Edge and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__microsoft-edge-windows-11-AT12** (final, R3): "14-Day Money-Back Guarantee" -> "Subline: "Edge for Windows or Mac". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off 'desktop browser' subline; R2 caught truncation beside 'Copy install link' (Playwright, 390px); R3 approved, fits within the 171px subline. Copy-link button is a proposal (CRM-install-param).
