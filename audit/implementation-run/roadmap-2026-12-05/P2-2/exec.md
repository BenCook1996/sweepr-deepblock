# P2-2 exec: Remove decorative pills, gradients and blur that carry no information

Lane: /home/claude/wt/FINAL (HEAD a001ebb). Not committed. No `git stash` used. The baseline was a throwaway worktree `/tmp/base-P2-2` at HEAD, removed afterwards.

## Files changed: 42 (51 insertions, 386 deletions)
- `website/style.css` (1): plan 2a items 1-6 exactly. `--bg-gradient` and the unused `--surface-dark-suite` removed. Body gradient and the `background-attachment` media block removed. `.glass-nav` is plain `#ffffff` with no backdrop-filter. `.suite-obsidian-card` is flat `#071712 !important`. The dead `.laptop-screen` 9px/10px exceptions removed. Appended the P2-2 block that switches off `.backdrop-blur{,-sm,-md,-lg,-xl}`. `.btn-go` gradients kept.
- `website/solutions/*.html` (37): 186 pill lines deleted (36 detail pages x 5, plus 6 on the hub). On 25 of those pages a line of body text was added (deviation 1).
- `website/order.html` (1): plan 2c exactly. Software-box CSS and markup, laptop CSS and laptop column, the modal `backdrop-blur-md`, the 2 blur orbs, gradient text and the gradient "Apply Intro Offer" button (now `bg-emerald-600 hover:bg-emerald-700`) all removed. Grid simplified to `grid-cols-1` / `space-y-4 text-left`. `#discountModal`, `ENABLE_INTRO_MODAL`, `.btn-purchase`/`#submitBtn`, ids, JS and `?plan=` are untouched.
- `website/index.html`, `website/pricing.html` (2): suite card inline gradient removed. On pricing, `#compareCardAnnual` changes from `bg-gradient-to-b from-emerald-50/70 to-white` to `bg-white`.
- `tests/e2e-seo-master/tier1-seo-master.test.mjs` (1): deviation 2.
- Not touched: the 4 protected /solutions winners and the 2 protected /setup winners (`git diff --stat` is empty for all 6), ai-info.html, nav.js, server.js, generators, sitemap.

## style.css cache version (owner note 1)
Kept `?v=20261205`. There is no second bump. The check:
- `origin/main` (471d209, the deployed line) and local `main` have 0 files referencing `style.css?v=20261205`. Every site HTML file there still uses `?v=20261122`.
- `20261205` exists only on unpushed branches: `lane/FINAL` (131 files), `lane/L2` and `roadmap-impl` (6 files each, from P1-20/P2-13). None of these is an ancestor of `origin/main`.
- So no deployed page has fetched `style.css?v=20261205` yet. Because P2-1 and P2-2 ship in the same deploy, returning visitors will fetch the new style.css once. I did not check production over the network (rule 8). The ref check is the evidence.

## Pill fact check (owner note 2)
Before deleting each pill, I checked whether the same fact appears in the page's body text (HEAD vs lane, tags stripped):
- "Sweepr DeepBlock v1.4.1", "v1.4.1 Architecture", "v1.4.1 • ..." eyebrows: the version is still in the body on every page (4-8 mentions). The eyebrow subtitles ("Desktop & HTPC TV Browser Guide", "Crunchyroll Desktop Web Guide", "Official vs Clone Mirror Protection") repeat the h1 or the body. "Desktop" appears 1-11 times per page, and mangadex covers clone/mirror sites in the body.
- "Verified Research": a self-certifying label with no fact in it.
- Hub "7/10/13/10 Solutions": the reader can count the cards.
- Hub "Sweepr DeepBlock v1.4.1 • 36,019 Static DNR Rules": the version stays in the hub body. The hero paragraph lists every ruleset size (20,000 / 12,000 / 4,000 / 18 / 1), so the total is the only thing lost. That is a spec detail, not a price, trial, version or Safari fact, so I did not re-add it.
- **"Chrome • Edge • Brave • Opera • Firefox"**: the plan said this list also appeared in the section h2 and in step 1. That is not true on most pages. The h2 only says "Supported Desktop & Firefox Android Browsers". On 25 of 36 pages the setup section never names Chrome/Edge/Brave/Opera (or only Brave/Opera were missing). See deviation 1.
- /order software box ("Sweepr DeepBlock / PRO EDITION / 2026 / ALL-IN-ONE"): the summary h2 "Sweepr DeepBlock Pro" and "Covers Up to 5 Devices" still carry the product facts. The laptop mock sat inside the modal, which never shows (`ENABLE_INTRO_MODAL = false`).

## Deviations from plan
1. **Browser support kept as body text on 25 /solutions pages.** The pill was the only place that named the supported browsers, and per owner note 2 that fact has to stay. Directly under the header row of the "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers" section I added:
   `<p class="text-sm text-gray-700 mb-3">Works in Chrome, Edge, Brave, Opera and Firefox.</p>`
   This matches BRIEF ("Live: Chrome, Edge, Brave, Opera, Firefox"). It is a plain sentence, FKGL ~3, with no hype and no em-dash. Pages: anime-streaming, automotive, bing-copilot, coinmarketcap, crunchyroll, curseforge, dailymotion, dex-token, fextralife, github-copilot, imdb, lyrics, manga-comic, mangadex, nexus-mods, online-chess, quora, rumble, substack, tech-gadget, threads, tiktok, tradingview-charts-web, tumblr, x-twitter. The other 11 already name all 5 browsers in that section, so nothing was added there.
2. **T1-06 in tests/e2e-seo-master/tier1-seo-master.test.mjs updated.** It asserted that `order.html` contains `/36,019/` and `/160/`. Both strings existed only in the laptop mock ("Rules: 36,019 · CMPs: 160"), which the plan deletes. The P0-4b intent (no invented metrics on /order) is kept two ways. The `doesNotMatch(/1,482|319 tracker|1.8 GB Saved/)` guard stays. The two `match` asserts became loops: any "Rules: N" / "CMPs: N" that comes back on /order must be 36,019 / 160. Reviewer: this is a test change; please confirm it is acceptable.

## Tests
1. Leftover greps: the pill class remains only in the 3 protected files (fandom, geeksforgeeks, investing-tradingview). order.html has 0 matches for blur-3xl/backdrop-blur-md/software-box/box-face/laptop-/Boost Browser/bg-gradient; its only gradients are the 2 `.btn-purchase` lines. index/pricing have 0 `gradient` matches. style.css has `gradient` only in the 2 `.btn-go` lines and no `backdrop-filter: blur`. PASS.
2. Tag balance (div/span/p open minus close, HEAD vs lane) on all changed HTML files: 0 mismatches. PASS.
3. Protected winners diff (4 solutions + 2 setup): empty. PASS.
4. Rendered probe (`P2-2/probe.py`, 1440px, 58 pages): mean gradient elements 3.88 -> **2.76** and blur elements 3.72 -> **0.00**. Every remaining gradient is a primary button (`.btn-go` links/buttons incl. #mobileStickyDownloadBtn, #loginBtn, #supportSubmitBtn, #compareBtn*, #tableProCtaBtn, and `#submitBtn.btn-purchase`). There is no BODY, suite card, compareCardAnnual, box or laptop. The g mean is above 0 because pages carry several `.btn-go` CTAs. Remaining pills on /solutions: only the 3 protected pages and the crunchyroll/investing "v1.4.1 Live" glueStatusCard (out of scope). Output: /tmp/p22-after.json.
5. Layout re-measure (owner note 4): 7 pages x 320/390/768/1440, HEAD worktree vs lane, Playwright.
   - Horizontal overflow: 0 everywhere, before and after.
   - **/order (P1-6/P2-7/P1-22):** the plan tabs `#planTabAnnual`/`#planTabSuite` boxes are identical at all 4 widths. `#submitBtn` is the same size (246x52 at 320, 316x52 at 390). It moves up 112px at 320 and 45px at 390 because the summary is shorter. The summary h2 and "Save 50%" tag now start at the card's left edge and are wider: at 320px the h2 goes from 2 lines to 1 and the tag from 42px to 24px. Page height is 4081->3969 at 320, 3420->3374 at 390, unchanged at 768, and 1810 at 1440 (unchanged). Screenshot at 390 checked: no clipping. The /order checkout header has no glass-nav, so nothing changes there. P1-4 is a server.js change and is untouched.
   - **Home (P1-8):** every measured box (h1, hero CTA, #glueStatusCard, sticky button, suite card) and the page height are identical at all 4 widths, so the 390 fold result holds. The body background is now `none`.
   - **/pricing:** #compareCardAnnual, #compareCardSuiteAnnual, #compareBtnAnnual and the height are identical at all widths. Screenshot at 1440 checked. The suite card is readable on flat #071712.
   - **/ai-info:** identical apart from the nav (opaque white, blur none).
   - **/solutions hub and detail pages:** h1 moves up 37-55px and pages get 62-208px shorter, which is the pill height. The new browser line renders as one or two plain lines under the h2 (screenshot at 390 checked).
   - Nav on every page is `rgb(255,255,255)` with backdrop-filter `blur(24px)` -> `none`.
6. `node scripts/technical-seo-audit.mjs`: PASS 100%. `gsc-consolidation-redirect-guard --check --strict`: Healthy, 0 conflicts. `schema-pricing-parity-audit`: 0 errors, 1 warning (the existing £89.97).
7. `node --test` extension-fixes, security-20-pentest and trial-and-cmp: 46/47. Only E20 fails, which is Windows-only and expected.
8. e2e tiers 1-4: tier 1 27/28, tier 2 31/32, tier 3 17/18, tier 4 13/15 (1 skipped). The only failures are the 4 known `:4173` dashboard environment failures (T1-28, T2-32, T3-18, T4-09). T1-06 failed on the first run (deviation 2). After the test update it passes: tier 1 re-run gives 27/28. T2-20 passes.
9. Side effects: data/ was checked out and extension/_metadata removed. The baseline worktree was removed.

## Left for later (not in scope here)
- Owner step after the ~24 Dec gate and a 14-day GSC CTR baseline: delete the same 5 pills on the 3 protected pages fandom / geeksforgeeks / investing-tradingview (15 lines, same regex). Their browser-list pill names browsers that the fandom/geeksforgeeks setup sections do not, so add the same "Works in Chrome, Edge, Brave, Opera and Firefox." line there too.
- After one billing cycle (P0-18), delete `#discountModal` entirely.
- Out of scope, as the plan lists: guides "v1.4.1 Architecture" pills, guides hub count pills, glossary pills, pricing duplicate "Save 33%", home status dots and suite-card deletion, the `pulse-glow`/`greenPulse` animations, the glueStatusCard "v1.4.1 Live" pills, the pills that generators still emit, and the ai-info meta "Verified product specs".
