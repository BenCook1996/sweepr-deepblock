# P1-16 review 1

Verdict: APPROVED

## Integrity check (stash incident)
- Rebuilt the expected 36 files from `HEAD` plus `changes.json` (hero, answer h2 where given, answer paragraph plus "How it works" block by mode, closing CTA, with the documented /login nofollow deviation). All 36 match the worktree byte for byte (script /tmp/rv116/verify.py: files 36, bad 0).
- `git diff --name-only HEAD` matches the 36 `changes.json` files exactly. No extra or missing files, no staged, untracked or ignored strays, and no server.js change. The 4 protected winners and `solutions/index.html` are untouched. `git stash list` is empty. The branch is lane/L5.

## Checks
- The finding is closed on all 36: there is a plain-language hero and answer, rule IDs and file names sit under "How it works" (`<details>` on 35, visible div on crunchyroll for T4-10), and the old 36,019 rule-count CTA is gone on all 36.
- The corrections inside "How it works" hold: no added line mentions `abp_filter_list.txt` or "Venatus/Playwire". "SWEEPR Deepblock" appears on no added line.
- Facts: every one of the 36 CTAs has £1.99 first month, £4.99 a month, £29.99 a year, 5 devices, 7 days, no card and one-click cancel, which matches BRIEF. The 160 cookie pop-ups, 20,000 rules, 229 tags, 18 miners and 10-minute sleep also match BRIEF. No AI-slop, scam or fake-shop claim is added ("slop" only appears in the roblox filename).
- House style: 0 em-dashes added and no hype words ("Ultimate" is only the Ultimate Guitar name).
- Markup: tag balance is unchanged before and after on all 36. The /login links carry rel="nofollow" (20 of them).
- Tests: technical-seo-audit 0 issues (7 warnings, not from /solutions). schema-pricing-parity 0 errors and 13 warnings, same as baseline. gsc guard Healthy: true. In e2e tiers 1-4, the only failures are T1-28, T2-32, T3-18 and T4-09, which need the :4173 dashboard (ERR_CONNECTION_REFUSED). This is environmental and matches exec.md. T1-19 and T4-10 pass.

## Non-blocking notes (out of scope, no change asked)
1. The closing-CTA pill "SWEEPR Deepblock v1.4.1" still shows on these pages. The plan did not include it, so the brand fix is left for another action.
2. Old `abp_filter_list.txt` mentions remain elsewhere in the body (not in the answer box) on 7 of the pages, including crunchyroll, espn, soundcloud, roblox, tiktok, uk-news and x-twitter. These belong to the P0-28 territory or a later pass.
3. Merge note (plan section 4): L6 commit 8988446 touches the same lines on crunchyroll, curseforge and espn. Take L5's version when merging.
