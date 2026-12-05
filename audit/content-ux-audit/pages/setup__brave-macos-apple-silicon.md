# /setup/brave-macos-apple-silicon audit

- URL: `/setup/brave-macos-apple-silicon`
- File: `website/setup/brave-macos-apple-silicon.html`
- Grade: **F**
- Pillars: A D, B D, C C, D D, E F

**Rationale.** Protected ranking winner, audited in full. An inline script (lines 168-181) rewrites the status card to "Verified Working as of <today> / <visitor browser> v<N>" on every load, so the claim is always true by construction (headless Chrome rendered "Verified Working as of 4 Dec 2026 / Chrome v158"). The page says v1.4.0 ten times against canonical v1.4.1, claims "form-dirty" tab protection that the code does not have (background.js:2549), and gives two different Shields settings. [Verifier: lowered from D because it carries the same date-forging status script (lines 168-181) that makes the investing-tradingview winner F, plus contradictory version facts on the page (v1.4.0 x10 against v1.4.1 in the status card) and a false "form-dirty" safety claim; contradictory facts and fabricated freshness meet the F definition, matching 1337x and investing]

**Summary.** Ranks well, but its freshness badge is generated from the visitor's own clock and browser, and three product facts are wrong.

## AI tells and rewrites (draft, round 1)

### setup__brave-macos-apple-silicon-AT1 · Filler · Swap Test fail
- Location: `website/setup/brave-macos-apple-silicon.html:163` (#glueVerifiedText (static fallback, rewritten by script at lines 168-181))
- Before: "Verified Working as of Dec 2026 / Chrome v131"
- Draft: "Last tested by me on Brave for Mac, v1.4.1: <real test date>"
- Status: draft

### setup__brave-macos-apple-silicon-AT2 · Filler
- Location: `website/setup/brave-macos-apple-silicon.html:164` (status card pill)
- Before: "v1.4.0 Live"
- Draft: "v1.4.1 live"
- Status: draft

### setup__brave-macos-apple-silicon-AT3 · Feature-not-outcome
- Location: `website/setup/brave-macos-apple-silicon.html:188` (hero subhead p)
- Before: "Brave runs natively on Apple Silicon ARM64 Macs with built-in Rust Shields. Learn how to avoid YouTube double-blocker conflicts and sleep background tabs cleanly on 8 GB / 16 GB unified memory MacBooks."
- Draft: "Brave on an M1 to M4 Mac already blocks most ads. Here is how to add Sweepr DeepBlock without breaking YouTube, and how to sleep idle tabs on an 8 GB MacBook."
- Status: draft

### setup__brave-macos-apple-silicon-AT4 · Hedged/neutral
- Location: `website/setup/brave-macos-apple-silicon.html:198` (Direct Answer paragraph)
- Before: "Because r/brave_browser confirms stacking two active blockers triggers YouTube playback errors, either use Brave Shields alone, or set Brave Shields to Allow all trackers & ads on sites managed by SWEEPR Deepblock v1.4.0"
- Draft: "Two blockers on YouTube often trigger its warning. So use Shields alone, or set Shields to Standard and turn them off on YouTube, and let Sweepr DeepBlock v1.4.1 handle it."
- Status: draft

### setup__brave-macos-apple-silicon-AT5 · Filler
- Location: `website/setup/brave-macos-apple-silicon.html:203` (tips bullet 2)
- Before: "SWEEPR’s 10-minute chrome.tabs.discard hibernation (MacCtrl+Shift+Z)"
- Draft: "Sweepr DeepBlock tab sleep after 10 idle minutes (Control+Shift+Z on a Mac)"
- Status: draft

### setup__brave-macos-apple-silicon-AT6 · Feature-not-outcome
- Location: `website/setup/brave-macos-apple-silicon.html:211` (architecture paragraph)
- Before: "SWEEPR Deepblock v1.4.0 contains pure HTML/CSS/JavaScript and static JSON declarativeNetRequest rules, with zero x86 binaries or Rosetta translation needed."
- Draft: "Sweepr DeepBlock v1.4.1 is plain JavaScript and JSON rules. There is nothing to translate with Rosetta, so it runs the same on every M-series Mac."
- Status: draft

### setup__brave-macos-apple-silicon-AT7 · Filler
- Location: `website/setup/brave-macos-apple-silicon.html:236` (install step 1)
- Before: "Open brave://version on your Mac and confirm the architecture reads arm64 (native Apple Silicon build, not x86_64 Rosetta)."
- Draft: "Optional: open brave://version and check it says arm64. If it says x86_64, reinstall Brave for Apple Silicon. The extension works either way."
- Status: draft

### setup__brave-macos-apple-silicon-AT8 · Feature-not-outcome
- Location: `website/setup/brave-macos-apple-silicon.html:256` (FAQ 3 answer)
- Before: "By calling chrome.tabs.discard on tabs idle for 10+ minutes (protecting pinned, active, audio, and form-dirty tabs), freeing unified RAM before macOS starts swapping to SSD."
- Draft: "Tabs you have not used for 10 minutes go to sleep. Pinned tabs, the tab you are on and tabs playing sound are skipped. Sleeping tabs give memory back to the Mac."
- Status: draft

### setup__brave-macos-apple-silicon-AT9 · Swap Test fail · Swap Test fail
- Location: `website/setup/brave-macos-apple-silicon.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Brave on Mac: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__brave-macos-apple-silicon-AT10 · Swap Test fail · Swap Test fail
- Location: `website/setup/brave-macos-apple-silicon.html:264` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Brave on Mac and 4 more devices"
- Status: draft

### setup__brave-macos-apple-silicon-AT11 · Feature-not-outcome
- Location: `website/setup/brave-macos-apple-silicon.html:265` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__brave-macos-apple-silicon-AT12 · Filler · Swap Test fail
- Location: `website/setup/brave-macos-apple-silicon.html:305` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Chrome Web Store. The 7-day trial needs no card."
- Status: draft

### setup__brave-macos-apple-silicon-AT13 · Hedged/neutral · Swap Test fail
- Location: `website/setup/brave-macos-apple-silicon.html:310` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__brave-macos-apple-silicon-AT14 · Filler · Swap Test fail
- Location: `website/setup/brave-macos-apple-silicon.html:346` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Brave on Mac is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Activity Monitor screenshot on a named 8 GB M-series MacBook: Brave memory with 30 tabs before and 10 minutes after tab sleep. Publish only measured numbers.
- Screenshot of Brave for Mac with Shields panel set to Standard and the Sweepr DeepBlock popup open on youtube.com.
- Annotated screenshot of the real Chrome Web Store listing and its permission dialog on Brave on Mac (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Brave on Mac profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Fail · **evidence:** Version says v1.4.0 at website/setup/brave-macos-apple-silicon.html:164 and 9 more places while the page JSON-LD (line 36) says softwareVersion 1.4.1. | Body says "SWEEPR Deepblock" while nav (website/setup/brave-macos-apple-silicon.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 0 em-dashes in main prose (countEmDashes). · **fix:** One version string, v1.4.1, from the build (registry conflict: protected body copy). | Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** Direct Answer website/setup/brave-macos-apple-silicon.html:198 says "Allow all trackers & ads"; step 3 website/setup/brave-macos-apple-silicon.html:238 says "Standard". A user cannot follow both. | No sentence on this page explains the permissions the Chrome Web Store prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Use one instruction: "Set Shields to Standard. On youtube.com, turn Shields off." | Add above the install step: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/brave-macos-apple-silicon.html:235 start at y=3028px of 6518px on mobile 390 (3.6 screens down) and y=1761px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Brave on Mac in 4 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 10.68 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/brave-macos-apple-silicon.html:265 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/brave-macos-apple-silicon.html:265). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/brave-macos-apple-silicon.html:274), "Next Steps" (website/setup/brave-macos-apple-silicon.html:295). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.

## UX laws (Fail / Needs Work only)

- **law:** Cognitive Bias · **status:** Fail · **evidence:** Lines 168-181: script sets #glueVerifiedText to "Verified Working as of " + today + " / " + visitor browser + version. Headless run printed "Verified Working as of 4 Dec 2026 / Chrome v158". Brave users see "Chrome" because Brave's UA has no Brave token. · **fix:** Delete the script; render a static date that only changes when you re-test.
- **law:** Error Prevention · **status:** Needs Work · **evidence:** Two conflicting Shields settings (website/setup/brave-macos-apple-silicon.html:198 vs website/setup/brave-macos-apple-silicon.html:238). · **fix:** Single setting, as above.
- **law:** Tesler's Law · **status:** Needs Work · **evidence:** Step 1 website/setup/brave-macos-apple-silicon.html:236 asks the user to check CPU architecture although the page itself says the extension has no binaries. · **fix:** Make it optional or delete it.
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Brave on Mac". The numbered steps start 3.6 mobile screens down (y=3028px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__brave-macos-apple-silicon.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Chrome Web Store →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/brave-macos-apple-silicon.html:190 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__brave-macos-apple-silicon.json mobile.tapUnder24=2, tapUnder44=2; samples ['Chrome Web Store 145x20', 'Browser RAM Calculator 188x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Chrome Web Store listing. · **fix:** If detectedPlatform does not match Brave on Mac, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Chrome Web Store badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/brave-macos-apple-silicon.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/brave-macos-apple-silicon.html:298) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Brave on Mac, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/brave-macos-apple-silicon.html:274), Next Steps, then an 18-link footer. Mobile doc height 6518px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Brave on Mac users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Chrome Web Store dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/brave-macos-apple-silicon.html:187 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (9 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__brave-macos-apple-silicon.json desktop.maxLineCh=91, longLinesOver90ch=9 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 2 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__brave-macos-apple-silicon.json mobile.tapSamples=['Chrome Web Store 145x20', 'Browser RAM Calculator 188x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__brave-macos-apple-silicon.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6518px tall on a 844px screen and the install steps sit at y=3028px. · **evidence:** headless Chrome 390x844 measurement; render/setup__brave-macos-apple-silicon.json mobile.docHeightPx=6518 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Brave on Mac extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/brave-macos-apple-silicon.html:348 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** Claims tabs with unsaved forms are protected from sleep; the code skips only active, pinned and audible tabs plus a never-snooze list. · **evidence:** website/setup/brave-macos-apple-silicon.html:256; extension/background.js:2549-2557 · **fix:** Remove "form-dirty" or build the check before claiming it. A user could lose typed text.
- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/brave-macos-apple-silicon.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/brave-macos-apple-silicon.html:309, website/setup/brave-macos-apple-silicon.html:310 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.6 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3028px (mobile), y=1761px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/brave-macos-apple-silicon.html:235 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Brave on Mac version. A person replies, not a bot."

## Technical SEO

- **issue:** Meta description and visible copy say v1.4.0 while schema says 1.4.1. · **evidence:** website/setup/brave-macos-apple-silicon.html:15 vs :36 · **fix:** v1.4.1 everywhere (registry: SEO-setup__brave-macos-apple-silicon meta description).
- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/brave-macos-apple-silicon.html:36 JSON-LD dateModified vs website/setup/brave-macos-apple-silicon.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/brave-macos-apple-silicon.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- Inline script at lines 168-181 that rewrites the verified date from the visitor's clock and user agent: it fabricates freshness.
- Install step 1 brave://version check (website/setup/brave-macos-apple-silicon.html:236): not needed for a JS/JSON extension.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/brave-macos-apple-silicon.html:192): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/brave-macos-apple-silicon.html:265): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/brave-macos-apple-silicon.html:274): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CL-notes-winners · **proposedChange:** Body copy edits on this protected page: aiTells drafts (subhead, Direct Answer, tips bullet, architecture paragraph, step 1, FAQ 3), v1.4.0 to v1.4.1, and removal of the date-forging script. · **why:** False freshness signal, wrong version, a feature claim the code does not support, and contradictory Shields advice.
- **registryId:** SEO-setup__brave-macos-apple-silicon · **proposedChange:** Meta description "Configure SWEEPR Deepblock v1.4.0" to "v1.4.1"; title/h1 unchanged. · **why:** Canonical version is 1.4.1 (CL-v141).
- **registryId:** CL-notes-SOT · **proposedChange:** Align version string with canonical v1.4.1. · **why:** Cross-page consistency.
- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Brave on Mac-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__brave-macos-apple-silicon · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.
- **registryId:** CL-notes-winners · **proposedChange:** Template copy drafts on this page (status card body, CTA block, Next Steps, sticky bar, step reordering) also touch protected body copy and layout. · **why:** Protected ranking winner: every body change needs a tribunal ruling; title, h1 and slug untouched.

## Actions

- **P0 · Delete the date-forging status script** (website/setup/brave-macos-apple-silicon.html; pillar E; Cognitive Bias; effort Low; impact High): Remove lines 168-181; set static text "Last tested on Brave for Mac, v1.4.1: <date>" (tribunal: CL-notes-winners).
- **P0 · Remove the false "form-dirty tabs" protection claim** (website/setup/brave-macos-apple-silicon.html; pillar A; Error Prevention; effort Low; impact High): FAQ 3 draft in aiTells (tribunal: CL-notes-winners).
- **P0 · v1.4.0 to v1.4.1 on this page** (website/setup/brave-macos-apple-silicon.html; pillar A; Keep Voice Consistent, Adapt Tone to Context; effort Low; impact Med): Replace all 10 "v1.4.0" strings (tribunal: SEO-setup__brave-macos-apple-silicon, CL-v141).
- **P0 · Move the Brave on Mac install steps into the first screen** (website/setup/brave-macos-apple-silicon.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/brave-macos-apple-silicon.html:235) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/brave-macos-apple-silicon.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/brave-macos-apple-silicon.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/brave-macos-apple-silicon.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Brave on Mac add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__brave-macos-apple-silicon-AT1** (final, R2): "Verified Working as of Dec 2026 / Chrome v131" -> "Tested [date] on Brave [version], arm64 Mac, extension v1.4.1"  
  Iteration: R1 asked the stamp to name the build tested, not only the date; R2 approved. Owner fills each [ ] from a real test, and the date script at :168-181 is deleted. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT2** (final, R1): "v1.4.0 Live" -> "v1.4.1 live"  
  Iteration: R1 approved: pill version corrected v1.4.0 -> v1.4.1 (canonical, CL-v141). Protected ranking winner: body-copy change goes to the tribunal (CL-notes-winners); slug, title and h1 untouched.
- **setup__brave-macos-apple-silicon-AT3** (final, R2): "Brave runs natively on Apple Silicon ARM64 Macs with built-in Rust Shields. Learn how to avoid YouTube double-blocker conflicts and sleep background tabs cleanly on 8 GB / 16 GB unified memory MacBooks." -> "Brave on an Apple Silicon Mac (M1 to M4) already blocks most ads. Here is how to add Sweepr DeepBlock without breaking YouTube, and when to use its tab sleep instead of Brave's Memory Saver on an 8 GB MacBook."  
  Iteration: R1 restored 'Apple Silicon' (keyword) and named Brave's Memory Saver; R2 approved. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT4** (final, R2): "Because r/brave_browser confirms stacking two active blockers triggers YouTube playback errors, either use Brave Shields alone, or set Brave Shields to Allow all trackers & ads on sites managed by SWEEPR Deepblock v1.4.0" -> "Two blockers on YouTube can set off its warning. Use Shields alone, or click the Brave lion on youtube.com, turn Shields off for that site, and let Sweepr DeepBlock v1.4.1 handle it."  
  Iteration: R1 cut 'often' and added the Brave lion path; R2 approved. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT5** (final, R2): "SWEEPR’s 10-minute chrome.tabs.discard hibernation (MacCtrl+Shift+Z)" -> "Sweepr DeepBlock's 10-minute tab sleep (press Control+Shift+Z to sleep background tabs at once)"  
  Iteration: R1 split the sleep-now shortcut from the 10-minute timer; R2 approved. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT6** (final, R1): "SWEEPR Deepblock v1.4.0 contains pure HTML/CSS/JavaScript and static JSON declarativeNetRequest rules, with zero x86 binaries or Rosetta translation needed." -> "Sweepr DeepBlock v1.4.1 is plain JavaScript and JSON rules. There is nothing to translate with Rosetta, so it runs the same on every M-series Mac."  
  Iteration: R1 approved: v1.4.0 -> v1.4.1, 'zero x86 binaries' jargon cut to the Rosetta fact an M-series owner actually searches for. Protected ranking winner: body-copy change goes to the tribunal (CL-notes-winners); slug, title and h1 untouched.
- **setup__brave-macos-apple-silicon-AT7** (final, R1): "Open brave://version on your Mac and confirm the architecture reads arm64 (native Apple Silicon build, not x86_64 Rosetta)." -> "Optional: open brave://version and check it says arm64. If it says x86_64, reinstall Brave for Apple Silicon. The extension works either way."  
  Iteration: R1 approved: step made optional and says what to do on x86_64; keeps the Brave-only brave://version path. Protected ranking winner: body-copy change goes to the tribunal (CL-notes-winners); slug, title and h1 untouched.
- **setup__brave-macos-apple-silicon-AT8** (final, R2): "By calling chrome.tabs.discard on tabs idle for 10+ minutes (protecting pinned, active, audio, and form-dirty tabs), freeing unified RAM before macOS starts swapping to SSD." -> "It unloads tabs you have not used for 10 minutes, so macOS has less to swap to disk. Pinned tabs, the tab you are on and tabs playing sound stay loaded. Turn off Brave's Memory Saver so two timers do not fight."  
  Iteration: R1 replaced vague 'give memory back' with the swap mechanism and the Memory Saver clash; R2 approved. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT9** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Check brave://version says arm64, then run the 8-point test lab in Brave on your Mac."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT10** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "One licence for your M-series Mac and 4 more devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT11** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Brave from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT12** (final, R1): "Install in 1 click with no credit card needed." -> "Add it from the Chrome Web Store. The 7-day trial needs no card."  
  Iteration: R1 approved: vague '1 click' claim replaced with Brave on Mac's real store (Chrome Web Store); no-card trial kept. Protected ranking winner: body-copy change goes to the tribunal (CL-notes-winners); slug, title and h1 untouched.
- **setup__brave-macos-apple-silicon-AT13** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for your Mac and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.
- **setup__brave-macos-apple-silicon-AT14** (final, R2): "14-Day Money-Back Guarantee" -> "Subline: "Open this page on your Mac". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off subline; R2 approved (measured fit at 390px beside 'Copy install link'). New button is a proposal under CRM-install-param. Tribunal: protected winner body copy (CL-notes-winners); slug, title, h1 unchanged.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade D -> F.** lowered from D because it carries the same date-forging status script (lines 168-181) that makes the investing-tradingview winner F, plus contradictory version facts on the page (v1.4.0 x10 against v1.4.1 in the status card) and a false "form-dirty" safety claim; contradictory facts and fabricated freshness meet the F definition, matching 1337x and investing
