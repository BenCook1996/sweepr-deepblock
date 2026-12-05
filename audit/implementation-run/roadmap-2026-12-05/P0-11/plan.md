# P0-11 plan: Delete VideoObject schema and 'recorded' notes from the unrecorded video pages

Lane: L5 (`/home/claude/wt/L5`, branch lane/L5). Targets: `website/videos/*.html` (6 files: hub + 5 watch pages) and
`website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html`. Plus 2 test files that currently REQUIRE the fake schema.
Total files to change: 9 (6 video pages, 1 guide, 2 tests).

## 1. Goal and findings closed

No video has been recorded. Every /videos page ships a VideoObject (fake uploadDate 2026-12-03, made-up duration,
contentUrl/embedUrl = the HTML page itself), and every watch page calls its script a "Verbatim Transcript ... recorded by
Benjamin Cook" while an amber box 11 lines higher says the recording is "pending human upload". The YouTube MV3 guide sends
readers to a "Watch ... Walkthrough" that is a still image.

Findings closed (CACHE/pages/<slug>.json):
- `videos`: technicalSeo "Hub VideoObject is wrong in type and content ..." (index.html:52); deleteList item 1; action P0 "Remove hub VideoObject";
  contentIssues "Front-Load Information" (Fail, status only at :180) and "Keep Voice Consistent, Adapt Tone to Context" (third person at :180);
  aiTells videos-AT2 (intro :137), videos-AT3 (:180), videos-AT4 (:179 h2).
- `videos__auto-reject-cookie-banners`, `videos__block-youtube-ads-chrome-mv3`, `videos__tab-ram-tamer-demo`,
  `videos__test-lab-8-of-8-walkthrough`, `videos__total-adblock-cancel-comparison` (all 5):
  technicalSeo "VideoObject JSON-LD describes a video that does not exist ..." (:52); deleteList ":52 VideoObject node" and
  ":157 'Full word-for-word spoken script recorded by Benjamin Cook ...': false"; action P0 "Delete VideoObject and the 'recorded' note";
  aiTells -AT1 (h2 "Video Walkthrough Preview" :141), -AT2 (amber "Recording status" :146), -AT3 ("Verbatim Transcript" / recorded note :156-157);
  contentIssues "Front-Load Information" where listed (block-youtube, test-lab: status box moved under the header);
  uxLawIssues "Mental Model" (h2 half: "Video Walkthrough Preview" over a still). test-lab deleteList ":146 second sentence 'I never publish AI-generated avatars ...' repeated on all 5 pages; say it once on the hub" also closes.
- `guides__how-to-block-youtube-ads-chrome-manifest-v3-2026`: uxLawIssues "Information Scent" (Fail, :178); technicalSeo "Guide links a noindex, prune-gated /videos page as if it were a video"; deleteList "Watch: ... Walkthrough link (:177-179)"; action P0 "Remove the fake video walkthrough link"; aiTells yt-AT3 (final = remove the link).

## 2. Exact changes

### 2a. Remove the VideoObject node: 6 files (`website/videos/*.html`, line 52 in each)
Each file has exactly one `<script type="application/ld+json">` on line 52 with `@graph` = [BreadcrumbList, VideoObject].
I verified `JSON.stringify(JSON.parse(body)) === body` for all 6, so do it with a script (no hand-editing of the long line):

```js
// node, run from the worktree root
const fs = require('fs');
for (const f of fs.readdirSync('website/videos').filter(x => x.endsWith('.html'))) {
  const p = 'website/videos/' + f;
  const html = fs.readFileSync(p, 'utf8');
  const out = html.replace(/(<script type="application\/ld\+json">)(.*?)(<\/script>)/g, (m, a, body, c) => {
    const j = JSON.parse(body);
    if (!Array.isArray(j['@graph'])) return m;
    j['@graph'] = j['@graph'].filter(n => n['@type'] !== 'VideoObject');
    return a + JSON.stringify(j) + c;
  });
  fs.writeFileSync(p, out);
}
```
Result: each line 52 keeps `{"@context":"https://schema.org","@graph":[{"@type":"BreadcrumbList",...}]}` unchanged byte-for-byte; only `,{"@type":"VideoObject",...}` goes.
Do NOT add CollectionPage/ItemList now (that is the post-recording step in the hub audit).

### 2b. Watch pages: 5 files (all except index.html). Template is identical (lines 144-148 md5 match across the 5).

1. Add the status line as the first thing after the header. Find (exactly once per file):
```
    </header>

    <section class="glass-card bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
```
Replace with:
```
    </header>

    <p class="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950 m-0 max-w-prose"><strong>This demo is not recorded yet.</strong> Here is the script I will film.</p>

    <section class="glass-card bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-4 shadow-sm">
```
(If the blank line between `</header>` and `<section` differs, match on `</header>` + the next `<section class="glass-card` line.)

2. Delete the old amber box (3 lines, exactly once per file):
```
      <div class="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm text-amber-950">
        <p class="m-0 max-w-prose"><strong>Recording status:</strong> Benjamin Cook's real screen capture and voice recording for the <em>Sweepr DeepBlock Reviews</em> YouTube playlist is pending human upload. I never publish AI-generated avatars or synthetic voiceovers.</p>
      </div>
```

3. h2 over the still image (AT1 critic final). Find `>Video Walkthrough Preview</h2>` -> `>What the video will show</h2>` (keep the class).

4. Script heading + note (AT3 critic final). Find
`<h2 id="transcriptHeading" class="text-xl font-extrabold text-gray-900">Verbatim Transcript</h2>` -> same tag with text `Script`
(keep `id="transcriptHeading"` and the section's `aria-labelledby`).
Find `<p class="text-sm text-gray-600 max-w-prose">Full word-for-word spoken script recorded by Benjamin Cook for this walkthrough.</p>`
-> `<p class="text-sm text-gray-600 max-w-prose">This is what I'll say on camera. I'll swap in the real transcript after I record.</p>`

Wording note: the action text says "Here is the shot list I will film." I use "script" because the section below is a spoken script
(timestamped lines), and the critic-approved final AT3 renames its heading to "Script". Calling it a shot list would mislabel it.
"One first line" is honoured: the status is now the first thing under the h1/intro, and it is the only status statement on the page.

### 2c. Hub `website/videos/index.html` (besides 2a)
- Line ~137 intro (videos-AT2 final). Find
`I record short browser demos in Chrome and Firefox. I use my own voice and zero AI tools. Pick a clip below to read the full script and test each step.`
-> `I'm filming five short demos in my own Chrome, with my own voice. None are up yet. Each page has the script and the steps, so you can try them now.`
- Line ~179 h2 (videos-AT4 final): `>Playlist &amp; Transcript Policy</h2>` -> `>How these videos are made</h2>`
- Line ~180 (videos-AT3 final): find
`Every watch page has a full word-for-word transcript. Benjamin Cook will upload real screen and voice clips to the <em>Sweepr DeepBlock Reviews</em> playlist soon. Zero AI avatars or fake voices are ever used.`
-> `Each page has the script I'll read. After I record, I'll replace it with the real transcript. No AI voices or avatars.`

### 2d. Guide `website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html` (lines ~177-179)
Delete these 3 lines (exactly once):
```
      <div class="pt-1">
        <a href="/videos/block-youtube-ads-chrome-mv3" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-sm hover:bg-emerald-100 no-underline">Watch: Block YouTube Ads on Chrome MV3 Walkthrough &rarr;</a>
      </div>
```
Nothing else on the guide changes (h1, title, meta, intro, answer box all stay).

### 2e. Tests that currently assert the fake schema exists (must flip, per TR-63/TR-64)
`tests/e2e-seo-master/tier1-seo-master.test.mjs` test T1-16 (~line 822): currently `assert.ok(vo, ... must contain VideoObject JSON-LD)` and requires name/description/thumbnailUrl/uploadDate.
Replace the per-file body with:
```js
      const html = readRepoText(`website/videos/${vf}`);
      const blocks = extractJsonLd(html);
      const flat = blocks.flatMap((b) => (Array.isArray(b['@graph']) ? b['@graph'] : [b]));
      // TR-63/TR-64: no VideoObject until a real media file exists; if one is re-added, contentUrl must be a video file.
      for (const vo of flat.filter((item) => item?.['@type'] === 'VideoObject')) {
        assert.match(String(vo.contentUrl || ''), /\.(mp4|webm|m4v|mov)(\?.*)?$/i, `website/videos/${vf} VideoObject contentUrl must point at a real video file`);
      }
      assert.doesNotMatch(html, /pending human upload|recorded by Benjamin Cook|Verbatim Transcript/i, `website/videos/${vf} must not claim an unrecorded clip was recorded`);
      assert.match(html, /script/i, `website/videos/${vf} must include the script section`);
```
and rename the title to `'T1-16 (P2-2 + P0-11): /videos/* watch pages: no fake VideoObject, honest script status'`. Keep the http block.
Add after the loop:
```js
    assert.doesNotMatch(readRepoText('website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html'), /href="\/videos\//, 'YouTube MV3 guide must not link to an unrecorded /videos page');
```
`tests/e2e-seo-master/tier3-combinations.test.mjs` T3-16 (~line 347): replace `assert.ok(blocks.some((n) => n?.['@type'] === 'VideoObject'));`
with `assert.equal(blocks.some((n) => n?.['@type'] === 'VideoObject' && !/\.(mp4|webm|m4v|mov)(\?.*)?$/i.test(String(n.contentUrl || ''))), false);`
and change "VideoObject JSON-LD without fake AggregateRating" in the title to "no fake VideoObject or AggregateRating". Keep the AggregateRating assertion.

## 3. Guardrails (binding) and what NOT to change
- TR-64: "Remove every VideoObject now. Keep titles and metas as they are while the pages are held; under TR-63 they cannot launch until real videos exist. The tab-ram-tamer rename follows TR-65. Verify: grep -c VideoObject website/videos/*.html returns 0."
  -> Do NOT touch any `<title>`, meta description, og:/twitter: tags, `<h1>` (including hub H1 "Sweepr DeepBlock Video Walkthroughs" and tab-ram-tamer H1), slugs or canonicals. Do not apply TR-65 rename here.
- TR-63: "No VideoObject or /videos sitemap entry until a contentUrl returns a video/* content type." -> do not touch sitemap.xml, IndexNow, or the `noindex, follow` robots meta on any /videos page.
- Prune gate: /videos/* stays noindex and out of the sitemap.
- Protected winners: none of the 7 target files is a protected winner (registry list checked).
- Keep BreadcrumbList JSON-LD, all CTAs/hrefs (?install=1 etc.), images/alt text, badges, transcript body lines (00:00 ... lines), hub cards and their text, analytics.
- Out of scope (note only, do not edit): hub card blurbs that say "Watch me ..." (index.html ~146/167; AT10/AT11), "Watch Cancel Comparison Video" link at website/vs/total-adblock.html:320, /videos links at website/benchmarks.html:374 and website/tools/test-lab.html:359, the transcript body claims (eat gigabytes, near £99, test names). Those belong to other actions.
- House style: new copy has no em-dashes, short sentences, first person; brand "Sweepr DeepBlock" unchanged.

## 4. Tests to run
1. `grep -c VideoObject website/videos/*.html` -> all 0 (TR-64 verify). `grep -rn "pending human upload\|recorded by Benjamin Cook\|Verbatim Transcript\|Recording status" website/` -> no hits.
   `grep -n 'href="/videos/' website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html` -> no hits.
2. JSON-LD still parses on all 6: `node -e` loop parsing each `application/ld+json` block; each @graph = [BreadcrumbList] only.
3. `grep -c "This demo is not recorded yet" website/videos/*.html` -> 1 on each of the 5 watch pages, 0 on index.html.
4. `node --check tests/e2e-seo-master/tier1-seo-master.test.mjs` and `node --check tests/e2e-seo-master/tier3-combinations.test.mjs`.
5. `node scripts/technical-seo-audit.mjs`; `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (T1-16 and T3-16 must pass; compare any other failures against a baseline `git stash` run only if they look related).
7. `git diff --stat` shows exactly 9 files; `git checkout -- data/` before finishing if tests rewrote data/*.json.

## 5. Owner steps
None for this action. (Recording the five demos and re-adding VideoObject with a real contentUrl/uploadDate/duration is P1 work and gated by TR-63; not part of P0-11.)

## 6. Likely grade changes (conservative)
- videos__block-youtube-ads-chrome-mv3 F -> D possible: its F rationale is the recorded/not-recorded contradiction + fake VideoObject; both gone. Remaining: title "(Demo)"/meta "Watch how" (held by TR-64), script word-rate, still image with drawn play button. D at best.
- videos__auto-reject-cookie-banners F -> D possible: same core defect removed; "no leftover tracking cookies" claim remains.
- videos__tab-ram-tamer-demo F -> D possible: core defect removed; "eat gigabytes" unbacked claim remains.
- videos__test-lab-8-of-8-walkthrough: stays F (transcript misdescribes the Test Lab's checks; separate P0 action).
- videos__total-adblock-cancel-comparison: stays F (unsourced competitor price "near £99").
- videos (hub): stays D (meta "Watch 5 real-browser walkthroughs" held by TR-64; play-button thumbnails remain). Resolved labels only.
- guides__how-to-block-youtube-ads-chrome-manifest-v3-2026: stays D (FKGL 12.61, unsourced 330,000 cap / Reddit claim remain). Resolved: Information Scent.
