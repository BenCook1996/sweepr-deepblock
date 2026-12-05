# P1-17 exec (lane L5, /home/claude/wt/L5)

## Files changed (2 new, 0 edited)
- `scripts/proof-captures.json` (new, 522 lines, 57 entries): byte-identical copy of `CACHE/impl/P1-17/proof-captures.json` (verified with `cmp`).
- `scripts/insert-proof-captures.mjs` (new, 155 lines): byte-identical copy of `CACHE/impl/P1-17/insert-proof-captures.mjs`.
- No HTML, CSS, sitemap, data/ or image files touched. `website/img/proof/` not created. No placeholder or fake capture images created in the repo. Not committed.

## Deviations from plan
None.

## Tests
1. `node --check scripts/insert-proof-captures.mjs`: PASS.
2. Manifest parses; `57 4 0` (entries, protected, missing files): PASS. `"captured": null` count = 57: PASS.
3. `--check`: `ready: 0, pending: 53, protected skipped: 4, invalid: 0`, exit 0: PASS.
4. Real run: `inserted: 0, pending: 53, protected skipped: 4, invalid: 0`; `git status --short website/` empty: PASS.
5. Fixture test in `/tmp/p117x` only (12-byte RIFF/WEBP fixtures lived only in /tmp, deleted afterwards): imdb + google guide INSERTED; tumblr INVALID (future date, width 0, missing files), exit 1; 1337x and the other 3 protected pages SKIP and byte-identical to source; tumblr page untouched. h2s became "Before and after on IMDb" / "Before and after on Google Search"; guide has one `proofCaptureHeading` section; section/figure/div open/close counts balanced on both pages (7/7, 5/5, 56/56; 8/8, 1/1, 63/63); no "Verified" between markers; second run byte-identical (md5 OK): PASS. `/tmp/p117x` removed.
6. `node scripts/technical-seo-audit.mjs`: exit 0, 133 files, 0 errors, 7 warnings (pre-existing; no HTML changed), "[PASS]". `git status` shows no data/ side effects.
7. Em-dash grep on both new files: no matches: PASS.

7/7 test groups pass.

## Status
Blocked on owner: real off/on captures (see plan.md section 5). Nothing fabricated.
