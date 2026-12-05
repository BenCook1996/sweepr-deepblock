# P2-4 review 1 (FINAL lane, base 19698a6)

Verdict: APPROVED. 0 blocking issues.

## What I checked (independently, own scripts in /tmp/p24rev, not the planner's)
1. Diff scope: 66 modified files, all under website/ (13 faq, 17 guides, 15 setup, 20 solutions, pricing). No protected winner (1337x, fandom, geeksforgeeks, investing-tradingview, thorium, brave-macos-apple-silicon), glossary, sitemap or JS file touched. Outside JSON-LD, the only changed line on any file is the `#glueVerifiedText` span (id and classes kept).
2. JSON-LD parses: 133 blocks on all website/**/*.html, 0 parse errors. Structural deep diff HEAD vs worktree, per file: only the planned keys change.
   - faq (13): `@graph` 2 -> 1 nodes; BreadcrumbList identical to HEAD; no FAQPage/Question/Answer left anywhere on the site (grep `"FAQPage"` in website/: 0). Visible Q&A unchanged. Matches TR-23 (held FAQ pages only; 1337x not touched, it has no FAQPage).
   - solutions (20, exactly the TR-59 list): `SoftwareApplication.url` -> `https://sweeprdeepblock.com/`, `@id` still `#software`; monthly Offer gains `description` "First month £1.99, then £4.99/month" (TR-59 verbatim). Other offers and AggregateOffer (1.99-89.99, 4) unchanged.
   - setup (15, thorium/brave-macos excluded): AggregateOffer -> single Offer, 1.99 GBP, "First month, then £4.99/month" (TR-51 verbatim), url /order?plan=monthly (funnel param kept). No AggregateRating/Review added.
   - pricing: monthly Offer gains priceSpecification SalePrice 1.99 + ListPrice 4.99 GBP (TR-96 schema part). AggregateOffer shape, title, h1, canonical unchanged.
3. Prices vs `PRICING_BY_CURRENCY.gbp` in server.js (intro 199, monthly 499, six-month 1999, annual 2999, suite 8999): every GBP price in the changed JSON-LD matches. schema-pricing-parity-audit: 0 errors (1 pre-existing £89.97 warning).
4. Cards vs schema: on all 32 guide/setup pages the visible card date equals `TechArticle.dateModified` (28 at 2026-12-05 / "Last updated 5 Dec 2026", 4 at 2026-11-26 / "Last updated 26 Nov 2026"). No leftover 2026-11-23 on these pages; no og/article modified-time meta to conflict.
5. Date rule sampled against git (my own word-diff of visible text from `<h1` to `</main>`, scripts removed):
   - google-search-2026 (origin /tmp/sdb-hist): e32bbed 26 Nov changes rule counts (283 -> 36,019) = content. 67d09bb and 56b0b38: 0 hunks. b9698ad: only adds Next Steps block. 7ec2cfe: only v1.4.0 -> v1.4.1. e6ad94e: CTA label only. This run (471d209..HEAD): brand casing, card move, closing CTA replacement and Next Steps removal. Under the stated rule, 26 Nov is correct.
   - malvertising, yahoo-finance, bypass-anti-adblock (this run): same pattern (brand/feature renames, card, closing CTA). 26 Nov is correct.
   - fix-high-cpu @384b0e2: adds "(Control+Shift+Z on Mac)" to an instruction, so it counts as content. tab-freeze @384b0e2: 5 instruction edits. cookie-banners-uk @dbcd1c4: Safari claim corrected. youtube-mv3 @384b0e2: install-first step. temu-shein @8988446: mechanism claims rewritten. kiwi and zen setup @f5db1ca: hero and steps rewritten. All are content commits authored 2026-12-05.
6. Tests (run by me): check.mjs PASS; FAQPage 0 / BreadcrumbList 1 on all 13 faq pages; technical-seo-audit PASS; gsc guard Healthy: true; node --test 52 pass / 1 fail (E20, Windows-only); e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 +1 skip. Failures are only T1-28, T2-32, T3-18 and T4-09 (the :4173 dashboard is not running here, a known environment issue). T1-11 (card id, no client-side rewrite) passes. No JS files changed, so there was nothing for node --check.
7. House style: the card copy is plain, with no em-dash or hype words. Dropping "(v1.4.1 release tests)" avoids claiming a test run that has no record.

## Non-blocking observations (owner / later)
- a. On the 4 pages dated 26 Nov, P1-11 rewrote the closing CTA with page-specific claims and the day-8/price line. The plan's rule leaves closing CTAs out of the measured region, and TR-36 is about the article body, so 26 Nov is defensible. If the owner treats CTA copy as body, these 4 pages would move to 5 Dec.
- b. On those 4 pages, body text that says v1.4.1 sits under a "Last updated 26 Nov 2026" card. This is true: the version sweep is excluded on purpose under TR-36.
- c. sitemap.xml lastmod still says 2026-11-23 for these URLs. ROLES rule 3 leaves it unchanged; the owner may want lastmod to follow dateModified when the sitemap is next regenerated.
- d. The hub cards on guides/index, setup/index, /, /download, crunchyroll and investing-tradingview still say "Last verified 4 Dec 2026 (v1.4.1 release tests)". No ruling covers them here.
- e. Rich Results Test on the 6 sample URLs after deploy (owner step, TR-51/59/96). Also record /pricing GSC impressions and CTR for 14 days (TR-96).
