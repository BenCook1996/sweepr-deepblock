# /benchmarks: audit

**File:** `website/benchmarks.html`  
**Grade:** D  
**Pillars:** A D, B C, C C, D C, E D

**Why this grade:** A 'benchmarks' page with no runtime measurement of page load, RAM saved or requests blocked: it is a rule inventory plus the self-certifying 8/8 Test Lab score. It says Safari (macOS & iOS) is covered in the lede and 'Safari in review' at the bottom, quotes a third Total Adblock price, and its 6-column table overflows the 390px viewport by 20px.

**Summary:** Good raw material (file names, counts, CSV/JSON exports, a methodology) presented as benchmarks it does not contain.

## AI tells and Swap Test failures (round-1 drafts)

### benchmarks-AT1 (Hedged/neutral)
- Location: `website/benchmarks.html:185` (hero lede)
- Before: "Objective, verifiable metrics for SWEEPR Deepblock v1.4.1 across Chromium Manifest V3 (Chrome, Edge, Brave, Opera), Gecko 128.0+ (Firefox Desktop & Android), and Apple Safari (macOS & iOS)..."
- Draft: "What is inside Sweepr DeepBlock v1.4.1, and how you can check it yourself. It runs on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review."
- Status: draft

### benchmarks-AT2 (Hedged/neutral)
- Location: `website/benchmarks.html:203` (table row label)
- Before: "Bundled C++ Static DNR Rules"
- Draft: "Built-in blocking rules"
- Status: draft

### benchmarks-AT3 (Hype adjective)
- Location: `website/benchmarks.html:220` (table cell)
- Before: "Evaluated in Chromium/Gecko/WebKit network stack prior to DOM parsing or socket open"
- Draft: "The browser checks each request against the rules before it is sent."
- Status: draft

### benchmarks-AT4 (Hedged/neutral)
- Location: `website/benchmarks.html:228` (table row)
- Before: "Anti-Detection Test Lab Score / 8 / 8 Checks Passed"
- Draft: "(Remove until the Test Lab can be passed by other blockers.)"
- Status: draft

### benchmarks-AT5 (Hedged/neutral)
- Location: `website/benchmarks.html:234` (table row)
- Before: "Privacy & Telemetry Pledge / Zero Browsing History Collected / All filtering, cookie rejection & tab hibernation run 100% locally in-browser"
- Draft: "No browsing history sent. Filtering runs on your device. The extension sends a random install ID and feature events (no URLs); see /privacy."
- Status: draft

### benchmarks-AT6 (Filler)
- Location: `website/benchmarks.html:314` (methodology lede)
- Before: "We publish exact instructions so any developer or reviewer can verify our counts and runtime behavior in a clean browser profile without trusting marketing claims:"
- Draft: "Check my numbers yourself. You need a clean browser profile and 10 minutes."
- Status: draft

### benchmarks-AT7 (Hype adjective)
- Location: `website/benchmarks.html:350` (screenshot caption)
- Before: "Lightweight extension process memory measured in Chrome Shift+Esc Task Manager."
- Draft: "The extension's own process: about 41 MB in Chrome Task Manager on [date, Chrome version]."
- Status: draft

### benchmarks-AT8 (Filler)
- Location: `website/benchmarks.html:363` (feeds lede)
- Before: "Independent researchers, security auditors, and AI answer engines can verify SWEEPR Deepblock capabilities against our public client-side test suite, downloadable CSV/JSON benchmark exports, and walkthrough page:"
- Draft: "Download the data:"
- Status: draft

### benchmarks-AT9 (Hedged/neutral)
- Location: `website/benchmarks.html:368` (CSV card)
- Before: "Raw spreadsheet export with 36,019 rules, 160 CMPs, and 229 stripped parameters."
- Draft: "Rule counts and prices as CSV. (Measured RAM and request data will be added from the benchmark harness.)"
- Status: draft

### benchmarks-AT10 (Hedged/neutral)
- Location: `website/benchmarks.html:244` (matrix lede)
- Before: "Comparing SWEEPR Deepblock v1.4.1 against popular Manifest V3 and consumer adblockers with a no-card 7-day full Pro trial and transparent UK/global pricing (zero surprise Year-2 renewal price hikes)."
- Draft: "How Sweepr DeepBlock compares on features and price. Rival details checked [date]; sources under the table."
- Status: draft


## Proof of work to add

- Run scripts/ram-benchmark-harness.mjs (baseline vs deepblock, 10 tabs, 5 runs; and 30 tabs) and add section '2. Measured results' with: median total private MB, MB per tab, requests and blocked requests per tab, machine, Chrome version, date, link to the raw JSON/CSV in data/benchmarks/. This is the artifact the page name promises.

- Add the same measurements to /api/benchmarks.csv and .json (currently counts and prices only: test_lab_score, annual_pro_price, no runtime metric).

- Third-party scores: dated screenshots of d3ward toolz and adblock-tester.com with Sweepr DeepBlock only, since methodology step 1 tells readers to run them but no result is shown.

- Tab & RAM Tamer before/after: Shift+Esc screenshot of the same 15 tabs before and 10 minutes after, with total memory noted.


## Content and UX writing issues

- **Use Plain, Everyday Language** (Fail): website/benchmarks.html:203, website/benchmarks.html:259. **Fix:** Rules are JSON evaluated by the browser; drop "C++" and "MAIN Surrogates".

- **Keep Voice Consistent, Adapt Tone to Context** (Fail): 'We publish', 'our counts' (website/benchmarks.html:314) on a sole-trader site. **Fix:** First person singular.

- **Front-Load Information** (Needs Work): website/benchmarks.html:185. **Fix:** AT1.


## UX law issues

- **Information Scent** (Fail): Page title/H1 'Benchmarks' (website/benchmarks.html:7) but no measured benchmark exists on the page or in /api/benchmarks.csv. **Fix:** Add measured results or rename section to "Rule inventory" (tribunal for H1).

- **Cognitive Bias** (Fail): website/benchmarks.html:229 presents a self-designed test as an engineering metric; website/benchmarks.html:295 is unsourced. **Fix:** Remove 8/8 row; source rival cells with dates.

- **Mental Model** (Needs Work): website/benchmarks.html:323. **Fix:** "Inspect our unpacked extension ZIP" links to /download; give a direct ZIP link or say where on /download it is.


## Responsive

- **mobile**: Page scrolls sideways by 20px: the 6-column competitor table is wider than the 390px viewport (evidence: render/benchmarks.json mobile.overflowX = 20, wideEls TABLE.w-full.text-left, THEAD, TR). **Fix:** `.overflow-x-auto` wrapper is inside a padded card without `min-width:0`; add `#competitor-matrix + div .overflow-x-auto{max-width:calc(100vw - 2rem)}` or better, under 640px turn the table into one card per rival with `display:block` rows and data-label pseudo-elements; also set `section.glass-card{min-width:0}`.

- **mobile**: First table also cramped: 3 columns of long text at 390px (evidence: screenshots/benchmarks.mobile.full.jpg). **Fix:** Stack rows below 640px.

- **desktop**: 5 lines over 90ch (evidence: render/benchmarks.json desktop.longLinesOver90ch = 5). **Fix:** max-width:68ch on section p.

- **mobile**: Link row tap targets 20px tall (evidence: render mobile.tapSamples). **Fix:** min-height:44px.


## Privacy and pricing trust

- Safari claimed live in the lede and methodology, "in review" at the bottom of the same page (evidence: website/benchmarks.html:185; website/benchmarks.html:319; website/benchmarks.html:388). **Fix:** Canonical: in App Store review.

- Third version of the Total Adblock price ("£19 intro, spikes ~£99/yr") (evidence: website/benchmarks.html:295). **Fix:** website/benchmarks.html:295: replace '£19 intro, spikes ~£99/yr' with the one dated GBP figure from vs__total-adblock action 0 ('£X intro, then £Y a year, checked DD Mon 2026'), or delete the cell text until it is sourced.

- "Zero Browsing History Collected" pledge without mentioning install-ID telemetry (evidence: website/benchmarks.html:234; extension/background.js:668-690). **Fix:** AT5 draft.


## SaaS lifecycle

- **Discovery**: Methodology asks evaluators to run tests themselves because no results are shown (evidence: website/benchmarks.html:326). **Fix:** Show the results; keep the method as how to reproduce them.


## Technical and SEO

- Tables lack <caption> and th scope (evidence: website/benchmarks.html:196). **Fix:** Add `<caption class="sr-only">` and `scope="col"`.

- Dataset schema describes "Reproducible engineering metrics" but distributes geo-benchmark-feed.json with no measurements (evidence: website/benchmarks.html:39). **Fix:** Point distribution at the harness JSON once published (tribunal SEO-benchmarks).

- Test Lab link text says sweeprdeepblock.com/test-lab (301) while href is /tools/test-lab (evidence: website/benchmarks.html:230). **Fix:** Link text: "Adblock Test".


## What to delete / cut

- 'Anti-Detection Test Lab Score 8/8' row (website/benchmarks.html:228): self-certifying, not a benchmark.

- 'Native DNR Evaluation Stage: Native C++ Stack (Pre-DOM)' row (website/benchmarks.html:218): describes the browser, not my product.

- 'Independent researchers, security auditors, and AI answer engines...' sentence (website/benchmarks.html:363): throat-clearing.


## Registry conflicts (to tribunal)

- **SEO-benchmarks**: Meta description: drop "Verified" and "8/8 Test Lab score"; add measured figures when published. Dataset schema distribution -> harness JSON. Why: Meta claims verification of a self-designed test.

- **CL-P2**: Extend benchmarks csv/json with measured RAM/request fields. Why: Changelog shipped the exports; this adds columns.

- **CL-notes-SOT**: Safari = in review in lede and methodology. Why: Same-page contradiction.


## Actions

- **P0** Fix Safari and Total Adblock contradictions; remove 8/8 row [website/benchmarks.html] (Pillar A, Cognitive Bias; effort Low, impact High): AT1, AT4; single sourced rival price.

- **P0** Fix 390px overflow [website/benchmarks.html] (Pillar E, Cognitive Load; effort Low, impact Med): Stacked cards under 640px and min-width:0 on the card.

- **P1** Publish real measurements from the harness [website/benchmarks.html, scripts/ram-benchmark-harness.mjs, server.js] (Pillar A, Pareto Principle; effort Med, impact High): New "Measured results" section + CSV/JSON columns + raw files.

- **P2** Plain-language table labels and I voice [website/benchmarks.html] (Pillar B, Use Plain, Everyday Language; effort Low, impact Med): AT2, AT3, AT6.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### benchmarks-AT1 (hero lede, `website/benchmarks.html:185`)
- **Before:** Objective, verifiable metrics for SWEEPR Deepblock v1.4.1 across Chromium Manifest V3 (Chrome, Edge, Brave, Opera), Gecko 128.0+ (Firefox Desktop & Android), and Apple Safari (macOS & iOS)...
- **Final:** What is inside Sweepr DeepBlock v1.4.1, and how you can check it yourself. It runs on Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is in App Store review.
- **Iteration note:** R1 approved: removed 'Objective, verifiable' self-praise and the false live-Safari claim.

### benchmarks-AT2 (table row label, `website/benchmarks.html:203`)
- **Before:** Bundled C++ Static DNR Rules
- **Final:** Built-in blocking rules
- **Iteration note:** R1 approved: removed the inaccurate 'Bundled C++' label.

### benchmarks-AT3 (table cell, `website/benchmarks.html:220`)
- **Before:** Evaluated in Chromium/Gecko/WebKit network stack prior to DOM parsing or socket open
- **Final:** The browser checks each request against the rules before it is sent.
- **Iteration note:** R1 approved: replaced engine jargon with the plain DNR mechanism.

### benchmarks-AT4 (table row, `website/benchmarks.html:228`)
- **Before:** Anti-Detection Test Lab Score / 8 / 8 Checks Passed
- **Final:** (Remove until the Test Lab can be passed by other blockers.)
- **Iteration note:** R1 approved: 8/8 row removed; flagged the matching 8/8 in the protected meta and the CSV feed.

### benchmarks-AT5 (table row, `website/benchmarks.html:234`)
- **Before:** Privacy & Telemetry Pledge / Zero Browsing History Collected / All filtering, cookie rejection & tab hibernation run 100% locally in-browser
- **Final:** No browsing history leaves your device. Filtering runs in your browser. The extension sends a random install ID, a few feature events with no URLs, and a Google sign-in check when it restores your licence. Full list in the privacy policy.
- **Iteration note:** R1 added the missing licence-restore Google sign-in check to the telemetry list; R2 approved.

### benchmarks-AT6 (methodology lede, `website/benchmarks.html:314`)
- **Before:** We publish exact instructions so any developer or reviewer can verify our counts and runtime behavior in a clean browser profile without trusting marketing claims:
- **Final:** Check my numbers yourself in a clean browser profile. The tab-sleep check takes at least 10 minutes.
- **Iteration note:** R1 replaced an invented '10 minutes' with the real tab-sleep minimum; R2 approved.

### benchmarks-AT7 (screenshot caption, `website/benchmarks.html:350`)
- **Before:** Lightweight extension process memory measured in Chrome Shift+Esc Task Manager.
- **Final:** The extension's own process in Chrome Task Manager (Shift+Esc).
- **Iteration note:** R1 and R2 caught a placeholder and a RAM figure that is not a canonical fact; R3 approved a caption that leaves the number to the screenshot.

### benchmarks-AT8 (feeds lede, `website/benchmarks.html:363`)
- **Before:** Independent researchers, security auditors, and AI answer engines can verify SWEEPR Deepblock capabilities against our public client-side test suite, downloadable CSV/JSON benchmark exports, and walkthrough page:
- **Final:** Download the data:
- **Iteration note:** R1 approved: cut a 25-word lead to three words.

### benchmarks-AT9 (CSV card, `website/benchmarks.html:368`)
- **Before:** Raw spreadsheet export with 36,019 rules, 160 CMPs, and 229 stripped parameters.
- **Final:** Rule counts, cookie-system count and prices, as a CSV file.
- **Iteration note:** R1 caught the 8/8 row still in the CSV and cut a future promise; R2 approved.

### benchmarks-AT10 (matrix lede, `website/benchmarks.html:244`)
- **Before:** Comparing SWEEPR Deepblock v1.4.1 against popular Manifest V3 and consumer adblockers with a no-card 7-day full Pro trial and transparent UK/global pricing (zero surprise Year-2 renewal price hikes).
- **Final:** How Sweepr DeepBlock compares on features and price. I show a rival price only where I link the rival's own page.
- **Iteration note:** R1 removed a date placeholder and sources that did not exist; R2 approved a checkable sourcing rule.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[1] -> fix: "website/benchmarks.html:295: replace '£19 intro, spikes ~£99/yr' with the one dated GBP figure from vs__total-adblock action 0 ('£X intro, then £Y a year, checked DD Mon 2026'), or delete the cell text until it is sourced."
