# P1-11 plan: Add the day-8 line to every guide and /solutions closing CTA

LANE: `/home/claude/wt/L5` (base HEAD 140a0fd, tree clean at planning time). Notes dir: this folder.
Files prepared by the planner in this folder (data/notes, not site code):
- `cta-map.json`: per-file old/new copy for the 55 in-scope pages (built from the critic-approved `aiTells` finals).
- `linkdiff.py` + `baseline-links.json`: TR-32 crawl diff (baseline already saved from the untouched tree).

## 1. Goal and findings closed

Every guide and /solutions page ends with a CTA that either says nothing about what happens when the trial ends (guides: a 36,019-rule spec dump), says "After that, Pro is £1.99..." (6 solutions) or "From day 8 it costs £1.99..." (20 solutions, which reads as if a card is charged; there is no card). The 18 guides also stack a "Next Steps" 3-card block after the CTA and Related cards (about 11 end-of-page choices). The mobile sticky bar says "14-Day Money-Back Guarantee" with no word about the free trial.

Findings closed (labels as used in `pages/<slug>.json`):
- `lifecycle` "Signup/Checkout" day-8 issue (39 pages) and `contentIssues` "Provide Helpful Microcopy at Friction Points" (20 pages): closing CTA does not say what happens on day 8.
- `uxLawIssues` "Hick's Law" / "Choice Overload" on the 18 guides (e.g. guides__how-to-block-youtube-ads-chrome-manifest-v3-2026: "Delete the Next Steps section; it repeats the CTA block"), resolved by TR-32's merge instead of delete.
- `aiTells` closing CTA h2 "Run Clean, Light Manifest V3 Filtering Across 5 Devices" (Swap Test fail) on every in-scope page, guide CTA paragraph "36,019 static declarativeNetRequest rules ..." (Feature-not-outcome), mobile sticky line "14-Day Money-Back Guarantee".

## 2. Scope (count: 55 HTML files + nav.js = 56 files)

In scope: 18 files in `website/guides/` (17 guides + index.html) and 37 files in `website/solutions/` (36 pages + index.html).

EXCLUDED, do not touch at all (protected winners; TR-32 note "Protected winners take only the sentence-level edits already ruled", and TR-118..136 rule only specific sentences, TR-128 explicitly defers the CTA paragraph):
- website/solutions/1337x-torrent-indexer-block-video-ads.html
- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html
- website/solutions/geeksforgeeks-dev-portals-block-video-ads.html
- website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html

## 3. Exact changes

Do this with a small one-off script (in /tmp, not committed) that reads `cta-map.json`. Use exact string replacement and assert each replacement happens exactly once per file; abort on any miss.

### 3a. Closing CTA section (all 55 files)

The section is the only one in each file opening with exactly:
`<section class="glass-card p-6 sm:p-8 bg-white border border-emerald-200 rounded-2xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-5">`
(present once in each of the 55 files). Inside that section only:

1. Opening tag: add `aria-labelledby="nextStepHeading" ` before `class=`:
   `<section aria-labelledby="nextStepHeading" class="glass-card p-6 sm:p-8 ...gap-5">`
   (keeps the e2e assertions T1-11, T3/T4-10 that look for `aria-labelledby="nextStepHeading"` on the YouTube guide and Crunchyroll page true, and is semantically right: this block is now the page's next step. No duplicate id, because 3b deletes the old Next Steps section.)
2. Badge: `text-emerald-800">SWEEPR Deepblock v1.4.1</span>` -> `text-emerald-800">Sweepr DeepBlock v1.4.1</span>` (house brand name; 1 per file).
3. h2: replace the inner text of `<h2 class="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">` (map key `h2_old`, raw HTML, e.g. `Run Clean, Light Manifest V3 Filtering Across 5 Devices`) with map `h2_new`, and add `id="nextStepHeading" ` to that h2 tag:
   `<h2 id="nextStepHeading" class="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">{h2_new}</h2>`
   `h2_new` is the page's own critic-approved final (e.g. YouTube guide "Watch YouTube without ad breaks on up to 5 devices"; uk-news "Open UK news with the cookie pop-up rejected"). guides/index.html uses "Try every Pro feature free for 7 days" (the approved final for the hub CTA on solutions/index; the guides/index final "Test your browser before you install anything" no longer fits once the test lab moves to a text link). None of the `h2_new` strings contain `&` or `<`, so insert them as given (straight quotes are fine in a text node).
4. Paragraph `<p class="text-sm text-gray-600 leading-relaxed">...</p>` (first p in the section):
   - 18 guides (`p_new` present): replace the whole inner HTML (`p_old`) with `p_new`. Pattern: page's approved final ending "Free for 7 days, no card." + one space + the day-8 line:
     `On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year.`
     Example (YouTube guide): "Sweepr DeepBlock deletes YouTube's ad list before the player loads, rejects 160 cookie banner systems and strips 229 link tags. Free for 7 days, no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year."
     guides/index.html: "Free for 7 days, no card. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year."
     Write `£` as the literal character (as the solutions pages already do).
   - 20 solutions (`p_sentence_old` = "From day 8 it costs £1.99 for the first month, then £4.99 a month, or £29.99 a year."): replace that sentence only with `p_sentence_new` (the day-8 line above). Rest of the paragraph (incl. the `/login` "your account page" link) unchanged.
   - 6 solutions (espn, f1, fextralife, github-copilot, imdb, linkedin; `p_sentence_old` = "After that, Pro is £1.99 for the first month, then £4.99 a month, or £29.99 a year."): replace that sentence only with the day-8 line.
   - 11 solutions (`p_unchanged`: anilist, anime-streaming, automotive, bilibili, bing, coinmarketcap, crunchyroll, curseforge, dailymotion, dex, index) already carry exactly the day-8 line: no paragraph change.
   Why this wording and not the action's "blocking pauses": it is the critic-approved sentence already live on 11 sibling pages, it is true to the code (extension/background.js ~:446-452 enables ad rulesets only when `auth.proActive`), and one wording site-wide avoids two versions of the same promise. "From day 8 it costs" is replaced because with no card on file nothing is charged; it hid the real day-8 event (blocking stops).
5. Text-link line (ONLY the 19 files with `merge_next_steps: true`: 17 guides + guides/index.html + solutions/crunchyroll): insert directly after the paragraph from step 4, inside the same `<div class="space-y-2 max-w-2xl">`:
   ```html
        <p data-sweepr-related="1" class="text-sm text-gray-600 leading-relaxed">Not ready yet? <a href="/tools/test-lab" class="text-emerald-700 underline font-semibold">Test your browser for leaks</a>, <a href="/download" class="text-emerald-700 underline font-semibold">read the install steps</a> or <a href="/pricing" class="text-emerald-700 underline font-semibold">compare every plan</a>.</p>
   ```
   (TR-32: "other links kept as text with data-sweepr-related". These are the three Next Steps targets, same hrefs. Do not put `data-sweepr-related` on a `<section>`: scripts/consolidate-and-optimize-gsc.mjs:879 and scripts/gsc-strike-zone-optimizer.mjs:180 regex-match `<section ... data-sweepr-related="1">` and would treat it as the Related grid.)
6. Buttons (exactly 2, TR-32 max 3):
   - `<a href="/download?install=1" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm justify-center no-underline">Start 7-Day Free Trial</a>`
     -> `<a href="/download?install=1" data-cta-browser-label class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm justify-center no-underline">Add to your browser</a>`
   - Secondary: on 54 files `<a href="/pricing" class="btn px-5 py-3 rounded-xl font-bold text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 justify-center no-underline">Compare Pro Plans</a>` -> same tag with text `See plans`. On guides/index.html the secondary is `<a href="/tools/test-lab" class="btn ...">Run Test Lab</a>`: change href to `/pricing` and text to `See plans` (test lab stays reachable via the step-5 text link and the footer).
   Keep `?install=1` (funnel param, rule 5) and the btn classes (nav.js rewrites `a[href="/download?install=1"]` per browser; analytics `extension_install_started` / `cta_click` keep firing; only the `cta_text` value changes).

### 3b. Delete the old Next Steps section (19 files)

Remove the whole block from `<section aria-labelledby="nextStepHeading" class="mt-10 pt-8 border-t border-gray-200 space-y-4">` through its closing `</section>` (contains `<h2 id="nextStepHeading" ...>Next Steps</h2>` and the 3 cards to /tools/test-lab, /download, /pricing). Identical content in all 18 guides files and solutions/crunchyroll (indentation may differ: match with a regex `\s*<section aria-labelledby="nextStepHeading" class="mt-10[^"]*">[\s\S]*?</section>` and assert exactly 1 match, and assert it contains `>Next Steps</h2>`). Run this BEFORE step 3a-1 adds the new aria-labelledby, or anchor on `class="mt-10` so the new CTA section is never matched. After the edit each of the 55 files must contain exactly one `id="nextStepHeading"`.

### 3c. Mobile sticky reassurance line (all 55 in-scope files; each has it once)

`<div class="text-[11px] font-semibold text-emerald-700 truncate">14-Day Money-Back Guarantee</div>`
-> `<div class="text-[11px] font-semibold text-emerald-700 leading-tight">Free for 7 days. 14-day refund on paid plans.</div>`
Wording is the action's exact fix (it keeps the true refund fact and adds the trial). `truncate` is swapped for `leading-tight` because the new line is ~45 chars at 11px beside a 44px-tall button on a 390px screen and would otherwise be cut with an ellipsis; it may wrap to 2 lines, which the bar (py-2.5, items-center) handles. The action names /solutions; the guides use the same bar and the action title covers guides, so apply to both for one consistent promise. Do not touch the sticky bar on any other template (setup, vs, home etc.).

### 3d. nav.js: browser-named primary label (1 file)

In `website/nav.js`, directly after the line `const detectedPlatform = isBot ? 'bot' : ...;` (~:397), add:
```js
    const ctaBrowserName = (isBot || isIos) ? '' : isAndroid ? (/firefox\//.test(ua) ? 'Firefox' : '') : isFirefox ? 'Firefox' : /edg\//.test(ua) ? 'Edge' : /opr\//.test(ua) ? 'Opera' : (navigator.brave ? 'Brave' : (/chrome\/|chromium\//.test(ua) ? 'Chrome' : ''));
    if (ctaBrowserName) {
      document.querySelectorAll('[data-cta-browser-label]').forEach((el) => {
        el.textContent = 'Add to ' + ctaBrowserName;
      });
    }
```
Only live browsers are named (Chrome, Edge, Brave, Opera, Firefox desktop + Android). iOS/Safari, Android non-Firefox, bots and unknown UAs keep the static "Add to your browser" (Safari is in review, not live: never print "Add to Safari"). Do not change the href logic or the `?v=20261122` cache param on pages. Run `node --check website/nav.js`.

## 4. Guardrails (quote) and do-not-change list

- TR-32: "Merge Next Steps into the CTA block instead of deleting it: at most 3 buttons, other links kept as text with data-sweepr-related. Verify by crawl diff that each guide's internal links to /pricing, /download and /benchmarks stay the same or increase. With links preserved, the edit can ship before the gate."
- Action: "Protected winners take only the sentence-level edits already ruled." -> the 4 protected solutions pages are untouched.
- Do not change any <title>, h1, meta description, canonical, JSON-LD, slug, robots, hreflang, sitemap.xml or IndexNow. Do not touch the "Related Verified Guides & Solutions" section, the footer, the header nav, or held routes.
- Keep `?install=1`, analytics event names, `/login` rel="nofollow" link in solutions paragraphs.
- Copy: no em-dashes, no hype; brand "Sweepr DeepBlock". No new facts: every figure (£1.99, £4.99, £29.99, 7 days, 14-day refund, 5 devices) is canonical (BRIEF.md).
- Do not edit tests or the generator scripts (scripts/lib/holographic-shell.mjs still emits the old labels for future builds; out of scope, see owner note).

## 5. Tests

1. `node --check website/nav.js`
2. `python3 /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-11/linkdiff.py /home/claude/wt/L5` -> must print `decreases 0` (expected: counts unchanged on 19 merged files, +0 elsewhere; guides/index gains +1 /pricing).
3. Targeted grep/node checks (all must hold):
   - `grep -L "On day 8 the Pro features, blocking included, stop unless you pick a plan" website/guides/*.html website/solutions/*.html` lists ONLY the 4 protected files.
   - `grep -c 'id="nextStepHeading"'` = 1 in each of the 55 files; `grep -l ">Next Steps</h2>"` in guides/solutions lists only investing-tradingview (protected).
   - `grep -l "From day 8 it costs\|After that, Pro is\|Run Clean, Light Manifest V3\|Compare Pro Plans\|SWEEPR Deepblock v1.4.1\|14-Day Money-Back Guarantee" website/guides/*.html website/solutions/*.html` lists only protected files.
   - Per file in the closing section: exactly 2 `class="btn` anchors; `data-sweepr-related="1"` paragraph present in the 19 merged files.
   - `git -C /home/claude/wt/L5 diff --stat` shows 56 files; none of the 4 protected files; no change outside `website/guides`, `website/solutions`, `website/nav.js`.
   - No em-dash introduced: `git diff | grep '^+' | grep -c '—'` = 0.
   - Heading check: run `analyzeHeadings` from tests/e2e-seo-master/lib/master-harness.mjs over the 55 files; 0 skips.
4. `node scripts/technical-seo-audit.mjs` (no new failures vs baseline; take the baseline in a throwaway worktree `git -C /home/claude/wt/L5 worktree add /tmp/base-P1-11 HEAD`, never git stash).
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template + nav.js change; T1-11 and T4-10 assert `aria-labelledby="nextStepHeading"` on the YouTube guide and Crunchyroll page, which step 3a keeps true).
7. Afterwards discard side effects: `git -C /home/claude/wt/L5 checkout -- data/ && rm -rf /home/claude/wt/L5/extension/_metadata`.

## 6. Owner steps

None blocking. Optional follow-ups for the owner:
- The 4 protected winners keep their old CTA ("Every Pro feature is free for 7 days ... After that, Pro is ...", no day-8 line). Revisit after the Prune-Before-Launch Gate (~24 Dec) with a 14-day GSC baseline, per TR-118/TR-128/TR-131.
- scripts/lib/holographic-shell.mjs:700-760 and the build-* scripts still default to "Start 7-Day Free Trial" / "Compare Pro Plans" / "14-Day Money-Back Guarantee"; if these pages are ever regenerated, the generator needs the same change (separate action).

## 7. Grade outlook (conservative)

No letter-grade change expected. Guides are mostly C and solutions mostly D on many unrelated issues (proof, FKGL, false-feature claims, responsive). Resolved labels to record (grade unchanged): on all 55 pages the Signup/Checkout lifecycle day-8 issue and, where listed, "Provide Helpful Microcopy at Friction Points"; on the 18 guides files "Hick's Law"/"Choice Overload" (Next Steps duplication); closing CTA h2 Swap Test aiTell. Reviewer should regrade only if a page's remaining issues truly justify it.
