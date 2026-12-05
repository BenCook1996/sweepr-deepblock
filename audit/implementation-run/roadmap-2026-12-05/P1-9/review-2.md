# P1-9 review 2 (REVIEWER)

Verdict: APPROVED.

## Round-1 issues
1. Fixed. website/nav.js: `const ctaLabel = ctaBrowserName ? 'Add to ' + ctaBrowserName : !isBot ? 'See install options' : '';` with updated comment. Desktop Safari (ctaBrowserName '') now gets "See install options" on every `[data-cta-browser-label]` element including the home hero; bots keep the static "Add to your browser". tests/extension-fixes.test.mjs has DESKTOP_SAFARI (Safari 17.5 Mac UA) expecting "See install options"; Googlebot still expects "Add to your browser". notes.md P1-9 row lists desktop Safari under "See install options".
2. Fixed. `grep -c "var ctaName" website/download.html` = 1. apply_p1_9.py made idempotent for insertion rules.
3. Fixed. T1-06 keeps both doesNotMatch guards and the nav.js shape assert, and adds `assert.match(readRepoText('website/index.html'), /Free 7-day trial, no card/)`.

## Tests (run by reviewer)
- node --check: nav.js, server.js, holographic-shell.mjs, apply-technical-seo-audit-fixes.mjs, extension-fixes.test.mjs, tier1-seo-master.test.mjs: all OK.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 46/47 (only E20, Windows-only).
- technical-seo-audit: PASS 100%. gsc guard --check --strict: Healthy, 0 broken/loops. schema parity: 0 errors (existing /pricing £89.97 warning).
- e2e tiers 1-4: 27/28, 31/32, 17/18, 13/14; only the known :4173 dashboard failures (T1-28, T2-32, T3-18, T4-09).
- No "Add to Safari" in website/ or server.js; no em-dashes in added lines.

No new issues.
