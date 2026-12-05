# P2-5 plan: Remove '[Just Updated]' from titles and give /vs pages real og:images

LANE worktree: `/home/claude/wt/L4` (branch lane/L4, HEAD ada56f9). All paths below are relative to it.
Planner did not edit code. (A local server probe rewrote `data/deepblock-blocked-sites.json`; it was restored with `git checkout -- data/`, tree is clean.)

## 1. Goal and findings closed

Action P2-5 (Pillar E, Information Scent): drop the evergreen "[Just Updated]" freshness bait from titles, and replace the hashed-pool / store-promo og:images on /vs pages with real per-page 1200x630 cards that show the page's own comparison table. TR-75 meta fixes ride along.

Findings this closes (page slug: issue label):
- `download`: "'[Just Updated]' in title and og:title" (TR-14)
- `pricing`: "Title carries '[Just Updated]' bait" (TR-96)
- `vs__adblock-plus`, `vs__adguard-extension`, `vs__brave-shields`, `vs__ghostery-privacy-ad-blocker`, `vs__pie-adblock`, `vs__windscribe-robert-adblock`: "og:image is not page-specific: /og/ slug falls back to a hashed pick from 8 store assets" (TR-70)
- `vs__total-adblock`: "og:image is a generic marquee promo, not the comparison"
- `vs__adblock-plus`: TR-75 "Meta description mentions 'RAM' with no RAM data on page" (also listed in proofOfWork: "until then remove RAM from the meta description claim")
- `vs__windscribe-robert-adblock`: "Meta, og and twitter descriptions contain an em-dash; JSON-LD repeats it" (TR-75)
- `vs__ublock-origin-lite` and `vs` (hub): og:image is a store slide / hashed pool (not separately labelled; included because the action says "per /vs page")

### Out of scope / already done elsewhere (do NOT touch in this lane)
- `website/ai-info.html`: "[Just Updated]" already removed (title, og, twitter, JSON-LD) by P1-26, commit 352104c on lane/L3. Editing it here would only create a merge conflict.
- `website/releases.html`: already removed by P1-28, commit 93b2dcf on lane/L6. Same reason.
- `website/vs/total-adblock.html` and `website/vs/ublock-origin-lite.html` TITLES (`<title>`, og:title, twitter:title): BLOCKED by TR-76 (see section 3). Their og:image IS changed here.
- `website/deals.html`, `website/reddit.html`: not targets of P2-5 (reddit title is owned by its own TR ruling with an h1 rewrite). Leave them.
- `website/setup/thorium-chromium-browser.html`: never add "[Just Updated]" (Gate 1 test, tier1:904 / tier2:546).
- `/vs/total-adblock` meta "RAM usage": not covered by TR-75 (TR-75 lists only adblock-plus, pie, windscribe; pie is already fixed by P1-19). Leave it; note for reviewer.
- `server.js` `/og/` handler: no change. The versioned file names contain a dot, so they do not match `/^\/og\/([a-z0-9_/-]+)\.png$/` and fall through to the static handler, which serves real files with `public, max-age=31536000, immutable` (verified on a local server for `/og-image.png`). That is exactly why TR-70 requires versioned names.

## 2. Exact changes

### 2a. Titles: remove " [Just Updated]" (2 files, 6 lines)

`website/download.html` (lines 7, 24, 30):
- `<title>Download Sweepr DeepBlock Extension v1.4.1 [Just Updated]</title>` -> `<title>Download Sweepr DeepBlock Extension v1.4.1</title>`
- `<meta property="og:title" content="Download Sweepr DeepBlock Extension v1.4.1 [Just Updated]">` -> `<meta property="og:title" content="Download Sweepr DeepBlock Extension v1.4.1">`
- `<meta name="twitter:title" content="Download Sweepr DeepBlock Extension v1.4.1 [Just Updated]">` -> `<meta name="twitter:title" content="Download Sweepr DeepBlock Extension v1.4.1">`

`website/pricing.html` (lines 7, 24, 30):
- `<title>Sweepr DeepBlock Pricing &amp; 7-Day Trial Plans [Just Updated]</title>` -> `<title>Sweepr DeepBlock Pricing &amp; 7-Day Trial Plans</title>`
- same for og:title and twitter:title (content becomes `Sweepr DeepBlock Pricing &amp; 7-Day Trial Plans`, identical to the existing og:image:alt).

Nothing else on these two pages changes (h1, canonical, slug, og:image, JSON-LD, analytics untouched). Neither page has "[Just Updated]" in JSON-LD (verified).

### 2b. TR-75 meta fixes (2 files, 8 occurrences)

`website/vs/adblock-plus.html`: replace all 4 occurrences (name=description :15, og:description :25, twitter:description :30, JSON-LD WebPage description :36) of
`Chrome MV3 YouTube limits, and RAM.` -> `and Chrome MV3 YouTube limits.`
Also replace `ABP Premium cookie/annoyances upsells, Chrome MV3` with `ABP Premium cookie/annoyances upsells and Chrome MV3` so the full string reads:
`Compare SWEEPR Deepblock v1.4.1 vs AdBlock Plus in 2026: Acceptable Ads default whitelist, ABP Premium cookie/annoyances upsells and Chrome MV3 YouTube limits.`
(Simplest: replace the whole substring `ABP Premium cookie/annoyances upsells, Chrome MV3 YouTube limits, and RAM.` with `ABP Premium cookie/annoyances upsells and Chrome MV3 YouTube limits.` with replace_all; expect 4 replacements.) Do not change brand casing here (TR-75: "wording otherwise unchanged"; brand sweep is P1-18).

`website/vs/windscribe-robert-adblock.html`: replace all 4 occurrences (:15, :25, :30, :36) of `cookie banners—and how` -> `cookie banners, and how`. Expect 4 replacements.

### 2c. New script: `scripts/build-vs-og-images.mjs`

Purpose: render one 1200x630 PNG per /vs page from that page's own `<table>` so the image never states anything the page does not. Re-runnable with a new version suffix when table copy changes.

Behaviour (write it to these rules):
1. Args: `--version v1` (default `v1`), optional `--only <slug>`. Chrome binary from `process.env.CHROME_BIN || 'google-chrome'`.
2. Config object `ROWS` keyed by file slug, listing the exact first-column labels to render (match on the HTML-unescaped, whitespace-collapsed text of the first cell). Use exactly:
   - `adblock-plus`: `Default Ad Whitelisting`, `Cookie Pop-Up & Floating Video Blocking`, `URL Tracking Param Stripper`, `Pricing`
   - `adguard-extension`: `Where Filtering Runs`, `Acceptable Ads Whitelist`, `Cookie Pop-Up Handling`, `Pricing` (4-column table: render all 4 columns)
   - `brave-shields`: `Architecture`, `Cookie Pop-Up Handling`, `Cost`
   - `ghostery-privacy-ad-blocker`: `License & Cost`, `Cookie Pop-Up Handling`, `Tracker & Ad Blocking`
   - `pie-adblock`: `Who Makes It`, `Cookie Auto-Reject & RAM Tamer`
   - `total-adblock`: `Free 7-Day Trial`, `Year 1 & Year 2 Price`
   - `ublock-origin-lite`: `Price`, `Cookie Pop-Ups & Scroll Unlock`, `Tab RAM Tamer & Support`
   - `windscribe-robert-adblock`: `Operating Layer`, `YouTube & First-Party SSAI Video Ads`, `Interactive Cookie Banners (GDPR CMPs)`, `URL Tracking Param Stripping (utm_*, fbclid)`
   - `index` (hub): all 8 body rows, first 2 columns only (`Competitor`, `Model & Price`).
   Why these rows: they avoid cells with em-dashes (pie Revenue, brave Stacking, windscribe Use Both), cells naming Safari (P0-12 is changing those), cells with "Total Tab & RAM Tamer" (P1-18 rename), the "zero browsing history logs" cell (P0-5 claim rewrite), the unsourced Total Adblock cancel-funnel cell and the "Daily OTA" cell the audit called unfalsifiable.
3. Parse: first `<table>...</table>` in `website/vs/<slug>.html`; rows `<tr>`; cells `<th|td>`; strip tags, `html-unescape` (&amp; &#39; &lt; &gt; &quot; &nbsp; numeric entities), collapse whitespace. Cell text is used VERBATIM except one normalisation: in the header row only, `SWEEPR Deepblock` -> `Sweepr DeepBlock` (house brand). If a configured label is missing, exit non-zero naming the slug and label (never silently drop or invent a row).
4. Safety asserts before rendering (exit non-zero on failure): no rendered string contains `—` (U+2014) or `–` (U+2013); no rendered string contains `Safari`; at least 2 body rows.
5. Card layout (inline CSS in a temp HTML file under `os.tmpdir()`; escape all text for HTML): 1200x630, background `#0f172a` (matches /og-image.png), padding ~56px.
   - Top line: `SWEEPR DEEPBLOCK` in emerald `#10b981`, bold, letter-spaced, ~22px.
   - Heading (white, bold, ~44px, one line, ellipsis if long): `Sweepr DeepBlock vs <rival>` where `<rival>` = last header cell for 3-column tables, `AdGuard` for adguard-extension, and for `index` the heading is `How Sweepr DeepBlock compares with 8 ad blockers` (8 = the computed body row count, not a literal).
   - Table: white rounded panel (`#ffffff`, radius 16px), header row text the table's own header cells (gray-600, 15px bold uppercase), body cells 19-20px `#111827`, Sweepr column cells in emerald-700 `#047857`, row borders `#e5e7eb`. Each cell `display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden` so long text ends in an ellipsis rather than overflowing. First column ~22% width.
   - Footer (slate-400 `#94a3b8`, 18px): `Full table and sources: sweeprdeepblock.com/vs/<slug>` (`sweeprdeepblock.com/vs` for the hub).
   - Font stack: `Inter, "Helvetica Neue", Arial, "DejaVu Sans", sans-serif`. No logo image needed.
   - No dates, scores, ratings, badges, "Verified", "Best", "#1" or any text that is not in the table, the slug or the rival name.
6. Render: `google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --screenshot=<out> file://<tmp.html>` via `spawnSync` (timeout 60s). Verified working in this sandbox (produces exactly 1200x630).
7. Output: `website/og/vs-<slug>.<version>.png`; hub -> `website/og/vs.<version>.png`. Create `website/og/` if missing. After writing, read the PNG IHDR (bytes 16-23) and assert width 1200, height 630; assert file size < 1 MB. Print one line per file.
8. Keep it ESM, Node built-ins only (`node:fs`, `node:path`, `node:os`, `node:child_process`, `node:url`). Must pass `node --check`.

Run: `node scripts/build-vs-og-images.mjs --version v1` -> 9 new files:
`website/og/vs-adblock-plus.v1.png`, `vs-adguard-extension.v1.png`, `vs-brave-shields.v1.png`, `vs-ghostery-privacy-ad-blocker.v1.png`, `vs-pie-adblock.v1.png`, `vs-total-adblock.v1.png`, `vs-ublock-origin-lite.v1.png`, `vs-windscribe-robert-adblock.v1.png`, `vs.v1.png`.

Then LOOK at every PNG with the Read tool. Fix the CSS (not the text) if anything is clipped mid-glyph, overlaps, or the table runs off the card. Every visible word must be traceable to the page table, slug or rival name.

### 2d. Point the 9 /vs pages at the new images (9 files)

In each `website/vs/<slug>.html` replace the og:image and twitter:image URLs (lines ~26 and ~31):

| file | current og:image / twitter:image | new |
|---|---|---|
| adblock-plus.html | `https://sweeprdeepblock.com/og/vs-adblock-plus.png` | `https://sweeprdeepblock.com/og/vs-adblock-plus.v1.png` |
| adguard-extension.html | `.../og/vs-adguard-extension.png` | `.../og/vs-adguard-extension.v1.png` |
| brave-shields.html | `.../og/vs-brave-shields.png` | `.../og/vs-brave-shields.v1.png` |
| ghostery-privacy-ad-blocker.html | `.../og/vs-ghostery-privacy-ad-blocker.png` | `.../og/vs-ghostery-privacy-ad-blocker.v1.png` |
| pie-adblock.html | `.../og/vs-pie-adblock.png` | `.../og/vs-pie-adblock.v1.png` |
| windscribe-robert-adblock.html | `.../og/vs-windscribe-robert-adblock.png` | `.../og/vs-windscribe-robert-adblock.v1.png` |
| total-adblock.html | `https://sweeprdeepblock.com/store-assets/marquee-promo-1400x560.png` | `https://sweeprdeepblock.com/og/vs-total-adblock.v1.png` |
| ublock-origin-lite.html | `https://sweeprdeepblock.com/store-assets/slide-2-video-streaming.png` | `https://sweeprdeepblock.com/og/vs-ublock-origin-lite.v1.png` |
| index.html | `https://sweeprdeepblock.com/og/vs.png` | `https://sweeprdeepblock.com/og/vs.v1.png` |

Each URL appears exactly twice per file (og:image + twitter:image); use replace_all and confirm 2 replacements. Also check JSON-LD on each page for an `"image"` holding the old URL (`grep -n 'og/vs\|marquee-promo\|slide-2-video' website/vs/*.html`); if present, update it to the same new URL, otherwise leave JSON-LD alone.

Directly after each `<meta property="og:image" ...>` line add (same indentation, 2 spaces):
```
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Comparison table: Sweepr DeepBlock vs <rival>">
```
`<rival>` per page, HTML-escaped: `AdBlock Plus (ABP)`, `AdGuard`, `Brave Shields`, `Ghostery`, `Pie Adblock`, `Windscribe R.O.B.E.R.T.`, `Total Adblock`, `uBlock Origin Lite`; hub: `Comparison table: Sweepr DeepBlock vs 8 ad blockers`. First check none of the 9 pages already has og:image:width/height/alt (grep showed none); if one does, update instead of duplicating. Do not touch any `<title>`, og:title, twitter:title, h1, canonical or robots meta on /vs pages.

### 2e. Tests that pin the old titles: `tests/e2e-seo-master/tier1-seo-master.test.mjs`

Around line 655-661 (locate by content):
- `assert.match(extractTitle(pricingHtml), /\[Just Updated\]/);` -> 
  `assert.doesNotMatch(extractTitle(pricingHtml), /\[Just Updated\]/, 'pricing <title> must not carry [Just Updated] (TR-96)');`
  `assert.match(extractTitle(pricingHtml), /Sweepr DeepBlock Pricing & 7-Day Trial Plans/, 'pricing title keyword kept (TR-96)');` (`extractTitle` in lib/master-harness.mjs:1638 entity-decodes, so `&amp;` becomes `&`)
- `assert.match(extractTitle(downloadHtml), /\[Just Updated\]/);` ->
  `assert.doesNotMatch(extractTitle(downloadHtml), /\[Just Updated\]/, 'download <title> must not carry [Just Updated] (TR-14)');`
  `assert.match(extractTitle(downloadHtml), /Download Sweepr DeepBlock Extension v1\.4\.1/, 'download title keyword kept (TR-14)');`
- Leave the loop for `website/vs/total-adblock.html` / `website/vs/ublock-origin-lite.html` (lines ~664-666) UNCHANGED: those titles legitimately keep "[Just Updated]" until the TR-76 owner step.
- Leave the thorium assertions (tier1 ~904, tier2 ~546) unchanged.
- Optional, small: in the same test block add a loop over the 9 /vs files asserting `extractOgImage(html)` matches `/\/og\/vs(-[a-z0-9-]+)?\.v\d+\.png$/` and that `website/og/<basename>` exists. Only if `extractOgImage` is already in scope there (it is used at ~757).

## 3. Guardrails (quoted) and how they are honoured

- TR-14: "Remove '[Just Updated]' from <title>, og:title and twitter:title; keep 'Download Sweepr DeepBlock Extension v1.4.1', the slug /download and the canonical. If GSC shows impressions for /download today, record a 14-day CTR baseline first (ending by ~18 Dec), then ship. If not, ship now. Either way, ship before the ~24 Dec gate." -> Code change prepared now; GSC cannot be checked from here (hard rule 8), so the merge timing is an owner step.
- TR-96: "Remove only ' [Just Updated]' from the <title>; keep 'Sweepr DeepBlock Pricing & 7-Day Trial Plans', the h1, slug /pricing and canonical. ... Ship now; record GSC impressions and CTR for /pricing from the deploy date for 14 days." -> Only the bracket is removed (title + its og/twitter copies, as the action's fix says). ListPrice schema is P2-4, not here.
- TR-70: "New per-page images at versioned paths (e.g. /og/vs-adblock-plus.v1.png), 1200x630, unique per page." -> 9 unique `.v1.png` files, asserted 1200x630.
- TR-75: adblock-plus drop RAM; windscribe "Remove em-dash from meta description (wording otherwise unchanged)". -> Section 2b. Pie already done by P1-19.
- TR-76 (binding, applies to /vs/total-adblock and /vs/ublock-origin-lite): "Change the h1s now ... Titles: remove '[Just Updated]' from both and change 'Honest MV3 Test' to 'Honest MV3 Comparison' ... Ship titles in a separate commit at least 7 days after the h1s and before ~24 Dec. If GSC shows impressions, first capture a 14-day CTR baseline." -> The h1s have NOT been changed yet (total-adblock h1 is still "...: Pricing &amp; Speed"; no action has shipped the TR-76 h1s), so their titles cannot ship in this commit. Leave `<title>`, og:title, twitter:title and h1 on both pages exactly as they are.
- Hard rule 3: do not add `/og/*` or any page to sitemap.xml or IndexNow; do not touch robots/noindex. `/vs/*` noindex state is unchanged.
- Protected winners: none of the touched pages is a protected winner (TR-14/70/75/96 all `protectedWinner: false`).
- Analytics: no event names, ?plan=, ?install=, ?ref=, &src= touched.
- Do not edit `server.js`, `website/ai-info.html`, `website/releases.html`, `website/deals.html`, `website/reddit.html`, any h1.
- Never `git stash` (ROLES hard rule). For a baseline use `git -C /home/claude/wt/L4 diff > /tmp/P2-5.patch` or a throwaway worktree.

## 4. Tests

1. `node --check scripts/build-vs-og-images.mjs`
2. `node scripts/build-vs-og-images.mjs --version v1` (exit 0, 9 lines), then view all 9 PNGs.
3. Targeted greps:
   - `grep -n "Just Updated" website/download.html website/pricing.html` -> no output.
   - `grep -rn "Just Updated" website/ --include=*.html` -> only deals.html, reddit.html, ai-info.html, releases.html (fixed on other lanes), vs/total-adblock.html, vs/ublock-origin-lite.html (TR-76 hold). Nothing else.
   - `grep -c "and RAM\." website/vs/adblock-plus.html` -> 0; `grep -c "banners—and" website/vs/windscribe-robert-adblock.html` -> 0.
   - `grep -n 'og:image"\|twitter:image"' website/vs/*.html` -> every URL ends `.v1.png`, 9 distinct URLs, each file twice.
   - `python3 -c` or node: every `website/og/*.v1.png` is 1200x630 and every referenced file exists.
4. Local serve check: `PORT=4391 timeout 15 node server.js &`, then `curl -sI http://127.0.0.1:4391/og/vs-adblock-plus.v1.png` -> 200, `image/png`, `Cache-Control: public, max-age=31536000, immutable`, Content-Length equal to the file size (proves it is the real file, not the hashed pool). Repeat for `/og/vs.v1.png`. Afterwards `git -C /home/claude/wt/L4 checkout -- data/ && rm -rf /home/claude/wt/L4/extension/_metadata`.
5. `node scripts/technical-seo-audit.mjs`
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (title assertions changed; ignore E20 and Safari packaging failures that need Windows; compare any other failure against a baseline from a throwaway worktree `git -C /home/claude/wt/L4 worktree add /tmp/base-P2-5 HEAD`, then `git worktree remove --force /tmp/base-P2-5`).
9. After tests: `git -C /home/claude/wt/L4 checkout -- data/ && rm -rf /home/claude/wt/L4/extension/_metadata`.

## 5. Owner steps (cannot be done here)

1. Before merging the /download title change: open GSC > Performance > Pages for `https://sweeprdeepblock.com/download`. If it has impressions, hold the /download title hunk until a 14-day CTR baseline is recorded (ending by ~18 Dec), then merge; if none, merge now. Either way before the ~24 Dec gate (TR-14).
2. From the /pricing deploy date, record GSC impressions and CTR for /pricing for 14 days (TR-96).
3. /vs/total-adblock and /vs/ublock-origin-lite titles (TR-76): first ship the TR-76 h1 changes, wait at least 7 days, capture a 14-day CTR baseline if GSC shows impressions, then in a separate commit remove " [Just Updated]" from `<title>`, og:title and twitter:title on both, change "Honest MV3 Test" to "Honest MV3 Comparison" on uBOL, and flip the tier1 assertion at ~664-666 to `doesNotMatch`. Must land before ~24 Dec.
4. After deploy, check each /vs URL in a social card validator (e.g. the X/LinkedIn post inspector) shows the new card.
5. When any /vs table row shown on a card changes (e.g. the sourced Total Adblock price per P1-19, the P1-18 rename, P0-12 Safari edits if a configured row is changed), rerun `node scripts/build-vs-og-images.mjs --version v2` and update the og:image/twitter:image URLs to `.v2.png` (immutable cache means the same name will not refresh).

## 6. Pages likely to change grade (conservative)

No letter-grade changes expected. Each fix is a single technical-SEO line item; the remaining issues on every page are larger.
- `download` (D): stays D. Resolves "'[Just Updated]' in title and og:title".
- `pricing` (D): stays D. Resolves "Title carries '[Just Updated]' bait".
- `vs__adblock-plus` (C): stays C. Resolves the og:image hashed-pool issue and TR-75 RAM meta.
- `vs__windscribe-robert-adblock` (C): stays C. Resolves og:image issue and the meta/JSON-LD em-dash issue.
- `vs__adguard-extension`, `vs__brave-shields`, `vs__ghostery-privacy-ad-blocker` (C), `vs__pie-adblock` (D): stay. Resolve the og:image hashed-pool issue.
- `vs__total-adblock` (D): stays D. Resolves "og:image is a generic marquee promo, not the comparison"; title bait remains (TR-76 hold).
- `vs__ublock-origin-lite` (C), `vs` (D): stay; og image improved, no labelled issue closed (uBOL title issue remains under TR-76 hold).
- `ai-info`, `releases`: no change from this lane (already fixed on L3/L6).

Expected action status after review: **partial** (TR-76 title hold on two /vs pages, plus GSC owner steps).
