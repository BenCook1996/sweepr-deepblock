# P0-30 exec notes

Lane: /home/claude/wt/L2 (not committed).

## Files changed (2)
- `website/faq/how-to-cancel-sweepr-deepblock.html`: meta description x3 (description, og, twitter); FAQPage JSON-LD acceptedAnswer text x1 (structure untouched); date pill x1 ("Last updated: 5 Dec 2026"); header lede replaced with 3 paragraphs (AT1, AT2, AT3; /login link rel="nofollow", mailto link); answer card h2 "Full Answer and Verified Details" -> "3 things to know about cancelling", old 2 paragraphs + "Key Facts at a Glance" h3 + 3 bullets replaced by the 3 AT5 bullets. Title, h1, robots, canonical, og:image, next-step block and sticky bar untouched.
- `website/faq/index.html`: cancel card text x1 and its FAQPage JSON-LD acceptedAnswer x1 (faq-AT6 verbatim).

diff --stat: 2 files, 14 insertions, 15 deletions.

## Deviations from plan
None.

## Tests
1. Plan targeted node check: OK (all must/mustNot pass, meta count 3, JSON-LD parses in both files, no em-dashes).
2. `node scripts/technical-seo-audit.mjs`: exit 0, PASS; output identical to pre-change baseline.
3. `node scripts/schema-pricing-parity-audit.mjs`: exit 0, 0 errors, 13 warnings (all pre-existing, none on /faq pages).
4. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: exit 0, Healthy: true.
5. `git status`: only the 2 target files modified; no data/ side effects.
