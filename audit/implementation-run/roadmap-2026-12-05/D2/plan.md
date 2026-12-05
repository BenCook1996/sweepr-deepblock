# D2 Privacy & content: plan (PLANNER)

Worktree: /home/claude/wt/DEC (branch `owner-decisions`). Owner decisions 8, 9, 11, 12 (DECISIONS.md, 5 Dec 2026) override earlier holds where they conflict; record that in exec.md.
Closes the remaining D2 parts of: P0-5 (Clarity/GA4 retention owner step), P1-26 ("Decide whether to drop 'Verified' from the meta description"), P0-28 (Arc source owner step).

Other packages share this worktree. Do NOT touch: terms.html, order.html, pricing, refund.html (D1); server.js success page (D3); any website/faq/* file (D4); the 6 protected winners and protected-registry.json (D5). server.js is not edited by D2 at all.

## 0. Arc source re-verification (done by planner, 5 Dec 2026)

WebFetch of https://techcrunch.com/2026/10/22/arc-browser-sunsets-december-22-as-the-browser-company-doubles-down-on-dia/ succeeded:
- Headline: "Arc browser sunsets December 22 as The Browser Company doubles down on Dia"
- Published 22 October 2026, 1:01 PM PDT, by Aditya Mehta.
- States: 22 Oct new Arc accounts stop; 23 Nov Arc Search loses AI features and sync; **22 December: Arc stops working entirely on Mac and Windows**, accounts deactivated, personal data deleted within 30 days; passwords, bookmarks, extensions and history can move to Dia.
- It does NOT mention any 15 December date.
Result: URL VERIFIED. Link it (decision 12). Do not remove the date.

## 1. Privacy page: Clarity in use, GA4 retention 14 months (decisions 8, 9)

Audit findings closed: privacy (grade D) contentIssues "no retention periods for support or analytics"; proofOfWork "Publish the GA4 data-retention setting"; P0-5 ownerStep items "Confirm whether CLARITY_PROJECT_ID is set..." and "set the GA4 data retention period and put the exact figure in the privacy table".

File: `website/privacy.html` (5 edits; locate by quoted text)

1a. Intro of "What leaves your browser" (~line 195). Current:
`<p class="text-gray-700 leading-relaxed">This is every kind of data that Sweepr DeepBlock or this website sends out, and where it goes. One row (Microsoft Clarity) only applies while I have that tool switched on.</p>`
New:
`<p class="text-gray-700 leading-relaxed">This is every kind of data that Sweepr DeepBlock or this website sends out, and where it goes.</p>`

1b. "Site visits and clicks" row, 4th cell (~line 207). Current:
`<td class="p-3">Event-level data: the period set in my Google Analytics account (2 or 14 months). I will put the exact period here. The copy in my customer records system: no time limit is set yet. Ask me and I will delete it.</td>`
New:
`<td class="p-3">Event-level data in Google Analytics: 14 months. The copy in my customer records system: no time limit is set yet. Ask me and I will delete it.</td>`

1c. Clarity row (~line 208). Current first two cells:
`<td class="p-3"><strong>How you use a page (only if switched on)</strong> How you scroll, click and move around a page, recorded by Microsoft Clarity. Clarity may set its own cookies.</td><td class="p-3">On site pages, only while I have Microsoft Clarity switched on, and only after you press Yes on the analytics bar. Never on the order, checkout or login pages.</td>`
New:
`<td class="p-3"><strong>How you use a page</strong> How you scroll, click and move around a page, recorded by Microsoft Clarity. Clarity may set its own cookies.</td><td class="p-3">On site pages, only after you press Yes on the analytics bar. Never on the order, checkout or login pages.</td>`
Leave the 3rd and 4th cells ("Microsoft Clarity" / "As long as Microsoft keeps Clarity data. I have not set a shorter limit.") unchanged: no Clarity retention figure is verified, do not invent one.

1d. Section 4 list item (~line 285). Current:
`<li><strong>Microsoft Clarity (only while switched on):</strong> If I switch it on, Clarity records how you scroll, click and move around site pages, so I can see where pages confuse people. It only runs after you press Yes on the analytics bar, and never on the order, checkout or login pages.</li>`
New:
`<li><strong>Microsoft Clarity:</strong> Clarity records how you scroll, click and move around site pages, so I can see where pages confuse people. It only runs after you press Yes on the analytics bar, and never on the order, checkout or login pages.</li>`

1e. Section 7 lawful basis (~line 316). Current:
`<li><strong>To see which pages help people (your consent):</strong> Google Analytics cookies, and Microsoft Clarity while it is switched on, only after you press Yes on the analytics bar.`
New:
`<li><strong>To see which pages help people (your consent):</strong> Google Analytics cookies and Microsoft Clarity, only after you press Yes on the analytics bar.`
(rest of the li unchanged)

Keep: "Last updated: 5 December 2026" line (already today), title, h1, canonical, meta/og/twitter descriptions, JSON-LD, the GPC paragraph (decision 10 / TR-26 is D6's record, copy already says "After 14 days of counts I plan to stop loading Google Analytics..."), GA4 ID, /metrics wording.

## 2. Consistent Clarity wording on the other pages D2 may touch (decision 8)

The fact sheet and two other pages say "when I switch it on" / "If I switch on Microsoft Clarity", which would now contradict the privacy page.

2a. `scripts/lib/fact-sheet.cjs` (~line 84). Replace
`This website uses Google Analytics 4 through my own domain (/metrics), and Microsoft Clarity when I switch it on.`
with
`This website uses Google Analytics 4 through my own domain (/metrics), and Microsoft Clarity once you press Yes on the analytics bar.`
Then run `node scripts/build-ai-info.mjs` (rewrites only the <main> of website/ai-info.html, line ~159). The markdown route reads the same FACT_SHEET, so no server.js edit. UPDATED stays `2026-12-05` / `5 Dec 2026` (real edit date; if the executor's clock date is not 5 Dec 2026, set UPDATED and ai-info.html dateModified to the real date per TR-1).

2b. `website/reddit.html` (~line 187). Replace
`If I switch on Microsoft Clarity, it also records how you scroll and click on site pages.`
with
`If you press Yes on the analytics bar, Microsoft Clarity also records how you scroll and click on site pages.`

2c. Tools hub: `scripts/build-interactive-tools.mjs` lines ~66 (`a:`) and ~68 (`aHtml:`) AND `website/tools/index.html` (~line 226): replace
`If I switch on Microsoft Clarity, it records how you scroll and click on the page.`
with
`If you press Yes on the analytics bar, Microsoft Clarity also records how you scroll and click on the page.`
(3 occurrences, 2 files). Edit the HTML by hand; do NOT run build-interactive-tools.mjs (it regenerates many tool pages and would create unrelated diffs). After editing, confirm the generator string and the HTML string match (grep both).

NOT in D2 (handoff for D6 / orchestrator): `website/faq/does-sweepr-deepblock-track-browsing-history.html:155` has the same "If I switch on Microsoft Clarity, it also records..." sentence. FAQ pages are reserved for D4 in this run, so leave it; D6 should apply the same wording (`If you press Yes on the analytics bar, Microsoft Clarity also records how you scroll and click on site pages (never the order or login pages).`) after D4 commits. Also leave solutions/*.html Clarity mentions (they describe blocking third-party Clarity, not this site).

## 3. /ai-info: drop "Verified" (decision 11)

Audit finding: P1-26 ownerStep "Decide whether to drop 'Verified' from the meta description"; ai-info page audit (grade C) aiTells on the 'Verified' badge.
File: `website/ai-info.html` — 4 occurrences of the identical string, lines ~15 (meta description), ~25 (og:description), ~30 (twitter:description), ~32 (WebPage "description" in JSON-LD). Current:
`Verified product specs, pricing, privacy guarantees, and browser support facts for Sweepr DeepBlock v1.4.1.`
New (all 4, identical; 108 chars; also drops the unbacked word "guarantees"):
`Fact sheet for Sweepr DeepBlock v1.4.1: rule counts, prices, browser support and what data leaves your browser.`
In JSON-LD this is inside a JSON string: no quotes or backslashes in the new text, so a literal replace is safe.
Fact-sheet source: `grep -n -i verified scripts/lib/fact-sheet.cjs` returns nothing today; nothing to change there. Do not touch <title>, h1, canonical, slug, robots, dateModified (TR-1).

3b. Test: in `tests/fact-sheet.test.mjs`, next to `assert.ok(!html.includes('Verified Fact Sheet'));` add
`assert.ok(!html.includes('Verified'), 'ai-info.html must not call itself Verified (owner decision 11)');`

## 4. Arc setup page: source the date (decision 12)

Audit finding: setup__arc-browser-windows-mac (grade D) gradeRationale "Time-critical claims (Arc shuts down 22 Dec 2026, data export closes 15 Dec 2026) are stated four times with no source link"; P0-28 ownerStep "Confirm a source for the Arc 22 Dec 2026 shutdown date ... add the link beside the first body date".
File: `website/setup/arc-browser-windows-mac.html`

4a. First body date: the hero paragraph (~line 190). Current:
`<p class="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">Arc has no ad blocker of its own, and it stops working on 22 December 2026. Here is how to block ads in it until then, and move the same licence to Zen after.</p>`
New (site convention for outbound sources, see vs/pie-adblock.html "Pie's blog, 3 Dec 2025"; no UTM, per P0-1):
`<p class="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">Arc has no ad blocker of its own, and it stops working on 22 December 2026 (<a href="https://techcrunch.com/2026/10/22/arc-browser-sunsets-december-22-as-the-browser-company-doubles-down-on-dia/" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold underline">TechCrunch, 22 Oct 2026</a>). Here is how to block ads in it until then, and move the same licence to Zen after.</p>`

4b. The unsourced 15 December date in install step 4 (~line 199). The source gives only 22 December; P0-28's statusNote already claimed the 15 Dec cut-off was removed, but this line survived. Current:
`<li>Export your Arc data before 15 December 2026. Then follow the`
New:
`<li>Export your Arc data before 22 December 2026. Then follow the`
(rest of the li unchanged). This is a date correction, not a body or hero swap (TR-53).

Leave unchanged: <title>, h1, meta/og/twitter/TechArticle descriptions (they already say "Dec 22, 2026", now sourced), the "Dec 22, 2026 Sunset Advisory" pill, lines ~209/214/219/231/298 (all say 22 December, now backed by the hero source), dateModified 2026-12-05, "Last updated 5 Dec 2026". Pre-existing em-dashes at ~214 and the "SWEEPR Deepblock" schema casing are outside D2's decisions: do not fix here (note them in exec.md as leftovers).

## Guardrails (quoted) and what not to change
- TR-1: "Keep 'Sweepr DeepBlock' and the 'fact sheet' framing in the new title ... and h1; keep slug /ai-info and its canonical. dateModified ... must equal the date of the commit that changes the content, not a build-time or rolling stamp."
- TR-2: FACT_SHEET is the single source; "reject the Cache-Control change". So edit fact-sheet.cjs and rebuild; do not touch server.js markdown headers.
- TR-3: "Keep measurement ID G-01MNBQSL9K, the /metrics transport, first_party_collection and all event names."
- TR-53: "Arc: no body or hero swap before the ~24 Dec gate; after it, keep slug and title". Only the source link and the 15->22 date correction.
- TR-101: privacy: "keep 'Benjamin Cook' and 'Sweepr DeepBlock'" in the meta; meta is not edited.
- TR-26 / decision 10: GPC copy unchanged (owner step stays).
- Hard rules: no sitemap.xml/IndexNow additions; /ai-info and /reddit stay noindex/held as they are; no new numbers; no em-dashes; plain UK English.
- Do not change the Clarity injection code in server.js; owner still sets CLARITY_PROJECT_ID.

## Tests
1. `node --check scripts/lib/fact-sheet.cjs && node --check scripts/build-interactive-tools.mjs`
2. `node scripts/build-ai-info.mjs --check` (must pass after the rebuild)
3. `node --test tests/fact-sheet.test.mjs`
4. `node scripts/technical-seo-audit.mjs`
5. `node scripts/schema-pricing-parity-audit.mjs`
6. JSON-LD parse check: `node -e` script that extracts every `<script type="application/ld+json">` from website/ai-info.html, website/privacy.html and website/setup/arc-browser-windows-mac.html and JSON.parse()s it.
7. Grep checks (all must return nothing):
   - `grep -n "Verified" website/ai-info.html`
   - `grep -n "switched on\|2 or 14\|I will put the exact period" website/privacy.html`
   - `grep -rn "switch on Microsoft Clarity\|Clarity when I switch" website scripts --include=*.html --include=*.mjs --include=*.cjs | grep -v "^website/faq/"`
   - `grep -n "15 December" website/setup/arc-browser-windows-mac.html`
   - `grep -c "techcrunch.com/2026/10/22/arc-browser-sunsets-december-22" website/setup/arc-browser-windows-mac.html` must be 1.
   - `grep -n "14 months" website/privacy.html` must show the GA4 row.
   - em-dash check on changed lines: `git -C /home/claude/wt/DEC diff -U0 | grep '^+' | grep -c '—'` must be 0.
8. `git -C /home/claude/wt/DEC diff --stat` should list only: website/privacy.html, website/ai-info.html, scripts/lib/fact-sheet.cjs, website/reddit.html, scripts/build-interactive-tools.mjs, website/tools/index.html, website/setup/arc-browser-windows-mac.html, tests/fact-sheet.test.mjs (8 files), plus D1/D3/D4/D5 files if those packages have uncommitted work (do not touch theirs). Discard data/ side effects before review.

## Owner steps (cannot be done here)
- Set CLARITY_PROJECT_ID in Railway production (the privacy page now states Clarity is in use; it only loads once the ID is set).
- Confirm GA4 Admin > Data settings > Data retention is set to 14 months (the page now states 14 months).
- Deploy before ~24 Dec; ai-info UPDATED/dateModified must match the real edit date if deploy content changes after 5 Dec.
- D6: apply the same Clarity wording to website/faq/does-sweepr-deepblock-track-browsing-history.html:155 (FAQ held for D4 in this run).

## Underlying action records (for REVIEWER)
- P0-5: remove the Clarity and GA4-retention parts of ownerStep; keep "set CLARITY_PROJECT_ID", "confirm GA4 retention 14 months" and the opt-in sync store-shipping step. Stays "partial".
- P1-26: remove "Decide whether to drop 'Verified'..."; keep deploy/Cloudflare/DebugView/Rich Results steps. Stays "partial".
- P0-28: owner step satisfied (source linked). Status "done" unless the reviewer finds another leftover.

## Likely grade changes (conservative)
- privacy (D): stays D. Retention and Clarity now concrete, but other rows still say "No time limit is set yet" and the opt-in sync caveat remains. resolved: GA4 retention period, conditional Clarity disclosure.
- ai-info (C): stays C. "Verified" self-label is gone, but deploy-dependent checks remain. resolved: 'Verified' self-label in meta/og/twitter/schema.
- setup__arc-browser-windows-mac (D): possibly D -> C, since the main gradeRationale item (unsourced time-critical dates) is now fixed; but the reviewer should check remaining issues (em-dashes at ~214, "SWEEPR Deepblock" schema casing, front-load issue). Default: stays D with "unsourced Arc dates" resolved, unless the remaining issues are minor under the rubric.
