# P1-35 plan: Record the 5 demo clips before /videos launches

LANE: /home/claude/wt/L5 (branch at ea3d2db, clean). Planner: no code edited.

## 0. What can and cannot be done here
The five clips must be filmed by the owner on his own machine (hard rule 1: never fabricate media, dates or durations). So this action ends **blocked** on the owner step in section 6. Everything around the recording is done now, so that publishing a clip becomes: drop 3 files in `website/media/`, fill one JSON record, run one command.

Done now (this plan):
1. Server can actually serve a self-hosted video: `video/mp4`, `video/webm`, `text/vtt` MIME types and HTTP Range (206) support (Safari will not play an MP4 without it). Today `.mp4` would go out as `application/octet-stream`, which would fail the TR-63 gate even with a real file.
2. TR-63 gate check: new `scripts/video-launch-gate.mjs` (disk check + optional `--base-url` HTTP check that each contentUrl returns `video/*`), also wired into `scripts/technical-seo-audit.mjs` so a /videos URL in any sitemap or the IndexNow queue fails the audit unless its page has a real, valid media file.
3. Publisher: new `scripts/insert-demo-videos.mjs` + manifest `scripts/demo-videos.json` (same pattern as the P1-17 `insert-proof-captures.mjs`). For each recorded clip it embeds the self-hosted player in a 16:9 frame, adds a VideoObject with the real uploadDate and duration (TR-64), swaps the script for the real transcript from the captions file, updates the hub badge/intro, and adds the link from the matching FAQ. It refuses to touch a page unless the files exist and the record is complete.
4. TR-65 on the watch pages: one trial/Pro line per feature page, checked against the code (section 3).
5. Hub cards: honest per-card status badge ("Script ready, not filmed yet"), toggled by the publisher (closes the hub Information Scent fix "per-card 'Recorded'/'Script only' badge").

Not done now (by design): no `<video>`, no VideoObject, no FAQ links to unfilmed pages (P0-11 already removed the guide's link to an unrecorded page for that reason), no sitemap/IndexNow/noindex change, no title/H1/meta change (TR-64 keeps them while held), no 'Total Tab & RAM Tamer' rename (P1-18 owns it under TR-65's one-sweep rule), no competitor price or transcript claim edits (P1-19, P0-28).

## 1. Audit findings this closes (now) or prepares (after recording)
- `videos__auto-reject-cookie-banners` privacyPricing "Scroll unlock is gated on entitlement ... The page never says which part of this demo still works after the trial ends on day 8." and contentIssues "Provide Helpful Microcopy at Friction Points" (Needs Work): **closed now** by the TR-65 line.
- `videos__tab-ram-tamer-demo` privacyPricing "Tab & RAM Tamer is 'Included in Pro' (benchmarks.html:123) but this page never says it stops after the 7-day trial without Pro.": **closed now**.
- `videos__auto-reject-cookie-banners`, `videos__block-youtube-ads-chrome-mv3`, `videos__tab-ram-tamer-demo` technicalSeo "Page is noindex and held from the sitemap ... Add a release check to the gate checklist: for each /videos/* URL, curl the contentUrl and require Content-Type video/*": **closed now** by the gate (same issue on the other two watch pages too).
- `videos` technicalSeo "noindex and held from the sitemap: correct under the gate. ... do not add to sitemap on 24 Dec otherwise.": enforced now by the gate.
- `videos` uxLawIssues "Information Scent" (Fail): badge half done now (meta half is held by TR-64).
- All five watch pages: action P1 "Record the ... clip" and the privacyPricing "When the video is added, a standard YouTube iframe would set YouTube cookies on page load" (self-host with preload=none): **prepared**, completed by the owner step.

## 2. Exact changes

### 2a. `server.js` (4 edits; locate by content)
1. `const MIME_TYPES = {` ... after the line `'.idsig': 'application/octet-stream'` change it to end with a comma and add:
```js
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.vtt': 'text/vtt; charset=utf-8'
```
2. In `serveStaticOptimized`, after the line `const isSeoMetaFile = ['.xml', '.txt'].includes(ext);` add:
```js
    const isVideoMedia = ext === '.mp4' || ext === '.webm';
```
   In the Cache-Control chain, before `} else if (isStaticAsset) {` add:
```js
    } else if (isVideoMedia || ext === '.vtt') {
      cacheControl = 'public, max-age=86400, stale-while-revalidate=604800';
```
   (Not `immutable`: a re-recorded clip may keep its file name.)
   After the block `if (isInstallerBinary) { headers['Accept-Ranges'] = 'bytes'; }` add the Range handler. It must sit **before** `if (req.method === 'HEAD') {` so HEAD also gets Content-Length:
```js
    if (isVideoMedia) {
      headers['Accept-Ranges'] = 'bytes';
      const rangeHeader = String(req.headers.range || '');
      const m = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
      if (rangeHeader && m && (m[1] !== '' || m[2] !== '')) {
        let start;
        let end;
        if (m[1] === '') {
          const suffix = Number(m[2]);
          start = Math.max(0, stats.size - suffix);
          end = stats.size - 1;
        } else {
          start = Number(m[1]);
          end = m[2] === '' ? stats.size - 1 : Math.min(Number(m[2]), stats.size - 1);
        }
        if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= stats.size) {
          res.writeHead(416, { 'Content-Range': `bytes */${stats.size}`, 'X-Content-Type-Options': 'nosniff' });
          return res.end();
        }
        headers['Content-Range'] = `bytes ${start}-${end}/${stats.size}`;
        headers['Content-Length'] = String(end - start + 1);
        res.writeHead(206, headers);
        if (req.method === 'HEAD') return res.end();
        const rangeStream = fs.createReadStream(fullPath, { start, end });
        req.on('close', () => { rangeStream.destroy(); });
        rangeStream.on('error', () => { if (!res.headersSent) res.writeHead(500); res.end(); });
        return rangeStream.pipe(res);
      }
      headers['Content-Length'] = String(stats.size);
    }
```
   (`.mp4/.webm` are not in COMPRESSIBLE_EXTS, so the full-file path falls through to the existing `fallbackStream` with the Content-Length set above. Leave the 304/ETag block as is.)
3. `const STATIC_ASSET_EXT_RE = /\.(?:css|js|svg|png|jpe?g|webp|ico|woff2?|ttf|eot|xml|txt|json|webmanifest|exe|apk|command|zip|xpi|mobileconfig|idsig|nupkg)$/i;` -> add `|mp4|webm|vtt` before `)$/i`, so media URLs skip the canonical URL normalizer.
4. Nothing else. CSP needs no change (`default-src 'self'` already covers same-origin `media-src`). Do not touch NOINDEX/sitemap/route lists.

### 2b. New `website/media/` folder
Do not create it now (no placeholder file). The owner creates it when he copies the first clip in; until then the scripts treat every clip as pending, and for a non-null record they report "missing website/media/<file>".

### 2c. New `scripts/demo-videos.json` (manifest, recording order from the action)
```json
{
  "_readme": [
    "P1-35 demo clips. Film each clip in its own Chrome with only Sweepr DeepBlock v1.4.1 on, with your own voice. Never publish a clip you did not record.",
    "Per clip, put 3 files (4 with the optional WebM) in website/media/: <slug>.mp4 (H.264 + AAC, faststart), <slug>-poster.jpg (a real frame from the clip, 16:9), <slug>.vtt (English captions of what you actually said). Optional: <slug>.webm.",
    "Encode: ffmpeg -i raw.mov -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k website/media/<slug>.mp4",
    "Poster: ffmpeg -ss 00:00:40 -i website/media/<slug>.mp4 -frames:v 1 -q:v 3 website/media/<slug>-poster.jpg",
    "Then replace \"recorded\": null with {\"date\":\"YYYY-MM-DD\",\"uploadDate\":\"YYYY-MM-DDTHH:MM:SS+00:00\",\"browser\":\"Chrome\",\"browserVersion\":\"<chrome://version>\",\"os\":\"Windows 11\",\"durationSeconds\":<whole seconds>,\"width\":1920,\"height\":1080}.",
    "Run: node scripts/insert-demo-videos.mjs --check, then node scripts/insert-demo-videos.mjs, then node scripts/video-launch-gate.mjs.",
    "Launch day (after the Prune-Before-Launch Gate): node scripts/video-launch-gate.mjs --base-url https://sweeprdeepblock.com must pass before any /videos URL goes in the sitemap."
  ],
  "clips": [
    { "slug": "test-lab-8-of-8-walkthrough", "file": "website/videos/test-lab-8-of-8-walkthrough.html", "faq": "website/faq/sweepr-deepblock-vs-ublock-origin-lite.html", "faqLinkText": "Watch the demo: all 8 Test Lab checks, blocker off and on", "shotList": "<copy verbatim from pages/videos__test-lab-8-of-8-walkthrough.json proofOfWork[0], minus the leading 'Record (target 60 s). Shot list: '>", "recorded": null },
    { "slug": "block-youtube-ads-chrome-mv3", "file": "website/videos/block-youtube-ads-chrome-mv3.html", "faq": "website/faq/does-sweepr-deepblock-work-on-youtube.html", "faqLinkText": "Watch the demo: one YouTube video with Sweepr DeepBlock off, then on", "shotList": "<proofOfWork[0] of videos__block-youtube-ads-chrome-mv3>", "recorded": null },
    { "slug": "auto-reject-cookie-banners", "file": "website/videos/auto-reject-cookie-banners.html", "faq": "website/faq/how-auto-reject-cookie-popups-works.html", "faqLinkText": "Watch the demo: Reject All on 3 cookie pop-ups, then the scroll lock goes", "shotList": "<proofOfWork[0] of videos__auto-reject-cookie-banners>", "recorded": null },
    { "slug": "tab-ram-tamer-demo", "file": "website/videos/tab-ram-tamer-demo.html", "faq": "website/faq/what-is-total-tab-and-ram-tamer.html", "faqLinkText": "Watch the demo: 30 idle tabs in Chrome's Task Manager, before and after 10 minutes", "shotList": "<proofOfWork[0] of videos__tab-ram-tamer-demo>", "recorded": null },
    { "slug": "total-adblock-cancel-comparison", "file": "website/videos/total-adblock-cancel-comparison.html", "faq": "website/faq/how-to-cancel-sweepr-deepblock.html", "faqLinkText": "Watch the demo: cancelling Total Adblock, then Sweepr DeepBlock", "shotList": "<proofOfWork[0] of videos__total-adblock-cancel-comparison>", "recorded": null }
  ]
}
```
Executor: fill each `shotList` with the exact text from `/home/claude/bencook1996/sweepr-deepblock/.audit-cache/pages/videos__<slug>.json` `proofOfWork[0]` (strip the "Record ... Shot list: " prefix; replace any em-dash with a comma). JSON must stay out of the web root (it is in `scripts/`).

### 2d. Markers on the 6 /videos pages and 5 FAQ pages (static HTML edits)
Watch pages (5 files: `website/videos/{test-lab-8-of-8-walkthrough,block-youtube-ads-chrome-mv3,auto-reject-cookie-banners,tab-ram-tamer-demo,total-adblock-cancel-comparison}.html`). All share one template; locate by content:
1. Wrap the amber status line:
```html
    <!-- demo-status:start -->
    <p class="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950 m-0 max-w-prose"><strong>This demo is not recorded yet.</strong> Here is the script I will film.</p>
    <!-- demo-status:end -->
```
2. Wrap the preview block inside the "What the video will show" section: the `<h2 class="text-xl font-extrabold text-gray-900">What the video will show</h2>` line plus the following `<div class="rounded-2xl overflow-hidden border border-gray-200 bg-gray-50">` ... `</div>` (3 lines) go between `<!-- demo-player:start -->` and `<!-- demo-player:end -->`. The CTA row `<div class="flex flex-wrap gap-3 pt-1">` stays outside the markers.
3. In `<section aria-labelledby="transcriptHeading"`, wrap everything after the opening `<section ...>` tag up to (not including) `</section>` with `<!-- demo-transcript:start -->` / `<!-- demo-transcript:end -->`.
4. TR-65 line (4 feature pages only; not the cancel page): insert directly after `<!-- demo-status:end -->` (so it survives publishing):
```html
    <p class="rounded-xl bg-gray-50 border border-gray-200 p-4 text-sm text-gray-800 m-0 max-w-prose"><strong>Trial and Pro:</strong> COPY</p>
```
   COPY per page (verified in code, section 3):
   - block-youtube-ads-chrome-mv3: `YouTube ad blocking is part of Pro. You get it free for the 7-day trial, with no card. From day 8 it stops unless you buy a plan (from £1.99 for the first month).`
   - auto-reject-cookie-banners: `Reject All and the scroll unlock are part of Pro. You get them free for the 7-day trial, with no card. From day 8 they stop unless you buy a plan (from £1.99 for the first month).`
   - tab-ram-tamer-demo: `Putting idle tabs to sleep is part of Pro. You get it free for the 7-day trial, with no card. From day 8 tabs stop sleeping unless you buy a plan (from £1.99 for the first month).`
   - test-lab-8-of-8-walkthrough: `The blocking you see in this test is part of Pro. You get it free for the 7-day trial, with no card. From day 8 it stops unless you buy a plan. The Test Lab page itself is free to use.`
   Write `£` as the literal UTF-8 character (that is what /videos/total-adblock-cancel-comparison.html already uses; the pages are UTF-8).

Hub `website/videos/index.html`:
5. Wrap the intro `<p class="text-base text-gray-700 leading-relaxed max-w-prose">I'm filming five short demos ...</p>` with `<!-- demo-hub-status:start -->` / `<!-- demo-hub-status:end -->` (text unchanged now).
6. In each of the 5 cards, insert directly before the card's `<h2 class="text-lg font-extrabold text-gray-900 m-0">`:
```html
        <!-- demo-badge:SLUG:start --><span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">Script ready, not filmed yet</span><!-- demo-badge:SLUG:end -->
```
   with SLUG = that card's href slug. Check contrast: gray-700 on gray-100 passes AA.

FAQ pages: no edit now (links are only added by the publisher once a clip is live).

### 2e. New `scripts/insert-demo-videos.mjs` (publisher)
Model it on `scripts/insert-proof-captures.mjs` (same header comment style, `--check`, `--root <dir>`, `--manifest <file>`, `esc()`, per-entry PENDING/INVALID/READY/INSERTED/UNCHANGED output, exit 1 if any INVALID). Behaviour:
- `problems(entry)` for a non-null `recorded`: `date` YYYY-MM-DD not in future; `uploadDate` matches `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})$`, parses, not in future, not before `date`; `browser`, `os` non-empty; `browserVersion` `^\d+(\.\d+){1,3}$`; `durationSeconds` integer 5..900; `width`/`height` positive integers. Files: `website/media/<slug>.mp4` exists and bytes 4..8 are `ftyp`; optional `<slug>.webm` starts with `1A 45 DF A3`; `<slug>-poster.jpg` starts with `FF D8 FF`; `<slug>.vtt` starts with `WEBVTT` (allow BOM) and has at least 1 cue. If `ffprobe` is on PATH (spawnSync, no shell), read the MP4 duration and fail when it differs from `durationSeconds` by more than 1 s; if ffprobe is absent, print a NOTE and continue.
- ISO 8601 duration helper: 65 -> `PT1M5S`; display helper: 65 -> `1:05`.
- On a READY entry (not `--check`), rewrite the watch page:
  - `demo-status` block -> empty (keep the two markers, nothing between).
  - `demo-player` block ->
```html
      <h2 class="text-xl font-extrabold text-gray-900">Watch the demo</h2>
      <figure class="m-0 space-y-2">
        <div class="rounded-2xl overflow-hidden border border-gray-200 bg-gray-900" style="aspect-ratio:16/9;width:100%">
          <video controls preload="none" playsinline poster="/media/SLUG-poster.jpg" width="W" height="H" style="width:100%;height:100%;display:block;object-fit:contain">
            [<source src="/media/SLUG.webm" type="video/webm"> only if the WebM exists]
            <source src="/media/SLUG.mp4" type="video/mp4">
            <track kind="captions" src="/media/SLUG.vtt" srclang="en" label="English" default>
            <a href="/media/SLUG.mp4">Download the video (MP4)</a>
          </video>
        </div>
        <figcaption class="text-xs text-gray-600 leading-relaxed">Recorded D Mon YYYY in BROWSER VERSION on OS, with Sweepr DeepBlock v1.4.1. Length M:SS.</figcaption>
      </figure>
```
  - `demo-transcript` block -> `<h2 id="transcriptHeading" class="text-xl font-extrabold text-gray-900">Transcript</h2>` + `<div class="space-y-2.5 text-base text-gray-800 leading-relaxed">` with one `<p class="m-0 max-w-prose">MM:SS: text</p>` per group of VTT cues (start a new paragraph when a cue starts 15 s or more after the paragraph's first cue; strip VTT tags like `<v Ben>`; escape text) + `</div>`. The transcript is the captions, so it is the real words.
  - JSON-LD: parse the `<script type="application/ld+json">` that holds the BreadcrumbList `@graph`, remove any existing `VideoObject`, append `{"@type":"VideoObject","name":<page h1 text>,"description":<meta description content>,"thumbnailUrl":"https://sweeprdeepblock.com/media/SLUG-poster.jpg","uploadDate":<recorded.uploadDate>,"duration":<ISO>,"contentUrl":"https://sweeprdeepblock.com/media/SLUG.mp4","width":W,"height":H,"inLanguage":"en-GB"}`, re-serialise with `JSON.stringify` (no spaces, as now). Decode HTML entities in h1/meta (`&amp;` -> `&`).
  - Never touch `<title>`, `<h1>`, meta tags, robots, canonical, breadcrumbs, the TR-65 line or the CTA row.
- Hub `website/videos/index.html`: badge for SLUG -> `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">Video, M:SS</span>`; for pending clips keep the grey "Script ready, not filmed yet" badge. Hub status block (computed from all clips after this run, n = clips with a valid record and files): n = 0 keep current text; 1..4 -> `<p class="text-base text-gray-700 leading-relaxed max-w-prose">I'm filming five short demos in my own Chrome, with my own voice. N of 5 are up. The others have the script and the steps, so you can try them now.</p>`; 5 -> `<p class="text-base text-gray-700 leading-relaxed max-w-prose">Five short demos, filmed in my own Chrome, with my own voice. Each one has the full transcript.</p>`.
- FAQ (`entry.faq`): remove any existing `<!-- demo-video-link:start -->...<!-- demo-video-link:end -->` block, then insert directly before `<section aria-labelledby="nextStepHeading"` (with the same indentation):
```html
<!-- demo-video-link:start -->
    <p class="text-base text-gray-800 max-w-prose m-0"><a href="/videos/SLUG" class="text-emerald-700 font-bold underline">FAQLINKTEXT (M:SS)</a></p>
    <!-- demo-video-link:end -->
```
  Throw if the anchor is missing.
- Idempotent: a second run gives UNCHANGED. Pending entries never change any file.
- Only writes inside `website/videos/` and `website/faq/`. No sitemap, IndexNow or robots change.

### 2f. New `scripts/video-launch-gate.mjs` (TR-63 gate)
Exports `checkVideoLaunchGate({ root })` -> `{ ok, problems: [string], passing: [slug], pending: [slug] }`; runs as CLI only when it is the entry script (`path.resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)`). CLI flags: `--root <dir>`, `--base-url <url>`, `--json`.
Disk checks:
1. For every `website/videos/*.html` except `index.html`: collect VideoObject nodes from all JSON-LD blocks (incl. `@graph`). None -> pending. Each VideoObject must have: `contentUrl` matching `^https://sweeprdeepblock\.com/media/[a-z0-9-]+\.(mp4|webm)$`, the local file `website/media/<name>` existing with the right magic bytes (as 2e); `thumbnailUrl` under `/media/` with an existing JPEG/WebP; `uploadDate` ISO with time zone, not in the future; `duration` matching `^PT(\d+H)?(\d+M)?(\d+S)?$` and non-zero; and the page must contain a `<video` whose `<source src>` is the contentUrl path and a `<track kind="captions"` whose file exists. Any failure -> problem (a VideoObject without a real file is always an error, sitemap or not: TR-64).
2. Collect every route mentioned in `website/sitemap*.xml` (`<loc>`) and in `website/indexing-queue.json` (any string containing `/videos`). Each `/videos/<slug>` there must be in `passing`; `/videos` (hub) there requires `passing.length >= 1`. Else problem `"/videos/<slug> is in <file> but has no real video file (TR-63)"`.
HTTP check (only with `--base-url`): for each passing page, `fetch(base + contentPath, { method: 'HEAD' })`; require status 200 or 206 and `content-type` starting with `video/`; else problem. Never default to production; the owner passes the URL himself.
Output: one line per page (`PASS`, `PENDING`, `FAIL`), then a summary; exit 1 when any problem.

### 2g. `scripts/technical-seo-audit.mjs`
Add `import { checkVideoLaunchGate } from './video-launch-gate.mjs';` with the other imports. Right after the `if (!pruneGateCleared) { ... }` loop that pushes `staged_route_in_sitemap_pre_gate` (search for that string), add:
```js
  // TR-63/TR-64 (P1-35): no /videos URL in a sitemap or IndexNow queue, and no VideoObject, without a real video file.
  const videoGate = checkVideoLaunchGate({ root: ROOT_DIR });
  for (const msg of videoGate.problems) {
    results.htmlIssues.push({ file: 'website/videos', type: 'video_launch_gate', msg });
  }
```
This runs whether or not PRUNE_GATE_CLEARED=1, so clearing the prune gate cannot launch /videos without real files.

### 2h. Tests: `tests/e2e-seo-master/tier1-seo-master.test.mjs` T1-16
After the existing per-file loop (search `T1-16 (P2-2 + P0-11)`), add disk assertions:
```js
    const { checkVideoLaunchGate } = await import('../../scripts/video-launch-gate.mjs');
    const gate = checkVideoLaunchGate({ root: path.resolve(WEBSITE_DIR, '..') });
    assert.deepEqual(gate.problems, [], `video launch gate (TR-63): ${gate.problems.join('; ')}`);
```
(The file has no repo-root constant; `WEBSITE_DIR` is imported from the harness, so `path.resolve(WEBSITE_DIR, '..')` is correct. The test is already `async`.) Do not weaken any existing assertion.

Files changed/added: server.js, scripts/technical-seo-audit.mjs, tests/e2e-seo-master/tier1-seo-master.test.mjs, 6 website/videos/*.html (5 watch + hub), new scripts/demo-videos.json, scripts/insert-demo-videos.mjs, scripts/video-launch-gate.mjs. Total 12 (9 modified, 3 new). FAQ pages: 0 now.

## 3. TR-65 code check (done by planner; executor re-confirm by grep)
- `extension/background.js:22-29` PRO_ONLY_SETTINGS = adBlocking, cookieAutoClose, trackerProtection, silentMode, autoRamTamer, cloudTabSyncEnabled; TOGGLE_SETTING refuses them without paid/trial Pro (:2968-2975).
- Trial expiry -> `revokeProState('trial_expired')` (:1710-1760) sets all of those settings false, and `syncExtensionProtectionRules(false,false)` (:1941) disables all 5 static rulesets.
- Content script: `hasActiveProEntitlement` (deepblock-content.js:1502) false -> no cosmetic/YouTube shield/DeepStealth; only a "free diagnostic pass" that counts ads and calls `processCookieBanners(false, ...)` (:1596-1600), which counts the banner but does not click Reject All (:780) and so never calls `unlockScrollIfFrozenByModal` (:806). Scroll unlock also follows anti-adblock wall removal, which is Pro-only.
- Tab sleep: `ramTamerCheck` alarm returns without Pro (background.js:2663-2664) and `hibernateInactiveTabs` refuses without Pro (:2524-2527), so manual snooze stops too.
Conclusion: from day 8, YouTube blocking, Reject All, scroll unlock and tab sleep all stop. The four lines in 2d.4 say exactly that and nothing more. Prices from BRIEF (£1.99 first month, 7-day trial, no card).

## 4. Guardrails (binding; quoted)
- TR-63: "No VideoObject or /videos sitemap entry until a contentUrl returns a video/* content type." -> enforced by 2f/2g; no sitemap/IndexNow edits.
- TR-64: "Remove every VideoObject now. Keep titles and metas as they are while the pages are held ... Verify: grep -c VideoObject website/videos/*.html returns 0." -> after this action the grep must still be 0 for every file. Do not change any `<title>`, `<h1>`, meta description or robots meta.
- TR-65: "Check the code for whether cookie auto-reject and scroll unlock are Pro-gated from day 8, then state the result on the page. For the rename, first confirm the name in the Chrome/Edge/Firefox store listings and the extension UI, then rename ... in one sweep" -> state the result (2d.4); do NOT rename "Total Tab & RAM Tamer" here (P1-18).
- Hard rule 3: no sitemap/IndexNow; keep `noindex, follow` on /videos/* and /faq/*.
- Hard rule 5: funnel params unchanged (`/download?install=1` CTAs untouched).
- Protected winners: none of the touched pages is a protected winner (TR-63/64/65 all `protectedWinner: false`; FAQ pages are held routes).
- Never fabricate: the publisher must refuse to insert anything without real files and a complete record; do not commit any test fixture video/poster/vtt into `website/media/`.
- No `git stash` (ROLES hard rule). For a baseline use `git -C /home/claude/wt/L5 worktree add /tmp/base-P1-35 HEAD`.

## 5. Tests
1. `node --check server.js scripts/insert-demo-videos.mjs scripts/video-launch-gate.mjs scripts/technical-seo-audit.mjs` and `node -e "JSON.parse(require('fs').readFileSync('scripts/demo-videos.json','utf8'))"`.
2. `grep -c VideoObject website/videos/*.html` -> all 0. `grep -c "noindex, follow" website/videos/*.html` -> all 1. `git diff --stat -- website/sitemap*.xml website/indexing-queue.json website/faq` -> empty.
3. `node scripts/insert-demo-videos.mjs --check` -> 5 PENDING, exit 0. `node scripts/insert-demo-videos.mjs` (no records) -> no file changes (`git diff --stat` identical before/after).
4. `node scripts/video-launch-gate.mjs` -> 5 PENDING, 0 problems, exit 0.
5. Fixture run in a temp root (never in the lane): `mkdir -p /tmp/p135 && cp -r website scripts /tmp/p135/` (exclude nothing; 19 MB). In /tmp/p135: make a 6 s clip `ffmpeg -f lavfi -i testsrc=size=1280x720:rate=25 -f lavfi -i sine=frequency=440 -t 6 -c:v libx264 -pix_fmt yuv420p -movflags +faststart -c:a aac website/media/test-lab-8-of-8-walkthrough.mp4`, a poster with ffmpeg, and a 2-cue VTT; set that clip's `recorded` in /tmp/p135/scripts/demo-videos.json (durationSeconds 6, width 1280, height 720, past dates). Run `node /tmp/p135/scripts/insert-demo-videos.mjs --root /tmp/p135`, then assert: watch page has `<video`, `aspect-ratio:16/9`, `preload="none"`, `<track kind="captions"`, exactly 1 VideoObject with duration `PT6S`; title/h1/meta/robots byte-identical to the lane copy; hub shows `Video, 0:06` for that card and "1 of 5 are up"; the FAQ `sweepr-deepblock-vs-ublock-origin-lite.html` has 1 link to `/videos/test-lab-8-of-8-walkthrough`; second run prints UNCHANGED. `node /tmp/p135/scripts/video-launch-gate.mjs --root /tmp/p135` -> 1 PASS, 4 PENDING, exit 0. Negative cases: (a) delete the fixture mp4 -> gate exits 1; (b) restore it, add `<url><loc>https://sweeprdeepblock.com/videos/block-youtube-ads-chrome-mv3</loc></url>` to /tmp/p135/website/sitemap.xml -> gate exits 1; (c) set `durationSeconds` 60 -> publisher prints INVALID (ffprobe mismatch) and exits 1. Then `rm -rf /tmp/p135`.
6. Server range check (local only): copy the fixture mp4 to `/home/claude/wt/L5/website/media/zz-p135-fixture.mp4`, then a small node script that imports `resolveHttpTarget` from `tests/e2e-seo-master/lib/master-harness.mjs`, and checks: `HEAD /media/zz-p135-fixture.mp4` -> 200, `content-type: video/mp4`, `accept-ranges: bytes`, Content-Length = file size; `GET` with `Range: bytes=0-99` -> 206, `content-range: bytes 0-99/<size>`, body length 100; `Range: bytes=-10` -> 206 length 10; `Range: bytes=<size>-` -> 416. Also run `node scripts/video-launch-gate.mjs --base-url <that baseUrl>` with the fixture in place is NOT meaningful (no VideoObject); skip. Then `rm -rf /home/claude/wt/L5/website/media` and stop the server. `git -C /home/claude/wt/L5 status --short website/media` must be empty.
7. `node scripts/technical-seo-audit.mjs` -> still ends with the PASS line (baseline at ea3d2db passes) and no `video_launch_gate` issue.
8. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` and `node scripts/schema-pricing-parity-audit.mjs` (server/route lists and price text touched).
9. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`.
10. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server + template change). Known unrelated failures: the :4173 dashboard tests (per P0-11 review); compare against a baseline worktree if anything else fails.
11. Copy checks on the 4 new TR-65 lines and the hub/FAQ strings: no em-dashes, no hype words, FKGL <= 8 (use `computeFkglFromHtml` or a quick sentence check; every sentence is short).
After tests: `git -C /home/claude/wt/L5 checkout -- data/` is the reviewer's job; executor must not leave `website/media/` or `/tmp/p135` behind.

## 6. Owner steps (why the action is blocked)
1. Film the five clips in this order, each from its shot list in `scripts/demo-videos.json` (Test Lab off/on; YouTube off/on in Chrome with v1.4.1; 3-CMP cookie before/after; 30-tab RAM before/after in Task Manager; Total Adblock vs Sweepr DeepBlock cancel flow, blurring your email). Keep any failure in shot and say so.
2. For each clip put `<slug>.mp4`, `<slug>-poster.jpg` (a real frame) and `<slug>.vtt` (captions of what you said) in `website/media/`, using the ffmpeg lines in the manifest; fill that clip's `recorded` record.
3. Run `node scripts/insert-demo-videos.mjs --check`, then `node scripts/insert-demo-videos.mjs`, then `node scripts/video-launch-gate.mjs`, and commit.
4. Launch day (only after the ~24 Dec Prune-Before-Launch Gate): deploy, then `node scripts/video-launch-gate.mjs --base-url https://sweeprdeepblock.com` must pass before any /videos URL goes in the sitemap or IndexNow; lift noindex only on pages that pass.
5. Separately (TR-64 / P2 follow-up, not this action): after the first clip is live, replace the hub's missing schema with CollectionPage + ItemList and update the held titles/metas on launch day.

## 7. Pages likely to change grade
None now. The TR-65 line closes one privacyPricing issue and one Needs Work content issue on `videos__auto-reject-cookie-banners` and one privacyPricing issue on `videos__tab-ram-tamer-demo`, and the gate closes the "release check" technicalSeo issue on all five watch pages, but each page keeps its grade-setting defects (no real video, held video-promising titles/metas, unbacked claims: 'eat gigabytes', 'no leftover tracking cookies', Test Lab check names, 'near £99'). Report them as `resolved` with `to` = current grade (videos D, auto-reject D, youtube D, tab-ram D, test-lab F, cancel F). Real grade movement comes only when the owner publishes clips.
