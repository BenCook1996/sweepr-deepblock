# P1-20 exec notes

Lane: /home/claude/wt/L2 (HEAD d0f1b09). Not committed.

## Files changed (19: 18 modified + 1 new)
- NEW `scripts/faq-next-steps.mjs`: TR-20 per-page CONFIG for the 12 FAQ answers; rewrites the single `nextStepHeading` section, adds `support-intent` body class + `style.css?v=20261205` on supportIntent answers; `--check` mode (exit 1 if out of date). Run wrote 12/12; `--check` then exit 0 (idempotent).
- 12 `website/faq/<answer>.html` (via script). Cancel and refund FAQs also got the body class + CSS version.
- `website/faq/index.html`: "Ready to Test Sweepr DeepBlock?" section replaced with "Still have a question?" (Email me -> /support, Start 7-Day Free Trial, Customer Portal; More: pricing / test lab / benchmarks), exactly per plan 3.2.
- `website/support.html`, `refund.html`, `privacy.html`, `terms.html`: `support-intent` body class + `style.css?v=20261205`.
- `website/style.css`: appended the 3 P1-20 rules (plan 3.3).
- `website/support.html`: h1 "Get help with Sweepr DeepBlock", hero p, sidebar hours (UK time). Title, meta, ContactPage JSON-LD, h2/h3, form untouched.
- `website/refund.html`: card trio deleted; AT1, AT4, AT5, "1-click cancel online:" label, AT6, AT7, AT8 ("Cancel or manage my plan"). Section 4 "1 working day" line and the P1-1 Failed Payment bullet / "Cancel renewal" wording left intact.

## Deviations
None. Earlier lane work (P0-30 cancel FAQ copy, P1-1 failed-payment bullet, P1-3) untouched: only the next-step section, body tag and CSS link changed on FAQ pages. FAQ JSON-LD byte-identical to HEAD on all 13 FAQ files (visible answer text above the next-step block unchanged).

## Tests
- `node --check scripts/faq-next-steps.mjs`: pass. `--check`: exit 0.
- Crawl diff (temp script /tmp/p120-check.mjs, not committed): 13/13 FAQ files lose 0 internal hrefs vs HEAD; /pricing and /benchmarks in `<main>` on all 12 answers; /download in `<main>` on the 10 normal answers; no trial CTA in `<main>` on cancel/refund; JSON-LD identical.
- Greps: `support-intent` on exactly 6 pages; `mobileStickyDownloadBtn` still 1 per page (markup untouched); 0 `data-sweepr-related`; 0 "Try or Compare Sweepr DeepBlock Next"; em-dash counts unchanged on every file (terms.html 1 -> 1, pre-existing).
- refund.html: FKGL 5.16, 0 em-dashes, 1 h1, 0 heading skips; "14-day refund" present. support.html: FKGL 4.26 (baseline 4.47), 0 em-dashes, 1 h1, 0 skips, ContactPage present.
- `node scripts/technical-seo-audit.mjs`: PASS (exit 0).
- `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy, exit 0.
- `node --test extension-fixes / security-20-pentest / trial-and-cmp`: 45/46 pass; 1 fail = E20 (needs powershell, Windows-only, ignored per ROLES).
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip). All 4 failures are the :4173 audit dashboard tests (T1-28, T2-32, T3-18, T4-09: fetch failed / ERR_CONNECTION_REFUSED on localhost:4173; dashboard server not running in this environment, unrelated to this change). T1-18 passes.
- Test side effects: `git status` shows no data/ changes and no extension/_metadata after the runs (nothing to discard).
- Optional 390px visual check not run.

## Iteration 1
- Review-1 issue 1 (how-many-devices next-step misstated licence limit as "5 browsers"): updated `scripts/faq-next-steps.mjs` CONFIG for `how-many-devices-one-license` to heading "Use one key on up to 5 devices" and intro "One Pro key covers up to 5 browsers or devices. Start the 7-day trial, then pick the plan that suits you." Re-ran the script (wrote 1 of 12 answers: `website/faq/how-many-devices-one-license.html`).
- No leftovers of "Cover all 5 browsers" / "works in 5 browsers" in website/ or scripts/.
- Tests: `node --check scripts/faq-next-steps.mjs` ok; `node scripts/faq-next-steps.mjs --check` exit 0 ("all 12 FAQ answers up to date"); technical-seo-audit PASS. No data/ or extension/_metadata side effects.
