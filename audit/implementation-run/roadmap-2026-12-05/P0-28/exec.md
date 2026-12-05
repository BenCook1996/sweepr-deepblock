# P0-28 exec notes

Lane L6, worktree `/home/claude/wt/L6`. Not committed.

## Files changed (13)
Applied with `apply_edits.py` (output: `OK: 36 replacements + 1 line deletion across 13 files`), then one manual follow-up on the Arc page (see Deviations).

- website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html (7 edits)
- website/guides/index.html (1)
- website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html (1)
- website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html (1)
- website/solutions/crunchyroll-anime-streams-block-video-ads.html (2 + 1 line deleted)
- website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html (7 occurrences)
- website/solutions/espn-sports-streaming-block-video-ads.html (2)
- website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html (4; protected winner, only lines 187, 201, 212, 222 touched)
- website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html (4)
- website/setup/arc-browser-windows-mac.html (4 net; see Deviations)
- website/setup/brave-browser-deepstealth.html (1)
- website/videos/auto-reject-cookie-banners.html (1)
- website/videos/test-lab-8-of-8-walkthrough.html (6 occurrences)

## Deviations from the plan
1. Arc source link dropped. The plan adds a link to `https://x.com/arcinternet/status/2113301454597640570`, but plan.md says the planner could not reach x.com and took the ID from press articles. No fetch of that URL, nor of the TechCrunch fallback, is recorded in plan.md as a verified fetch. Per the run's rule (cite only URLs the planner verified by a recorded fetch; otherwise drop rather than cite), no link was added. The intro line :174 is therefore unchanged from the original.
2. Arc wording made source-neutral. Because no source is cited, the new bullet :189 and FAQ :238 do not add new unsourced details from the press reports ("on Mac and Windows", "Arc accounts close"). They now read "The Browser Company has scheduled Arc to shut down on December 22, 2026." This repeats the date already on the page (pill, h1, intro), which TR-53 says must stay before the gate. The unsourced 15 December cut-off and the server-authentication mechanism are still removed, as planned (0 matches left).
   Owner step (optional): if the owner confirms a source for the 22 December date, a later action can add the link.

All other edits match edits.py exactly.

## Test results
- Apply check: OK; `git diff --stat` = 13 files, 42+/43- before the Arc follow-up.
- Leftover greps: all 0 (ABP/abp_filter on 4 files; Playwire on CurseForge; "December 15|server authentication|x.com/arc" on Arc; "across all Fandom|domain-wide selector"; "live 0 to 100|no leftover tracking cookies|unified Pro sync").
- Em-dashes: 4 on removed lines, 4 on added lines, all pre-existing text on the same physical lines (Arc :184 "No—Arc", Brave :189 "all you need—read"). No new em-dash introduced.
- Fandom protected winner: diff hunks only at 187, 201, 212, 222; title/h1/canonical unchanged.
- JSON-LD parse: CurseForge 1/1 ok, Test Lab video 1/1 ok.
- technical-seo-audit.mjs: PASS, output identical to a clean-stash baseline.
- gsc-consolidation-redirect-guard --check --strict: Healthy: true, 0 broken/loops/conflicts.
- node --test extension-fixes, security-20-pentest, trial-and-cmp: 45/46 pass; the 1 fail is E20 (Windows-only, ignored per ROLES).
- e2e tier 1: 27/28 pass, incl. T1-11 and T1-16. The 1 fail is T1-28 (`fetch failed` on localhost:4173 dashboard server, which is not running here; unrelated to these HTML edits).
- No data/ or extension/_metadata side effects left in the worktree.

## Iteration 1 (fixes for review-1.md)
1. X/Twitter guide :193: removed ` (and <code>abp_filter_list.txt</code>)` from the Static rule #47 bullet; rest of the bullet unchanged. Line :194 (P0-27 / L5) not touched. `grep -c abp_filter` on the file: 0.
2. Brave setup :189: replaced the "what Shields does not do" sentence with the reviewer's wording: "On Brave, the part I built adds to Shields: it clicks Reject on 160 cookie consent tools, cuts 229 tracking tags from links, and lets you zap page elements you pick. There is no shopping-review scanner." No claim that Shields lacks these features. No URLs or third-party claims added.

Tests: technical-seo-audit PASS; gsc-consolidation-redirect-guard --check --strict Healthy: true, Broken 0. No JS changed. data/ and extension/_metadata reset. Still 13 files changed, nothing committed.
