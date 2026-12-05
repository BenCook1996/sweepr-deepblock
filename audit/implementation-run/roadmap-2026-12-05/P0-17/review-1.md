# P0-17 review 1 (independent critic)

Verdict: APPROVED (0 blocking issues).

Checked
- Diff (9 files) matches plan.md exactly; exec.md "no deviations" is accurate.
- Ticker (nav.js): static "36,019 blocking rules + 100 update rules · Cookie banners auto-rejected"; no "Verified Live", "C++" or 38,231. Fetch, window.__sweeprLiveProof, ticker loop and paywall A/B / paywall_ab_impression untouched (TR-84, TR-85). order.html ticker fallback markup untouched.
- "4 apps"/"4-App": 0 hits in website/ and the enrich-pillars generator. Suite now named as DeepBlock Pro + Sweepr VPN + Sweepr Cleaner everywhere edited (matches BRIEF canonical Suite).
- £164.97 strikethrough and "Save 45%" removed from home, pricing and the /order suite tag/savings row; suiteAnchorFmt/suiteSavingsFmt removed with no remaining references; savingsSummaryRow is still re-shown by the annual and 6-month branches, so no regression on other plans.
- "C++ DNR": 0 hits on nav.js, 1337x, investing; setup page keeps only line 197 (Chromium's own C++ network stack, true).
- Protected winners: 1337x and investing <title>, h1, canonical and slug byte-identical to HEAD; "1337x ads" 10 -> 10, "1337x" 35 -> 35, "investing" 30 -> 30. 1337x meta opening "Searching for how to block 1337x ads? ..." byte-identical (TR-123). 1337x edits are inside the TR-120/122 closed list (native C++ DNR, 8/8 at :96, 150+ -> 160, 4 apps). Investing: only the CTA changed (TR-136).
- Deals: meta/og/twitter/JSON-LD keep "deals" and "£1.99 first month, then £4.99" (TR-9); robots/sitemap untouched.
- Facts: 36,019, 100 OTA rules, 160 CMP frameworks, £29.99/yr, £89.99 Suite all match BRIEF. No invented figures.
- Tests (re-run by reviewer): node --check nav.js + generator OK; technical-seo-audit PASS; schema-pricing-parity 0 errors / 13 pre-existing warnings; gsc guard Healthy, 0 conflicts; node --test 45/46 (E20 Windows-only); e2e tiers 1-4: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (+1 skip). All failures are the :4173 dashboard server (environment) plus T2-20 (/order a:/login tap target), which is pre-existing and unrelated.

Non-blocking notes (no change required)
1. The two edited CTA strings (1337x :150, generator :219) still contain a pre-existing em-dash ("Annual Plan — £2.50/mo"); left alone to keep protected-page edits closed-list. Covered by later copy passes.
2. Owner steps in plan.md stand: home JSON-LD StrikethroughPrice 164.97, server.js:4810 "Save 45%" label, /deals body h2 "Save 45%", and "C++ DNR" in other generators/pages (P0-28/P1-27).
3. Merge: lane L4 also edits 1337x :96 and :145; take this lane's version.
