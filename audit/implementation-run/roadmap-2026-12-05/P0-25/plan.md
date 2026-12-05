# P0-25 plan: Stop the Test Lab results page inventing an A grade and 100 score

Lane worktree: `/home/claude/wt/L4` (branch lane/L4). All paths below are relative to it.

## Goal and findings closed

The results page `/test-lab/results/:slug` makes up a perfect result. Any slug without `grade-x` / `score-n` renders "Grade A, 100/100", and `?ads=&dns=&fp=` set the bars. The Test Lab page itself shows "0 / 100" in green before any check runs, and its share card loads with `score=100&blocked=8&ref=verified` before the test has run.

Findings closed:
- `ssr__test-lab-results` (grade F):
  - uxLawIssues **Cognitive Bias** (Fail): "server.js:3314-3321: grade defaults to A and score to 100 when the slug has no grade/score; vectors default to score".
  - privacyPricing: **"Verified" and "audited" language on a page any visitor can mint with any score** (server.js:3329, 3351).
  - contentIssues **Front-Load Information** (Needs Work): lead with checks passed, not a letter grade with no scale.
  - aiTells AT1, AT2, AT3, AT4, AT5, AT6 (use the critic finals, quoted below).
  - deleteList items 1 and 2 (default A/100 branch; ?ads/?dns/?fp overrides).
  - action "Kill the fabricated defaults" (P0).
- `tools__test-lab` (grade F):
  - uxLawIssues **Visibility of System Status** (Needs Work): "Initial state shows '0 / 100' and '0 / 8' in green boxes before any check runs (test-lab.html:208); share badge shows score=100 before the test runs (test-lab.html:341)".
  - lifecycle (Expansion/Advocacy) is only partly helped: the share card no longer shows 100 by default. The card still reflects a test that P1-24 must rebuild, so do NOT mark that issue resolved.

Tribunal guardrails cited by the action (binding, quoted):
- TR-141: "Existing /test-lab?ref= URLs keep resolving and crediting ?ref=. Event name test_lab_referral_shared (test-lab.html:699) unchanged. Stored /test-lab/results/<id> pages are noindex and absent from sitemap.xml. Server must stop defaulting a missing grade to A and score to 100 (server.js:3314-3321). Verify: a results URL with forged ?ads= params shows no score."
- TR-142: "Pass the existing param name ref with its code unchanged; no new param name."
- TR-154: "Create the code on share click; if /api/referral/create fails, still fire test_lab_referral_shared and share a /test-lab link without ?ref= rather than block. Keep the event name."

## Exact changes

### 1. `server.js`: results route (currently ~3312-3379)

Locate by content: the block starting `// Shareable Interactive Diagnostic Scorecard (/test-lab/results/:slug)` and ending with `return sendHtml(res, 200, shareHtml);\n    }` (just before `// Unique Per-Page OpenGraph PNG Endpoint`). Replace the WHOLE block (comment line through the closing `}` of the `if`) with:

```js
    // Shared Test Lab result (/test-lab/results/:slug). No results are stored, so this
    // page only repeats what the link says. It never invents a grade or score (P0-25, TR-141).
    if ((req.method === 'GET' || req.method === 'HEAD') && /^\/test-lab\/results\/[a-z0-9-]+$/i.test(pathname)) {
      const slug = pathname.split('/').pop() || '';
      const gradeMatch = /grade-([a-f])/i.exec(slug);
      const scoreMatch = /score-(\d{1,3})/i.exec(slug);
      const rawRef = String(parsedUrl.searchParams.get('ref') || '').trim();
      const safeRef = /^[A-Za-z0-9_-]{1,32}$/.test(rawRef) ? rawRef : '';
      const runTestHref = safeRef ? `/tools/test-lab?ref=${encodeURIComponent(safeRef)}` : '/tools/test-lab';
      const rawScore = scoreMatch ? parseInt(scoreMatch[1], 10) : NaN;
      const passed = Number.isFinite(rawScore) ? Math.round((rawScore * 8) / 100) : NaN;
      // The Test Lab score is always Math.round(passed / 8 * 100), so any other number is not a real result.
      const isCompleteResult =
        Boolean(gradeMatch) &&
        Number.isFinite(rawScore) &&
        rawScore >= 0 &&
        rawScore <= 100 &&
        passed >= 0 &&
        passed <= 8 &&
        Math.round((passed / 8) * 100) === rawScore;
      if (!isCompleteResult) {
        const incompleteHtml = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>This result link is incomplete | Sweepr DeepBlock</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
</head>
<body class="bg-slate-950 text-white min-h-screen flex items-center justify-center p-6 font-sans antialiased">
  <main class="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl space-y-6">
    <h1 class="text-2xl sm:text-3xl font-black">This result link is incomplete.</h1>
    <p class="text-slate-300 text-sm leading-relaxed">It does not say how many checks passed, so there is no result to show. The test takes a few seconds on your own browser.</p>
    <a href="${runTestHref}" class="inline-block py-3.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm no-underline">Run the test yourself →</a>
  </main>
</body>
</html>`;
        return sendHtml(res, 404, incompleteHtml);
      }
      const shareTitle = `My adblock test result: ${passed} of 8 checks | Sweepr DeepBlock`;
      const shareHtml = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${shareTitle}</title>
  <meta name="description" content="A shared Sweepr DeepBlock adblock test result: ${passed} of 8 checks. Run the test on your own browser.">
  <meta name="robots" content="noindex, nofollow">
  <link rel="canonical" href="https://sweeprdeepblock.com/tools/test-lab">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${shareTitle}">
  <meta property="og:description" content="Run the same 8 checks on your browser. It takes a few seconds.">
  <meta property="og:url" content="${PUBLIC_URL}${pathname}">
  <meta property="og:image" content="${PUBLIC_URL}/og-image.png">
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
</head>
<body class="bg-slate-950 text-white min-h-screen flex items-center justify-center p-6 font-sans antialiased">
  <main class="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl space-y-6">
    <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
      Adblock test result
    </div>
    <h1 class="text-2xl sm:text-3xl font-black">${passed} of 8 checks passed</h1>
    <p class="text-slate-300 text-sm leading-relaxed">
      Shared result from the Sweepr DeepBlock adblock test. Its 8 checks cover ad-script detection, bait ad boxes and anti-adblock walls. Two of them need Sweepr DeepBlock installed.
    </p>
    <p class="text-slate-400 text-xs leading-relaxed">
      I do not store results, so this page shows what the link says. Run the test to see your own.
    </p>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
      <a href="${runTestHref}" class="py-3.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm no-underline">
        Run your own free test →
      </a>
      <a href="/download" class="py-3.5 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 no-underline">
        Get Sweepr DeepBlock
      </a>
    </div>
  </main>
</body>
</html>`;
      return sendHtml(res, 200, shareHtml);
    }
```

Notes for the executor:
- `grade` is still required in the slug (the action says "if grade or score is missing return 404") but is no longer displayed: the audit says lead with checks passed, "not a letter grade with no defined scale". The letter is not used anywhere else.
- The `?ads`, `?dns`, `?fp` params and the three bars (Ad & Video Script Defense / Cookie Banner Auto-Rejector / URL Tracker Parameter Stripper) are deleted (AT5 final: "Delete bars for checks the test does not run"; TR-141 "a results URL with forged ?ads= params shows no score").
- `badgeColor` is deleted (no longer used). Check with grep that no other code references `adsVec`, `dnsVec`, `fpVec`, `badgeColor` in this block.
- `safeRef` is regex-limited before interpolation, so no escaping issue; `passed` is an integer 0-8.
- `sendHtml` adds `X-Robots-Tag: noindex, nofollow` automatically because both documents carry `<meta name="robots" content="noindex...">` (server.js `sendHtml`, `isNoIndexDoc`). Do not add the route to any sitemap.
- No em-dashes in the new copy ("→" is an arrow, as already used on the page).

### 2. `server.js`: share card SVG (`/api/test-lab/share-card.svg`, currently ~4494-4534)

It currently defaults a missing `score` to 100, `blocked` to 8 and `ref` to `verified`, and the top label says "VERIFIED MV3 TEST LAB". Replace the four lines from
`const score = Math.max(0, Math.min(100, Number(parsedUrl.searchParams.get('score') || 100)));`
through
`const ref = String(parsedUrl.searchParams.get('ref') || 'verified').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 18);`
with:

```js
    const scoreParam = parsedUrl.searchParams.get('score');
    const blockedParam = parsedUrl.searchParams.get('blocked');
    const hasResult =
      scoreParam !== null && scoreParam !== '' && Number.isFinite(Number(scoreParam)) &&
      blockedParam !== null && blockedParam !== '' && Number.isFinite(Number(blockedParam));
    const score = hasResult ? Math.round(Math.max(0, Math.min(100, Number(scoreParam)))) : null;
    const blocked = hasResult ? Math.round(Math.max(0, Math.min(8, Number(blockedParam)))) : null;
    const hasRamParam = parsedUrl.searchParams.has('ram');
    const ram = hasRamParam ? Math.max(10, Math.min(4000, Number(parsedUrl.searchParams.get('ram') || 0))) : 0;
    const ref = String(parsedUrl.searchParams.get('ref') || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 18);
    const cardTestUrl = ref ? `sweeprdeepblock.com/tools/test-lab?ref=${ref}` : 'sweeprdeepblock.com/tools/test-lab';
```

(Keep the existing `hasRamParam` / `ram` lines; they are repeated above only so the block reads in order. Do not duplicate them.)

Then inside the SVG template:
- `SWEEPR DEEPBLOCK v${BUNDLED_MANIFEST_VERSION} • VERIFIED MV3 TEST LAB` -> `SWEEPR DEEPBLOCK v${BUNDLED_MANIFEST_VERSION} • ADBLOCK TEST LAB`
- `>Browser Protection Score: ${score}/100</text>` -> `>${hasResult ? `Adblock test: ${blocked} of 8 checks passed` : 'Free adblock test: 8 checks'}</text>`
- `>${blocked}/8 Ad &amp; Tracker Vectors Blocked • MV3 DNR Engine • Cookie &amp; URL Stripper</text>` -> `>${hasResult ? `Test score ${score}/100. Checks 1 and 7 need Sweepr DeepBlock.` : 'Run it on your browser to see your result.'}</text>`
- `>MV3 EVASION CHECKS</text>` -> `>CHECKS PASSED</text>`
- `>${blocked}/8 PASS</text>` -> `>${hasResult ? `${blocked}/8` : '-/8'}</text>`
- `Test your browser in 5 seconds: sweeprdeepblock.com/tools/test-lab?ref=${ref}` -> `Test your browser: ${cardTestUrl}`

Keep the `DNR RULESETS` / `5 ACTIVE` box, the RAM branch, the DEVICE COVERAGE box, headers, and the `/tools/test-lab` text (tests T1-05, T2-13, T3-07, T4-05 assert `5 ACTIVE`, `/tools/test-lab`, `420 MB`, `RAM RECLAIMED`, no `<script>`).

### 3. `server.js`: referral create response (currently ~4112)

`svgBadgeUrl: \`https://sweeprdeepblock.com/api/test-lab/share-card.svg?score=100&blocked=8&ref=${code}\``
->
`svgBadgeUrl: \`https://sweeprdeepblock.com/api/test-lab/share-card.svg?ref=${code}\``

(No client reads `svgBadgeUrl`; it is API output that advertised a perfect score.) Keep `testLabChallenge` and `downloadInvite` unchanged (TR-141/TR-142).

### 4. `website/tools/test-lab.html`: score boxes before any check runs (~206-214)

Replace:
```html
        <div class="text-center px-5 py-3 rounded-2xl bg-emerald-50 border border-emerald-200">
          <div class="text-2xl font-black text-emerald-700 tabular-nums" id="scorePercentBadge">0 / 100</div>
          <div class="text-[11px] font-bold text-emerald-800 uppercase">Test Score</div>
        </div>
        <div class="text-center px-5 py-3 rounded-2xl bg-emerald-50 border border-emerald-200">
          <div class="text-2xl font-black text-emerald-700 tabular-nums" id="passCount">0 / 8</div>
          <div class="text-[11px] font-bold text-emerald-800 uppercase">Checks Passed</div>
        </div>
```
with:
```html
        <div id="scorePercentBox" class="text-center px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="text-2xl font-black text-gray-900 tabular-nums" id="scorePercentBadge" aria-label="Not run yet">-</div>
          <div class="text-[11px] font-bold text-gray-600 uppercase">Test Score</div>
        </div>
        <div id="passCountBox" class="text-center px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="text-2xl font-black text-gray-900 tabular-nums" id="passCount" aria-label="Not run yet">-</div>
          <div class="text-[11px] font-bold text-gray-600 uppercase">Checks Passed</div>
        </div>
```

### 5. `website/tools/test-lab.html`: colour the boxes only after results (~624-628)

Replace:
```js
      document.getElementById('passCount').textContent = `${passedTotal} / ${results.length}`;
      const scoreBadgeEl = document.getElementById('scorePercentBadge');
      if (scoreBadgeEl) scoreBadgeEl.textContent = `${pctScore} / 100`;
```
with:
```js
      const passCountEl = document.getElementById('passCount');
      passCountEl.textContent = `${passedTotal} / ${results.length}`;
      passCountEl.removeAttribute('aria-label');
      const scoreBadgeEl = document.getElementById('scorePercentBadge');
      if (scoreBadgeEl) {
        scoreBadgeEl.textContent = `${pctScore} / 100`;
        scoreBadgeEl.removeAttribute('aria-label');
      }
      const allPassed = passedTotal === results.length;
      ['scorePercentBox', 'passCountBox'].forEach((boxId) => {
        const box = document.getElementById(boxId);
        if (box) box.className = `text-center px-5 py-3 rounded-2xl border ${allPassed ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`;
      });
      [scoreBadgeEl, passCountEl].forEach((el) => {
        if (el) el.className = `text-2xl font-black tabular-nums ${allPassed ? 'text-emerald-700' : 'text-amber-800'}`;
      });
```
(Tier 5 test 5x at tests/e2e-tier5-adversarial.test.mjs:486 expects the settled badge to match `^\d+\s*\/\s*100$`: still true.)

### 6. `website/tools/test-lab.html`: share card image before the test (~341)

Replace:
```html
          <img id="liveShareCardBadgeImg" src="/api/test-lab/share-card.svg?score=100&amp;blocked=8&amp;ref=verified" alt="SWEEPR Deepblock Live Test Lab Scorecard Badge" width="600" height="315" class="w-full rounded-2xl border border-emerald-200 shadow-sm" loading="lazy" />
```
with:
```html
          <img id="liveShareCardBadgeImg" src="/api/test-lab/share-card.svg" alt="Sweepr DeepBlock adblock test share card. It shows your result once the 8 checks finish." width="600" height="315" class="w-full rounded-2xl border border-emerald-200 shadow-sm" loading="lazy" />
```
(The no-param card now reads "Free adblock test: 8 checks" and "-/8", see change 2.)

### 7. `website/tools/test-lab.html`: referral code on share click, honest fallback (~338 and ~670-713; TR-154)

7a. Hint text (~338):
`Generating your anonymous zero-email challenge link...`
->
`Your link is made when you click Copy. No email needed.`

7b. Replace the block from the line `// Initialize Zero-Email Viral Scorecard & Referral Link` through the end of the `copyEmbedBtn` handler block (the `}` that closes `if (copyEmbedBtn) { ... }`, just before `const urlParams = new URLSearchParams(window.location.search || '');`) with the code below. Keep the outer `try {` that currently follows the comment, i.e. the replacement starts with the comment and `try {` and ends just before `const urlParams`; everything from `const urlParams` onwards (incoming ?ref= claim card) stays unchanged inside the same try.

```js
      // Share card and referral link. The referral code is made only when the visitor clicks Copy (TR-154).
      try {
        const badgeImg = document.getElementById('liveShareCardBadgeImg');
        if (badgeImg) {
          badgeImg.src = `/api/test-lab/share-card.svg?score=${pctScore}&blocked=${passedTotal}`;
        }
        let refCodePromise = null;
        const ensureRefCode = () => {
          if (!refCodePromise) {
            refCodePromise = (async () => {
              let deviceSeed = localStorage.getItem('sweepr_db_device_id');
              if (!deviceSeed) {
                deviceSeed = 'web_db_' + (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '').slice(0, 16) : String(Date.now()));
                localStorage.setItem('sweepr_db_device_id', deviceSeed);
              }
              const refRes = await fetch('/api/referral/create', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ deviceId: deviceSeed, licenseKey: localStorage.getItem('sweepr_license_key') || '' })
              }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
              const code = (refRes && typeof refRes.code === 'string' && refRes.code) || '';
              if (!code) refCodePromise = null; // allow a retry on the next click
              return code;
            })().catch(() => {
              refCodePromise = null;
              return '';
            });
          }
          return refCodePromise;
        };
        const hintEl = document.getElementById('referralStatusHint');
        const copyBtn = document.getElementById('copyReferralChallengeBtn');
        if (copyBtn) {
          copyBtn.onclick = async () => {
            const refCode = await ensureRefCode();
            const challengeUrl = refCode
              ? `${window.location.origin}/test-lab?ref=${encodeURIComponent(refCode)}`
              : `${window.location.origin}/test-lab`;
            navigator.clipboard.writeText(challengeUrl).catch(() => {});
            copyBtn.textContent = refCode ? `✓ Copied your link (${refCode})` : '✓ Copied the test link';
            if (hintEl) {
              hintEl.textContent = refCode
                ? `Your link: ${challengeUrl}`
                : `Your link: ${challengeUrl} (I could not make a referral code just now, so this link has no reward.)`;
            }
            if (typeof window.sweeprTrackEvent === 'function') {
              window.sweeprTrackEvent('test_lab_referral_shared', { code: refCode, score: pctScore });
            }
          };
        }
        const copyEmbedBtn = document.getElementById('copyEmbedBadgeBtn');
        if (copyEmbedBtn) {
          copyEmbedBtn.onclick = async () => {
            const refCode = await ensureRefCode();
            const refQuery = refCode ? `&ref=${encodeURIComponent(refCode)}` : '';
            const badgeSvgUrl = `https://sweeprdeepblock.com/api/test-lab/share-card.svg?score=${pctScore}&blocked=${passedTotal}${refQuery}`;
            const mdSnippet = `[![My adblock test result: ${passedTotal} of 8 checks](${badgeSvgUrl})](https://sweeprdeepblock.com/tools/test-lab)`;
            navigator.clipboard.writeText(mdSnippet).catch(() => {});
            copyEmbedBtn.textContent = `✓ Copied badge (${passedTotal} of 8 checks)`;
            if (typeof window.sweeprTrackEvent === 'function') {
              window.sweeprTrackEvent('test_lab_embed_badge_copied', { code: refCode, score: pctScore });
            }
          };
        }
```

Why the challenge URL is built on the client rather than read from `refRes.shareUrls.testLabChallenge`: the server value is `https://sweeprdeepblock.com/tools/test-lab?ref=<code>`, which points local/staging copies at production. Using `${window.location.origin}/test-lab?ref=` keeps the exact URL shape the page already used as its fallback (`/test-lab?ref=`, 301 to `/tools/test-lab` with the query kept: confirm with the redirect test below). If the executor finds the 301 drops the query string, use `/tools/test-lab?ref=` instead and note it.

Behaviour kept: event names `test_lab_referral_shared` and `test_lab_embed_badge_copied` and their payload keys (`code`, `score`) are unchanged; the param name stays `ref`; existing `/test-lab?ref=` links are untouched (the incoming-ref claim card code below is unchanged). Behaviour changed (TR-154): no POST to `/api/referral/create` and no `sweepr_db_device_id` write until a Copy click; on failure the event still fires (with `code: ''`) and the copied link has no `?ref=` (the old fallback shared `?ref=verified`, a fake code).

## Guardrails and what NOT to change

- Do not touch the `/test-lab` -> `/tools/test-lab` 301, the `/api/referral/*` claim/redeem routes, or the incoming `?ref=` claim card in test-lab.html (TR-141, TR-142).
- Keep event names `test_lab_referral_shared`, `test_lab_embed_badge_copied`, `test_lab_benchmark_completed` and their keys.
- Results pages stay `noindex, nofollow` with canonical `/tools/test-lab`; add nothing to sitemap.xml or IndexNow.
- Do not change the Test Lab `<title>`, `<h1>`, meta descriptions, hero lede or the 8 checks (P1-24 rebuilds the checks; the "0 to 100" title/meta copy is a separate aiTell, AT1, not in this action).
- Do not convert the results page to the light site layout (separate Voice/Tone issue, not in this action).
- `/tools/test-lab` is not a protected ranking winner; still leave slug/title/h1 as they are.
- Do not commit `data/*.json` side effects.

## Existing tests that must be updated (they assert the old fake default)

a. `tests/e2e-seo-master/tier2-boundaries.test.mjs` T2-25 (~483-496): it requests `/test-lab/results/demo-slug` and expects 200. Change to:
```js
    const ssr = await httpRequest(httpTarget.baseUrl, '/test-lab/results/grade-b-score-75');
    assert.equal(ssr.status, 200);
    assert.equal(extractCanonical(ssr.bodyText), `${CANONICAL_ORIGIN}/tools/test-lab`);
    assert.match(ssr.bodyText, /6 of 8 checks passed/);

    const forged = await httpRequest(httpTarget.baseUrl, '/test-lab/results/grade-b-score-75?ads=100&dns=100&fp=100');
    assert.doesNotMatch(forged.bodyText, /100%/);

    const incomplete = await httpRequest(httpTarget.baseUrl, '/test-lab/results/demo-slug');
    assert.equal(incomplete.status, 404);
    assert.match(incomplete.bodyText, /This result link is incomplete/);
    assert.doesNotMatch(incomplete.bodyText, /Grade A|100\/100/);
```
Also update the test title string: replace `& /test-lab/results/demo-slug` with `& /test-lab/results (complete 200, incomplete 404)`.

b. `tests/e2e-tier5-adversarial.test.mjs` 5A.3 (~1207-1215): it expects 200 for `/test-lab/results/t5-sample-token`. Change that path in the list to `/test-lab/results/grade-c-score-50` (still 200 + noindex), and add after the loop:
```js
    const incomplete = await fetchWithRetry(`${server.baseUrl}/test-lab/results/t5-sample-token`, { redirect: 'manual' });
    await incomplete.body?.cancel().catch(() => {});
    assert.equal(incomplete.status, 404);
    assert.ok(/noindex/i.test(incomplete.headers.get('x-robots-tag') || ''), 'incomplete result link must stay noindex');
```

## Tests to run

1. `node --check server.js`
2. Extract and syntax-check the inline script of test-lab.html, e.g.
   `node -e "const s=require('fs').readFileSync('website/tools/test-lab.html','utf8');const m=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n;\n');new Function(m);console.log('ok')"`
   (wrap in `(async()=>{...})` if `await` at top level trips it; the code above only awaits inside async functions).
3. Targeted HTTP checks against a local server started from the worktree (e.g. `PORT=3499 node server.js &`, then curl):
   - `/test-lab/results/demo-slug` -> 404, body contains "This result link is incomplete", header `X-Robots-Tag: noindex, nofollow`, no "Grade A", no "100/100".
   - `/test-lab/results/grade-a` (no score) -> 404; `/test-lab/results/score-100` (no grade) -> 404; `/test-lab/results/grade-a-score-99` (impossible score) -> 404.
   - `/test-lab/results/grade-b-score-75` -> 200, contains "6 of 8 checks passed", `noindex`, canonical `/tools/test-lab`, no "Verified", no "audited", no "Grade".
   - `/test-lab/results/grade-b-score-75?ads=100&dns=3&fp=7` -> no "%" bar values, no "Cookie Banner Auto-Rejector".
   - `/test-lab/results/grade-b-score-75?ref=u_abcd1234` -> CTA href `/tools/test-lab?ref=u_abcd1234`; `?ref=<script>` -> CTA href `/tools/test-lab`.
   - `/api/test-lab/share-card.svg` -> 200, contains "5 ACTIVE", "/tools/test-lab", "-/8", no "100/100", no "VERIFIED", no "ref=verified".
   - `/api/test-lab/share-card.svg?score=75&blocked=6&ref=u_abcd1234` -> contains "6 of 8 checks passed", "75/100", "?ref=u_abcd1234".
   - `/test-lab?ref=u_abcd1234` -> 301; note whether Location keeps `?ref=` (decides change 7 URL, see note).
   - `grep -n "test-lab/results" website/sitemap*.xml sitemap*.xml` -> no matches.
4. `grep -rn "score=100&amp;blocked=8\|ref=verified\|'verified'" website/tools/test-lab.html server.js` -> no matches in the changed areas.
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 and Safari packaging, Windows only).
6. `node scripts/technical-seo-audit.mjs`
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server route change; covers T1-05, T2-13, T2-25, T3-07, T4-05).
8. `node --test tests/e2e-tier5-adversarial.test.mjs --test-name-pattern="5A.3"` if the file runs locally; otherwise report it as not run.
9. After tests: `git -C /home/claude/wt/L4 checkout -- data/ && rm -rf /home/claude/wt/L4/extension/_metadata`.

## Owner steps

None required for this action. Follow-ups that are NOT part of P0-25 (leave for their own actions): stored results at `/test-lab/results/<id>` and pointing Share at them (TR-141 proposal; this action makes the route honest instead), the light layout for the results page, and the Test Lab rebuild (P1-24).

## Pages likely to change grade (conservative)

- `ssr__test-lab-results` (F): the fabricated A/100 default, forged bars and "verified/audited" copy are gone, AT1-AT6 finals applied, Front-Load fixed. Remaining: the dark off-brand layout (Voice/Tone Fail), the page still repeats an unverifiable number from the URL (no stored results), and nothing links to it. Plausible move F -> D; the reviewer should decide, and keep F if they judge the unverifiable URL score still credibility-harming.
- `tools__test-lab` (F): stays F. Resolved: "Visibility of System Status" (0 / 100 green boxes and score=100 share card before the test). The rigged checks (P1-24) keep it at F.
