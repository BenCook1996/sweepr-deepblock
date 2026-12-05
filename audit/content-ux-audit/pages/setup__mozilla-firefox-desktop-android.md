# /setup/mozilla-firefox-desktop-android audit

- URL: `/setup/mozilla-firefox-desktop-android`
- File: `website/setup/mozilla-firefox-desktop-android.html`
- Grade: **D**
- Pillars: A D, B D, C C, D D, E D

**Rationale.** Correct AMO store and correct Gecko 128.0 floor, but it tells iPhone users to "use SWEEPR Deepblock v1.4.1's native Apple Safari Web Extension instead" twice, while the canonical fact is that Safari is still in App Store review (not live). FKGL 13.02 is the highest in the batch, and "Firefox stays independent of Chrome’s Manifest V3 limits" misleads, since Sweepr DeepBlock itself is an MV3 extension on Firefox.

**Summary.** The live Android path is right; the iOS advice points people at a product they cannot get.

## AI tells and rewrites (draft, round 1)

### setup__mozilla-firefox-desktop-android-AT1 · Hype adjective
- Location: `website/setup/mozilla-firefox-desktop-android.html:174` (hero subhead p)
- Before: "Firefox stays independent of Chrome’s Manifest V3 limits on desktop and—following Kiwi Browser’s Jan 2025 archival—Firefox for Android is the premier mobile browser with official signed .xpi extension support."
- Draft: "Sweepr DeepBlock installs from Firefox Add-ons on Windows, Mac, Linux and Android. On Android, Firefox is the main browser that still runs add-ons."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT2 · Filler
- Location: `website/setup/mozilla-firefox-desktop-android.html:189` (caveat bullet 2)
- Before: "(on iPhone & iPad, use SWEEPR Deepblock v1.4.1’s native Apple Safari Web Extension instead)"
- Draft: "Sweepr DeepBlock for Safari is waiting for App Store review, so there is no iPhone version yet."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT3 · Filler
- Location: `website/setup/mozilla-firefox-desktop-android.html:210` (table row 3)
- Before: "use SWEEPR Deepblock v1.4.1’s native Safari Web Extension on iOS instead"
- Draft: "no iPhone version yet; Safari is in App Store review"
- Status: draft

### setup__mozilla-firefox-desktop-android-AT4 · Em-dash
- Location: `website/setup/mozilla-firefox-desktop-android.html:184` (Direct Answer paragraph)
- Before: "Yes—SWEEPR Deepblock v1.4.1 ships natively on Mozilla Add-ons (AMO) for both Firefox Desktop and Firefox for Android (Gecko 128.0+)."
- Draft: "Yes. Sweepr DeepBlock v1.4.1 is on Firefox Add-ons for desktop and Android (Firefox 128 or newer)."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT5 · Filler
- Location: `website/setup/mozilla-firefox-desktop-android.html:197` (architecture paragraph)
- Before: "extension/manifest.json declares gecko.strict_min_version: "128.0"."
- Draft: "You need Firefox 128 or newer."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT6 · Filler
- Location: `website/setup/mozilla-firefox-desktop-android.html:223` (install step 2)
- Before: "Firefox for Android: Open Firefox Android → Menu → Extensions → Extensions Manager (or visit the AMO listing directly in Firefox Android) and tap Add to Firefox."
- Draft: "On Android: open this page in Firefox, tap the Firefox Add-ons button, then tap Add to Firefox."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT7 · Swap Test fail · Swap Test fail
- Location: `website/setup/mozilla-firefox-desktop-android.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Firefox: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT8 · Swap Test fail · Swap Test fail
- Location: `website/setup/mozilla-firefox-desktop-android.html:249` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Firefox and 4 more devices"
- Status: draft

### setup__mozilla-firefox-desktop-android-AT9 · Feature-not-outcome
- Location: `website/setup/mozilla-firefox-desktop-android.html:250` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT10 · Filler · Swap Test fail
- Location: `website/setup/mozilla-firefox-desktop-android.html:290` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Firefox Add-ons (AMO). The 7-day trial needs no card."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT11 · Hedged/neutral · Swap Test fail
- Location: `website/setup/mozilla-firefox-desktop-android.html:295` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__mozilla-firefox-desktop-android-AT12 · Filler · Swap Test fail
- Location: `website/setup/mozilla-firefox-desktop-android.html:331` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Free 7-day trial, no card"
- Status: draft

## Proof of work to add

- Phone screenshot sequence on Firefox for Android: AMO listing, Add to Firefox, permission sheet, extension in menu.
- Annotated screenshot of the real Firefox Add-ons (AMO) listing and its permission dialog on Firefox (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Firefox profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Front-Load Information · **status:** Fail · **evidence:** Android visitors (the main mobile reason to land here) reach the Android step at y=3078px. | Install steps <ol> at website/setup/mozilla-firefox-desktop-android.html:221 start at y=3078px of 6556px on mobile 390 (3.6 screens down) and y=1772px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Use nav.js detectedPlatform: on Android show the Android step first. | Move the <ol> section directly under </header> and rename it "Install on Firefox in 3 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 13.02 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/mozilla-firefox-desktop-android.html:250 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Firefox Add-ons (AMO) prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Firefox Add-ons (AMO) will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/mozilla-firefox-desktop-android.html:250). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/mozilla-firefox-desktop-android.html:259), "Next Steps" (website/setup/mozilla-firefox-desktop-android.html:280). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/mozilla-firefox-desktop-android.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 5 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Cognitive Bias · **status:** Fail · **evidence:** website/setup/mozilla-firefox-desktop-android.html:189 and website/setup/mozilla-firefox-desktop-android.html:210 present an unreleased Safari build as available. · **fix:** Say it is in review; offer nothing to install on iOS.
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Firefox". The numbered steps start 3.6 mobile screens down (y=3078px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__mozilla-firefox-desktop-android.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Mozilla AMO →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/mozilla-firefox-desktop-android.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__mozilla-firefox-desktop-android.json mobile.tapUnder24=3, tapUnder44=2; samples ['Mozilla Add-ons (AMO) 181x20', 'Live Anti-Detection Test Lab 219x20', '/benchmarks 103x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Firefox Add-ons (AMO) listing. · **fix:** If detectedPlatform does not match Firefox, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Firefox Add-ons (AMO) badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/mozilla-firefox-desktop-android.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/mozilla-firefox-desktop-android.html:283) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Firefox, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/mozilla-firefox-desktop-android.html:259), Next Steps, then an 18-link footer. Mobile doc height 6556px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Firefox users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Firefox Add-ons (AMO) dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/mozilla-firefox-desktop-android.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (11 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__mozilla-firefox-desktop-android.json desktop.maxLineCh=91, longLinesOver90ch=11 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 3 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__mozilla-firefox-desktop-android.json mobile.tapSamples=['Mozilla Add-ons (AMO) 181x20', 'Live Anti-Detection Test Lab 219x20', '/benchmarks 103x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__mozilla-firefox-desktop-android.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6556px tall on a 844px screen and the install steps sit at y=3078px. · **evidence:** headless Chrome 390x844 measurement; render/setup__mozilla-firefox-desktop-android.json mobile.docHeightPx=6556 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/mozilla-firefox-desktop-android.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/mozilla-firefox-desktop-android.html:294, website/setup/mozilla-firefox-desktop-android.html:295 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** iPhone visitors are told to use a Safari extension that is not live, then hit /download?ios=coming-soon via the sticky button. · **evidence:** website/setup/mozilla-firefox-desktop-android.html:210; server.js /download ios handling · **fix:** Honest iOS line plus a "Copy link for your computer" button.
- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.6 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3078px (mobile), y=1772px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/mozilla-firefox-desktop-android.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Firefox version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/mozilla-firefox-desktop-android.html:36 JSON-LD dateModified vs website/setup/mozilla-firefox-desktop-android.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/mozilla-firefox-desktop-android.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Architecture paragraph manifest quote (website/setup/mozilla-firefox-desktop-android.html:197): internal file path shown to users.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/mozilla-firefox-desktop-android.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/mozilla-firefox-desktop-android.html:250): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/mozilla-firefox-desktop-android.html:259): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CL-notes-SOT · **proposedChange:** Replace the two Safari availability statements with "in App Store review". · **why:** Canonical fact: Safari not live.
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Firefox-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** Point the mobile sticky button at the store this page is about, keeping ?install=1 attribution via /download?install=1&store=... · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__mozilla-firefox-desktop-android · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Remove the false iOS Safari advice** (website/setup/mozilla-firefox-desktop-android.html; pillar A; Cognitive Bias; effort Low; impact High): Caveat bullet 2 and table row 3 per aiTells drafts.
- **P0 · Move the Firefox install steps into the first screen** (website/setup/mozilla-firefox-desktop-android.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/mozilla-firefox-desktop-android.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/mozilla-firefox-desktop-android.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Firefox Add-ons (AMO) will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/mozilla-firefox-desktop-android.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__mozilla-firefox-desktop-android-AT1** (final, R2): "Firefox stays independent of Chrome’s Manifest V3 limits on desktop and—following Kiwi Browser’s Jan 2025 archival—Firefox for Android is the premier mobile browser with official signed .xpi extension support." -> "Sweepr DeepBlock installs from Firefox Add-ons on Windows, Mac, Linux and Android. On Android, Firefox is the one major browser with an add-on store."  
  Iteration: R1 cut the hedge 'the main browser'; R2 approved.
- **setup__mozilla-firefox-desktop-android-AT2** (final, R1): "(on iPhone & iPad, use SWEEPR Deepblock v1.4.1’s native Apple Safari Web Extension instead)" -> "Sweepr DeepBlock for Safari is waiting for App Store review, so there is no iPhone version yet."  
  Iteration: R1 approved: removed the false 'native Safari Web Extension' instruction; Safari now correctly in App Store review.
- **setup__mozilla-firefox-desktop-android-AT3** (final, R1): "use SWEEPR Deepblock v1.4.1’s native Safari Web Extension on iOS instead" -> "no iPhone version yet; Safari is in App Store review"  
  Iteration: R1 approved: same Safari correction in the table, short enough for the cell.
- **setup__mozilla-firefox-desktop-android-AT4** (final, R1): "Yes—SWEEPR Deepblock v1.4.1 ships natively on Mozilla Add-ons (AMO) for both Firefox Desktop and Firefox for Android (Gecko 128.0+)." -> "Yes. Sweepr DeepBlock v1.4.1 is on Firefox Add-ons for desktop and Android (Firefox 128 or newer)."  
  Iteration: R1 approved: em-dash, 'natively' and 'Gecko' jargon cut; version kept.
- **setup__mozilla-firefox-desktop-android-AT5** (final, R2): "extension/manifest.json declares gecko.strict_min_version: "128.0"." -> "You need Firefox 128 or newer. Check under Menu > Help > About Firefox."  
  Iteration: R1 removed the repeat and added the About Firefox check; R2 approved.
- **setup__mozilla-firefox-desktop-android-AT6** (final, R2): "Firefox for Android: Open Firefox Android → Menu → Extensions → Extensions Manager (or visit the AMO listing directly in Firefox Android) and tap Add to Firefox." -> "On Android: open this page in Firefox, tap Install from Mozilla AMO, then Add to Firefox. Or tap Menu > Extensions and search for Sweepr DeepBlock."  
  Iteration: R1 matched the real button label 'Install from Mozilla AMO' and added a fallback; R2 approved.
- **setup__mozilla-firefox-desktop-android-AT7** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Firefox 128 or newer, desktop or Android: run the 8-point test lab after you install."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__mozilla-firefox-desktop-android-AT8** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "One licence: Firefox on desktop and Android, 5 devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__mozilla-firefox-desktop-android-AT9** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it from Firefox Add-ons and get 7 days of Pro, no card. Tab sleep works on desktop only. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__mozilla-firefox-desktop-android-AT10** (final, R2): "Install in 1 click with no credit card needed." -> "Add it from Firefox Add-ons. No card for 7 days."  
  Iteration: R1 fixed store grammar and the 'AMO' jargon; R2 approved.
- **setup__mozilla-firefox-desktop-android-AT11** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for Firefox and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__mozilla-firefox-desktop-android-AT12** (final, R3): "14-Day Money-Back Guarantee" -> "Subline: "Works in Firefox for Android". Button: "Add to Firefox"."  
  Iteration: R1 fixed a refund line that was the same on every page; R2 removed the editor note from the copy; R3 approved. The button href moves to Firefox Add-ons (logged under CRM-install-param).
