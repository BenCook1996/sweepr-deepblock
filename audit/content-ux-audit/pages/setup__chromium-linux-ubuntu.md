# /setup/chromium-linux-ubuntu audit

- URL: `/setup/chromium-linux-ubuntu`
- File: `website/setup/chromium-linux-ubuntu.html`
- Grade: **C**
- Pillars: A C, B D, C C, D D, E C

**Rationale.** Specific and mostly right (no native host, Snap/Flatpak/Pi coverage, a working offline ZIP path), but absolute claims ("100% inside the browser sandbox", "never block it", CPU savings on SBCs) have no evidence, the offline link goes to /download instead of the ZIP, and the page never warns that unpacked installs do not auto-update. FKGL 11.27.

**Summary.** Good distro coverage with absolute claims that need a test to back them and a missing update warning for the offline path.

## AI tells and rewrites (draft, round 1)

### setup__chromium-linux-ubuntu-AT1 · Em-dash
- Location: `website/setup/chromium-linux-ubuntu.html:174` (hero subhead p)
- Before: "Ubuntu Snap, Flatpak, Fedora RPM, Arch/CachyOS, and Raspberry Pi OS Chromium builds all run standard Manifest V3 extensions inside Chromium’s sandbox—requiring zero root permissions or native messaging hosts."
- Draft: "Snap, Flatpak, Fedora, Arch and Raspberry Pi OS Chromium all run Sweepr DeepBlock. It needs no root and no helper app."
- Status: draft

### setup__chromium-linux-ubuntu-AT2 · Hype adjective
- Location: `website/setup/chromium-linux-ubuntu.html:184` (Direct Answer paragraph)
- Before: "Yes—100% inside the browser sandbox. Because SWEEPR Deepblock v1.4.1 uses zero native messaging binaries (com.* host executables), AppArmor profiles on Ubuntu Snap Chromium and Flatpak permissions on Fedora/SteamOS never block it."
- Draft: "Yes. It has no helper program outside the browser, so Snap and Flatpak limits do not get in its way."
- Status: draft

### setup__chromium-linux-ubuntu-AT3 · Feature-not-outcome
- Location: `website/setup/chromium-linux-ubuntu.html:197` (architecture paragraph)
- Before: "Static DNR filtering runs before third-party ad JavaScript compiles, reducing CPU spikes on mobile and SBC hardware."
- Draft: "Ad scripts are blocked before they download, so a Raspberry Pi never has to run them."
- Status: draft

### setup__chromium-linux-ubuntu-AT4 · Filler
- Location: `website/setup/chromium-linux-ubuntu.html:189` (tips bullet 1)
- Before: "If your hardened Linux Chromium package disables Chrome Web Store endpoints, download our offline archive from /download and load it via chrome://extensions Developer Mode."
- Draft: "No Web Store in your build? Download the ZIP, unzip it, turn on Developer mode in chrome://extensions and click Load unpacked. It will not update itself."
- Status: draft

### setup__chromium-linux-ubuntu-AT5 · Filler
- Location: `website/setup/chromium-linux-ubuntu.html:223` (install step 2)
- Before: "Install SWEEPR Deepblock v1.4.1 from the Chrome Web Store (or extract the offline .zip from /download and click Load unpacked in chrome://extensions Developer Mode if store access is stripped)."
- Draft: "Install Sweepr DeepBlock from the Chrome Web Store. No store? Use the offline ZIP below."
- Status: draft

### setup__chromium-linux-ubuntu-AT6 · Swap Test fail · Swap Test fail
- Location: `website/setup/chromium-linux-ubuntu.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Linux Chromium: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__chromium-linux-ubuntu-AT7 · Swap Test fail · Swap Test fail
- Location: `website/setup/chromium-linux-ubuntu.html:249` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Linux Chromium and 4 more devices"
- Status: draft

### setup__chromium-linux-ubuntu-AT8 · Feature-not-outcome
- Location: `website/setup/chromium-linux-ubuntu.html:250` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__chromium-linux-ubuntu-AT9 · Filler · Swap Test fail
- Location: `website/setup/chromium-linux-ubuntu.html:290` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Chrome Web Store. The 7-day trial needs no card."
- Status: draft

### setup__chromium-linux-ubuntu-AT10 · Hedged/neutral · Swap Test fail
- Location: `website/setup/chromium-linux-ubuntu.html:295` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__chromium-linux-ubuntu-AT11 · Filler · Swap Test fail
- Location: `website/setup/chromium-linux-ubuntu.html:331` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Linux Chromium is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Photo or screenshot of Sweepr DeepBlock running in Chromium on a named Raspberry Pi model with htop visible, before/after loading one ad-heavy page (measured, dated).
- SHA-256 of the offline ZIP printed next to the link.
- Annotated screenshot of the real Chrome Web Store listing and its permission dialog on Linux Chromium (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Linux Chromium profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** Offline path (website/setup/chromium-linux-ubuntu.html:189, website/setup/chromium-linux-ubuntu.html:240) never says unpacked installs do not auto-update; the Ungoogled page does (website/setup/ungoogled-chromium-mv3.html:189). | No sentence on this page explains the permissions the Chrome Web Store prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add "Unpacked installs do not update themselves. Download the new ZIP when a new version ships." | Add above the install step: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/chromium-linux-ubuntu.html:221 start at y=2969px of 6372px on mobile 390 (3.5 screens down) and y=1761px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Linux Chromium in 3 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 11.27 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/chromium-linux-ubuntu.html:250 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/chromium-linux-ubuntu.html:250). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/chromium-linux-ubuntu.html:259), "Next Steps" (website/setup/chromium-linux-ubuntu.html:280). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/chromium-linux-ubuntu.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 2 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Information Scent · **status:** Needs Work · **evidence:** "offline archive from /download" (website/setup/chromium-linux-ubuntu.html:189) links to the general download page, not /download/sweepr-deepblock-extension.zip (website/download.html:200). | One tool, four names on this page: "8-point adblock test lab" (website/setup/chromium-linux-ubuntu.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Link the ZIP directly and show its SHA-256 beside it. | Use one label everywhere: "8-point test lab".
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Linux Chromium". The numbered steps start 3.5 mobile screens down (y=2969px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__chromium-linux-ubuntu.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Chrome Web Store →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/chromium-linux-ubuntu.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__chromium-linux-ubuntu.json mobile.tapUnder24=5, tapUnder44=2; samples ['/download 82x20', 'Chrome Web Store 145x20', '/download 82x20', 'Browser RAM Calculator 188x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Chrome Web Store listing. · **fix:** If detectedPlatform does not match Linux Chromium, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Chrome Web Store badge as the step-1 button.
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/chromium-linux-ubuntu.html:283) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Linux Chromium, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/chromium-linux-ubuntu.html:259), Next Steps, then an 18-link footer. Mobile doc height 6372px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Linux Chromium users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Chrome Web Store dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/chromium-linux-ubuntu.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (10 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__chromium-linux-ubuntu.json desktop.maxLineCh=91, longLinesOver90ch=10 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 5 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__chromium-linux-ubuntu.json mobile.tapSamples=['/download 82x20', 'Chrome Web Store 145x20', '/download 82x20', 'Browser RAM Calculator 188x20', 'Live Anti-Detection Test Lab 219x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__chromium-linux-ubuntu.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6372px tall on a 844px screen and the install steps sit at y=2969px. · **evidence:** headless Chrome 390x844 measurement; render/setup__chromium-linux-ubuntu.json mobile.docHeightPx=6372 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Linux Chromium extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/chromium-linux-ubuntu.html:333 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/chromium-linux-ubuntu.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/chromium-linux-ubuntu.html:294, website/setup/chromium-linux-ubuntu.html:295 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Adoption · **issue:** Offline users get no update path. · **evidence:** website/setup/chromium-linux-ubuntu.html:240 · **fix:** Offer the release notes link (once /releases clears the prune gate) or the GitHub/feed URL already used for v1.4.1 parity.
- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.5 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=2969px (mobile), y=1761px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/chromium-linux-ubuntu.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Linux Chromium version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/chromium-linux-ubuntu.html:36 JSON-LD dateModified vs website/setup/chromium-linux-ubuntu.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/chromium-linux-ubuntu.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- "(com.* host executables)" parenthetical (website/setup/chromium-linux-ubuntu.html:184): jargon that does not help install.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/chromium-linux-ubuntu.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/chromium-linux-ubuntu.html:250): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/chromium-linux-ubuntu.html:259): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Linux Chromium-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__chromium-linux-ubuntu · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Move the Linux Chromium install steps into the first screen** (website/setup/chromium-linux-ubuntu.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/chromium-linux-ubuntu.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Direct ZIP link with checksum and update warning** (website/setup/chromium-linux-ubuntu.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact Med): href="/download/sweepr-deepblock-extension.zip" with SHA-256 text and the no-auto-update line.
- **P1 · Add a permission explainer above the store button** (website/setup/chromium-linux-ubuntu.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/chromium-linux-ubuntu.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/chromium-linux-ubuntu.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Linux Chromium add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__chromium-linux-ubuntu-AT1** (final, R2): "Ubuntu Snap, Flatpak, Fedora RPM, Arch/CachyOS, and Raspberry Pi OS Chromium builds all run standard Manifest V3 extensions inside Chromium’s sandbox—requiring zero root permissions or native messaging hosts." -> "Sweepr DeepBlock is a standard Manifest V3 extension, so Snap, Flatpak, Fedora, Arch and Raspberry Pi OS Chromium can all install it. It needs no root and no helper app."  
  Iteration: R1 swapped an untested 'all run' claim for the MV3 mechanism; R2 approved.
- **setup__chromium-linux-ubuntu-AT2** (final, R1): "Yes—100% inside the browser sandbox. Because SWEEPR Deepblock v1.4.1 uses zero native messaging binaries (com.* host executables), AppArmor profiles on Ubuntu Snap Chromium and Flatpak permissions on Fedora/SteamOS never block it." -> "Yes. It has no helper program outside the browser, so Snap and Flatpak limits do not get in its way."  
  Iteration: R1 approved: em-dash, '100%' and 'com.* host executables' jargon cut; keeps the Snap/Flatpak fact Linux users ask about.
- **setup__chromium-linux-ubuntu-AT3** (final, R1): "Static DNR filtering runs before third-party ad JavaScript compiles, reducing CPU spikes on mobile and SBC hardware." -> "Ad scripts are blocked before they download, so a Raspberry Pi never has to run them."  
  Iteration: R1 approved: 'before third-party ad JavaScript compiles' made plain and tied to the Raspberry Pi, a Linux-specific case.
- **setup__chromium-linux-ubuntu-AT4** (final, R1): "If your hardened Linux Chromium package disables Chrome Web Store endpoints, download our offline archive from /download and load it via chrome://extensions Developer Mode." -> "No Web Store in your build? Download the ZIP, unzip it, turn on Developer mode in chrome://extensions and click Load unpacked. It will not update itself."  
  Iteration: R1 approved: exact chrome://extensions path, button name and the honest 'will not update itself' warning.
- **setup__chromium-linux-ubuntu-AT5** (final, R2): "Install SWEEPR Deepblock v1.4.1 from the Chrome Web Store (or extract the offline .zip from /download and click Load unpacked in chrome://extensions Developer Mode if store access is stripped)." -> "Install Sweepr DeepBlock from the Chrome Web Store. No store in your build? Use the offline ZIP from the download page."  
  Iteration: R1 fixed 'below' (the ZIP tip sits above); R2 approved.
- **setup__chromium-linux-ubuntu-AT6** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Snap and Flatpak Chromium run it with no root. Run the 8-point test lab to check your build."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__chromium-linux-ubuntu-AT7** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "Snap, Flatpak or ZIP: one licence, 5 devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__chromium-linux-ubuntu-AT8** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Chromium from the Chrome Web Store, or load the offline ZIP, and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__chromium-linux-ubuntu-AT9** (final, R2): "Install in 1 click with no credit card needed." -> "Add it from the Chrome Web Store or the offline ZIP. No card for 7 days."  
  Iteration: R1 added the ZIP route for builds with no store; R2 approved.
- **setup__chromium-linux-ubuntu-AT10** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for this Linux box and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__chromium-linux-ubuntu-AT11** (final, R2): "14-Day Money-Back Guarantee" -> "Subline: "Open this on your Linux PC". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off subline; R2 approved (measured fit at 390px beside 'Copy install link'). New button is a proposal under CRM-install-param.
