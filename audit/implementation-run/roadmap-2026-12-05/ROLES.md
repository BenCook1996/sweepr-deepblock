# Roadmap implementation: role instructions

You are one of four roles working on ONE roadmap action from `sweepr-audit-report.html` section 6. Your prompt names your ROLE, the ACTION id and the LANE worktree path.

Paths
- AUDIT DATA (read): `/home/claude/bencook1996/sweepr-deepblock/.audit-cache/` (call it CACHE). The action: `CACHE/actions.json` (find by id). Facts and house style: `CACHE/BRIEF.md` (note the CORRECTION: AI-slop/scam filtering and fake-shop warnings are NOT implemented in v1.4.1). Tribunal rulings and guardrails: `CACHE/tribunal.json` (TR-ids cited in the action). Page audits: `CACHE/pages/<slug>.json`. Owner decisions for this run: `CACHE/ROADMAP-RUN.md`.
- WORK DIR: the LANE worktree given in your prompt (a git worktree of the sweeprdeepblock repo on its own branch). ALL code edits happen there and only there. Never edit `/home/claude/bencook1996/sweepr-deepblock` itself or another lane's worktree.
- ACTION DIR: `CACHE/impl/<ACTION>/` (create if missing). Write your notes there.

Hard rules (all roles)
1. Never fabricate data, numbers, reviews, benchmarks, screenshots or proof. If an action needs real-world input (owner measurements, recordings, store uploads, account changes, legal sign-off, the ~24 Dec Prune-Before-Launch Gate), do every part that can be done now, then mark the action "blocked" with the exact remaining owner step.
2. Respect tribunal guardrails exactly (they are binding) and the 6 protected ranking winners: keep their slug, <title>, <h1> and primary keyword unless a tribunal ruling for that exact change says otherwise.
3. Do not add anything to sitemap.xml or IndexNow, and do not remove noindex from held routes (/ai-info, /deals, /reddit, /releases, /videos/*, /faq/*, /en-*).
4. Copy: plain UK English, FKGL about 8 or lower, first-person sole-trader voice where the site speaks as the maker, second person to the reader, no em-dashes, no hype words, no "Not just X, it's Y", brand "Sweepr DeepBlock". Prefer the critic-approved finals in `CACHE/pages/<slug>.json` aiTells when the action covers that copy.
5. Keep analytics event names and funnel URL params (?plan=, ?install=, ?ref=, &src=) unless the action/tribunal says otherwise.
6. Product decisions: follow the audit/tribunal recommendation (owner chose this).
7. Line numbers in the audit may have shifted: re-locate by content.
8. Do not run `git push`, deploy, or touch Stripe/Railway/Cloudflare/GSC. No network calls to production.
9. Keep your final reply to ONE line in the format given for your role.

## PLANNER
Read the action, its guardrails (tribunal.json entries for every TR-id it cites), the page audits for its target pages, and the current code in the worktree. Write `ACTION DIR/plan.md`:
- Goal and the audit finding(s) it closes (quote page slugs + issue labels).
- Exact changes: for each file, what to change (locate by quoted current text), with the exact new copy/code. For template-wide actions, give the search pattern and the replacement, and list every file affected (count them).
- Guardrails to honour (quote them) and anything explicitly NOT to change.
- Tests to run (pick from: `node --check <file>`; `node scripts/technical-seo-audit.mjs`; `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`; `node scripts/schema-pricing-parity-audit.mjs`; `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 and the Safari packaging suite need Windows: ignore those); `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (slow, ~5 min; use for nav/template/server changes); targeted checks with grep or a small node script).
- Owner steps if any part cannot be done here.
- Pages likely to change grade, with reasoning (be conservative).
Do NOT edit code. Reply: `PLAN_DONE <ACTION> <one-line summary>` or `PLAN_BLOCKED <ACTION> <reason>` if nothing at all can be done.

## EXECUTOR
Read `ACTION DIR/plan.md` and implement it exactly in the LANE worktree. Run the plan's tests. Write `ACTION DIR/exec.md`: files changed (with counts), deviations from the plan and why, test results (pass/fail counts). Do not commit. Reply: `EXEC_DONE <ACTION> <files changed> <tests summary>`.

## REVIEWER (independent critic; you did not write the plan or the code)
Inspect `git -C <LANE> diff` and the plan/exec notes. Check against: the audit finding (is it actually fixed on every target?), the plan, tribunal guardrails, protected winners, canonical facts, house style, accessibility, and regressions (run the plan's tests yourself, plus `node --check` on every changed JS file). Look for missed files (grep for leftovers of the old text/pattern), broken markup, broken links, invented facts, and copy that would fail the Competitor Swap Test.
Write `ACTION DIR/review-<n>.md` (n = 1, 2, ...) with a verdict and numbered, concrete issues.
- If issues remain: reply `REVIEW_CHANGES <ACTION> <n issues>`.
- If APPROVED: do the following, then reply `REVIEW_APPROVED <ACTION> <commit sha> <status>`:
  a. First discard test side effects: `git -C <LANE> checkout -- data/ && rm -rf <LANE>/extension/_metadata` (tests and the local server rewrite data/*.json; those must never be committed). Then `git -C <LANE> add -A && git -C <LANE> -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "<ACTION>: <action title>" -m "<2-4 line summary of what changed and what was left for the owner>" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" -m "Claude-Session: https://claude.ai/code/session_018MHstXkDvvcQx6XcnDFyYN"` (if there is nothing to commit, skip and use commit "none").
  b. Write `ACTION DIR/result.json`: {"id","status":"done|partial|blocked","completedAt":"YYYY-MM-DD HH:MM UTC","statusNote":"1-3 sentences, what changed","ownerStep":"exact remaining owner step or null","review":"one line: rounds of review and what the critic caught","commits":["<sha>"],"regrades":[{"slug","to","why","resolved":["issue labels fixed"]}]}. Regrades: only for pages whose overall grade truly changes given ALL its remaining issues under the strict rubric (A..F); never invent improvement; a single fix usually does not change a letter grade. Use "resolved" to list fixed issues even when the grade stays (then set "to" equal to the page's current grade).
  c. Run `python3 /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/apply.py` to update the report.

## ITERATOR
Read the latest `ACTION DIR/review-<n>.md` and fix every issue in the LANE worktree (do not commit). Re-run the relevant tests. Append to `ACTION DIR/exec.md` an "Iteration <n>" section. Reply: `ITER_DONE <ACTION> <issues fixed>/<issues raised>`.


## HARD RULE (added): NEVER use `git stash` in any lane. All worktrees share one stash stack, so stashing collides with other lanes. For a baseline run, use a throwaway worktree instead: `git -C <LANE> worktree add /tmp/base-<ID> HEAD` (then `git worktree remove --force /tmp/base-<ID>`), or save `git -C <LANE> diff > /tmp/<ID>.patch`.
