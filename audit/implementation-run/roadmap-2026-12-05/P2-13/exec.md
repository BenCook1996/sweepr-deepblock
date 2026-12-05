# P2-13 exec: Settle held FAQ duplicates at the gate review

Lane: `/home/claude/wt/L2` (HEAD d5432de). Not committed. Expected status: **blocked** (TR-19: decide at the ~24 Dec gate, not before).

## Files changed in the lane (3)
- `OPERATOR_CHECKLIST.md`: Gate 1 bullet "12 Wave 1 `/faq/*` pages" -> "10 Wave 1 `/faq/*` pages left after the `P2-13` decision below"; new checklist item "Decide the 2 duplicate FAQ pages at the gate review (`P2-13`, tribunal `TR-19`)" (6 lines: default, override rule, apply command, 5 manual edits, post-deploy check) inserted before "Record 5+ Human Walkthrough Videos". Text exactly as in plan A1.
- `audit/implementation-run/OPERATOR_CHECKLIST.md`: same edit; `diff -q` with the root copy: identical.
- `audit/implementation-run/gate-P2-13-faq-duplicates.patch` (new, 530 lines): byte-identical to `CACHE/impl/P2-13/gate-P2-13-faq-duplicates.patch`.

No `.js`, `.html`, `.xml` or sitemap change in the lane. No live route behaviour changes until the owner applies the patch.

## The gate patch (built in throwaway worktree `/tmp/gate-P2-13`, now removed)
Touches exactly 5 paths:
- `server.js`: +2 entries in `EXPLICIT_CONSOLIDATION_REDIRECTS` (`/faq/14-day-refund-policy` -> `/refund`, `/faq/sweepr-deepblock-vs-ublock-origin-lite` -> `/vs/ublock-origin-lite`) with a bracket-free comment; -2 lines in `KEPT_HTML_ROUTES`.
- `scripts/faq-next-steps.mjs`: removed both CONFIG entries; header comment "(cancel, refund: TR-18)" -> "(cancel: TR-18)". `LINKS.vsUbol` and `LINK_ORDER` kept.
- `website/faq/index.html`: removed the 2 cards (8 lines) and the 2 matching `Question` objects from the FAQPage JSON-LD (verified with a char-level diff: one contiguous deletion, rest of the line byte-identical). Footer links to `/refund` and `/vs/ublock-origin-lite` kept.
- `website/faq/14-day-refund-policy.html`, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html`: deleted.

`git -C /home/claude/wt/L2 apply --check` passes (checked both before and after the checklist edits). Not applied to the lane.

## Deviations from the plan
- None in content. Process notes: the patch was built before any test ran, so no `data/` churn is in it. The first smoke-test attempt hit EADDRINUSE on port 3913 (held by a process outside this action, so the curl results came from someone else's server and were discarded); re-ran on a free random port. Killed only my own server PID (no `pkill`). No `git stash` used.

## Test results (in the throwaway gate worktree)
- `node --check server.js`, `node --check scripts/faq-next-steps.mjs`: pass.
- `node scripts/faq-next-steps.mjs --check`: "all 10 FAQ answers up to date".
- `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy true; Server Explicit 301s 9 -> 11; 410 Allowlist (= KEPT_HTML_ROUTES size) 134 -> 132; Loops 0, Chains 0, Broken 0, 410 Conflicts 0.
- `node scripts/technical-seo-audit.mjs`: PASS on both baseline and gate; only differences are 133 -> 131 HTML files and 31 -> 29 non-indexable pages (the 2 deleted held pages). No new issue.
- Server smoke test (free port): `/faq/14-day-refund-policy`, its `/`, `.html`, `/FAQ/14-Day-Refund-Policy` and `?ref=x` forms -> single `301` to `/refund` (query kept); `/faq/sweepr-deepblock-vs-ublock-origin-lite` (+ `/`, `.html`) -> single `301` to `/vs/ublock-origin-lite`; `/refund`, `/vs/ublock-origin-lite`, `/faq`, `/faq/how-to-cancel-sweepr-deepblock` -> `200`; `/faq` hub mentions of either old URL: 0. Deleting the files does not stop the 301 (plan B3 verified).
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: baseline (throwaway `/tmp/base-P2-13` at HEAD) and gate both 88/93 pass, 4 fail, 1 skip per tier totals (T1 27/28, T2 31/32, T3 17/18, T4 13/15+1 skip). The failing set is identical (T1-28, T2-32, T3-18, T4-09: all need the :4173 audit dashboard, not running here). T1-18 (FAQ count/BOFU, staged /faq/* hold) passes with 10 files.

## Lane check
`git status --short`: only the 2 checklist files and the new patch file. Inserted lines contain 0 em-dashes.

## Owner step (remaining)
At the gate review (~24 Dec 2026, once Gate 0 clears): check GSC/PAA; unless a real query is answered by neither `/refund` nor `/vs/ublock-origin-lite` (record it in `notes.md`), run `git apply --3way audit/implementation-run/gate-P2-13-faq-duplicates.patch`, run `node scripts/faq-next-steps.mjs --check` and the guard, commit, deploy, submit only the 10 remaining Wave 1 FAQ pages, and confirm both old URLs 301 after deploy. Other lanes edit `website/faq/index.html` (P2-12, TR-23), so the hub hunk may need `--3way` or the hand-edit list.
