# P2-5 review 1 (REVIEWER)

Verdict: CHANGES REQUESTED (2 issues). The rest of the work is correct and close to approval.

## What I checked

- `git -C /home/claude/wt/L4 diff`: 12 modified files + new `scripts/build-vs-og-images.mjs` + 9 new `website/og/*.v1.png`. Matches plan sections 2a-2e.
- Titles: " [Just Updated]" is gone from `<title>`, og:title and twitter:title on /download and /pricing. The kept keywords, h1s, slugs and canonicals are unchanged (TR-14, TR-96).
- TR-76 hold: /vs/total-adblock and /vs/ublock-origin-lite `<title>`, og:title, twitter:title and h1 are byte-identical to HEAD. Both still read "[Just Updated]" (and "Honest MV3 Test" on uBOL). Correct: their TR-76 h1 change has not shipped.
- Leftover "[Just Updated]" grep: only ai-info and releases (fixed on L3/L6), deals and reddit (out of scope), and the two TR-76 /vs pages. As planned.
- TR-75: adblock-plus has no "RAM" in description, og, twitter or JSON-LD (4/4). Windscribe has no em-dash in the head meta or JSON-LD description (4/4).
- og:image: 9 distinct `.v1.png` URLs, each used twice per page. og:image:width, og:image:height and og:image:alt added once each. No JSON-LD image held an old URL. Every PNG is 1200x630 (IHDR re-read) and 60-133 KB.
- I opened all 9 PNGs and compared every cell with the page's first `<table>`, parsed independently. Every row label, header and body cell is verbatim page text. The only change is the planned header-row brand fix ("SWEEPR Deepblock" to "Sweepr DeepBlock"; CSS uppercases the header). No dates, scores or badges. No em or en dashes, no "Safari", and none of the excluded rows (zero-logs, the Total Adblock cancel funnel, Daily OTA, the em-dash rows). Nothing is clipped or overlapping.
- Tier 1 test edits: the pricing and download asserts now use `doesNotMatch`, plus a keyword-kept `match`. That is the intended behaviour under TR-14 and TR-96. The TR-76 loop for total-adblock/uBOL still asserts `match`, which is correct for the hold. The new TR-70 loop asserts a versioned /og/vs card and that the file exists on disk. `extractOgImage`, `fs` and `path` are already imported. Thorium asserts are untouched.
- Tests (run by me): `node --check` passes on the script and the tier1 file. technical-seo-audit exits 0. The redirect guard (--check --strict) exits 0. Unit suites: 45/46 pass; the 1 failure is E20 (Windows-only). e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skip). Every failure is a :4173 dashboard test failing with ERR_CONNECTION_REFUSED (no dashboard server in this sandbox), and none of them relate to this change. The changed title asserts and the TR-70 loop pass. I cleaned `data/` and `extension/_metadata` afterwards.
- No changes to sitemap, IndexNow, robots/noindex, analytics or server.js. None of the touched pages is a protected winner.

## Issues

1. **Card footer claims sources that 7 of 9 pages do not have (invented claim, hard rule 1).** Every card ends "Full table and sources: sweeprdeepblock.com/vs/<slug>" (`scripts/build-vs-og-images.mjs` lines 122-123). None of the 9 pages contains the word "source" or "sources". Seven of them (adguard-extension, brave-shields, ghostery-privacy-ad-blocker, index, total-adblock, ublock-origin-lite, windscribe-robert-adblock) link no external page at all. A reader who clicks through finds no sources. The words also fail the "every word is in the table, slug or rival name" rule the plan set.
   Fix: change both strings to `Full table: sweeprdeepblock.com/vs/<slug>` and `Full table: sweeprdeepblock.com/vs`. Re-run `node scripts/build-vs-og-images.mjs --version v1` (keeping v1 is fine because nothing has been committed or deployed, so no cache holds the old bytes). Then view the 9 PNGs again.

2. **Hub card colours competitor prices in the Sweepr brand colour.** In `vs.v1.png` the "Model & Price" column is emerald (`td.us`, line 145 colours column index 1 on every card). On the other 8 cards, emerald marks the Sweepr DeepBlock column. On the hub, column 1 holds the rivals' own prices, so the colour wrongly suggests they are Sweepr's facts.
   Fix: apply the `us` class only when the table's header cell for that column contains "Sweepr"/"SWEEPR" (or skip it for `index`). On the hub, render column 1 in `#111827` like the other body cells. Re-render and view `vs.v1.png`.

## Notes (no change required)

- The /vs/total-adblock card has "Not checked yet" in both rival cells. That is truthful and matches the page, which is the point. When P1-19 sources the price, the owner reruns the script with `--version v2`, as in plan owner step 5.
- The pie card keeps "SWEEPR Deepblock" in a body cell verbatim. That is acceptable: the brand sweep belongs to P1-18, and a v2 rerun will pick up the fix.
- The hub heading "How Sweepr DeepBlock compares with 8 ad blockers" is framing the plan allowed. It matches the page h1 ("How SWEEPR Deepblock v1.4.1 Compares") and the table caption ("8 ad blockers").
