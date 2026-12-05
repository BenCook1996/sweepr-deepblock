# P2-5 exec notes (EXECUTOR)

LANE: /home/claude/wt/L4 (not committed). Implemented plan.md sections 2a-2e.

## Files changed (12 modified, 1 new script, 9 new PNGs)

- `website/download.html`: " [Just Updated]" removed from `<title>`, og:title, twitter:title (3 lines).
- `website/pricing.html`: same, 3 lines. Nothing else in `<head>` touched (other lanes' meta description edits left alone).
- `website/vs/adblock-plus.html`: TR-75 meta, 4 replacements (description, og, twitter, JSON-LD) now end "ABP Premium cookie/annoyances upsells and Chrome MV3 YouTube limits." Plus og/twitter image (2) and 3 new og:image tags.
- `website/vs/windscribe-robert-adblock.html`: TR-75 "cookie banners—and how" -> "cookie banners, and how", 4 replacements. Plus og/twitter image (2) and 3 new tags. (3 em-dashes remain in its body copy: out of scope, not in `<head>`.)
- `website/vs/{adguard-extension,brave-shields,ghostery-privacy-ad-blocker,pie-adblock,total-adblock,ublock-origin-lite,index}.html`: og:image + twitter:image -> `/og/<name>.v1.png` (2 each), plus og:image:width 1200, og:image:height 630, og:image:alt "Comparison table: Sweepr DeepBlock vs <rival>" inserted directly after og:image. No JSON-LD `image` held an old URL (checked). No title/h1/canonical/robots touched; total-adblock and uBOL titles still carry "[Just Updated]" (TR-76 hold).
- `tests/e2e-seo-master/tier1-seo-master.test.mjs`: pricing and download title asserts flipped to `doesNotMatch` + keyword-kept `match`; TR-76 loop for total-adblock/uBOL unchanged; added TR-70 loop (9 /vs pages: og:image matches `/og/vs(-slug)?.vN.png` and the file exists).
- NEW `scripts/build-vs-og-images.mjs` (ESM, built-ins only): reads each page's first `<table>`, renders the configured rows verbatim (only header-row brand normalised to "Sweepr DeepBlock"), fails on missing label / en or em dash / "Safari" / <2 rows, renders with headless Chrome, asserts 1200x630 and <1 MB.
- NEW `website/og/`: vs-adblock-plus, vs-adguard-extension, vs-brave-shields, vs-ghostery-privacy-ad-blocker, vs-pie-adblock, vs-total-adblock, vs-ublock-origin-lite, vs-windscribe-robert-adblock, vs (hub), all `.v1.png`, 60-133 KB each.

## Deviations from plan

1. Heading size: plan said ~44px one line with ellipsis. At 44px the windscribe heading ("Sweepr DeepBlock vs Windscribe R.O.B.E.R.T. (DNS Layer)") and the hub heading were cut by the ellipsis. Fixed in CSS only: font size shrinks to fit (`min(44, 1088 / (len * 0.6))`, floor 30px); ellipsis kept as a last resort. No text changed.
2. Panel height is content-sized and the footer is pinned to the bottom (avoids a large empty white panel on 2-3 row cards). Hub body text 17px (plan's 15px left much unused space).
3. Added `--user-data-dir=<tmp>/profile` to the Chrome call so runs do not touch a shared profile. Temp dir removed after each run.
4. Fixed a bug in my first draft (colgroup string precedence printed `%">` into the card); caught by viewing the PNGs.
5. Rival name in card heading is the table's last header cell as planned, so ghostery reads "Ghostery Tracker & Ad Blocker", brave "Brave Built-in Shields", windscribe "Windscribe R.O.B.E.R.T. (DNS Layer)" (all verbatim page text). The pie "Who Makes It" body cell keeps "SWEEPR Deepblock" verbatim (plan normalises header row only).

All 9 PNGs viewed after the final build: no clipped glyphs, no overflow, every word is from the page table, the slug, or the rival name. No dates, scores or badges.

## Test results

- `node --check scripts/build-vs-og-images.mjs`, tier1 test file: pass.
- `node scripts/build-vs-og-images.mjs --version v1`: exit 0, 9 files, all 1200x630 (IHDR re-read independently).
- Greps: no "Just Updated" in download/pricing; remaining only in ai-info, deals, reddit, releases, vs/total-adblock, vs/ublock-origin-lite (as planned). "and RAM." count 0 on adblock-plus; "banners—and" 0 on windscribe. 9 distinct `.v1.png` URLs, each twice per file.
- Local serve (server.js on :4391/:4392): `/og/vs-adblock-plus.v1.png` and `/og/vs.v1.png` return 200, image/png, `Cache-Control: public, max-age=31536000, immutable`, body byte-identical to the file on disk (`cmp`), so not the hashed pool. (Server sends no Content-Length; byte compare used instead.)
- `node scripts/technical-seo-audit.mjs`: PASS (exit 0).
- `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy, exit 0.
- Unit suites (extension-fixes, security-20-pentest, trial-and-cmp): 45/46 pass; 1 fail = E20 (`spawnSync powershell ENOENT`, Windows-only, ignored per ROLES).
- e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skip LIVE_PROD). The 4 failures are T1-28, T2-32, T3-18, T4-09, all the `:4173` audit dashboard tests failing with `fetch failed` (no dashboard server on localhost:4173 in this sandbox); none touch titles or og images. The changed title asserts and the new TR-70 loop pass. No baseline worktree run was needed given the failure cause.
- Cleanup: `data/deepblock-blocked-sites.json` restored with `git checkout`; no `extension/_metadata` present. Tree has only the intended changes.

## Owner steps (unchanged from plan section 5)
GSC check/baseline before merging the /download title (TR-14); 14-day /pricing GSC record (TR-96); TR-76 title change on /vs/total-adblock and /vs/ublock-origin-lite after their h1s ship; social card validator check after deploy; rerun the script with `--version v2` and bump URLs when any rendered table row changes.

## Iteration 1 (fixes for review-1)

1. Footer no longer claims sources. `scripts/build-vs-og-images.mjs` now writes "Full table: sweeprdeepblock.com/vs/<slug>" and "Full table: sweeprdeepblock.com/vs" (hub). `grep -c sources` on the script is 0.
2. Brand colour only on Sweepr columns. `td.us` is now set only for columns (index > 0) whose header cell matches /sweepr/i. On the 8 rival cards that is column 1 ("Sweepr DeepBlock v1.4.1..."), so no change there. On the hub, the "Model & Price" column now renders in #111827 like other body cells.

Rebuilt with `node scripts/build-vs-og-images.mjs --version v1` (kept v1: nothing committed or deployed). All 9 PNGs 1200x630, 58-131 KB. Viewed all 9 afterwards: new footer on each, hub prices in dark text, Sweepr column still emerald on the 8 rival cards, no clipping or overlap, no other text changed.

Tests: `node --check` on the script passes. technical-seo-audit exit 0. e2e tier 1: 27/28, the 1 failure is T1-28 (:4173 dashboard, no server in sandbox), same as before; the TR-70 og:image loop passes. `data/` restored and `extension/_metadata` removed afterwards. Not committed.
