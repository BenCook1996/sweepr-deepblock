# /tools: audit

**File:** `website/tools/index.html`  
**Grade:** D  
**Pillars:** A D, B C, C C, D C, E D

**Why this grade:** The hub promises 'zero browsing history logged' and answers 'Does running a diagnostic test log my IP address?' with 'No', while nav.js tags every /tools/ visitor into a 'TestLab_Runners_NoPurchase' retargeting audience and GA4 loads via the first-party /metrics proxy. It also calls the same tool by three names.

**Summary:** A thin hub whose privacy promise is contradicted by the site's own tracking code.

## AI tells and Swap Test failures (round-1 drafts)

### tools-AT1 (Filler)
- Location: `website/tools/index.html:166` (hero eyebrow)
- Before: "SWEEPR Interactive Diagnostics · v1.4.1 · 100% Client-Side"
- Draft: "Free tools. They run in your browser."
- Status: draft

### tools-AT2 (Hedged/neutral)
- Location: `website/tools/index.html:168` (hero lede)
- Before: "Inspect your browser protection and memory footprint locally. All diagnostics run inside your browser with zero browsing history logged."
- Draft: "Check what your browser lets through, and estimate how much memory your tabs use. The checks run in your browser. This site counts visits with first-party analytics; see /privacy."
- Status: draft

### tools-AT3 (Feature-not-outcome)
- Location: `website/tools/index.html:177` (RAM card body)
- Before: "Model Chromium multi-process renderer memory across 5–120 open tabs and see how blocking Prebid/OpenRTB auctions plus 10-minute idle tab discarding reduces RAM pressure."
- Draft: "Move a slider to your tab count and get a rough estimate of the memory ads and idle tabs use. (Estimate only until my benchmark runs are published.)"
- Status: draft

### tools-AT4 (Hedged/neutral)
- Location: `website/tools/index.html:195` (Benchmarks card body)
- Before: "Inspect our Manifest V3 declarativeNetRequest rule breakdown (36019 static rules + 100 OTA delta rules) and compare memory footprint against legacy blockers."
- Draft: "See exactly what is inside Sweepr DeepBlock: 36,019 built-in rules, 100 rules I can update between releases, and how I test them."
- Status: draft

### tools-AT5 (Swap Test fail, Swap Test fail)
- Location: `website/tools/index.html:215` (CTA band h2)
- Before: "Block Ads, Trackers & Idle Tab Bloat Automatically"
- Draft: "Fix what the tests found"
- Status: draft

### tools-AT6 (Feature-not-outcome)
- Location: `website/tools/index.html:232` (FAQ answer)
- Before: "Installing the SWEEPR Deepblock browser extension (v1.4.1) enables 36019 static Manifest V3 declarativeNetRequest rulesets for ads, trackers, cryptominers, and 229 URL tracking parameters alongside automatic GDPR cookie banner rejection."
- Draft: "First check you run only one blocker. If checks still fail, Sweepr DeepBlock blocks the ads, trackers and pop-up walls these tests look for. Try it free for 7 days."
- Status: draft

### tools-AT7 (Hedged/neutral)
- Location: `website/tools/index.html:237` (FAQ answer (privacy))
- Before: "No. Our diagnostic checks run client-side in your browser DOM and never log browsing history or personal URLs."
- Draft: "The checks run in your browser and send no URLs. The site does record that a test ran and your score (first-party analytics, which sees your IP like any web server). Details: /privacy."
- Status: draft


## Proof of work to add

- A screenshot or short clip of each tool in use (result state, not empty state) on its card, so the hub shows what you get.

- Link to the published harness output (data/benchmarks/ram-benchmark-*.json) from the RAM card once it exists.


## Content and UX writing issues

- **Keep Voice Consistent, Adapt Tone to Context** (Fail): Same tool called 'Live Anti-Detection Test Lab' (website/tools/index.html:15), 'Free Adblock Test Lab' (website/tools/index.html:185) and '8/8 Adblock Test Lab' (footer). **Fix:** Use one name everywhere: "Adblock Test".

- **Use Plain, Everyday Language** (Fail): website/tools/index.html:177. **Fix:** Replace Prebid/OpenRTB, renderer, declarativeNetRequest with "ad auctions", "tabs", "built-in rules".

- **Provide Helpful Microcopy at Friction Points** (Fail): website/tools/index.html:237. **Fix:** Answer the IP question truthfully (AT7).


## UX law issues

- **Cognitive Bias** (Fail): website/tools/index.html:168 vs website/nav.js:488-499 (retargeting_audience_hit with audience_segment "TestLab_Runners_NoPurchase" and page_path fires on /tools/* for visitors without a licence key). **Fix:** Disclose or remove the segment (registry conflict).

- **Law of Similarity** (Needs Work): website/tools/index.html:173: 4 cards look identical but 2 are tools and 2 are articles (benchmarks, param guide). **Fix:** Split into "Tools" (2 cards) and "Read more" (text links).

- **Von Restorff Effect** (Needs Work): The RAM calculator card is highlighted (emerald border) over the Test Lab even though the Test Lab is the primary diagnostic. **Fix:** Highlight none until the tools are fixed; then highlight the one with real data.


## Responsive

- **mobile**: 5 text nodes under 12px (badges) (evidence: render/tools.json mobile.fontUnder12 = 5). **Fix:** `text-[11px]` -> `text-xs`.

- **desktop**: Lede/FAQ lines over 90ch (evidence: render/tools.json desktop.longLinesOver90ch = 2). **Fix:** max-width:68ch.


## Privacy and pricing trust

- "Zero browsing history logged" / "never log" while /tools/* visitors are put in a retargeting audience and GA4 loads via /metrics (evidence: website/tools/index.html:168; website/nav.js:488-499 (retargeting_audience_hit with audience_segment "TestLab_Runners_NoPurchase" and page_path fires on /tools/* for visitors without a licence key); website/tools/index.html:37-60 (gtag + /metrics loader)). **Fix:** Remove the segment for /tools/*, or reword both claims (AT2, AT7).


## SaaS lifecycle

- **Discovery**: Hub is an SEO page with no TTV: no tool runs here (evidence: website/tools/index.html). **Fix:** Embed the Test Lab score widget at the top of /tools so the visitor sees a result in 2 seconds.


## Technical and SEO

- Rule count written "36019" (no thousands separator) three times (evidence: website/tools/index.html:195, website/tools/index.html:216). **Fix:** Write 36,019.

- Meta description names "Live Anti-Detection Test Lab", a name the H1/cards do not use (evidence: website/tools/index.html:15). **Fix:** Align naming (tribunal SEO-tools).


## What to delete / cut

- Benchmarks and parameter-guide cards from the tool grid (website/tools/index.html:191, website/tools/index.html:200): they are articles; move to a text-link row.

- 'More Browser Diagnostics & Guides' grid (website/tools/index.html:243): repeats the Test Lab and Benchmarks cards already above.


## Registry conflicts (to tribunal)

- **CRM-event-retargeting_audience_hit**: Stop tagging /tools/* visitors as TestLab_Runners_NoPurchase, or disclose it. Why: Contradicts the page's privacy promise.

- **SEO-tools**: Meta description: "Live Anti-Detection Test Lab" -> "Adblock Test". Why: One name per tool.


## Actions

- **P0** Make the privacy claims true [website/tools/index.html, website/nav.js] (Pillar E, Cognitive Bias; effort Low, impact High): Remove /tools/ from the retargeting branch in nav.js:488 or rewrite AT2/AT7; tribunal.

- **P1** One name per tool; plain card copy [website/tools/index.html] (Pillar B, Keep Voice Consistent, Adapt Tone to Context; effort Low, impact Med): AT3, AT4 drafts; "Adblock Test" everywhere.

- **P2** Split tools from articles [website/tools/index.html] (Pillar C, Law of Similarity; effort Low, impact Low): Two tool cards, one text-link row.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### tools-AT1 (hero eyebrow, `website/tools/index.html:166`)
- **Before:** SWEEPR Interactive Diagnostics · v1.4.1 · 100% Client-Side
- **Final:** [DELETE] The eyebrow repeats 'Free' from the h1 and 'runs in your browser' from the lede.
- **Iteration note:** R1 flagged the eyebrow as repeating the h1 and lede; R2 approved deleting it.

### tools-AT2 (hero lede, `website/tools/index.html:168`)
- **Before:** Inspect your browser protection and memory footprint locally. All diagnostics run inside your browser with zero browsing history logged.
- **Final:** Test whether sites can detect your ad blocker, and estimate how much memory your tabs use. Both run in your browser. This site counts visits with first-party analytics (see the privacy policy).
- **Iteration note:** R1 stopped the Test Lab being described as a blocker leak test and swapped the raw /privacy path for words; R2 approved.

### tools-AT3 (RAM card body, `website/tools/index.html:177`)
- **Before:** Model Chromium multi-process renderer memory across 5–120 open tabs and see how blocking Prebid/OpenRTB auctions plus 10-minute idle tab discarding reduces RAM pressure.
- **Final:** Move a slider to your tab count to get a rough memory estimate. The saving figure is a fixed guess until I publish measured runs.
- **Iteration note:** R1 cut the doubled 'estimate' and named what is guessed; R2 approved.

### tools-AT4 (Benchmarks card body, `website/tools/index.html:195`)
- **Before:** Inspect our Manifest V3 declarativeNetRequest rule breakdown (36019 static rules + 100 OTA delta rules) and compare memory footprint against legacy blockers.
- **Final:** See exactly what is inside Sweepr DeepBlock: 36,019 built-in rules, 100 rules I can update between releases, and how I test them.
- **Iteration note:** R1 approved: cut the unmeasured 'compare memory against legacy blockers' claim and kept the two canonical rule counts.

### tools-AT5 (CTA band h2, `website/tools/index.html:215`)
- **Before:** Block Ads, Trackers & Idle Tab Bloat Automatically
- **Final:** Try Pro free for 7 days, no card
- **Iteration note:** R1 caught a CTA that sold fixes for checks rivals fail by design; R2 approved a plain trial offer.

### tools-AT6 (FAQ answer, `website/tools/index.html:232`)
- **Before:** Installing the SWEEPR Deepblock browser extension (v1.4.1) enables 36019 static Manifest V3 declarativeNetRequest rulesets for ads, trackers, cryptominers, and 229 URL tracking parameters alongside automatic GDPR cookie banner rejection.
- **Final:** Run only one blocker, and check it is not paused on this site. Checks 1 and 7 look for Sweepr DeepBlock itself, so other blockers always fail those two.
- **Iteration note:** R1 replaced a misleading 'install us to pass' answer with the disclosure that checks 1 and 7 need Sweepr DeepBlock; R2 approved.

### tools-AT7 (FAQ answer (privacy), `website/tools/index.html:237`)
- **Before:** No. Our diagnostic checks run client-side in your browser DOM and never log browsing history or personal URLs.
- **Final:** Not your browsing history. The checks run in your browser. The site does log that a test ran and your score, through first-party analytics that sees your IP like any web server. See the privacy policy.
- **Iteration note:** R1 put the direct answer first and removed the untrue 'send no URLs'; R2 approved.
