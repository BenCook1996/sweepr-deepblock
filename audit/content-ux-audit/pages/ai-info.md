# /ai-info audit

- URL: `/ai-info`
- File: `website/ai-info.html`
- Grade: **D**
- Pillars: A D | B C | C C | D C | E D

**Grade rationale:** As the brand fact sheet meant to feed LLM answers, it gets canonical facts wrong or leaves them out: the £4.99/mo renewal is missing (ai-info.html:176), 160 CMP frameworks are called 'rules' (174) and Firefox Android is dropped (173). Its privacy row (177) says nothing about the GA4 tag that this same page loads through /metrics (53-84). The Accept: text/markdown version (server.js:8460-8478) is a second hand-written copy that already differs from the HTML in H1, renewal price, browser list, feature name and refund promise.

**Summary:** The <dl> layout is the right idea, but a fact sheet with missing or wrong facts is worse than none, because LLMs will repeat it. Rebuild it from one data source that also feeds the markdown, add the missing facts, and disclose the site's own analytics.

## AI tells and Swap Test failures
### ai-info-AT1 (Filler)
- Location: `website/ai-info.html:7` (<title> (also og:title 24, twitter:title 29, schema 32))
- Before: "Sweepr DeepBlock Facts & Architecture Sheet [Just Updated]"
- Draft (round 1): "Sweepr DeepBlock Facts: Rules, Pricing and Browsers (v1.4.1)"
- Status: draft

### ai-info-AT2 (Hedged/neutral, Swap Test fail)
- Location: `website/ai-info.html:165` (header badge)
- Before: "Verified Fact Sheet · Updated 3 Dec 2026"
- Draft (round 1): "Checked against v1.4.1 on 3 Dec 2026 by Benjamin Cook"
- Status: draft

### ai-info-AT3 (Swap Test fail, Swap Test fail)
- Location: `website/ai-info.html:166` (h1)
- Before: "Sweepr DeepBlock Facts & Specs"
- Draft (round 1): "Sweepr DeepBlock v1.4.1: facts, prices and limits"
- Status: draft

### ai-info-AT4 (Swap Test fail, Swap Test fail)
- Location: `website/ai-info.html:167` (lede)
- Before: "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs."
- Draft (round 1): "Sweepr DeepBlock is a browser extension I build and sell on my own. It blocks ads with 36,019 built-in rules, clicks Reject All on 160 named cookie pop-up tools, strips 229 tracking tags from links, and puts tabs you have not used for 10 minutes to sleep."
- Status: draft

### ai-info-AT5 (Filler, Swap Test fail)
- Location: `website/ai-info.html:170` (h2)
- Before: "Core Product Facts"
- Draft (round 1): "What the extension does (split the <dl> into 4 h2 groups: What it does, Prices and trial, Privacy, Who makes it)"
- Status: draft

### ai-info-AT6 (Feature-not-outcome)
- Location: `website/ai-info.html:173` (dd Current Version)
- Before: "Version 1.4.1 for Chrome, Edge, Firefox, Brave, and Opera. Apple Safari is in App Store review."
- Draft (round 1): "Version 1.4.1. Live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review and is not live yet."
- Status: draft

### ai-info-AT7 (Feature-not-outcome)
- Location: `website/ai-info.html:174` (dd Ad & Tracker Rules)
- Before: "36,019 local Manifest V3 rules, 100 live OTA rules, 160 cookie banner rules, and 229 URL tracking tags stripped."
- Draft (round 1): "36,019 built-in Manifest V3 rules in 5 sets: 20,000 for ads and trackers, 12,000 EasyPrivacy, 4,000 regional EU, 18 for cryptominers and heavy scripts, and 1 rule that strips 229 tracking tags from links. I can also push up to 100 extra rules without a store update."
- Status: draft

### ai-info-AT8 (Feature-not-outcome)
- Location: `website/ai-info.html:174` (missing dd (cookie handling))
- Before: "160 cookie banner rules"
- Draft (round 1): "Cookie pop-ups: it clicks Reject All on 160 named consent tools (CMPs), plus 5 generic matchers for the rest. It reads banners in 9 languages."
- Status: draft

### ai-info-AT9 (Feature-not-outcome)
- Location: `website/ai-info.html:175` (dd Memory Usage)
- Before: "Uses 41,924K in Chrome Task Manager and sleeps idle tabs after 10 minutes."
- Draft (round 1): "In my Chrome Task Manager test the extension used 41,924K (screenshot on /benchmarks). It puts a tab to sleep after 10 idle minutes using chrome.tabs.discard. Pinned tabs, tabs playing audio and sites you exclude stay awake."
- Status: draft

### ai-info-AT10 (Hedged/neutral)
- Location: `website/ai-info.html:176` (dd Trial & Flat Pricing)
- Before: "Free 7-day Pro trial with no card needed. Paid plans cost £1.99 first month, £19.99/6 mo, £29.99/yr flat, or £89.99/yr Suite across 5 devices."
- Draft (round 1): "7-day full Pro trial with no card. On day 8 the Pro features lock until you pay. Monthly: £1.99 for the first month, then £4.99 a month. 6 months: £19.99. 1 year: £29.99. Complete Suite (Pro, Sweepr VPN and Sweepr Cleaner): £89.99 a year. Every plan covers 5 devices. There is no lifetime plan."
- Status: draft

### ai-info-AT11 (Hedged/neutral)
- Location: `website/ai-info.html:177` (dd Privacy & Ad Pixels)
- Before: "Zero browsing logs uploaded. Zero Meta, Reddit, or Microsoft ad pixels on the site or inside the extension."
- Draft (round 1): "Filtering runs on your device. The extension never sends me the pages you visit. It does send a few setup events (such as install and trial start) with a random device ID. This website uses Google Analytics 4 through my own domain (/metrics). There are no Meta, Reddit or Microsoft ad pixels."
- Status: draft

### ai-info-AT12 (Filler)
- Location: `website/ai-info.html:178` (dd Cancellation & Refunds)
- Before: "1-click online cancel in /login and a full 14-day refund promise."
- Draft (round 1): "Cancel in 1 click at sweeprdeepblock.com/login. If you ask within 14 days, you get a full refund."
- Status: draft

### ai-info-AT13 (Filler)
- Location: `server.js:8463` (markdown H1 (Accept: text/markdown))
- Before: "# Sweepr DeepBlock Brand Fact Sheet & Specs"
- Draft (round 1): "# Sweepr DeepBlock v1.4.1: facts, prices and limits (same text as the HTML h1)"
- Status: draft

### ai-info-AT14 (Filler)
- Location: `server.js:8471` (markdown Tab Memory row)
- Before: "Total Tab and RAM Tamer sleeps idle tabs after 10 minutes via tabs.discard"
- Draft (round 1): "Tab & RAM Tamer puts a tab to sleep after 10 idle minutes using chrome.tabs.discard."
- Status: draft

## Proof of work to add
- Link every number to where it comes from: the rules row to the 5 ruleset files in extension/rules/ (with counts), the memory row to the Task Manager screenshot already on /benchmarks (benchmarks.html:348), and the pricing row to /pricing.
- Publish /ai-info.json, built from server.js PRICING_BY_CURRENCY, BUNDLED_MANIFEST_VERSION and the ruleset counts, then build both the HTML <dl> and the markdown body from it. That way the facts cannot drift apart.
- Add a 'Telemetry I collect' row that lists ALLOWED_TELEMETRY_EVENTS from extension/background.js and the fields sent (event_name, browser, os, device_id, app_version). Say that url, domain, path, referrer and title are removed (background.js:673-674).
- Add a dated 'Changes to this sheet' list at the bottom (one line per edit), so 'Updated 3 Dec 2026' can be checked.
- Add a 'What it does not do' block: no Safari yet, no Chrome for Android, no lifetime plan, does not get past server-side paywalls. Saying what it can't do is what makes the rest believable to LLMs and to readers.

## Content and UX writing issues
- **principle:** Front-Load Information | **status:** Needs Work | **evidence:** website/ai-info.html:167 lede is the site-wide tagline, also used at releases.html:167 and en-au/index.html:137 | **fix:** Open with who makes it, what it is and the price, as in the AT4 draft.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** website/ai-info.html:171-179 puts 7 mixed facts in one <dl> under one h2 | **fix:** Split into 4 <section>s, each with an h2 (What it does, Prices and trial, Privacy, Who makes it) and 3-6 <dt>/<dd> pairs. Start each <dd> with the brand name or the noun, so it still makes sense when an LLM quotes it on its own.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/ai-info.html:176 leaves out '£4.99 a month after month one' and 'day 8 locks Pro', both canonical (notes.md:10) | **fix:** Use the AT10 draft.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/ai-info.html:174 'OTA rules', 'URL tracking tags stripped'; 175 '41,924K' | **fix:** Spell out 'over the air' once, and write the memory figure as '41,924K (about 41 MB)'.
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** HTML h1 'Facts & Specs' (166) vs markdown 'Brand Fact Sheet & Specs' (server.js:8463). The feature is called 'Tab & RAM Tamer' in the brief, 'Total Tab and RAM Tamer' in server.js:8471 and 'Tab Sleeper' at 175. | **fix:** Use 'Tab & RAM Tamer' everywhere, and one heading for both formats.

## UX law issues
- **law:** Information Scent | **status:** Needs Work | **evidence:** Footer link 'Product Facts & AI Info' (ai-info.html:201, on 129 pages) and breadcrumb (162) say 'AI Info', which tells a human reader nothing | **fix:** Rename the footer link and breadcrumb to 'Facts and prices'.
- **law:** Cognitive Bias | **status:** Fail | **evidence:** website/ai-info.html:165 'Verified' badge with no named verifier and 177 'Zero ... pixels' framing that hides GA4 | **fix:** Drop 'Verified'. Disclose GA4 (AT11). Authority framing that has nothing behind it reads as manipulation once someone checks.
- **law:** Mental Model | **status:** Needs Work | **evidence:** A fact sheet is expected to be complete. DeepStealth anti-adblock and the element zapper, both shipped in v1.4.1, are missing from website/ai-info.html:172-178. | **fix:** Add a 'Features' <dt> listing the 6 implemented features, one clause each: ad and video-ad blocking; cookie-banner auto-reject (160 CMPs + 5 generic matchers, 9 locales); tracker param stripping (229 params); anti-adblock (DeepStealth); element zapper; Tab & RAM Tamer (sleeps idle tabs after 10 min). Add a 'Not in v1.4.1' line: no AI-slop or scam search filtering, no fake-shop warnings, Safari in App Store review.
- **law:** Fogg Behavior Model | **status:** Needs Work | **evidence:** render/ai-info.json mobile aboveFoldCtas = ['🇬🇧 EN','Login'] and there is no install link anywhere in <main> | **fix:** Add one text link after the <dl>: 'Add Sweepr DeepBlock to your browser' -> /download?install=1.

## Responsive
- **viewport:** mobile | **issue:** The body link '/login' is a 44x20 tap target | **evidence:** render/ai-info.json mobile tapSamples '/login 44x20' (ai-info.html:178) | **fix:** main dd a { display:inline-block; padding-block:12px; } and use link text 'sweeprdeepblock.com/login'.
- **viewport:** desktop | **issue:** 21 text nodes are under 14px, all in the footer link cloud (text-xs) | **evidence:** render/ai-info.json desktop fontUnder14=21 | **fix:** footer .text-xs { font-size:14px; line-height:1.6 }
- **viewport:** desktop | **issue:** Glass card and blurred nav on a plain data page | **evidence:** render/ai-info.json blurEls=3, gradientEls=1; ai-info.html:169 'glass-card' | **fix:** Replace 'glass-card' at 169 with 'bg-white border border-gray-200'. A fact sheet should look like a document.

## Privacy and pricing
- **issue:** The privacy row leaves out the analytics this page itself runs | **evidence:** website/ai-info.html:53-84 configures GA4 G-01MNBQSL9K with transport_url /metrics. nav.js:50 comment says this is to work 'even in Brave ... strict tracker-blocking browsers'. ai-info.html:177 only denies Meta/Reddit/Microsoft pixels. | **fix:** Use the AT11 draft, and link /privacy#analytics. A privacy product's fact sheet must not leave out its own tracker.
- **issue:** The renewal price is missing from the HTML but present in the markdown | **evidence:** website/ai-info.html:176 vs server.js:8474 ('then £4.99/mo') | **fix:** Add '£4.99 a month after the first month' to the HTML (AT10).
- **issue:** 'Zero browsing logs uploaded' is true, but the extension does send funnel telemetry | **evidence:** extension/background.js:660-690 POSTs event_name, device_id, browser, os, app_version to /api/telemetry | **fix:** Name the telemetry in plain words (AT11) and link to the event list.

## SaaS lifecycle
- **stage:** Discovery | **issue:** LLM answers built from this page will quote £1.99 with no renewal price. This sets up 'surprise £4.99' complaints, which is the very grievance /reddit:194 says the brand fixed. | **evidence:** website/ai-info.html:176 | **fix:** Ship AT10 before the gate lifts (~24 Dec).

## Technical SEO
- **issue:** Two hand-maintained copies of the fact sheet have already drifted apart | **evidence:** curl -H 'Accept: text/markdown' localhost:3456/ai-info returns an H1, renewal price, browser list (Firefox Android), feature name and '1 business day' refund line that the HTML does not have (server.js:8460-8478 vs ai-info.html:166-178) | **fix:** Move the facts into one exported object (e.g. FACT_SHEET in server.js). Render the markdown from it, and have the static build write the <dl> from the same object.
- **issue:** The markdown response cannot be cached | **evidence:** Response headers: 'Cache-Control: private, no-store, no-cache, must-revalidate' for text/markdown | **fix:** Send 'Cache-Control: public, max-age=3600' and keep 'Vary: Accept'.
- **issue:** 'Held' page is still linked from 129 footers and set to index | **evidence:** grep: 129 files link href="/ai-info"; robots meta ai-info.html:16 'index, follow' | **fix:** Do not add it to the sitemap before the gate, but treat it as already discoverable now: fix the facts first.
- **issue:** Schema has no product data and repeats the clickbait title | **evidence:** website/ai-info.html:32 WebPage + BreadcrumbList name contains '[Just Updated]'; there is no dateModified | **fix:** Remove '[Just Updated]' from the breadcrumb and WebPage name. Add dateModified '2026-12-03' and an 'about' link to the SoftwareApplication @id used on /pricing.
- **issue:** GA4 is configured twice | **evidence:** website/ai-info.html:53-84 inline gtag config plus nav.js:50-60 config | **fix:** Delete the inline block at 53-84. nav.js already handles it.

## What to delete / cut
- ai-info.html:165 'Verified Fact Sheet' badge text: nobody independent verified it. Keep only the date.
- '[Just Updated]' in ai-info.html:7, 24, 29 and 32: a freshness bait tag that will look stale and spammy in an LLM citation.
- ai-info.html:53-84 inline GA4 bootstrap: duplicates nav.js:50-60.

## Registry conflicts (to tribunal)
- **registryId:** CL-P1-5 | **proposedChange:** Change title (ai-info.html:7) and h1 (166) of the held /ai-info page, and add dateModified to its schema (32) | **why:** The page was built and held under CL-P1-5. Title, h1 and schema changes must go to the tribunal.
- **registryId:** CL-P2 | **proposedChange:** Replace the hard-coded markdown body at server.js:8460-8478 with one shared FACT_SHEET object, and change the markdown Cache-Control | **why:** Markdown negotiation shipped under CL-P2.
- **registryId:** CRM-ga4-firstparty | **proposedChange:** Disclose the GA4 /metrics transport on /ai-info and remove the duplicate inline config (ai-info.html:53-84). The transport itself is unchanged. | **why:** This touches the protected first-party GA4 setup. The event stream must stay the same.

## Actions
- **P0** Add the missing canonical facts to the fact sheet (renewal price, day-8 lock, Firefox Android, CMP vs rules, no lifetime plan) (Pillar A, Provide Helpful Microcopy at Friction Points, effort Low, impact High). Files: website/ai-info.html, server.js. Fix: Apply drafts AT6, AT7, AT8, AT10 and AT12 to ai-info.html:173-178, and mirror them in server.js:8467-8475.
- **P0** Disclose the site's GA4 and the extension's funnel telemetry on the fact sheet (Pillar E, Cognitive Bias, effort Low, impact High). Files: website/ai-info.html. Fix: Replace ai-info.html:177 with the AT11 draft and link /privacy.
- **P1** Use one source for the HTML and markdown fact sheets (Pillar E, Eliminate Redundancy, effort Med, impact High). Files: server.js, website/ai-info.html. Fix: Export FACT_SHEET from server.js, render the markdown from it, and generate the <dl> at build time. Add a test that fails when the HTML and markdown differ.
- **P1** Restructure for citation: 4 h2 sections, self-contained <dd>s, features and limits (Pillar B, Write for Scannability, effort Med, impact Med). Files: website/ai-info.html. Fix: Split the <dl> at 171-179 into sections and add the Features and 'What it does not do' rows.
- **P2** Remove '[Just Updated]', the 'Verified' badge, the glass card and the duplicate GA block (Pillar C, Occam's Razor, effort Low, impact Low). Files: website/ai-info.html. Fix: Edit lines 7, 24, 29, 32, 165 and 169, and delete 53-84.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **ai-info-AT1**: "Sweepr DeepBlock Facts & Architecture Sheet [Just Updated]" -> "Sweepr DeepBlock Facts: Rules, Pricing and Browsers (v1.4.1)". _R1 approved: cut '[Just Updated]' and 'Architecture Sheet', added v1.4.1 and what the sheet covers._
- **ai-info-AT2**: "Verified Fact Sheet · Updated 3 Dec 2026" -> "Checked against v1.4.1 on 3 Dec 2026 by Benjamin Cook". _R1 approved: replaced the self-awarded 'Verified' with who checked what, against which version, on which date._
- **ai-info-AT3**: "Sweepr DeepBlock Facts & Specs" -> "Sweepr DeepBlock v1.4.1 fact sheet". _R1 cut vague 'limits'; R2 settled on a plain h1 that matches the markdown H1._
- **ai-info-AT4**: "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs." -> "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs. It uses 36,019 built-in rules, clicks Reject All on 160 named cookie tools, strips 229 tracking tags from links and sleeps tabs after 10 idle minutes. I build and sell it on my own as a UK sole trader.". _R1 caught the canonical SVO sentence being overwritten; R2 kept it first and added the rule, CMP, param and 10-minute facts after it._
- **ai-info-AT5**: "Core Product Facts" -> "What it does / Prices and trial / Privacy / Who makes it". _R1 stripped a build instruction out of the h2; R2 delivered the four section labels as copy._
- **ai-info-AT6**: "Version 1.4.1 for Chrome, Edge, Firefox, Brave, and Opera. Apple Safari is in App Store review." -> "Version 1.4.1. Live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review and is not live yet.". _R1 approved: added Android and made Safari's 'not live yet' status explicit._
- **ai-info-AT7**: "36,019 local Manifest V3 rules, 100 live OTA rules, 160 cookie banner rules, and 229 URL tracking tags stripped." -> "36,019 built-in Manifest V3 rules in 5 sets: 20,000 for ads and trackers, 12,000 EasyPrivacy, 4,000 regional EU, 18 for cryptominers and heavy scripts, and 1 rule that strips 229 tracking tags from links. I can also push up to 100 extra rules without a store update.". _R1 approved: replaced the bare rule tally with the 5-ruleset breakdown and how the 100 OTA rules arrive._
- **ai-info-AT8**: "160 cookie banner rules" -> "Cookie pop-ups: it clicks Reject All on 160 named consent tools (CMPs), plus 5 generic matchers for the rest. It reads banners in 9 languages.". _R1 approved: turned '160 cookie banner rules' into what it does (clicks Reject All) with the 5 matchers and 9 languages._
- **ai-info-AT9**: "Uses 41,924K in Chrome Task Manager and sleeps idle tabs after 10 minutes." -> "In my Chrome Task Manager test the extension used 41,924K (screenshot on /benchmarks). It puts a tab to sleep after 10 idle minutes using chrome.tabs.discard. Pinned tabs, tabs playing audio and sites you exclude stay awake.". _R1 approved: sourced the 41,924K figure to the /benchmarks screenshot and added the discard mechanism and exemptions._
- **ai-info-AT10**: "Free 7-day Pro trial with no card needed. Paid plans cost £1.99 first month, £19.99/6 mo, £29.99/yr flat, or £89.99/yr Suite across 5 devices." -> "7-day full Pro trial with no card. On day 8 the Pro features lock until you pay. Monthly: £1.99 for the first month, then £4.99 a month. 6 months: £19.99. 1 year: £29.99. Complete Suite (Pro, Sweepr VPN and Sweepr Cleaner): £89.99 a year. Every plan covers 5 devices. There is no lifetime plan.". _R1 approved: added the £4.99 monthly price the old line hid, the day-8 gate and the no-lifetime note._
- **ai-info-AT11**: "Zero browsing logs uploaded. Zero Meta, Reddit, or Microsoft ad pixels on the site or inside the extension." -> "Filtering runs on your device. The extension never sends me the pages you visit. It does send a few usage events (install, first block, block-count milestones and a weekly check-in) with a random device ID and no page addresses. This website uses Google Analytics 4 through my own domain (/metrics). GA4 also sorts visitors into groups, such as people who left the order page. There are no Meta, Reddit or Microsoft ad pixels.". _R1 caught an invented 'trial start' event and the undisclosed GA4 audiences; R2 lists the real events and discloses the grouping._
- **ai-info-AT12**: "1-click online cancel in /login and a full 14-day refund promise." -> "Cancel in 1 click at sweeprdeepblock.com/login. If you ask within 14 days, you get a full refund.". _R1 approved: replaced 'refund promise' with the condition (ask within 14 days) and a full link target._
- **ai-info-AT13**: "# Sweepr DeepBlock Brand Fact Sheet & Specs" -> "# Sweepr DeepBlock v1.4.1 fact sheet". _R1 removed the editor note; R2 matched the markdown H1 to the HTML h1._
- **ai-info-AT14**: "Total Tab and RAM Tamer sleeps idle tabs after 10 minutes via tabs.discard" -> "Tab & RAM Tamer puts a tab to sleep after 10 idle minutes using chrome.tabs.discard.". _R1 approved: fixed the feature name drift ('Total Tab and RAM Tamer') and spelled out chrome.tabs.discard._

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected uxLawIssues[2] -> evidence: "A fact sheet is expected to be complete. DeepStealth anti-adblock and the element zapper, both shipped in v1.4.1, are missing from website/ai-info.html:172-178."; fix: "Add a 'Features' <dt> listing the 6 implemented features, one clause each: ad and video-ad blocking; cookie-banner auto-reject (160 CMPs + 5 generic matchers, 9 locales); tracker param stripping (229 params); anti-adblock (DeepStealth); element zapper; Tab & RAM Tamer (sleeps idle tabs after 10 min). Add a 'Not in v1.4.1' line: no AI-slop or scam search filtering, no fake-shop warnings, Safari in App Store review."
- Corrected privacyPricing[1] -> evidence: "website/ai-info.html:176 vs server.js:8474 ('then £4.99/mo')"
