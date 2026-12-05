# P0-11 exec notes (lane L5, /home/claude/wt/L5, not committed)

## Files changed: 9 (matches plan)
- website/videos/*.html (6): VideoObject node removed from the @graph via JSON parse/filter/stringify; BreadcrumbList kept byte-for-byte.
- 5 watch pages (auto-reject-cookie-banners, block-youtube-ads-chrome-mv3, tab-ram-tamer-demo, test-lab-8-of-8-walkthrough, total-adblock-cancel-comparison): new status line right after </header> ("This demo is not recorded yet. Here is the script I will film."); old amber "Recording status" box deleted; h2 "Video Walkthrough Preview" -> "What the video will show"; h2 "Verbatim Transcript" -> "Script" (id kept); note -> "This is what I'll say on camera. I'll swap in the real transcript after I record."
- website/videos/index.html: intro, h2 "How these videos are made", policy line replaced with plan copy (videos-AT2/AT3/AT4 finals).
- website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html: 3-line "Watch: ... Walkthrough" link block deleted.
- tests/e2e-seo-master/tier1-seo-master.test.mjs (T1-16) and tier3-combinations.test.mjs (T3-16): flipped to forbid fake VideoObject (allowed only with a real video-file contentUrl), forbid "recorded" claims, and forbid /videos link in the MV3 guide.
All replacements were scripted with an exactly-once match check; every pattern matched exactly once.

## Deviations
None. Titles, metas, h1s, canonicals, robots noindex, sitemap untouched.

## Tests
- grep -c VideoObject website/videos/*.html: 0 on all 6 (TR-64 verify). PASS
- grep "pending human upload|recorded by Benjamin Cook|Verbatim Transcript|Recording status" website/: 0 hits. PASS
- MV3 guide href="/videos/": 0 hits. PASS
- "This demo is not recorded yet": 1 on each of 5 watch pages, 0 on index. PASS
- JSON-LD parses on all 6; @graph = [BreadcrumbList] only. PASS
- node --check on both test files: PASS
- technical-seo-audit.mjs: PASS (100% compliance). gsc-consolidation-redirect-guard --check --strict: Healthy true, rc 0.
- e2e run-all tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). T1-16 and T3-16 PASS. The 4 failures are all the
  ":4173 Dashboard" tests (T1-28, T2-32, T3-18, T4-09), failing with "fetch failed" because no dashboard server is running on localhost:4173. They are environmental and not related to this change.
- No data/ or extension/_metadata side effects in git status.
