# D1 review 2: Pricing and legal

Reviewer: independent critic. Worktree /home/claude/wt/DEC. Base 5014e00, commit 4ac99d3 (39 files, 277+/104-).

## Verdict: APPROVED

All 4 issues from review-1 are fixed. I checked the files and ran the tests myself.

## Round-1 issues

1. **Renewal card covers the 6-month plan: fixed.**
   - "Yearly and 6-month plans renew at the same price. Cancel in 1 click." appears in all 7 files. The card is on website/vs/index.html, not root index.html, as the iterator noted.
   - The old narrower line has 0 leftovers.
2. **Failed-payment copy now holds for any retry window of 7 days or more: fixed.**
   - The terms §3 bullet, the refund.html Failed Payment bullet and the pricing.html FAQ answer match the wording review-1 asked for.
   - "cancelled and Pro stops" has 0 hits in website/ and server.js.
   - The P1-1 owner step says "retry window of at least 7 days" and "cancelled after the last failed retry".
3. **Refusal tests: fixed.** The `D1: billing_home with a licence key only is refused` test now also covers 2 more requests. Each one asserts 401 `email_code_required` and no new Stripe call.
   - A POST with lookup, email and key in the body and no cookie.
   - A key-minted session, with `amr` asserted undefined.
4. **Registry logging: fixed.**
   - TR-162 is appended to tribunal.md in the house format, with exact old and new strings for all 5 pages.
   - The `CL-D1-2026-12-05` changelog entry is in protected-registry.json. That diff is +5 lines only, and the JSON parses.
   - No seo baselines were added for held routes.

## Tests (run by reviewer)

| Check | Result |
|---|---|
| `node --check` server.js and website/nav.js | OK |
| p0-23-billing-session, p1-3-portal-billing and p1-1-payment-grace | 28/28 pass |
| extension-fixes, security-20-pentest and trial-and-cmp | 46/47 (E20 is Windows-only, expected) |
| technical-seo-audit | PASS |
| schema-pricing-parity | 0 errors, 1 warning (£89.97 on /pricing, already there before D1) |
| gsc-consolidation-redirect-guard --check --strict | Healthy true, 0 broken, loops or conflicts |

Greps:
- "Locked-In", price-lock and "Prices may change" across website, server.js and extension: 0 hits.
- "Typical Competitor" and USD figures on the vs, pricing and benchmarks pages: 0 hits.
- terms.html has 0 em-dashes. The address, the `price-changes` and `suspension` ids, the immediate-supply consent and the 5 December 2026 date are all present.

There was no data/ or extension/_metadata drift after the test runs. `git checkout -- data/` and `rm -rf extension/_metadata` both ran and changed nothing.

## Records

I updated result.json for 7 actions, with completedAt 2026-12-05 13:06 UTC and commit 4ac99d3 added. Every regrade `to` is set to the page's current grade, except one deliberate change:

| Action | Status | Remaining owner step |
|---|---|---|
| P0-31 | done | None. The owner chose removal. |
| P1-19 | done | None. The owner chose to show no competitor price. |
| P1-31 | partial | Move the terms date if deployed later. Send notices by hand. Optional lawyer's read. |
| P0-2 | partial | CRM reminder and marketing config. Stripe test of the metadata. |
| P1-1 | partial | Stripe retry window of at least 7 days, then cancel after the last failed retry. Emails, webhooks, the reminder bullet, CRM grace_until, the extension release. |
| P0-23 | partial | Portal config with payment method, invoice history and customer info on. Test card update and invoices. |
| P1-3 | partial | Portal plan switching. Test-mode run. OTP enumeration check. |

The one deliberate regrade is **terms, C to B**. The P1-31 C rationale named only two things holding it back: the missing trader address and the held clauses. Both are now live. The remaining audited items on the page (missing clauses, consent wording, price-change clause) are resolved. It is not an A, because the page is plain rather than exemplary and has had no legal read.

Other pages stay at their current grade:
- pricing D
- order F
- refund C
- login C
- home C
- vs D
- vs__total-adblock D
- vs__pie-adblock D
- vs__adblock-plus C
- benchmarks D
- reddit C
- videos__total-adblock-cancel-comparison F

## Grade distribution after apply.py

| | A | B | C | D | F | Mean GPA |
|---|---|---|---|---|---|---|
| Before | 0 | 0 | 62 | 73 | 7 | 1.39 |
| After | 0 | 1 | 61 | 73 | 7 | 1.39 |

Only terms moved, from C to B. No other page's grade was reverted. Action counts are now 46 done, 31 partial and 4 blocked.
