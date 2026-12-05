# P0-10 review 1 (independent critic)

Verdict: APPROVED

Checked
- Diff: 37 files under website/solutions, 102+/102-; every changed line is the verifiedCapturesHeading h2 or a figcaption in that section. id, aria-labelledby, img/src/srcset/alt untouched.
- Finding fixed: no /solutions captures h2 says "Verified" except fandom and investing (protected, conflict logged, correct per guardrail). 1337x has no gallery. No figcaption anywhere in /solutions says "verif" except fandom/investing.
- My own script over every figure in the section on the 36 unprotected pages: every slide-1/2/3/5 figure carries "Store mock-up: ", no slide-4 figure does (left for P0-7/L4), no alt text says "verified" or "screenshot". Count 60.
- New h2 copy matches critic finals where they exist (imdb AT11, espn AT9, geeksforgeeks AT13 spot-checked); derived ones follow the same approved pattern. Never calls mock-ups "screenshots" (critic rule). No em-dashes, plain UK English, passes the Competitor Swap Test (site-specific "none taken on <site>").
- Guardrails: TR-128 honoured (geeksforgeeks: h2 line only, 1-line diff). TR-120/124/133 pages untouched. No title/h1/slug/meta/sitemap/IndexNow/noindex change.
- Tests (run by me): technical-seo-audit PASS (same pre-existing robots.txt warning); node --test 45/46, only E20 (Windows powershell, pre-existing). No JS changed, so no node --check needed. Side effects discarded.

Non-blocking notes
1. conflict-CL-notes-winners.md C2 said the investing slide-4 caption is at :256; in current code :256 is the Task Manager caption and the slide-4 caption is :242. Corrected the note in place so the tribunal is not misled.
2. Pre-existing unescaped "&" in "Total Tab & RAM Tamer" captions (valid in HTML5); not in scope.
3. Deviation 2d (rename instead of [DELETE] on 20 pages) is reasonable: the gallery also holds real captures and P1-17 reuses the slot.
