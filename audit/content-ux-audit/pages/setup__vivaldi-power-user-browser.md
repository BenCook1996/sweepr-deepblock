# /setup/vivaldi-power-user-browser audit

- URL: `/setup/vivaldi-power-user-browser`
- File: `website/setup/vivaldi-power-user-browser.html`
- Grade: **C**
- Pillars: A C, B C, C C, D D, E C

**Rationale.** Concrete settings paths (vivaldi://settings/privacy, Manage Sources) and a sensible cookie-reset step, zero em-dashes. But the central claim that Vivaldi "enables Allow ads from our partners (support Vivaldi) by default" is unsourced and I could not match it to Vivaldi's documented blocker options; Vivaldi's partner content is Speed Dial bookmarks. If wrong, the title, H1 and meta are built on it. FKGL 11.3.

**Summary.** Useful steps wrapped around an unverified claim about Vivaldi that the page's SEO depends on.

## AI tells and rewrites (draft, round 1)

### setup__vivaldi-power-user-browser-AT1 · Hedged/neutral
- Location: `website/setup/vivaldi-power-user-browser.html:174` (hero subhead p)
- Before: "Vivaldi’s native blocker allows partner ads out of the box and frequently triggers YouTube’s adblock wall."
- Draft: "If YouTube blocks playback in Vivaldi, turn Vivaldi's own blocker off and let one blocker run. (Back the partner-ads claim with a screenshot or drop it.)"
- Status: draft

### setup__vivaldi-power-user-browser-AT2 · Hedged/neutral
- Location: `website/setup/vivaldi-power-user-browser.html:184` (Direct Answer paragraph)
- Before: "Vivaldi’s native blocker (based on ABP filter syntax) enables “Allow ads from our partners (support Vivaldi)” by default and is frequently detected by YouTube’s anti-adblock checks."
- Draft: "Two blockers at once can set off YouTube's warning. Use one."
- Status: draft

### setup__vivaldi-power-user-browser-AT3 · Filler · Swap Test fail
- Location: `website/setup/vivaldi-power-user-browser.html:197` (architecture paragraph)
- Before: "Power users keep dozens of tabs across Vivaldi Workspaces and Tab Stacks."
- Draft: "If you keep Workspaces full of Tab Stacks, idle tabs still use memory."
- Status: draft

### setup__vivaldi-power-user-browser-AT4 · Hype adjective
- Location: `website/setup/vivaldi-power-user-browser.html:188` (callout h2)
- Before: "Two Hidden Vivaldi Gotchas (Partner Ads & Cached YouTube Tokens)"
- Draft: "Two things to fix in Vivaldi first"
- Status: draft

### setup__vivaldi-power-user-browser-AT5 · Hedged/neutral
- Location: `website/setup/vivaldi-power-user-browser.html:233` (FAQ 1 answer)
- Before: "Vivaldi enables “Allow ads from our partners (support Vivaldi)” inside Tracker and Ad Blocking → Manage Sources out of the box."
- Draft: "(add a dated Vivaldi screenshot of this setting, or delete this FAQ)"
- Status: draft

### setup__vivaldi-power-user-browser-AT6 · Swap Test fail · Swap Test fail
- Location: `website/setup/vivaldi-power-user-browser.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Vivaldi: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__vivaldi-power-user-browser-AT7 · Swap Test fail · Swap Test fail
- Location: `website/setup/vivaldi-power-user-browser.html:249` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Vivaldi and 4 more devices"
- Status: draft

### setup__vivaldi-power-user-browser-AT8 · Feature-not-outcome
- Location: `website/setup/vivaldi-power-user-browser.html:250` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__vivaldi-power-user-browser-AT9 · Filler · Swap Test fail
- Location: `website/setup/vivaldi-power-user-browser.html:290` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Chrome Web Store. The 7-day trial needs no card."
- Status: draft

### setup__vivaldi-power-user-browser-AT10 · Hedged/neutral · Swap Test fail
- Location: `website/setup/vivaldi-power-user-browser.html:295` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__vivaldi-power-user-browser-AT11 · Filler · Swap Test fail
- Location: `website/setup/vivaldi-power-user-browser.html:331` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Vivaldi is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Dated screenshot of vivaldi://settings/privacy, Tracker and Ad Blocking, on a fresh profile with version number.
- Annotated screenshot of the real Chrome Web Store listing and its permission dialog on Vivaldi (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Vivaldi profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/vivaldi-power-user-browser.html:221 start at y=3065px of 6545px on mobile 390 (3.6 screens down) and y=1812px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Vivaldi in 3 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 11.3 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/vivaldi-power-user-browser.html:250 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Chrome Web Store prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/vivaldi-power-user-browser.html:250). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/vivaldi-power-user-browser.html:259), "Next Steps" (website/setup/vivaldi-power-user-browser.html:280). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/vivaldi-power-user-browser.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 0 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Cognitive Bias · **status:** Needs Work · **evidence:** website/setup/vivaldi-power-user-browser.html:184 frames a competitor feature negatively with no source. · **fix:** Screenshot of the setting on a fresh Vivaldi install with version and date, or remove.
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Vivaldi". The numbered steps start 3.6 mobile screens down (y=3065px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__vivaldi-power-user-browser.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Chrome Web Store →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/vivaldi-power-user-browser.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__vivaldi-power-user-browser.json mobile.tapUnder24=2, tapUnder44=2; samples ['Chrome Web Store 145x20', 'Vivaldi RAM tuning 147x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Chrome Web Store listing. · **fix:** If detectedPlatform does not match Vivaldi, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Chrome Web Store badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/vivaldi-power-user-browser.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/vivaldi-power-user-browser.html:283) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Vivaldi, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/vivaldi-power-user-browser.html:259), Next Steps, then an 18-link footer. Mobile doc height 6545px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Vivaldi users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Chrome Web Store dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/vivaldi-power-user-browser.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (10 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__vivaldi-power-user-browser.json desktop.maxLineCh=91, longLinesOver90ch=10 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 2 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__vivaldi-power-user-browser.json mobile.tapSamples=['Chrome Web Store 145x20', 'Vivaldi RAM tuning 147x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__vivaldi-power-user-browser.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6545px tall on a 844px screen and the install steps sit at y=3065px. · **evidence:** headless Chrome 390x844 measurement; render/setup__vivaldi-power-user-browser.json mobile.docHeightPx=6545 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Vivaldi extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/vivaldi-power-user-browser.html:333 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/vivaldi-power-user-browser.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/vivaldi-power-user-browser.html:294, website/setup/vivaldi-power-user-browser.html:295 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.6 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3065px (mobile), y=1812px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/vivaldi-power-user-browser.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Vivaldi version. A person replies, not a bot."

## Technical SEO

- **issue:** Title, H1 and meta all lead on "Disable Partner Ads"; if the setting does not exist as described, the page ranks on a false premise. · **evidence:** website/setup/vivaldi-power-user-browser.html:7, :15, website/setup/vivaldi-power-user-browser.html:173 · **fix:** Verify; if wrong, retitle around "Fix YouTube detection in Vivaldi" (registry SEO-setup__vivaldi-power-user-browser).
- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/vivaldi-power-user-browser.html:36 JSON-LD dateModified vs website/setup/vivaldi-power-user-browser.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/vivaldi-power-user-browser.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- FAQ 1 "Why does Vivaldi let some search and partner ads through by default?" (website/setup/vivaldi-power-user-browser.html:232) unless the setting is proven.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/vivaldi-power-user-browser.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/vivaldi-power-user-browser.html:250): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/vivaldi-power-user-browser.html:259): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** SEO-setup__vivaldi-power-user-browser · **proposedChange:** If unverified, change title/H1/meta from "Disable Partner Ads" to "Fix YouTube Detection". · **why:** Unsourced competitor claim in the ranking keywords.
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Vivaldi-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__vivaldi-power-user-browser · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Move the Vivaldi install steps into the first screen** (website/setup/vivaldi-power-user-browser.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/vivaldi-power-user-browser.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Verify the Vivaldi partner-ads claim** (website/setup/vivaldi-power-user-browser.html; pillar A; Cognitive Bias; effort Low; impact Med): Fresh Vivaldi install, screenshot Manage Sources; keep or delete copy accordingly (tribunal if title changes).
- **P1 · Add a permission explainer above the store button** (website/setup/vivaldi-power-user-browser.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/vivaldi-power-user-browser.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/vivaldi-power-user-browser.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Vivaldi add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__vivaldi-power-user-browser-AT1** (final, R2): "Vivaldi’s native blocker allows partner ads out of the box and frequently triggers YouTube’s adblock wall." -> "If YouTube blocks playback in Vivaldi, turn off Vivaldi's own blocker in Settings > Privacy and Security > Tracker and Ad Blocking, and run one blocker."  
  Iteration: R1 removed an editor note and added the Vivaldi settings path; R2 approved.
- **setup__vivaldi-power-user-browser-AT2** (final, R2): "Vivaldi’s native blocker (based on ABP filter syntax) enables “Allow ads from our partners (support Vivaldi)” by default and is frequently detected by YouTube’s anti-adblock checks." -> "Vivaldi has its own tracker and ad blocker. If you add Sweepr DeepBlock, click the shield in the address bar on youtube.com and pick No Blocking."  
  Iteration: R1 caught a browser-swappable line; R2 approved with the address-bar shield step.
- **setup__vivaldi-power-user-browser-AT3** (final, R2): "Power users keep dozens of tabs across Vivaldi Workspaces and Tab Stacks." -> "Vivaldi can hibernate a Tab Stack when you right-click it. Sweepr DeepBlock does it for you after 10 idle minutes."  
  Iteration: R1 credited Vivaldi's own hibernate before selling the 10-minute timer; R2 approved.
- **setup__vivaldi-power-user-browser-AT4** (final, R2): "Two Hidden Vivaldi Gotchas (Partner Ads & Cached YouTube Tokens)" -> "Two Vivaldi settings to check first: its own blocker and YouTube cookies"  
  Iteration: R1 asked for the two fixes to be named; R2 approved (now matches the deleted partner-ads FAQ).
- **setup__vivaldi-power-user-browser-AT5** (final, R2): "Vivaldi enables “Allow ads from our partners (support Vivaldi)” inside Tracker and Ad Blocking → Manage Sources out of the box." -> "[DELETE] There is no dated proof that Vivaldi turns partner ads on by default; delete this FAQ unless a dated screenshot of a fresh install is added (logged in proofOfWork)."  
  Iteration: R1 forced a choice on unproven partner-ads default; R2 approved deleting it.
- **setup__vivaldi-power-user-browser-AT6** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Set Vivaldi's own blocker to No Blocking on youtube.com, then run the 8-point test lab."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__vivaldi-power-user-browser-AT7** (final, R3): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "Idle tabs in your Tab Stacks sleep: one licence, 5 devices"  
  Iteration: R1 caught a browser-swappable h2; R2 rejected the Chrome Web Store version that also fits Arc and Brave; R3 approved the Vivaldi Tab Stacks fact.
- **setup__vivaldi-power-user-browser-AT8** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Vivaldi from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__vivaldi-power-user-browser-AT9** (final, R1): "Install in 1 click with no credit card needed." -> "Add it from the Chrome Web Store. The 7-day trial needs no card."  
  Iteration: R1 approved: vague '1 click' claim replaced with Vivaldi's real store (Chrome Web Store); no-card trial kept.
- **setup__vivaldi-power-user-browser-AT10** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for Vivaldi and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__vivaldi-power-user-browser-AT11** (final, R3): "14-Day Money-Back Guarantee" -> "Subline: "Vivaldi Android: no add-ons". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off 'desktop browser' subline; R2 caught truncation beside 'Copy install link' (Playwright, 390px); R3 approved, fits within the 171px subline. Copy-link button is a proposal (CRM-install-param).
