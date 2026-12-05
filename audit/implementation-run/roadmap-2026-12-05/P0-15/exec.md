# P0-15 exec notes

LANE: /home/claude/wt/L3 (not committed). 11 files changed, 77 insertions, 52 deletions.

## Files changed

Source (3):
- `website/nav.js`: mobile branch now sends Firefox on Android to the AMO URL (label "Add to Firefox (7-Day Pro Trial)"), other Android to `/download?platform=android` (no `&direct=1`). iOS href/label untouched. Selector, `download` guard and other branches unchanged. `nav.js?v=` not bumped.
- `website/index.html`: deleted the bottom inline script after the sticky bar (the `&direct=1` rewrite); stripped CTA href/label rewriting from the hero inline script, leaving only the badge text. Android badge now "Works in Firefox for Android · 5 Devices"; iOS badge string byte-identical. Sticky bar markup unchanged.
- `server.js`: `wantsAndroidBinary` no longer true for bare `?platform=android` (only `?platform=apk`, or `?direct=1` on Android). Comment added.

Tests (8), exactly as the plan lists:
- `tests/extension-fixes.test.mjs`: E16 adds `/download?platform=android` + Android Chrome as HTML; E17 drops the bare `?platform=android` APK row; home CTA Android Chrome expects `/download?platform=android` for hero and sticky plus label "Install on Firefox for Android"; new Firefox Android block (home hero + sticky -> AMO; sticky on `/download` via minimal HTML -> AMO); static guards (no `direct=1` in index/nav.js, no "Install for Firefox on Android" in index).
- `tests/e2e-seo/tier1-download-and-core.test.mjs` F2.1, `tier2-boundaries` F2.B3, `tier3-combinations` T3-2 row, `tier4-scenarios` Scenario 3 loop, `tests/e2e-tier5-adversarial.test.mjs` 5C.1, `tests/e2e-p0/tier4-scenarios.test.mjs`, `tests/e2e-p0/tier2-boundaries.test.mjs` T2-P0-7.5: APK assertions moved to `?platform=apk`; bare `?platform=android` now asserted 200 text/html, not PK.

## Deviations

None. The minimal-HTML `runPageScripts` call for the `/download` sticky case worked, so no fallback was needed.

## Test results

- `node --check` nav.js, server.js, all 8 edited test files: OK.
- Home inline scripts parse: 4 OK.
- Greps: `direct=1` in index.html 0, nav.js 0; "Install for Firefox on Android" in website/: none; `platform=ios` still in nav.js (index no longer has a CTA rewrite, iOS href comes from nav.js).
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail (E20, Windows-only, ignored per ROLES).
- e2e-seo tier1-4: 88 tests, 64 pass, 24 fail. Baseline on `git stash`: identical 24 failures (Vary: User-Agent expectations, /support word count, glossary/site noindex, sandbox pipeline). All pre-existing. Changed tests F2.1, F2.B3 pass. T3-2 and Scenario 3 fail on pre-existing assertions (T3-2 on `/download Vary` before the edited row; Scenario 3 on `/support >= 420w` after the edited Android assertions passed).
- e2e-tier5-adversarial: 30 tests, 18 pass, 12 fail; baseline identical. 5C.1 fails on pre-existing `Vary: User-Agent` check before the edited lines.
- e2e-p0 tier1/2/4: 97 tests, 68 pass, 29 fail; baseline identical (CDP, :4173 dashboard, CRM db, copy guards). T2-P0-7.5 and the p0 tier4 APK scenario pass with the edits. T1-P0-1.5 regex test unaffected.
- `node scripts/technical-seo-audit.mjs`: PASS (exit 0).
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: 93 tests, 88 pass, 4 fail, 1 skipped; baseline identical (all 4 are the localhost:4173 dashboard, connection refused).
- Side effects discarded: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Owner steps (from plan, non-blocking)

On deploy purge Cloudflare cache for `/nav.js*`, `/` and `/download?platform=android*`, then check on an Android phone: Chrome -> hero and sticky open /download with Firefox for Android steps, no file download; Firefox for Android -> both open addons.mozilla.org, including the sticky bar on /download.
