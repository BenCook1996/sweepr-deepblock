# P2-8 plan: Simplify /pricing to fewer representations of the same plans

Lane: /home/claude/wt/L1 (HEAD 3e6c45d, clean). One file changes: `website/pricing.html`.

## Goal and findings closed

Page `pricing` (website/pricing.html, grade D):
- **Law of Prägnanz** (Needs Work): "pricing presented three ways on one page (plan cards, the 'What Is Included' table and a 3-year table) plus a Suite band". Fix from scorecard: "keep the plan cards and one compare table; fold the 3-year table into a single sentence under the annual card."
- **Fogg Behavior Model** (Needs Work): "No refund/cancel/Stripe line inside the plan cards; trust content sits 2 screens lower". Fix: one line under each plan button.
- **What to delete / cut**: "'Sweepr Complete Suite' row in the 3-year table: £269.97 total is higher than the competitor and undercuts the point." (gone with the table.)
- Side fixes on the same elements, using critic-approved finals: **pricing-AT4** (annual card body, the paragraph that receives the 3-year sentence) and **pricing-AT5** ("Choose Semi-Annual Plan" -> "Choose 6-Month Plan", also the tablet finding "'Choose Semi-Annual Plan' text overflows its button").
- **Choice Overload** (6-month demotion): NOT done now. TR-94 forbids it until 28 days of select_item share by plan exist. Left as an owner step.

## Exact changes (all in website/pricing.html; locate by quoted text)

### 1. Annual card body: AT4 final + the 3-year sentence
Current (inside `#compareCardAnnual`):
```
              Pay £29.99 once per year. It renews flat at £29.99 next year with zero hikes.
```
New:
```
              £29.99 today. £29.99 again in 12 months. Covers 5 devices. Over 3 years you pay £89.97 in total.
```
(£89.97 = 3 x £29.99, the figure the deleted table showed. Backed by terms.html section 3, "Annual (£29.99/yr) ... renew at the same flat rate".)

### 2. Delete the 3-year table section
Delete the whole `<section class="mt-16 glass-card p-6 sm:p-8 bg-white border border-gray-200 rounded-2xl space-y-4">` block that contains `<h2 ...>Flat Pricing vs Renewal Shock</h2>`, the sentence "My yearly plan is £29.99 in year 1 and £29.99 in year 2. Monthly is £1.99 for month 1, then £4.99.", the two links (`/vs/total-adblock`, `/refund`) and the table with headers "Year 1 / Year 2 / Year 3 / 3-Year Total" and rows "Sweepr DeepBlock Annual" and "Sweepr Complete Suite". It starts right after the `</section>` that closes `aria-labelledby="pricing-verified-captures"` and ends just before `<section class="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">` (5-Device Coverage). Leave exactly one blank line between those two remaining sections.
Nothing is lost: the year-1/year-2 sentence repeats the hero intro (`Try every Pro tool free for 7 days ... then £4.99.`); /refund is linked from the 14-Day Money-Back card and FAQ area; /vs/total-adblock stays linked in the footer.

### 3. Trust line under every plan button (4 buttons)
Add the action's line directly after the closing `</a>` of each plan button, inside the same `pt-4 ... space-y-2` (or suite) container:

a) After `<a rel="nofollow" id="compareBtnAnnual" ...><span>Choose Annual Plan</span></a>`
b) After `<a rel="nofollow" id="compareBtnSixMonth" ...>...</a>`
c) After `<a rel="nofollow" id="compareBtnMonthly" ...><span>Choose Monthly Plan</span></a>`
```
            <p class="text-xs text-gray-600 mt-2">14-day refund. Cancel in 1 click at /login. Paid via Stripe.</p>
```
d) After `<a rel="nofollow" id="compareBtnSuiteAnnual" ...><span>Choose Complete Suite Bundle</span></a>` (dark card, so a light colour for contrast; class exists in sweepr-tailwind.min.css):
```
          <p class="text-xs text-emerald-100/90 mt-2">14-day refund. Cancel in 1 click at /login. Paid via Stripe.</p>
```
Notes: keep "/login" as plain text (no tiny inline link: avoids a new <24px tap target; the Customer Portal link lower down is 48px). "Paid via Stripe" is accurate: PayPal, Apple Pay and Google Pay all go through the Stripe subscription API (server.js "Create Stripe Subscription for On-Page Stripe Elements, Google Pay, Apple Pay & PayPal", isPayPal branch). Do not add the line to `#tableProCtaBtn` (table footer is not a plan card).

### 4. Monthly card body: remove the now-duplicated cancel sentence
Current:
```
              If you are new, you pay £1.99 for your first month. Cancel in 1 click at any time.
```
New:
```
              If you are new, you pay £1.99 for your first month.
```

### 5. AT5: 6-month CTA label (2 places)
- Button: `<span>Choose Semi-Annual Plan</span>` -> `<span>Choose 6-Month Plan</span>`
- Script `selectComparePlan`: `tableProCta.textContent = 'Choose Semi-Annual Plan';` -> `tableProCta.textContent = 'Choose 6-Month Plan';`
Keep `selectComparePlan` itself: tests/e2e-tier5-adversarial.test.mjs T5-03.2 calls it.

After the edit `grep -c "Semi-Annual\|3-Year Total\|Flat Pricing vs Renewal Shock\|Year 3" website/pricing.html` must be 0, and `grep -c "14-day refund. Cancel in 1 click at /login. Paid via Stripe." website/pricing.html` must be 4.

## Guardrails to honour (quoted)
- TR-94: "If the 6-month card is demoted later, view_item_list (pricing.html:87) must still list monthly, six_month, annual and suite_annual, and select_item (nav.js:527) must still fire for six_month via the text link. Do not demote until 28 days of select_item share by plan exist." -> Keep `#compareCardSixMonth`, its price, its `href="/order?plan=six_month"` and id `compareBtnSixMonth` exactly. No demotion in this run.
- TR-96: "Remove only ' [Just Updated]' from the <title> ...". -> Do NOT touch <title>, og:title, twitter:title here; P2-5 (another lane) owns that edit and touching it here would conflict.
- Do NOT change: the h1 "Simple Pricing With Zero Renewal Shock" (SEO-pricing, bandit-owned) and its data-ab-paywall attributes; slug, canonical, meta description; JSON-LD (offers, prices, offerCount 4); the `view_item_list` call at the top (no items param added: TR-94 says no event change); nav.js `select_item`; every `/order?plan=` href; rel="nofollow" on plan CTAs; the "What Is Included" compare table (it is the "one compare table" we keep); the suite card position.
- Do NOT touch the "Clean Search & Link Protection" / "filters AI spam results" card or the "Fast Ad Rules"/"100 live updates" copy: P0-7 / other actions own those (another lane), and editing here would cause merge conflicts.
- No sitemap/IndexNow change. House style: no em-dashes, UK English, short sentences.

## Tests
Baseline first (no git stash): `git -C /home/claude/wt/L1 worktree add /tmp/base-P2-8 HEAD`, run the same commands there, then `git -C /home/claude/wt/L1 worktree remove --force /tmp/base-P2-8`. Report new failures only.
1. `node scripts/technical-seo-audit.mjs` (pricing.html must still contain `view_item_list` and the metrics loader).
2. `node scripts/schema-pricing-parity-audit.mjs`
3. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
5. Targeted: the two grep counts above; plus a node one-liner confirming `compareBtnSixMonth`, `compareBtnAnnual`, `compareBtnMonthly`, `compareBtnSuiteAnnual`, `tableProCtaBtn`, `function selectComparePlan` and `'view_item_list'` are all still present, and that the HTML has balanced `<section`/`</section>` counts.
6. Optional if a browser is available: `node --test --test-name-pattern="T5-03.2" tests/e2e-tier5-adversarial.test.mjs`.
After tests: `git -C /home/claude/wt/L1 checkout -- data/ && rm -rf /home/claude/wt/L1/extension/_metadata` if they were touched.

## Owner steps
- After 28 days of GA4 `select_item` data on /pricing (from the deploy date of this change), compute share by plan from the `destination` param (`/order?plan=six_month` vs annual, monthly, suite_annual). If six_month is under 10%, ship the demotion: 2-card grid (annual, monthly) plus a "Prefer 6 months? Pay £19.99 every 6 months" text link to `/order?plan=six_month`, keeping view_item_list and select_item per TR-94. Note: the current `view_item_list` call sends no `items` array, so item-level list reports will not show plans; use select_item destination for the share.
- Status for this action: "partial" (fold + trust lines done; 6-month demotion is time-gated by TR-94).

## Likely grade change (conservative)
- pricing: stays **D**. Resolves "Law of Prägnanz" and "Fogg Behavior Model" (plus AT4/AT5 and the tablet button-overflow cause), but "100 live daily updates", the tablet nav collision, jump links/front-loading, duplicate Save pills and the Choice Overload demotion remain. Use regrade `{"slug":"pricing","to":"D","resolved":["Law of Prägnanz","Fogg Behavior Model"]}`.
