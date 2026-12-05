# P1-10 review 1 (independent critic)

Verdict: APPROVED

Checked
- Diff: exactly 18 files under website/guides/ (126+/126-). On each, #glueStatusCard is gone from the top of <main> and re-inserted directly after the answer box (17 guides) or directly after </header> (hub, which has no answer box; TR-31 forbids bottom of <main>). The "Tested against live ad scripts..." <p> is removed; date line and "v1.4.1 Live" pill kept. id="glueStatusCard" and id="glueVerifiedText" kept, 1 per file.
- Markup: moved block is balanced (div > div > 2 spans), same classes; no stray tags.
- Leftovers: "Tested against live ad scripts" now in 0 guide files (still on /setup/* and other non-guide pages, which are out of scope for this action). Card is never the first child of <main>.
- Guardrails: TR-31 met (re-ran measure.mjs at 390x844: 18/18 firstInMain HEADER, h1 in fold, 17/17 answer box in fold, card follows answer box). TR-36 respected: no dates changed, no bulk bump; date alignment is owned by P2-4 (lane L5). No title/h1/meta/canonical/JSON-LD/sitemap/noindex change. No protected winner touched. No analytics or funnel params touched.
- Links: removed /tools/test-lab link; every guide still links /tools/test-lab 3-5 times.
- Copy: only a deletion; no new copy, no invented facts. The removed sentence was a generic Swap Test failure.
- Tests (re-run by reviewer): technical-seo-audit PASS; node --test 45/46 (E20 Windows-only); e2e tiers 1-4 all pass except the four :4173 dashboard tests (T1-28, T2-32, T3-18, T4-09), ERR_CONNECTION_REFUSED, environment-only and pre-existing. T1-11, T3 glue-card and T4 guide checks pass. data/ untouched.

Issues: none.

Notes (non-blocking)
1. Merge note: lane L5 (P2-4) may edit the glueVerifiedText date on the same 18 files; keep this action's position and P2-4's date.
2. The moved block keeps the original indentation style of the file (first line at column 0), matching the surrounding unindented <header>/<section> lines. Cosmetic only.
