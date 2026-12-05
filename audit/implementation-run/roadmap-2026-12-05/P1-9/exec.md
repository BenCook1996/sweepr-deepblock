# P1-9 exec (EXECUTOR)

LANE /home/claude/wt/FINAL (HEAD 58e088e). Not committed. No git stash used.

## How it was applied
Scripted, idempotent, exact-match apply: `impl/P1-9/apply_p1_9.py <LANE>` (each rule asserts its first-run count; a second run made 0 replacements and passed). Tests and notes.md edits done with exact-match python replaces.

## Files changed: 134 (git diff --stat: 521+, 490-)
- website HTML, 128 files: B1 nav 127/127, B2 drawer 127/127, B3 sticky 120/120, B4 sticky sub-label 65/65 (`truncate` -> `leading-tight`, "Free 7-day trial, no card"), B5 index.html hero, B6 /vs 13 buttons in 7 files, B7 login.html, B8 setup/index.html (2 links), B9 download.html (14 edits: download-AT1 final subtitle, static label/step1, `ctaName` map and Edge/Opera/Firefox/Web Store/else labels and step1 lines).
- website/nav.js (A1-A4: nav + drawer labels, `ctaLabel` loop with "See install options" for iOS/Android non-Firefox, hero labels "Add to Firefox" / "Add to " + (ctaBrowserName || 'Chrome')).
- server.js (B10 404 nav label), scripts/lib/holographic-shell.mjs (4), scripts/apply-technical-seo-audit-fixes.mjs (1).
- tests/extension-fixes.test.mjs (D: updated label asserts, `[data-cta-browser-label]` selector in mock, new block for Edge/Chrome/Firefox/Firefox Android/iOS/Android Chrome/Googlebot labels and static-source checks).
- notes.md (E: P1-9 / CRM-install-param PENDING row after the P0-13 row).

## Link / analytics safety
Snapshot of every href, tracked event name and id per file (all website HTML, nav.js, server.js, holographic-shell) before vs after: identical in every file (8002 hrefs before, 8002 after). No event names or URL params changed.
Protected winners: only the shared nav/drawer/sticky/sub-label changed. In-body "Download Extension" stays on investing-tradingview, brave-macos-apple-silicon, thorium-chromium-browser; fandom "Install Free Extension" untouched; 1337x file not changed at all. de/es/fr: 0 `data-cta-browser-label`.

## Deviations
1. `tests/e2e-seo-master/tier1-seo-master.test.mjs` T1-06 (not in the plan): `assert.match(navJs, /7-Day/i)` failed because the plan removes every "7-Day" button label from nav.js (trial wording now lives in the sub-labels). Replaced with `assert.match(navJs, /'Add to ' \+ ctaBrowserName/)`; the two "no unqualified Free" doesNotMatch guards are kept.
2. None else. Nav fallback "Add to your browser" did not wrap at 768-1023px, so the plan's "Add to browser" fallback was not needed.

## Tests
- node --check: nav.js, server.js, holographic-shell.mjs, apply-technical-seo-audit-fixes.mjs, both test files: OK.
- Count checks: Install Now 0; `<span>Add to Browser</span>` 0; `Download Extension</span>` 0; "Download Extension" only in the 3 protected winners; `data-cta-browser-label` in 127 files; `14-Day Money-Back Guarantee</div>` 0; no "Chrome Trial"/"7-Day Pro Trial)" in nav.js; de/es/fr 0.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 47 tests, 46 pass, 1 fail (E20, Windows-only packaging, ignored per ROLES).
- technical-seo-audit: PASS (100%). gsc guard --check --strict: Healthy true, 0 broken/loops/conflicts. schema-pricing-parity: 0 errors, 1 warning (existing /pricing £89.97).
- e2e tiers 1-4: after the T1-06 fix, only the known environmental failures remain: T1-28, T2-32, T3-18, T4-09 (:4173 dashboard). T2-20 passed. Tier 1 re-run: 27 pass, 1 fail (T1-28).
- Render (Playwright, local server :4391): sticky at 360x740 and 390x844, static fallback (JS off) "Add to your browser" 210px button not clipped; JS on: "See install options" (touch Linux UA) and "Add to Firefox" (Firefox Android) not clipped, sub-label not clipped, bar 69px tall, top at 775px on 390x844 (below the P1-8 hero CTA at 603-651). Desktop nav 768/900/1024/1280 with fallback and "Add to Firefox": 48px button, no overflow.
- Cleanup: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Owner steps (unchanged from plan)
- Deploy day: replace PENDING in the P1-9 notes.md row with the live date; GA4 annotation that cta_text values changed site-wide (TR-45).
- Still pending from P0-13: ruling on protected winners' in-body install labels at the ~24 Dec gate.

## Iteration 1 (ITERATOR, fixing review-1: 3/3)
1. website/nav.js: `ctaLabel` is now `ctaBrowserName ? 'Add to ' + ctaBrowserName : !isBot ? 'See install options' : ''`, so desktop Safari and any other undetected non-bot browser get "See install options" instead of "Add to your browser". Bots still keep the static "Add to your browser" (indexed text unchanged). Comment updated. tests/extension-fixes.test.mjs: added DESKTOP_SAFARI (Mac Safari 17.5 UA; mock platform is not MacIntel) expecting "See install options"; Googlebot cases still expect "Add to your browser". notes.md P1-9 row: "See install options" now listed as covering desktop Safari and other browsers we cannot add to.
2. website/download.html: removed the duplicate `var ctaName = ...` line (now 1). Cause: the apply rule was an insertion whose `old` is a prefix of `new`, so a rerun re-inserted it. apply_p1_9.py `edit()` now skips insertion-style rules already applied; the nav.js A3 rule in the script was synced to the new ctaLabel text. Verified: rerunning the apply script leaves `git diff` byte-identical.
3. tests/e2e-seo-master/tier1-seo-master.test.mjs T1-06: kept the nav.js shape assertion and both doesNotMatch guards, and added `assert.match(readRepoText('website/index.html'), /Free 7-day trial, no card/)` so trial wording stays guarded where it now lives (sticky sub-label).
Tests: node --check nav.js and both test files OK. node --test extension-fixes + security-20 + trial-and-cmp: 46/47 (E20 Windows-only). e2e tier 1: 27/28, T1-06 passes; only T1-28 (:4173 dashboard, environmental) fails. technical-seo-audit PASS 100%. data/ clean.
