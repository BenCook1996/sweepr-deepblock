# P1-29 exec

Lane L3 (`/home/claude/wt/L3`), base HEAD 5852ef6. Not committed.

## Files changed (1)

- `website/ios-app.html`: replaced with the plan's draft `impl/P1-29/ios-app.new.html` (217 lines), plus one added line (see deviation). Now 218 lines; diff 166 insertions, 633 deletions.

## Deviation from the plan (1)

- The draft dropped the Android companion app facts that P0-19 added (from P1-36). The orchestrator asked to keep them. Added one line to `#device-android`, after the "Already on Pro?" note:
  `<p class="note">The Sweepr DeepBlock companion app for Android only checks one network setting on your phone. It does not block ads, does not activate Pro and does not use one of your 5 devices.</p>`
  Same facts as P0-19/P1-36 ("does not block ads, does not activate Pro and does not use one of your 5 devices"). "Private DNS" is written as "one network setting" because the audit flags "Private DNS" as jargon and the plan's leftover grep requires 0 hits.
- Because of that line, `cmp` against the draft (plan test 1) now differs by exactly that line. Everything else is byte-identical to the draft.

## Orchestrator checks

- nav.js kept: `<script src="/nav.js?v=20261205" defer></script>` = 1. The consent bar is built by nav.js on DOMContentLoaded (`initSweeprConsentBar`), so it still shows. `lang="en-GB"` maps to the English consent copy (nav.js slices to 2 letters). No gtag/googletagmanager.
- Safari in App Store review: status pill "Safari for iPhone is in App Store review", and "Safari on Mac is in App Store review too." (3 "App Store review" hits incl. body copy).
- Server routes left in place (not deleted, no server.js change): removing the licence/pairing form means this page no longer calls `/api/license-verify` (GET and POST) or `/api/device-link/redeem`. Both routes stay in use by the extension and other site pages (see P1-36 review-1: "still used by the extension and website"), so neither is left unused. The page-specific server bits (`/ios-app` route, no-store headers, Clarity exclusion for ios-app.html, server.js ~2116/2440/2563/2877/2984/2998) are unchanged and still apply.

## Test results

1. cmp vs draft: differs only by the added companion line (intended).
2. Inline script syntax: `ok 1`.
3. Greps: `<h1` 1; title/h1 text 2; `data-action="copy-desktop-link"` 1; AMO addon URL 2; em-dash 0; `lang="en-GB"` 1; canonical 1; `noindex, nofollow` 1; `nav.js?v=20261205` 1; banned pattern (googletagmanager|gtag(|user-scalable|maximum-scale|.zip|license-verify|device-link|SweeprAndroid|ptk_|Private DNS|VpnService|DoH|type="email"|SWEEPR) 0.
4. Readability: FKGL 4.08 (draft 3.9; the extra line nudged it), 0 em-dashes, h1Count 1, h1 > 3 x h2, no skips.
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail (E20, Windows-only packaging; ignore per ROLES).
6. `technical-seo-audit.mjs`: PASS, 7 warnings, same 7 as baseline, none mention ios-app. `gsc-consolidation-redirect-guard.mjs --check --strict`: exit 0, Healthy: true.
7. `tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: lane T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). Baseline (throwaway worktree `/tmp/base-P1-29` at HEAD, now removed) identical: the same 4 failures, all :4173 audit-dashboard tests (T1-28, T2-32, T3-18, T4-09). No new failures.
8. Manual UA render: not run.

No git stash used. data/ had no test side effects in `git status`.
