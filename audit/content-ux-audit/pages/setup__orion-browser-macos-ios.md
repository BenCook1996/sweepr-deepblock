# /setup/orion-browser-macos-ios audit

- URL: `/setup/orion-browser-macos-ios`
- File: `website/setup/orion-browser-macos-ios.html`
- Grade: **D**
- Pillars: A D, B D, C C, D D, E D

**Rationale.** States twice that "SWEEPR Deepblock v1.4.1 ships a native Apple Safari Web Extension for macOS & iOS" (Safari is in App Store review, not live), claims "Testing on WebKit shows..." with no test published, and the H1 promises iOS while the body says iOS is unsupported. Orion's extension support is partial, yet the page asserts full rule and cookie support with no caveat on tab sleep.

**Summary.** Honest about WKWebView limits, dishonest about Safari, and unproven on Orion itself.

## AI tells and rewrites (draft, round 1)

### setup__orion-browser-macos-ios-AT1 · Filler
- Location: `website/setup/orion-browser-macos-ios.html:184` (Direct Answer paragraph)
- Before: "SWEEPR Deepblock v1.4.1 ships a native Apple Safari Web Extension for macOS & iOS, while Orion browser itself remains unsupported on iOS/WKWebView."
- Draft: "The Safari version of Sweepr DeepBlock is in App Store review. Until it is live there is nothing to install on iPhone or iPad."
- Status: draft

### setup__orion-browser-macos-ios-AT2 · Hedged/neutral
- Location: `website/setup/orion-browser-macos-ios.html:184` (Direct Answer paragraph)
- Before: "On macOS, Orion includes an experimental Chrome/Firefox extension bridge that runs SWEEPR Deepblock v1.4.1 (36,019 static rules, GDPR cookie auto-rejection, URL tracking parameter stripping) on top of WebKit’s battery-efficient engine."
- Draft: "On a Mac, Orion can install Firefox and Chrome add-ons. Its support is still marked experimental, so test the 8-point lab after you install."
- Status: draft

### setup__orion-browser-macos-ios-AT3 · Hedged/neutral
- Location: `website/setup/orion-browser-macos-ios.html:197` (architecture paragraph)
- Before: "Testing on WebKit shows Firefox Add-ons builds often integrate more predictably with Orion’s WebExtension shim"
- Draft: "(publish the test with date and Orion version, or delete this sentence)"
- Status: draft

### setup__orion-browser-macos-ios-AT4 · Filler
- Location: `website/setup/orion-browser-macos-ios.html:197` (architecture paragraph)
- Before: "Your single Pro license covers up to 5 desktop/Android Firefox installs."
- Draft: "One Pro licence covers 5 devices in any supported browser."
- Status: draft

### setup__orion-browser-macos-ios-AT5 · Hedged/neutral
- Location: `website/setup/orion-browser-macos-ios.html:189` (caveat bullet 1)
- Before: "As confirmed across r/OrionBrowser, desktop adblockers synced or installed on Orion iOS cannot reliably execute background filter updates inside WKWebView."
- Draft: "On iPhone and iPad, Orion cannot run desktop add-ons fully. Use Orion's own Content Blocker there."
- Status: draft

### setup__orion-browser-macos-ios-AT6 · Hedged/neutral · Swap Test fail
- Location: `website/setup/orion-browser-macos-ios.html:188` (callout h2)
- Before: "Honest Caveats: Orion iOS WKWebView & Built-In Blocker Conflicts"
- Draft: "What does not work on Orion"
- Status: draft

### setup__orion-browser-macos-ios-AT7 · Filler
- Location: `website/setup/orion-browser-macos-ios.html:241` (FAQ 3 answer)
- Before: "SWEEPR Deepblock v1.4.1 ships a native Apple Safari Web Extension for macOS & iOS (alongside Chromium 116+ desktop and Gecko 128.0+ desktop/Android browsers)"
- Draft: "Not yet. The Safari version is in App Store review. Today it runs on Chrome, Edge, Brave, Opera and Firefox (desktop and Android)."
- Status: draft

### setup__orion-browser-macos-ios-AT8 · Swap Test fail · Swap Test fail
- Location: `website/setup/orion-browser-macos-ios.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Orion for Mac: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__orion-browser-macos-ios-AT9 · Swap Test fail · Swap Test fail
- Location: `website/setup/orion-browser-macos-ios.html:249` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Orion for Mac and 4 more devices"
- Status: draft

### setup__orion-browser-macos-ios-AT10 · Feature-not-outcome
- Location: `website/setup/orion-browser-macos-ios.html:250` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__orion-browser-macos-ios-AT11 · Filler · Swap Test fail
- Location: `website/setup/orion-browser-macos-ios.html:290` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Firefox Add-ons (AMO) or Chrome Web Store. The 7-day trial needs no card."
- Status: draft

### setup__orion-browser-macos-ios-AT12 · Hedged/neutral · Swap Test fail
- Location: `website/setup/orion-browser-macos-ios.html:295` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__orion-browser-macos-ios-AT13 · Filler · Swap Test fail
- Location: `website/setup/orion-browser-macos-ios.html:331` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Orion for Mac is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Dated test lab result screenshot from Orion for Mac (Orion version shown) with Sweepr DeepBlock installed from AMO; list which of the 8 checks pass.
- Annotated screenshot of the real Firefox Add-ons (AMO) or Chrome Web Store listing and its permission dialog on Orion for Mac (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Orion for Mac profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** Tab & RAM Tamer relies on chrome.tabs.discard (extension/background.js:39 checks support); the page only says behaviours "differ" (website/setup/orion-browser-macos-ios.html:189). | No sentence on this page explains the permissions the Firefox Add-ons (AMO) or Chrome Web Store prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** "Tab sleep may not work in Orion. Ad and cookie blocking are the parts to check in the test lab." | Add above the install step: "Firefox Add-ons (AMO) or Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/orion-browser-macos-ios.html:221 start at y=3262px of 6868px on mobile 390 (3.9 screens down) and y=1863px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Orion for Mac in 3 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 12.47 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/orion-browser-macos-ios.html:250 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/orion-browser-macos-ios.html:250). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/orion-browser-macos-ios.html:259), "Next Steps" (website/setup/orion-browser-macos-ios.html:280). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/orion-browser-macos-ios.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 1 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Information Scent · **status:** Fail · **evidence:** H1 "Orion Browser Ad Blocker (macOS & iOS)" (website/setup/orion-browser-macos-ios.html:173) but step heading says "macOS Only" and iOS is unsupported. | One tool, four names on this page: "8-point adblock test lab" (website/setup/orion-browser-macos-ios.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** H1 should say macOS; iOS answer goes in one FAQ (registry SEO-setup__orion-browser-macos-ios). | Use one label everywhere: "8-point test lab".
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Orion for Mac". The numbered steps start 3.9 mobile screens down (y=3262px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__orion-browser-macos-ios.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install via Mozilla AMO (macOS) →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/orion-browser-macos-ios.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__orion-browser-macos-ios.json mobile.tapUnder24=2, tapUnder44=2; samples ['Mozilla Add-ons (AMO) 181x20', 'Live Anti-Detection Test Lab 219x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Firefox Add-ons (AMO) or Chrome Web Store listing. · **fix:** If detectedPlatform does not match Orion for Mac, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Firefox Add-ons (AMO) or Chrome Web Store badge as the step-1 button.
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/orion-browser-macos-ios.html:283) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Orion for Mac, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/orion-browser-macos-ios.html:259), Next Steps, then an 18-link footer. Mobile doc height 6868px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Orion for Mac users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Firefox Add-ons (AMO) or Chrome Web Store dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/orion-browser-macos-ios.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (10 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__orion-browser-macos-ios.json desktop.maxLineCh=91, longLinesOver90ch=10 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 2 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__orion-browser-macos-ios.json mobile.tapSamples=['Mozilla Add-ons (AMO) 181x20', 'Live Anti-Detection Test Lab 219x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__orion-browser-macos-ios.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6868px tall on a 844px screen and the install steps sit at y=3262px. · **evidence:** headless Chrome 390x844 measurement; render/setup__orion-browser-macos-ios.json mobile.docHeightPx=6868 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Orion for Mac extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/orion-browser-macos-ios.html:333 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/orion-browser-macos-ios.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/orion-browser-macos-ios.html:294, website/setup/orion-browser-macos-ios.html:295 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** iPhone visitors (likely, given "iOS" in H1) get a hero button to AMO they cannot use and no honest fallback. · **evidence:** website/setup/orion-browser-macos-ios.html:176 · **fix:** On iOS UA show: "No iPhone version yet. The Safari version is in App Store review." and hide the AMO button.
- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.9 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3262px (mobile), y=1863px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/orion-browser-macos-ios.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Orion for Mac version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/orion-browser-macos-ios.html:36 JSON-LD dateModified vs website/setup/orion-browser-macos-ios.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/orion-browser-macos-ios.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Sentence "Testing on WebKit shows ..." (website/setup/orion-browser-macos-ios.html:197): unpublished test presented as evidence.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/orion-browser-macos-ios.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/orion-browser-macos-ios.html:250): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/orion-browser-macos-ios.html:259): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** SEO-setup__orion-browser-macos-ios · **proposedChange:** H1 to "Orion Browser Ad Blocker for macOS: Setup Guide (iOS limits explained)"; meta description keeps "Kagi Orion". · **why:** H1 promises iOS support that does not exist.
- **registryId:** CL-notes-SOT · **proposedChange:** Replace both Safari availability statements with "in App Store review". · **why:** Canonical: Safari not live.
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Orion for Mac-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__orion-browser-macos-ios · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Remove false Safari availability and unproven test claim** (website/setup/orion-browser-macos-ios.html; pillar A; Cognitive Bias; effort Low; impact High): aiTells drafts for Direct Answer, architecture paragraph and FAQ 3.
- **P0 · Move the Orion for Mac install steps into the first screen** (website/setup/orion-browser-macos-ios.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/orion-browser-macos-ios.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/orion-browser-macos-ios.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Firefox Add-ons (AMO) or Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/orion-browser-macos-ios.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/orion-browser-macos-ios.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Orion for Mac add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__orion-browser-macos-ios-AT1** (final, R1): "SWEEPR Deepblock v1.4.1 ships a native Apple Safari Web Extension for macOS & iOS, while Orion browser itself remains unsupported on iOS/WKWebView." -> "The Safari version of Sweepr DeepBlock is in App Store review. Until it is live there is nothing to install on iPhone or iPad."  
  Iteration: R1 approved: removed the false 'ships a native Safari Web Extension'; Safari correctly in App Store review.
- **setup__orion-browser-macos-ios-AT2** (final, R1): "On macOS, Orion includes an experimental Chrome/Firefox extension bridge that runs SWEEPR Deepblock v1.4.1 (36,019 static rules, GDPR cookie auto-rejection, URL tracking parameter stripping) on top of WebKit’s battery-efficient engine." -> "On a Mac, Orion can install Firefox and Chrome add-ons. Its support is still marked experimental, so test the 8-point lab after you install."  
  Iteration: R1 approved: honest 'experimental' caveat plus a check step; 'battery-efficient' adjective and rule dump cut.
- **setup__orion-browser-macos-ios-AT3** (final, R2): "Testing on WebKit shows Firefox Add-ons builds often integrate more predictably with Orion’s WebExtension shim" -> "[DELETE] No Orion test is published; remove the sentence 'Testing on WebKit shows ... WebExtension shim' from the architecture paragraph."  
  Iteration: R1 forced a choice on an unpublished test; R2 approved deleting it.
- **setup__orion-browser-macos-ios-AT4** (final, R2): "Your single Pro license covers up to 5 desktop/Android Firefox installs." -> "One Pro licence covers 5 devices, Orion on your Mac included."  
  Iteration: R1 fixed 'any supported browser' on an experimental browser; R2 approved.
- **setup__orion-browser-macos-ios-AT5** (final, R2): "As confirmed across r/OrionBrowser, desktop adblockers synced or installed on Orion iOS cannot reliably execute background filter updates inside WKWebView." -> "Sweepr DeepBlock does not support Orion on iPhone or iPad. Use Orion's built-in content blocker there."  
  Iteration: R1 replaced the vague 'cannot run fully' with a clear support statement; R2 approved.
- **setup__orion-browser-macos-ios-AT6** (final, R1): "Honest Caveats: Orion iOS WKWebView & Built-In Blocker Conflicts" -> "What does not work on Orion"  
  Iteration: R1 approved: 'Honest Caveats' and WKWebView jargon cut to a plain, direct h2.
- **setup__orion-browser-macos-ios-AT7** (final, R1): "SWEEPR Deepblock v1.4.1 ships a native Apple Safari Web Extension for macOS & iOS (alongside Chromium 116+ desktop and Gecko 128.0+ desktop/Android browsers)" -> "Not yet. The Safari version is in App Store review. Today it runs on Chrome, Edge, Brave, Opera and Firefox (desktop and Android)."  
  Iteration: R1 approved: false Safari availability removed; lists the five live browsers.
- **setup__orion-browser-macos-ios-AT8** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Orion's add-on support is marked experimental. Run the 8-point test lab on your Mac after you install."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__orion-browser-macos-ios-AT9** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "Orion on Mac: experimental, but one licence covers 5 devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__orion-browser-macos-ios-AT10** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Orion on your Mac from Firefox Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__orion-browser-macos-ios-AT11** (final, R3): "Install in 1 click with no credit card needed." -> "Add it from Firefox Add-ons or the Chrome Web Store. No card for 7 days."  
  Iteration: R1 fixed 'the Firefox Add-ons (AMO)'; R2 restored 'the Chrome Web Store'; R3 approved.
- **setup__orion-browser-macos-ios-AT12** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for your Mac and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__orion-browser-macos-ios-AT13** (final, R2): "14-Day Money-Back Guarantee" -> "Subline: "Open this page on your Mac". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off subline; R2 approved (measured fit at 390px beside 'Copy install link'). New button is a proposal under CRM-install-param.
