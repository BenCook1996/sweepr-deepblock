# P1-12 exec notes

Lane L6, worktree `/home/claude/wt/L6`, base fde24a9. Not committed.

## Files changed (15)
Ran `python3 -I P1-12/apply_edits.py /home/claude/wt/L6` -> `OK: 15 files updated`.
`git diff --stat`: 15 files, 591 insertions, 665 deletions, all in `website/setup/`:
arc-browser-windows-mac, brave-browser-deepstealth, chromium-linux-ubuntu, floorp-browser-firefox-fork, google-chrome-manifest-v3, kiwi-browser-android, librewolf-hardened-firefox, microsoft-edge-windows-11, mozilla-firefox-desktop-android, opera-gx-gaming-browser, orion-browser-macos-ios, ungoogled-chromium-mv3, vivaldi-power-user-browser, waterfox-privacy-browser, zen-browser-privacy-tabs (.html).
Not touched: `setup/index.html`, `thorium-chromium-browser.html`, `brave-macos-apple-silicon.html`.

## Deviations from the plan
None in the code. One test-pattern note: the plan's grep `glueVerifiedText">Last verified 4 Dec 2026 (v1.4.1 release tests)<` returns 0 on both the old and the new files, because the markup is `<span id="glueVerifiedText" class="font-bold text-emerald-900">Last verified ...</span>` (a class attribute sits between). Checked instead: the text `Last verified 4 Dec 2026 (v1.4.1 release tests)` is present once in each of the 15 files, and the span line is byte-identical to HEAD (check.mjs `verified 1` on all 15).

## Test results
1. Apply: OK, diff lists exactly the 15 files.
2. `check.mjs /tmp/p112before /home/claude/wt/L6`: 15/15 pass. h1 1, skips 0, details false, card 1, verified 1, next true, title/h1 same true; em-dash count never rises (e.g. arc 5->4, firefox 5->3); testlab 4-6; whole-page FKGL drops on every page (chrome 12.2->9.2, arc 9.1->7.3, orion 12.5->9.8).
3. Greps on 15 files: `Tested against live ad scripts` 0, `flex flex-wrap gap-3 pt-2` 0, `Step-by-Step` 0. In the new install section plus status card: em-dash 0, `SWEEPR` 0, `Safari` 0 (zen included), exactly 1 `<ol>`.
4. Layout (`measure.mjs`): 390x844 15/15 `first=HEADER`, olInFold, btnFullyInFold; button bottoms 660-756 px (was ol at 2,656-3,262). 1440x900 15/15 pass; button bottoms 570-638.
5. `technical-seo-audit.mjs`: PASS; 7 listed issues both before (stash) and after, none in /setup. `gsc-consolidation-redirect-guard --check --strict`: Healthy true, 0 broken/loops/chains. `schema-pricing-parity-audit`: 0 errors, 13 warnings, none on /setup.
6. `node --test extension-fixes / security-20-pentest / trial-and-cmp`: 45/46 pass; the 1 fail is E20 (Windows-only, ignore per plan).
7. `e2e-seo-master --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip, LIVE_PROD_CHECK). The only failures are the known :4173 dashboard tests T1-28, T2-32, T3-18, T4-09. T1-11, T1-19, T2-29, T3-14, T4-10 (incl. mobile no-overflow on /setup/google-chrome-manifest-v3) all pass.
8. Cleanup: `git checkout -- data/` and `rm -rf extension/_metadata` done; `git status` shows only the 15 files.

## Iteration 1 (review-1)
1. Mac shortcut added on Arc and Zen step 3: after `<code>Alt+Shift+Z</code>` now reads ` (Control+Shift+Z on a Mac)`, matching Floorp and `manifest.json` (`MacCtrl+Shift+Z`).
   - `website/setup/arc-browser-windows-mac.html` (1 line), `website/setup/zen-browser-privacy-tabs.html` (1 line).
   - Matching `steps` strings in `copy.json` updated (JSON still parses), so a re-run gives the same output.
   - Architecture/table copy left alone as asked.
Tests: `check.mjs /tmp/p112before /home/claude/wt/L6` 15/15 pass (arc FKGL 9.1->7.3, zen 10.1->7.9; em-dash counts unchanged from round 1). Text-only change inside an existing `<li>`, so layout tests not re-run.
