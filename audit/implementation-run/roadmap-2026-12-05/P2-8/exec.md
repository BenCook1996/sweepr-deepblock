# P2-8 exec

Lane: /home/claude/wt/L1 (base HEAD 3e6c45d). Not committed.

## Files changed (1)
- website/pricing.html (+8 / -48)
  1. Annual card body -> "£29.99 today. £29.99 again in 12 months. Covers 5 devices. Over 3 years you pay £89.97 in total." (renewal fact backed by terms.html section 3: Annual renews at the same flat rate).
  2. Deleted the "Flat Pricing vs Renewal Shock" 3-year table section (incl. the £269.97 Suite row). One blank line left before the 5-Device Coverage section.
  3. Trust line "14-day refund. Cancel in 1 click at /login. Paid via Stripe." added under all 4 plan buttons (3 x text-gray-600, suite x text-emerald-100/90). Not added to #tableProCtaBtn.
  4. Monthly card body: dropped the duplicated "Cancel in 1 click at any time."
  5. "Choose Semi-Annual Plan" -> "Choose 6-Month Plan" (button + selectComparePlan script).

## Deviations
None. Applied with a scripted exact-match replace (each anchor asserted to occur once).

## Preserved (checked)
- P0-14: hero line "Try every Pro tool free for 7 days. No card. On day 8 blocking pauses ... Yearly and 6-month plans renew at the same price. Monthly is £1.99 for month 1, then £4.99." and the "Day 8 Without a Key" column: present.
- P0-31: meta/og/twitter descriptions, glue line "My yearly and 6-month plans renew at the price you paid.", ribbon "£2.50 a month, paid yearly", FAQ "The 6-month and Suite plans also renew at the same price.": present. The deleted section held P0-31's year-1/year-2 sentence; the same facts remain in the hero intro.
- No new renewal claims beyond terms section 3 (annual / 6-month / suite flat; monthly £4.99 after intro). No monthly renewal-flat claim added.
- Untouched: <title>/og:title/twitter:title (P2-5), h1 + data-ab-paywall, JSON-LD, view_item_list, all /order?plan= hrefs, rel=nofollow, compareCardSixMonth/compareBtnSixMonth (TR-94), "Clean Search & Link Protection" card, OTA copy.

## Tests (baseline via throwaway worktree /tmp/base-P2-8, removed; no git stash)
- grep "Semi-Annual|3-Year Total|Flat Pricing vs Renewal Shock|Year 3" = 0; trust line count = 4.
- IDs/functions present: compareBtnSixMonth, compareBtnAnnual, compareBtnMonthly, compareBtnSuiteAnnual, tableProCtaBtn, function selectComparePlan, 'view_item_list'. <section 5 / </section> 5 balanced. No em-dashes in file.
- technical-seo-audit: PASS (same as baseline).
- schema-pricing-parity-audit: 0 errors, 6 warnings (baseline 0 errors, 7 warnings; the removed one was pricing's £269.97).
- gsc-consolidation-redirect-guard --check --strict: Healthy (same as baseline).
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 45/46 pass; the 1 fail is E20 (Windows-only, also fails on baseline). No new failures.
- Optional T5-03.2 (e2e-tier5-adversarial): 1/1 pass.
- No data/ or extension/_metadata side effects (git status shows only website/pricing.html).

## Owner step (unchanged from plan)
6-month demotion is gated by TR-94: after 28 days of GA4 select_item data on /pricing, compute share by plan; if six_month < 10%, ship the demotion keeping view_item_list and select_item. Status: partial.
