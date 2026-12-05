# P0-11 review 1 (independent critic)

Verdict: APPROVED

Checked
- Diff: 9 files (6 /videos pages, MV3 guide, T1-16, T3-16), matches plan and exec notes. No data/ or extension/_metadata side effects.
- Finding closed on every target: `grep -c VideoObject website/videos/*.html` = 0 on all 6 (TR-64 verify). Each page's ld+json now parses and holds only BreadcrumbList. No "pending human upload", "recorded by Benjamin Cook", "Verbatim Transcript" or "Recording status" left anywhere in website/. Each watch page has one status line under the header ("This demo is not recorded yet. Here is the script I will film."), the old amber box is gone (so the repeated "AI avatars" sentence now appears only once, on the hub). MV3 guide has no /videos link.
- Copy matches the critic-approved finals: videos-AT2, AT3, AT4; watch-page AT1 ("What the video will show") and AT3 ("Script" + note). "Script" instead of the action's "shot list" is correct (the section is a spoken script). No em-dashes, first person, short sentences.
- Guardrails: titles, metas, og/twitter, h1s, canonicals, robots noindex, sitemap and IndexNow untouched (TR-63/TR-64). No protected winner touched. CTAs/params unchanged. Heading id `transcriptHeading` and aria-labelledby kept; new status is a plain <p> with sufficient amber-950 on amber-50 contrast.
- Tests (run by reviewer): node --check on both changed test files OK; technical-seo-audit 100% PASS; gsc guard --check --strict rc 0; run-all tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skip). T1-16 and T3-16 pass. The 4 failures are the :4173 dashboard tests (no local dashboard server); unrelated.

Non-blocking notes (no change required)
1. T1-16's `assert.match(html, /script/i)` is always true (every page has a <script> tag). A stronger check would be `/id="transcriptHeading"[^>]*>Script</`. Harmless; the doesNotMatch and VideoObject checks carry the test.
2. Out of scope, left for other actions: hub card blurbs "Watch me ...", h1/meta (held by TR-64; AT5/AT6), /videos links at vs/total-adblock.html, benchmarks.html and tools/test-lab.html, transcript body claims (eat gigabytes, near £99, Test Lab check names).
