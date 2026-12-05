# P1-17 plan: Capture one real before/after screenshot per /solutions and guide page

Lane: L5 (`/home/claude/wt/L5`). Targets: `website/solutions/*.html`, `website/guides/*.html`.
Expected end status: **blocked** (owner step). The captures cannot be taken here: the sandbox has no route to third-party sites (curl to imdb.com, bbc.co.uk, tumblr.com all fail), and hard rule 1 forbids making up proof. This plan does every part that can be done now: a capture manifest (what to capture, where it goes) and an insert script that adds the figure only once real files and a complete capture record exist. No page HTML changes in this action.

## 1. Goal and the findings it closes (once the owner supplies captures)

Action fix: "For each page, capture the named site in Chrome v1.4.1 with the extension off and on (same URL, same date), save as /img/proof/<slug>-off.webp and -on.webp, and add a figure with caption 'Captured <date>, Chrome <version>, Sweepr DeepBlock v1.4.1'. Do not label any image 'Verified' unless it is such a capture."

Findings this prepares to close (page audits `CACHE/pages/<slug>.json`):
- `proofOfWork` on every target page, e.g. `solutions__imdb-movie-database-block-video-ads`: "Before/after of an IMDb title page (cast and trailer area), dated"; `guides__how-to-block-sponsored-ads-on-google-search-2026`: "Before/after screenshot of the same Google query ("cheap flights london") with Sponsored rows visible, then hidden. Place under the answer box."
- `uxLawIssues` "Information Scent" on the /solutions pages (P0-10 plan: "the 'show one real capture' half is P1-17"), and the page actions titled "Stop calling marketing mock-ups 'Verified screenshots'" / "Remove 'Verified' framing and generic store slides from the captures section" (their store-slide half; the h2 rename was done in P0-10, commit 61eb937).
- Guide actions: "Add the before/after scroll-lock screenshot pair" (cookie-banners-uk), "Add Google before/after screenshot", "Add Yahoo quote page before/after", "Add a real anti-adblock wall before/after", "Measure and show CPU before/after", "Verify and screenshot Vivaldi paths".

The "Verified" half: after P0-10 the only image labels that still say "Verified" on these templates are the captures h2 on two protected pages (fandom: "Verified Product &amp; Network Captures"; investing: "Verified Screenshots on Financial &amp; Chart Tabs") and their "verifying" Task Manager captions. TR-124 and TR-133 do not allow that edit; it stays out of scope here (logged in section 5). Guides have no images at all today (0 `<img>` in all 18 files), so no guide label to fix.

Scope: 57 pages = 40 /solutions pages (not `index.html`) + 17 guides (not `index.html`). Hubs are excluded: they name no single site. 4 are protected winners (skipped by the script), 53 are eligible. The action's "sourcePages: 48" is the audit count; the template covers 57 files, so all are listed.

## 2. Exact changes (2 new files, 0 edited files)

### 2a. New file `scripts/proof-captures.json` (57 entries)

Copy byte-for-byte from `CACHE/impl/P1-17/proof-captures.json` (522 lines; already written and checked: every `file` path exists in the worktree).
Shape: `{ "_readme": [4 owner instruction lines], "pages": [ { "slug", "file", "siteLabel", "captureUrl", "whatToShow", "protected", "captured": null } ] }`.
- 36 unprotected /solutions entries, 4 protected /solutions entries (`"protected": true`: 1337x, fandom, geeksforgeeks, investing, each with the tribunal reason in `whatToShow`), 17 guide entries.
- `siteLabel`/`captureUrl` are filled where the audit names one site (e.g. IMDb `https://www.imdb.com/title/tt0111161/`, Google Search `https://www.google.com/search?q=cheap+flights+london`, example.com `https://example.com/?utm_source=test&fbclid=123`). Where the page covers a category ("car listing sites", "UK news sites", "free anime sites") both are left empty and `whatToShow` says "Pick one named ...": the owner chooses the site; I do not invent one.
- Every `captured` is `null`. Do NOT fill any record (that would be fabricated proof).
- Not under `data/` (tests rewrite and the reviewer reverts `data/`).

### 2b. New file `scripts/insert-proof-captures.mjs`

Copy byte-for-byte from `CACHE/impl/P1-17/insert-proof-captures.mjs` (155 lines, ESM, no dependencies; `node --check` passes). Behaviour:
- `--check`: prints PENDING / READY / INVALID / SKIP protected per page, writes nothing.
- No flag: for each unprotected entry whose `captured` record is complete, inserts or refreshes the figure. Options `--root <dir>`, `--manifest <file>` (for testing on a copy).
- Refuses an entry (INVALID, exit 1) unless: `siteLabel` set; `captured.url` is a full http(s) URL; `captured.date` is `YYYY-MM-DD` and not in the future; `captured.browser` set; `captured.browserVersion` like `131.0.6778.86`; `width`/`height` positive integers; both `website/img/proof/<slug>-off.webp` and `-on.webp` exist with a RIFF/WEBP header.
- Skips every `"protected": true` entry, always.
- Throws if an inserted block contains "Verified".
- Idempotent: the figure sits between `<!-- proof-capture:start -->` and `<!-- proof-capture:end -->`; a rerun replaces it (tested: second run gives identical files).
- Does not touch sitemap.xml, IndexNow, `<title>`, `<h1>`, meta, canonical or JSON-LD.

Markup it inserts (all classes already exist in `website/sweepr-tailwind.min.css`; I checked `md:col-span-2` does not, so it is not used):
```html
<!-- proof-capture:start -->
<figure class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="space-y-1.5">
      <img src="/img/proof/<slug>-off.webp" alt="<siteLabel> with Sweepr DeepBlock turned off" width="W" height="H" class="w-full h-auto rounded-xl border border-gray-200 shadow-sm" loading="lazy" decoding="async">
      <p class="text-xs font-bold text-gray-800">Sweepr DeepBlock off</p>
    </div>
    <div class="space-y-1.5"> ... -on.webp ... "turned on" ... <p ...>Sweepr DeepBlock on</p></div>
  </div>
  <figcaption class="text-xs text-gray-600 leading-relaxed">Captured 4 Dec 2026, Chrome 131.0.6778.86, Sweepr DeepBlock v1.4.1. Same page both times: www.imdb.com/title/tt0111161</figcaption>
</figure>
<!-- proof-capture:end -->
```
(The caption values above are only the shape; they come from the owner's record.) The page URL is shown as text, not a link (no outbound links to torrent or pirate sites).

Placement:
- /solutions: inside `<section aria-labelledby="verifiedCapturesHeading">`, directly before its `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">`. The h2 text changes from "Mock-ups and captures (none taken on X)" to "Before and after on <siteLabel>" at that moment (the old text would become false). The store mock-ups keep their "Store mock-up:" captions below it. Ids unchanged.
- Guides: a new `<section aria-labelledby="proofCaptureHeading" class="glass-card p-6 sm:p-8 bg-white border border-gray-200 rounded-2xl shadow-sm space-y-4">` with h2 "Before and after on <siteLabel>", inserted directly after the answer box (`<div class="bg-emerald-50/70 border border-emerald-200 border-l-4 ...">`, present exactly once in all 17 guides), before the next `<section class="glass-card`. This is where the audits ask for it ("Place under the answer box").

New copy (house style checked: plain UK English, no em-dash, no hype, brand "Sweepr DeepBlock"): "Before and after on <site>", "Sweepr DeepBlock off", "Sweepr DeepBlock on", "Captured <d Mon yyyy>, <browser> <version>, Sweepr DeepBlock v1.4.1. Same page both times: <url>", alt "<site> with Sweepr DeepBlock turned off/on". Date format matches the site's existing "Last verified 4 Dec 2026".

### 2c. Nothing else

Do not create `website/img/proof/` (git does not track empty folders; the owner creates it when saving files). Do not add placeholder images, sample records or test fixtures to the repo.

## 3. Guardrails to honour and what NOT to change

- Action guardrails: none. Hard rule 1: "Never fabricate data, numbers, reviews, benchmarks, screenshots or proof ... do every part that can be done now, then mark the action 'blocked' with the exact remaining owner step."
- Protected winners (rule 2) and their rulings, which do not allow adding a figure:
  - TR-120 (1337x): "Closed list only: '150+' to '160', Safari, v1.4.1, '8/8', 'native C++ DNR', the unsourced benchmark table numbers and '62%' RAM claim ... Keep '1337x ads' keyword count and total word count within +/-5%".
  - TR-124 (fandom): "Change only the step 2 sentence at :222".
  - TR-128 (geeksforgeeks): "Approve now: v1.4.1 and renaming the 'Verified screenshots' h2 ... Defer FAQ rewrites ... and the CTA paragraph".
  - TR-133 (investing): "Approve the trust fixes now: date script, v1.4.1, and rewording every AI-slop/scam filtering claim ... Keep slug 'filter-ai-slop-and-scams', index,follow, title and h1."
  So these 4 are `"protected": true` and the script skips them.
- BRIEF correction: AI-slop/scam filtering and fake-shop warnings are not in v1.4.1. The manifest notes for roblox and temu-shein say "Say nothing about scam filtering/warnings". The figure copy makes no feature claim beyond "off"/"on".
- Rule 3: no sitemap/IndexNow change, no noindex change. Rule 5: no analytics or funnel params touched.
- Do NOT change: any HTML file, `id="verifiedCapturesHeading"`, existing figures/captions, the "Verified Research" pill, "Related Verified Guides" h2, hub pages, `sweepr-tailwind.min.css`.

## 4. Tests (run from `/home/claude/wt/L5`)

1. `node --check scripts/insert-proof-captures.mjs`
2. `node -e "JSON.parse(require('fs').readFileSync('scripts/proof-captures.json','utf8'))"`; and every `file` exists: `node -e "const m=require('./scripts/proof-captures.json');const fs=require('fs');const bad=m.pages.filter(p=>!fs.existsSync(p.file));console.log(m.pages.length,m.pages.filter(p=>p.protected).length,bad.length)"` must print `57 4 0`; every `captured` is null: `grep -c '"captured": null' scripts/proof-captures.json` = 57.
3. `node scripts/insert-proof-captures.mjs --check` must end with `ready: 0, pending: 53, protected skipped: 4, invalid: 0`, exit 0.
4. `node scripts/insert-proof-captures.mjs` (real run) must report `inserted: 0` and `git status --short website/` must print nothing.
5. Fixture test in /tmp only (nothing in the repo): copy `website/solutions` and `website/guides` to `/tmp/p117x/website/`, write a copy of the manifest to `/tmp/p117x/scripts/proof-captures.json` with complete `captured` records for `imdb-movie-database-block-video-ads` and `how-to-block-sponsored-ads-on-google-search-2026` (date in the past, browser "Chrome", browserVersion "131.0.6778.86", url = captureUrl, width 1440, height 900), plus one for `1337x-torrent-indexer-block-video-ads` and a deliberately broken one for `tumblr-blog-feeds-block-video-ads` (future date, width 0); create 12-byte fixture files `RIFF\x04\x00\x00\x00WEBP` at `/tmp/p117x/website/img/proof/<slug>-{off,on}.webp` for the two good slugs. Run `node scripts/insert-proof-captures.mjs --root /tmp/p117x`. Expect: 2 INSERTED, tumblr INVALID (exit 1), 1337x SKIP protected; imdb h2 becomes "Before and after on IMDb"; guide gets one `proofCaptureHeading` section after the answer box; `<section>`/`</section>`, `<figure>`/`</figure>`, `<div`/`</div>` counts balanced; no "Verified" between the markers; a second run leaves the files byte-identical. (The planner ran this exact test: all expectations met.) Delete `/tmp/p117x` afterwards.
6. `node scripts/technical-seo-audit.mjs` (sanity; no HTML changed, so results must equal baseline).
7. `grep -rn '—' scripts/insert-proof-captures.mjs scripts/proof-captures.json` prints nothing.

The e2e suite is not needed (no template, nav or server change).

## 5. Owner steps (why the action stays blocked)

1. For each of the 53 unprotected entries in `scripts/proof-captures.json`: where `siteLabel` is empty (18 entries), pick one named site and fill it; where `captureUrl` is empty (34 entries, including named sites such as Bilibili or Crunchyroll that need a specific page), pick the page. Two guides have no safe public page to capture (crypto-miner, fake-captcha): decide a site or drop them from P1-17.
2. In Chrome (Vivaldi for the Vivaldi guide) with only Sweepr DeepBlock v1.4.1 installed: open the URL with the extension off, screenshot; turn it on, reload the same URL the same day, screenshot. Blur any personal data (LinkedIn, X, Threads, Tumblr, Reddit). Save as WebP at the same size: `website/img/proof/<slug>-off.webp`, `website/img/proof/<slug>-on.webp`.
3. Fill that page's `captured` record: `{"date":"YYYY-MM-DD","browser":"Chrome","browserVersion":"<from chrome://version>","url":"<exact URL>","width":<px>,"height":<px>}`.
4. Run `node scripts/insert-proof-captures.mjs --check`, then `node scripts/insert-proof-captures.mjs` (no Tailwind rebuild needed: no new classes). Commit images, manifest and pages together.
5. Protected pages (1337x, fandom, geeksforgeeks, investing): captures can be taken now, but adding the figure (and renaming the fandom/investing "Verified" captures h2) needs a new CL-notes-winners tribunal ruling, after the Prune-Before-Launch Gate (~24 Dec) with a 14-day CTR baseline. Then set `"protected": false` for that entry.

## 6. Pages likely to change grade

None in this action: no page content changes now. When real captures land, each page gains its first real, dated, site-specific proof (Aesthetic-Usability Effect, Cognitive Bias, Information Scent). Even then most /solutions and guide pages are D or C with many other open issues (FKGL, templated copy, GA4, store slides), so a letter change is unlikely from this alone; regrade per page at that time, conservatively. Reviewer: record `regrades: []` for this commit.
