# P0-14 plan: State the day-8 gate next to the trial CTA on home and pricing

Lane worktree: `/home/claude/wt/L1` (HEAD 53a50b4, after P0-1 and P0-2). Targets: `website/index.html`, `website/pricing.html`. HTML only, no JS/server changes.

## Goal and audit findings closed

Tell visitors before they install what happens when the 7-day trial ends: on day 8 blocking pauses until they add a key.

- **home** (`pages/home.json`, grade C):
  - contentIssues "Provide Helpful Microcopy at Friction Points" (Fail): "index.html:274 never says that blocking stops on day 8".
  - privacyPricing "Day-8 gate not disclosed before install" (index.html:274).
  - lifecycle Discovery "Hero does not say what happens on day 8, so the first gate surprises users".
  - aiTells **home-AT8** (trial microcopy under CTA), status final.
- **pricing** (`pages/pricing.json`, grade D):
  - contentIssues "Provide Helpful Microcopy at Friction Points" (Fail): "No statement that blocking stops on day 8 anywhere on pricing.html; comparison column says 'Included for 7 Days' without saying what happens after".
  - lifecycle Discovery "Free vs Pro gap invisible: table implies the trial column simply ends" (fix: "Add 'Day 8 without a key: Paused' column").
  - aiTells **pricing-AT2** (intro paragraph) and **pricing-AT6** (Pro section intro), both status final. The page's own P0 action is "AT2 + AT6 + 'Day 8 without a key: Paused' column in #compare table."

Copy source: per ROLES rule 4 the critic-approved finals (home-AT8, pricing-AT2, pricing-AT6) are used instead of the shorter draft line in actions.json. They say the same thing and were checked for UK drip pricing (they add "then £4.99") and false renewal claims.

## Fact check (done by planner, do not re-word the facts)

- Day-8 gate is real for every row of the #compare table:
  - Ads: `extension/background.js` `syncExtensionProtectionRules` disables `ADS_RULESET_IDS` (`ads_and_trackers`, `regional_eu_filters`) when not `proActive`; content script removes cosmetic ad styles when `!isPaidEntitled` (`extension/content/deepblock-content.js` ~1593).
  - Trackers / URL stripping: `TRACKER_RULESET_IDS` includes `tracker_param_stripping` and follows ad state (background.js:18-19, ~466).
  - Cookie reject: `processCookieBanners(false, ...)` only counts banners, it does not click reject (deepblock-content.js:767-810, 1600).
  - Tab & RAM Tamer: `hibernateInactiveTabs` returns `requiresPro` without `proActive` + key (background.js ~2524).
- `website/faq/is-sweepr-deepblock-free.html:142` already says "On Day 8, ad blocking and Pro tools pause until you add a key." So the new copy matches existing site wording.
- Prices: £1.99 month 1 then £4.99/month, 14-day refund (BRIEF canonical facts; pricing.html:271 and :495 already say this after P0-1).

## Exact changes

### 1. `website/index.html` (1 edit)

Locate the paragraph directly under the hero CTA row (currently line 273-275):

```html
      <p class="mt-3 text-gray-600 leading-relaxed">
        <strong class="text-gray-800">7-Day Free Pro Trial (No Card):</strong> Every fresh install gives you 7 days of full Pro tools with no credit card needed. After 7 days, you can <a href="/pricing" class="font-semibold text-emerald-700 hover:underline">view Pro plans</a> from £1.99 with a 14-day refund promise.
      </p>
```

Replace with (home-AT8 final verbatim; the bold label is dropped because the CTA directly above already says "Start 7-Day Free Pro Trial" and keeping "(No Card)" next to ", no card" would repeat it; the bold moves onto the day-8 sentence, which is the friction point):

```html
      <p class="mt-3 text-gray-600 leading-relaxed">
        Every Pro tool is free for 7 days, no card. <strong class="text-gray-800">On day 8 blocking pauses until you add a key.</strong> <a href="/pricing" class="font-semibold text-emerald-700 hover:underline">Plans</a> start at £1.99 for month 1, then £4.99 a month. 14-day refund.
      </p>
```

Keep the `<a href="/pricing">` link (same href and classes). Do not touch the CTA row above it (`#downloadBtn`, `#osDownloadText`, the "Compare Pro Plans" link and its `sessionStorage` onclick).

### 2. `website/pricing.html` (4 edits)

**2a. Hero intro (pricing-AT2).** Locate under the `data-ab-paywall-subheadline` paragraph:

```html
        <p class="text-gray-700 max-w-2xl mx-auto leading-relaxed">
          Start with a 7-day free trial with no credit card needed. Pick a flat plan below when you are ready. I keep your renewal price the same every year.
        </p>
```

Replace the text line only (keep the `<p>` and its classes):

```html
          Try every Pro tool free for 7 days. No card. On day 8 blocking pauses until you add a key. Yearly and 6-month plans renew at the same price. Monthly is £1.99 for month 1, then £4.99.
```

Do NOT touch the `<h1 data-ab-paywall-headline>`, the `data-ab-paywall-subheadline` paragraph or the `data-ab-paywall-badge` span (A/B paywall hook CRM-ab-paywall and SEO-pricing h1).

**2b. #compare table header.** In `<div id="compare">` `<thead>`, insert a new `<th>` between the trial column and the Pro column. After:

```html
                <th class="p-5 font-bold text-gray-700 w-48 text-center">7-Day Free Trial (No Card)</th>
```

insert:

```html
                <th class="p-5 font-bold text-gray-700 w-40 text-center">Day 8 Without a Key</th>
```

**2c. #compare table body.** In each of the 4 `<tbody>` rows (YouTube &amp; Banner Ad Blocking; Cookie Pop-Up Reject &amp; Scroll Unlock; URL Tracker Stripping; Total Tab &amp; RAM Tamer), directly after the cell

```html
                <td class="p-4 text-center text-emerald-700 font-semibold">Included for 7 Days</td>
```

insert:

```html
                <td class="p-4 text-center text-gray-700 font-semibold">Paused</td>
```

Exactly 4 insertions (one per row). Leave "Included for 7 Days" and the Pro column text unchanged.

**2d. #compare table footer.** In `<tfoot>`, after the trial cell that holds `<a href="/download" class="btn btn-ghost ...">Start 7-Day Free Trial</a>` (the closing `</td>` of that cell), insert an empty cell so the row keeps 4 columns:

```html
                <td class="p-5"></td>
```

Do not change the `/download` link or `#tableProCtaBtn` (`/order?plan=annual`, rel=nofollow).

**2e. Pro section intro (pricing-AT6).** Under `<h2 ...>What Every Pro License Unlocks</h2>`, locate:

```html
          Every install gives you a 7-day free trial with no card needed. After 7 days, pick a Pro plan to keep all filters active.
```

Replace the text with (keep the `<p class="text-gray-600 leading-relaxed">`):

```html
          After 7 days, ads, cookie banners and trackers come back until you add a key.
```

Do not change that h2 (pricing-AT14 is a separate copy item, not in this action).

File count: 2 files changed (index.html: 1 paragraph; pricing.html: 1 intro line, 1 `<th>`, 4 `<td>`, 1 tfoot `<td>`, 1 section intro line).

## Guardrails to honour

- TR-81 (home): "Keep the notes.md SVO sentence verbatim as the subhead. ... h1 and title unchanged." Action guardrail: "SEO-home h1 and title unchanged; only the subhead and body change." This plan changes only body microcopy under the CTA; the hero h1 "Watch YouTube Browse Without Ads or Cookie Pop-Ups.", `<title>` and the SVO subhead stay untouched.
- SEO-pricing registry: keep `<title>`, h1 "Simple Pricing With Zero Renewal Shock", meta description, slug, canonical, JSON-LD. (Removing "[Just Updated]" is TR-96 / P2-5, not this action.)
- CRM-ab-paywall: do not edit elements with `data-ab-paywall-*` attributes.
- Funnel params and analytics: keep `/download?install=1` (home CTA), `/download`, `/order?plan=annual`, ids `downloadBtn`, `osDownloadText`, `tableProCtaBtn`, `compareBtn*`; no event names change.
- House style: no em-dashes, UK English, no hype words, "Sweepr DeepBlock" brand unchanged. New copy is the critic-approved finals.
- Not in scope, leave alone: pricing "I never raise prices in Year 2" (:491), "Most Popular · Best Value" ribbon, competitor row, `index.html` order-reserved banner (all P0-31, same lane); home demo step 1 copy (:400, P1-32); FAQ/en-* pages (held routes); sitemap/IndexNow.
- Coordination note for P0-31 (same lane, later): 2a's "Yearly and 6-month plans renew at the same price" restates the owner's existing price-lock claim in narrower, true-per-plan form. If P0-31 ends with the owner NOT committing to the price lock, P0-31 must also drop that sentence from this intro.

## Tests

1. Targeted check (node one-liner or grep):
   - `grep -c "On day 8 blocking pauses until you add a key" website/index.html website/pricing.html` -> 1 each.
   - `grep -c ">Paused</td>" website/pricing.html` -> 4; `grep -c "Day 8 Without a Key" website/pricing.html` -> 1.
   - Every `<tr>` inside `#compare` has 4 cells (count `<th`/`<td` per row in the `<table>` block: thead 4, each tbody row 4, tfoot 4).
   - Old strings gone: `grep -c "Every fresh install gives you 7 days" website/index.html` -> 0; `grep -c "I keep your renewal price the same every year" website/pricing.html` -> 0; `grep -c "keep all filters active" website/pricing.html` -> 0.
   - No em-dash added: `git -C /home/claude/wt/L1 diff | grep "^+" | grep -c "—"` -> 0.
   - Title/h1 unchanged: `git -C /home/claude/wt/L1 diff | grep -E "^[-+].*(<title>|<h1)"` -> no output.
2. `node scripts/technical-seo-audit.mjs`
3. `node scripts/schema-pricing-parity-audit.mjs` (prices in visible copy vs schema)
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (regression; extension untouched)
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (FKGL/em-dash/heading checks on home and pricing body copy). If anything fails, check whether the failure names `/`, `index.html`, `/pricing` or `pricing.html`. Only for such failures, confirm whether it is pre-existing by checking out the HEAD copy of the two files into a temp dir and comparing (do not stash or reset the worktree).

After tests: `git -C /home/claude/wt/L1 checkout -- data/` and `rm -rf /home/claude/wt/L1/extension/_metadata` if tests touched them (reviewer also does this).

## Owner steps

None required to ship. Optional: once deployed, watch trial-to-paid and `/pricing` engagement for a few weeks; no data is claimed here.

## Grade outlook (conservative)

- home (C): closes the home-AT8 / "Provide Helpful Microcopy at Friction Points" Fail, the privacyPricing day-8 item and the Discovery lifecycle item. Many other issues remain (CTA below 390px fold, redundancy, footer, GA4 wording), so the grade stays **C**. Resolved: "Provide Helpful Microcopy at Friction Points", "Day-8 gate not disclosed before install", "Hero does not say what happens on day 8".
- pricing (D): closes the "Provide Helpful Microcopy at Friction Points" Fail, the "Free vs Pro gap invisible" lifecycle item, AT2 and AT6. False/unsupported claims (price-lock line, Most Popular, competitor row, [Just Updated]) and Choice Overload remain, so the grade stays **D**.
