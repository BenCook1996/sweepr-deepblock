# P2-10 plan: Plain-English pass on the glossary, /faq hub, /tools hub and /guides hub

Lane worktree: `/home/claude/wt/L6` (branch lane/L6). All edits there only. Do not commit.
Locate everything by quoted content, not line numbers (line numbers below are L6 HEAD 384b0e2 and only a hint).

## 1. Goal and audit findings closed

| Page (slug) | Grade now | Findings this action closes |
|---|---|---|
| glossary | D | "Use Plain, Everyday Language: Fail" (FKGL 16.96, intro promises "Plain-English"); "Focus on User Outcomes, Not Features: Fail" (16 "How SWEEPR Deepblock v1.4.1 Handles It" pitches; label renamed and limits stated); "Keep Voice Consistent": em-dash at Acceptable Ads (AT6) and the SSAI contradiction (AT5); aiTells gloss-AT1..AT11 (all critic finals applied; AT10 has one accuracy deviation, see 3.1); Technical SEO "DefinedTerm descriptions should match the rewritten visible definitions" (TR-30) |
| faq | D | "Write for Scannability: Fail" (12 ungrouped cards); "Hick's Law: Needs Work"; "Serial Position Effect: Needs Work" (billing now first); "Information Scent: Needs Work" (arrow cue on each question); "Jakob's Law: Needs Work" (grouped question list); "Front-Load Information" (AT1 intro drops "check the proof"); Technical SEO "Title is redundant" and "Date pill in US order"; aiTells faq-AT1, faq-AT4, faq-AT5 |
| tools | D | "Law of Similarity: Needs Work" (tools vs articles split); "Von Restorff Effect: Needs Work" (RAM card highlight removed); "Use Plain, Everyday Language: Fail" at the RAM card (AT3); "Keep Voice Consistent" (one tool name: "Adblock Test"); Technical SEO "36019 written without separator" (both instances removed/rewritten); deleteList items 1 and 2; aiTells tools-AT1, AT3, AT4, AT5 |
| guides | C | "Focus on User Outcomes, Not Features: Fail" (groups by symptom, not technology); "Chunking: Needs Work" (5 unrelated guides in group 4 split up); "Use Plain, Everyday Language: Fail" (intro AT1); "Keep Voice Consistent: Needs Work" (em-dash in Meta blurb, AT9); TR-37 hub h1; deleteList items 2 and 4 (badge, count pills); aiTells hub-AT1, AT2, AT9 (AT3/4/6/7/8/10 were written for the old technology groups; their phrases are reused in the new symptom-group copy below) |

## 2. Guardrails (binding) and what NOT to change

- TR-30 (glossary schema): "Ship only together with an approved visible-copy change. Keep DefinedTerm names and @ids unchanged; each description must match the visible definition text exactly." So: change only `description` of each DefinedTerm; keep `name` and `url` byte-identical; keep the `DefinedTermSet` node, its `name` and `description` unchanged.
- TR-21 (/faq hub): "Retitle (index.html:7), regroup and rewrite card copy of the staged /faq hub" approved; "h1/title edits must keep question phrasing and the core terms". Hub h1 "Sweepr DeepBlock FAQ" stays. Question titles on the cards stay word-for-word. Page stays `noindex, follow` (held route, Prune Gate): do not touch robots, sitemap, IndexNow.
- TR-37 (/guides hub): "Hub h1 as drafted (keeps Ad-Block / Cookie / RAM) ... Titles unchanged." New h1 exactly: `Ad-Block, Cookie and RAM Guides: 17 Fixes for Chrome, Edge, Brave, Opera and Firefox`. `<title>`, og:title, twitter:title, meta description unchanged.
- TR-65 (feature name): rename of "Total Tab & RAM Tamer" must happen in one site-wide sweep (P1-18, FINAL lane). So in all new copy keep "Total Tab & RAM Tamer" (deviation from faq-AT5 final, which says "Tab & RAM Tamer").
- None of the 4 pages is a protected winner. Still, for glossary and tools: do NOT change `<title>`, h1, meta/og/twitter descriptions, canonical, robots, hreflang, slug.
- Do NOT touch: shared nav/mobile drawer, footer, mobile sticky bar, `<head>` analytics/consent scripts, SoftwareApplication JSON-LD (`#software`), og:site_name, BreadcrumbList JSON-LD, the guides `CollectionPage` JSON-LD, the /faq `FAQPage` JSON-LD line (P2-4 removes that node; editing the one-line JSON-LD would also collide with lane L2), any analytics event, any `?plan=`, `?install=`, `?ref=`, `&src=` param.
- Lines owned by other actions, leave as they are in L6 (do not re-edit): /faq cards "How Do I Cancel" (P0-30/P1-3, L2), "Does Sweepr DeepBlock Track Browsing History?" and "vs uBlock Origin Lite" (P0-5 L3 and P2-12); /faq closing CTA section (P1-20, L2); /tools hero lede and the 3 tools FAQ answers (P0-5 L3, P0-8 L4); /guides hero buttons and `#glueStatusCard` (P2-12); /guides closing CTA + Next Steps block (P1-11, L5); /glossary privacy line "All filtering runs on your device..." (P0-5, L3).
- Do NOT run `scripts/build-glossary-hub.mjs`, `scripts/build-category-hubs.mjs --force` or `scripts/build-interactive-tools.mjs` (they would regenerate these pages). `build-category-hubs.mjs` preserves existing hubs without `--force`, so no generator edit is needed for guides.
- House style for every new string: plain UK English, no em-dashes, no hype words, "I" voice where the maker speaks, brand "Sweepr DeepBlock". Never claim AI-slop/scam filtering or fake-shop warnings.

## 3. Exact changes

### 3.1 `website/glossary/index.html`

a) Hero badge (AT2): delete the whole `<span class="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">` ... `16 Core Privacy &amp; Manifest V3 Concepts · v1.4.1` ... `</span>` element (3 lines, ~166-168).

b) Hero intro (AT1): replace the `<p class="text-gray-600 max-w-3xl text-base leading-relaxed">` content (starts `Plain-English and engineering-grade explanations of how Manifest V3 <code ...>declarativeNetRequest</code> filtering, ...`) with:
`16 terms from my guides, in plain English. Each one ends with what Sweepr DeepBlock v1.4.1 does about it, including where it falls short.`
(Keep the `<p>` element and classes.)

c) All 16 entries. In each `<article>`, the two paragraphs keep their tags and classes. Replace:
- the definition text after `<strong class="text-gray-900">Definition:</strong> ` with column "Definition" below;
- the label `<strong class="text-gray-900">How SWEEPR Deepblock v1.4.1 Handles It:</strong>` with `<strong class="text-gray-900">What Sweepr DeepBlock does (and doesn't):</strong>` (16 occurrences, replace-all) and the text after it with column "What it does" below.
Keep each article `id`, h2 term name, category pill and footer link href unchanged (link label changes listed in d).
In HTML write `&amp;` for `&` (only in "Total Tab &amp; RAM Tamer"). Use straight apostrophes (') everywhere in the new text, in both HTML and JSON-LD.

| # | id | Definition (visible text = JSON-LD description, exactly) | What it does |
|---|---|---|---|
| 1 | manifest-v3-declarative-net-request | declarativeNetRequest is the Chrome API that lets an extension hand the browser a list of block rules. The browser applies them itself, so the extension does not have to check each request. | Sweepr DeepBlock ships 36,019 of these rules in 5 rulesets, plus 100 rules I can update between releases. A script on each page handles what rules can't reach, like anti-adblock walls. |
| 2 | cname-cloaking-trackers | CNAME cloaking is when a site gives a tracker a web address on its own domain, like metrics.example.com. Your browser then treats the tracker as part of the site. | (gloss-AT8 final) Chrome extensions can't look up where a web address really points. So Sweepr DeepBlock only blocks disguised trackers already listed in its rules. Firefox extensions can do this lookup; Sweepr DeepBlock does not. |
| 3 | canvas-fingerprinting | Canvas fingerprinting makes your browser draw hidden text and shapes, then turns the picture into a code. That code can help a site recognise your device. | (gloss-AT4 final, same text as P0-27 in lane L5) Your graphics card draws text a little differently from other machines, so the result can follow you, even in Incognito. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party tracking scripts, including some that run this check. It does not change what your canvas returns, so a site's own script can still read it. |
| 4 | tcf-v2-cookie-consent-cmp | A CMP is the cookie pop-up a site uses to ask if it may share your data with ad firms. TCF v2.2 is the ad industry's rulebook that many of these pop-ups follow. | Sweepr DeepBlock clicks the real Reject button on 160 named cookie pop-up tools, such as OneTrust, Quantcast and Didomi. Then it turns page scrolling back on. Just hiding the pop-up can leave the page stuck or the tracking on. |
| 5 | malvertising-popunders | Malvertising is harmful code sent through normal ad networks. It can open hidden pop-under windows or send you to another site without asking. | Sweepr DeepBlock blocks known pop-under and bad-ad domains. It also closes new tabs that open to known ad addresses behind your back. |
| 6 | youtube-server-side-ad-injection | Server-side ad injection stitches the ad into the video stream itself. So blocking the ad server's address can't remove it. | (gloss-AT5 final, byte-identical to P0-27 incl. link) `When YouTube sends its ads as a separate list, Sweepr DeepBlock deletes that list before the player starts. When ads are stitched into the video itself, as on Twitch, it can't. <a href="/guides/how-to-block-twitch-midroll-commercials-without-black-screen" class="text-emerald-700 font-semibold underline">The Twitch guide</a> lists what works there.` |
| 7 | acceptable-ads-program | Acceptable Ads is a scheme where big ad firms pay some ad blockers to let their ads through by default. | (gloss-AT6 final) I take no money from ad networks. You pay for Sweepr DeepBlock, so no ad gets through because someone paid. |
| 8 | audio-context-fingerprinting | AudioContext fingerprinting makes your browser process a silent sound, then turns the result into a code. Small maths differences mean the code can help tell your device apart. | (gloss-AT7 final, same as P0-27) Your device does the maths a little differently from other devices, so the result can help identify you. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party scripts that do this. It does not disguise the result. |
| 9 | webgl-hardware-fingerprinting | WebGL fingerprinting asks your browser for the make and model of your graphics card. Sites can use that to help tell your device apart. | (same as P0-27) Your graphics card reports its name, and with your screen size that can help pick out your browser. Sweepr DeepBlock's 12,000 EasyPrivacy rules block known third-party scripts that collect this. It does not hide what your graphics card reports. |
| 10 | url-tracking-parameters-utm-fbclid-gclid | Tracking parameters are tags added to the end of a link, like fbclid, gclid or utm_source. They tell ad firms which ad or post you clicked. | Sweepr DeepBlock removes 229 of these tags from web addresses before the request leaves your browser. The page still loads as normal. |
| 11 | browser-tab-discarding-hibernation | Tab discarding unloads a tab you are not using to free up memory. The tab stays in your tab bar and reloads when you click it. | Total Tab &amp; RAM Tamer puts a tab to sleep after 10 idle minutes. It skips the tab you are on, pinned tabs, tabs playing sound and sites you tell it to leave awake. Press Alt+Shift+Z (Control+Shift+Z on a Mac) to sleep idle tabs now. |
| 12 | first-party-tracker-proxies | A first-party tracker proxy sends tracking data through an address on the site's own domain. Blockers that only check the domain name then miss it. | Sweepr DeepBlock blocks known tracking paths on a site's own domain, as well as known tracker domains. It can only catch paths already listed in its rules. |
| 13 | shadow-dom-ad-injection | Shadow DOM lets a page put an ad or cookie pop-up inside a sealed box. Normal page styles can't reach inside to hide it. | Sweepr DeepBlock blocks the scripts that load many of these widgets before they appear. For Usercentrics and Didomi cookie pop-ups, it looks inside the sealed box to find the Reject button. |
| 14 | anti-adblock-bait-detection | Bait scripts check whether you use an ad blocker. They add a fake ad or load a fake ad script, then check if it was hidden or blocked. | Sweepr DeepBlock swaps 4 common ad scripts for harmless stand-ins stored in the extension, so the page thinks its ads loaded. It also clears Admiral and Google Funding Choices walls. |
| 15 | header-bidding-openrtb-latency | Header bidding is an ad auction that runs while a page loads. The page asks many ad firms at once to bid for your visit. | Each auction uses your processor and network while it runs. Sweepr DeepBlock blocks known auction servers, so those requests never start. |
| 16 | cryptojacking-webassembly-miners | Cryptojacking is when a web page uses your processor to mine cryptocurrency without asking. It keeps going for as long as the tab stays open. | Sweepr DeepBlock has 18 rules that block known mining scripts. Total Tab &amp; RAM Tamer also puts idle tabs to sleep after 10 minutes, which stops any script running in them. |

Fact basis (verified in L6 code, do not add more claims): rules counts from `extension/rules/*.json` (20,000 / 12,000 / 4,000 / 18 / 1); surrogates `extension/rules/surrogates/{ad_status,adsbygoogle,gpt,show_ads}.js` (4 files); popunder tab closing `extension/background.js` `checkAndClosePopunderTab` (~:2312); tab skip rules `background.js` (~:2549: not active, not pinned, not audible, not in `neverSnoozeSites`); shortcut `manifest.json` `snooze-inactive-tabs` Alt+Shift+Z / MacCtrl+Shift+Z; CMP list incl. OneTrust, Quantcast, Didomi, Usercentrics, Admiral, Google Funding Choices in `content/deepblock-content.js`; shadowRoot traversal in `content/deepblock-content.js`.

d) Entry footer link labels (href unchanged):
- `Run Browser Test Lab &rarr;` (2x, CNAME and Canvas) -> `Run the Adblock Test &rarr;`
- `Run Anti-Detection Test Lab &rarr;` -> `Run the Adblock Test &rarr;`
- `SWEEPR Deepblock vs AdBlock Plus &rarr;` -> `Sweepr DeepBlock vs AdBlock Plus &rarr;`
(Name "Adblock Test" matches P0-8's site-wide label.)

e) JSON-LD (line ~36, the `@graph` script): inside `"hasDefinedTerm":[...]` replace each of the 16 `"description":"..."` values with the matching Definition column text above (exact string, straight apostrophes, no HTML). Do not touch `name`, `url`, the `DefinedTermSet` `name`/`description`, the BreadcrumbList or SoftwareApplication nodes. The line must stay valid JSON.

f) CTA section (after the grid):
- badge `SWEEPR Deepblock v1.4.1 · 36,019 Static Rules` -> `Sweepr DeepBlock v1.4.1 · 36,019 rules`
- h2 (AT9) `Put Manifest V3 Privacy Architecture to the Test` -> `See what gets through your browser now`
- p (AT10, with one accuracy deviation) `Run live network and cosmetic probes in the Browser Test Lab, calculate background tab RAM overhead, or install SWEEPR Deepblock across 5 devices.` -> `The Adblock Test checks your browser in a few seconds. If ads or trackers get through, try Sweepr DeepBlock free for 7 days, no card.`
  (Deviation: the final says "in 30 seconds"; lane L4's rebuilt Test Lab (P1-24) says "Takes about 3 seconds". "A few seconds" is true for both. Also "test lab" -> the site-wide name "Adblock Test".)
- button `Open Browser Test Lab` -> `Run the Adblock Test` (href unchanged). Keep the trial button as is.

g) Next Steps grid:
- pricing card label (AT11), byte-identical to P0-27 so the merge is clean: `Plans From &pound;29.99/yr, 14-Day Refund` -> `&pound;1.99 first month, then &pound;4.99 a month or &pound;29.99 a year. 14-day refund.`
- `Browser Anti-Detection Test Lab` -> `Adblock Test`.

h) Generator mirror, do not run it: in `scripts/build-glossary-hub.mjs`, for the 16 `includeInHub: true` terms set `definition:` to the Definition column and `mechanism:` to the What-it-does column (plain text; for SSAI drop the `<a>` and write "The Twitch guide lists what works there."; `&amp;` -> `&` because the template escapes). In the hub template: delete the badge `<span>` with `${hubTerms.length} Core Privacy &amp; Manifest V3 Concepts`; replace the intro `<p>` text with the AT1 final (`v${escapeHtml(VERSION)}` for the version); label `How SWEEPR Deepblock v${escapeHtml(VERSION)} Handles It:` -> `What Sweepr DeepBlock does (and doesn't):`; `renderCtaBanner` badge/heading/subtext/primaryLabel -> the 3.1 f texts; related grid label `Browser Anti-Detection Test Lab` -> `Adblock Test`; `ctaLabel` values `Run Browser Test Lab`/`Run Anti-Detection Test Lab` -> `Run the Adblock Test`, and the AdBlock Plus one -> `Sweepr DeepBlock vs AdBlock Plus` if present. Leave `description:` (stub meta), slugs, terms, categories and the `DefinedTermSet` description alone. `node --check` it.

### 3.2 `website/faq/index.html`

a) Title (TR-21 retitle; 3 places): `<title>`, `og:title`, `twitter:title`: `Frequently Asked Questions (FAQ) | Sweepr DeepBlock` -> `Sweepr DeepBlock FAQ: Price, Cancelling, Browsers and Privacy`. Meta description unchanged.

b) Date pill text: `Updated Dec 3, 2026 &middot; Answered by Benjamin Cook` -> `Updated 3 Dec 2026 &middot; Answered by Benjamin Cook`.

c) Intro (faq-AT1): `I answer every common question below in plain English. Click any topic to read the full answer and check the proof.` -> `Short answers on price, cancelling, refunds, browsers and privacy. Tap a question for the full answer.`

d) Regroup. Replace the single `<section class="grid grid-cols-1 md:grid-cols-2 gap-4">` ... `</section>` (12 cards) with 4 sections in this order. Move each card `<a>` block verbatim (href, classes, `<p>` answer text unchanged) except the edits in e) and f).

```html
    <section aria-labelledby="faqBilling" class="space-y-3">
      <h2 id="faqBilling" class="text-xl font-extrabold text-gray-900 m-0">Price and billing</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        [card /faq/is-sweepr-deepblock-free]
        [card /faq/how-many-devices-one-license]
        [card /faq/how-to-cancel-sweepr-deepblock]
        [card /faq/14-day-refund-policy]
      </div>
    </section>

    <section aria-labelledby="faqPrivacy" class="space-y-3">
      <h2 id="faqPrivacy" class="text-xl font-extrabold text-gray-900 m-0">Privacy</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        [card /faq/does-sweepr-deepblock-track-browsing-history]
        [card /faq/how-229-url-tracker-stripping-works]
        [card /faq/how-auto-reject-cookie-popups-works]
      </div>
    </section>

    <section aria-labelledby="faqBrowsers" class="space-y-3">
      <h2 id="faqBrowsers" class="text-xl font-extrabold text-gray-900 m-0">Browsers</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        [card /faq/does-sweepr-deepblock-work-on-firefox]
        [card /faq/is-safari-supported-yet]
      </div>
    </section>

    <section aria-labelledby="faqFeatures" class="space-y-3">
      <h2 id="faqFeatures" class="text-xl font-extrabold text-gray-900 m-0">Features</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        [card /faq/does-sweepr-deepblock-work-on-youtube]
        [card /faq/what-is-total-tab-and-ram-tamer]
        [card /faq/sweepr-deepblock-vs-ublock-origin-lite]
      </div>
    </section>
```
All 12 cards, each exactly once (4+3+2+3).

e) In every card (12x): `<h2 class="text-base font-extrabold text-gray-900 m-0">QUESTION</h2>` -> `<h3 class="text-base font-extrabold text-gray-900 m-0">QUESTION <span aria-hidden="true" class="text-emerald-700">&rarr;</span></h3>` (question text unchanged).

f) Card answers (plain-English finals, only these two):
- devices (faq-AT4): `One Sweepr DeepBlock Pro key covers up to 5 browsers or devices at the same time with zero extra fees.` -> `One Pro key covers 5 browsers at once. Each browser you install it in uses one slot.`
- Tamer (faq-AT5, TR-65 deviation keeps "Total"): `Total Tab and RAM Tamer puts idle tabs to sleep after 10 minutes using native browser discard to free laptop RAM.` -> `Total Tab &amp; RAM Tamer puts a tab to sleep after 10 idle minutes so it stops using memory. It reloads when you click it.`
Leave the other 10 answers as they are in L6. The FAQPage JSON-LD keeps the old wording for these 2 answers: accepted because the page is noindex/held and P2-4 deletes the hub FAQPage node; note it in exec.md.

g) Do not touch the closing "Ready to Test Sweepr DeepBlock?" section (P1-20 replaces it in L2).

### 3.3 `website/tools/index.html`

a) Delete the hero eyebrow (tools-AT1): the `<span ...>SWEEPR Interactive Diagnostics · v1.4.1 · 100% Client-Side</span>` line.

b) Wrap the tools in a "Tools" section. Replace the opening `<div class="grid grid-cols-1 md:grid-cols-2 gap-5">` (first one after the header) with:
```html
    <section aria-labelledby="toolsHeading" class="space-y-4">
      <h2 id="toolsHeading" class="text-2xl font-extrabold text-gray-900 tracking-tight">Tools</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
```
c) RAM card (`href="/tools/browser-ram-calculator"`):
- `border border-emerald-300 hover:border-emerald-500` -> `border border-gray-200 hover:border-emerald-400` (Von Restorff: no highlight).
- pill `Interactive Calculator` -> `Memory estimate`.
- `<h2 class="text-xl font-extrabold text-gray-900">Browser RAM &amp; Tab Bloat Calculator</h2>` -> same with `h3` tags.
- body (tools-AT3): `Model Chromium multi-process renderer memory across 5–120 open tabs and see how blocking Prebid/OpenRTB auctions plus 10-minute idle tab discarding reduces RAM pressure.` -> `Move a slider to your tab count to get a rough memory estimate. The saving figure is a fixed guess until I publish measured runs.`
d) Test Lab card (`href="/tools/test-lab"`):
- pill `Live Browser Probes` -> `Ad blocker check`.
- `<h2 class="text-xl font-extrabold text-gray-900">Free Adblock Test Lab</h2>` -> `<h3 class="text-xl font-extrabold text-gray-900">Adblock Test</h3>`.
- body paragraph: leave as is (L4 P1-24 rewrote it).
- `Launch Live Test Lab &rarr;` -> `Run the Adblock Test &rarr;`.
e) Delete the `/benchmarks` card and the `/guides/strip-utm-fbclid-gclid-tracking-links` card from this grid, close the grid `</div>` and the new `</section>`. Delete the paragraph `Need engineering definitions for Manifest V3 <code>declarativeNetRequest</code> rules, CMP signals, or tab discarding? Browse our <a href="/glossary" ...>Manifest V3 &amp; Privacy Glossary</a>.` (the glossary moves to Articles).
f) CTA band (the section with `Block Ads, Trackers &amp; Idle Tab Bloat Automatically`):
- badge `SWEEPR Deepblock v1.4.1` -> `Sweepr DeepBlock v1.4.1`
- h2 (tools-AT5) -> `Try Pro free for 7 days, no card`
- p `36019 static Manifest V3 declarativeNetRequest rules, automated GDPR cookie rejection, 229-parameter URL stripping, and Total Tab &amp; RAM Tamer across 5 devices.` -> `On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year.` (same day-8 wording P1-11 uses on /guides; facts from BRIEF pricing).
- buttons unchanged.
g) Leave the "Frequently Asked Questions" section untouched (tools-AT6 is stale after P1-24 and the answers are owned by P0-5/P0-8).
h) Turn the related section into "Articles". In `<section data-sweepr-related="1" ...>` (keep the attribute, classes and the inner `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">` so the GSC scripts still find it):
- h2 `More Browser Diagnostics &amp; Guides` -> `Articles`
- replace the 3 cards with these 4 (same `<a class="glass-card p-4 bg-white border border-slate-200/90 hover:border-emerald-400 rounded-2xl no-underline transition-all block">` markup, badge div `text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1`, label div `text-sm font-bold text-slate-900 leading-snug`, plus a description `<p class="text-xs text-slate-600 leading-snug mt-1 mb-0">`):
  1. `/benchmarks`: badge `Article`, label `Sweepr DeepBlock v1.4.1 rules`, desc (tools-AT4 final) `See exactly what is inside Sweepr DeepBlock: 36,019 built-in rules, 100 rules I can update between releases, and how I test them.`
  2. `/guides/strip-utm-fbclid-gclid-tracking-links`: badge `Guide`, label `Strip tracking tags from links`, desc `How Sweepr DeepBlock removes fbclid, gclid, utm_source and other tags before the request leaves your browser.`
  3. `/guides/how-to-reduce-browser-ram-speed-up-slow-tabs`: badge `Guide`, label `Reduce Browser RAM &amp; Speed Up Tabs`, desc `Find the tabs using the most memory and put idle ones to sleep.`
  4. `/glossary`: badge `Glossary`, label `16 terms in plain English`, desc `Short definitions of the privacy and ad-blocking words used in my guides.`
  (The Test Lab card is removed from this grid: it is already the second tool above.)

### 3.4 `website/guides/index.html`

a) Delete the hero badge (hub-AT2): `<span class="inline-flex ...">SWEEPR Deepblock v1.4.1 • 36,019 Static DNR Rules</span>`.

b) h1 (TR-37): `Technical Ad-Block, Cookie Auto-Reject &amp; RAM Guides (17 Verified Guides)` -> `Ad-Block, Cookie and RAM Guides: 17 Fixes for Chrome, Edge, Brave, Opera and Firefox`.

c) Intro (hub-AT1): replace the `<p class="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">17 field-tested engineering guides built around ...</p>` text with `17 guides, one problem each. Every guide starts with the fix, then says plainly what Sweepr DeepBlock v1.4.1 can't do, like Twitch mid-rolls.`

d) Hero buttons and `#glueStatusCard`: unchanged (P2-12).

e) Replace the 4 technology sections (`Streaming Video &amp; Anti-Adblock Stealth`, `Search, Finance &amp; Social Feed Filtering`, `Cookie Auto-Reject, Pixels &amp; URL Tracking`, `Browser RAM, Cryptominers &amp; Popunder Defense`) with 4 symptom sections, in this order. Keep the existing section wrapper markup (`<section class="glass-card p-6 sm:p-8 bg-white border border-gray-200 rounded-2xl shadow-sm">`, heading row div, `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">`), but delete the `N Guides` count pill spans (deleteList). Move the guide `<a>` cards verbatim, except the Meta blurb in f). Give each section `aria-labelledby` and its h2 an id.

| Section id / h2 (class unchanged: `text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight`) | Intro `<p class="text-sm text-gray-600 mb-4">` | Cards in order (by href) |
|---|---|---|
| `guidesAds` / `Ads` | `Video ads on YouTube and Twitch, sponsored search results, autoplay finance videos and feed ads, plus the ones no extension can remove, like promoted posts on X.` | how-to-block-youtube-ads-chrome-manifest-v3-2026; how-to-block-twitch-midroll-commercials-without-black-screen; how-to-block-sponsored-ads-on-google-search-2026; how-to-block-sponsored-ads-on-yahoo-finance; how-to-block-reddit-sponsored-promoted-posts-in-feed; how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter |
| `guidesPopups` / `Pop-ups` | `Cookie banners, "turn off your ad blocker" walls, fake "I am not a robot" pages and pop-under tabs.` (write `&quot;` for the quotes) | how-to-automatically-reject-cookie-banners-uk; how-to-bypass-anti-adblock-inspect-element-blockers; how-to-stop-fake-robot-captcha-verification-popups; how-to-stop-malvertising-popunders-and-redirects |
| `guidesTracking` / `Tracking` | `The Facebook Pixel, tracking tags in links and shopping ads that follow you.` | how-to-stop-facebook-meta-pixel-tracking; strip-utm-fbclid-gclid-tracking-links; how-to-stop-temu-shein-scam-popups-and-tracking |
| `guidesSpeed` / `Speed` | `Slow tabs, high memory, a laggy YouTube player and hidden crypto miners.` | how-to-reduce-browser-ram-speed-up-slow-tabs; how-to-fix-high-ram-usage-on-vivaldi-browser; how-to-fix-high-cpu-usage-from-youtube-anti-adblock; how-to-block-tab-freeze-crypto-miner-scripts |

Total 6+4+3+4 = 17, each card exactly once. (Intro copy reuses the critic-approved phrases of hub-AT4/AT7/AT8/AT10.)

f) Meta card blurb (hub-AT9, removes the em-dash): `Block client-side connect.facebook.net/fbevents.js via MV3 DNR and strip fbclid links—plus an honest look at server-side Meta Conversions API (CAPI).` -> `Block the Meta Pixel and strip fbclid from links. Plus the one thing no extension can block: Meta's server-side Conversions API.`

g) Leave the closing CTA section, Next Steps, footer, sticky bar and JSON-LD (`CollectionPage` name keeps the old h1 string; schema is registry-held, no tribunal ruling for it) unchanged.

### Files affected (5)
1. website/glossary/index.html
2. website/faq/index.html
3. website/tools/index.html
4. website/guides/index.html
5. scripts/build-glossary-hub.mjs (mirror only, not run)

## 4. Tests

1. JSON-LD parses on all 4 pages and DefinedTerm parity: small node script that extracts every `<script type="application/ld+json">`, `JSON.parse`s it, and for glossary checks 16 DefinedTerms with the same 16 `name` and `url` values as HEAD (`git show HEAD:website/glossary/index.html`) and that each `description` equals the visible text after `Definition:</strong> ` in the article whose `id` matches the url fragment (decode `&amp;`, `&#39;`).
2. Card integrity: glossary still has 16 `<article id=` with the same ids; faq has 12 `href="/faq/` cards in `<main>` sections (each once) and 4 group h2s; guides has the same 17 `/guides/` card hrefs as HEAD (sorted set equal, each once); tools grid has exactly 2 tool cards and the Articles grid 4 links.
3. Copy checks: `computeFkglFromHtml` (tests/e2e-seo-master/lib/master-harness.mjs) on glossary (target <= 9; HEAD 16.96), guides, faq, tools, before vs after (use `git show HEAD:<file>` for before); `countEmDashes` = 0 on main content of all 4; `analyzeHeadings` shows no skips (h1 -> h2 -> h3).
4. Leftover greps (expect 0 in the 4 html files): `How SWEEPR Deepblock`, `Handles It`, `Plain-English and engineering-grade`, `Core Privacy &amp; Manifest V3 Concepts`, `Put Manifest V3 Privacy Architecture`, `Plans From`, `Technical Ad-Block`, `Verified Guides`, `Interactive Diagnostics`, `Live Browser Probes`, `Launch Live Test Lab`, `36019`, `check the proof`, `Dec 3, 2026`, `Frequently Asked Questions (FAQ)`, `—` (em-dash) in body copy. Also no `Tab & RAM Tamer` without `Total ` in new copy; no "scam" / "AI slop" / "fake shop" feature claims added.
5. `node --check scripts/build-glossary-hub.mjs`
6. `node scripts/technical-seo-audit.mjs`
7. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
8. `node scripts/schema-pricing-parity-audit.mjs`
9. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
10. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (hub structure and headings change on 4 indexable/held pages). Compare failures against a baseline run in a throwaway worktree (`git -C /home/claude/wt/L6 worktree add /tmp/base-P2-10 HEAD`, then `git worktree remove --force /tmp/base-P2-10`); NEVER `git stash`. Only new failures count.
After tests: `git -C /home/claude/wt/L6 checkout -- data/ && rm -rf /home/claude/wt/L6/extension/_metadata` if the tests rewrote them.

## 5. Merge notes (for whoever merges the lanes)

Expected conflicts, all resolvable by keeping both intents:
- glossary: lane L5 (P0-27) changed the 4 "Handles It" lines (canvas, SSAI, audio, WebGL). L6 uses the same sentences with the new label: take L6's lines. The pricing card line is byte-identical in both (no conflict). Lane L3 (P0-5/P0-6) and L4 (P0-8) change head/nav/footer/privacy lines that L6 does not touch.
- faq: L2 (P0-30, P1-3, P1-20) and L3 (P0-5) changed card answers and the closing section in place; L6 moved those cards into groups. Resolve as: L6's group structure + h3/arrow, with L2/L3's answer text inside the moved cards; L2's closing section wins.
- tools: L4 (P1-24) changed the Test Lab card body line, adjacent to L6's h3 change: keep L6's h3 + L4's body text.
- guides: L5 (P1-11, P0-13) and L4 (P0-8, P1-24) changed the closing CTA/Next Steps block, which L6 does not touch.

## 6. Owner steps

None required. Optional: when the Prune-Before-Launch Gate (~24 Dec) decides the /faq hub, P2-4 removes the hub FAQPage node (which still carries the old devices/Tamer answer wording).

## 7. Pages likely to change grade (conservative)

- glossary (D): the pillar B Fail (FKGL 16.96) and the outcome/voice Fails are fixed; still open: no `<details>` progressive disclosure (12.7k px mobile page), 15px entry links (Fitts's Law Fail), 11px category pills, off-topic entry links (Information Scent Fail). Likely stays D; C only if the reviewer judges the remaining issues as Needs Work level. List resolved issues either way.
- faq (D): scannability/Hick's/serial-position fixed, but the closing block and 2 misleading cards are fixed in other lanes, not here. Stays D in this lane.
- tools (D): similarity/Von Restorff/naming fixed; the privacy-claim Cognitive Bias Fail (retargeting segment) is owned elsewhere. Stays D.
- guides (C): grouping, h1 and intro fixed; Hick's Law hero (P2-12) and Twitch/CTA (other lanes) remain or were already done. Stays C.
