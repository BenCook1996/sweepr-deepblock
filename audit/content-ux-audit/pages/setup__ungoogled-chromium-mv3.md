# /setup/ungoogled-chromium-mv3 audit

- URL: `/setup/ungoogled-chromium-mv3`
- File: `website/setup/ungoogled-chromium-mv3.html`
- Grade: **C**
- Pillars: A B, B C, C C, D D, E C

**Rationale.** The most technically real page: CRX_REQUIRED_PROOF_MISSING fix, the extension-mime-request-handling flag, and a plain note that licence checks use a 7-day offline grace (matches background.js:33). Loses marks because the hero "Download Offline Extension (.zip)" goes to /download not the ZIP, "auditable" has no checksum or source link, and "Zero Google Telemetry" hides that the extension does call sweeprdeepblock.com. FKGL 12.5.

**Summary.** Real expertise for a niche audience; fix the ZIP link and say plainly what network calls remain.

## AI tells and rewrites (draft, round 1)

### setup__ungoogled-chromium-mv3-AT1 · Hype adjective
- Location: `website/setup/ungoogled-chromium-mv3.html:174` (hero subhead p)
- Before: "Install SWEEPR Deepblock v1.4.1 using either our auditable offline .zip or the community NeverDecaf chromium-web-store bridge."
- Draft: "Install Sweepr DeepBlock v1.4.1 from the offline ZIP, or through the chromium-web-store helper."
- Status: draft

### setup__ungoogled-chromium-mv3-AT2 · Filler
- Location: `website/setup/ungoogled-chromium-mv3.html:184` (Direct Answer paragraph)
- Before: "You have two clean community-standard workflows for SWEEPR Deepblock v1.4.1 (Chromium 116+):"
- Draft: "There are two ways to install it (Chromium 116 or newer):"
- Status: draft

### setup__ungoogled-chromium-mv3-AT3 · Hedged/neutral
- Location: `website/setup/ungoogled-chromium-mv3.html:195` (architecture badge)
- Before: "Zero Google Telemetry"
- Draft: "No Google servers"
- Status: draft

### setup__ungoogled-chromium-mv3-AT4 · Hedged/neutral · Swap Test fail
- Location: `website/setup/ungoogled-chromium-mv3.html:188` (callout h2)
- Before: "Honest Trade-Offs: CRX Proof Errors, Updates & Pro Key Activation"
- Draft: "Install errors, updates and licence checks"
- Status: draft

### setup__ungoogled-chromium-mv3-AT5 · Feature-not-outcome
- Location: `website/setup/ungoogled-chromium-mv3.html:197` (architecture paragraph)
- Before: "executes 36,019 static C++ declarativeNetRequest rules (20,000 ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 229-parameter URL stripper)"
- Draft: "runs the same 36,019 block rules as the store version"
- Status: draft

### setup__ungoogled-chromium-mv3-AT6 · Swap Test fail · Swap Test fail
- Location: `website/setup/ungoogled-chromium-mv3.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Ungoogled Chromium: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__ungoogled-chromium-mv3-AT7 · Swap Test fail · Swap Test fail
- Location: `website/setup/ungoogled-chromium-mv3.html:248` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Ungoogled Chromium and 4 more devices"
- Status: draft

### setup__ungoogled-chromium-mv3-AT8 · Feature-not-outcome
- Location: `website/setup/ungoogled-chromium-mv3.html:249` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__ungoogled-chromium-mv3-AT9 · Filler · Swap Test fail
- Location: `website/setup/ungoogled-chromium-mv3.html:289` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the offline ZIP. The 7-day trial needs no card."
- Status: draft

### setup__ungoogled-chromium-mv3-AT10 · Hedged/neutral · Swap Test fail
- Location: `website/setup/ungoogled-chromium-mv3.html:294` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__ungoogled-chromium-mv3-AT11 · Filler · Swap Test fail
- Location: `website/setup/ungoogled-chromium-mv3.html:330` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Ungoogled Chromium is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- SHA-256 of the ZIP and a link to the matching source tag, so "auditable" is true.
- Screenshot of chrome://flags/#extension-mime-request-handling set to "Always prompt for install".
- Annotated screenshot of the real offline ZIP listing and its permission dialog on Ungoogled Chromium (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Ungoogled Chromium profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Prioritize Action-Oriented Labels · **status:** Fail · **evidence:** Hero button "Download Offline Extension (.zip) →" (website/setup/ungoogled-chromium-mv3.html:176) links /download, not /download/sweepr-deepblock-extension.zip. · **fix:** href="/download/sweepr-deepblock-extension.zip" download, label "Download the ZIP (v1.4.1)".
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/ungoogled-chromium-mv3.html:220 start at y=3145px of 6802px on mobile 390 (3.7 screens down) and y=1826px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Ungoogled Chromium in 2 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 12.5 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/ungoogled-chromium-mv3.html:249 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the offline ZIP prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Chromium will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/ungoogled-chromium-mv3.html:249). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/ungoogled-chromium-mv3.html:258), "Next Steps" (website/setup/ungoogled-chromium-mv3.html:279). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/ungoogled-chromium-mv3.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 2 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Information Scent · **status:** Fail · **evidence:** Same hero link: label promises a file, target is a page. | One tool, four names on this page: "8-point adblock test lab" (website/setup/ungoogled-chromium-mv3.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** As above. | Use one label everywhere: "8-point test lab".
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Ungoogled Chromium". The numbered steps start 3.7 mobile screens down (y=3145px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__ungoogled-chromium-mv3.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Download Offline Extension (.zip) →', 'Verify in Live Test Lab', 'Install Now']. Hero row website/setup/ungoogled-chromium-mv3.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__ungoogled-chromium-mv3.json mobile.tapUnder24=1, tapUnder44=2; samples ['/download 82x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the offline ZIP listing. · **fix:** If detectedPlatform does not match Ungoogled Chromium, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official offline ZIP badge as the step-1 button.
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/ungoogled-chromium-mv3.html:282) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Ungoogled Chromium, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/ungoogled-chromium-mv3.html:258), Next Steps, then an 18-link footer. Mobile doc height 6802px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Ungoogled Chromium users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the offline ZIP dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/ungoogled-chromium-mv3.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (12 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__ungoogled-chromium-mv3.json desktop.maxLineCh=91, longLinesOver90ch=12 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 1 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__ungoogled-chromium-mv3.json mobile.tapSamples=['/download 82x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__ungoogled-chromium-mv3.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6802px tall on a 844px screen and the install steps sit at y=3145px. · **evidence:** headless Chrome 390x844 measurement; render/setup__ungoogled-chromium-mv3.json mobile.docHeightPx=6802 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Ungoogled Chromium extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/ungoogled-chromium-mv3.html:332 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** "Zero Google Telemetry" is true for Google but the extension calls sweeprdeepblock.com (trial start, licence check, /api/telemetry). This audience will notice. · **evidence:** website/setup/ungoogled-chromium-mv3.html:195; extension/background.js:11-12, :679 · **fix:** Add: "No Google servers. The extension contacts sweeprdeepblock.com to start the trial, check your licence and count installs."
- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/ungoogled-chromium-mv3.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/ungoogled-chromium-mv3.html:293, website/setup/ungoogled-chromium-mv3.html:294 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Retention/Renewal · **issue:** Manual updates with no way to hear about a new version. · **evidence:** website/setup/ungoogled-chromium-mv3.html:189 · **fix:** Offer a release notes link or feed next to the ZIP (do not add /releases to the sitemap before the prune gate).
- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.7 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3145px (mobile), y=1826px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/ungoogled-chromium-mv3.html:220 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Ungoogled Chromium version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/ungoogled-chromium-mv3.html:36 JSON-LD dateModified vs website/setup/ungoogled-chromium-mv3.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/ungoogled-chromium-mv3.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Breakdown list in the architecture paragraph (website/setup/ungoogled-chromium-mv3.html:197): repeated in the CTA block.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/ungoogled-chromium-mv3.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/ungoogled-chromium-mv3.html:249): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/ungoogled-chromium-mv3.html:258): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CRM-install-param · **proposedChange:** Hero link from /download to /download/sweepr-deepblock-extension.zip (direct file). · **why:** Label promises a file. Check whether install attribution relies on /download page view; nav.js:512-517 still counts href.startsWith("/download").
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Ungoogled Chromium-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__ungoogled-chromium-mv3 · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Point the ZIP button at the ZIP and add a SHA-256** (website/setup/ungoogled-chromium-mv3.html; pillar B; Prioritize Action-Oriented Labels; effort Low; impact High): href="/download/sweepr-deepblock-extension.zip", show checksum beneath (tribunal CRM-install-param).
- **P0 · Move the Ungoogled Chromium install steps into the first screen** (website/setup/ungoogled-chromium-mv3.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/ungoogled-chromium-mv3.html:220) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/ungoogled-chromium-mv3.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Chromium will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/ungoogled-chromium-mv3.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/ungoogled-chromium-mv3.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Ungoogled Chromium add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__ungoogled-chromium-mv3-AT1** (final, R2): "Install SWEEPR Deepblock v1.4.1 using either our auditable offline .zip or the community NeverDecaf chromium-web-store bridge." -> "Install Sweepr DeepBlock v1.4.1 from the offline ZIP, or through chromium-web-store, an add-on that lets Ungoogled Chromium use the Chrome Web Store."  
  Iteration: R1 explained what chromium-web-store is; R2 approved.
- **setup__ungoogled-chromium-mv3-AT2** (final, R1): "You have two clean community-standard workflows for SWEEPR Deepblock v1.4.1 (Chromium 116+):" -> "There are two ways to install it (Chromium 116 or newer):"  
  Iteration: R1 approved: 'clean community-standard workflows' fluff cut.
- **setup__ungoogled-chromium-mv3-AT3** (final, R2): "Zero Google Telemetry" -> "ZIP route: no Google store"  
  Iteration: R1 caught the false 'No Google servers'; R2 approved scoped to the ZIP route.
- **setup__ungoogled-chromium-mv3-AT4** (final, R1): "Honest Trade-Offs: CRX Proof Errors, Updates & Pro Key Activation" -> "Install errors, updates and licence checks"  
  Iteration: R1 approved: 'Honest Trade-Offs' and 'CRX Proof' jargon cut.
- **setup__ungoogled-chromium-mv3-AT5** (final, R1): "executes 36,019 static C++ declarativeNetRequest rules (20,000 ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 229-parameter URL stripper)" -> "runs the same 36,019 block rules as the store version"  
  Iteration: R1 approved: 'static C++' jargon cut; keeps 36,019 and the same-as-store fact.
- **setup__ungoogled-chromium-mv3-AT6** (final, R3): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "No built-in Chrome Web Store: load the ZIP, then run the 8-point test lab."  
  Iteration: R1 made the status line browser-specific; R2 fixed the clash with AT1 ('built-in' store); R3 approved.
- **setup__ungoogled-chromium-mv3-AT7** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "ZIP or chromium-web-store: one licence, 5 devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__ungoogled-chromium-mv3-AT8** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Load the offline ZIP in Ungoogled Chromium and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__ungoogled-chromium-mv3-AT9** (final, R2): "Install in 1 click with no credit card needed." -> "Download the ZIP and click Load unpacked in chrome://extensions. No card for 7 days."  
  Iteration: R1 fixed 'add from a ZIP' with the Load unpacked path; R2 approved.
- **setup__ungoogled-chromium-mv3-AT10** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for this browser and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__ungoogled-chromium-mv3-AT11** (final, R2): "14-Day Money-Back Guarantee" -> "Subline: "Load the ZIP on your computer". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off subline; R2 approved (measured fit at 390px beside 'Copy install link'). New button is a proposal under CRM-install-param.
