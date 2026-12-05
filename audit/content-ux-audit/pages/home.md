# home (/)

**File:** `website/index.html`  
**Grade:** D  
**Pillar grades:** A: C, B: C, C: C, D: C, E: D

**Rationale:** Real proof exists (Chrome Task Manager 41,924K capture, DevTools blocked-request capture, named sole trader), but the hero, features band and suite card fail the Competitor Swap Test, the 6-step demo pairs captions with the wrong screenshots, the trial copy hides that blocking stops on day 8, and iPhone visitors are routed into a loop that ends on /pricing. Templated 3-card icon grid and an obsidian gradient upsell card keep it at C. [Verifier: lowered from C because the homepage demo (index.html:340, :403) sells AI-slop search filtering that v1.4.1 does not have; a false feature claim on the highest-traffic page is trust-eroding (D), consistent with the /vs pages carrying the same step]

**Summary:** A credible skeleton with genuine screenshots, undermined by generic feature copy, a mismatched demo, a fake 'offer reserved' banner and no working path for phone visitors.

## AI tells and Swap Test failures

### home-AT1 (AI cliche, Swap Test FAIL)
- Location: `website/index.html:444` (#features h2)
- Before: "Everything You Need for a Cleaner, Safer Web"
- Draft (round 1): "Four jobs, one extension: ads, cookie banners, link trackers, idle tabs"
- Status: draft

### home-AT2 (Hype adjective, Swap Test FAIL)
- Location: `website/index.html:445` (#features subhead)
- Before: "Works quietly in the background without slowing down your computer, keeping your browsing fast and private across all your devices."
- Draft (round 1): "The extension itself used 41,924K of memory in my Chrome Task Manager test. Filtering runs inside your browser, so your pages are not sent to me."
- Status: draft

### home-AT3 (Hype adjective, Swap Test FAIL)
- Location: `website/index.html:456` (features card 1 body)
- Before: "Stops annoying video ads and flashing banners while automatically closing cookie pop-ups for you so pages never freeze."
- Draft (round 1): "Blocks ad requests with 36,019 built-in browser rules before they load. Clicks Reject All on 160 named cookie banner tools."
- Status: draft

### home-AT4 (Feature-not-outcome, Swap Test FAIL)
- Location: `website/index.html:478` (features card 3 body)
- Before: "Keeps playback smooth against anti-adblock overlays, hides stubborn page distractions with 1-click Element Zapper, and automatically hibernates idle background tabs to save memory."
- Draft (round 1): "Hides 'turn off your ad blocker' walls. Right-click anything to zap it. Tabs you have not touched for 10 minutes go to sleep and free their memory."
- Status: draft

### home-AT5 (Filler)
- Location: `website/index.html:233` (glue status card body)
- Before: "I test Sweepr DeepBlock v1.4.1 against YouTube, Google search, and cookie banners. Run the 8-point adblock test lab in under 30 seconds."
- Draft (round 1): "I test every release on YouTube, Google search and real cookie banners. Check your own browser in my 8-point test lab. It takes 30 seconds."
- Status: draft

### home-AT6 (Swap Test fail, Swap Test FAIL)
- Location: `website/index.html:241` (hero h1)
- Before: "Watch YouTube & Browse Without Ads or Cookie Pop-Ups."
- Draft (round 1): "Watch YouTube & Browse Without Ads or Cookie Pop-Ups. (keep h1, registry SEO-home; carry specificity in the subhead below instead)"
- Status: draft

### home-AT7 (Swap Test fail, Swap Test FAIL)
- Location: `website/index.html:245` (hero subhead)
- Before: "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs."
- Draft (round 1): "Sweepr DeepBlock blocks YouTube and web ads, clicks Reject All on cookie banners for you, strips 229 tracking tags from links and puts tabs to sleep after 10 idle minutes."
- Status: draft

### home-AT8 (Hedged/neutral)
- Location: `website/index.html:274` (trial microcopy under CTA)
- Before: "Every fresh install gives you 7 days of full Pro tools with no credit card needed. After 7 days, you can view Pro plans from £1.99 with a 14-day refund promise."
- Draft (round 1): "You get every Pro tool free for 7 days. No card, no email. On day 8 blocking pauses until you add a key. Plans start at £1.99 for the first month."
- Status: draft

### home-AT9 (Hype adjective)
- Location: `website/index.html:216` (#resumeOrderBanner)
- Before: "Your 50% Off Sweepr DeepBlock Pro offer is still reserved."
- Draft (round 1): "You started an order earlier. Pick up where you left off?"
- Status: draft

### home-AT10 (AI cliche, Swap Test FAIL)
- Location: `website/index.html:401` (demo step 2 title)
- Before: "2. YouTube Ads Blocked Native"
- Draft (round 1): "2. YouTube ads blocked before the video starts"
- Status: draft

### home-AT11 (Filler)
- Location: `website/index.html:402` (demo step 3 desc)
- Before: "The extension picks Reject All across 160 cookie pop-up frameworks without clicking."
- Draft (round 1): "It finds the Reject All button on 160 named cookie banner tools and clicks it for you."
- Status: draft

### home-AT12 (AI cliche, Swap Test FAIL)
- Location: `website/index.html:403` (demo step 4 title)
- Before: "4. AI Search Slop Cleansed"
- Draft (round 1): "4. AI spam sites hidden from Google results"
- Status: draft

### home-AT13 (Hype adjective, Swap Test FAIL)
- Location: `website/index.html:404` (demo step 5 desc)
- Before: "Idle background tabs sleep cleanly so your laptop stays fast and cool."
- Draft (round 1): "Tabs you leave alone for 10 minutes are put to sleep with Chrome's own tab discard, so they stop using memory."
- Status: draft

### home-AT14 (Hedged/neutral)
- Location: `website/index.html:405` (demo step 6 desc)
- Before: "Over 229 UTM and fbclid tracking parameters are removed before requests leave your device."
- Draft (round 1): "229 tracking tags such as utm_source, fbclid and gclid are cut from links before the request leaves your browser."
- Status: draft

### home-AT15 (Feature-not-outcome, Swap Test FAIL)
- Location: `website/index.html:487-491` (suite upsell card)
- Before: "Sweepr DeepBlock Pro (incl. Tab & RAM Tamer) + VPN + Cleaner ... All 4 apps across 5 devices for £89.99/yr"
- Draft (round 1): "Complete Suite: Sweepr DeepBlock Pro, Sweepr VPN and Sweepr Cleaner on 5 devices for £89.99 a year."
- Status: draft

### home-AT16 (AI cliche, Swap Test FAIL)
- Location: `website/index.html:285` (hero scanner link)
- Before: "Run Live Shield Benchmark →"
- Draft (round 1): "Test your browser in 30 seconds →"
- Status: draft

### home-AT17 (Feature-not-outcome)
- Location: `website/index.html:265 + nav.js:418 + index.html:313` (hero CTA label on iPhone)
- Before: "Safari (iOS Status) & Downloads"
- Draft (round 1): "Send me the desktop link"
- Status: draft

### home-AT18 (Filler)
- Location: `website/index.html:364` (captures section h2)
- Before: "Verified v1.4.1 Product & Browser Captures"
- Draft (round 1): "Screenshots from my own test machine"
- Status: draft

## Proof of work to add

- Replace the 6-step demo images (index.html:400-405) with one capture per step: step 3 currently shows the DevTools network panel for 'Cookie banners', step 6 reuses the same DevTools image. Capture a real BBC or Guardian cookie banner before/after, and an address bar before/after with utm_source and fbclid stripped.
- Add a dated 50-tab RAM test to the 'Clean Links and Less RAM' bullet: Chrome Task Manager total memory with Tab & RAM Tamer off vs on after 10 idle minutes, same machine, linked to /benchmarks.csv.
- Replace the store slide-4 graphic with a dated before/after of a feature v1.4.1 ships (for example the cookie banner on bbc.co.uk with the extension off, then on). Do not show search filtering: v1.4.1 has none (BRIEF correction).
- Link the Chrome Web Store reviews page and show the real star count and review count next to the founder block (do not invent; pull the live figure on the day you publish).

## Content issues (UX writing)

- **Front-Load Information** (Fail): index.html:228-238 glue card and device badge sit above the h1; mobile fold (screenshots/home.mobile.fold.jpg) shows no CTA except the sticky bar. Fix: Move #glueStatusCard below the CTA row (after line 275) and shorten it to one line.
- **Provide Helpful Microcopy at Friction Points** (Fail): index.html:274 never says that blocking stops on day 8 (faq/is-sweepr-deepblock-free.html:142 confirms 'ad blocking and Pro tools pause'). Fix: Use AT8 draft so the day-8 gate is stated before install.
- **Focus on User Outcomes, Not Features** (Needs Work): index.html:455-478 cards list feature names; features h2 is generic. Fix: Rewrite cards per AT3/AT4, lead each with the user result and the mechanism.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): First-person 'I' at 233 and 393, but features band 444-478 switches to faceless marketing voice; brand rendered 'SWEEPR Deepblock' in nav.js:155 ticker elsewhere. Fix: Keep the 'I' voice in the features band and use 'Sweepr DeepBlock' everywhere.
- **Eliminate Redundancy** (Needs Work): Trial stated 4 times above the fold area (badge 238, CTA 265, microcopy 274, demo step 1 400); 'Included in Pro' badge on all 3 cards 453/464/475. Fix: Keep the trial in the CTA and one microcopy line; delete the per-card 'Included in Pro' badges.
- **Prioritize Action-Oriented Labels** (Needs Work): iPhone label 'Safari (iOS Status) & Downloads' (index.html:313, nav.js:418); 'Run Live Shield Benchmark' (285). Fix: Use AT16/AT17 drafts.

## UX law issues

- **Choice Overload** (Needs Work): Above fold desktop: 8 CTAs (render/home.json desktop.aboveFoldCtas) plus 4 text links at 281-290. Fix: Keep 'Add to browser' + 'Compare plans'; move benchmark, uBO and test-lab links into one 'Proof' row under the captures section.
- **Mental Model** (Fail): Demo step 3 'Cookie Banners Auto-Rejected' shows a DevTools network image (index.html:402); step 6 reuses it (405). Fix: One accurate image per step (see proof of work).
- **Cognitive Bias** (Fail): index.html:216 'offer is still reserved' implies scarcity; the annual price is always £29.99 and banner also shows after any /order visit (index.html:59). Fix: Replace with neutral resume copy (AT9) and drop the 'deepblock_visited_order' trigger.
- **Flow** (Fail): iPhone: hero CTA -> /download?platform=ios (index.html:316) -> primary button href '/pricing' (download.html:473, 754). Fix: Give iOS/Android-without-Firefox visitors a 'Send me the desktop link' email or copy-link action instead of a loop.
- **Information Scent** (Needs Work): Nav dropdown item 'Total Tab & RAM Tamer' links to /pricing (index.html:151-163). Fix: Point it to the RAM Tamer section of a feature page or rename it 'Pricing'.
- **Selective Attention** (Needs Work): Pulse-style status dots at 237, 279 and 215 with no live state. Fix: Remove the decorative dots.
- **Fitts's Law** (Needs Work): render/home.json desktop.tapUnder24=9 (e.g. '14-day money-back guarantee 176x15'). Fix: Add py-3 inline-flex min-h-[44px] to #heroScannerStatusText links and the 289-290 links.
- **Peak-End Rule** (Needs Work): Page ends on a dark obsidian upsell (482-499) then a 18-link SEO footer. Fix: End with a plain install CTA block repeating the trial and day-8 terms.

## Responsive

- **mobile**: Hero CTA is below the fold; first screen is the glue card, badge, h1 and bullets (evidence: screenshots/home.mobile.fold.jpg; render/home.json mobile.aboveFoldCtas = EN, Login, Install Now). Fix: Hide #glueStatusCard below sm (class 'hidden sm:block') and move the device badge under the CTA.
- **mobile**: Sticky 'Install Now' bar on a phone promises an install that cannot happen on iOS (evidence: index.html:537 + nav.js:410). Fix: On iOS change the sticky label to 'Email me the link' and open a mailto or a /api endpoint that sends the /download URL.
- **desktop**: Hero h1 wraps to 4 lines and splits 'Pop-Ups' across lines (evidence: screenshots/home.desktop.fold.jpg; class lg:text-[46px] at index.html:240). Fix: Set lg:col-span-6 on the text column (line 227) and lg:text-[42px] so the h1 fits 3 lines.
- **tablet**: 4 small text links under 24px tall (evidence: render/home.json tablet.tapUnder24=9). Fix: Same min-h-[44px] fix as Fitts's Law.

## Privacy and pricing trust

- 'Zero browsing data collected' sits next to a GA4 tag proxied through /metrics so it works even in Brave and strict blockers (evidence: index.html:85-115, nav.js:51, nav.js:472 page_view_verified sends referrer, utm and AI-referrer). Fix: State exactly what the site measures on /privacy and change the link text to 'The extension sends me none of your browsing'. Consider dropping GA4 for the first-party /api/analytics/event beacon only.
- Suite card says 'All 4 apps' but the canonical suite is 3 products (Pro + VPN + Cleaner) (evidence: index.html:491). Fix: Use AT15 draft; never count RAM Tamer as an app.
- Day-8 gate not disclosed before install (evidence: index.html:274). Fix: AT8 draft.
- Strikethrough '£164.97/yr standalone' has no breakdown of VPN and Cleaner prices (evidence: index.html:491). Fix: Show the three standalone prices or remove the strikethrough.

## SaaS lifecycle

- **Discovery**: Hero does not say what happens on day 8, so the first gate surprises users (evidence: index.html:274). Fix: AT8.
- **Signup/Checkout**: Suite upsell shown before the visitor has seen DeepBlock work (evidence: index.html:482-499). Fix: Move the suite card to /pricing only.
- **Onboarding**: No mobile fallback: phone visitors cannot carry the install to a desktop (evidence: index.html:306-318). Fix: Add 'Email me the link' capture with explicit consent text, or a copy-link button with the URL sweeprdeepblock.com/download.

## Technical and SEO

- Two near-identical inline UA/mobile scripts plus nav.js do the same CTA rewrite three times, with conflicting labels ('Install for Firefox on Android' vs 'Install on Firefox for Android') (evidence: index.html:293-327, 542-561, nav.js:409-419). Fix: Delete both inline scripts; keep the nav.js branch as the single source.
- og:image is a generic og-image.png, not a product capture (evidence: index.html:35). Fix: Use a 1200x630 crop of the before/after capture.
- Dropdown icon set mixes a lightning bolt for a comparison and a shield-check for RAM Tamer (evidence: index.html:139-155). Fix: Drop icons from the dropdown items; text labels are enough.

## What to delete / cut

- #resumeOrderBanner false-scarcity copy (index.html:212-223) and its 'deepblock_visited_order' trigger (59-61): manipulative and fires without a real draft.
- Per-card 'Included in Pro' badges (index.html:453, 464, 475): every feature is Pro, so the badge says nothing.
- Decorative status dots (index.html:237, 279): fake live indicators.
- Inline duplicate UA scripts (index.html:293-327 and 542-561): nav.js already does this.
- Suite obsidian gradient card (index.html:482-499): off-brand dark gradient, premature upsell; keep it on /pricing only.
- Second link row 'v1.4.1 MV3 Benchmarks / Compare vs uBlock Origin Lite' (index.html:288-291): fourth row of links under the CTA.

## Registry conflicts (to tribunal)

- **SEO-home**: Keep h1 and title unchanged; only subhead and body copy change. Logged because the subhead is the canonical SVO sentence from notes.md. Why: CL-notes-SOT defines the unified SVO sentence; adding numbers to it changes a canonical fact string.
- **CRM-event-demo_step_completed**: Swap demo images per step; keep the event name and step_index/step_title params, but step_title strings will change. Why: Event params feed demo funnel reports.
- **CRM-install-param**: On iOS replace the /download?platform=ios hero href with an 'Email me the link' action. Why: CRM-install-param says keep /download?install= names; this removes one entry path for iOS only.
- **CRM-ga4-firstparty**: Reword 'Zero browsing data collected' and document GA4 proxy, or remove GA4 from the homepage. Why: Changelog P0-5 requires GA4 stay gated behind BOT_UA_RE; removal touches the transport.

## Actions

### P0

- **State the day-8 gate in hero microcopy** [E / Provide Helpful Microcopy at Friction Points; effort Low, impact High; website/index.html]: Replace index.html:274 text with AT8 draft.
- **Fix the iPhone dead loop** [E / Flow; effort Med, impact High; website/index.html, website/nav.js, website/download.html]: On iOS set hero and sticky CTA to 'Send me the desktop link' opening a small form (email field + 'I want one email with the link' checkbox, unticked) or a copy-link button; never point to /pricing.
- **Remove fake 'offer reserved' banner** [D / Cognitive Bias; effort Low, impact Med; website/index.html]: Delete lines 212-223 and 43-64, or show AT9 copy only when a real draft exists.

### P1

- **Match each demo step to the right capture** [A / Mental Model; effort Med, impact High; website/index.html]: New captures for steps 2,3,4,6; update the steps array at 399-406.
- **Rewrite features band with mechanism-first copy** [A / Focus on User Outcomes, Not Features; effort Low, impact Med; website/index.html]: Apply AT1-AT4; delete per-card badges.
- **Get the CTA above the mobile fold** [E / Front-Load Information; effort Low, impact High; website/index.html]: Add 'hidden sm:block' to #glueStatusCard and move the device badge under the CTA row.

### P2

- **Collapse duplicate UA scripts** [E / Occam's Razor; effort Low, impact Low; website/index.html]: Delete index.html:293-327 and 542-561.
- **Correct suite app count** [A / Cognitive Bias; effort Low, impact Med; website/index.html]: Use AT15; remove or break down the £164.97 anchor.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### home-AT1 (#features h2, `website/index.html:444`)
- **Before:** Everything You Need for a Cleaner, Safer Web
- **Final:** Your browser runs all 36,019 rules. Your pages never reach my servers.
- **Iteration note:** R1 cut a repeat of the hero list and the "X, one Y" cadence; R2 caught a swap-test fail; R3 approved with the 36,019-rule count.

### home-AT2 (#features subhead, `website/index.html:445`)
- **Before:** Works quietly in the background without slowing down your computer, keeping your browsing fast and private across all your devices.
- **Final:** Filtering runs inside your browser, so your pages are never sent to me. In my Chrome Task Manager test it used about 41 MB (see the capture above).
- **Iteration note:** R1 cut the "41,924K" jargon and the implied v1.4.1 capture, front-loaded the on-device point; R2 approved with the link to the capture above.

### home-AT3 (features card 1 body, `website/index.html:456`)
- **Before:** Stops annoying video ads and flashing banners while automatically closing cookie pop-ups for you so pages never freeze.
- **Final:** Blocks ad and tracker requests, including YouTube and other video ads, with 36,019 rules that your browser runs itself. Clicks Reject All on 160 cookie banner systems.
- **Iteration note:** R1 caught missing video ads and the misleading "built-in browser rules"; R2 approved with the rules-run-by-your-browser mechanism and 160 cookie banner systems.

### home-AT4 (features card 3 body, `website/index.html:478`)
- **Before:** Keeps playback smooth against anti-adblock overlays, hides stubborn page distractions with 1-click Element Zapper, and automatically hibernates idle background tabs to save memory.
- **Final:** Stops sites spotting the blocker, so 'turn off your ad blocker' walls do not load. Right-click any box to hide it. Tabs you have not touched for 10 minutes go to sleep and free their memory.
- **Iteration note:** R1 replaced "zap" jargon and added the DeepStealth mechanism (deepstealth-main.js runs before anti-adblock scripts); R2 approved.

### home-AT5 (glue status card body, `website/index.html:233`)
- **Before:** I test Sweepr DeepBlock v1.4.1 against YouTube, Google search, and cookie banners. Run the 8-point adblock test lab in under 30 seconds.
- **Final:** I test every release on YouTube, Google search and real cookie banners. Check your own browser in my 8-point test lab. It takes 30 seconds.
- **Iteration note:** R1 approved: dropped the version string (one capture is v1.4.0), kept the 8-point lab as the specific proof; keep the /tools/test-lab link on "8-point test lab".

### home-AT6 (hero h1, `website/index.html:241`)
- **Before:** Watch YouTube & Browse Without Ads or Cookie Pop-Ups.
- **Final:** Watch YouTube & Browse Without Ads or Cookie Pop-Ups.
- **Iteration note:** R1 kept the protected h1 unchanged (registry SEO-home, primary keyword "YouTube ... Without Ads"); specificity moves to the subhead.

### home-AT7 (hero subhead, `website/index.html:245`)
- **Before:** Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs.
- **Final:** Sweepr DeepBlock blocks YouTube and web ads and clicks Reject All on cookie banners. It also strips 229 tracking tags from links and sleeps tabs left idle for 10 minutes.
- **Iteration note:** R1 split a 30-word sentence for FKGL and flagged the canonical SVO sentence; R2 approved, pending tribunal under CL-notes-SOT / SEO-home.

### home-AT8 (trial microcopy under CTA, `website/index.html:274`)
- **Before:** Every fresh install gives you 7 days of full Pro tools with no credit card needed. After 7 days, you can view Pro plans from £1.99 with a 14-day refund promise.
- **Final:** Every Pro tool is free for 7 days, no card. On day 8 blocking pauses until you add a key. <a href="/pricing">Plans</a> start at £1.99 for month 1, then £4.99 a month. 14-day refund.
- **Iteration note:** R1 cut the unverified "no email", added "then £4.99" against UK drip pricing and kept the /pricing link and 14-day refund; R2 approved.

### home-AT9 (#resumeOrderBanner, `website/index.html:216`)
- **Before:** Your 50% Off Sweepr DeepBlock Pro offer is still reserved.
- **Final:** You started an order earlier. Pick up where you left off?
- **Iteration note:** R1 approved: removed the unbacked "50% off reserved" claim; calm, true for the 30-minute order draft (order.html:920).

### home-AT10 (demo step 2 title, `website/index.html:401`)
- **Before:** 2. YouTube Ads Blocked Native
- **Final:** 2. YouTube ads blocked
- **Iteration note:** R1 caught the title repeating its own description; R2 approved the short title.

### home-AT11 (demo step 3 desc, `website/index.html:402`)
- **Before:** The extension picks Reject All across 160 cookie pop-up frameworks without clicking.
- **Final:** It finds the Reject All button on 160 named cookie banner tools and clicks it for you.
- **Iteration note:** R1 approved: matches content script (rejectBtn.click(), deepblock-content.js:788) and the 160 CMP fact; removed the false "without clicking".

### home-AT12 (demo step 4 title, `website/index.html:403`)
- **Before:** 4. AI Search Slop Cleansed
- **Final:** [DELETE] v1.4.1 has no search-result filtering (BRIEF correction, background.js:290-300); remove demo step 4 and slide-4 image, renumber steps 5-6 to 4-5.
- **Iteration note:** R1 rejected a rewrite that claimed search filtering v1.4.1 does not have (BRIEF correction); R2 approved deleting demo step 4 and renumbering.

### home-AT13 (demo step 5 desc, `website/index.html:404`)
- **Before:** Idle background tabs sleep cleanly so your laptop stays fast and cool.
- **Final:** Leave a tab alone for 10 minutes and Sweepr DeepBlock puts it to sleep with your browser's own tab discard, so it stops using memory.
- **Iteration note:** R1 caught "Chrome's own" (wrong on Firefox/Edge/Opera) and passive voice; R2 approved.

### home-AT14 (demo step 6 desc, `website/index.html:405`)
- **Before:** Over 229 UTM and fbclid tracking parameters are removed before requests leave your device.
- **Final:** 229 tracking tags such as utm_source, fbclid and gclid are cut from links before the request leaves your browser.
- **Iteration note:** R1 approved: replaced "Over 229" (false, it is exactly 229) and checked utm_source, fbclid, gclid are in rules/tracker_params.json.

### home-AT15 (suite upsell card, `website/index.html:487-491`)
- **Before:** Sweepr DeepBlock Pro (incl. Tab & RAM Tamer) + VPN + Cleaner ... All 4 apps across 5 devices for £89.99/yr
- **Final:** Complete Suite: Sweepr DeepBlock Pro, Sweepr VPN and Sweepr Cleaner on 5 devices for £89.99 a year.
- **Iteration note:** R1 approved: dropped the unverifiable £164.97 standalone anchor and "4 apps" count; matches canonical Suite fact. Put "Complete Suite" in the h3 and the rest in the p.

### home-AT16 (hero scanner link, `website/index.html:285`)
- **Before:** Run Live Shield Benchmark →
- **Final:** Test your browser in 30 seconds →
- **Iteration note:** R1 approved: "Live Shield Benchmark" jargon replaced with what the link does and how long it takes.

### home-AT17 (hero CTA label on iPhone, `website/index.html:265 + nav.js:418 + index.html:313`)
- **Before:** Safari (iOS Status) & Downloads
- **Final:** iPhone: see install options
- **Iteration note:** R1 caught an invented "send me the link" feature; R2 approved a label that matches the /download?platform=ios target.

### home-AT18 (captures section h2, `website/index.html:364`)
- **Before:** Verified v1.4.1 Product & Browser Captures
- **Final:** Screenshots from my own test machine
- **Iteration note:** R1 approved: dropped the "Verified v1.4.1" claim, which was wrong for the v1.4.0 Task Manager capture.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because the homepage demo (index.html:340, :403) sells AI-slop search filtering that v1.4.1 does not have; a false feature claim on the highest-traffic page is trust-eroding (D), consistent with the /vs pages carrying the same step
- Added privacy/pricing finding: False feature claim on the homepage: demo step 4 "AI Search Slop Cleansed" says "Low-quality AI spam domains are filtered out of Google search results." v1.4.1 has no search-result filtering. Evidence: website/index.html:340 (button "4. AI Slop"), website/index.html:403 (steps[3]); BRIEF correction (4 Dec): AI-slop/scam search filtering and fake-shop warnings are not implemented in v1.4.1; extension/background.js:290-300 only stores a remote extraSlopDomains list and no content script filters results or warns about shops. Fix: Delete the button at website/index.html:340 and steps[3] at website/index.html:403 (aiTells home-AT12 final); renumber to 5 steps and update #demoStepCounter to "of 5".
- Added registry conflict `CL-P1-3`: 6-step homepage demo becomes 5 steps (delete step 4, website/index.html:340 and :403). Why: Step 4 sells unimplemented AI-slop filtering.
- Added action (P0) **Delete the AI-slop demo step**: Remove website/index.html:340 and the steps[3] object at website/index.html:403; renumber steps 5-6 to 4-5. demo_step_completed step indexes shift: tribunal CL-P1-3 and CRM-event-demo_step_completed.
- Corrected proofOfWork[2] -> "Replace the store slide-4 graphic with a dated before/after of a feature v1.4.1 ships (for example the cookie banner on bbc.co.uk with the extension off, then on). Do not show search filtering: v1.4.1 has none (BRIEF correction)."
