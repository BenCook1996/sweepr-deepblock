# P1-16 exec: Rewrite /solutions hero leads and answer boxes in plain language

Lane: `/home/claude/wt/L5`. Not committed.

## Files changed (36)
All 36 in-scope `website/solutions/*.html` from plan section 2 (177 insertions, 141 deletions). None of the 4 protected winners (1337x, fandom, geeksforgeeks, investing-tradingview) or `solutions/index.html` touched.

Applied from `changes.json` with an exact-replace script (`/tmp/p116/apply.py`) that asserted each old string occurred exactly once:
- Hero lead: 36 replaced.
- Answer box h2: 33 replaced (automotive, dex, espn kept as planned).
- Answer paragraph: 36 replaced; 35 get `<details>` "How it works" with the old paragraph (corrected per `howItWorks`); crunchyroll gets the visible-div version (T4-10).
- Closing CTA paragraph: 36 replaced.

## Deviations
1. `/login` links in the new CTA copy (20 pages): the critic finals have a bare `<a href="/login">your account page</a>`. `technical-seo-audit.mjs` failed with 20 `followed_disallowed_utility_link` issues (robots-disallowed /login without nofollow). Changed to the site convention `<a rel="nofollow" href="/login" class="text-emerald-700 underline font-semibold">your account page</a>` (also makes the link visibly a link inside grey text). Wording unchanged. Audit back to 0 issues.

## Incident (worktrees share one git stash list)
While running the plan's "compare against `git stash`" baseline, my `git stash pop` in L5 took lane L1's stash (P0-22 server.js work) instead of mine, and L1's agent then popped my 36-file stash into L1. Recovery: saved the server.js diff, reverted it in L5, rebuilt my change in L5 from the deterministic script (hunks verified identical to the copy that had landed in L1), and checked L1: its agent had already restored its own state (server.js diff identical to its original stash commit 0f85cb9, no solutions files). Final state: L5 has only the 36 solutions files; L1 has only server.js. L2's stash at the same time was not affected by me.
Recommendation for the run: never use `git stash` in lane worktrees for baselines (use `git worktree add` of HEAD into /tmp, or `git diff > patch && git checkout && ... && git apply patch`). Plan section 6 step 8 should be changed for other actions.

## Test results
- Apply asserts: all old strings found once; 0 in-scope files still contain the old `36,019 static declarativeNetRequest rules (20,000 EasyList` CTA (the 2 winners fandom and geeksforgeeks still do, out of scope).
- Answer boxes: 0 `SWEEPR Deepblock`, 0 `abp_filter_list` in any of the 36 boxes; `<details>`/`<div>` counts = before + 1 on every file (details on 35, div on crunchyroll; crunchyroll still 0 `<details>`).
- Em-dashes added: 0.
- Heading skips (`analyzeHeadings`): unchanged on all 36 (0 before, 0 after).
- `technical-seo-audit.mjs`: 0 issues (after deviation 1).
- `schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (same as before; none on /solutions).
- `gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy: true.
- e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skip). Only failures are T1-28, T2-32, T3-18, T4-09 (:4173 audit dashboard not running); identical failures on the baseline tree. T1-19 (image ratio) and T4-10 (crunchyroll no details) pass.
- Side effects cleaned: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Owner steps
None for this action (see plan section 7 for winner deferrals and the L6 merge note on crunchyroll, curseforge, espn).
