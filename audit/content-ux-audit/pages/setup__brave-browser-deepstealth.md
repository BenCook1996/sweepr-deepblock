# /setup/brave-browser-deepstealth audit

- URL: `/setup/brave-browser-deepstealth`
- File: `website/setup/brave-browser-deepstealth.html`
- Grade: **C**
- Pillars: A C, B D, C C, D D, E C

**Rationale.** Strong opinionated stance ("Brave Shields alone may be all you need") and a concrete brave://settings/shields step. Its line that DeepBlock "does not bundle shopping-review scanners or search-rewrite" (line 189) is accurate (BRIEF correction: no AI-slop or fake-shop features in v1.4.1). It overclaims "5-device cross-browser sync" (only a licence backup in chrome.storage.sync, background.js:1184-1195), the slug promises DeepStealth which the body never mentions, and FKGL is 11.81.

**Summary.** The most honest Brave advice on the site, undercut by a sync overclaim and a slug that promises DeepStealth content the page does not have.

## AI tells and rewrites (draft, round 1)

### setup__brave-browser-deepstealth-AT1 · Em-dash
- Location: `website/setup/brave-browser-deepstealth.html:174` (hero subhead p)
- Before: "Brave already includes a fast Rust-based ad blocker. Never stack Brave Aggressive Shields with another network blocker—here is when Brave Shields alone is enough and how to add SWEEPR Deepblock cleanly without breaking YouTube."
- Draft: "Brave Shields already blocks most ads. If that is all you want, you do not need me. Add Sweepr DeepBlock for cookie banner Reject clicks and idle tab sleep, and set Shields to Standard first."
- Status: draft

### setup__brave-browser-deepstealth-AT2 · Hedged/neutral
- Location: `website/setup/brave-browser-deepstealth.html:184` (Direct Answer paragraph)
- Before: "(a top complaint on r/brave_browser)"
- Draft: "(link the r/brave_browser thread, or cut this aside)"
- Status: draft

### setup__brave-browser-deepstealth-AT3 · Hedged/neutral · Swap Test fail
- Location: `website/setup/brave-browser-deepstealth.html:188` (callout h2)
- Before: "Candid Guidance: When Brave Shields Alone Is Enough"
- Draft: "When Brave Shields alone is enough"
- Status: draft

### setup__brave-browser-deepstealth-AT4 · Feature-not-outcome
- Location: `website/setup/brave-browser-deepstealth.html:189` (callout bullet 1)
- Before: "do not want 5-device cross-browser sync (Chrome, Edge, Firefox, Opera)"
- Draft: "do not need one licence that also covers Chrome, Edge, Firefox and Opera"
- Status: draft

### setup__brave-browser-deepstealth-AT5 · Feature-not-outcome
- Location: `website/setup/brave-browser-deepstealth.html:189` (callout bullet 2)
- Before: "SWEEPR Deepblock v1.4.1 does not bundle shopping-review scanners or search-rewrite clutter; its value on Brave is active CMP Reject-All automation, Element Zapper, URL param stripping, and unified Pro sync."
- Draft: "On Brave, what Shields does not do is the part I built: Reject clicks on cookie banners, tracking tags cut from links, fake-shop warnings and idle tab sleep."
- Status: draft

### setup__brave-browser-deepstealth-AT6 · Hype adjective
- Location: `website/setup/brave-browser-deepstealth.html:195` (architecture card badge)
- Before: "Zero Scriptlet Race"
- Draft: "One blocker on YouTube"
- Status: draft

### setup__brave-browser-deepstealth-AT7 · Feature-not-outcome
- Location: `website/setup/brave-browser-deepstealth.html:197` (architecture card paragraph)
- Before: "When Brave Shields is set to Disabled on YouTube (or Standard globally with SWEEPR handling active cookie/cosmetic cleanup), only one DOM stealth layer executes per page."
- Draft: "With Shields off on YouTube, only Sweepr DeepBlock touches the video player. That is what stops the "ad blockers are not allowed" pop-up. This part is called DeepStealth."
- Status: draft

### setup__brave-browser-deepstealth-AT8 · Filler
- Location: `website/setup/brave-browser-deepstealth.html:224` (install step 3)
- Before: "Your no-card 7-day full Pro trial starts automatically on install (with automated cookie banner rejection, URL tracking parameter stripping, Element Zapper, and Alt+Shift+Z Tab & RAM Tamer active; activate your Pro key before day 7 to keep Pro unlocked), then verify at Live Anti-Detection Test Lab."
- Draft: "Your 7-day Pro trial starts on install, no card. Open the 8-point test lab to check it works."
- Status: draft

### setup__brave-browser-deepstealth-AT9 · Swap Test fail · Swap Test fail
- Location: `website/setup/brave-browser-deepstealth.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Brave: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__brave-browser-deepstealth-AT10 · Swap Test fail · Swap Test fail
- Location: `website/setup/brave-browser-deepstealth.html:249` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Brave and 4 more devices"
- Status: draft

### setup__brave-browser-deepstealth-AT11 · Feature-not-outcome
- Location: `website/setup/brave-browser-deepstealth.html:250` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__brave-browser-deepstealth-AT12 · Filler · Swap Test fail
- Location: `website/setup/brave-browser-deepstealth.html:290` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Chrome Web Store. The 7-day trial needs no card."
- Status: draft

### setup__brave-browser-deepstealth-AT13 · Hedged/neutral · Swap Test fail
- Location: `website/setup/brave-browser-deepstealth.html:295` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__brave-browser-deepstealth-AT14 · Filler · Swap Test fail
- Location: `website/setup/brave-browser-deepstealth.html:331` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Brave is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Screen recording on Brave: Shields Standard, YouTube with Shields off on that site, video plays with no warning. Date-stamp it.
- Screenshot of brave://settings/shields with "Trackers & ads blocking: Standard" highlighted, inside step 1.
- Annotated screenshot of the real Chrome Web Store listing and its permission dialog on Brave (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Brave profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Focus on User Outcomes, Not Features · **status:** Needs Work · **evidence:** website/setup/brave-browser-deepstealth.html:189 is accurate on scope (no scanners, matches v1.4.1) but lists mechanisms ("CMP Reject-All automation, Element Zapper, URL param stripping, and unified Pro sync") instead of what a Brave user gets, and "unified Pro sync" overstates a licence backup. · **fix:** Replace with aiTells final setup__brave-browser-deepstealth-AT5: "On Brave, the part I built is what Shields does not do: click Reject on 160 cookie consent tools, cut 229 tracking tags from links, and zap page elements you pick." Do not add fake-shop or search-filtering claims.
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/brave-browser-deepstealth.html:221 start at y=3254px of 6809px on mobile 390 (3.9 screens down) and y=1863px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Brave in 3 steps". Push the architecture card and table below the FAQ.
- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** FKGL 11.81 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/brave-browser-deepstealth.html:250 is one 50-word sentence. · **fix:** Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Chrome Web Store prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/brave-browser-deepstealth.html:250). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/brave-browser-deepstealth.html:259), "Next Steps" (website/setup/brave-browser-deepstealth.html:280). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/brave-browser-deepstealth.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 3 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Information Scent · **status:** Fail · **evidence:** Slug /setup/brave-browser-deepstealth and meta promise DeepStealth (anti-adblock); "DeepStealth" appears 0 times in body copy (grep: only <head> lines 19-36). | One tool, four names on this page: "8-point adblock test lab" (website/setup/brave-browser-deepstealth.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Name the feature once where YouTube warnings are explained (draft for the architecture paragraph). Slug stays (SEO-setup__brave-browser-deepstealth). | Use one label everywhere: "8-point test lab".
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Brave". The numbered steps start 3.9 mobile screens down (y=3254px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__brave-browser-deepstealth.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install from Chrome Web Store →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/brave-browser-deepstealth.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__brave-browser-deepstealth.json mobile.tapUnder24=3, tapUnder44=2; samples ['SWEEPR vs Brave Shields comparison 294x20', 'Chrome Web Store 145x20', 'Live Anti-Detection Test Lab 219x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Chrome Web Store listing. · **fix:** If detectedPlatform does not match Brave, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Chrome Web Store badge as the step-1 button.
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/brave-browser-deepstealth.html:283) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Brave, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/brave-browser-deepstealth.html:259), Next Steps, then an 18-link footer. Mobile doc height 6809px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Brave users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Chrome Web Store dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/brave-browser-deepstealth.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (9 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__brave-browser-deepstealth.json desktop.maxLineCh=91, longLinesOver90ch=9 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 3 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__brave-browser-deepstealth.json mobile.tapSamples=['SWEEPR vs Brave Shields comparison 294x20', 'Chrome Web Store 145x20', 'Live Anti-Detection Test Lab 219x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__brave-browser-deepstealth.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6809px tall on a 844px screen and the install steps sit at y=3254px. · **evidence:** headless Chrome 390x844 measurement; render/setup__brave-browser-deepstealth.json mobile.docHeightPx=6809 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Brave extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/brave-browser-deepstealth.html:333 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** "5-device cross-browser sync" and "unified Pro sync" suggest settings sync; the code only backs up the licence key to chrome.storage.sync. · **evidence:** website/setup/brave-browser-deepstealth.html:189; extension/background.js:1184-1195 · **fix:** Say "one licence for 5 devices".
- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/brave-browser-deepstealth.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/brave-browser-deepstealth.html:294, website/setup/brave-browser-deepstealth.html:295 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.9 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=3254px (mobile), y=1863px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/brave-browser-deepstealth.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Brave version. A person replies, not a bot."

## Technical SEO

- **issue:** Topic overlap with /setup/brave-macos-apple-silicon and /vs/brave-shields (all three answer "should I stack with Shields"), and the two setup pages give different Shields advice ("Standard" here vs "Allow all trackers & ads" on the Mac page). · **evidence:** website/setup/brave-browser-deepstealth.html:184; website/setup/brave-macos-apple-silicon.html:198 · **fix:** Keep this page as the general Brave guide; make the Mac page link here for the Shields setting and keep its own content to Apple Silicon. Align on "Standard, Shields off on YouTube".
- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/brave-browser-deepstealth.html:36 JSON-LD dateModified vs website/setup/brave-browser-deepstealth.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/brave-browser-deepstealth.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- "Zero Scriptlet Race" badge (website/setup/brave-browser-deepstealth.html:195): decorative claim with no evidence.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/brave-browser-deepstealth.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/brave-browser-deepstealth.html:250): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/brave-browser-deepstealth.html:259): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Brave-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__brave-browser-deepstealth · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Rewrite the callout scope line as outcomes (keep the no-scanner fact)** (website/setup/brave-browser-deepstealth.html; pillar A; Focus on User Outcomes, Not Features; effort Low; impact High): website/setup/brave-browser-deepstealth.html:189: replace with the aiTells final AT5 (not the round-1 draft, which wrongly mentioned fake-shop warnings). Keep the meaning that DeepBlock has no shopping-review scanner or search rewriting.
- **P0 · Move the Brave install steps into the first screen** (website/setup/brave-browser-deepstealth.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/brave-browser-deepstealth.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/brave-browser-deepstealth.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Chrome Web Store will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/brave-browser-deepstealth.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/brave-browser-deepstealth.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Brave add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__brave-browser-deepstealth-AT1** (final, R2): "Brave already includes a fast Rust-based ad blocker. Never stack Brave Aggressive Shields with another network blocker—here is when Brave Shields alone is enough and how to add SWEEPR Deepblock cleanly without breaking YouTube." -> "Brave Shields already blocks most ads and can hide cookie notices. If that is enough, you do not need me. Add Sweepr DeepBlock if you want Reject clicked for you on 160 cookie consent tools, and set Shields to Standard first."  
  Iteration: R1 caught the oversold gap (Shields hides cookie notices, Brave has Memory Saver); R2 approved with the 160 consent tools.
- **setup__brave-browser-deepstealth-AT2** (final, R2): "(a top complaint on r/brave_browser)" -> "[DELETE] No r/brave_browser thread is cited anywhere; remove the aside '(a top complaint on r/brave_browser)' from the Direct Answer."  
  Iteration: R1 refused an editor note as copy; R2 approved deleting the uncited Reddit aside.
- **setup__brave-browser-deepstealth-AT3** (final, R2): "Candid Guidance: When Brave Shields Alone Is Enough" -> "Brave Shields alone is enough if you only want ads gone"  
  Iteration: R1 asked the h2 to give the answer; R2 approved.
- **setup__brave-browser-deepstealth-AT4** (final, R1): "do not want 5-device cross-browser sync (Chrome, Edge, Firefox, Opera)" -> "do not need one licence that also covers Chrome, Edge, Firefox and Opera"  
  Iteration: R1 approved: '5-device cross-browser sync' jargon replaced with the licence fact, naming the four other live browsers.
- **setup__brave-browser-deepstealth-AT5** (final, R2): "SWEEPR Deepblock v1.4.1 does not bundle shopping-review scanners or search-rewrite clutter; its value on Brave is active CMP Reject-All automation, Element Zapper, URL param stripping, and unified Pro sync." -> "On Brave, the part I built is what Shields does not do: click Reject on 160 cookie consent tools, cut 229 tracking tags from links, and zap page elements you pick."  
  Iteration: R1 rejected 'fake-shop warnings' (not built in v1.4.1) and tab sleep (Brave has Memory Saver); R2 approved with real features.
- **setup__brave-browser-deepstealth-AT6** (final, R2): "Zero Scriptlet Race" -> "Shields off on YouTube only"  
  Iteration: R1 caught a browser-swappable badge; R2 approved with the Brave step.
- **setup__brave-browser-deepstealth-AT7** (final, R2): "When Brave Shields is set to Disabled on YouTube (or Standard globally with SWEEPR handling active cookie/cosmetic cleanup), only one DOM stealth layer executes per page." -> "Turn Shields off for youtube.com only. Then just Sweepr DeepBlock touches the player, so YouTube sees one blocker, not two. That part is called DeepStealth."  
  Iteration: R1 cut the absolute 'stops the pop-up' promise and front-loaded the action; R2 approved.
- **setup__brave-browser-deepstealth-AT8** (final, R2): "Your no-card 7-day full Pro trial starts automatically on install (with automated cookie banner rejection, URL tracking parameter stripping, Element Zapper, and Alt+Shift+Z Tab & RAM Tamer active; activate your Pro key before day 7 to keep Pro unlocked), then verify at Live Anti-Detection Test Lab." -> "Your 7-day Pro trial starts on install, no card. Then open the 8-point test lab with Shields on Standard to check only one blocker is running."  
  Iteration: R1 caught a step copied word for word on Edge; R2 approved with the Shields on Standard check.
- **setup__brave-browser-deepstealth-AT9** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Set Shields to Standard first, then run the 8-point test lab in Brave to see what Sweepr DeepBlock adds."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__brave-browser-deepstealth-AT10** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "Keep Shields on Standard and add the Reject clicks"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__brave-browser-deepstealth-AT11** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Brave from the Chrome Web Store and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__brave-browser-deepstealth-AT12** (final, R1): "Install in 1 click with no credit card needed." -> "Add it from the Chrome Web Store. The 7-day trial needs no card."  
  Iteration: R1 approved: vague '1 click' claim replaced with Brave's real store (Chrome Web Store); no-card trial kept.
- **setup__brave-browser-deepstealth-AT13** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for Brave and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__brave-browser-deepstealth-AT14** (final, R3): "14-Day Money-Back Guarantee" -> "Subline: "Brave phone apps: no add-ons". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off 'desktop browser' subline; R2 caught truncation beside 'Copy install link' (Playwright, 390px); R3 approved, fits within the 171px subline. Copy-link button is a proposal (CRM-install-param).

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected contentIssues[0] -> evidence: "website/setup/brave-browser-deepstealth.html:189 is accurate on scope (no scanners, matches v1.4.1) but lists mechanisms ("CMP Reject-All automation, Element Zapper, URL param stripping, and unified Pro sync") instead of what a Brave user gets, and "unified Pro sync" overstates a licence backup."; fix: "Replace with aiTells final setup__brave-browser-deepstealth-AT5: "On Brave, the part I built is what Shields does not do: click Reject on 160 cookie consent tools, cut 229 tracking tags from links, and zap page elements you pick." Do not add fake-shop or search-filtering claims."
- Corrected actions[0] -> title: "Rewrite the callout scope line as outcomes (keep the no-scanner fact)"; fix: "website/setup/brave-browser-deepstealth.html:189: replace with the aiTells final AT5 (not the round-1 draft, which wrongly mentioned fake-shop warnings). Keep the meaning that DeepBlock has no shopping-review scanner or search rewriting."
- Corrected gradeRationale: "Strong opinionated stance ("Brave Shields alone may be all you need") and a concrete brave://settings/shields step. Its line that DeepBlock "does not bundle shopping-review scanners or search-rewrite" (line 189) is accurate (BRIEF correction: no AI-slop or fake-shop features in v1.4.1). It overclaims "5-device cross-browser sync" (only a licence backup in chrome.storage.sync, background.js:1184-1195), the slug promises DeepStealth which the body never mentions, and FKGL is 11.81."
- Corrected summary: "The most honest Brave advice on the site, undercut by a sync overclaim and a slug that promises DeepStealth content the page does not have."
