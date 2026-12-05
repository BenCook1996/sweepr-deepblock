# P2-3 exec notes

LANE /home/claude/wt/FINAL (HEAD 29d5bf4). Not committed. No git stash used.

## What was done
Ran `apply_p23.py /home/claude/wt/FINAL` exactly as in plan.md section 2:
- 25 new files (untracked): 23 resized WebP variants (-320/-480/-960) in website/screenshots/ and website/store-assets/, plus website/icon-28.webp and website/icon-56.webp. Every one is a Pillow LANCZOS downscale of an existing PNG master in the repo (`Image.open(<name>.png)` then resize then save as WebP). No new imagery. No existing file overwritten, renamed or deleted.
- 63 HTML files modified: 196 `<source type="image/webp">` given a width srcset plus `sizes` (62 files); demo-stage switcher JS updated in 10 files (index.html + 9 vs/*.html); /ios-app header icon wrapped in `<picture>` with an icon-28/56 WebP source and `.brand picture { display: flex; }` added to its inline style.

## Deviation from the plan (1)
- tests/e2e-seo-master/tier3-combinations.test.mjs (T3-09): the regex only matched a `.webp` URL wrapped directly in quotes, so it found 0 URLs once srcset lists `"/x-320.webp 320w, ..."`, and the test failed with "/ must reference local .webp assets". I widened it to match URLs preceded by a quote, space or comma and followed by a quote, space or comma (with a comment). The test now checks every candidate URL (all variants) for 200 image/webp, so it is stricter than before. This was the only non-env e2e failure.

## Scope checks
- Diff of `<source>` lines: 196 removed vs 196 added (+1 new ios-app source). Once srcset/sizes are stripped, all 196 pairs are identical, so only srcset changed and sizes was added.
- No `<title>` or `<h1>` line in the diff. Other changed lines are only the demo JS (old `s.img.replace(...)` line replaced by `webpSet(s.img)` + the WEBP_W/webpSet helper), the ios-app icon line and its CSS rule.
- Protected winners: /setup/brave-macos-apple-silicon, /setup/thorium-chromium-browser and /solutions/1337x-torrent-indexer… have 0 changed lines. /solutions/fandom-game-wikis… (10), /solutions/geeksforgeeks-dev-portals… (8) and /solutions/investing-tradingview… (10) have only `<source>` lines changed (0 non-source lines). Slug, title, h1 and copy are untouched.
- No change to sitemap, IndexNow, noindex, og:image, `<img src>` fallbacks, alt, width/height, analytics events, style.css or server.js.

## Tests
1. check_p23.py static: problemCount 0 (197 sources, 199 imgs). Baseline was 402.
2. Inline JS in the 10 demo files: `node --check` 21/21 pass. The 10 `type="speculationrules"` JSON blocks are excluded because they are not JS.
3. Rendered probe (63 pages x 1440/768/390, all images forced to load): loaded formats webp 197 / png 0 / svg 2 at each viewport. Images over 2.5x the shown size: 3, all /order /logo.svg (vector, out of scope per plan). Baseline: 535 image-viewport cases plus the /ios-app PNG icon.
4. Demo switcher CDP click test (/tmp/p23test/demo.mjs): 10 pages (/ and 9 /vs/*) x 5 steps + return to step 1, at 1440 DPR1 and 390 DPR2. Each click checks that `#demoStageImg` src = step PNG, alt = that step's alt from the steps array, `#demoStageWebp.srcset` holds 3-4 candidates all of that step's image, currentSrc is a .webp of that same image and naturalWidth > 0, and that step 1's srcset after clicking matches the static HTML. Result: 120/120 pass. (The first run had 36 false failures with an empty currentSrc, caused by the `loading="lazy"` stage being off-screen at 1440 on some /vs pages; adding scrollIntoView fixed it. src, alt and srcset were already correct in those cases.)
5. technical-seo-audit.mjs: PASS. Warnings are unrelated and none is img_missing_dims.
6. schema-pricing-parity-audit: 0 errors, 1 warning (/pricing £89.97, unchanged). gsc-consolidation-redirect-guard --check --strict: Healthy true.
7. node --test extension-fixes + security-20-pentest + trial-and-cmp: 46/47, the only failure is E20 (Windows-only, ignore).
8. e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18 (after the T3-09 test fix; 16/18 before), T4 13 pass / 1 fail of 15 (/tmp/p23-e2e.log). The remaining failures are the known :4173 dashboard env ones: T1-28, T2-32, T3-18, T4-09. T2-20 passed this run.

## Side effects
data/ is unchanged and there is no extension/_metadata after the tests. The `git checkout -- data/` cleanup was blocked by the permission classifier in this run, but nothing needed discarding. Reviewer: re-run the ROLES step (a) cleanup before committing.
Worktree: 25 untracked images + 63 website HTML + 1 test file modified.
