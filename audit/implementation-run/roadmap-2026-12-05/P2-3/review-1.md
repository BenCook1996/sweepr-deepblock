# P2-3 review 1: APPROVED

Reviewer: independent critic. LANE /home/claude/wt/FINAL (HEAD 29d5bf4). No git stash used (own probe ran on a separate port with isolated browser contexts; nothing written to the worktree).

## What I checked
1. New WebP files (25): opened every one with Pillow against its PNG master. All are downscales only (no upscaling, width equals the name: 320/480/960, icon 28/56), aspect error <= 0.003, PSNR 31.7-36.8 dB against a LANCZOS downscale of the master (alpha flattened on white for the icons), sizes 4.6-45 KB. Visual side-by-sides of slide-4-480, popup-320 and task-manager-960 match their sources (same content, text legible). chrome-task-manager PNG is RGBA but alpha is 255 everywhere, so the RGB conversion loses nothing. No existing file changed or deleted.
2. srcset/sizes: 196 webp sources (+1 ios-app icon x-descriptor). Every srcset URL exists; every `w` descriptor equals the real file width; every `sizes` is well formed (11 distinct patterns). No single-candidate webp srcset left; no raster `<img>` outside `<picture>` on any page.
3. Real browser picks (headless Chrome, fresh browser context per page, all images forced to load, 63 pages x 8 viewports; ratio = chosen file width / (CSS slot width x DPR)):
   - 390 DPR2: picks 960w (143) or full 840w popup (53); ratio 1.00-1.75, none over 2.5, none blurry.
   - 1440 DPR1: picks 320/480 mostly (36/146), 840/960 for the demo stage and /videos; ratio 1.00-1.58.
   - Also 360 DPR3, 640, 768, 1024, 1280, 1440 DPR2: none over 2.5x; no case below 1.0x except where the largest candidate is already chosen (popup master is 840px). The fixed-px desktop `sizes` hold from 1024 to 1440 (no under-sizing at 1024/1280).
   - PNG loaded: 0 at every viewport.
4. T3-09 test change: new regex matches a URL preceded by quote/space/comma and followed by quote/space/comma. On HEAD content it finds exactly the same set as the old regex (index 4/4, vs/total-adblock 3/3, old set is a subset). On the new content the old regex finds 0 (test would fail on the "must reference" guard, not pass silently) and the new one finds 15 and 11 URLs, each fetched for 200 image/webp. Stricter: more assets asserted, nothing removed.
5. Protected winners: /setup/brave-macos-apple-silicon, /setup/thorium-chromium-browser, /solutions/1337x-torrent-indexer-block-video-ads: no diff. fandom (5 pairs), geeksforgeeks (4 pairs), investing (5 pairs): every changed line is a `<source>` line and each pair is identical once srcset/sizes are removed. No title/h1/noindex/og:image/sitemap line anywhere in the diff.
6. Demo-switcher JS: helper output equals the static srcset; analytics payload untouched; inline JS node --check 21/21.

## Tests (run by me)
- check_p23.py static: problemCount 0 (197 sources, 199 imgs).
- technical-seo-audit: PASS. schema-pricing-parity: 0 errors, 1 known warning. gsc guard --strict: Healthy true.
- node --test extension-fixes/security-20-pentest/trial-and-cmp: 46/47 (E20 Windows-only).
- e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13 pass 1 fail; failures are only the known :4173 dashboard env tests (T1-28, T2-32, T3-18, T4-09). T1-15, T2-26, T3-09 pass.
- data/ unchanged; no extension/_metadata.

## Issues
None blocking.

Notes (no change needed):
- At 390 DPR2 the ~324px cards need 648px and get 960w (1.5-1.75x). A 640w variant would shave a little more, but it is well under the 2.5x bar.
- /order /logo.svg still counts as "oversized" in naive crawls (vector, no bytes to save), as the plan says.
- The five /videos/* watch pages keep the 16:9 player half of their issue open until real recordings exist.
