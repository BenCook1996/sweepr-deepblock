# /setup/kiwi-browser-android audit

- URL: `/setup/kiwi-browser-android`
- File: `website/setup/kiwi-browser-android.html`
- Grade: **C**
- Pillars: A C, B C, C C, D D, E D

**Rationale.** Right call (Kiwi is dead, move to Firefox for Android, which is live per canonical facts) and the only page in the batch built for a phone. But the hero button sends a Kiwi user to an AMO page they cannot use until Firefox is installed, the mobile sticky "Install Now" goes to /download (not Firefox), and "Three verified 2026 Android paths" includes Edge Canary and Cromite with no evidence they were tested with Sweepr DeepBlock.

**Summary.** The right migration advice in the wrong button order for the phone it is read on.

## AI tells and rewrites (draft, round 1)

### setup__kiwi-browser-android-AT1 · Em-dash
- Location: `website/setup/kiwi-browser-android.html:174` (hero subhead p)
- Before: "Do not sideload legacy unpatched APKs—migrate safely to Firefox for Android where SWEEPR Deepblock v1.4.1 ships natively."
- Draft: "Do not install old Kiwi APKs. Move to Firefox for Android, where Sweepr DeepBlock v1.4.1 installs from Firefox Add-ons."
- Status: draft

### setup__kiwi-browser-android-AT2 · Filler
- Location: `website/setup/kiwi-browser-android.html:176` (hero primary button)
- Before: "Install for Firefox Android (AMO) →"
- Draft: "Step 1: Get Firefox for Android →"
- Status: draft

### setup__kiwi-browser-android-AT3 · Em-dash
- Location: `website/setup/kiwi-browser-android.html:183` (callout h2)
- Before: "Direct Answer: Kiwi Browser Is Discontinued — What Should Android Users Use Instead?"
- Draft: "Kiwi has stopped. What should you use on Android?"
- Status: draft

### setup__kiwi-browser-android-AT4 · Hype adjective
- Location: `website/setup/kiwi-browser-android.html:184` (Direct Answer paragraph)
- Before: "Continuing to run an unpatched Chromium 124/132 APK exposes your phone to critical WebView and V8 security vulnerabilities."
- Draft: "Kiwi no longer gets security fixes, so every new Chrome bug stays open on your phone."
- Status: draft

### setup__kiwi-browser-android-AT5 · Hedged/neutral
- Location: `website/setup/kiwi-browser-android.html:189` (caveat bullet 2)
- Before: "Three verified 2026 Android paths:"
- Draft: "Three options on Android (I have tested Sweepr DeepBlock on the first one only):"
- Status: draft

### setup__kiwi-browser-android-AT6 · Filler
- Location: `website/setup/kiwi-browser-android.html:223` (install step 2)
- Before: "Install Mozilla Firefox from the Google Play Store (Gecko 128.0+ supported)."
- Draft: "Install Firefox from Google Play."
- Status: draft

### setup__kiwi-browser-android-AT7 · Swap Test fail · Swap Test fail
- Location: `website/setup/kiwi-browser-android.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Firefox for Android: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__kiwi-browser-android-AT8 · Swap Test fail · Swap Test fail
- Location: `website/setup/kiwi-browser-android.html:249` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Firefox for Android and 4 more devices"
- Status: draft

### setup__kiwi-browser-android-AT9 · Feature-not-outcome
- Location: `website/setup/kiwi-browser-android.html:250` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__kiwi-browser-android-AT10 · Filler · Swap Test fail
- Location: `website/setup/kiwi-browser-android.html:290` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Firefox Add-ons (AMO). The 7-day trial needs no card."
- Status: draft

### setup__kiwi-browser-android-AT11 · Hedged/neutral · Swap Test fail
- Location: `website/setup/kiwi-browser-android.html:295` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__kiwi-browser-android-AT12 · Filler · Swap Test fail
- Location: `website/setup/kiwi-browser-android.html:331` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Free 7-day trial, no card"
- Status: draft

## Proof of work to add

- Three phone screenshots (Firefox for Android): Menu, Extensions, Sweepr DeepBlock added and its popup open. Place inside step 3.
- Annotated screenshot of the real Firefox Add-ons (AMO) listing and its permission dialog on Firefox for Android (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Firefox for Android profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Front-Load Information · **status:** Fail · **evidence:** Hero button website/setup/kiwi-browser-android.html:176 links addons.mozilla.org, but step 2 (website/setup/kiwi-browser-android.html:223) says Firefox must be installed first. | Install steps <ol> at website/setup/kiwi-browser-android.html:221 start at y=3011px of 6465px on mobile 390 (3.6 screens down) and y=1787px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Hero button = Google Play link for Firefox; second button = AMO link "Then add Sweepr DeepBlock". | Move the <ol> section directly under </header> and rename it "Install on Firefox for Android in 3 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 11.78 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/kiwi-browser-android.html:250 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Firefox Add-ons (AMO) prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Firefox Add-ons (AMO) will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/kiwi-browser-android.html:250). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/kiwi-browser-android.html:259), "Next Steps" (website/setup/kiwi-browser-android.html:280). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/kiwi-browser-android.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 3 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Flow · **status:** Fail · **evidence:** Mobile sticky website/setup/kiwi-browser-android.html:333 links /download?install=1. In server.js the Firefox redirect only fires for Firefox UAs; a Kiwi or Chrome Android UA falls through to the generic /download page. · **fix:** On this page point the sticky button to the Firefox Play listing with label "Get Firefox for Android" (registry CRM-install-param).
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Firefox for Android". The numbered steps start 3.6 mobile screens down (y=3011px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__kiwi-browser-android.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install for Firefox Android (AMO) →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/kiwi-browser-android.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__kiwi-browser-android.json mobile.tapUnder24=2, tapUnder44=2; samples ['Mozilla Firefox for Android 204x20', 'Mozilla Add-ons (AMO) 181x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Firefox Add-ons (AMO) listing. · **fix:** If detectedPlatform does not match Firefox for Android, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Firefox Add-ons (AMO) badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/kiwi-browser-android.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/kiwi-browser-android.html:283) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Firefox for Android, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/kiwi-browser-android.html:259), Next Steps, then an 18-link footer. Mobile doc height 6465px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Firefox for Android users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Firefox Add-ons (AMO) dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/kiwi-browser-android.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (8 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__kiwi-browser-android.json desktop.maxLineCh=91, longLinesOver90ch=8 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 2 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__kiwi-browser-android.json mobile.tapSamples=['Mozilla Firefox for Android 204x20', 'Mozilla Add-ons (AMO) 181x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__kiwi-browser-android.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6465px tall on a 844px screen and the install steps sit at y=3011px. · **evidence:** headless Chrome 390x844 measurement; render/setup__kiwi-browser-android.json mobile.docHeightPx=6465 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/kiwi-browser-android.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/kiwi-browser-android.html:294, website/setup/kiwi-browser-android.html:295 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Onboarding · **issue:** Licence move from Kiwi to Firefox not explained (where to paste the key in Firefox Android). · **evidence:** website/setup/kiwi-browser-android.html:240 · **fix:** "Open the Sweepr DeepBlock popup from Firefox menu, Extensions, then paste your key."
- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.6 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3011px (mobile), y=1787px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/kiwi-browser-android.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Firefox for Android version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/kiwi-browser-android.html:36 JSON-LD dateModified vs website/setup/kiwi-browser-android.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/kiwi-browser-android.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Cromite as a path inside a Sweepr DeepBlock install guide (website/setup/kiwi-browser-android.html:189) is fine, but the word "verified" must go unless you test it.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/kiwi-browser-android.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/kiwi-browser-android.html:250): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/kiwi-browser-android.html:259): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Firefox for Android-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** Point the mobile sticky button at the store this page is about, keeping ?install=1 attribution via /download?install=1&store=... · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__kiwi-browser-android · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Fix button order for phone readers** (website/setup/kiwi-browser-android.html; pillar D; Flow; effort Low; impact High): Hero: "Get Firefox for Android" (Play Store) then "Add Sweepr DeepBlock" (AMO); sticky follows the same target (tribunal CRM-install-param).
- **P0 · Move the Firefox for Android install steps into the first screen** (website/setup/kiwi-browser-android.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/kiwi-browser-android.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/kiwi-browser-android.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Firefox Add-ons (AMO) will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/kiwi-browser-android.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__kiwi-browser-android-AT1** (final, R1): "Do not sideload legacy unpatched APKs—migrate safely to Firefox for Android where SWEEPR Deepblock v1.4.1 ships natively." -> "Do not install old Kiwi APKs. Move to Firefox for Android, where Sweepr DeepBlock v1.4.1 installs from Firefox Add-ons."  
  Iteration: R1 approved: 'migrate safely' and 'ships natively' cut; names the real install source.
- **setup__kiwi-browser-android-AT2** (final, R2): "Install for Firefox Android (AMO) →" -> "Add to Firefox for Android →"  
  Iteration: R1 caught a label promising Google Play on a link to Firefox Add-ons; R2 approved.
- **setup__kiwi-browser-android-AT3** (final, R1): "Direct Answer: Kiwi Browser Is Discontinued — What Should Android Users Use Instead?" -> "Kiwi has stopped. What should you use on Android?"  
  Iteration: R1 approved: 'Direct Answer:' label and em-dash cut; question kept short.
- **setup__kiwi-browser-android-AT4** (final, R2): "Continuing to run an unpatched Chromium 124/132 APK exposes your phone to critical WebView and V8 security vulnerabilities." -> "Kiwi stopped getting updates in January 2025, so security bugs fixed in Chrome since then stay open in Kiwi."  
  Iteration: R1 replaced 'every bug stays open' with the January 2025 fact; R2 approved.
- **setup__kiwi-browser-android-AT5** (final, R3): "Three verified 2026 Android paths:" -> "Three options on Android. Sweepr DeepBlock supports the first, Firefox:"  
  Iteration: R1 cut an untested 'I have tested' claim; R2 caught that Edge Canary may also install from a store; R3 approved a plain support statement.
- **setup__kiwi-browser-android-AT6** (final, R1): "Install Mozilla Firefox from the Google Play Store (Gecko 128.0+ supported)." -> "Install Firefox from Google Play."  
  Iteration: R1 approved: 'Gecko 128.0+ supported' jargon cut; Play is the obvious source.
- **setup__kiwi-browser-android-AT7** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Kiwi has had no fixes since January 2025. Open this page in Firefox for Android to install, then run the 8-point test lab."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__kiwi-browser-android-AT8** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "Leaving Kiwi? One licence covers 5 devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__kiwi-browser-android-AT9** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Firefox for Android from Firefox Add-ons and get 7 days of Pro, no card. Tab sleep works on desktop only. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__kiwi-browser-android-AT10** (final, R2): "Install in 1 click with no credit card needed." -> "Add it from Firefox Add-ons. No card for 7 days."  
  Iteration: R1 fixed store grammar and the 'AMO' jargon; R2 approved.
- **setup__kiwi-browser-android-AT11** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for your phone and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__kiwi-browser-android-AT12** (final, R3): "14-Day Money-Back Guarantee" -> "Subline: "Install in Firefox for Android". Button: "Add to Firefox"."  
  Iteration: R1 fixed a refund line that was the same on every page; R2 removed the editor note from the copy; R3 approved. The button href moves to Firefox Add-ons (logged under CRM-install-param).
