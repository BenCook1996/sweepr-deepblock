# P1-14 review 2

Verdict: APPROVED (0 issues). Commit is still pending: see "Approval steps not done" below.

## Round-1 issue 1 (subline truncated at 360px): fixed

- The copy button now uses `!px-2` on all 12 pages (12 identical button lines in the diff). `!px-3` is gone.
- `!px-2` exists in the compiled CSS. `website/sweepr-tailwind.min.css` (linked as `sweepr-tailwind.min.css?v=20261122`) contains `.\!px-2{padding-left:0.5rem !important;padding-right:0.5rem !important}`. The computed paddingLeft is 8px on every page, so the class applies.
- I re-measured myself in headless Chrome 158, on the lane server at :3919 with mobile emulation. My harness is `/tmp/rv114t/r4.mjs`. Result: 24 of 24 OK, 0 fails, across all 12 pages at 360x780 and 390x780.
  - The subline fits on every page, with scrollWidth <= clientWidth and no ellipsis. Examples: librewolf 165/165, google-chrome 168/168, brave 163/163, ungoogled 163/163, waterfox 163/163. The 5 pages that truncated in round 1 all fit now, and "LibreWolf runs on desktop only" shows in full.
  - The copy button is 139x48. That is the same width as the baseline "Install Now", and the tap target is at least 44px. The label sits on one line (24px).
  - The bar is 69px, the same as before, so the footer `pb-24` clearance holds and the footer is not covered. There is no horizontal overflow, and the "Install Now" button is hidden.
  - At 768 and 1440 the bar is still hidden on desktop.
- The critic-final sublines are unchanged.

## Regression checks

- The inline script is byte-identical on all 12 pages (one md5). `node --check` passes on all 12 extracted scripts.
- The diff has no title, h1, canonical or sitemap lines.
- `node scripts/technical-seo-audit.mjs`: PASS (100%).
- The three node --test suites: 45/46. The only failure is E20, which needs Windows.
- Optional notes A and B from round 1 were left as they are. That is acceptable, because neither was blocking.

## Approval steps not done

- The session permission classifier denied `git checkout -- data/` (the test-rewritten `data/ab-experiments-state.json` is still modified in the lane). It also denied `git add website/setup/ && git commit`.
- So the lane is approved but not committed. result.json is not written and apply.py has not been run.
- Someone with permission needs to do three things:
  1. Discard `data/` and commit only `website/setup/` (12 files).
  2. Write result.json. Use status "done" and ownerStep null. For regrades, use `to` = the current grade: arc D, brave C, chromium C, floorp D, google-chrome C, librewolf C, opera-gx C, orion D, ungoogled C, vivaldi C, waterfox C, zen C. In `resolved`, list three items for each page: the mobile responsive "cannot be installed from a phone" issue, the P1 action "Mobile fallback for a desktop-only browser", and the sticky-bar aiTell id from the plan table.
  3. Run apply.py.
