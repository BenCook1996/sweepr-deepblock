# P1-28 exec notes

Lane: /home/claude/wt/L6. Not committed.

## Files changed (1)
- `website/releases.html` (+14 / -10)
  - Title "[Just Updated]" replaced with "Sweepr DeepBlock Changelog: v1.4.1 and Earlier" in 5 places (title, og, twitter, 2x JSON-LD).
  - JSON-LD WebPage `"dateModified":"2026-12-03"` added (no datePublished).
  - Source note added under the lede (lede untouched).
  - v1.4.1 h2: id, "(latest)", `<time datetime="2026-12-03">`. Adult-network bullet replaced with AT5 final. OTA bullet replaced with before/after (v1.1.37622 -> v1.1.44640, 36,019 unchanged).
  - v1.4.0 h2: id + `<time datetime="2026-12-01">`. Rule bullet replaced with two bullets (283 in 3 sets -> 36,019 in 5 sets; EasyPrivacy 12,000, EU 4,000, ads 264 -> 20,000).
  - Older card h2: "v1.3.1 and earlier" (id v1-3-1), with dated v1.3.1 and v1.3.0 bullets.

## Facts re-verified before editing
- winget `ReleaseDate`: 1.4.1 2026-12-03, 1.4.0 2026-12-01, 1.3.1 2026-11-24, 1.3.0 2026-11-19, 1.2.9 2026-11-15.
- Rule counts from `dist/*-chrome-webstore.zip` manifests and ruleset lengths match the plan table; OTA delta strings in the packages: 1.3.1 v1.1.15933, 1.4.0 v1.1.37622, 1.4.1 v1.1.44640.

## Deviation from plan
- Dropped the v1.2.9 bullet (plan 3f third bullet). Reason: it put "v1.2.9" on an indexable page, which fails `tests/e2e-seo/tier2-boundaries.test.mjs` F5.B5 ("0 indexable pages contain stale v1.2.x") and adds a new `stale_v12_version` finding in `scripts/technical-seo-audit.mjs` (an error under `--strict`). Baseline had neither failure.
- Because of that, the v1.3.0 bullet reads "253 built-in rules in 1 set." in place of "built-in rules stayed at 253" (which only made sense next to the 1.2.9 line). Same facts from the 1.3.0 package.
- Result: 4 `<time>` elements (not 5). The v1.2.9 date (2026-11-15) and 245 -> 253 diff are left out. Owner/reviewer can restore it only if the v1.2.x test rule is changed to allow changelog pages.

## Tests
1. adult-network grep: no output (pass)
2. "Just Updated" count: 0 (pass)
3. `<time>`: 4 (2026-12-03, 2026-12-01, 2026-11-24, 2026-11-19); plan expected 5, see deviation
4. JSON-LD parses, dateModified 2026-12-03, new name (pass)
5. FKGL 5.81 (baseline 6.57), em-dashes 0 (pass)
6. Safari line 1, lede SVO 1 (pass)
7. sitemap.xml "releases" count 0 (pass). No IndexNow change. robots meta unchanged.
8. technical-seo-audit: PASS; only releases finding is the pre-existing `orphan_page` (same on baseline worktree). Stale v1.2 warning gone after deviation.
9. e2e-seo-master tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). All 4 failures are the :4173 audit dashboard tests (`ERR_CONNECTION_REFUSED` / `fetch failed`, no dashboard server in this env), unrelated to this change. T1 Safari, T1-13 FKGL/em-dash, T3-04 SVO pass.
- Extra: `node --test --test-name-pattern F5.B5 tests/e2e-seo/tier2-boundaries.test.mjs` 1/1 pass.
- Test side effects: `git status` shows only website/releases.html modified (no data/ or extension/_metadata changes).

## Owner steps (unchanged from plan)
- Confirm dates against Chrome Web Store / AMO / GitHub release pages; update `<time>`, source note and dateModified if store dates are preferred.
- Say whether v1.3.2 shipped to any store (no winget record).
- Decide whether changelog pages may name v1.2.x; if yes, relax F5.B5/stale_v12 for /releases and add the v1.2.9 line (15 Nov 2026, 245 -> 253).
