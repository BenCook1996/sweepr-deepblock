# P2-12 review 1

Verdict: APPROVED (0 blocking issues).

## Checks
- /deals prices vs PRICING_BY_CURRENCY.gbp (server.js:243): £29.99 = annualAmount 2999; about £2.50 = 2999/12 = 2.499; £59.88 = 12 x monthlyAmount 499; £4.99 = monthlyAmount; £1.99 = introMonthlyAmount 199 (unchanged card); £89.99 = suiteAnnualAmount 8999. "About half": 29.99/59.88 = 50.08%. All match. Suite contents (Pro + Sweepr VPN + Sweepr Cleaner) match BRIEF canonical facts. "Save 50%)" and "Save 45%" are gone from the body; no £164.97 anchor added.
- TR-8: only 4 lines inside the 165-188 card block changed; badge, h1, lede ("I" voice), trial and monthly cards, CTAs, hrefs (?plan=annual, ?plan=suite_annual, ?plan=monthly), card order untouched. FKGL low. TR-9: title/h1/meta/og/twitter/JSON-LD untouched. TR-10: no six_month link added (correctly deferred to gate).
- FAQ JSON-LD parity: FAQPage uBOL answer is byte-identical to the visible card text. The history question is not in the JSON-LD (nothing to sync). All JSON-LD blocks in the 4 files parse. Strings are byte-identical to L3 bea4db0 (history) and L5 909d4a7 (uBOL), so merge resolution is trivial.
- Hub hero internal links: removed hero buttons' targets are still linked elsewhere on each page: guides has /tools/browser-ram-calculator 1, /benchmarks 2, /vs/total-adblock 3, /pricing 4, /tools/test-lab 5; solutions has 1/2/3/4/3 respectively. No target became orphaned on either hub. New text link is underlined, emerald-700 on white, min-h 44px tap target.
- LinkedIn h2: already "Can an extension hide LinkedIn ads?" in L5 c1326c2 (P1-16); correctly not edited here.
- No em-dashes added; no protected winner touched; no sitemap/IndexNow/noindex change.

## Tests (re-run by reviewer)
- technical-seo-audit: PASS 100%.
- schema-pricing-parity-audit: 0 errors, 13 pre-existing warnings (none on changed pages).
- gsc-consolidation-redirect-guard --check --strict: Healthy true.
- node --test 3 suites: 45 pass, 1 fail (E20, Windows-only, ignored).
- No JS files changed, so no node --check needed.

## Non-blocking notes (follow-ups, not this action)
1. deals.html head (meta/og/twitter/JSON-LD) in this lane still says "Save 50%" / "4 apps"; fixed in lane L1 (P0-17 d163eda) and arrives at merge.
2. Sitewide mobile-drawer "Save 50%" pill (nav.js and static copies, incl. deals.html:151) still has no visible base; needs a template-wide action.
