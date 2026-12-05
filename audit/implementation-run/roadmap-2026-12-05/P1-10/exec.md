# P1-10 exec (lane L6, /home/claude/wt/L6)

## Files changed (18)
All under website/guides/: index.html + 17 guide pages (as listed in plan.md). Each file: 1 move + 1 cut (#glueStatusCard moved from first child of <main> to directly after the answer box; on the hub directly after </header>; the "Tested against live ad scripts..." <p> removed). `git diff --stat`: 18 files, 126 insertions, 126 deletions. No other files changed. id="glueStatusCard" and id="glueVerifiedText" kept. No dates, JSON-LD, title, h1, meta or sitemap changes.

Applied with `python3 -I .../P1-10/apply_edits.py /home/claude/wt/L6`, output `OK: 18 files updated`.

## Deviations
None.

## Test results
1. Apply script: OK, 18 files; diff --stat = exactly the 18 guide files.
2. Leftover greps: "Tested against live ad scripts" in 0 files; glueStatusCard 1 per file (18); glueVerifiedText 1 per file (18); card no longer directly after <main> (0 hits); /tools/test-lab >=3 in every guide.
3. Mobile fold (measure.mjs, 390x844) -> after.json: all 17 guides firstInMain HEADER, h1InFold true, answerInFold true, cardPrevIsAnswer true (h1Top 197, answerTop 469-603, answerH2Bottom 538-696); hub firstInMain HEADER, h1InFold true, cardPrev HEADER. Card text "Last verified 4 Dec 2026 (v1.4.1 release tests) v1.4.1 Live".
4. technical-seo-audit.mjs: PASS (rc 0).
5. node --test extension-fixes / security-20-pentest / trial-and-cmp: 45/46 pass; 1 fail = E20 (Windows-only, ignored per ROLES).
6. e2e-seo-master tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). All 4 failures are the :4173 dashboard tests (T1-28, T2-32, T3-18, T4-09), ERR_CONNECTION_REFUSED on localhost:4173 (environment, unrelated; same known failure as P0-28). All T1-11 / T3 glue-card / T4 guide checks pass.
7. Cleanup done: data/ restored, extension/_metadata removed. Not committed.
