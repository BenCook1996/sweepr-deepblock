# P0-31 review 2

Verdict: APPROVED (0 issues).

## Round-1 issues
1. pricing.html `#glueStatusCard`: now "My yearly and 6-month plans renew at the price you paid." Test-lab sentence and link kept. Backed by terms §3. FIXED.
2. pricing.html FAQ: "I never raise prices in Year 2." replaced by "The 6-month and Suite plans also renew at the same price." `grep -r "never raise" website/` = 0, server.js = 0. No FAQPage JSON-LD copy exists. FIXED.
3. pricing.html meta description, og:description, twitter:description: second sentence now "Yearly and 6-month plans renew at the same price." in all three. Title and h1 unchanged. FIXED.
4. exec.md: Iteration 1 withdraws the wrong reading, restates the two real gaps (lock extended to Monthly; new "for as long as" duration promise) and updates the "covered by §3" list. FIXED.

Extra fix, website/vs/index.html:259: "... and zero Year-2 price hikes." -> "... a 14-day money-back guarantee. Yearly and 6-month plans renew at the same price." Unscoped claim gone, the new sentence is backed by §3, markup intact, h2/title/meta of /vs unchanged, /vs is not a protected winner. OK.

## (a) protected-registry.json
- `git diff --numstat` = 1 added / 1 removed line: only `metaDescription` of the /pricing entry (protectedWinner false). Title, h1, canonical, robots unchanged.
- New value matches pricing.html's meta description byte for byte.
- Parses as JSON (python json.load OK).
- Documented in exec.md Iteration 1 as "REGISTRY CHANGE" with old -> new and reason (match terms §3). OK.
- Note (not blocking): audit/content-ux-audit/manifest.json:793 still holds the old meta text. It is the 4 Dec crawl snapshot (with words/bytes counts), only read by build-report.mjs, not a baseline any check enforces; leave it.

## (b) Schema parity 13 -> 7 warnings
Ran the parity script in a throwaway HEAD worktree (/tmp/base-P0-31, removed after) and in the lane, then diffed. The 6 warnings that disappeared are all on /pricing:
- £19 and £99 (from the deleted sentence "Some blockers charge £19 in Year 1 and jump to £99 in Year 2.")
- £19.00, £99.00, £99.00, £217.00 (from the deleted "Typical Competitor" row)
All other warning lines are identical. `git diff HEAD -- scripts/ tests/` is empty, so no check was edited or weakened; the drop is purely because the flagged competitor prices were removed from the page, as this action intends. (Round-1 review and exec already saw 7 because those deletions were in the first pass.)

## Tests (run by me)
- `node --check website/nav.js`: OK.
- technical-seo-audit: PASS.
- schema-pricing-parity: 0 errors, 7 warnings (explained above).
- node --test (3 suites): 45/46, only E20 (Windows-only).
- e2e tiers 1-4: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (+1 skip). Failures: T2-20 /order `a:/login` tap target (pre-existing) and T1-28, T2-32, T3-18, T4-09 (localhost:4173 dashboard not running). Same as exec; none touch /, /pricing, /vs or nav.js.
- Greps in website/: "every plan flat" 0, "never raise" 0, "renewal spikes" 0, "Typical Competitor" 0, "Most Popular" 0, "still reserved" 0. "Year-2 price hikes" only on refund.html:220 (scoped to 6-Month, Annual and Suite: backed). `deepblock_visited_order` only in order.html:272 as a removeItem (harmless). 0 em-dashes in added lines.
- Side effects discarded (data/, extension/_metadata). git stash not used.

## Open for the owner
/terms Price Lock clause not added (needs legal sign-off). The contradiction the audit flagged is gone either way: "Prices may change with notice" was removed by P0-2 and "I never raise prices in Year 2" is now removed, so every remaining renewal claim is backed by terms §3.
