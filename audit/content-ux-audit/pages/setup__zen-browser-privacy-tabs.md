# /setup/zen-browser-privacy-tabs audit

- URL: `/setup/zen-browser-privacy-tabs`
- File: `website/setup/zen-browser-privacy-tabs.html`
- Grade: **C**
- Pillars: A C, B C, C C, D D, E C

**Rationale.** Right store, Zen-specific detail (Split View, Glance, tab unloader) and the Arc migration link. Step 4 says the licence is "shared with Arc/Chrome/Edge/Safari" although Safari is not live, the unsourced Arc shutdown date is repeated, step 2 asks for "all requested host permissions" without saying why, and 4 em-dashes remain.

**Summary.** A solid Zen guide with one Safari slip and a permission ask that needs a reason.

## AI tells and rewrites (draft, round 1)

### setup__zen-browser-privacy-tabs-AT1 · Em-dash
- Location: `website/setup/zen-browser-privacy-tabs.html:174` (hero subhead p)
- Before: "Zen Browser delivers Arc-style vertical tabs, Workspaces, Glance, and Split View on open-source Firefox Gecko—but ships zero built-in ad blocker. Configure SWEEPR Deepblock v1.4.1 on Day 1."
- Draft: "Zen gives you Arc-style vertical tabs and Split View on Firefox, but no ad blocker. Add Sweepr DeepBlock v1.4.1 from Firefox Add-ons."
- Status: draft

### setup__zen-browser-privacy-tabs-AT2 · Em-dash
- Location: `website/setup/zen-browser-privacy-tabs.html:184` (Direct Answer paragraph)
- Before: "No—Zen Browser does not ship a built-in ad blocker."
- Draft: "No. Zen has no ad blocker of its own."
- Status: draft

### setup__zen-browser-privacy-tabs-AT3 · Filler
- Location: `website/setup/zen-browser-privacy-tabs.html:184` (Direct Answer paragraph)
- Before: "and background Essentials RAM taming"
- Draft: "and sleep for idle tabs"
- Status: draft

### setup__zen-browser-privacy-tabs-AT4 · Filler
- Location: `website/setup/zen-browser-privacy-tabs.html:223` (install step 2)
- Before: "Grant all requested host permissions in about:addons so cookie banner rejection clears Zen Glance and Split View panes cleanly."
- Draft: "Zen asks to access all sites. Allow it: that is how it clicks Reject on cookie banners, even in Split View."
- Status: draft

### setup__zen-browser-privacy-tabs-AT5 · Filler
- Location: `website/setup/zen-browser-privacy-tabs.html:225` (install step 4)
- Before: "activate your Pro key before day 7, shared with Arc/Chrome/Edge/Safari up to 5 devices"
- Draft: "one Pro key covers 5 devices across Chrome, Edge, Brave, Opera and Firefox"
- Status: draft

### setup__zen-browser-privacy-tabs-AT6 · Em-dash
- Location: `website/setup/zen-browser-privacy-tabs.html:197` (architecture paragraph)
- Before: "SWEEPR Deepblock’s Shadow-DOM CMP handler triggers “Reject All” programmatically and unlocks body scroll without leaving giant grey overlays—and your 5-device Pro key transfers directly from Chrome/Arc with zero extra cost."
- Draft: "Sweepr DeepBlock finds Reject All and clicks it, then lets the page scroll. Your Pro key from Chrome or Arc works here too."
- Status: draft

### setup__zen-browser-privacy-tabs-AT7 · Swap Test fail · Swap Test fail
- Location: `website/setup/zen-browser-privacy-tabs.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Zen: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__zen-browser-privacy-tabs-AT8 · Swap Test fail · Swap Test fail
- Location: `website/setup/zen-browser-privacy-tabs.html:250` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Zen and 4 more devices"
- Status: draft

### setup__zen-browser-privacy-tabs-AT9 · Feature-not-outcome
- Location: `website/setup/zen-browser-privacy-tabs.html:251` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__zen-browser-privacy-tabs-AT10 · Filler · Swap Test fail
- Location: `website/setup/zen-browser-privacy-tabs.html:291` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Firefox Add-ons (AMO). The 7-day trial needs no card."
- Status: draft

### setup__zen-browser-privacy-tabs-AT11 · Hedged/neutral · Swap Test fail
- Location: `website/setup/zen-browser-privacy-tabs.html:296` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__zen-browser-privacy-tabs-AT12 · Filler · Swap Test fail
- Location: `website/setup/zen-browser-privacy-tabs.html:332` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Zen is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Screenshot of Zen Split View with a cookie banner on one side (no extension) and the same site rejected on the other (with Sweepr DeepBlock).
- Annotated screenshot of the real Firefox Add-ons (AMO) listing and its permission dialog on Zen (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Zen profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/zen-browser-privacy-tabs.html:221 start at y=2721px of 6211px on mobile 390 (3.2 screens down) and y=1716px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Zen in 4 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 10.14 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/zen-browser-privacy-tabs.html:251 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Firefox Add-ons (AMO) prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Firefox Add-ons (AMO) will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/zen-browser-privacy-tabs.html:251). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/zen-browser-privacy-tabs.html:260), "Next Steps" (website/setup/zen-browser-privacy-tabs.html:281). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/zen-browser-privacy-tabs.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 4 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Zen". The numbered steps start 3.2 mobile screens down (y=2721px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__zen-browser-privacy-tabs.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install via Mozilla AMO →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/zen-browser-privacy-tabs.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__zen-browser-privacy-tabs.json mobile.tapUnder24=0, tapUnder44=2; samples []. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Firefox Add-ons (AMO) listing. · **fix:** If detectedPlatform does not match Zen, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Firefox Add-ons (AMO) badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/zen-browser-privacy-tabs.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/zen-browser-privacy-tabs.html:284) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Zen, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/zen-browser-privacy-tabs.html:260), Next Steps, then an 18-link footer. Mobile doc height 6211px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Zen users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Firefox Add-ons (AMO) dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/zen-browser-privacy-tabs.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (10 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__zen-browser-privacy-tabs.json desktop.maxLineCh=91, longLinesOver90ch=10 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 0 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__zen-browser-privacy-tabs.json mobile.tapSamples=[] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__zen-browser-privacy-tabs.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6211px tall on a 844px screen and the install steps sit at y=2721px. · **evidence:** headless Chrome 390x844 measurement; render/setup__zen-browser-privacy-tabs.json mobile.docHeightPx=6211 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Zen extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/zen-browser-privacy-tabs.html:334 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** Step 4 lists Safari as a licence target; Safari is in App Store review. · **evidence:** website/setup/zen-browser-privacy-tabs.html:225 · **fix:** aiTells draft.
- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/zen-browser-privacy-tabs.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/zen-browser-privacy-tabs.html:295, website/setup/zen-browser-privacy-tabs.html:296 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.2 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=2721px (mobile), y=1716px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/zen-browser-privacy-tabs.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Zen version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/zen-browser-privacy-tabs.html:36 JSON-LD dateModified vs website/setup/zen-browser-privacy-tabs.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/zen-browser-privacy-tabs.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Table row "Zen + Multiple Stacked Blockers" (website/setup/zen-browser-privacy-tabs.html:209): never-stack rule already stated in the tips.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/zen-browser-privacy-tabs.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/zen-browser-privacy-tabs.html:251): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/zen-browser-privacy-tabs.html:260): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CL-notes-SOT · **proposedChange:** Remove Safari from the licence-sharing list. · **why:** Canonical: Safari not live.
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Zen-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__zen-browser-privacy-tabs · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Remove Safari from the live-browser list in step 4** (website/setup/zen-browser-privacy-tabs.html; pillar A; Cognitive Bias; effort Low; impact Med): aiTells draft for step 4.
- **P0 · Move the Zen install steps into the first screen** (website/setup/zen-browser-privacy-tabs.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/zen-browser-privacy-tabs.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/zen-browser-privacy-tabs.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Firefox Add-ons (AMO) will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/zen-browser-privacy-tabs.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/zen-browser-privacy-tabs.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Zen add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__zen-browser-privacy-tabs-AT1** (final, R1): "Zen Browser delivers Arc-style vertical tabs, Workspaces, Glance, and Split View on open-source Firefox Gecko—but ships zero built-in ad blocker. Configure SWEEPR Deepblock v1.4.1 on Day 1." -> "Zen gives you Arc-style vertical tabs and Split View on Firefox, but no ad blocker. Add Sweepr DeepBlock v1.4.1 from Firefox Add-ons."  
  Iteration: R1 approved: em-dash and 'delivers' cut; names Zen features and the Firefox Add-ons source.
- **setup__zen-browser-privacy-tabs-AT2** (final, R1): "No—Zen Browser does not ship a built-in ad blocker." -> "No. Zen has no ad blocker of its own."  
  Iteration: R1 approved: em-dash cut; answer front-loaded.
- **setup__zen-browser-privacy-tabs-AT3** (final, R2): "and background Essentials RAM taming" -> "and sleep for tabs idle 10 minutes (turn off Zen's own tab unloader so they do not fight)"  
  Iteration: R1 named Zen's own tab unloader and the 10-minute timer; R2 approved.
- **setup__zen-browser-privacy-tabs-AT4** (final, R1): "Grant all requested host permissions in about:addons so cookie banner rejection clears Zen Glance and Split View panes cleanly." -> "Zen asks to access all sites. Allow it: that is how it clicks Reject on cookie banners, even in Split View."  
  Iteration: R1 approved: explains why the permission is needed; keeps Split View.
- **setup__zen-browser-privacy-tabs-AT5** (final, R1): "activate your Pro key before day 7, shared with Arc/Chrome/Edge/Safari up to 5 devices" -> "one Pro key covers 5 devices across Chrome, Edge, Brave, Opera and Firefox"  
  Iteration: R1 approved: removed false Safari and the not-live Arc from the device list; lists the five live browsers.
- **setup__zen-browser-privacy-tabs-AT6** (final, R1): "SWEEPR Deepblock’s Shadow-DOM CMP handler triggers “Reject All” programmatically and unlocks body scroll without leaving giant grey overlays—and your 5-device Pro key transfers directly from Chrome/Arc with zero extra cost." -> "Sweepr DeepBlock finds Reject All and clicks it, then lets the page scroll. Your Pro key from Chrome or Arc works here too."  
  Iteration: R1 approved: Shadow-DOM jargon and em-dash cut; keeps the Chrome/Arc-to-Zen key fact.
- **setup__zen-browser-privacy-tabs-AT7** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Zen ships no ad blocker, so nothing to turn off first. Run the 8-point test lab after you install."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__zen-browser-privacy-tabs-AT8** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "Moving from Arc to Zen? Bring the same licence"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__zen-browser-privacy-tabs-AT9** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Zen from Firefox Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__zen-browser-privacy-tabs-AT10** (final, R2): "Install in 1 click with no credit card needed." -> "Add it from Firefox Add-ons. No card for 7 days."  
  Iteration: R1 fixed store grammar and the 'AMO' jargon; R2 approved.
- **setup__zen-browser-privacy-tabs-AT11** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for Zen and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__zen-browser-privacy-tabs-AT12** (final, R2): "14-Day Money-Back Guarantee" -> "Subline: "Zen runs on desktop only". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off subline; R2 approved (measured fit at 390px beside 'Copy install link'). New button is a proposal under CRM-install-param.
