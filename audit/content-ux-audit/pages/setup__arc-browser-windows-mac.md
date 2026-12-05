# /setup/arc-browser-windows-mac audit

- URL: `/setup/arc-browser-windows-mac`
- File: `website/setup/arc-browser-windows-mac.html`
- Grade: **D**
- Pillars: A D, B C, C C, D D, E D

**Rationale.** Time-critical claims (Arc shuts down 22 Dec 2026, data export closes 15 Dec 2026) are stated four times with no source link, the subhead uses the banned cliché "seamlessly", and the RAM bullet claims "form-dirty" tab protection the code does not have (background.js:2549). The Zen migration angle is genuinely useful and specific.

**Summary.** A timely, specific migration page that will lose trust fast if its unsourced shutdown dates or feature claims are wrong.

## AI tells and rewrites (draft, round 1)

### setup__arc-browser-windows-mac-AT1 · AI cliche
- Location: `website/setup/arc-browser-windows-mac.html:174` (hero subhead p)
- Before: "Here is how to block ads and tame Space RAM today—and transfer your license seamlessly."
- Draft: "Here is how to block ads in Arc today, and move the same licence to Zen when Arc stops."
- Status: draft

### setup__arc-browser-windows-mac-AT2 · Em-dash
- Location: `website/setup/arc-browser-windows-mac.html:184` (Direct Answer paragraph)
- Before: "No—Arc Browser has no built-in ad blocker."
- Draft: "No. Arc has no ad blocker of its own."
- Status: draft

### setup__arc-browser-windows-mac-AT3 · Hedged/neutral
- Location: `website/setup/arc-browser-windows-mac.html:184` (Direct Answer paragraph)
- Before: "More importantly, The Browser Company announced that Arc will permanently shut down on December 22, 2026 (with account data export cutoffs on December 15, 2026) as development shifts to Dia."
- Draft: "The Browser Company says Arc stops on 22 December 2026. You can export data until 15 December. (Link the post here.)"
- Status: draft

### setup__arc-browser-windows-mac-AT4 · Hype adjective
- Location: `website/setup/arc-browser-windows-mac.html:189` (caveat bullet 1)
- Before: "December 22, 2026 kill-switch:"
- Draft: "After 22 December 2026:"
- Status: draft

### setup__arc-browser-windows-mac-AT5 · Hedged/neutral
- Location: `website/setup/arc-browser-windows-mac.html:189` (caveat bullet 1)
- Before: "Users on r/ArcBrowser largely favor Zen Browser for vertical tabs and Workspaces without AI-first bloat."
- Draft: "Zen is the closest match I have found: vertical tabs and Workspaces on Firefox."
- Status: draft

### setup__arc-browser-windows-mac-AT6 · Feature-not-outcome
- Location: `website/setup/arc-browser-windows-mac.html:189` (caveat bullet 2)
- Before: "SWEEPR’s Total Tab & RAM Tamer (Alt+Shift+Z) calls chrome.tabs.discard on tabs idle for 10+ minutes while protecting pinned, active, audio, and form-dirty tabs."
- Draft: "Tab sleep (Alt+Shift+Z) puts tabs you have not used for 10 minutes to sleep. It skips pinned tabs, the tab you are on and tabs playing sound."
- Status: draft

### setup__arc-browser-windows-mac-AT7 · Filler
- Location: `website/setup/arc-browser-windows-mac.html:197` (architecture paragraph)
- Before: "When you move from Arc to Zen Browser, you simply install SWEEPR from Mozilla AMO and paste your same SWEEPR-DB-... Pro key—zero extra subscription required."
- Draft: "When you move to Zen, install Sweepr DeepBlock from Firefox Add-ons and paste the same Pro key. No second plan."
- Status: draft

### setup__arc-browser-windows-mac-AT8 · Swap Test fail · Swap Test fail
- Location: `website/setup/arc-browser-windows-mac.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Arc: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__arc-browser-windows-mac-AT9 · Swap Test fail · Swap Test fail
- Location: `website/setup/arc-browser-windows-mac.html:250` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Arc and 4 more devices"
- Status: draft

### setup__arc-browser-windows-mac-AT10 · Feature-not-outcome
- Location: `website/setup/arc-browser-windows-mac.html:251` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__arc-browser-windows-mac-AT11 · Filler · Swap Test fail
- Location: `website/setup/arc-browser-windows-mac.html:301` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Chrome Web Store. The 7-day trial needs no card."
- Status: draft

### setup__arc-browser-windows-mac-AT12 · Hedged/neutral · Swap Test fail
- Location: `website/setup/arc-browser-windows-mac.html:306` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__arc-browser-windows-mac-AT13 · Filler · Swap Test fail
- Location: `website/setup/arc-browser-windows-mac.html:342` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Arc is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Side-by-side screenshots: Sweepr DeepBlock popup in Arc and in Zen with the same licence active (key masked).
- Annotated screenshot of the real Chrome Web Store listing and its permission dialog on Arc (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Arc profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Front-Load Information · **status:** Fail · **evidence:** The most urgent fact for an Arc user in December 2026 (export before 15 Dec) is in step 4 (website/setup/arc-browser-windows-mac.html:225). | Install steps <ol> at website/setup/arc-browser-windows-mac.html:221 start at y=3210px of 6912px on mobile 390 (3.8 screens down) and y=1863px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Add a dated alert under the H1: "Export your Arc data before 15 December 2026." with the source link. | Move the <ol> section directly under </header> and rename it "Install on Arc in 4 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 9.69 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/arc-browser-windows-mac.html:251 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Chrome Web Store prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/arc-browser-windows-mac.html:251). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/arc-browser-windows-mac.html:260), "Next Steps" (website/setup/arc-browser-windows-mac.html:291). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/arc-browser-windows-mac.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 5 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Zeigarnik Effect · **status:** Needs Work · **evidence:** Migration is a 2-browser task, but the page only gives Arc steps; Zen steps are a link in step 4 (website/setup/arc-browser-windows-mac.html:225). · **fix:** Add a 3-item checklist: "1 Install in Arc, 2 Export Spaces before 15 Dec, 3 Install in Zen with the same key".
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Arc". The numbered steps start 3.8 mobile screens down (y=3210px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__arc-browser-windows-mac.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Chrome Web Store →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/arc-browser-windows-mac.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__arc-browser-windows-mac.json mobile.tapUnder24=3, tapUnder44=2; samples ['Zen Browser 98x20', 'Chrome Web Store 145x20', 'Zen Browser Setup Guide 197x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Chrome Web Store listing. · **fix:** If detectedPlatform does not match Arc, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Chrome Web Store badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/arc-browser-windows-mac.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/arc-browser-windows-mac.html:294) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Arc, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/arc-browser-windows-mac.html:260), Next Steps, then an 18-link footer. Mobile doc height 6912px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Arc users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Chrome Web Store dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/arc-browser-windows-mac.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (10 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__arc-browser-windows-mac.json desktop.maxLineCh=91, longLinesOver90ch=10 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 3 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__arc-browser-windows-mac.json mobile.tapSamples=['Zen Browser 98x20', 'Chrome Web Store 145x20', 'Zen Browser Setup Guide 197x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__arc-browser-windows-mac.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6912px tall on a 844px screen and the install steps sit at y=3210px. · **evidence:** headless Chrome 390x844 measurement; render/setup__arc-browser-windows-mac.json mobile.docHeightPx=6912 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Arc extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/arc-browser-windows-mac.html:344 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** False "form-dirty" tab protection claim. · **evidence:** website/setup/arc-browser-windows-mac.html:189; extension/background.js:2549 · **fix:** Use the aiTells draft.
- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/arc-browser-windows-mac.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/arc-browser-windows-mac.html:305, website/setup/arc-browser-windows-mac.html:306 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Retention/Renewal · **issue:** After 22 Dec 2026 the Arc install steps are dead copy; the page has no plan for that date. · **evidence:** website/setup/arc-browser-windows-mac.html:218 · **fix:** Schedule a content swap for 23 Dec: hero becomes "Arc has stopped. Move to Zen in 3 steps", keep the URL (SEO-setup__arc-browser-windows-mac).
- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.8 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3210px (mobile), y=1863px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/arc-browser-windows-mac.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Arc version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/arc-browser-windows-mac.html:36 JSON-LD dateModified vs website/setup/arc-browser-windows-mac.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/arc-browser-windows-mac.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- "December 22, 2026 kill-switch" label (website/setup/arc-browser-windows-mac.html:189): alarm wording; the date alone is enough.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/arc-browser-windows-mac.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/arc-browser-windows-mac.html:251): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/arc-browser-windows-mac.html:260): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** SEO-setup__arc-browser-windows-mac · **proposedChange:** Post-22-Dec body and hero swap to a migration page; slug kept, title/h1 reviewed by tribunal. · **why:** Install-on-Arc content expires.
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Arc-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__arc-browser-windows-mac · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Source or remove the Arc shutdown and export dates** (website/setup/arc-browser-windows-mac.html; pillar A; Cognitive Bias; effort Low; impact High): Link The Browser Company announcement next to the first mention; if no public source exists, remove the dates.
- **P0 · Remove "seamlessly" and "form-dirty"** (website/setup/arc-browser-windows-mac.html; pillar A; Eliminate Redundancy; effort Low; impact Med): aiTells drafts.
- **P0 · Move the Arc install steps into the first screen** (website/setup/arc-browser-windows-mac.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/arc-browser-windows-mac.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/arc-browser-windows-mac.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/arc-browser-windows-mac.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/arc-browser-windows-mac.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Arc add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__arc-browser-windows-mac-AT1** (final, R2): "Here is how to block ads and tame Space RAM today—and transfer your license seamlessly." -> "Arc stops working on 22 December 2026. Here is how to block ads in it until then, and move the same licence to Zen after."  
  Iteration: R1 front-loaded the 22 December 2026 shutdown date; R2 approved.
- **setup__arc-browser-windows-mac-AT2** (final, R1): "No—Arc Browser has no built-in ad blocker." -> "No. Arc has no ad blocker of its own."  
  Iteration: R1 approved: em-dash and 'built-in' jargon removed; answer front-loaded as 'No.'
- **setup__arc-browser-windows-mac-AT3** (final, R2): "More importantly, The Browser Company announced that Arc will permanently shut down on December 22, 2026 (with account data export cutoffs on December 15, 2026) as development shifts to Dia." -> "The Browser Company says Arc stops working on 22 December 2026. You can export your data until 15 December."  
  Iteration: R1 removed the in-copy editor note (link 'says' to the announcement, reported 22 Oct 2026); R2 approved.
- **setup__arc-browser-windows-mac-AT4** (final, R1): "December 22, 2026 kill-switch:" -> "After 22 December 2026:"  
  Iteration: R1 approved: 'kill-switch' drama cut to a plain dated lead-in.
- **setup__arc-browser-windows-mac-AT5** (final, R2): "Users on r/ArcBrowser largely favor Zen Browser for vertical tabs and Workspaces without AI-first bloat." -> "Zen is the nearest swap: vertical tabs and Workspaces on Firefox, and Sweepr DeepBlock installs on it from Firefox Add-ons."  
  Iteration: R1 cut an untested 'closest match I have found'; R2 approved with the Firefox Add-ons install fact.
- **setup__arc-browser-windows-mac-AT6** (final, R2): "SWEEPR’s Total Tab & RAM Tamer (Alt+Shift+Z) calls chrome.tabs.discard on tabs idle for 10+ minutes while protecting pinned, active, audio, and form-dirty tabs." -> "Tabs you have not used for 10 minutes go to sleep, except pinned tabs, the tab you are on and tabs playing sound. To sleep them all now, press Alt+Shift+Z (Control+Shift+Z on a Mac)."  
  Iteration: R1 added the Mac key (Control+Shift+Z) and split the 10-minute timer from the sleep-now shortcut; R2 approved.
- **setup__arc-browser-windows-mac-AT7** (final, R1): "When you move from Arc to Zen Browser, you simply install SWEEPR from Mozilla AMO and paste your same SWEEPR-DB-... Pro key—zero extra subscription required." -> "When you move to Zen, install Sweepr DeepBlock from Firefox Add-ons and paste the same Pro key. No second plan."  
  Iteration: R1 approved: 'simply', 'seamlessly' and the em-dash gone; keeps the Arc-to-Zen key transfer via Firefox Add-ons, which no other guide can say.
- **setup__arc-browser-windows-mac-AT8** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Arc stops working on 22 December 2026. Until then, run the 8-point test lab in Arc to check what gets through."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__arc-browser-windows-mac-AT9** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "One licence: Arc now, Zen after 22 December"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__arc-browser-windows-mac-AT10** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Arc from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__arc-browser-windows-mac-AT11** (final, R1): "Install in 1 click with no credit card needed." -> "Add it from the Chrome Web Store. The 7-day trial needs no card."  
  Iteration: R1 approved: vague '1 click' claim replaced with Arc's real store (Chrome Web Store); no-card trial kept.
- **setup__arc-browser-windows-mac-AT12** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month. The plan moves with you from Arc to Zen. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__arc-browser-windows-mac-AT13** (final, R2): "14-Day Money-Back Guarantee" -> "Subline: "Arc runs on desktop only". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off subline; R2 approved (measured fit at 390px beside 'Copy install link'). New button is a proposal under CRM-install-param.
