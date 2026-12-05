# P2-13 review 1

Verdict: APPROVED. Status: blocked (TR-19 time gate, ~24 Dec 2026).

## Scope check
- Lane diff is exactly 3 paths: `OPERATOR_CHECKLIST.md`, `audit/implementation-run/OPERATOR_CHECKLIST.md` (identical, `diff -q` clean) and the new `audit/implementation-run/gate-P2-13-faq-duplicates.patch` (byte-identical to the CACHE copy).
- No change under `website/`, `server.js`, `scripts/`, `website/sitemap.xml` or IndexNow. Nothing goes live now, as TR-19 requires ("decide at the gate review, not before").
- Checklist edit: "12 Wave 1" -> "10 Wave 1 ... left after the P2-13 decision" (12 FAQ pages on disk, so 10 is right) plus a TR-19 decision item with default, data-based override, "Never 410", apply command, hand-edit fallback and post-deploy check. 0 em-dashes in added lines. Plain English.

## Patch check (applied with `git apply --3way` in throwaway worktree /tmp/rev-P2-13, now removed; no git stash)
- Applies cleanly to lane HEAD d5432de. Touches 5 paths: server.js (+2 EXPLICIT_CONSOLIDATION_REDIRECTS, -2 KEPT_HTML_ROUTES), scripts/faq-next-steps.mjs (-2 CONFIG entries), website/faq/index.html (-2 cards, -2 JSON-LD Questions; JSON-LD still parses), 2 page deletions.
- Matches TR-19 default: 301 /faq/14-day-refund-policy -> /refund, /faq/sweepr-deepblock-vs-ublock-origin-lite -> /vs/ublock-origin-lite, never 410, out of the gate set. Protected /refund and /vs/ublock-origin-lite untouched.
- No other site page links to the two URLs (grep: only the hub, the pages themselves and audit data).

## Tests (patched worktree)
- `node --check` server.js and faq-next-steps.mjs: pass.
- `faq-next-steps.mjs --check`: all 10 up to date.
- GSC guard --strict: Healthy true, explicit 301s 11, loops/chains/broken/410 conflicts 0.
- technical-seo-audit: PASS (robots `missing_vpn_concepts_disallow` note is also on baseline).
- Local server smoke: both URLs plus `/`, `.html`, upper-case and `?ref=x` forms give a single 301 to the right target; /refund, /vs/ublock-origin-lite, /faq, /faq/how-to-cancel-sweepr-deepblock 200; remaining held FAQ still `X-Robots-Tag: noindex, follow`; hub has 0 links to the old URLs.
- e2e tiers 1-4: 88 pass, 4 fail (T1-28, T2-32, T3-18, T4-09, all need the :4173 dashboard, same set as the executor's baseline). T1-18 passes with 10 FAQ files.

## Issues
None blocking. Note for the owner: other lanes edit website/faq/index.html (P2-12, TR-23), so the hub hunk may need `--3way` or the hand-edit list at the gate.
