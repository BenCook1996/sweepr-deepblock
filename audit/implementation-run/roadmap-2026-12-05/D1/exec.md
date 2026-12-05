# D1 exec: Pricing and legal (owner decisions 1-6) + 2 orchestrator additions

Worktree: /home/claude/wt/DEC (branch owner-decisions, HEAD 5014e00, tree was clean at start). Not committed. data/ and extension/_metadata discarded after tests.

## Owner-decision overrides (recorded as required)
- TR-85 hold ("do not overwrite existing arms") overridden by owner decision 1 for the `renewal_transparency` arm copy (badge, headline, subheadline) and the order.html `data-ab-paywall-subheadline` text. Arm key, id, legacyAlias `variant_b_risk_free_14d`, experiment, ctaLabel, defaultPlan, `paywall_ab_impression` untouched.
- TR-66 superseded by decision 4 (no competitor figure at all).
- P1-31 hold on the drafted clauses lifted by decision 2 (reworded and added).

## Files changed: 37 (235+ / 104-)

### Plan items (10 files, all as written unless noted)
- website/terms.html: A1-A10 exactly. Sections now 1..11 with no gaps (checked); new ids `price-changes`, `suspension`; address appears 2x; short-version link now "See section 6"; change log is an h3 + list inside section 10. No other page links to /terms#section ids except the new refund link.
- website/order.html: B1 static subheadline replaced; B2 4-line Locked-In currency swap deleted (abBadge block kept).
- server.js: C1 arm copy replaced; C2 `billing_home` flow (wantsHome, homeFailedMessage, codeRequiredMessage, portalParams without flow_data, home message on 503/502, comment). Customer resolution unchanged.
- website/login.html: D1 subtitle; D2 `#invoicesBtn`; D3 `openBillingHome()` + listener + bfcache reset. Small additions beyond the plan: a `resetInvoicesBtn()` helper (mirrors `resetUpdateCardBtn`) also called where the account view resets `updateCardBtn`; `no_billing_account` shows the existing 'none' message (as plan says). D4 `code_home` / `home_error` branches.
- website/refund.html: E1-E5 exactly.
- website/pricing.html: F1, F3, F4 exactly. **Deviation F2:** "/login" in the refund answer is plain text, not a link. Reason: e2e T2-20 requires every `a[href="/login"]` on /pricing to be >=48px tall (failed with the inline link). Plain "/login" matches the Monthly card next to it ("Cancel in 1 click at /login any time."). The failed-payment card keeps its `/login?action=update_card` link (not matched by the test).
- website/vs/total-adblock.html: G1 (price row only; trial row "Not checked yet" kept).
- website/benchmarks.html: G2.
- audit/implementation-run/terms-new-clauses-for-owner.md: 2.H status line.
- tests/p0-23-billing-session.test.mjs: 2 new tests (`D1: billing_home opens the portal home page without a flow` - asserts no flow_data* params, customer cus_LIVEPASTDUE, return_url, no /v1/customers; `D1: billing_home with a licence key only is refused` - 401, message /invoices/, no Stripe call). The CRM mock accepts the OTP again, so the test signs in afresh.

### Orchestrator addition 1: "flat" pricing wording (26 files, 0 protected)
Checked every distinct phrase (grep for flat / Year-2 / same price / never raise / hikes / lifetime, incl. de/fr/es pages, nav.js, i18n.js, extension). Rule: a line that ties "flat" to Monthly or to all plans generally was narrowed; a line that ties it to the yearly / Year-2 / £29.99/yr renewal (backed by terms section 3 and 5) was kept.

Narrowed (counts = replacements):
| Old | New | Count / files |
|---|---|---|
| Keep renewals flat with 1-click portal cancellation. | Yearly plans renew at the same price. Cancel in 1 click. | 7 (vs/pie-adblock, adguard-extension, index, windscribe-robert-adblock, brave-shields, adblock-plus, ghostery-privacy-ad-blocker) |
| See Flat Pricing &rarr; | See Pricing &rarr; | 9 (the 7 above + vs/total-adblock, vs/ublock-origin-lite) |
| Check flat plans covered by a 14-day refund promise. | Every new plan comes with a 14-day refund. | 1 (vs/ublock-origin-lite) |
| Compare YouTube blocking, cookie auto-reject, and flat pricing. (nav menu card) | ... and flat yearly pricing. | 7 (welcome, uninstall, privacy, deals, releases, ai-info, reddit) |
| ...compares on YouTube ads, automatic cookie pop-up closing, and flat pricing. | ... flat yearly pricing. | 6 (videos/* 5 + videos/index) |
| ...compares on YouTube ads, cookie pop-ups, and flat pricing. | ... flat yearly pricing. | 1 (vs/ublock-origin-lite) |
| View Flat Pricing (button) | View Pricing | 5 (videos/*) |
| with flat AUD/CAD/EUR/NZD pricing (X/yr or X first month) across 5 devices. | with AUD/CAD/EUR/NZD pricing (X/yr, same at renewal, or X first month) across 5 devices. | 16 (meta, og, twitter, JSON-LD x en-au/en-ca/en-ie/en-nz; these are held noindex routes, noindex untouched) |
| pick a flat plan from £1.99 first month or £29.99/yr. | pick a plan from £1.99 first month or £29.99/yr (same price at renewal). | 3 (faq/is-sweepr-deepblock-free meta/og/twitter) |

Note for reviewer/D6: the en-* and faq/is-sweepr-deepblock-free meta/og/twitter (and en-* JSON-LD) descriptions changed. None are protected winners or in protected-registry.json baselines; the registry's howToUse says meta changes are logged to tribunal.md, so log them there if the reviewer wants that record (orchestrator instruction is the authority).

Kept on purpose (yearly-specific, true under terms 3/5): "flat Year-2 pricing" (15 nav/faq snippets), "Keep Year-2 renewals flat with 1-click cancel." (vs/total-adblock), "Flat £29.99/yr Renewal. 5 Devices. 1-Click Cancellation." (vs/index h2), "Flat £29.99/yr plan covers up to 5 devices." (faq), "£29.99 per year flat across 5 devices" style plan lists (4), "Flat renewal on 5 devices." (en-* annual card only), "£29.99/yr flat" (vs/total-adblock meta/og/twitter/JSON-LD), "then flat £29.99/yr pricing", "For flat £29.99/yr", "stays flat at £29.99 per year", "flat £29.99/yr pricing and 1-click cancel", "renews at £29.99/yr flat" (reddit), "flat Year-2 renewals" (deals), server.js `Flat renewal across 5 devices` (annual price row), /pricing "Does the Annual Plan jump in price in Year 2? No..." and de/fr/es "Verlängert sich zum gleichen Preis" / "Renouvellement fixe" / "Se renueva al mismo precio" (all on the annual card). Also kept: videos/total-adblock-cancel-comparison <title>/og/twitter "Total Adblock Cancel Steps & Flat Pricing" and h1/card "How to Cancel Total Adblock and Keep Pricing Flat" (context is the £29.99/yr renewal vs a rival's Year-2 jump; title/h1 change is out of scope; held /videos route). Not touched: scripts/build-aso-store-listings.mjs "Transparent No-Card 7-Day Trial & Flat Pricing" (store reviewer notes, lists only £29.99/yr and £89.99/yr, not the website).

**Hits on protected winners, left for D5** (same template card, same narrowing would apply):
- website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html: "See Flat Pricing &rarr;" and "Keep renewals flat with 1-click portal cancellation." (~lines 354-355)
- website/setup/brave-macos-apple-silicon.html: same pair (~303-304)
- website/setup/thorium-chromium-browser.html: same pair (~302-303)
(1337x, Fandom, GeeksforGeeks: no hits.)

### Orchestrator addition 2: consent bar names Clarity (2 files)
- website/nav.js `consentCopy`: en "Can I measure your visit with Google Analytics and Microsoft Clarity?" / link "How I use them" / region "Google Analytics and Microsoft Clarity choice"; de "Darf ich Ihren Besuch mit Google Analytics und Microsoft Clarity messen?" / "So nutze ich sie (Englisch)"; fr "Puis-je mesurer votre visite avec Google Analytics et Microsoft Clarity ?" / "Comment je les utilise (en anglais)"; es "¿Puedo medir tu visita con Google Analytics y Microsoft Clarity?" / "Cómo los uso (en inglés)". Regions renamed likewise. "count" became "measure" because Clarity records scrolls and clicks, so "count" undersold what Yes allows. Yes/No buttons, styles, storage key `sweepr_consent`, gtag consent calls, `_ga` clearing, GPC early return, reset handler, placement logic: unchanged. Also the GPC reset message now reads "...so Google Analytics and Microsoft Clarity are off." (text only; true because the server's Clarity snippet also checks GPC when HONOR_GPC is on). Comment header updated.
- website/privacy.html #site-analytics: "asks if I can count your visit with Google Analytics" -> "asks if I can measure your visit with Google Analytics and Microsoft Clarity" so the description matches the bar.
- Overflow check (headless Chrome, page in a 320px / 390px iframe, all 4 languages): bar width = viewport, bar.scrollWidth = viewport, document scrollWidth = viewport (no overflow at either width). Buttons stay 96x48, side by side, equal weight. Bar height: 320px en 141->165px, 390px de/fr 141->165px (one extra text line); others unchanged.

## Tests
- node --check server.js, website/nav.js: pass. Inline scripts of login/order/terms/pricing/refund compile (the only parse error is the pre-existing `speculationrules` JSON block, same on HEAD).
- node --test p0-23-billing-session + p1-3-portal-billing + p1-1-payment-grace: 28/28 pass (incl. 2 new).
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 46/47 (E20 Windows-only, expected).
- technical-seo-audit: PASS. schema-pricing-parity-audit: 0 errors, 1 warning (£89.97 3-year total on /pricing, pre-existing). gsc-consolidation-redirect-guard --check --strict: Healthy true, 0 broken/loops/conflicts. build-ai-info --check: matches. faq-next-steps --check: up to date.
- e2e tiers 1-4: first run T1 27/28, T2 30/32, T3 17/18, T4 13/15 (1 skip). All fails are the known :4173 dashboard tests except T2-20 (/pricing inline /login link < 48px), fixed by the F2 deviation; tier 2 re-run 31/32 (only :4173 T2-32). T4-15 skip baseline.
- Greps: Locked-In/price-lock 0 real hits (4 matches are "blocked in"/"unblocked in" in comments); "Prices may change" 0; Year-2 Renewal Shock / ZERO RENEWAL TRAPS / zero Year-2 / self-serve refund guarantee 0; "Not checked yet" total-adblock 1 (trial row), benchmarks 0; address 2; price-changes+suspension ids 2; /terms#price-changes in refund 1; invoicesBtn 1; billing_home in server.js 3; em-dashes added 0.
- FKGL (main): terms 4.83 (was 4.61), refund 4.86 (was 5.16), pricing 3.41 (was 3.36).

## Owner steps (unchanged from plan section 5)
1 Stripe retries -> cancel subscription after last failure (before deploy). 2 Stripe portal config: invoice history, customer info, payment method on; cancellation off or end-of-period; test "Invoices and billing details". 3 30-day notice emails are by hand. 4 Key suspension and its email are by hand. 5 Optional legal read of /terms. 6 Move dates if deployed after 5 Dec 2026.

## Iteration 1 (fixes for review-1, 4/4)

1. **Renewal card now covers the 6-month plan.** "Yearly plans renew at the same price. Cancel in 1 click." -> "Yearly and 6-month plans renew at the same price. Cancel in 1 click." 7 replacements in 7 files: website/vs/index.html, vs/pie-adblock, vs/adguard-extension, vs/windscribe-robert-adblock, vs/brave-shields, vs/adblock-plus, vs/ghostery-privacy-ad-blocker. (The review listed `website/index.html`; the card is actually on `website/vs/index.html`, as in the exec table; root index.html has no hit.) 0 leftovers of the old line. Nav/video "flat yearly pricing" left as the review said.
2. **Failed-payment copy true for any retry window of 7+ days** (reviewer wording, exact):
   - terms.html §3 bullet: "...If a later try works, Pro carries on, or turns back on if the 7 days have passed. If the last try fails, your plan is cancelled."
   - refund.html Failed Payment bullet: added "If a later try works, Pro carries on, or turns back on if the 7 days have passed." and the last sentence is now "If the last try fails, your plan is cancelled."
   - pricing.html "What happens if a payment fails?": "...and click Update card to fix it. If a later try works, Pro turns back on. If the last try fails, your plan is cancelled."
   - grep "cancelled and Pro stops": 0. No other page or server.js string carries this sequence.
   - **Owner step 1 now reads:** Stripe retries -> cancel the subscription after the last failure, with a retry window of at least 7 days (so Pro's 7-day grace always ends before the plan is cancelled). Use this wording for the P1-1 ownerStep.
3. **Refusal tests.** `D1: billing_home with a licence key only is refused` in tests/p0-23-billing-session.test.mjs now also covers (a) a no-cookie POST of `{ flow: 'billing_home', lookup, email, key }` -> 401 `email_code_required`, and (b) a key-minted session cookie (verify-otp with `code: ACTIVE_KEY`, asserts `amr` undefined) posting `{ flow: 'billing_home' }` -> 401 `email_code_required`. Both assert `stripeCalls.length` is unchanged. Extended the existing test, so the suite count stays 28.
4. **Registry logging.** Appended `## TR-162 — CL-P1-5 / CL-notes-SOT (en-au, en-ca, en-ie, en-nz, faq__is-sweepr-deepblock-free) — **Approve**` to audit/content-ux-audit/tribunal.md with Proposed (exact old -> new description per page, 5 lines), Challenger, Defender, Judge and Guardrails as the review set out. Added changelog entry `CL-D1-2026-12-05` (source "D1 owner decisions 1-6 (TR-162)") to audit/content-ux-audit/protected-registry.json (file re-serialised with its own format; diff is +5 lines only). No seo baselines added for held routes.

Files changed this round: 12 (7 vs pages, terms, refund, pricing, the test file, tribunal.md, protected-registry.json; vs/* and the 3 legal pages were already in the D1 diff, so the D1 total is now 39 files).

### Tests (iteration 1)
- node --check server.js, website/nav.js: OK.
- node --test p0-23-billing-session + p1-3-portal-billing + p1-1-payment-grace: 28/28 pass (incl. the 2 new refusal cases inside the extended D1 test).
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 46/47 (E20 Windows-only, expected).
- technical-seo-audit: PASS. schema-pricing-parity-audit: 0 errors, 1 pre-existing warning (£89.97 on /pricing). gsc-consolidation-redirect-guard --check --strict: Healthy true, 0 broken/loops/conflicts.
- JSON-LD on en-au/ca/ie/nz parses. Em-dashes added to site copy/tests: 0 (the TR-162 heading uses the tribunal.md house format).
- FKGL (simple syllable estimate on <main>): terms 4.78, refund 4.21, pricing 3.56; new failed-payment sentence 5.1, renewal card about 0.
- e2e tiers not re-run: this round changed text only (no links, nav, template or server code). No data/ or extension/_metadata side effects were left (git status clean outside the intended files).
