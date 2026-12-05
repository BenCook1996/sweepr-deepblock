# P0-14 review 1

Verdict: APPROVED (0 blocking issues).

Scope checked: `git -C /home/claude/wt/L1 diff` (2 files: website/index.html 1 line, website/pricing.html 8 changes), plan.md, exec.md, pages/home.json, pages/pricing.json, TR-81.

## Checks
- Audit finding fixed on both targets: home hero microcopy under the CTA now states the day-8 gate (home-AT8); pricing intro (pricing-AT2), #compare "Day 8 Without a Key" column with "Paused" on all 4 rows, and Pro section intro (pricing-AT6) all state it.
- Copy is verbatim the critic-approved `final` of home-AT8, pricing-AT2 and pricing-AT6 (compared string by string). Home keeps the /pricing link (same href and classes). Bold moved to the day-8 sentence; fine.
- Facts: £1.99 month 1 then £4.99, 14-day refund, 6-month plan exists (pricing.html plan cards and JSON-LD). "Yearly and 6-month plans renew at the same price" is the critic's per-plan rewording of the existing price-lock line; flagged in plan for P0-31 coordination. Day-8 gate matches existing FAQ wording and planner's code check (ad/tracker rulesets on proActive, cookie reject, scroll unlock `isEntitled`, tab hibernation `requiresPro`).
- Guardrails: no `<title>`/`<h1>` lines in diff (TR-81, SEO-pricing). No `data-ab-paywall-*` element touched. Funnel URLs and ids (`/download`, `/order?plan=annual`, `tableProCtaBtn`) unchanged. No sitemap/IndexNow/noindex change.
- Markup: every `<tr>` in #compare has 4 cells (thead 1, tbody 4, tfoot 1). Table sits in `overflow-x-auto`, so the extra column scrolls on mobile rather than overflowing the page.
- House style: no em-dashes added, UK English, short sentences, no hype.
- Leftovers: old strings ("Every fresh install gives you 7 days", "I keep your renewal price the same every year", "keep all filters active") gone from both files.
- No JS changed, so `node --check` not applicable.

## Tests (run by reviewer)
- technical-seo-audit: PASS. schema-pricing-parity: 0 errors, 13 warnings (pre-existing competitor/context prices). gsc-consolidation-redirect-guard --check --strict: Healthy true.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 45/46, only E20 (Windows powershell, ignored).
- e2e tiers 1-4 on lane: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (+1 skip). Failures: T1-28, T2-32, T3-18, T4-09 (localhost:4173 dashboard not running, environmental) and T2-20.
- Baseline (git archive of HEAD 53a50b4, tiers 1-2): identical failures. T2-20 fails at baseline with the same message "Mobile tap targets < 48px on /order: a:/login", so it is pre-existing and not caused by this change.
- T1-10 (/vs/total-adblock LongTask) that failed in the executor run passed on both the lane and the baseline in the reviewer's runs: flaky timing on a page this change does not touch.

## Non-blocking notes
1. Home link text "Plans" is short; it is the critic-approved final and sits in a sentence that gives context, so it is accepted.
2. If P0-31 ends without the owner committing to the renewal price lock, P0-31 must drop "Yearly and 6-month plans renew at the same price." from the pricing intro (already noted in plan.md).
