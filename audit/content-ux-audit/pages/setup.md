# /setup audit

- URL: `/setup`
- File: `website/setup/index.html`
- Grade: **F**
- Pillars: A F, B D, C C, D D, E D

**Rationale.** The hub is where people check "does it work on my browser", and it answers "Yes" for iOS and Safari four times (lines 175, 186, 229, 233) while the canonical fact is that Safari is still in App Store review. Line 233 contradicts itself in one sentence ("Yes ... ships ... (App Store submission in progress)"). It also lists Arc, Thorium, Vivaldi and Ungoogled Chromium as officially supported, beyond the five live stores. 17 plain text links with no browser detection or logos.

**Summary.** A link list that gives a false answer to the one question the hub exists to answer: will it work on my device today.

## AI tells and rewrites (draft, round 1)

### setup-AT1 · Filler · Swap Test fail
- Location: `website/setup/index.html:174` (hero lead p)
- Before: "Choose your desktop or Android Firefox browser below for tailored installation instructions across Windows, macOS Apple Silicon, Linux, and Android Firefox."
- Draft: "Pick your browser. Each guide shows the store to use and the steps, in under a minute."
- Status: draft

### setup-AT2 · Em-dash
- Location: `website/setup/index.html:175` (hero second p)
- Before: "Every browser engine handles content blocking differently—from Chrome, Edge, Brave, and Opera Manifest V3 declarativeNetRequest rulesets (36,019 static rules + 100 OTA delta rules) to Mozilla Firefox (Desktop & Android), privacy forks like Floorp, Zen, LibreWolf, and Waterfox, and Apple Safari (macOS & iOS)."
- Draft: "It is live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Forks of those use the same stores. Safari is in App Store review."
- Status: draft

### setup-AT3 · Filler
- Location: `website/setup/index.html:186` (Platform Ground Truth callout)
- Before: "Verified distribution channels: Chrome Web Store (Chromium 116+), Microsoft Edge Add-ons (Edge 116+), Opera Add-ons, Mozilla Add-ons (Gecko 128.0+ Desktop & Android), Apple Safari Web Extension (macOS & iOS), and offline .zip at /download."
- Draft: "Where to get it: Chrome Web Store, Edge Add-ons, Opera Add-ons, Firefox Add-ons (desktop and Android) or the offline ZIP. Safari: in App Store review, not live yet."
- Status: draft

### setup-AT4 · Hype adjective
- Location: `website/setup/index.html:185` (callout h2)
- Before: "Platform Ground Truth for SWEEPR Deepblock v1.4.1"
- Draft: "Where Sweepr DeepBlock v1.4.1 is live today"
- Status: draft

### setup-AT5 · Filler
- Location: `website/setup/index.html:229` (FAQ 1 answer)
- Before: "SWEEPR Deepblock v1.4.1 ships for Chromium 116+ browsers (Chrome, Microsoft Edge, Brave, Opera, Opera GX, Vivaldi, Arc, Thorium, Ungoogled Chromium, Linux Chromium), Gecko 128.0+ browsers via Mozilla Add-ons (Firefox Desktop & Android, Floorp, Zen Browser, Waterfox, LibreWolf), and native Apple Safari (macOS & iOS)."
- Draft: "It is live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Browsers built on them, such as Vivaldi or Zen, install from the same stores. I test the five live ones. Safari is in App Store review."
- Status: draft

### setup-AT6 · Filler
- Location: `website/setup/index.html:233` (FAQ 2 answer)
- Before: "Yes. SWEEPR Deepblock v1.4.1 ships a native Apple Safari Web Extension for macOS and iOS (App Store submission in progress), covered under your no-card 7-day full Pro trial and 5-device license."
- Draft: "Not yet. The Safari version is in App Store review. On Android, use Firefox and add Sweepr DeepBlock from Firefox Add-ons."
- Status: draft

### setup-AT7 · Hype adjective · Swap Test fail
- Location: `website/setup/index.html:245` (closing CTA h2)
- Before: "Zero Ads. Automated Cookie Auto-Reject. 36,019 Static MV3 Rules."
- Draft: "One licence, 5 devices, any of the live browsers"
- Status: draft

### setup-AT8 · Hedged/neutral
- Location: `website/setup/index.html:173` (h1 suffix)
- Before: "Browser & OS Setup Guides for SWEEPR Deepblock (17 Verified Guides)"
- Draft: "Sweepr DeepBlock Setup Guides for 17 Browsers"
- Status: draft

### setup-AT9 · Filler · Swap Test fail
- Location: `website/setup/index.html:281` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from your browser's store. The 7-day trial needs no card."
- Status: draft

### setup-AT10 · Hedged/neutral · Swap Test fail
- Location: `website/setup/index.html:286` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup-AT11 · Swap Test fail · Swap Test fail
- Location: `website/setup/index.html:166` (#glueStatusCard p)
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check your browser in 30 seconds with the 8-point test lab."
- Status: draft

### setup-AT12 · Filler · Swap Test fail
- Location: `website/setup/index.html:322` (mobile sticky subline)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Free 7-day trial, no card"
- Status: draft

## Proof of work to add

- A browser matrix table at the top: rows = Chrome, Edge, Brave, Opera, Firefox desktop, Firefox Android, Safari; columns = store, status (Live / In review), last tested date. Only real test dates.
- Official browser logos (brand-approved SVGs) on each guide card so users find their browser by shape, not by reading 17 labels.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Front-Load Information · **status:** Fail · **evidence:** No "which guide is for me" answer in the first screen; mobile first screen CTAs are ['🇬🇧 EN', 'Login', 'Install Now'] (render/setup.json) and the list starts below two paragraphs, 4 buttons and a callout. · **fix:** Under the H1 show the detected browser: "You are on Firefox. Your guide: Firefox setup" using nav.js:398 detectedPlatform; list below.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 11.84 (computeFkglFromHtml). "declarativeNetRequest rulesets", "OTA delta rules", "Gecko 128.0+" in the intro (website/setup/index.html:175). · **fix:** Use the aiTells drafts; keep version floors inside each guide.
- **principle:** Write for Scannability · **status:** Needs Work · **evidence:** 17 text-only cards in 3 groups (website/setup/index.html:190, website/setup/index.html:206, website/setup/index.html:218); labels mix "Setup", "AdBlock & RAM Setup", "Ad Blocker", "Archive & Firefox Guide". · **fix:** Uniform label "<Browser>" + small store name under it (e.g. "Vivaldi / Chrome Web Store").
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** "SWEEPR Deepblock" in body vs "Sweepr DeepBlock" in nav and footer; breadcrumb says "Browser & OS Setup Guides" here but "Browser Setups" on every child page. · **fix:** One brand spelling; one hub name ("Setup guides").
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** "Explore SWEEPR Deepblock Directories & Tools" (website/setup/index.html:256) duplicates the footer; CTA block and Next Steps both offer download and pricing. · **fix:** Delete the directories block and the CTA block.

## UX laws (Fail / Needs Work only)

- **law:** Mental Model · **status:** Fail · **evidence:** Extension sites conventionally detect the browser and show one store button; this hub shows 17 links and 4 generic hero buttons. nav.js:398 already computes detectedPlatform. · **fix:** Detected-browser banner with the right store badge; "Other browsers" list below.
- **law:** Choice Overload · **status:** Fail · **evidence:** Hero offers 4 buttons including "Complete Suite (£89.99/yr)" (website/setup/index.html:180) on a setup hub, then 17 cards, then 2 more CTA zones. · **fix:** Remove pricing and Suite buttons from the hero; one action: "Find my browser".
- **law:** Hick's Law · **status:** Needs Work · **evidence:** 17 equal-weight options; the 5 live-store browsers are not separated from forks. · **fix:** Group 1 "Live stores" (Chrome, Edge, Brave, Opera, Firefox); group 2 "Built on those" (forks); group 3 "Not available yet" (Safari, iOS).
- **law:** Information Scent · **status:** Needs Work · **evidence:** Group heading "Firefox, Gecko Forks & macOS WebKit" (website/setup/index.html:206) includes Orion; "Android Mobile & Migration Advisories (1)" holds only a dead browser (Kiwi), with no positive Android link. · **fix:** Add "Firefox for Android" as the Android card; Kiwi becomes "Moving from Kiwi".
- **law:** Cognitive Bias · **status:** Fail · **evidence:** "17 Verified Guides" (website/setup/index.html:173) and "Verified distribution channels" while Safari is not live and fork guides are untested. · **fix:** Drop "Verified" unless each guide shows a dated test.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup.json mobile.tapUnder24=9: ['/download 82x20', 'AdBlocker Comparisons (/vs) 199x20', 'Platform Solutions (/solutions) 205x20', 'Browser Setups (/setup) 164x20', 'Technical Guides (/guides) 181x20'] · **fix:** Directory links: display:inline-block; min-height:24px (or delete the block).
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps (website/setup/index.html:274) puts the test lab before install. · **fix:** Install first.

## Responsive

- **viewport:** desktop · **issue:** 6 lines over 90ch (max 91). · **evidence:** render/setup.json desktop.maxLineCh=91 · **fix:** main p { max-width:72ch } (hero p uses max-w-4xl).
- **viewport:** mobile · **issue:** 9 links under 24px tall in the directories block. · **evidence:** render/setup.json mobile.tapSamples=['/download 82x20', 'AdBlocker Comparisons (/vs) 199x20', 'Platform Solutions (/solutions) 205x20', 'Browser Setups (/setup) 164x20', 'Technical Guides (/guides) 181x20', 'Diagnostic Tools (/tools) 165x20'] · **fix:** Delete the block or set min-height:24px.
- **viewport:** mobile · **issue:** First screen shows only the status card and the H1; no browser card visible (screenshots/setup.mobile.fold.jpg). · **evidence:** screenshots/setup.mobile.fold.jpg · **fix:** Move the status card below the list; show the detected-browser card first.

## Privacy and pricing

- **issue:** Safari/iOS presented as available on a page users rely on for compatibility. · **evidence:** website/setup/index.html:175, website/setup/index.html:186, website/setup/index.html:229, website/setup/index.html:233 · **fix:** aiTells drafts; Safari = "in App Store review".
- **issue:** "Keep renewals flat" while monthly moves £1.99 to £4.99. · **evidence:** website/setup/index.html:286 · **fix:** Draft in aiTells.

## SaaS lifecycle

- **stage:** Discovery · **issue:** Mobile Visitor to Desktop Install journey: an iPhone visitor is told Safari "ships", taps "Install Now" and lands on /download?ios=coming-soon. · **evidence:** website/setup/index.html:233; website/setup/index.html:324; server.js /download handler · **fix:** Honest iOS card plus a "Copy link for your computer" button.
- **stage:** Signup/Checkout · **issue:** Suite checkout button (£89.99) on a setup hub before the visitor has installed anything. · **evidence:** website/setup/index.html:180 · **fix:** Delete the Suite checkout button (£89.99) at website/setup/index.html:180; keep one hero action, 'Find your browser' (#browser-grid anchor).

## Technical SEO

- **issue:** Meta description lists Thorium, Floorp, Zen and LibreWolf (forks) but not Opera desktop or Safari status; fine for SEO, but H1 "17 Verified Guides" is a claim the content does not back. · **evidence:** website/setup/index.html:15, :173 · **fix:** H1 change is a registry conflict (SEO-setup).

## What to delete / cut

- Hero button "Complete Suite (£89.99/yr)" (website/setup/index.html:180): upsell before install on a setup hub.
- "Explore SWEEPR Deepblock Directories & Tools" block (website/setup/index.html:256): duplicates the footer.
- Closing CTA section (website/setup/index.html:245): duplicates Next Steps.
- Second hero paragraph (website/setup/index.html:175): jargon plus a false Safari claim; replaced by the browser matrix.

## Registry conflicts (go to tribunal)

- **registryId:** SEO-setup · **proposedChange:** H1 "Browser & OS Setup Guides for SWEEPR Deepblock (17 Verified Guides)" to "Sweepr DeepBlock Setup Guides for 17 Browsers" (keeps "Setup Guides" keyword). · **why:** "Verified" is unproven; brand spelling.
- **registryId:** CL-notes-SOT · **proposedChange:** Rewrite four Safari/iOS availability statements to "in App Store review". · **why:** Canonical: Safari not live.
- **registryId:** CRM-checkout-plan-param · **proposedChange:** Remove the hero /order?plan=suite_annual button from this page (link elsewhere unchanged). · **why:** Upsell before install; does not rename the param.
- **registryId:** CL-2026-12-04 · **proposedChange:** Move the static "Last verified" card below the browser list on the hub. · **why:** Pushes H1 down; adds nothing to browser choice.

## Actions

- **P0 · Remove all false Safari/iOS availability claims from the hub** (website/setup/index.html; pillar A; Cognitive Bias; effort Low; impact High): Lines 175, 186, 229, 233 per aiTells drafts (tribunal CL-notes-SOT).
- **P0 · Detected-browser banner with the right store button** (website/setup/index.html, website/nav.js; pillar D; Mental Model; effort Med; impact High): Read detectedPlatform (nav.js:398) and render "You are on <X>. Install from <store>" above the list, with a link to the matching guide.
- **P1 · Regroup the 17 cards: live stores, built on those, not yet available** (website/setup/index.html; pillar D; Hick's Law; effort Low; impact Med): Three sections; add store name under each label; add a Safari card marked "In review".
- **P1 · Cut the hero to one action and delete duplicate link blocks** (website/setup/index.html; pillar C; Choice Overload; effort Low; impact Med): Delete Suite, pricing and test lab hero buttons; delete directories block and CTA section.
- **P2 · Browser logos and 72ch line cap** (website/setup/index.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Med; impact Low): Inline SVG logos 24px on each card; main p { max-width:72ch }.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup-AT1** (final, R3): "Choose your desktop or Android Firefox browser below for tailored installation instructions across Windows, macOS Apple Silicon, Linux, and Android Firefox." -> "Pick your browser below. Each guide names its store, the menu to open, and any built-in blocker to turn off so you run one blocker, not two."  
  Iteration: R1 cut 'in under a minute' and the generic claim; R2 fixed 'the built-in blocker' (Floorp, Zen, Waterfox have none); R3 approved.
- **setup-AT2** (final, R1): "Every browser engine handles content blocking differently—from Chrome, Edge, Brave, and Opera Manifest V3 declarativeNetRequest rulesets (36,019 static rules + 100 OTA delta rules) to Mozilla Firefox (Desktop & Android), privacy forks like Floorp, Zen, LibreWolf, and Waterfox, and Apple Safari (macOS & iOS)." -> "It is live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Forks of those use the same stores. Safari is in App Store review."  
  Iteration: R1 approved: draft dropped the false 'Apple Safari (macOS & iOS)' availability, the em-dash and the rule-count dump; Safari now reads 'in App Store review'.
- **setup-AT3** (final, R1): "Verified distribution channels: Chrome Web Store (Chromium 116+), Microsoft Edge Add-ons (Edge 116+), Opera Add-ons, Mozilla Add-ons (Gecko 128.0+ Desktop & Android), Apple Safari Web Extension (macOS & iOS), and offline .zip at /download." -> "Where to get it: Chrome Web Store, Edge Add-ons, Opera Add-ons, Firefox Add-ons (desktop and Android) or the offline ZIP. Safari: in App Store review, not live yet."  
  Iteration: R1 approved: removed 'Apple Safari Web Extension (macOS & iOS)' as a live channel and the 'Verified' label; every store is real and Safari is marked not live.
- **setup-AT4** (final, R1): "Platform Ground Truth for SWEEPR Deepblock v1.4.1" -> "Where Sweepr DeepBlock v1.4.1 is live today"  
  Iteration: R1 approved: 'Platform Ground Truth' jargon replaced with a plain h2 that front-loads 'live today'.
- **setup-AT5** (final, R2): "SWEEPR Deepblock v1.4.1 ships for Chromium 116+ browsers (Chrome, Microsoft Edge, Brave, Opera, Opera GX, Vivaldi, Arc, Thorium, Ungoogled Chromium, Linux Chromium), Gecko 128.0+ browsers via Mozilla Add-ons (Firefox Desktop & Android, Floorp, Zen Browser, Waterfox, LibreWolf), and native Apple Safari (macOS & iOS)." -> "It is live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Chromium browsers such as Vivaldi install from the Chrome Web Store; Firefox forks such as Zen use Firefox Add-ons. Safari is in App Store review."  
  Iteration: R1 cut the unbacked 'I test the five live ones' and fixed 'built on them' (Chromium, not Chrome); R2 approved.
- **setup-AT6** (final, R2): "Yes. SWEEPR Deepblock v1.4.1 ships a native Apple Safari Web Extension for macOS and iOS (App Store submission in progress), covered under your no-card 7-day full Pro trial and 5-device license." -> "Not yet. The Safari version is in App Store review, so there is nothing to install on iPhone or iPad today. On a Mac, use Chrome, Edge, Brave or Firefox."  
  Iteration: R1 caught an Android answer to an iPhone question; R2 approved with Safari not live and a Mac fallback.
- **setup-AT7** (final, R2): "Zero Ads. Automated Cookie Auto-Reject. 36,019 Static MV3 Rules." -> "One licence covers 5 devices on Chrome, Edge, Brave, Opera and Firefox"  
  Iteration: R1 replaced vague 'any of the live browsers' with the five names; R2 approved.
- **setup-AT8** (final, R2): "Browser & OS Setup Guides for SWEEPR Deepblock (17 Verified Guides)" -> "Browser Setup Guides for Sweepr DeepBlock (17 guides)"  
  Iteration: R1 caught the false '17 Browsers' (16 browsers, 17 guides) and the dropped keyword; R2 approved, keeps 'Browser Setup Guides'. Registry SEO-setup h1 change: log in registryConflicts.
- **setup-AT9** (final, R3): "Install in 1 click with no credit card needed." -> "Get it from the Chrome Web Store, Edge Add-ons, Opera Add-ons or Firefox Add-ons. No card needed."  
  Iteration: R1 named the four stores; R2 restored 'the' before Chrome Web Store; R3 approved.
- **setup-AT10** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month or £29.99 a year. Cancel in 1 click from your account."  
  Iteration: R1 swapped the raw '/login' path for 'from your account' and added the yearly price; R2 approved.
- **setup-AT11** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Open the 8-point test lab in the browser you use now. It shows which ads, trackers and cookie banners get through."  
  Iteration: R1 caught the card naming the test lab twice; R2 approved as a full replacement of the <p>.
- **setup-AT12** (final, R1): "14-Day Money-Back Guarantee" -> "Free 7-day trial, no card"  
  Iteration: R1 approved: replaced a refund line with the 7-day no-card trial, which is what a phone visitor needs at the install button; 25 chars fits the truncating subline.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected uxLawIssues[6] -> fix: "Reorder the Next Steps cards at website/setup/index.html:274 to: 1. Install (href /download?install=1, unchanged), 2. Run the adblock test (/tools/test-lab), 3. See prices (/pricing)."
- Corrected lifecycle[1] -> fix: "Delete the Suite checkout button (£89.99) at website/setup/index.html:180; keep one hero action, 'Find your browser' (#browser-grid anchor)."
