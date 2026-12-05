# P0-10 plan: Rename 'Verified screenshots' captions on store mock-ups

Lane: L5 (`/home/claude/wt/L5`). Targets: `website/solutions/*.html`.

## 1. Goal and the findings it closes

Every /solutions page (39 of 41 files; not `index.html`, not `1337x-...`, which has no gallery) has a section
`<section aria-labelledby="verifiedCapturesHeading">` whose h2 reads "Verified v1.4.1 Product &amp; Network Captures"
(crunchyroll: "Verified v1.4.1 Screenshots on Desktop Streaming Browsers"; geeksforgeeks and fandom: "Verified v1.4.0 ...";
investing: "Verified Screenshots on Financial &amp; Chart Tabs"). The images are Chrome Web Store marketing slides
(`/store-assets/slide-*`, slide-2 shows a YouTube mock-up) plus undated captures (`/screenshots/*-real.png`). None was taken on the named site.
"Verified" is a false proof claim.

Findings closed (page audit `CACHE/pages/solutions__<slug>.json`):
- **uxLawIssues "Cognitive Bias"** (Fail) on all 39 pages: "Section h2 ... labels the images 'Verified' but the store-assets/slide-*.webp images are designed marketing slides ... none of the images were captured on <site>" (19 pages) or "'Verified' x5 ('Verified Research' badge ..., 'Verified v1.4.1 Product & Network Captures' ..., 'Related Verified Guides') sits on Chrome Web Store marketing slides" (20 pages).
- **uxLawIssues "Information Scent"** on 20 pages: "The h2 'Verified v1.4.1 Product & Network Captures' ... promises evidence for <site>; the four images are generic store slides". The renamed h2 no longer promises site evidence; the "show one real capture" half is P1-17 (owner capture work).
- **aiTells "screenshot section h2"** (type "Swap Test fail") on all 39 pages (ids `...-AT7` to `...-AT17`, see table).

Applies on 37 files now: 36 unprotected pages in full, plus the geeksforgeeks h2 only (TR-128). Fandom and investing are NOT edited (logged conflict, section 5). 1337x has no gallery.

## 2. Exact changes

All edits are inside the `verifiedCapturesHeading` section only. Keep `id="verifiedCapturesHeading"` and `aria-labelledby` (the id is internal, not visible; renaming it is churn). Keep the h2 class, the "Inspect Full Benchmarks &rarr;" link, every `<img>`/`<source>`/`alt`, every other figure, and all other "Verified" text on the page (see section 4).

### 2a. h2 rename (35 files)

Search (one per file, exactly one match each):
`<h2 id="verifiedCapturesHeading" class="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">OLD</h2>`
Replace OLD with NEW. NEW follows the critic-approved final "Mock-ups and captures (none taken on <site>)" from each page's aiTells. For the 20 pages whose final is "[DELETE] Remove this h2 with the generic gallery ...", the same approved pattern is used with the site name from that final (reason in 2d). Escape `&` as `&amp;` (none of the NEW strings contain one).

| # | file (website/solutions/) | OLD h2 text | NEW h2 text | aiTell |
|---|---|---|---|---|
| 1 | anilist-myanimelist-tracker-block-video-ads.html | Verified v1.4.1 Product &amp; Network Captures | Mock-ups and captures (none taken on MyAnimeList) | AT12 final |
| 2 | anime-streaming-portals-stop-malvertising-popunders.html | same | Mock-ups and captures (none taken on free anime sites) | AT11 final |
| 3 | automotive-car-classifieds-block-video-ads.html | same | Mock-ups and captures (none taken on car listing sites) | AT12 final |
| 4 | bilibili-anime-video-block-video-ads.html | same | Mock-ups and captures (none taken on Bilibili) | AT12 final |
| 5 | bing-copilot-search-reduce-browser-ram-usage.html | same | Mock-ups and captures (none taken on Bing) | AT12 final |
| 6 | coinmarketcap-crypto-prices-stop-malvertising-popunders.html | same | Mock-ups and captures (none taken on CoinMarketCap) | AT13 final |
| 7 | crunchyroll-anime-streams-block-video-ads.html | Verified v1.4.1 Screenshots on Desktop Streaming Browsers | Mock-ups and captures (none taken on Crunchyroll) | AT14 final |
| 8 | curseforge-gaming-mods-stop-malvertising-popunders.html | same as 1 | Mock-ups and captures (none taken on CurseForge) | AT13 final |
| 9 | dailymotion-vimeo-embeds-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on Dailymotion) | AT10 final |
| 10 | dex-token-screeners-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on DEX Screener) | AT11 final |
| 11 | espn-sports-streaming-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on ESPN.com) | AT9 final |
| 12 | f1-motorsport-news-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on motorsport news sites) | AT11 final |
| 13 | fextralife-game-wikis-stop-malvertising-popunders.html | same as 1 | Mock-ups and captures (none taken on Fextralife) | AT13 final |
| 14 | geeksforgeeks-dev-portals-block-video-ads.html (PROTECTED, TR-128) | Verified v1.4.0 Product &amp; Network Captures | Mock-ups and captures (none taken on GeeksforGeeks) | AT13 final |
| 15 | github-copilot-dev-portals-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on developer docs sites) | AT10 final |
| 16 | imdb-movie-database-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on IMDb) | AT11 final |
| 17 | linkedin-feed-ads-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on LinkedIn) | AT10 final |
| 18 | lyrics-and-chords-tabs-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on lyrics or chord sites) | AT9 (derived) |
| 19 | manga-comic-readers-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on manga reader sites) | AT9 (derived) |
| 20 | mangadex-web-reader-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on MangaDex) | AT8 (derived) |
| 21 | nexus-mods-community-stop-malvertising-popunders.html | same as 1 | Mock-ups and captures (none taken on Nexus Mods) | AT9 (derived) |
| 22 | online-chess-gaming-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on Chess.com) | AT9 (derived) |
| 23 | quora-digest-answers-stop-malvertising-popunders.html | same as 1 | Mock-ups and captures (none taken on Quora) | AT8 (derived) |
| 24 | roblox-web-community-filter-ai-slop-and-scams.html | same as 1 | Mock-ups and captures (none taken on Roblox fan sites) | AT10 (derived) |
| 25 | rumble-video-streams-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on Rumble) | AT7 (derived) |
| 26 | smart-tv-web-browsers-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on a TV-connected PC) | AT9 (derived) |
| 27 | soundcloud-audio-player-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on SoundCloud) | AT8 (derived) |
| 28 | student-study-hubs-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on study sites) | AT9 (derived) |
| 29 | substack-newsletter-blogs-auto-reject-cookie-popups.html | same as 1 | Mock-ups and captures (none taken on Substack) | AT8 (derived) |
| 30 | tech-gadget-review-blogs-auto-reject-cookie-popups.html | same as 1 | Mock-ups and captures (none taken on tech review sites) | AT8 (derived) |
| 31 | threads-web-feed-stop-malvertising-popunders.html | same as 1 | Mock-ups and captures (none taken on Threads) | AT8 (derived) |
| 32 | tiktok-web-reels-reduce-browser-ram-usage.html | same as 1 | Mock-ups and captures (none taken on TikTok) | AT9 (derived) |
| 33 | tradingview-charts-web-reduce-browser-ram-usage.html | same as 1 | Mock-ups and captures (none taken on TradingView) | AT9 (derived) |
| 34 | tumblr-blog-feeds-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on Tumblr) | AT7 (derived) |
| 35 | uk-news-websites-auto-reject-cookie-popups.html | same as 1 | Mock-ups and captures (none taken on UK news sites) | AT9 (derived) |
| 36 | webtoon-manhwa-readers-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on Webtoon and manhwa sites) | AT8 (derived) |
| 37 | x-twitter-feed-ads-block-video-ads.html | same as 1 | Mock-ups and captures (none taken on X (Twitter)) | AT10 (derived) |

That is 37 files for 2a (36 unprotected + geeksforgeeks). Not edited: fandom (h2 "Verified v1.4.0 Product &amp; Network Captures") and investing (h2 "Verified Screenshots on Financial &amp; Chart Tabs"), see section 5.

Site-noun notes: lyrics uses "lyrics or chord sites" (the derived "Ultimate Guitar and lyrics sites" gives a 70-character heading; the critic asked for about 60 or fewer). Roblox uses the audit's own site noun "Roblox fan sites" (Information Scent evidence and AT10 draft) rather than "Roblox wikis". X uses "X (Twitter)" as in the Information Scent evidence.

### 2b. Label each store slide as a mock-up (36 files, 60 figcaptions; NOT geeksforgeeks, fandom, investing)

Audit fix text (every Cognitive Bias issue): "either remove the slide-* mock-ups or caption them as illustrations". Inside the `verifiedCapturesHeading` section, for every `<figure>` whose `<img src="/store-assets/slide-1-...">`, `slide-2-`, `slide-3-` or `slide-5-` (NOT slide-4: lane L4 / P0-7 deletes or rewrites every slide-4 figure on /solutions; do not touch them here), insert the prefix `Store mock-up: ` at the start of that figure's `<figcaption class="text-xs text-gray-600 leading-relaxed">` text. Nothing else in the caption changes. Example (imdb):
- `>Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.</figcaption>` -> `>Store mock-up: Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.</figcaption>`
- `>Before and after view showing clean web pages with ad slots and consent overlays removed.</figcaption>` -> `>Store mock-up: Before and after view showing clean web pages with ad slots and consent overlays removed.</figcaption>`

Expected count: 60 figcaptions over the 36 unprotected files (2 per file on the 24 files with two slide-1/2/3/5 figures, 1 per file on the 12 with one). Do it with a small node/python script scoped to that section; then confirm the count is exactly 60.

### 2c. Remove "verifying"/"verification" from captions on undated captures (5 files)

These images are real but undated and not taken on the named site, so the caption must not say it verifies anything (action: "remove the word 'Verified' from any caption whose image is not a dated capture of that site").
- anilist-myanimelist-tracker-block-video-ads.html, bing-copilot-search-reduce-browser-ram-usage.html, tiktok-web-reels-reduce-browser-ram-usage.html, tradingview-charts-web-reduce-browser-ram-usage.html:
  `Chrome Task Manager (Shift+Esc) verifying low extension memory while background tabs hibernate.` -> `Chrome Task Manager (Shift+Esc) showing low extension memory while background tabs hibernate.`
- crunchyroll-anime-streams-block-video-ads.html:
  `Chrome DevTools Network verification of static DNR rules intercepting ad and tracker scripts.` -> `Chrome DevTools Network panel showing static DNR rules blocking ad and tracker scripts.`

Not changed: fandom's and investing's "verifying" Task Manager captions (protected, section 5). The 37 "Chrome DevTools Network panel confirming ..." captions describe what the real capture shows; they carry no "Verified" and stay.

### 2d. Deviation from the [DELETE] finals on 20 pages (record in exec.md)

For pages 18-37 the critic's final is "[DELETE] Remove this h2 with the generic gallery". This action is a rename ("Replace the h2 ... on every /solutions page"), the gallery also holds the two real captures (DevTools, popup), and P1-17 will add dated per-site captures in this same slot. So this plan renames with the identical pattern the critic approved on the other 19 pages ("R2 pass: no longer calls mock-ups screenshots; says where they were not taken"), which meets the same truth criterion. Deleting the gallery stays open as an option for P1-17. Do not call the mock-ups "screenshots": the action's suggested "Store screenshots (marketing images)" was rejected by the critic ("Rule breach: never call marketing mock-ups 'screenshots'"), and TR-128 only requires "a true label (e.g. 'Store screenshots')".

## 3. Guardrails (quoted) and what NOT to change

- Action guardrail: "TR-128: on the protected geeksforgeeks page rename only the h2 at :246 (e.g. 'Store screenshots'); FAQ and CTA rewrites wait until after the gate. On the protected 1337x, Fandom and investing-tradingview pages the caption change is not in their closed lists (TR-120, TR-124, TR-133): log a CL-notes-winners conflict and ship there only after its ruling."
- TR-128 (geeksforgeeks): "Approve now: v1.4.1 and renaming the 'Verified screenshots' h2 at :246 to a true label (e.g. 'Store screenshots'). Defer FAQ rewrites at :234-235/:239 and the CTA paragraph at :285 until after the gate with a 14-day CTR baseline. Keep title, h1, slug." -> on geeksforgeeks change ONLY the h2 text (the h2 line, now at :246). No figcaption prefix, no "v1.4.0" popup caption edit, no FAQ/CTA edit.
- TR-124 (fandom): "Change only the step 2 sentence at :222 ... Title, h1, slug and the 301 targets stay." -> fandom: no edit in this action.
- TR-133 (investing): approves "date script, v1.4.1, and rewording every AI-slop/scam filtering claim (:190, :208, :256)" only -> investing: no edit in this action (P0-7 in lane L4 owns its :256 slide-4 caption).
- TR-120 (1337x): closed list only; 1337x has no captures gallery, so nothing to do and nothing to log beyond a note.
- Protected winners: no change to slug, `<title>`, h1, canonical, meta, JSON-LD on any page.
- Do NOT change: `id="verifiedCapturesHeading"`; image files, `src`, `srcset`, `alt`; any slide-4 figure (P0-7, lane L4); the "Verified Research" pill on the FAQ block (P2-2 decorative pills) and the "Related Verified Guides &amp; Solutions" h2 (shared with /guides, not a caption; P2-2/P1-16 scope); `glueVerifiedText` cards (P0-9, done); `website/solutions/index.html` "38 verified" meta/h1 (not a caption; title/h1/meta are registry items); sitemap, IndexNow, robots.
- House style: plain UK English, no em-dashes, no hype; new strings checked: none contain an em-dash.

## 4. Tests

Run from `/home/claude/wt/L5`:
1. Leftover h2 check, must print exactly 2 lines (fandom and investing only):
   `grep -n 'id="verifiedCapturesHeading"[^>]*>Verified' website/solutions/*.html`
2. New h2 count, must be 37:
   `grep -c 'id="verifiedCapturesHeading"[^>]*>Mock-ups and captures (none taken on ' website/solutions/*.html | grep -c ':1$'`
3. Mock-up prefix count, must be 60, and 0 on the three protected pages:
   `grep -o '>Store mock-up: ' website/solutions/*.html | wc -l`;
   `grep -c 'Store mock-up: ' website/solutions/{geeksforgeeks-dev-portals-block-video-ads,fandom-game-wikis-reduce-browser-ram-usage,investing-tradingview-charts-filter-ai-slop-and-scams}.html` (all 0).
4. No prefix on slide-4 figures: a small node script that, for each file, finds every `<figure>...</figure>` containing `slide-4-scam-shop-search` and asserts its figcaption does not start with "Store mock-up:"; and that every figure in the section with `slide-[1235]-` on the 36 files does.
5. `grep -n -i 'verif' website/solutions/*.html | grep figcaption` must list only fandom and investing.
6. Protected diff check: `git -C /home/claude/wt/L5 diff --stat -- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html website/solutions/1337x-torrent-indexer-block-video-ads.html` prints nothing; `git diff -U0 -- website/solutions/geeksforgeeks-dev-portals-block-video-ads.html` shows exactly 1 changed line (the h2).
7. Diff size: `git diff --stat` = 37 files; every hunk is an h2 line or a figcaption line (`git diff -U0 | grep '^[-+] ' | grep -v -e verifiedCapturesHeading -e '<figcaption'` prints nothing).
8. HTML sanity: `node scripts/technical-seo-audit.mjs` (no new failures vs. `git stash` baseline) and `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`. The slow e2e suite is not needed (no nav/template/server change). Afterwards discard test side effects: `git checkout -- data/ && rm -rf extension/_metadata`.

## 5. Owner / tribunal steps (cannot be done here)

- **CL-notes-winners conflict (log, do not ship):** fandom-game-wikis-reduce-browser-ram-usage.html h2 :246 "Verified v1.4.0 Product &amp; Network Captures" -> "Mock-ups and captures (none taken on Fandom)" (aiTell AT14 final), slide-1/slide-5 captions "Store mock-up: " prefix, and the Task Manager caption "verifying" -> "showing"; investing-tradingview-charts-filter-ai-slop-and-scams.html h2 :233 "Verified Screenshots on Financial &amp; Chart Tabs" -> "Mock-ups and captures (none taken on Investing.com)" (AT17 final), slide-3 caption prefix and Task Manager "verifying" -> "showing". Neither is in TR-124's or TR-133's closed list. Written to `CACHE/impl/P0-10/conflict-CL-notes-winners.md` for the tribunal. Ship only after a ruling.
- P1-17 (owner): real dated captures of each named site; then the h2 can become the critic's "<Site>, with and without Sweepr DeepBlock" and the slide mock-ups can go.

## 6. Merge note

Lane L4 (P0-7) deletes the slide-4 `<figure>` on 10 of these pages (first figure in the grid, 3 unchanged lines after our h2 line) and rewrites investing :256. This plan never touches a slide-4 figure or investing, so hunks do not overlap.

## 7. Pages likely to change grade

None expected. Every target page keeps several other open issues (FKGL, unloaded-rule claims, decorative pills, "Verified Research" badge, missing real captures, AI-slop/scam-figure issues owned by P0-7). Conservative call: grades stay (17 C/D/F pages listed below stay at their current letter).
- "resolved" (h2-only Cognitive Bias evidence, now fully fixed): anilist, anime-streaming-portals, automotive, bilibili, bing-copilot, coinmarketcap, crunchyroll, curseforge, dailymotion-vimeo, dex-token-screeners, espn, f1-motorsport, fextralife, github-copilot, imdb, linkedin, geeksforgeeks: "Cognitive Bias" and the screenshot-section aiTell.
- Partly fixed (20 pages, rows 18-37): the h2 half of "Cognitive Bias" and "Information Scent" is fixed, but the evidence also cites the "Verified Research" badge and "Related Verified Guides" heading (left for P2-2) and asks for a real capture (P1-17). List only the aiTell as resolved there.
- fandom, investing: nothing resolved (blocked on tribunal).
