# P0-29 exec notes

Applied with `python3 -I CACHE/impl/P0-29/apply_edits.py /home/claude/wt/L6` -> `OK: 9 replacements across 3 files`. Not committed.

## Files changed (3 files, 9 replacements)
- website/guides/strip-utm-fbclid-gclid-tracking-links.html: 4 (E1 answer box utm-AT2 final, E2 "One exception" paragraph after the parameter list, E3 setup step 2 test microcopy, E4 TechArticle dateModified 2026-12-05). diff: +4/-3 lines.
- website/faq/how-229-url-tracker-stripping-works.html: 3 (E5 visible disclosure paragraph, E6 FAQPage acceptedAnswer parity, E7 Last Updated Dec 5, 2026).
- website/privacy.html: 2 (E8 "Link Tags on My Own Sites" bullet, E9 Last updated 5 December 2026).

## Deviations
- None in the code. Test 1 expectation: the plan said the guide would show 2 matches of "keep their tags"; the actual count is 3 because E1 (answer box), E2 and E3 all contain the phrase. That is the plan's own text, so this is a miscount in the expectation, not a change.

## Test results
1. grep "keep their tags": guide 3, FAQ 2 (body + JSON-LD), privacy 1. PASS.
2. JSON-LD parse (node script on all `application/ld+json` blocks): guide 1/1, FAQ 1/1, privacy 1/1 parse. PASS.
3. Em-dashes: guide now 3 (was 4; remaining three are pre-existing, out of scope); added lines contain 0. PASS.
4. `node scripts/technical-seo-audit.mjs`: "[PASS] All Technical SEO, Crawlability, and PageSpeed checks passed", exit 0 (pre-existing informational items listed, e.g. robots.txt vpn-concepts, unrelated).
5. `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (pre-existing price-context warnings on /pricing and /vs/total-adblock, unrelated).
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail = E20 (spawnSync powershell ENOENT, Windows-only, ignored per ROLES).
No data/*.json or extension/_metadata side effects (git status shows only the 3 HTML files).
