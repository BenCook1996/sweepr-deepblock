# P0-9 plan: Delete the scripts that stamp today's date on 'Verified Working' cards

LANE worktree: `/home/claude/wt/L5` (all paths below are relative to it). Planner: no code edited.

## 1. Goal and findings closed

Three pages still run an inline script that rewrites `#glueVerifiedText` to "Verified Working as of <visitor's today> / <visitor's browser> v<visitor's version>". That is fabricated freshness: a Brave or Firefox reader is told their own browser was "verified" on the day they read the page. The other 39 pages with the card were already switched to a static card in CL-2026-12-04. These three are the leftovers (`grep -rL "Last verified" $(grep -rl glueVerifiedText website)` returns exactly these 3).

Findings closed:
- `setup__brave-macos-apple-silicon` (F): uxLawIssues **Cognitive Bias** (Fail, "Lines 168-181: script sets #glueVerifiedText ..."); deleteList "Inline script at lines 168-181 ..."; contentIssues **Keep Voice Consistent, Adapt Tone to Context** (version half: "v1.4.0 at :164 and 9 more places" vs JSON-LD 1.4.1); technicalSeo "Meta description and visible copy say v1.4.0 while schema says 1.4.1"; actions "Delete the date-forging status script", "v1.4.0 to v1.4.1 on this page".
- `setup__thorium-chromium-browser` (F): uxLawIssues **Cognitive Bias** (Fail, "Lines 168-181 rewrite #glueVerifiedText ..."); deleteList "Inline script lines 168-181 (date and browser forging)"; contentIssues **Keep Voice Consistent, Adapt Tone to Context** (version half: "v1.4.0 11 times"); technicalSeo "Meta description says v1.4.0"; action "Delete the date-forging status script and fix the version"; plus the TR-114 approved removal of the "guaranteed long-term MV2" claim.
- `solutions__investing-tradingview-charts-filter-ai-slop-and-scams` (F): uxLawIssues **Visibility of System Status** (Fail, "Script at :169-182 sets glueVerifiedText ..."); privacyPricing "Fabricated verification date shown to every visitor"; deleteList ":169-182 date-faking script"; technicalSeo "Body says v1.4.0 (14 times) while JSON-LD softwareVersion is 1.4.1"; action "Delete the script that fakes the verified date".

Fact check: `extension/manifest.json:6` is `"version": "1.4.1"`, and JSON-LD `softwareVersion` on all 3 pages is already `1.4.1`.

## 2. Exact changes

### 2a. Status card: identical edit on all 3 files

Files (3):
- `website/setup/brave-macos-apple-silicon.html` (card at ~161-167, script at ~168-181)
- `website/setup/thorium-chromium-browser.html` (card at ~161-167, script at ~168-181)
- `website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html` (card at ~162-168, script at ~169-182)

In each file, locate this exact current card text and change two lines:

Current:
```html
        <span id="glueVerifiedText" class="font-bold text-emerald-900">Verified Working as of Dec 2026 / Chrome v131</span>
        <span class="rounded-full bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white">v1.4.0 Live</span>
```
New (byte-identical to the 39 CL-2026-12-04 pages, e.g. `website/solutions/crunchyroll-anime-streams-block-video-ads.html:164-165`):
```html
        <span id="glueVerifiedText" class="font-bold text-emerald-900">Last verified 4 Dec 2026 (v1.4.1 release tests)</span>
        <span class="rounded-full bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white">v1.4.1 Live</span>
```
Keep the wrapper `<div id="glueStatusCard" ...>`, the inner flex div and the `<p class="mt-1 ...">Tested against live ad scripts ... 8-point adblock test lab ...</p>` line exactly as they are (same as the 39 pages). Do not move the card.

Then delete the whole inline script that directly follows the card's closing `</div>`, from the line `    <script>` up to and including `    </script>` (14 lines), i.e. the block that starts:
```html
    <script>
      (function(){
        try {
          var d = new Date();
          var m = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
```
and contains `if (el) el.textContent = 'Verified Working as of ' + m + ' / ' + bName + ' v' + bVer;`. After deletion the card's closing `    </div>` is followed directly by the `<header class="space-y-4">` line (check the 39 pages: card `</div>` then `<header`). Do not touch any other `<script>` on the page (nav.js, i18n.js, JSON-LD, the head inline script at ~37, speculationrules at ~69/70).

### 2b. v1.4.0 -> v1.4.1 token swaps (all remaining occurrences)

Rule: replace the token `v1.4.0` with `v1.4.1` everywhere on the 3 pages, EXCEPT the 5 image/caption strings on the investing page listed in 2c (those describe captures/marketing images of unknown build, so the version is dropped, not relabelled). Titles and h1s contain no `v1.4.0` and must not change.

brave-macos (10 tokens total, 9 after 2a):
- :15 meta description, :25 og:description, :30 twitter:description, :36 TechArticle `"description"` inside JSON-LD: `Configure SWEEPR Deepblock v1.4.0 on Brave` -> `Configure SWEEPR Deepblock v1.4.1 on Brave` (4 places, identical string).
- :164 badge (done in 2a).
- :198 `<strong>SWEEPR Deepblock v1.4.0</strong>` -> `v1.4.1`.
- :211 `SWEEPR Deepblock v1.4.0 contains pure HTML/CSS/JavaScript` -> `v1.4.1`.
- :224 `Brave Standard / Per-Site OFF + SWEEPR v1.4.0` -> `v1.4.1`.
- :237 `Install SWEEPR Deepblock v1.4.0 from the` -> `v1.4.1`.
- :263 pill `SWEEPR Deepblock v1.4.0</span>` -> `v1.4.1`.

thorium (11 tokens total, 10 after 2a):
- :15, :25, :30, :36 (TechArticle description): `how to run SWEEPR Deepblock v1.4.0.` -> `v1.4.1.` (4 places).
- :164 badge (2a).
- :188 subhead `configure SWEEPR Deepblock v1.4.0 cleanly` -> `v1.4.1`.
- :198 `<strong>SWEEPR Deepblock v1.4.0</strong>` -> `v1.4.1`.
- :208 h2 `How SWEEPR Deepblock v1.4.0 Runs on Thorium` -> `v1.4.1` (this is an h2, not the h1; token-only swap allowed).
- :224 `Thorium + SWEEPR Deepblock v1.4.0` -> `v1.4.1`.
- :238 `Install SWEEPR Deepblock v1.4.0 from the` -> `v1.4.1`.
- :262 pill `SWEEPR Deepblock v1.4.0</span>` -> `v1.4.1`.

investing-tradingview (14 tokens total: 1 in 2a, 8 swapped here, 5 handled in 2c):
- :165 badge (2a).
- :188 pill `v1.4.0 • Investing &amp; TradingView Clean Charts Guide` -> `v1.4.1 • ...`.
- :190 hero lead `SWEEPR Deepblock v1.4.0 neutralizes` -> `v1.4.1`.
- :197 `<strong>SWEEPR Deepblock v1.4.0</strong> pairs` -> `v1.4.1`.
- :203 pill `v1.4.0 Architecture` -> `v1.4.1 Architecture`.
- :221 table th `SWEEPR Deepblock v1.4.0</th>` -> `v1.4.1`.
- :239 link text `SWEEPR Deepblock v1.4.0</a>` -> `v1.4.1`.
- :297 FAQ answer `Yes. SWEEPR Deepblock v1.4.0 is purpose-built` -> `v1.4.1`.
- :312 pill `SWEEPR Deepblock v1.4.0</span>` -> `v1.4.1`.

### 2c. Investing page: drop the version from image text (do not relabel)

The two `/screenshots/*-real.png` captures show no version number (checked: popup shows the old "SWEEPR Deepblock" header; Task Manager shows tab titles with old "£2.50/mo" pricing, so they predate v1.4.1). `slide-4-scam-shop-search.png` is a store marketing slide. Writing "v1.4.1" on them would be a new unverified claim, so remove the version token only:
- :247 h2 `Verified v1.4.0 Screenshots on Financial &amp; Chart Tabs` -> `Verified Screenshots on Financial &amp; Chart Tabs` (keep `id="verifiedCapturesHeading"`; the wider "Verified" rename belongs to P0-10).
- :254 alt `Sweepr DeepBlock v1.4.0 filtering AI slop and sponsored scam clutter` -> `Sweepr DeepBlock filtering AI slop and sponsored scam clutter` (the false AI-slop claim itself is P0-7 / P0-10 scope; do not rewrite or delete the figure here).
- :268 alt `Chrome Shift+Esc Task Manager showing Sweepr DeepBlock v1.4.0 running at 41,924K` -> `Chrome Shift+Esc Task Manager showing Sweepr DeepBlock running at 41,924K`.
- :282 alt `Sweepr DeepBlock v1.4.0 extension popup showing live module toggles and protection status` -> `Sweepr DeepBlock extension popup showing live module toggles and protection status`.
- :284 figcaption `Sweepr DeepBlock v1.4.0 popup controls for` -> `Sweepr DeepBlock popup controls for`.

### 2d. Thorium: remove the "guaranteed long-term MV2" claim (TR-114, smallest sentence-level edit)

Locate (~:247): `If you want guaranteed long-term MV2/WebRequest support, Mozilla Gecko 128.0+ browsers (<a ...>Firefox</a> or <a ...>LibreWolf</a>) are natively maintained.`

Change only the opening words and the verb phrase:
`If you want guaranteed long-term MV2/WebRequest support, Mozilla Gecko 128.0+ browsers (` -> `If you want MV2/WebRequest support, Mozilla Gecko 128.0+ browsers (`
and `) are natively maintained.` -> `) still support it natively.`

Result: `If you want MV2/WebRequest support, Mozilla Gecko 128.0+ browsers (<a href="/setup/mozilla-firefox-desktop-android" class="text-emerald-700 underline">Firefox</a> or <a href="/setup/librewolf-hardened-firefox" class="text-emerald-700 underline">LibreWolf</a>) still support it natively.` Both links and their attributes unchanged. No other edit in that paragraph.

### 2e. JSON-LD dateModified

Leave `dateModified` unchanged on all 3 pages. The 39 CL-2026-12-04 pages kept theirs when the static card shipped, and the schema date change is logged as a registry conflict in the audit, not approved here.

## 3. Guardrails (quoted) and what NOT to change

- TR-109 (brave-macos, protected winner): "Approve now: delete the date-forging status script, the v1.4.1 swap, removal of the 'form-dirty tabs' claim, and correction of contradictory Shields advice, each as the smallest sentence-level edit. Reject now: aiTells rewrites of subhead, Direct Answer, architecture paragraph, step 1 and FAQ 3, plus CTA block, Next Steps, sticky bar and step reordering ... Keep slug, <title>, h1, canonical."
- TR-114 (thorium, protected winner): "Approve now: delete the status script (lines 168-181), swap v1.4.0 to v1.4.1, and remove the 'form-dirty' and 'guaranteed long-term MV2' claims with the smallest sentence-level edits. Reject aiTells rewrites and template moves until thorium is Indexed and the P2-4 title test has a 14-28 day result. Keep slug, <title>, h1, canonical."
- TR-132 (investing, protected winner): "Use exactly the static card markup from the 39 CL-2026-12-04 pages, in the same position; keep index,follow. Verify: no script on the page writes the visitor's browser or month."

Do NOT change:
- `<title>`, `<h1>`, canonical, robots meta (`index, follow, ...`), slug, primary keyword on any of the 3 pages. (No `v1.4.0` appears in any title or h1.)
- "form-dirty" sentences (brave :256, thorium :211): owned by **P0-26** (same lane, later), which has its own replacement copy. Leave them for P0-26 so the protected pages get one traceable edit per claim.
- Contradictory Brave Shields advice (:198 vs :238): approved by TR-109 but not part of P0-9; leave.
- "SWEEPR Deepblock" casing, aiTells, FKGL, jargon, CTA block, sticky bar, step order: rejected until after the gate.
- AI-slop claims, slide-4 figure, "Verified" captions/h2 wording, "Verified Research" pill, "Clean Verified Chart View": owned by P0-7 / P0-10 / P1-16. Only the version token is touched there (2c).
- JSON-LD `softwareVersion` (already 1.4.1), offers, dateModified.
- sitemap.xml, IndexNow, analytics events, funnel params: untouched.

## 4. Tests

1. Targeted check (run from `/home/claude/wt/L5`):
```bash
F="website/setup/brave-macos-apple-silicon.html website/setup/thorium-chromium-browser.html website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html"
grep -c 'v1\.4\.0' $F                          # expect 0 each
grep -rn 'Verified Working as of' website       # expect no output
grep -rln "getElementById('glueVerifiedText')" website   # expect no output
grep -c 'Last verified 4 Dec 2026 (v1.4.1 release tests)' $F   # expect 1 each
grep -c 'toLocaleDateString\|navigator.userAgent' $F   # expect 0 each (confirm no other script reads clock/UA; if non-zero, inspect, it must not be in the card area)
grep -c 'guaranteed' website/setup/thorium-chromium-browser.html   # expect 0
grep -c 'form-dirty' website/setup/brave-macos-apple-silicon.html website/setup/thorium-chromium-browser.html  # expect 1 each (left for P0-26)
grep -rL "Last verified" $(grep -rl glueVerifiedText website)   # expect no output (all 42 card pages static)
```
2. Card markup parity: `node -e` script that extracts the `<div id="glueStatusCard"` ... first closing `</div>\n    </div>` block from each of the 3 files and from `website/solutions/crunchyroll-anime-streams-block-video-ads.html`, normalises leading whitespace, and asserts they are equal; and asserts the text after the card's closing `</div>` (skipping whitespace) starts with `<header`.
3. Protected-winner check: `git -C /home/claude/wt/L5 diff -U0 -- <3 files> | grep -E '^[-+].*(<title>|<h1|rel="canonical"|name="robots")'` -> expect no output.
4. JSON-LD still parses: node script that pulls every `<script type="application/ld+json">` from the 3 files and `JSON.parse`s it; assert `softwareVersion === "1.4.1"` and TechArticle description has no `1.4.0`.
5. `node scripts/technical-seo-audit.mjs`
6. `node scripts/schema-pricing-parity-audit.mjs`
7. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
8. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging failures that need Windows).
(The tier1 T1-11 glue-card test only covers 5 other routes; the e2e suite is not needed for an inline-script removal on 3 pages, but the executor may run `--tier=1` if time allows.)

## 5. Owner steps

None required for this action. Optional note for the owner: the "4 Dec 2026 (v1.4.1 release tests)" wording is the same claim the 39 pages already make; it refers to the v1.4.1 release tests, not a browser-specific test on Brave for Mac, Thorium or Investing.com. If the owner later runs a dated test on those exact targets, the card text can be made specific (P1-12 / TR-46 cover this).

## 6. Likely grade changes (conservative)

All three pages are F with many other open Fail items (FKGL 10.7 / 13.0, jargon, contradictory Shields advice, form-dirty claim, AI-slop claims and "Verified" marketing images on investing, permissions microcopy). Removing the forged date and fixing the version closes one Cognitive Bias / Visibility of System Status fail and the version-consistency half of one content issue each, but does not lift the overall letter.
- brave-macos: stays F. Resolved: "Cognitive Bias (date-forging script)", "v1.4.0 vs 1.4.1 version mismatch".
- thorium: stays F. Resolved: "Cognitive Bias (date-forging script)", "v1.4.0 vs 1.4.1 version mismatch", "guaranteed long-term MV2 claim".
- investing-tradingview: stays F (AI-slop false claims remain). Resolved: "Visibility of System Status (date-faking script)", "Fabricated verification date", "v1.4.0 vs 1.4.1 version mismatch".
