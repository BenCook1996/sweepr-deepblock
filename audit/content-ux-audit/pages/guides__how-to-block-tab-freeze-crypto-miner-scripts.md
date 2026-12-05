# /guides/how-to-block-tab-freeze-crypto-miner-scripts: audit

- File: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html`
- Grade: **C**
- Pillars: A=C, B=C, C=C, D=C, E=C

**Rationale:** The 18 domains and IDs #101-#118 match extension/rules/cryptominers.json exactly, and the "no CPU profiler" note is honest. But the list is mostly services that no longer run (CoinHive shut down in March 2019), so "stops them before a single hash runs" oversells. No screenshot of Shift+Esc.

**Summary:** Transparent rule list, but it presents a list of mostly dead miner domains as current protection without saying so.

## AI tells and copy rewrites (draft round)

### miner-AT1 (Hype adjective)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:176` (hero intro)
- Before: "Hidden browser cryptojackers hijack visitor CPU cores via WebAssembly and WebSocket pools on shady streaming, torrent, or compromised sites. Here is how static DNR network blocking stops them before a single hash runs."
- Draft: "If your fan spins up on one site, a hidden miner may be using your CPU. Press Shift+Esc to find the tab. Sweepr DeepBlock blocks 18 known mining domains, but new miners on a site's own domain can still get through."

### miner-AT2 (Em-dash)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:218` (honest note)
- Before: "SWEEPR Deepblock v1.4.1 enforces domain-based network DNR blocking (plus OTA dynamicDnrRules updates)—it does not run a background real-time CPU profiler or Wasm instruction scanner."
- Draft: "Sweepr DeepBlock blocks known miner domains. It does not watch your CPU. If a site runs its own miner, Shift+Esc is how you catch it."

### miner-AT3 (Em-dash)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:241` (FAQ answer)
- Before: "No. Dedicated single-purpose CoinHive blockers duplicate what standard ad/malware DNR rulesets already do—and stacking extra extensions wastes memory and service-worker overhead."
- Draft: "No. A separate miner blocker repeats what your ad blocker already does. Two extensions also use more memory."

### miner-AT4 (Hedged/neutral)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:194` (domain list)
- Before: "coinhive.com, crypto-loot.com, webminepool.com, coinimp.com, minero.cc, authedmine.com, jsecoin.com, monerominer.rocks, webminerpool.com, cryptonoter.com, ppoi.org, cnhv.co, 2giga.link, xmr.omine.org, coin-hive.com, coin-have.com, deepminer.net, miner.pr0gramm.com"
- Draft: "Add one honest line above the list: "Many of these services have shut down (CoinHive closed in 2019). I keep them because old pages still call them.""

### miner-AT5 (Filler)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:181` (answer h2)
- Before: "How do I detect and block hidden in-browser crypto-mining scripts that freeze tabs and spike CPU?"
- Draft: "How do I find and stop a crypto miner in my browser?"

### miner-AT6 (Feature-not-outcome, Swap Test fail)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:253` (closing CTA block h2)
- Before: "Run Clean, Light Manifest V3 Filtering Across 5 Devices"
- Draft: "Block known miner scripts on up to 5 devices"

### miner-AT7 (Feature-not-outcome)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:254` (closing CTA block paragraph)
- Before: "36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer."
- Draft: "Sweepr DeepBlock blocks 18 known mining domains and puts idle tabs to sleep after 10 minutes. Free for 7 days, no card."

### miner-AT8 (Hype adjective, Swap Test fail)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:236` (FAQ section badge)
- Before: "Verified Research"
- Draft: "Delete the badge. The answers under it cite no sources."

### miner-AT9 (Filler)
- Where: `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:299` (Next Steps card 3 microcopy)
- Before: "Keep renewals flat with 1-click portal cancellation."
- Draft: "Cancel in one click from your account page."

## Proof of work to add

- Screenshot of Chrome Task Manager (Shift+Esc) sorted by CPU with one tab highlighted, in step 2.
- DevTools Network screenshot of a request to a listed miner domain shown as blocked (net::ERR_BLOCKED_BY_CLIENT), in the rules section.
- Date each domain was last seen serving a miner (or mark "inactive") next to the list, so "18 rules" is not read as 18 live threats.

## Content (UX writing principles)

- **principle:** Front-Load Information | **status:** Needs Work | **evidence:** Shift+Esc, the only step that helps with an unknown miner, is step 2 (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:228) and buried in the answer at website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:182. | **fix:** Answer box opens with "Press Shift+Esc" (AT1).
- **principle:** Front-Load Information | **status:** Fail | **evidence:** website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:162-168 #glueStatusCard sits above the breadcrumb and h1 (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:175); the direct answer box is at website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:181. Mobile doc height 6617px; at 390px the first screen is status card + breadcrumb + top of h1 (same markup as screenshots/guides__how-to-block-youtube-ads-chrome-manifest-v3-2026.mobile.fold.jpg). | **fix:** Move the answer box (line 181) to sit directly under the h1, above the intro paragraph. Move #glueStatusCard below the answer box and cut it to one line: "Checked on v1.4.1, 4 Dec 2026".
- **principle:** Use Plain, Everyday Language | **status:** Fail | **evidence:** computeFkglFromHtml: FKGL 10.49 over 387 words (target <= 8). website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:176 "WebAssembly and WebSocket pools"; website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:191 "script, xmlhttprequest, and websocket resource types". | **fix:** Lead each section with one plain sentence (what you will see, what to click). Move file names, rule IDs and API names into a collapsed <details><summary>How it works under the hood</summary> block at the end of each section.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/guides__how-to-block-tab-freeze-crypto-miner-scripts.json desktop: longLinesOver90ch=10, maxLineCh=91; main has max-w-5xl with text-sm body copy. | **fix:** Cap prose width: main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** countEmDashes: 2 em-dashes in website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html (house style: zero). | **fix:** Replace each em-dash with a full stop or a colon; see the em-dash rewrites in aiTells.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:182, website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:229 tells Mac users to press Alt+Shift+Z; extension/manifest.json:62-66 sets the Mac shortcut to MacCtrl+Shift+Z (Control, not Option). | **fix:** Write the shortcut as "Alt+Shift+Z (Windows, Linux) or Control+Shift+Z (Mac)" everywhere on the page.
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:227 the install link text is the raw path "/download" (82x20px, render tapSamples). | **fix:** Link text: "Add Sweepr DeepBlock to your browser", pointing to /download?install=1, styled as .btn.btn-go inside the step.

## UX laws

- **law:** Cognitive Bias | **status:** Needs Work | **evidence:** website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:176 "stops them before a single hash runs" framed against a list led by coinhive.com (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:194). | **fix:** AT1 + AT4 rewrites.
- **law:** Hick's Law | **status:** Needs Work | **evidence:** After the FAQ the reader meets the CTA block (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:253, 2 buttons), Related cards (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:262, 6 cards) and Next Steps (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:284, 3 cards): 11 choices in a row, two of them the same trial link. | **fix:** Keep the CTA block and the Related cards. Delete the Next Steps section; it repeats the CTA block.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/guides__how-to-block-tab-freeze-crypto-miner-scripts.json tapUnder24 desktop=1 mobile=1; samples: /download 82x20. These are inline links in step text (WCAG 2.5.8 inline exception applies) but they are the primary action of the step. | **fix:** Give step links a real target: main ol a { display:inline-block; padding-block:4px; min-height:24px; } and turn the step-1 link into a button (see actions).

## Responsive

- **viewport:** desktop | **issue:** 10 prose lines exceed 90 characters (max 91ch). | **evidence:** render/guides__how-to-block-tab-freeze-crypto-miner-scripts.json desktop.longLinesOver90ch / maxLineCh | **fix:** main .glass-card p, main .glass-card li { max-width: 68ch; }
- **viewport:** mobile | **issue:** Page is 6617px tall at 390px and the answer box starts below the first screen because the status card is first. | **evidence:** render/guides__how-to-block-tab-freeze-crypto-miner-scripts.json mobile.docHeightPx; website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:162-168 | **fix:** Move #glueStatusCard below the answer box; on mobile hide its second sentence: #glueStatusCard p { display:none } @media (max-width:640px).
- **viewport:** mobile | **issue:** 5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels). | **evidence:** render/guides__how-to-block-tab-freeze-crypto-miner-scripts.json mobile.fontUnder12=5 | **fix:** Raise .text-[11px] and .text-[10px] badges to 12px (text-xs) or delete the decorative badges (see deleteList).

## Privacy and pricing

- **issue:** The steps rely on Video & Page Ad Blocking and Auto-Hibernate Idle Tabs (pro_tab_and_ram_tamer), which are Pro entitlements that stop on day 8. The page never says so; Next Steps says only "Install in 1 click with no credit card needed." | **evidence:** extension/background.js:854-862 (buildFullProEntitlementsList: pro_ad_and_video_shield, pro_cookie_autoreject, pro_tracker_param_stripping, pro_element_zapper, pro_tab_and_ram_tamer); website/pricing.html:360 "After 7 days, pick a Pro plan to keep all filters active."; website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:294 | **fix:** Add one line under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **issue:** Mobile sticky bar sells a "14-Day Money-Back Guarantee" next to "Install Now" on a page whose CTA is a free no-card trial. Two different offers on one screen. | **evidence:** website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:335-338 | **fix:** Sticky bar copy: title "Sweepr DeepBlock", sub-line "Free for 7 days. No card.", button "Start free trial".

## Lifecycle

- **stage:** Discovery | **issue:** Reader has a hot laptop now; CTA asks for a trial before the free Shift+Esc fix is shown first. | **evidence:** website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:182 order | **fix:** Free diagnostic first, product second (AT1).

## Technical SEO

- **issue:** TechArticle dateModified is 2026-11-23 but the visible card says "Last verified 4 Dec 2026". Search engines and readers see two dates. | **evidence:** website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:36 (JSON-LD dateModified) vs website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:164 | **fix:** Set dateModified to the date in the visible card whenever the card date changes (one build-time constant for both).
- **issue:** No image inside <main>, so no image result, no ImageObject and nothing to show the step working. | **evidence:** render/guides__how-to-block-tab-freeze-crypto-miner-scripts.json desktop.images=0 | **fix:** Add the screenshots listed in proofOfWork as <img width height alt loading="lazy"> WebP files, one per step.

## What to delete / cut

- "v1.4.1 Architecture" pill (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:188): decorative.
- Table row "Ad & Popunder DNR Ruleset" (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:207): repeats the 20,000 figure already in the answer box.
- "Verified Research" badge (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:236): unbacked label; the answers cite no sources.
- Next Steps section (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:284-303): repeats the CTA block trial and pricing links (registry CL-P1-3, tribunal needed).
- Status card sentence "Tested against live ad scripts, cookie pop-ups, and tab memory limits..." (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:167): generic, pushes the h1 down; keep only the date line.

## Registry conflicts (tribunal)

- **registryId:** CL-2026-12-04 | **proposedChange:** Move #glueStatusCard (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:162) below the answer box and cut its second sentence. | **why:** It sits above the h1 and pushes the answer below the first mobile screen.
- **registryId:** CL-P1-3 | **proposedChange:** Delete the Next Steps section (nextStepHeading, website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:284). | **why:** Duplicates the CTA block; 11 end-of-page choices (Hick's Law).
- **registryId:** SEO-guides__how-to-block-tab-freeze-crypto-miner-scripts | **proposedChange:** Update TechArticle dateModified to match the visible verified date. | **why:** Schema and visible date disagree.

## Actions

- **P0** Put the answer first (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html; pillar B; Front-Load Information; effort Low, impact High): Move the answer box (line 181) directly under the h1; move #glueStatusCard (line 162) below it as a one-line date.
- **P0** Say what happens on day 8 (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html; pillar E; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Add under the step list: "These steps use Pro features. They are free for 7 days with no card. After day 7 you need a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. Cancel in one click at /login."
- **P0** Fix the Mac shortcut (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html; pillar B; Error Prevention; effort Low, impact Med): Replace each bare "Alt+Shift+Z" with "Alt+Shift+Z (Control+Shift+Z on Mac)".
- **P1** Label inactive miner domains (website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html; pillar A; Cognitive Bias; effort Low, impact Med): AT4 line above the list; proofOfWork item 3.
- **P2** Cap prose width at 68ch (website/style.css; pillar C; Write for Scannability; effort Low, impact Low): main .glass-card p, main .glass-card li, main header p { max-width: 68ch; }

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### miner-AT1 (hero intro, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:176`)
- **Before:** Hidden browser cryptojackers hijack visitor CPU cores via WebAssembly and WebSocket pools on shady streaming, torrent, or compromised sites. Here is how static DNR network blocking stops them before a single hash runs.
- **Final:** If your fan spins up on one site, a hidden miner may be using your CPU. Press Shift+Esc to find the tab. Sweepr DeepBlock blocks 18 known mining domains, but new miners on a site's own domain can still get through.
- **Iteration note:** R1 approved: passes the Topic Swap Test (fan + Shift+Esc + 18 mining domains) and states the limit honestly.

### miner-AT2 (honest note, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:218`)
- **Before:** SWEEPR Deepblock v1.4.1 enforces domain-based network DNR blocking (plus OTA dynamicDnrRules updates)—it does not run a background real-time CPU profiler or Wasm instruction scanner.
- **Final:** Sweepr DeepBlock blocks known miner domains. It does not watch your CPU. If a site runs its own miner, Shift+Esc is how you catch it.
- **Iteration note:** R1 approved: plain restatement of the honest limit with a concrete fallback (Shift+Esc).

### miner-AT3 (FAQ answer, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:241`)
- **Before:** No. Dedicated single-purpose CoinHive blockers duplicate what standard ad/malware DNR rulesets already do—and stacking extra extensions wastes memory and service-worker overhead.
- **Final:** No. Sweepr DeepBlock's 18 miner rules already block the domains a CoinHive blocker would. A second extension only adds memory use.
- **Iteration note:** R1 caught: 'repeats what your ad blocker already does' assumes every blocker covers miners; R2 fixed it and was approved.

### miner-AT4 (domain list, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:194`)
- **Before:** coinhive.com, crypto-loot.com, webminepool.com, coinimp.com, minero.cc, authedmine.com, jsecoin.com, monerominer.rocks, webminerpool.com, cryptonoter.com, ppoi.org, cnhv.co, 2giga.link, xmr.omine.org, coin-hive.com, coin-have.com, deepminer.net, miner.pr0gramm.com
- **Final:** Add one honest line above the list: "Many of these services have shut down (CoinHive closed in 2019). I keep them because old pages still call them."
- **Iteration note:** R1 approved: adds an honest note that CoinHive closed in 2019, which explains why a dead list still earns its place.

### miner-AT5 (answer h2, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:181`)
- **Before:** How do I detect and block hidden in-browser crypto-mining scripts that freeze tabs and spike CPU?
- **Final:** How do I find and stop a crypto miner in my browser?
- **Iteration note:** R1 approved: a 21-word question cut to a plain search query.

### miner-AT6 (closing CTA block h2, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:253`)
- **Before:** Run Clean, Light Manifest V3 Filtering Across 5 Devices
- **Final:** Block known miner scripts on up to 5 devices
- **Iteration note:** R1 approved: page-specific outcome heading.

### miner-AT7 (closing CTA block paragraph, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:254`)
- **Before:** 36,019 static declarativeNetRequest rules (20,000 EasyList ads/trackers, 12,000 EasyPrivacy, 4,000 Regional DE/FR/ES, 18 cryptominers, 1 tracking-param stripper (229 params)), automatic cookie banner rejection, Element Zapper, and Total Tab & RAM Tamer.
- **Final:** Sweepr DeepBlock blocks 18 known mining domains and puts idle tabs to sleep after 10 minutes. Free for 7 days, no card.
- **Iteration note:** R1 approved: two DeepBlock facts (18 domains, 10-minute sleep) replace the generic rule dump.

### miner-AT8 (FAQ section badge, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:236`)
- **Before:** Verified Research
- **Final:** Delete the badge. The answers under it cite no sources.
- **Iteration note:** R1 approved the deletion: the 'Verified Research' label sits over uncited answers, so cutting it removes an unbacked trust claim.

### miner-AT9 (Next Steps card 3 microcopy, `website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html:299`)
- **Before:** Keep renewals flat with 1-click portal cancellation.
- **Final:** £1.99 for your first month, then £4.99 a month or £29.99 a year to keep miner blocking and tab sleep after day 7. Cancel in one click.
- **Iteration note:** R1 caught a generic cancel line that would fit any product; R2 leads with canonical pricing (£1.99, £4.99, £29.99) and names the feature that is locked after day 7.
