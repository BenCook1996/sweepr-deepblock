# P1-35 exec notes

Lane: /home/claude/wt/L5 (base ea3d2db). Not committed. No placeholder media: `website/media/` does not exist in the lane, and no VideoObject was added anywhere (`grep -c VideoObject website/videos/*.html` = 0 for all 6).

## Files changed (12: 9 modified, 3 new)
Modified
- `server.js`: MIME `.mp4`/`.webm`/`.vtt`; `isVideoMedia`; Cache-Control for video/vtt (1 day + SWR, not immutable); HTTP Range block before the HEAD return; `mp4|webm|vtt` added to `STATIC_ASSET_EXT_RE`.
- `scripts/technical-seo-audit.mjs`: imports `checkVideoLaunchGate`, pushes `video_launch_gate` issues after the prune-gate loop (runs whether or not PRUNE_GATE_CLEARED=1).
- `tests/e2e-seo-master/tier1-seo-master.test.mjs`: T1-16 now also asserts the video launch gate has 0 problems. No assertion weakened.
- `website/videos/{test-lab-8-of-8-walkthrough,block-youtube-ads-chrome-mv3,auto-reject-cookie-banners,tab-ram-tamer-demo,total-adblock-cancel-comparison}.html` (5): status / player / transcript markers; TR-65 "Trial and Pro" line on the 4 feature pages (not the cancel page), copy exactly as in plan 2d.4.
- `website/videos/index.html`: hub-status markers around the intro (text unchanged) and a grey "Script ready, not filmed yet" badge on each of the 5 cards.
New
- `scripts/demo-videos.json`: manifest, 5 clips in recording order, `recorded: null`, shot lists copied verbatim from `pages/videos__<slug>.json` proofOfWork[0] (prefix up to "Shot list: " stripped; no em-dashes present).
- `scripts/insert-demo-videos.mjs`: publisher per plan 2e.
- `scripts/video-launch-gate.mjs`: TR-63 gate per plan 2f (exports `checkVideoLaunchGate`, `hasMediaMagic`, `videoObjectsIn`).

FAQ pages: 0 changed (links are added only by the publisher once a clip is live). Sitemap, IndexNow, robots, titles, h1s, metas: unchanged.

## Deviations from the plan
1. **Markers are hidden empty spans, not HTML comments.** The plan's `<!-- demo-...:start -->` comments broke T1-14 ("0 HTML comments" site rule, `countHtmlComments`). Replaced with `<span hidden data-demo-marker="status-start"></span>` etc. (status, player, transcript, hub-status). `hidden` keeps them out of layout, and Tailwind's `space-y-* > :not([hidden]) ~ :not([hidden])` ignores them, so spacing is unchanged. Hub badges carry `data-demo-badge="<slug>"` on the span itself and the publisher swaps that one element. The FAQ link is a single `<p data-demo-video-link ...>` (no comment wrapper). Fixture run confirmed 0 HTML comments in the published watch page, hub and FAQ.
2. **Range: malformed headers get 416, not ignored.** Per the caller's instruction, any `Range` header on an mp4/webm that is not exactly one `bytes=a-b` / `bytes=a-` / `bytes=-n` range (other units, multi-range, junk, empty, `bytes=-0`, end < start, start >= size, digits > 15) returns `416` with `Content-Range: bytes */<size>`, `Content-Length: 0`. Range handling only applies to `.mp4`/`.webm`; other files behave as before. Ranges are served from the same `fullPath` that has already passed the existing traversal, dotfile, blocked-ext and realpath checks; no new path logic was added.
3. Publisher helpers (`hasMediaMagic`) are imported from the gate script so both use one magic-byte check. The VTT check needs a `WEBVTT` header and at least one cue timing line.
4. The hub intro text at ea3d2db is "... None are up yet. Each page has the script ..." (slightly different from the plan's quote); it is wrapped unchanged and the publisher only rewrites it once at least 1 clip is live.

## Test results
1. `node --check` server.js, both new scripts, technical-seo-audit.mjs, tier1 test; demo-videos.json parses: PASS.
2. VideoObject count 0 on all 6 /videos files; `noindex, follow` 1 on all 6; `git diff --stat` on sitemap*.xml, indexing-queue.json, website/faq: empty. PASS.
3. `insert-demo-videos.mjs --check`: 5 PENDING, exit 0. Without `--check`: 5 PENDING, no file changes. PASS.
4. `video-launch-gate.mjs`: 5 PENDING, 0 problems, exit 0. PASS.
5. Fixture run in /tmp/p135 (6 s ffmpeg test clip, poster, 2-cue VTT): INSERTED then UNCHANGED on 2nd run; page has `<video`, `aspect-ratio:16/9`, `preload="none"`, captions track, exactly 1 VideoObject with `PT6S`, transcript from VTT (tags stripped, `&` escaped, 15 s paragraph split works); title/h1/meta description/robots/canonical/TR-65 line identical to the lane; hub shows `Video, 0:06` + "1 of 5 are up", 4 grey badges remain; FAQ has 1 link; 0 HTML comments. Gate: 1 PASS 4 PENDING exit 0. Negatives: mp4 removed -> exit 1; pending /videos URL in sitemap -> exit 1; durationSeconds 60 vs 6 s file -> INVALID (ffprobe) exit 1. /tmp/p135 removed.
6. Local server Range (isolated harness server, fixture `website/media/zz-p135-fixture.mp4` + .vtt, removed afterwards): 30/30 PASS. HEAD 200 video/mp4 + Accept-Ranges + Content-Length; full GET 200; `0-99` 206 len 100; HEAD+Range 206; `-10`, `<size-5>-`, end clamp, suffix clamp all 206 correct; 416 for `bytes=<size>-`, past-end range, `100-50`, `-0`, `-`, `abc`, `items=0-10`, multi-range, `bytes 0-10`, 20-digit start, empty, `1.5-3`, `-1-2`; .vtt served as text/vtt; 7 traversal paths (`../`, `%2f`, `%2e%2e`, `....//`, backslashes, `/../package.json`) all 403. `git status website/media` empty after.
7. `technical-seo-audit.mjs`: ends with the PASS line; 0 `video_launch_gate` issues.
8. `gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy true. `schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (on /vs/total-adblock etc., not touched here).
9. `node --test extension-fixes, security-20-pentest, trial-and-cmp`: 45/46 pass; the 1 fail is E20 (Windows-only packaging, ignore per ROLES).
10. `run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skipped). The 4 failures are all the known :4173 dashboard tests (T1-28, T2-32, T3-18, T4-09). First run also failed T1-14 (HTML comments): fixed by deviation 1.
11. Copy: 0 em-dashes in added lines; FKGL of the 4 TR-65 lines 1.1 to 2.4, hub strings 0.5 to 1.5, all <= 8.

## Remaining (owner, action stays blocked)
Film the 5 clips, drop mp4 + poster jpg + vtt in `website/media/`, fill `recorded` in `scripts/demo-videos.json`, run `insert-demo-videos.mjs --check`, then without `--check`, then `video-launch-gate.mjs`; on launch day run the gate with `--base-url https://sweeprdeepblock.com` before any /videos URL goes in the sitemap (plan section 6).
