# P1-10 plan: Put the answer first on guides by moving the status card

Lane: L6, worktree `/home/claude/wt/L6`. Planner did not edit code (dry-run was done on a copy in /tmp only).

## Goal and findings closed

On all 18 files in `website/guides/`, `#glueStatusCard` is the first element in `<main>` (line 162), above the breadcrumb and h1. At 390px it pushes the h1 down to y=387 and the answer box down to y=659-793. Move the card to directly after the answer box (on the hub, which has no answer box, directly after `</header>`), and cut its paragraph so only the date line and the "v1.4.1 Live" pill remain.

Findings closed (slug: label):
- 17 guide pages (`guides__how-to-*`, `guides__strip-utm-fbclid-gclid-tracking-links`):
  - contentIssue **Front-Load Information** (Fail): "#glueStatusCard sits above the breadcrumb and h1 ... the direct answer box is at :181".
  - responsive (mobile): "Page is NNNNpx tall at 390px and the answer box starts below the first screen because the status card is first."
  - deleteList: "Status card sentence \"Tested against live ad scripts, cookie pop-ups, and tab memory limits...\" (:167): generic, pushes the h1 down; keep only the date line."
  - Card half of the per-page action "Put the answer first" ("move #glueStatusCard (line 162) below it as a one-line date"). The other half of that action (moving the answer box above the intro paragraph) is NOT in this roadmap action's fix and is not done here.
- guides (hub, `website/guides/index.html`): contentIssue **Front-Load Information** (Needs Work), card part only. The page audit asked for "page end"; TR-31 overrules that ("not to the bottom of <main>"), so on the hub the card goes directly after `</header>`. The "cut the intro to AT1" part is not in scope.

NOT closed: technicalSeo "TechArticle dateModified is 2026-11-23 but the visible card says Last verified 4 Dec 2026" (TR-36). See Guardrails.

## Interpretation of "cut its second sentence"
The card reads: line 1 `Last verified 4 Dec 2026 (v1.4.1 release tests)` + pill; then one `<p>`: "Tested against live ad scripts, cookie pop-ups, and tab memory limits. Run the 8-point adblock test lab in 30 seconds." Every page audit's deleteList quotes that `<p>` as one item ("Tested against live ad scripts, cookie pop-ups, and tab memory limits...") and says "keep only the date line"; the per-page action says "as a one-line date". So the whole `<p>` goes. Reasons this is safe: the "Tested against ... tab memory limits" claim is generic and not backed per guide (Competitor Swap Test fail; on e.g. the Twitch or Reddit guide no tab-memory test exists), and `/tools/test-lab` is still linked 3 to 5 times on every guide after the cut (nav, mobile drawer, footer/next steps), which keeps tier1 T1-11's `/tools/test-lab` assertion green (verified on the dry-run copy: counts 3 3 3 3 3 4 3 4 5 4 3 3 3 3 3 3 5 3).

## Exact changes (18 files, 1 move + 1 cut each)

Apply all-or-nothing with:
```
python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-10/apply_edits.py /home/claude/wt/L6
```
Expected output: `OK: 18 files updated`. Planner dry-ran it on a copy of `website/` (/tmp/p110sim): it matched all 18 files and changed only those 18. If it aborts, re-locate by content and do the same by hand:

1. Delete the current card block (identical in all 18 files, starts at line 162, right after `<main ...space-y-8">`):
```
    <div id="glueStatusCard" class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm text-gray-800">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span id="glueVerifiedText" class="font-bold text-emerald-900">Last verified 4 Dec 2026 (v1.4.1 release tests)</span>
        <span class="rounded-full bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white">v1.4.1 Live</span>
      </div>
      <p class="mt-1 text-gray-700 leading-relaxed">Tested against live ad scripts, cookie pop-ups, and tab memory limits. Run the <a href="/tools/test-lab" class="font-bold text-emerald-800 underline">8-point adblock test lab</a> in 30 seconds.</p>
    </div>
```
2. Insert the shortened card (same id, same classes, same date text, `<p>` removed), preceded by a blank line:
```
<div id="glueStatusCard" class="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-sm text-gray-800">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span id="glueVerifiedText" class="font-bold text-emerald-900">Last verified 4 Dec 2026 (v1.4.1 release tests)</span>
        <span class="rounded-full bg-emerald-700 px-2.5 py-0.5 text-xs font-bold text-white">v1.4.1 Live</span>
      </div>
    </div>
```
   - 17 guides: directly after the answer box, i.e. after the closing `    </div>` of the first block after `</header>`: `<div class="bg-emerald-50/70 border border-emerald-200 border-l-4 rounded-2xl p-5 ..." style="border-left-color:#059669;">` (its `<h2>` is the question, e.g. "How can I block YouTube ads in Chrome under Manifest V3 without detection in 2026?"). It is before the first `<section class="glass-card ...">`.
   - `website/guides/index.html` (hub, no answer box): directly after `</header>` (before the "Streaming Video &amp; Anti-Adblock Stealth" section).

Files (18):
website/guides/index.html, how-to-automatically-reject-cookie-banners-uk.html, how-to-block-reddit-sponsored-promoted-posts-in-feed.html, how-to-block-sponsored-ads-on-google-search-2026.html, how-to-block-sponsored-ads-on-yahoo-finance.html, how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html, how-to-block-tab-freeze-crypto-miner-scripts.html, how-to-block-twitch-midroll-commercials-without-black-screen.html, how-to-block-youtube-ads-chrome-manifest-v3-2026.html, how-to-bypass-anti-adblock-inspect-element-blockers.html, how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html, how-to-fix-high-ram-usage-on-vivaldi-browser.html, how-to-reduce-browser-ram-speed-up-slow-tabs.html, how-to-stop-facebook-meta-pixel-tracking.html, how-to-stop-fake-robot-captcha-verification-popups.html, how-to-stop-malvertising-popunders-and-redirects.html, how-to-stop-temu-shein-scam-popups-and-tracking.html, strip-utm-fbclid-gclid-tracking-links.html (all under website/guides/).

No CSS, JS, server, sitemap or schema change.

## Guardrails to honour
- TR-31 (Approve with Guardrails): "Move #glueStatusCard below the answer box (not to the bottom of <main>) on all 18 guides; keep the id; cut its second sentence. Verify with render data: the h1 and answer box appear in the first 390px mobile viewport." Keep `id="glueStatusCard"` and `id="glueVerifiedText"` (tests T1-11, T3, T4 select them).
- TR-36 (Approve with Guardrails): "Set each TechArticle dateModified to that page's last substantive content commit (git log), and change the visible 'Last verified' card to the same date. No bulk bump to 4 Dec 2026 on pages whose body did not change." Moving the card and cutting a generic sentence is not a substantive body edit, so this action changes NO dates: leave `Last verified 4 Dec 2026 (v1.4.1 release tests)` and every JSON-LD `dateModified`/`datePublished` exactly as they are. The date alignment itself is owned by P2-4 (lane L5: "set each TechArticle dateModified from git log -1 for that file"). Doing it here too would duplicate P2-4 and conflict with lane L5 on the same lines.
- T1-11 test: the verified date must stay static text, never rewritten client-side. Do not add any script.
- Protected ranking winners: none of the 18 guides is a protected winner (TR-31 `protectedWinner: false`). Still: no change to slug, `<title>`, `<h1>`, meta/og descriptions, canonical, hreflang, robots, JSON-LD.

Do NOT change:
- The answer box, intro paragraph, video link or any other body copy (other actions/aiTells own them).
- The `/guides` hub intro, CTAs or `/download?install=1` link; any analytics event or funnel param.
- `#glueStatusCard` on non-guide pages (homepage, /download, /pricing, /setup/*, /vs/*): out of scope; /vs/total-adblock has its own ruling.
- sitemap.xml, IndexNow, noindex on held routes.

## Tests to run
1. Apply script output `OK: 18 files updated`; `git -C /home/claude/wt/L6 diff --stat` shows exactly the 18 guide files.
2. Leftover greps (expect 0 / 18 / 18 / 0):
   - `grep -l "Tested against live ad scripts" website/guides/*.html | wc -l` -> 0
   - `grep -c 'id="glueStatusCard"' website/guides/*.html` -> 1 per file
   - `grep -c 'id="glueVerifiedText"' website/guides/*.html` -> 1 per file
   - `grep -n -B1 'id="glueStatusCard"' website/guides/*.html | grep '<main'` -> no output (card no longer first in main)
   - every guide still contains `/tools/test-lab` (>=3 times).
3. Mobile fold check (TR-31 verification): `cd /tmp && node /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-10/measure.mjs /home/claude/wt/L6 > /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-10/after.json` (self-contained: own static server + headless google-chrome via CDP, viewport 390x844, mobile). Expect on all 17 guides: `firstInMain: "HEADER"`, `h1InFold: true`, `answerInFold: true`, `cardPrevIsAnswer: true`; hub: `firstInMain: "HEADER"`, `h1InFold: true`, `cardPrev: "HEADER"`. Baseline (before) is in `baseline.json`; the planner's dry-run on a copy is in `simulated.json`: h1 top 387 -> 197; answer box top 659-793 -> 469-603 (answer h2 bottom 538-696, all inside 844px); card text "Last verified 4 Dec 2026 (v1.4.1 release tests) v1.4.1 Live".
4. `node scripts/technical-seo-audit.mjs`
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging, Windows-only).
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template change on 18 pages; T1-11, T3 glue-card checks, T4 guide checks must pass. Known unrelated failure seen in P0-28: T1-28 `fetch failed` on localhost:4173 dashboard server).
7. After tests: `git -C /home/claude/wt/L6 checkout -- data/ && rm -rf /home/claude/wt/L6/extension/_metadata` before handing to review.

## Owner steps
None required for this action. Note for the merge: lane L5's P2-4 (TechArticle dateModified / TR-36) may also touch the `glueVerifiedText` line on these 18 files; if both lanes edit it, resolve by keeping this action's position (card after the answer box, no `<p>`) and P2-4's date.

## Pages likely to change grade (conservative)
None. Every guide keeps its other open issues (dateModified/card mismatch, jargon-heavy answer boxes and intros, unbacked claims, tap targets, aiTells drafts), and the hub keeps its intro and CTA-row issues. Resolved labels to record with `to` = current grade:
- guides__how-to-automatically-reject-cookie-banners-uk (D), guides__how-to-block-reddit-sponsored-promoted-posts-in-feed (D), guides__how-to-block-youtube-ads-chrome-manifest-v3-2026 (D), guides__strip-utm-fbclid-gclid-tracking-links (D), and the other 13 guides (C): resolved "Front-Load Information", "mobile: answer box below first screen", "deleteList: status card sentence".
- guides (C): resolved "Front-Load Information (status card part)".
