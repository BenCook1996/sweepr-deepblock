# /setup/opera-gx-gaming-browser audit

- URL: `/setup/opera-gx-gaming-browser`
- File: `website/setup/opera-gx-gaming-browser.html`
- Grade: **C**
- Pillars: A C, B C, C C, D D, E D

**Rationale.** Right store (Opera Add-ons, live per canonical facts), concrete Opera GX settings path (Alt+P, Privacy protection) and an honest Twitch SSAI caveat. Weaknesses: the claim that GX's own blocker "triggers YouTube adblock walls" leans on an unlinked subreddit, "C++ DNR rules" jargon, and the Opera Add-ons button is not tracked as an install start in nav.js:512-517. Zero em-dashes.

**Summary.** Specific GX advice and a fair Twitch caveat; unsourced claims about Opera's blocker and an analytics blind spot.

## AI tells and rewrites (draft, round 1)

### setup__opera-gx-gaming-browser-AT1 · Hedged/neutral
- Location: `website/setup/opera-gx-gaming-browser.html:174` (hero subhead p)
- Before: "Opera GX’s built-in ad blocker triggers YouTube adblock walls and misses multi-layer cookie pop-ups on gaming wikis."
- Draft: "If YouTube shows "Ad blockers are not allowed" in Opera GX, turn off GX's own blocker and use one blocker only. Sweepr DeepBlock also clicks Reject on wiki cookie pop-ups."
- Status: draft

### setup__opera-gx-gaming-browser-AT2 · Hedged/neutral
- Location: `website/setup/opera-gx-gaming-browser.html:184` (Direct Answer paragraph)
- Before: "Opera GX’s built-in “Block ads” switch lags behind YouTube anti-adblock updates and triggers “Ad blockers are not allowed” walls on r/OperaGX."
- Draft: "Opera's built-in "Block ads" switch can set off YouTube's warning (link a dated thread or your own screenshot)."
- Status: draft

### setup__opera-gx-gaming-browser-AT3 · Feature-not-outcome
- Location: `website/setup/opera-gx-gaming-browser.html:197` (architecture paragraph)
- Before: "SWEEPR blocks pre-request ad auctions via C++ DNR rules and auto-rejects cookie walls cleanly."
- Draft: "Sweepr DeepBlock stops ad requests before they load and clicks Reject on cookie walls."
- Status: draft

### setup__opera-gx-gaming-browser-AT4 · Filler
- Location: `website/setup/opera-gx-gaming-browser.html:195` (architecture badge)
- Before: "Opera Add-ons Native"
- Draft: "From Opera Add-ons"
- Status: draft

### setup__opera-gx-gaming-browser-AT5 · Hedged/neutral
- Location: `website/setup/opera-gx-gaming-browser.html:233` (FAQ 1 answer)
- Before: "Opera’s built-in ad blocker relies on delayed filter updates and causes scriptlet conflicts when stacked with extensions."
- Draft: "Two blockers at once confuse YouTube. Turn Opera's own one off, clear youtube.com cookies, then reload."
- Status: draft

### setup__opera-gx-gaming-browser-AT6 · Swap Test fail · Swap Test fail
- Location: `website/setup/opera-gx-gaming-browser.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Opera GX: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__opera-gx-gaming-browser-AT7 · Swap Test fail · Swap Test fail
- Location: `website/setup/opera-gx-gaming-browser.html:249` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Opera GX and 4 more devices"
- Status: draft

### setup__opera-gx-gaming-browser-AT8 · Feature-not-outcome
- Location: `website/setup/opera-gx-gaming-browser.html:250` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__opera-gx-gaming-browser-AT9 · Filler · Swap Test fail
- Location: `website/setup/opera-gx-gaming-browser.html:290` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Opera Add-ons. The 7-day trial needs no card."
- Status: draft

### setup__opera-gx-gaming-browser-AT10 · Hedged/neutral · Swap Test fail
- Location: `website/setup/opera-gx-gaming-browser.html:295` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__opera-gx-gaming-browser-AT11 · Filler · Swap Test fail
- Location: `website/setup/opera-gx-gaming-browser.html:331` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Opera GX is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Screenshot of Opera GX Settings, Privacy protection with Block ads off, annotated, inside step 1.
- Dated screenshot of a Fandom wiki in Opera GX with and without Sweepr DeepBlock (cookie wall and video ad visible).
- Annotated screenshot of the real Opera Add-ons listing and its permission dialog on Opera GX (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Opera GX profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Write for Scannability · **status:** Needs Work · **evidence:** The h1 covers "Opera & Opera GX" but step 1 (website/setup/opera-gx-gaming-browser.html:222) only names Opera GX. · **fix:** "Open Settings (Alt+P in both Opera and Opera GX), then Privacy protection."
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/opera-gx-gaming-browser.html:221 start at y=3240px of 6617px on mobile 390 (3.8 screens down) and y=1869px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Opera GX in 3 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 11.41 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/opera-gx-gaming-browser.html:250 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Opera Add-ons prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Opera Add-ons will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/opera-gx-gaming-browser.html:250). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/opera-gx-gaming-browser.html:259), "Next Steps" (website/setup/opera-gx-gaming-browser.html:280). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/opera-gx-gaming-browser.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 0 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Opera GX". The numbered steps start 3.8 mobile screens down (y=3240px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__opera-gx-gaming-browser.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Opera Add-ons →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/opera-gx-gaming-browser.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__opera-gx-gaming-browser.json mobile.tapUnder24=3, tapUnder44=2; samples ['Twitch Mid-Roll Guide 170x20', 'Opera Add-ons 118x20', 'Live Anti-Detection Test Lab 219x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Opera Add-ons listing. · **fix:** If detectedPlatform does not match Opera GX, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Opera Add-ons badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/opera-gx-gaming-browser.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/opera-gx-gaming-browser.html:283) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Opera GX, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/opera-gx-gaming-browser.html:259), Next Steps, then an 18-link footer. Mobile doc height 6617px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Opera GX users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Opera Add-ons dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/opera-gx-gaming-browser.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (9 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__opera-gx-gaming-browser.json desktop.maxLineCh=91, longLinesOver90ch=9 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 3 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__opera-gx-gaming-browser.json mobile.tapSamples=['Twitch Mid-Roll Guide 170x20', 'Opera Add-ons 118x20', 'Live Anti-Detection Test Lab 219x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__opera-gx-gaming-browser.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6617px tall on a 844px screen and the install steps sit at y=3240px. · **evidence:** headless Chrome 390x844 measurement; render/setup__opera-gx-gaming-browser.json mobile.docHeightPx=6617 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Opera GX extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/opera-gx-gaming-browser.html:333 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/opera-gx-gaming-browser.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/opera-gx-gaming-browser.html:294, website/setup/opera-gx-gaming-browser.html:295 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.8 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3240px (mobile), y=1869px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/opera-gx-gaming-browser.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Opera GX version. A person replies, not a bot."

## Technical SEO

- **issue:** Opera Add-ons clicks fire no extension_install_started event. · **evidence:** website/nav.js:512-517; hero website/setup/opera-gx-gaming-browser.html:176 · **fix:** Add addons.opera.com to the store-host check (registry CRM-event-extension_install_started).
- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/opera-gx-gaming-browser.html:36 JSON-LD dateModified vs website/setup/opera-gx-gaming-browser.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/opera-gx-gaming-browser.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Table row "Opera Native + Extension (Stacked)" (website/setup/opera-gx-gaming-browser.html:209): third repetition of the never-stack rule.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/opera-gx-gaming-browser.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/opera-gx-gaming-browser.html:250): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/opera-gx-gaming-browser.html:259): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CRM-event-extension_install_started · **proposedChange:** Treat addons.opera.com links as official_store installs. · **why:** Primary CTA on this page is unattributed.
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Opera GX-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__opera-gx-gaming-browser · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Track Opera Add-ons clicks as install starts** (website/nav.js; pillar E; Visibility of System Status; effort Low; impact High): Add `|| href.includes('addons.opera.com')` to the store condition (tribunal CRM-event-extension_install_started).
- **P0 · Move the Opera GX install steps into the first screen** (website/setup/opera-gx-gaming-browser.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/opera-gx-gaming-browser.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/opera-gx-gaming-browser.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Opera Add-ons will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/opera-gx-gaming-browser.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/opera-gx-gaming-browser.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Opera GX add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__opera-gx-gaming-browser-AT1** (final, R2): "Opera GX’s built-in ad blocker triggers YouTube adblock walls and misses multi-layer cookie pop-ups on gaming wikis." -> "If YouTube shows 'Ad blockers are not allowed' in Opera GX, turn off Block ads in Settings (Alt+P) and run one blocker. Sweepr DeepBlock also clicks Reject on cookie pop-ups on game wikis."  
  Iteration: R1 added the GX Settings (Alt+P) path; R2 approved.
- **setup__opera-gx-gaming-browser-AT2** (final, R2): "Opera GX’s built-in “Block ads” switch lags behind YouTube anti-adblock updates and triggers “Ad blockers are not allowed” walls on r/OperaGX." -> "Opera GX's built-in Block ads switch can set off YouTube's warning when another blocker is also running."  
  Iteration: R1 removed an editor note from copy; R2 approved.
- **setup__opera-gx-gaming-browser-AT3** (final, R2): "SWEEPR blocks pre-request ad auctions via C++ DNR rules and auto-rejects cookie walls cleanly." -> "Sweepr DeepBlock stops ad requests with 36,019 rules before they load, and clicks Reject on 160 cookie consent tools."  
  Iteration: R1 added 36,019 rules and 160 consent tools to pass the competitor swap; R2 approved.
- **setup__opera-gx-gaming-browser-AT4** (final, R1): "Opera Add-ons Native" -> "From Opera Add-ons"  
  Iteration: R1 approved: 'Native' cut; names the real store.
- **setup__opera-gx-gaming-browser-AT5** (final, R2): "Opera’s built-in ad blocker relies on delayed filter updates and causes scriptlet conflicts when stacked with extensions." -> "Two blockers at once trip YouTube's check. Turn off Block ads in Settings (Alt+P), clear youtube.com cookies, then reload."  
  Iteration: R1 replaced 'confuse' with the GX path; R2 approved.
- **setup__opera-gx-gaming-browser-AT6** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Turn off GX's own Block ads in Settings (Alt+P) first, then run the 8-point test lab."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__opera-gx-gaming-browser-AT7** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "One licence: GX on your gaming PC and 4 more devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__opera-gx-gaming-browser-AT8** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Opera GX from Opera Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__opera-gx-gaming-browser-AT9** (final, R2): "Install in 1 click with no credit card needed." -> "Add it from Opera Add-ons. No card for 7 days."  
  Iteration: R1 fixed store grammar and the 'AMO' jargon; R2 approved.
- **setup__opera-gx-gaming-browser-AT10** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for GX and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__opera-gx-gaming-browser-AT11** (final, R3): "14-Day Money-Back Guarantee" -> "Subline: "GX Mobile: no add-ons". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off 'desktop browser' subline; R2 caught truncation beside 'Copy install link' (Playwright, 390px); R3 approved, fits within the 171px subline. Copy-link button is a proposal (CRM-install-param).
