# P0-17 exec notes

Lane: /home/claude/wt/L1 (not committed). 9 files changed, 30 insertions, 39 deletions.

## Files changed (edits per file)
1. website/nav.js (1): ticker string now static `'36,019 blocking rules + 100 update rules · Cookie banners auto-rejected'`. Fetch, `__sweeprLiveProof`, ticker loop, paywall A/B and `paywall_ab_impression` untouched.
2. website/order.html (6 + const removal): static badge and non-GBP badge now "Complete Suite (...): DeepBlock Pro, Sweepr VPN, Sweepr Cleaner"; suite tag "Complete Suite: 3 apps on 5 devices"; "/mo for all 3 apps"; summary title "Sweepr DeepBlock Complete Suite (DeepBlock Pro + Sweepr VPN + Sweepr Cleaner)"; suite savings row (Save 45% / £164.97 anchor / RAM Tamer note) replaced by hiding `savingsSummaryRow`. `suiteAnchorFmt` and `suiteSavingsFmt` had no remaining use, so both const declarations were deleted. Ticker fallback markup (:329-331) untouched.
3. website/pricing.html (3): "Save 45%" dropped from badge; "Standalone Sum: £164.97/yr" line deleted; "£7.50 a month for all 3 apps".
4. website/index.html (3): badge "Complete Suite"; h3 "Complete Suite"; p "Sweepr DeepBlock Pro, Sweepr VPN and Sweepr Cleaner on 5 devices for £89.99 a year." JSON-LD line 42 untouched (owner step).
5. website/deals.html (4 copies of one sentence): meta/og/twitter/JSON-LD description now "Sweepr DeepBlock deals: try Pro free for 7 days with no card. Then £1.99 first month, then £4.99 a month, or £29.99 a year." Old sentence count = 0.
6. website/setup/google-chrome-manifest-v3.html (3): "36,019 blocking rules that Chrome runs itself" (subhead + Direct Answer, "compiles" -> "ships"); badge "Runs inside Chrome". Line 197 "Chromium&rsquo;s C++ network stack" kept as planned.
7. website/solutions/1337x-torrent-indexer-block-video-ads.html (protected, 8 closed-list edits): meta x3, hero p, :96 bullet deleted, :97 label, two table cells, FAQ :145 (150+ -> 160, "in under native C++ DNR" removed), CTA. No FAQPage JSON-LD exists on this page, so nothing to mirror.
8. website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html (1): CTA "or get the £89.99/yr Complete Suite with DeepBlock Pro, Sweepr VPN and Sweepr Cleaner".
9. scripts/enrich-pillars-with-live-proof.mjs (1): generator string updated to match; script not run.

## Deviations from plan
None. (Used the plan's primary ticker wording "100 update rules".)

## Test results
- `node --check` nav.js and enrich-pillars-with-live-proof.mjs: pass. order.html inline scripts (3) parse with `new Function`: pass.
- Leftover greps: "38,231|38231|Verified Live" in website = 0; "4-App|4 apps|all 4 apps" in website + generator = 0; "164.97" outside JSON-LD in index/pricing/order = 0; "C++" in nav.js/1337x/investing = 0; setup page "C++" only on line 197; "native C++ DNR|Save 45% vs|RAM Tamer)" in order + 1337x = 0.
- Guard script (HEAD vs working copy) on all 7 HTML targets: <title>, h1, canonical, robots unchanged. 1337x: "1337x ads" 5 -> 5; visible words 1084 -> 1057 (-2.5%, within +/-5%); meta opening byte-identical.
- technical-seo-audit: PASS (exit 0).
- schema-pricing-parity-audit: 0 errors, 13 warnings (none mention the changed strings).
- gsc-consolidation-redirect-guard --check --strict: Healthy true, 0 conflicts.
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 45/46 pass; only failure is E20 (Windows-only packaging, ignored per ROLES).
- e2e-seo-master tiers 1-4: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (1 skipped). Failures: T1-28, T2-32, T3-18, T4-09 all need the :4173 dashboard server (ERR_CONNECTION_REFUSED, environment). T2-20 ("Mobile tap targets < 48px on /order: a:/login") also fails on an untouched HEAD copy, so pre-existing and not caused by this change.
- Test side effects discarded (`git checkout -- data/`, `rm -rf extension/_metadata`).
