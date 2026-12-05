# P2-3 plan: Convert PNG images to WebP/AVIF and fix oversized images

LANE: /home/claude/wt/FINAL (HEAD 29d5bf4, after P2-2). Worktree was clean when this plan was written.
Helpers in this folder (not repo code): `apply_p23.py` (does the whole change), `check_p23.py` (static + probe checks), `probe.mjs` + `serve.py` (rendered measurement), `baseline-probe.json` (measured on HEAD 29d5bf4).

## 1. Goal and findings it closes

Audit sources:
- summary.json: "Image hygiene: 185 PNG vs 21 WebP loaded, 17 images served at > 2.5x their displayed size."
- render-digest.md: "Image formats loaded: {'png': 185, 'webp': 21, 'svg': 4}; oversized (>2.5x natural vs shown): 17".
- scorecards.json Doherty Threshold fix: "Convert the 185 PNGs to WebP/AVIF and fix the 17 images served at > 2.5x their shown size".
- Page issues (responsive):
  - vs__total-adblock: "Screenshot images served larger than displayed" (fix asked: sizes + smaller srcset variant).
  - vs__ublock-origin-lite: "Images oversized for slot" ("Add sizes/srcset").
  - videos: "5 images oversized: 1280x800 WebP sent to cards about 340px wide (imgBytes 387,556 at tablet and mobile)."
  - videos__auto-reject-cookie-banners, videos__block-youtube-ads-chrome-mv3, videos__tab-ram-tamer-demo, videos__test-lab-8-of-8-walkthrough, videos__total-adblock-cancel-comparison: "The 1280x800 promo image is served to a 390px screen with no srcset (imgOversized 1). Fine for now, but when the real player arrives its 16:9 frame will not match this 16:10 poster, so the box will jump." (only the srcset half is fixable now; the 16:9 player half waits for real recordings.)
  - Audit counts per page (render/*.json imgOversized): en-au/en-ca/en-ie/en-nz 2 each, home 1, order 3 (SVG), vs__total-adblock 3, vs__ublock-origin-lite 2 = 17.

What re-measuring shows (important for the reviewer and for honest regrades):
- The "185 PNG" figure is a crawler artefact. render_crawl.mjs reads `im.currentSrc || im.src`; for `loading="lazy"` images that have not loaded yet `currentSrc` is empty, so it reported the PNG fallback in `src`. Every raster image already sits in `<picture><source srcset="….webp" type="image/webp"><img src="….png">` (196 `<source>` on 62 pages, all present before the audit at 471d209 too). With all images forced to load (probe.mjs sets `loading=eager` and scrolls), HEAD loads WebP for 196/196 picture images at 1440, 768 and 390. The only PNG actually downloaded is the 28px header icon on /ios-app (`/icon-128.png`, not in a picture).
- The real defect is size, and it is far wider than 17: each `<source>` has one full-size candidate (840 to 1360px) and no `sizes`, so every card gets the full image. With all images loaded: 535 image-viewport cases over 2.5x (desktop 154, tablet 183, mobile 198) across 196 images on 62 pages; worst 7.7x (1360px into 177px on /benchmarks tablet). The audit's 17 were only the above-the-fold subset.
- AVIF is not needed: the WebP files are already 4-6x smaller than the PNGs; this plan adds smaller WebP widths, which is where the bytes are. (Pillow here can write AVIF, but a second format doubles files for little gain.)
- `website/img/**` (action target) does not exist. Images live in `website/screenshots/` and `website/store-assets/`.

## 2. Exact changes

Run once: `python3 /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P2-3/apply_p23.py /home/claude/wt/FINAL`
(A `--dry-run` was run while planning: 25 new files, 63 HTML files, 196 sources, 10 demo-JS files, all asserts pass. It touched nothing.)

The script does exactly this:

### 2a. 25 new image files (existing files are never overwritten; no file is deleted or renamed)
Generated with Pillow from the PNG master: convert RGB (all masters are fully opaque; checked), LANCZOS resize to the width, WebP quality 80, method 6.
- website/screenshots/: deepblock-popup-real-320.webp, -480.webp (original 840, so no 960); chrome-task-manager-ram-real-320/-480/-960.webp; devtools-network-blocked-real-320/-480/-960.webp
- website/store-assets/: slide-1-hero-before-after, slide-2-video-streaming, slide-3-cookie-autoreject, slide-4-scam-shop-search, slide-5-ram-tamer-privacy, each -320/-480/-960.webp
- website/icon-28.webp, website/icon-56.webp (from icon-128.png, quality 90, alpha_quality 100)
Trial encodes while planning (deleted afterwards): 480w files 8-16 KB, 960w files 28-46 KB, vs 37-92 KB for the full-size WebP now sent to every card; icon-28 0.6 KB vs 3.3 KB PNG.

### 2b. srcset + sizes on all 196 `<source type="image/webp">` (62 files)
Search: every `<source …srcset="/(screenshots|store-assets)/<name>.webp"… type="image/webp">`.
Replace srcset with the full width list and add `sizes` before `type`. Example (website/index.html demo stage, line ~330):
- now: `<source id="demoStageWebp" srcset="/screenshots/deepblock-popup-real.webp" type="image/webp">`
- new: `<source id="demoStageWebp" srcset="/screenshots/deepblock-popup-real-320.webp 320w, /screenshots/deepblock-popup-real-480.webp 480w, /screenshots/deepblock-popup-real.webp 840w" sizes="(min-width: 1024px) 328px, (min-width: 768px) 50vw, calc(100vw - 68px)" type="image/webp">`
srcset lists: 1280w slides `-320 320w, -480 480w, -960 960w, <name>.webp 1280w`; chrome-task-manager ends `1120w`; devtools ends `1360w`; popup as above.
`sizes` per image comes from the measured slot width (baseline-probe.json, same image index in the page; the script asserts every page's `<img>` list matches the probe in order): `(min-width: 1024px) <desktop width rounded up to 8>px, (min-width: 768px) <ceil(tablet width/768*100)>vw, calc(100vw - <390 - mobile width>px)`. Resulting patterns (count): 124x `416px, 37vw, calc(100vw - 118px)`-type solutions cards; 27x 264px; 10x 448px; 8x vs demo stage 536px/50vw; 5x /videos/* 800px/87vw; others 264-608px. Simulated browser pick (DPR 1 and 2, 1176 cases): worst 1.87x, none over 2.5x.
The `<img>` fallback is untouched: `src` stays the .png, width/height/alt/loading/decoding/class/id unchanged.

Files (62): benchmarks.html, download.html, index.html, pricing.html, en-au/index.html, en-ca/index.html, en-ie/index.html, en-nz/index.html, solutions/ (39): anilist-myanimelist-tracker-block-video-ads, anime-streaming-portals-stop-malvertising-popunders, automotive-car-classifieds-block-video-ads, bilibili-anime-video-block-video-ads, bing-copilot-search-reduce-browser-ram-usage, coinmarketcap-crypto-prices-stop-malvertising-popunders, crunchyroll-anime-streams-block-video-ads, curseforge-gaming-mods-stop-malvertising-popunders, dailymotion-vimeo-embeds-block-video-ads, dex-token-screeners-block-video-ads, espn-sports-streaming-block-video-ads, f1-motorsport-news-block-video-ads, fandom-game-wikis-reduce-browser-ram-usage, fextralife-game-wikis-stop-malvertising-popunders, geeksforgeeks-dev-portals-block-video-ads, github-copilot-dev-portals-block-video-ads, imdb-movie-database-block-video-ads, investing-tradingview-charts-filter-ai-slop-and-scams, linkedin-feed-ads-block-video-ads, lyrics-and-chords-tabs-block-video-ads, manga-comic-readers-block-video-ads, mangadex-web-reader-block-video-ads, nexus-mods-community-stop-malvertising-popunders, online-chess-gaming-block-video-ads, quora-digest-answers-stop-malvertising-popunders, roblox-web-community-filter-ai-slop-and-scams, rumble-video-streams-block-video-ads, smart-tv-web-browsers-block-video-ads, soundcloud-audio-player-block-video-ads, student-study-hubs-block-video-ads, substack-newsletter-blogs-auto-reject-cookie-popups, tech-gadget-review-blogs-auto-reject-cookie-popups, threads-web-feed-stop-malvertising-popunders, tiktok-web-reels-reduce-browser-ram-usage, tradingview-charts-web-reduce-browser-ram-usage, tumblr-blog-feeds-block-video-ads, uk-news-websites-auto-reject-cookie-popups, webtoon-manhwa-readers-block-video-ads, x-twitter-feed-ads-block-video-ads (all .html); videos/ (6): index, auto-reject-cookie-banners, block-youtube-ads-chrome-mv3, tab-ram-tamer-demo, test-lab-8-of-8-walkthrough, total-adblock-cancel-comparison; vs/ (9): index, adblock-plus, adguard-extension, brave-shields, ghostery-privacy-ad-blocker, pie-adblock, total-adblock, ublock-origin-lite, windscribe-robert-adblock.

### 2c. Demo-stage step switcher JS (10 files: index.html + the 9 vs/*.html)
Current line in each: `if (webpSrc) webpSrc.srcset = s.img.replace(/\.png$/i, '.webp');` (would reset the source to one full-size URL on every step click).
- Replace with: `if (webpSrc) webpSrc.srcset = webpSet(s.img);`
- Insert directly above the `var steps = [` line, same indent:
```
var WEBP_W = {"deepblock-popup-real": [320, 480, 840], "chrome-task-manager-ram-real": [320, 480, 960, 1120], "devtools-network-blocked-real": [320, 480, 960, 1360], "slide-1-hero-before-after": [320, 480, 960, 1280], "slide-2-video-streaming": [320, 480, 960, 1280], "slide-3-cookie-autoreject": [320, 480, 960, 1280], "slide-4-scam-shop-search": [320, 480, 960, 1280], "slide-5-ram-tamer-privacy": [320, 480, 960, 1280]};
function webpSet(png) {
  var base = png.replace(/\.png$/i, '');
  var ws = WEBP_W[base.split('/').pop()];
  if (!ws) return base + '.webp';
  return ws.map(function(w, k) { return (k === ws.length - 1 ? base + '.webp ' : base + '-' + w + '.webp ') + w + 'w'; }).join(', ');
}
```
`img.src = s.img` (PNG), `img.alt`, step titles, analytics `demo_step_completed` with step_index/step_name/demo_version: unchanged. The output string equals the static srcset in 2b, so step 1 before and after a click is identical.

### 2d. /ios-app header icon (website/ios-app.html)
- `<a href="/" class="brand"><img src="/icon-128.png" alt="" width="28" height="28">` becomes `<a href="/" class="brand"><picture><source srcset="/icon-28.webp 1x, /icon-56.webp 2x" type="image/webp"><img src="/icon-128.png" alt="" width="28" height="28"></picture>`
- In the page's inline `<style>`, after `  .brand img { width: 28px; height: 28px; border-radius: 7px; }` add `  .brand picture { display: flex; }` (keeps the inline-flex brand row aligned; no change to style.css).

Total: 25 new files + 63 modified HTML files. No other file changes.

## 3. Guardrails and what NOT to change
- Action guardrails: none (`"guardrails": null`). ROLES rule 2: protected winners solutions/fandom-game-wikis…, solutions/geeksforgeeks-dev-portals…, solutions/investing-tradingview… are in the file list; only `<source>` attributes change, "keep their slug, <title>, <h1> and primary keyword" holds.
- ROLES rule 3: "Do not add anything to sitemap.xml or IndexNow, and do not remove noindex from held routes (… /videos/* …)". /videos/* get srcset only; noindex untouched. No sitemap/IndexNow change.
- ROLES rule 5: analytics event names unchanged (demo_step_completed payload untouched).
- style.css stays at ?v=20261205 (P2-1); this action does not touch style.css or any ?v= query.
- Do NOT change: any .png or existing full-size .webp file (names are served `max-age=31536000, immutable`, server.js isStaticAsset; new names are new URLs so no cache problem); og:image / twitter:image / JSON-LD screenshot URLs (stay PNG for social crawlers; TR-70 per-page /og/*.png work is separate); `<img src>` PNG fallbacks, width/height, alt, loading, fetchpriority; figure captions and which slides appear where (slide-4 content was settled by P0-7/TR-58; this action only gives it smaller sizes); /order `/logo.svg` (flagged oversized only because SVG naturalWidth is 150; it is vector, no bytes saved); the demo-stage `width="1280" height="800"` attributes (aspect mismatch with the 840x642 popup is a separate CLS question; CLS measured 0); server.js; scripts/generate-store-assets.mjs (writes to store-creatives/ and dist/, not website/).

## 4. Tests
1. Static: `python3 …/P2-3/check_p23.py static /home/claude/wt/FINAL` must print problemCount 0 (every webp source has ≥2 candidates and sizes, every srcset URL exists on disk, every `<img>` keeps width/height, old demo line gone). Baseline on HEAD: 402 problems (expected, it is the missing srcset/sizes).
2. Inline JS parses: for the 10 demo files, extract each inline `<script>` without src/type=ld+json and run `node --check` on it (small node or python loop writing to /tmp).
3. Rendered re-measure (same method as baseline): `python3 …/P2-3/serve.py /home/claude/wt/FINAL/website 8723 &` then `node …/P2-3/probe.mjs /home/claude/wt/FINAL/website http://127.0.0.1:8723 /tmp/p23-after.json` (~8 min, read-only static server, writes nothing in the worktree), then `python3 …/P2-3/check_p23.py probe /tmp/p23-after.json`. Expected: loaded formats png 0 at all three viewports; oversized only the 3 /order logo.svg cases (was 535 + icon). Kill the server after.
4. Demo switcher in a browser: on / and /vs/total-adblock click each step and check `#demoStageWebp.srcset` equals the static list for that image and `#demoStageImg.currentSrc` ends in .webp (covered by tier 1-3 e2e T1-11/T2-21/T3-09 plus a short CDP check if wanted).
5. `node scripts/technical-seo-audit.mjs` (PASS; no new img_missing_dims warnings).
6. `node scripts/schema-pricing-parity-audit.mjs` and `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` (unchanged).
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20, Windows-only).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (T1-15 WebP+srcset, T2-26 every img src/srcset 200 + 1y cache, T3-09 webp refs 200 image/webp, demo-step tests). Known env failures from the merge log: T1-28, T2-32, T3-18, T4-09 (:4173 dashboard) and T2-20 (/order inline /login link). Compare against a throwaway base worktree if anything else fails (`git -C /home/claude/wt/FINAL worktree add /tmp/base-P2-3 HEAD`; never git stash).
9. Afterwards discard test side effects before commit: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata`; check `git status` shows only the 25 new images + 63 HTML files.

## 5. Owner steps
None for this action. Note for later: if a screenshot or store slide is ever re-captured under the same name, regenerate its -320/-480/-960 variants too (delete them and re-run apply_p23.py), or better give it a new file name, because these URLs are cached for a year as immutable. The future real proof captures (scripts/insert-proof-captures.mjs, /img/proof/*.webp) will need the same srcset treatment when they exist.

## 6. Likely grade changes (conservative)
No letter-grade change expected: this is one performance fix and the Doherty Threshold scorecard is already Pass. Resolved labels to record (grade unchanged, "to" = current grade):
- vs__total-adblock: "Screenshot images served larger than displayed"
- vs__ublock-origin-lite: "Images oversized for slot"
- videos: "5 images oversized: 1280x800 WebP sent to cards about 340px wide (imgBytes 387,556 at tablet and mobile)."
- The five videos__* watch pages keep their responsive issue open (its 16:9 player half needs the real recordings); mention in statusNote that their poster now has a srcset.
In statusNote, say plainly that the "185 PNG" count was a measurement artefact (lazy images read before loading) and that the real fix was sizing: 535 oversized image-viewport cases to 0 (plus the /ios-app icon), with the after-probe numbers.
