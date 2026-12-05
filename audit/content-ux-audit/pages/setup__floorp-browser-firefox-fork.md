# /setup/floorp-browser-firefox-fork audit

- URL: `/setup/floorp-browser-firefox-fork`
- File: `website/setup/floorp-browser-firefox-fork.html`
- Grade: **D**
- Pillars: A C, B D, C C, D D, E C

**Rationale.** Right store (AMO) and right Gecko 128.0 floor (manifest.json:79), but the version guidance contradicts itself: "Floorp 11 builds (based on Firefox ESR 128) will reject ... extensions requiring Gecko 128.0+" (ESR 128 meets 128.0), repeated in the table. A Floorp user could wrongly decide their browser is unsupported. Step 3 asks for host permissions with no reason given.

**Summary.** Short, correct store path, broken by a self-contradicting version rule at the exact point users decide whether they can install.

## AI tells and rewrites (draft, round 1)

### setup__floorp-browser-firefox-fork-AT1 · Filler
- Location: `website/setup/floorp-browser-firefox-fork.html:189` (caveat bullet 1)
- Before: "Legacy Floorp 11 builds (based on Firefox ESR 128) will reject signed extensions requiring Gecko 128.0+."
- Draft: "You need Floorp built on Firefox 128 or newer. Check about:support. If it shows an older Firefox version, update Floorp first."
- Status: draft

### setup__floorp-browser-firefox-fork-AT2 · Filler
- Location: `website/setup/floorp-browser-firefox-fork.html:209` (table row 2)
- Before: "Floorp 11 (ESR 128)"
- Draft: "Floorp on Firefox 127 or older"
- Status: draft

### setup__floorp-browser-firefox-fork-AT3 · Filler
- Location: `website/setup/floorp-browser-firefox-fork.html:174` (hero subhead p)
- Before: "Floorp does not include a built-in ad blocker out of the box."
- Draft: "Floorp has no ad blocker of its own."
- Status: draft

### setup__floorp-browser-firefox-fork-AT4 · Em-dash
- Location: `website/setup/floorp-browser-firefox-fork.html:184` (Direct Answer paragraph)
- Before: "No—Floorp has no built-in ad blocker."
- Draft: "No. Floorp has no ad blocker of its own."
- Status: draft

### setup__floorp-browser-firefox-fork-AT5 · Hedged/neutral
- Location: `website/setup/floorp-browser-firefox-fork.html:184` (Direct Answer paragraph)
- Before: "with full Mozilla .xpi add-on support (unaffected by Chrome’s Manifest V3 limits)"
- Draft: "with Firefox add-on support"
- Status: draft

### setup__floorp-browser-firefox-fork-AT6 · Filler
- Location: `website/setup/floorp-browser-firefox-fork.html:224` (install step 3)
- Before: "Grant host permissions and confirm no competing adblock extension is enabled in about:addons."
- Draft: "Floorp asks to access all sites. Allow it: that is how it blocks ads and clicks Reject on cookie banners. Then turn off any other ad blocker in about:addons."
- Status: draft

### setup__floorp-browser-firefox-fork-AT7 · Filler
- Location: `website/setup/floorp-browser-firefox-fork.html:225` (install step 4)
- Before: "Use Alt+Shift+Z (MacCtrl+Shift+Z on macOS)"
- Draft: "Press Alt+Shift+Z (Control+Shift+Z on a Mac)"
- Status: draft

### setup__floorp-browser-firefox-fork-AT8 · Filler · Swap Test fail
- Location: `website/setup/floorp-browser-firefox-fork.html:238` (FAQ 2 answer)
- Before: "Floorp retains Firefox’s Gecko add-on model alongside built-in Workspaces, Split View, and Web Panels."
- Draft: "(delete this FAQ; it does not help anyone install)"
- Status: draft

### setup__floorp-browser-firefox-fork-AT9 · Swap Test fail · Swap Test fail
- Location: `website/setup/floorp-browser-firefox-fork.html:166` (#glueStatusCard p (above h1))
- Before: "Tested against live ad scripts, cookie pop-ups, and tab memory limits."
- Draft: "Check it on your own Floorp: the 8-point test lab takes 30 seconds."
- Status: draft

### setup__floorp-browser-firefox-fork-AT10 · Swap Test fail · Swap Test fail
- Location: `website/setup/floorp-browser-firefox-fork.html:250` (closing CTA block h2)
- Before: "Block Ads, Cookie Banners & Trackers Across 5 Devices"
- Draft: "One licence covers Floorp and 4 more devices"
- Status: draft

### setup__floorp-browser-firefox-fork-AT11 · Feature-not-outcome
- Location: `website/setup/floorp-browser-firefox-fork.html:251` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation."
- Draft: "Try every Pro feature free for 7 days. No card. Then £1.99 for the first month and £4.99 a month after, or £29.99 a year. You get a 14-day refund."
- Status: draft

### setup__floorp-browser-firefox-fork-AT12 · Filler · Swap Test fail
- Location: `website/setup/floorp-browser-firefox-fork.html:291` (Next Steps card 2 body)
- Before: "Install in 1 click with no credit card needed."
- Draft: "Add it from the Firefox Add-ons (AMO). The 7-day trial needs no card."
- Status: draft

### setup__floorp-browser-firefox-fork-AT13 · Hedged/neutral · Swap Test fail
- Location: `website/setup/floorp-browser-firefox-fork.html:296` (Next Steps card 3 body)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."
- Status: draft

### setup__floorp-browser-firefox-fork-AT14 · Filler · Swap Test fail
- Location: `website/setup/floorp-browser-firefox-fork.html:332` (mobile sticky bar subline + "Install Now" button)
- Before: "14-Day Money-Back Guarantee"
- Draft: "Floorp is a desktop browser. Copy the link for your computer."
- Status: draft

## Proof of work to add

- Screenshot of about:support in Floorp with the Firefox base version highlighted, inside step 1.
- Annotated screenshot of the real Firefox Add-ons (AMO) listing and its permission dialog on Floorp (WebP, 1200px wide, alt text) placed inside step 1.
- A 10-second screen recording (WebM/MP4, muted, poster frame) of a clean Floorp profile: install, pin icon, open a cookie-banner site, banner rejected. Place after the steps.

## Content and UX writing (Fail / Needs Work only)

- **principle:** Use Plain, Everyday Language · **status:** Fail · **evidence:** "Floorp 12+ / ESR 128+" (website/setup/floorp-browser-firefox-fork.html:189) mixes Floorp release numbers with Firefox ESR numbers. | FKGL 9.58 on main prose (computeFkglFromHtml, target <= 8). Jargon in body: "declarativeNetRequest", "queryTransform", "Shadow-DOM", "OTA delta rules", "scriptlet". CTA block paragraph website/setup/floorp-browser-firefox-fork.html:251 is one 50-word sentence. · **fix:** State one check: "about:support shows Firefox 128 or newer". | Keep one plain sentence per mechanism ("It blocks ad requests before they load"). Move rule counts and API names into a <details> "Technical detail" block. Re-run computeFkglFromHtml until <= 8.
- **principle:** Front-Load Information · **status:** Fail · **evidence:** Install steps <ol> at website/setup/floorp-browser-firefox-fork.html:221 start at y=2942px of 6252px on mobile 390 (3.5 screens down) and y=1741px on desktop 1440 (measured with headless Chrome against localhost:3456). Glue card, header, Direct Answer, caveats, architecture card and table all come first. · **fix:** Move the <ol> section directly under </header> and rename it "Install on Floorp in 4 steps". Push the architecture card and table below the FAQ.
- **principle:** Provide Helpful Microcopy at Friction Points · **status:** Fail · **evidence:** No sentence on this page explains the permissions the Firefox Add-ons (AMO) prompt will show. extension/manifest.json:16-32 requests host_permissions <all_urls>, tabs, scripting, identity and identity.email. · **fix:** Add above the install step: "Firefox Add-ons (AMO) will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit." Link to /privacy.
- **principle:** Eliminate Redundancy · **status:** Needs Work · **evidence:** The 36,019-rule breakdown appears in the Direct Answer or architecture card and again in the CTA block (website/setup/floorp-browser-firefox-fork.html:251). Three CTA zones close the page: CTA block, "Related Browser Setups" (website/setup/floorp-browser-firefox-fork.html:260), "Next Steps" (website/setup/floorp-browser-firefox-fork.html:281). · **fix:** State the rule count once, in the technical <details>. Keep one closing block: the Next Steps grid, with the install card first.
- **principle:** Keep Voice Consistent, Adapt Tone to Context · **status:** Needs Work · **evidence:** Body says "SWEEPR Deepblock" while nav (website/setup/floorp-browser-firefox-fork.html:91) and sticky bar say "Sweepr DeepBlock". The page speaks as a faceless brand; no first-person maker voice. 3 em-dashes in main prose (countEmDashes). · **fix:** Replace every "SWEEPR Deepblock" with "Sweepr DeepBlock". Write tips as the maker: "I tested this on ..." only where a test exists. Replace each em-dash with a full stop or comma.

## UX laws (Fail / Needs Work only)

- **law:** Error Prevention · **status:** Fail · **evidence:** website/setup/floorp-browser-firefox-fork.html:189 and table row website/setup/floorp-browser-firefox-fork.html:209 say ESR 128 is below the 128.0 minimum. · **fix:** Replace with the aiTells drafts.
- **law:** Paradox of the Active User · **status:** Fail · **evidence:** Users scan for "how do I install on Floorp". The numbered steps start 3.5 mobile screens down (y=2942px). The first screen is a status card plus a 3-line H1. · **fix:** Put the 3-4 install steps in the first screen, with the store button inside step 1.
- **law:** Choice Overload · **status:** Needs Work · **evidence:** Mobile first screen CTAs (render/setup__floorp-browser-firefox-fork.json mobile.aboveFoldCtas): ['🇬🇧 EN', 'Login', 'Install via Mozilla AMO →', 'Verify in Live Test Lab', 'Pro Plans (£1.99 Intro)', 'Install Now']. Hero row website/setup/floorp-browser-firefox-fork.html:176 offers install, test lab and "Pro Plans (£1.99 Intro)" side by side. · **fix:** One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero.
- **law:** Fitts's Law · **status:** Needs Work · **evidence:** render/setup__floorp-browser-firefox-fork.json mobile.tapUnder24=2, tapUnder44=2; samples ['Mozilla Add-ons (AMO) 181x20', 'Live Anti-Detection Test Lab 219x20']. Inline store links inside steps are 20px tall. · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; } and make the in-step store link a full .btn (min-height:48px).
- **law:** Mental Model · **status:** Needs Work · **evidence:** nav.js:398 already detects the browser (detectedPlatform) but this page never uses it. No official store badge, no screenshot of the Firefox Add-ons (AMO) listing. · **fix:** If detectedPlatform does not match Floorp, show a one-line note above step 1: "You are on X. Use the X guide instead." Add the official Firefox Add-ons (AMO) badge as the step-1 button.
- **law:** Information Scent · **status:** Needs Work · **evidence:** One tool, four names on this page: "8-point adblock test lab" (website/setup/floorp-browser-firefox-fork.html:166), "Verify in Live Test Lab", "Live Anti-Detection Test Lab", "Run 8/8 Adblock Test Lab". · **fix:** Use one label everywhere: "8-point test lab".
- **law:** Serial Position Effect · **status:** Needs Work · **evidence:** Next Steps grid (website/setup/floorp-browser-firefox-fork.html:284) puts "Verify Now" (test lab) first and install second, so the first card asks a visitor without the extension to test it. · **fix:** Order: 1. Install on Floorp, 2. Run the test lab, 3. See prices.
- **law:** Occam's Razor · **status:** Needs Work · **evidence:** Three link farms after the FAQ: CTA block, Related Browser Setups (website/setup/floorp-browser-firefox-fork.html:260), Next Steps, then an 18-link footer. Mobile doc height 6252px. · **fix:** Delete the CTA block. Keep Next Steps (3 cards). Trim Related to 2 links that are true alternatives for Floorp users.
- **law:** Fogg Behavior Model · **status:** Fail · **evidence:** Ability is lowered at the moment of the prompt: the Firefox Add-ons (AMO) dialog asks for "read and change all your data on all websites" with no prior reassurance on this page (no privacy copy anywhere between website/setup/floorp-browser-firefox-fork.html:173 and the step list). · **fix:** Put the permission explainer and the "filtering runs on your device" line directly above the install button.

## Responsive

- **viewport:** desktop · **issue:** Body lines run past 90 characters (7 lines, max 91ch); changelog CL-P1-2 set <=72ch. · **evidence:** render/setup__floorp-browser-firefox-fork.json desktop.maxLineCh=91, longLinesOver90ch=7 · **fix:** main p, main li { max-width: 72ch; } (the callout <div> and .glass-card sections have no max-width on their text).
- **viewport:** mobile · **issue:** 2 inline links under 24px tall, below WCAG 2.2 target size. · **evidence:** render/setup__floorp-browser-firefox-fork.json mobile.tapSamples=['Mozilla Add-ons (AMO) 181x20', 'Live Anti-Detection Test Lab 219x20'] · **fix:** main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px; }
- **viewport:** mobile · **issue:** 3 text elements under 12px (text-[10px]/text-[11px] badge pills) and 28 under 14px. · **evidence:** render/setup__floorp-browser-firefox-fork.json mobile.fontUnder12=3, fontUnder14=28 · **fix:** Replace text-[10px] and text-[11px] with text-xs (12px) on badges; set table cells to text-[15px] on < 640px.
- **viewport:** mobile · **issue:** Page is 6252px tall on a 844px screen and the install steps sit at y=2942px. · **evidence:** headless Chrome 390x844 measurement; render/setup__floorp-browser-firefox-fork.json mobile.docHeightPx=6252 · **fix:** Move the steps under the header (see Front-Load fix). Collapse the table and architecture card into <details> on < 768px.
- **viewport:** mobile · **issue:** Floorp extensions cannot be installed from a phone, yet the hero button and the sticky "Install Now" are the same as on desktop. Mobile Chrome/Safari users hit a store page they cannot use. · **evidence:** website/setup/floorp-browser-firefox-fork.html:334 links /download?install=1; server.js /download handler only redirects desktop Chromium/Firefox UAs. · **fix:** On < 768px swap the sticky button for "Copy link for desktop" (navigator.share with clipboard fallback). Keep the href for desktop.

## Privacy and pricing

- **issue:** The page sells tracker blocking but loads GA4 (G-01MNBQSL9K) through a first-party /metrics proxy, and never says so. · **evidence:** website/setup/floorp-browser-firefox-fork.html:37-68 (gtag config with transport_url /metrics, lazy /metrics/js loader) · **fix:** Add one line in the footer of setup pages: "This site counts visits with Google Analytics, sent through my own server. No ad pixels." Link /privacy. (GA4 transport itself is registry CRM-ga4-firstparty; do not change it here.)
- **issue:** The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable. · **evidence:** extension/manifest.json:24-25 (identity, identity.email); extension/background.js:1354-1372 getProfileUserInfo · **fix:** In the permission explainer add: "It can read your browser account email only to restore your licence. It is not used for ads."
- **issue:** "See Flat Pricing" and "Keep renewals flat" contradict the real price step from £1.99 to £4.99 a month. · **evidence:** website/setup/floorp-browser-firefox-fork.html:295, website/setup/floorp-browser-firefox-fork.html:296 · **fix:** "See what you pay after the trial" / "£1.99 for month one, then £4.99 a month. Cancel in 1 click at /login."

## SaaS lifecycle

- **stage:** Discovery · **issue:** Time to Value: a visitor scrolls 3.5 mobile screens past 5 blocks before the first install step. · **evidence:** steps at y=2942px (mobile), y=1741px (desktop) · **fix:** Steps first, explanation after.
- **stage:** Onboarding · **issue:** No "what happens after you click Add" block: the welcome tab, the toolbar pin, the trial start and the day-8 Pro lock are not shown in order. · **evidence:** steps website/setup/floorp-browser-firefox-fork.html:221 mention the trial in a parenthetical only · **fix:** Add a 3-line "After install" list: "A welcome tab opens. Pin the icon from the puzzle menu. Your 7-day Pro trial starts now; on day 8 Pro features lock unless you pick a plan."
- **stage:** Retention/Renewal · **issue:** No troubleshooting or support exit: nothing for "the store button does nothing" or "YouTube still shows ads". · **evidence:** no link to /support between the steps and the FAQ · **fix:** Add after the steps: "Stuck? Email support@sweeprdeepblock.com with your Floorp version. A person replies, not a bot."

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says verified 4 Dec 2026. · **evidence:** website/setup/floorp-browser-firefox-fork.html:36 JSON-LD dateModified vs website/setup/floorp-browser-firefox-fork.html:163 · **fix:** Set dateModified to the date of the last real content change on this page; keep the two in sync from one build value. (Schema change: registry conflict.)
- **issue:** Setup article carries a SoftwareApplication with a 4-offer AggregateOffer that duplicates /pricing; it adds pricing noise to a how-to result. · **evidence:** website/setup/floorp-browser-firefox-fork.html:36 offers AggregateOffer lowPrice 1.99 highPrice 89.99 · **fix:** Keep SoftwareApplication @id reference only; let /pricing own offers. (Schema change: registry conflict.)

## What to delete / cut

- FAQ "Why do users switch from Chrome to Floorp after Manifest V3?" (website/setup/floorp-browser-firefox-fork.html:237): generic, not about installing.
- Hero button "Pro Plans (£1.99 Intro)" (website/setup/floorp-browser-firefox-fork.html:178): pricing before install splits attention; pricing is 1 click away in the nav.
- Closing CTA block section (website/setup/floorp-browser-firefox-fork.html:251): repeats the rule breakdown and duplicates Next Steps.
- "Related Browser Setups & Guides" grid (website/setup/floorp-browser-firefox-fork.html:260): third link farm before an 18-link footer; keep at most 2 links inside the FAQ instead.

## Registry conflicts (go to tribunal)

- **registryId:** CL-2026-12-04 · **proposedChange:** Change the static "Last verified" card body on this page to a Floorp-specific line and move the card below the install steps. · **why:** The card (added this session) pushes the H1 to y=393px on mobile and its body text is identical on all setup pages.
- **registryId:** CRM-install-param · **proposedChange:** On mobile only, replace the sticky /download?install=1 button with a copy-link action on desktop-only browser pages · **why:** The sticky button sends phone visitors to a store they cannot install from.
- **registryId:** SEO-setup__floorp-browser-firefox-fork · **proposedChange:** Set TechArticle dateModified to the real last-edit date and drop the AggregateOffer from this page. · **why:** Visible date and schema date disagree; offers duplicate /pricing.

## Actions

- **P0 · Fix the contradictory Floorp version rule** (website/setup/floorp-browser-firefox-fork.html; pillar A; Error Prevention; effort Low; impact High): Caveat bullet, table row and FAQ 3: "Floorp built on Firefox 128 or newer (check about:support)".
- **P0 · Move the Floorp install steps into the first screen** (website/setup/floorp-browser-firefox-fork.html; pillar D; Paradox of the Active User; effort Low; impact High): Cut the <section> containing <ol> (website/setup/floorp-browser-firefox-fork.html:221) and paste it directly after </header>. Put the store button inside step 1.
- **P1 · Add a permission explainer above the store button** (website/setup/floorp-browser-firefox-fork.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low; impact High): Insert a <p class="text-sm"> with: "Firefox Add-ons (AMO) will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit."
- **P1 · Replace template CTA and Next Steps copy with the drafts in aiTells** (website/setup/floorp-browser-firefox-fork.html; pillar A; Eliminate Redundancy; effort Low; impact Med): Delete the CTA block; reorder Next Steps to install, test lab, prices; replace "1 click" and "flat" claims.
- **P1 · Mobile fallback for a desktop-only browser** (website/setup/floorp-browser-firefox-fork.html; pillar E; Mental Model; effort Med; impact High): At < 768px show: "Floorp add-ons install on a computer. Copy this page link and open it there." with a navigator.share/clipboard button; hide the store button.
- **P2 · Cap line length and fix tap targets** (website/style.css; pillar C; Fitts's Law; effort Low; impact Med): main p, main li { max-width:72ch } and main :is(p,li,td) a { display:inline-block; min-height:24px; line-height:24px }; badges text-xs.

## Copy iteration

Editorial Critic rounds (incl. Browser Swap Test). All items final.

- **setup__floorp-browser-firefox-fork-AT1** (final, R1): "Legacy Floorp 11 builds (based on Firefox ESR 128) will reject signed extensions requiring Gecko 128.0+." -> "You need Floorp built on Firefox 128 or newer. Check about:support. If it shows an older Firefox version, update Floorp first."  
  Iteration: R1 approved: removed the self-contradicting 'Floorp 11 (ESR 128) will reject Gecko 128' line; now a plain check via about:support.
- **setup__floorp-browser-firefox-fork-AT2** (final, R1): "Floorp 11 (ESR 128)" -> "Floorp on Firefox 127 or older"  
  Iteration: R1 approved: table label now matches the real cut-off (strict_min_version 128.0).
- **setup__floorp-browser-firefox-fork-AT3** (final, R2): "Floorp does not include a built-in ad blocker out of the box." -> "Floorp has no ad blocker of its own. Add Sweepr DeepBlock from Firefox Add-ons; you need Floorp on Firefox 128 or newer."  
  Iteration: R1 caught a duplicate of the Direct Answer; R2 approved with the install route and version.
- **setup__floorp-browser-firefox-fork-AT4** (final, R1): "No—Floorp has no built-in ad blocker." -> "No. Floorp has no ad blocker of its own."  
  Iteration: R1 approved: em-dash cut, answer front-loaded.
- **setup__floorp-browser-firefox-fork-AT5** (final, R2): "with full Mozilla .xpi add-on support (unaffected by Chrome’s Manifest V3 limits)" -> "and it runs Firefox add-ons, so Chrome's Manifest V3 limits do not apply"  
  Iteration: R1 restored the Floorp-specific MV3 fact; R2 approved.
- **setup__floorp-browser-firefox-fork-AT6** (final, R1): "Grant host permissions and confirm no competing adblock extension is enabled in about:addons." -> "Floorp asks to access all sites. Allow it: that is how it blocks ads and clicks Reject on cookie banners. Then turn off any other ad blocker in about:addons."  
  Iteration: R1 approved: explains why the all-sites permission is needed (friction-point microcopy) and keeps the about:addons path.
- **setup__floorp-browser-firefox-fork-AT7** (final, R1): "Use Alt+Shift+Z (MacCtrl+Shift+Z on macOS)" -> "Press Alt+Shift+Z (Control+Shift+Z on a Mac)"  
  Iteration: R1 approved: 'MacCtrl' manifest jargon replaced with the key a Mac user sees.
- **setup__floorp-browser-firefox-fork-AT8** (final, R1): "Floorp retains Firefox’s Gecko add-on model alongside built-in Workspaces, Split View, and Web Panels." -> "DELETE: remove FAQ 2 ("Floorp retains Firefox's Gecko add-on model...") at floorp-browser-firefox-fork.html:237-238."  
  Iteration: R1 approved as a cut: FAQ 2 restates Floorp's features and helps no one install. Final = delete the FAQ block at :237-238 (deleteList owner to add it).
- **setup__floorp-browser-firefox-fork-AT9** (final, R2): "Tested against live ad scripts, cookie pop-ups, and tab memory limits." -> "Floorp needs Firefox 128 or newer. Check about:support, then run the 8-point test lab."  
  Iteration: R1 caught a browser-swappable status line that named the test lab twice; R2 approved with a browser-specific step as the whole <p>.
- **setup__floorp-browser-firefox-fork-AT10** (final, R2): "Block Ads, Cookie Banners & Trackers Across 5 Devices" -> "Floorp on Firefox 128 or newer: one licence, 5 devices"  
  Iteration: R1 caught a browser-swappable h2; R2 approved with a browser-only fact.
- **setup__floorp-browser-firefox-fork-AT11** (final, R2): "36,019 static declarativeNetRequest rules (20,000 EasyList ads & trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 queryTransform stripping 229 tracking parameters) plus 100 OTA delta rules and 10-minute background tab hibernation." -> "Add it to Floorp from Firefox Add-ons and get 7 days of Pro, no card. Then £1.99 for the first month and £4.99 a month, or £29.99 a year, with a 14-day refund."  
  Iteration: R1 caught a paragraph identical on all guides; R2 approved with the browser's install route first, prices per BRIEF.
- **setup__floorp-browser-firefox-fork-AT12** (final, R2): "Install in 1 click with no credit card needed." -> "Add it from Firefox Add-ons. No card for 7 days."  
  Iteration: R1 fixed store grammar and the 'AMO' jargon; R2 approved.
- **setup__floorp-browser-firefox-fork-AT13** (final, R2): "Keep renewals flat with 1-click portal cancellation." -> "£1.99 for month one, then £4.99 a month for Floorp and 4 more devices. Cancel in 1 click from your account."  
  Iteration: R1 replaced the raw '/login' path and added a browser fact; R2 approved.
- **setup__floorp-browser-firefox-fork-AT14** (final, R2): "14-Day Money-Back Guarantee" -> "Subline: "Floorp runs on desktop only". Button: "Copy install link"."  
  Iteration: R1 caught a false or cut-off subline; R2 approved (measured fit at 390px beside 'Copy install link'). New button is a proposal under CRM-install-param.
