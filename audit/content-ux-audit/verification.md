# Adversarial verification (Phase 4A), 4 Dec 2026

**Verdict: PASS WITH CORRECTIONS.** All 142 pages are complete and parse. The main problems were false-feature claims that had no finding (22 pages), a few auditors treating the AI-slop/fake-shop features as real, uneven grades for pages built from the same template, and missing registry conflicts on install-CTA and demo changes. All of these are now fixed in `pages/*.json` and `.md`. The `aiTells` arrays were not touched.

Grade distribution: before 16 F / 71 D / 55 C / 0 B / 0 A. After 18 F / 79 D / 45 C / 0 B / 0 A.

Machine-readable log: `verification.json`. Each edited page's `.md` now ends with a "Verifier corrections (Phase 4A)" section that lists every change.

## 1. Completeness
- All 142 manifest slugs have `pages/<slug>.json` and `.md`. Every schema key is present. Each page has at least one `deleteList` item and at least one action. All JSON is valid (checked after every write).
- **Evidence spot checks (445 in total):**
  - 251 `file:line "quote"` citations were matched against source by script.
  - 185 `render/<slug>.json <viewport>.<field>=N` measurements were matched against the render files. All 185 were correct.
  - 9 load-bearing facts were checked by hand: `tools/test-lab.html:448` and `:598`, `server.js:3982`, `extension/content/deepstealth-main.js:658`, the status-card script lines on the 3 winners, the count of 39 static "Last verified" cards, and the slide-4 figure lines on 10 /solutions pages.
- **Corrected (29):**
  - B7 /solutions sticky-bar citation "14-Day Money-Back Guarantee" was 1 line off on all 20 pages (for example `:345` should be `:346`).
  - `ai-info` `server.js:8472` should be `:8474`.
  - `faq__is-safari-supported-yet` `:199` should be `:200`.
  - Vivaldi guide `:191` should be `:193`.
  - The /videos hub quoted "none recorded yet", which is not on the page. It now quotes line 180.
  - investing-tradingview cited script lines `170-181`. They are `169-182` (5 places).
  - The roblox Information Scent evidence said the page "contains no AI-slop content". The figcaption at line 256 does claim it.

## 2. AI-slop / scam filtering and fake-shop warnings (BRIEF correction)
These are the pages whose source sells the unimplemented feature. Each now has a credibility finding (`privacyPricing`) and a P0 action with exact lines:
- `/` (index.html:340, :403, demo step 4)
- `/pricing` (pricing.html:402-404, "filters AI spam results")
- All 9 `/vs` pages (demo step 4 "AI Search Slop Cleansed")
- 9 /solutions pages with the slide-4 figure "Low-quality AI slop ... filtered cleanly": anime-streaming, coinmarketcap, curseforge, dex-token, fextralife, mangadex, nexus-mods, quora, threads
- roblox (figure at :256)
- investing-tradingview (it already had the finding)

Before this pass, only investing-tradingview, curseforge (partly) and mangadex/nexus/quora/threads (as an "info scent" issue only) flagged these claims. Home, pricing and all /vs pages had nothing.

Fact errors in the audit itself, now corrected:
- `setup__brave-browser-deepstealth`: flagged its accurate "no shopping-review scanners" line as contradicting "shipped" fake-shop and AI-slop features. Its P0 action also pointed to an aiTells draft that claims fake-shop warnings. It now points to the final.
- `guides__how-to-stop-temu-shein-scam-popups-and-tracking`: graded D for "contradicting" a fake-shop feature that does not exist. The page is accurate.
- `guides__how-to-block-sponsored-ads-on-google-search-2026`: rationale, Mental Model finding, registry conflict and action reframed. The guide is accurate; / and /vs are wrong.
- `solutions__roblox-...`: rationale said "the canonical feature list includes fake-shop warnings (popup.js storeSafetyCard)". The proofOfWork asked for a fake-shop warning screenshot.
- `ai-info`: asked for "all 8 canonical features", including the AI-slop filter and fake-shop warnings. It now asks for 6 implemented features plus a "Not in v1.4.1" line.
- `home` proofOfWork: asked for a before/after of "the AI-slop filter". It now asks for proof of a shipped feature.
- `solutions__tradingview-charts-web-reduce-browser-ram-usage`: cross-link fix said "scam filtering" intent. Reworded.

## 3. "Verified Working as of <today>" card
- Source check: the dynamic script is still on exactly 3 protected winners: brave-macos (lines 168-181), thorium (168-181) and investing-tradingview (169-182). 39 pages carry the static "Last verified 4 Dec 2026 (v1.4.1 release tests)" card.
- All 3 dynamic pages have the finding and a registry conflict. No page with the static card is described as self-updating.
- Only the investing line range was wrong, and it is now fixed.

## 4. Test Lab rigging and "8/8"
- The tools__test-lab finding is confirmed in code. Check 1 needs `dataset.sweeprExtensionActive === '1'` (test-lab.html:448, also :598), and the probes pass only when DeepStealth swaps the body (`server.js:3982`, `deepstealth-main.js:658`).
- Before this pass, the /vs pages treated it unevenly: only adguard and ublock referred to it, and only in passing.
- All 9 /vs pages now have the same Cognitive Bias (Fail) finding on the "Run 8/8 Adblock Test Lab" Next Steps card. The fix applies the already-final aiTells copy: "Run the 8-check Test Lab" plus "Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz."
- 1337x (protected winner) presented "0 Video Ads (8/8 Anti-Detection)" as proof with no rigging finding. Added, with a winner registry conflict.
- Site-wide, not fixed per page: the static status card ("Run the 8-point adblock test lab") and the nav/footer "8/8 Adblock Test Lab" link appear on about 130 pages. Adding the finding to every page would bloat the report. The fix belongs in one shared-template action on tools__test-lab: make the test fair, or rename the link "Adblock test" everywhere.

## 5. Grade calibration (like with like)
Lowered (13):
- **6 /vs pages C -> D:** adblock-plus, adguard, brave-shields, ghostery, ublock-origin-lite, windscribe. They have the same false AI-slop demo step as /vs, pie and total-adblock, which were already D.
- **home C -> D:** false AI-slop step on the homepage demo.
- **3 /solutions pages C -> D:** anime-streaming, coinmarketcap, dex-token. They have the same false slide-4 figure as the 6 D pages from the other batch.
- **setup__brave-macos-apple-silicon and setup__thorium-chromium-browser D -> F.** They carry the same date-forging script that made investing F, contradictory version facts on the page (v1.4.0 ten or eleven times against v1.4.1 in the status card) and a false "form-dirty" claim. This now matches 1337x and investing.
- **faq__how-229-url-tracker-stripping-works C -> D.** It has the same undisclosed self-exemption (sweeprdeepblock.com, sweeprcleaner.com and sweeprvpn.com are excluded from stripping) that holds the strip-utm guide at D.

Raised (1):
- **guides__how-to-stop-temu-shein-scam-popups-and-tracking D -> C.** Its D rested on the false premise above. Its remaining defects match the C-graded X/Twitter guide, whose slug also promises protection that the body declines.

Reviewed and left as they are, because the rationale gives a page-specific reason:
- /setup: D for Safari-live claims (mozilla, orion) and for the unsourced Arc shutdown or form-dirty claims (arc, floorp); C for the rest.
- /solutions B6 vs B7 C/D splits: page-specific honesty, or invented facts.
- /faq: F for track-browsing-history and ram-tamer, whose core answers are false.
- /videos: watch pages F (fake VideoObject plus "recorded" transcripts); hub D.

## 6. Actionability
26 vague fixes were rewritten into exact edits. Examples:
- "See vs pages fix." became the exact nav.js:488-499 retargeting change or a footer disclosure line.
- "Single sourced figure." became the dated-price instruction with a fallback.
- "Add button." / "Add." / "Delete." / "Remove." on login, checkout-success and order became exact copy, selectors and line ranges.
- Also fixed: "Same as other vs pages." / "As above." (ublock), "See /tools fix." (calculator, test lab), "See pricing action." (order), "Remove from hero." / "Install first." (setup), "Footer links." (Safari app), "Add the card." (deals), "Say it once." (es), "Once, in AT3." (videos), "Remove on /terms." (terms) and "Drafts above." (solutions).

About 150 short fixes that point to a named aiTells ID ("Use AT3") were left as they are: the exact before -> after lives in that aiTell.

## 7. Registry conflicts added (31)
- `CRM-install-param` (8): new hero install buttons to /download?install=1 on vs__adblock-plus, adguard, brave-shields, ghostery, pie, total-adblock, windscribe and ublock-origin-lite.
- `CRM-install-param` (1): new install step in the YouTube MV3 guide.
- `CRM-checkout-plan-param` (1): order.html change to what ?plan=monthly charges.
- `CL-P1-3` (10): 6-step demo becomes 5 steps and the Next Steps card is retitled, on 9 /vs pages and home.
- `CRM-event-demo_step_completed` (9): the step values shift on all 9 /vs pages, none of which listed the event.
- `SEO-solutions__1337x-torrent-indexer-block-video-ads` (1): 8/8 removal on a protected winner.
- `CL-notes-winners` (1): GeeksforGeeks winner body edits. Every other winner already logged this.
- All 6 protected winners now log their body changes under their SEO id and/or CL-notes-winners.

Not added: no registry id governs these items, so there is nothing to log against.
- Title and h1 rewrites on non-indexed utility surfaces: ios-app meta, login h1, uninstall h1, SSR checkout/404/test-lab-results titles, the extension welcome h1 and the Android companion title.
- The new /solutions filter input and the calculator number inputs. CRM-forms covers only the support, login and order forms.

## 8. Open items for the owner or tribunal
- The source of truth (notes.md section 1 / CL-notes-SOT) should state outright that AI-slop/scam filtering and fake-shop warnings are not in v1.4.1. The site still has 22 pages that claim them.
- The protected-winner slugs `.../filter-ai-slop-and-scams` (investing) and roblox promise the unshipped feature. Changing a slug is a tribunal decision, and SEO-protected.
