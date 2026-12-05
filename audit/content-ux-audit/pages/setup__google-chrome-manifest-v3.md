# /setup/google-chrome-manifest-v3 audit

- URL: `/setup/google-chrome-manifest-v3`
- File: `website/setup/google-chrome-manifest-v3.html`
- Grade: **C**
- Pillars: A C, B D, C C, D D, E C

**Rationale.** Correct store, correct Chrome 116+ floor (manifest.json:9) and a fair uBOL comparison, but the 4 install steps start 3.7 mobile screens down, FKGL is 12.16, and "36,019 static C++ DNR rules" is both jargon and inaccurate (the rules are JSON; Chrome applies them). No screenshot of the real install flow.

**Summary.** Accurate Chrome facts buried under spec-sheet copy; a visitor who just wants to install has to scroll past five blocks to find step 1.

## AI tells and rewrites (draft, round 1)

### setup__google-chrome-manifest-v3-AT1 · Feature-not-outcome
- Location: `website/setup/google-chrome-manifest-v3.html:174` (hero subhead p)
- Before: "Chrome retired Manifest V2 extensions including classic uBlock Origin. Configure SWEEPR Deepblock v1.4.1 on Chrome 116+ and Chromebooks with 36,019 static C++ DNR rules, cookie banner rejection, and tab hibernation."
- Draft: "Chrome has switched off the old uBlock Origin. Sweepr DeepBlock is built for the new rules. It blocks ads, clicks Reject on cookie banners and sleeps idle tabs on Chrome 116+ and Chromebooks."
- Status: draft

### setup__google-chrome-manifest-v3-AT2 · Filler · Swap Test fail
- Location: `website/setup/google-chrome-manifest-v3.html:183` (callout h2)
- Before: "Direct Answer: What Works on Chrome After Manifest V2 Was Retired?"
- Draft: "What still blocks ads on Chrome now that Manifest V2 is gone?"
- Status: draft

### setup__google-chrome-manifest-v3-AT3 · Feature-not-outcome
- Location: `website/setup/google-chrome-manifest-v3.html:184` (Direct Answer paragraph)
- Before: "SWEEPR Deepblock v1.4.1 compiles 36,019 static C++ DNR rules"
- Draft: "Sweepr DeepBlock v1.4.1 hands Chrome 36,019 block rules. Chrome applies them itself, so ads are stopped before they load."
- Status: draft

### setup__google-chrome-manifest-v3-AT4 · Hedged/neutral · Swap Test fail
- Location: `website/setup/google-chrome-manifest-v3.html:188` (callout h2)
- Before: "Honest Comparison vs Free uBlock Origin Lite & Non-Stacking Rule"
- Draft: "uBlock Origin Lite or Sweepr DeepBlock? Pick one"
- Status: draft

### setup__google-chrome-manifest-v3-AT5 · Em-dash
- Location: `website/setup/google-chrome-manifest-v3.html:189` (comparison bullet 1)
- Before: "uBOL is an excellent free open-source static MV3 filter—see our honest uBOL comparison."
- Draft: "uBOL is a good free blocker. If you only want ads gone, use it. I built Sweepr DeepBlock for what it skips: Reject clicks on cookie banners and idle tab sleep."
- Status: draft

### setup__google-chrome-manifest-v3-AT6 · Em-dash
- Location: `website/setup/google-chrome-manifest-v3.html:189` (comparison bullet 2)
- Before: "Do not run uBOL, ABP, or AdGuard alongside SWEEPR in Chrome—stacking causes YouTube anti-adblock warnings."
- Draft: "Run one blocker only. Two blockers on YouTube often set off its ad blocker warning."
- Status: draft

### setup__google-chrome-manifest-v3-AT7 · Feature-not-outcome
- Location: `website/setup/google-chrome-manifest-v3.html:194` (architecture card h2)
- Before: "Inside Chrome’s 36,019 Static + 100 OTA DNR Architecture"
- Draft: "Why it stays light on a Chromebook"
- Status: draft

### setup__google-chrome-manifest-v3-AT8 · Hype adjective
- Location: `website/setup/google-chrome-manifest-v3.html:197` (architecture card paragraph)
- Before: "That means minimal idle overhead on Chromebooks and laptops, paired with throttled MutationObserver content scripts for YouTube DOM cleanup and GDPR banner rejection."
- Draft: "The extension does not have to stay awake to filter, because Chrome does the blocking. See what I measured on /benchmarks."
- Status: draft

### setup__google-chrome-manifest-v3-AT9 · Em-dash
- Location: `website/setup/google-chrome-manifest-v3.html:224` (install step 3)
- Before: "Click the puzzle icon, pin SWEEPR Deepblock to the toolbar—your no-card 7-day full Pro trial starts automatically on install (activate your Pro key before day 7, or click Details → Allow in Incognito if desired)."
- Draft: "Click the puzzle icon and pin Sweepr DeepBlock. Your 7-day Pro trial has already started. No card needed."
- Status: draft

### setup__google-chrome-manifest-v3-AT10 · Hype adjective
- Location: `website/setup/google-chrome-manifest-v3.html:242` (FAQ 3 answer)
- Before: "Yes. Chromebooks running ChromeOS 116+ use the exact same Chrome Web Store MV3 runtime and benefit immediately from 10-minute idle tab discarding on 4 GB / 8 GB devices."
- Draft: "Yes. ChromeOS 116+ installs the same Chrome Web Store version. Tabs you have not used for 10 minutes go to sleep, which gives memory back to the tab you are using."
- Status: draft

### setup__google-chrome-manifest-v3-AT11 · Swap Test fail · Swap Test fail
- Location: `website/setup/google-chrome-manifest-v3.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Chrome: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__google-chrome-manifest-v3-AT12 · Swap Test fail · Swap Test fail
- Location: `website/setup/google-chrome-manifest-v3.html:250` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Chrome and 4 more devices"
- Status: draft

### setup__google-chrome-manifest-v3-AT13 · Feature-not-outcome
- Location: `website/setup/google-chrome-manifest-v3.html:251` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__google-chrome-manifest-v3-AT14 · Filler · Swap Test fail
- Location: `website/setup/google-chrome-manifest-v3.html:291` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Chrome Web Store. The 7-day trial needs no card."
- Status: draft

### setup__google-chrome-manifest-v3-AT15 · Hedged/neutral · Swap Test fail
- Location: `website/setup/google-chrome-manifest-v3.html:296` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__google-chrome-manifest-v3-AT16 · Filler · Swap Test fail
- Location: `website/setup/google-chrome-manifest-v3.html:332` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Chrome is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Screenshot of chrome://extensions on a Chromebook with Sweepr DeepBlock pinned, plus Task Manager memory before and after the 10-minute tab sleep (only if you measure it; label device and tab count).
- Annotated screenshot of the real Chrome Web Store listing and its permission dialog on Chrome (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Chrome profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Practice Progressive Disclosure · **status:** Needs Work · **evidence:** website/setup/google-chrome-manifest-v3.html:194 architecture card and the 3-row table sit between the hero and the install steps. · **fix:** Wrap the architecture card and table in <details><summary>How it works on Chrome</summary> and place after the FAQ.
- **principle:** Write for Scannability · **status:** Needs Work · **evidence:** Step 3 at website/setup/google-chrome-manifest-v3.html:224 packs pinning, trial, licence key and incognito into one 45-word item. · **fix:** Split into step 3 "Pin the icon" and an optional step 5 "Allow in Incognito: Details, then Allow in Incognito".
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/google-chrome-manifest-v3.html:221 start at y=3103px of 6744px on mobile 390 (3.7 screens down) and y=1863px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Chrome in 4 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 12.16 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/google-chrome-manifest-v3.html:251 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Chrome Web Store prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/google-chrome-manifest-v3.html:251). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/google-chrome-manifest-v3.html:260), "Next Steps" (website/setup/google-chrome-manifest-v3.html:281). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/google-chrome-manifest-v3.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 3 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Chrome". The numbered steps start 3.7 mobile screens down (y=3103px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__google-chrome-manifest-v3.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Chrome Web Store →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/google-chrome-manifest-v3.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__google-chrome-manifest-v3.json mobile.tapUnder24=5, tapUnder44=2; samples ['uBOL comparison 138x20', '/benchmarks 103x20', 'Chrome Web Store 145x20', 'Live Anti-Detection Test Lab 219x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Chrome Web Store listing. · **fix:** If detectedPlatform does not match Chrome, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Chrome Web Store badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/google-chrome-manifest-v3.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/google-chrome-manifest-v3.html:284) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Chrome, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/google-chrome-manifest-v3.html:260), Next Steps, then an 18-link footer. Mobile doc height 6744px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Chrome users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Chrome Web Store dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/google-chrome-manifest-v3.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (10 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__google-chrome-manifest-v3.json desktop.maxLineCh=91, longLinesOver90ch=10 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 5 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__google-chrome-manifest-v3.json mobile.tapSamples=['uBOL comparison 138x20', '/benchmarks 103x20', 'Chrome Web Store 145x20', 'Live Anti-Detection Test Lab 219x20', 'v1.4.1 Benchmarks 143x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__google-chrome-manifest-v3.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6744px tall on a 844px screen and the install steps sit at y=3103px. · **evidence:** headless Chrome 390x844 measurement; render/setup__google-chrome-manifest-v3.json mobile.docHeightPx=6744 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Chrome extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/google-chrome-manifest-v3.html:334 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/google-chrome-manifest-v3.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/google-chrome-manifest-v3.html:295, website/setup/google-chrome-manifest-v3.html:296 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Signup/Checkout · **issue:** Trial wording "activate your Pro key before day 7" implies a key is needed to keep blocking; canonical fact is that day 8 gates Pro features only. · **evidence:** website/setup/google-chrome-manifest-v3.html:224 · **fix:** "Your 7-day Pro trial starts on install. On day 8 the Pro features lock unless you pick a plan."
- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.7 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3103px (mobile), y=1863px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/google-chrome-manifest-v3.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Chrome version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/google-chrome-manifest-v3.html:36 JSON-LD dateModified vs website/setup/google-chrome-manifest-v3.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/google-chrome-manifest-v3.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Table row "Stock Google Chrome" (website/setup/google-chrome-manifest-v3.html:208): states the obvious and lengthens the scroll to the steps.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/google-chrome-manifest-v3.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/google-chrome-manifest-v3.html:251): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/google-chrome-manifest-v3.html:260): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Chrome-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__google-chrome-manifest-v3 · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Replace "36,019 static C++ DNR rules" with an accurate plain line** (website/setup/google-chrome-manifest-v3.html; pillar A; Use Plain, Everyday Language; effort Low; impact Med): Hero subhead and Direct Answer: use the drafts in aiTells; the rules are JSON that Chrome applies, not C++ code.
- **P0 · Move the Chrome install steps into the first screen** (website/setup/google-chrome-manifest-v3.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/google-chrome-manifest-v3.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/google-chrome-manifest-v3.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/google-chrome-manifest-v3.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/google-chrome-manifest-v3.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Chrome add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__google-chrome-manifest-v3-AT1** (final, R2): "Chrome retired Manifest V2 extensions including classic uBlock Origin. Configure SWEEPR Deepblock v1.4.1 on Chrome 116+ and Chromebooks with 36,019 static C++ DNR rules, cookie banner rejection, and tab hibernation." -> "Chrome has switched off the old uBlock Origin. Sweepr DeepBlock was built for the new rules: 36,019 of them stop ads before they load. It also clicks Reject on cookie banners and sleeps tabs after 10 idle minutes, on Chrome 116+ and Chromebooks."  
  Iteration: R1 added the 36,019 figure and stopped selling tab sleep as new to Chrome; R2 approved.
- **setup__google-chrome-manifest-v3-AT2** (final, R1): "Direct Answer: What Works on Chrome After Manifest V2 Was Retired?" -> "What still blocks ads on Chrome now that Manifest V2 is gone?"  
  Iteration: R1 approved: 'Direct Answer:' label cut; the h2 is now the question Chrome users actually search.
- **setup__google-chrome-manifest-v3-AT3** (final, R1): "SWEEPR Deepblock v1.4.1 compiles 36,019 static C++ DNR rules" -> "Sweepr DeepBlock v1.4.1 hands Chrome 36,019 block rules. Chrome applies them itself, so ads are stopped before they load."  
  Iteration: R1 approved: 'static C++ DNR rules' made plain while keeping the 36,019 figure and the mechanism (Chrome applies them).
- **setup__google-chrome-manifest-v3-AT4** (final, R1): "Honest Comparison vs Free uBlock Origin Lite & Non-Stacking Rule" -> "uBlock Origin Lite or Sweepr DeepBlock? Pick one"  
  Iteration: R1 approved: 'Honest Comparison' hedge replaced with a clear pick-one stance.
- **setup__google-chrome-manifest-v3-AT5** (final, R2): "uBOL is an excellent free open-source static MV3 filter—see our honest uBOL comparison." -> "uBOL is a good free blocker. If you only want ads gone, use it. I built Sweepr DeepBlock for what it skips: clicking Reject on 160 cookie consent tools and cutting 229 tracking tags from links."  
  Iteration: R1 swapped tab sleep (Chrome has Memory Saver) for the 160 CMP and 229 parameter facts; R2 approved.
- **setup__google-chrome-manifest-v3-AT6** (final, R2): "Do not run uBOL, ABP, or AdGuard alongside SWEEPR in Chrome—stacking causes YouTube anti-adblock warnings." -> "Run one blocker only. Two blockers on YouTube can set off its warning, so turn the other one off in chrome://extensions."  
  Iteration: R1 cut 'often' and added the chrome://extensions step; R2 approved.
- **setup__google-chrome-manifest-v3-AT7** (final, R1): "Inside Chrome’s 36,019 Static + 100 OTA DNR Architecture" -> "Why it stays light on a Chromebook"  
  Iteration: R1 approved: architecture jargon h2 replaced with the Chromebook question the paragraph answers.
- **setup__google-chrome-manifest-v3-AT8** (final, R2): "That means minimal idle overhead on Chromebooks and laptops, paired with throttled MutationObserver content scripts for YouTube DOM cleanup and GDPR banner rejection." -> "The extension does not have to stay awake to filter, because Chrome does the blocking."  
  Iteration: R1 cut the pointer to a /benchmarks page that has no measurements; R2 approved.
- **setup__google-chrome-manifest-v3-AT9** (final, R1): "Click the puzzle icon, pin SWEEPR Deepblock to the toolbar—your no-card 7-day full Pro trial starts automatically on install (activate your Pro key before day 7, or click Details → Allow in Incognito if desired)." -> "Click the puzzle icon and pin Sweepr DeepBlock. Your 7-day Pro trial has already started. No card needed."  
  Iteration: R1 approved: puzzle-icon path kept, trial jargon ('activate your Pro key before day 7') cut.
- **setup__google-chrome-manifest-v3-AT10** (final, R2): "Yes. Chromebooks running ChromeOS 116+ use the exact same Chrome Web Store MV3 runtime and benefit immediately from 10-minute idle tab discarding on 4 GB / 8 GB devices." -> "Yes. ChromeOS 116+ installs the same Chrome Web Store version. It sleeps tabs after 10 idle minutes, and Alt+Shift+Z sleeps them all at once."  
  Iteration: R1 named what differs from ChromeOS Memory Saver; R2 approved.
- **setup__google-chrome-manifest-v3-AT11** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Check chrome://extensions shows one ad blocker switched on, then run the 8-point test lab."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__google-chrome-manifest-v3-AT12** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "One licence: Chrome, your Chromebook and 3 more devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__google-chrome-manifest-v3-AT13** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Chrome from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__google-chrome-manifest-v3-AT14** (final, R1): "Install in 1 click with no credit card needed." -> "Add it from the Chrome Web Store. The 7-day trial needs no card."  
  Iteration: R1 approved: vague '1 click' claim replaced with Chrome's real store (Chrome Web Store); no-card trial kept.
- **setup__google-chrome-manifest-v3-AT15** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for Chrome and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__google-chrome-manifest-v3-AT16** (final, R3): "14-Day Money-Back Guarantee" -> "Subline: "Chrome on phones: no add-ons". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off 'desktop browser' subline; R2 caught truncation beside 'Copy install link' (Playwright, 390px); R3 approved, fits within the 171px subline. Copy-link button is a proposal (CRM-install-param).
