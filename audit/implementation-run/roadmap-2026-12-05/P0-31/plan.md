# P0-31 plan: Make the pricing claims true (price lock, 'Most Popular', competitor row, 'offer reserved' banner)

Lane: /home/claude/wt/L1 (HEAD 199369f). Targets: website/order.html, website/pricing.html, website/terms.html, website/index.html (+ website/nav.js, see 4c).

## Goal and findings closed
- pricing, privacyPricing[1] "'I never raise prices in Year 2' conflicts with checkout consent 'Prices may change with notice'" / order, privacyPricing[2] and actions[3] "Remove 'Prices may change with notice' or the price-lock claims": make the price lock real in /terms.
- pricing, actions[2] "Remove unbacked 'Most Popular' and unnamed competitor anchor"; uxLawIssues[0] (Cognitive Bias) "'Most Popular · Best Value' (205) has no sales data; 'Typical Competitor' (449) is unnamed"; deleteList[3] "'Typical Competitor' row"; aiTells pricing-AT3, pricing-AT9 (row before) and pricing-AT10 ("Some blockers charge £19 in Year 1...").
- home, actions[2] "Remove fake 'offer reserved' banner"; uxLawIssues[2] "index.html:216 'offer is still reserved' implies scarcity ... banner also shows after any /order visit (index.html:59)"; aiTells home-AT9.

## Price-lock decision (resolves the P0-14 reviewer note)
The owner HAS already committed to the lock in writing: terms.html section 3 says Annual, 6-Month and Suite "renew at the same flat rate with zero Year-2 renewal-shock markups". The only contradicting text, "Prices may change with notice." in the order consent, was already removed by P0-2 (commit 53a50b4; `grep -rn "may change" website server.js` = 0 hits). So this action takes the audit's primary path (add the explicit clause to /terms) and the fallback is NOT used:
- KEEP pricing.html FAQ "I never raise prices in Year 2." (now backed by /terms).
- KEEP the P0-14 pricing intro sentence "Yearly and 6-month plans renew at the same price." (true and backed).
- order.html needs no edit (nothing left to delete). Record this in exec.md.

## Exact changes

### 1. website/terms.html (section "3. Subscriptions, Flat Renewal &amp; Billing")
Insert a new `<li>` directly AFTER the `<li><strong>Automatic &amp; Flat Renewal:</strong> ...</li>` item and BEFORE the `<li><strong>14-Day Money-Back Guarantee:</strong>` item, same indentation (10 spaces):
```html
          <li><strong>Price Lock:</strong> Your renewal price stays the same as the renewal price shown when you signed up, for as long as your subscription stays active. On Monthly, that is the monthly rate after your £1.99 first month.</li>
```
Why not the action's exact wording ("...the price you signed up at..."): for Monthly the sign-up price is £1.99 and renewal is £4.99, so that wording would be false (same C6 catch the critic made on pricing-AT2). Do NOT rewrite the existing renewal bullet (that is terms-AT6, a separate copy action).

### 2. website/pricing.html
a. Ribbon (line ~205). Replace
`>Most Popular &middot; Best Value</span>` with `>£2.50 a month, paid yearly</span>`
(critic final pricing-AT3; the action's draft "Lowest monthly cost" was rejected by the critic in the "Cheapest per month" form because Monthly's £1.99 first month is lower. Keep every class incl. `whitespace-nowrap`.)
b. Competitor intro (line ~419). Replace
`Some blockers charge £19 in Year 1 and jump to £99 in Year 2. I keep your renewal rate flat.`
with
`My yearly plan is £29.99 in year 1 and £29.99 in year 2. Monthly is £1.99 for month 1, then £4.99.`
(critic final pricing-AT10/aiTells[8]; the old line only made sense with the competitor row.)
c. Delete the whole `<tr>` whose first cell is `<td class="p-4 font-semibold text-gray-700">Typical Competitor</td>` (the 7 lines from `<tr>` to `</tr>`, currently ~453-459, cells £19.00 / £99.00 / £99.00 / £217.00). Leave the Annual and Suite rows, the thead and the section h2 "Flat Pricing vs Renewal Shock" and its two links untouched.
d. Do NOT change: title, h1 "Simple Pricing With Zero Renewal Shock", meta, JSON-LD, view_item_list (pricing.html:~87), plan cards' prices/CTAs/hrefs, the "Save 50%" pill, the "£2.50 per month across 5 devices" line (~217), FAQ line ~496, P0-14 intro.

### 3. website/index.html
a. Delete the whole inline `<script>` block that starts `window.addEventListener('DOMContentLoaded', function() {` and contains `var b = document.getElementById('resumeOrderBanner');` (currently lines ~43-64, from `<script>` to its `</script>`, immediately after the JSON-LD script and before `<link rel="stylesheet" href="/sweepr-tailwind.min.css...`). Reason: it also shows the banner when only `deepblock_visited_order` is set (no real draft). nav.js `checkActiveOrderDraftBanner` already shows the banner for a real draft (same 30-minute TTL), so behaviour for real drafts is unchanged.
b. In `#resumeOrderBanner` (line ~216) replace
`<span>Your <strong>50% Off Sweepr DeepBlock Pro</strong> offer is still reserved.</span>`
with
`<span>You started an order earlier. Pick up where you left off?</span>`
(critic final home-AT9).
c. Same banner (line ~219): change link text `Resume Order &rarr;` to `Resume order &rarr;`. Keep `rel="nofollow"`, `href="/order?plan=annual"` (default, ?plan= param kept), classes, dismiss button and its aria-label.

### 4. website/nav.js (`checkActiveOrderDraftBanner`, ~line 101-104)
So "Resume order" returns to the plan the visitor actually chose (order.html line ~1495 gives `?plan=` priority over the saved draft, so a hard-coded `plan=annual` would switch a monthly draft to annual). Replace
```js
        if (banner) {
          banner.classList.remove('hidden');
        }
```
with
```js
        if (banner) {
          const resumeLink = banner.querySelector('a[href^="/order"]');
          if (resumeLink && ['monthly', 'six_month', 'annual', 'suite_annual'].indexOf(draft.plan) !== -1) {
            resumeLink.setAttribute('href', '/order?plan=' + draft.plan);
          }
          banner.classList.remove('hidden');
        }
```
No other nav.js change; do not bump the `?v=` cache query (a stale nav.js only leaves the annual default, which is harmless).

### order.html
No change (P0-2 already removed "Prices may change with notice."). "Locked-In £29.99/yr Rate" (~327, ~1155) is now backed by /terms: keep.

## Guardrails to honour
- TR-94: "If the 6-month card is demoted later, view_item_list (pricing.html:87) must still list monthly, six_month, annual and suite_annual..." Action guardrail: "plan cards and view_item_list stay unchanged; this edit touches labels and claims only." -> no change to cards, items, select_item, prices or hrefs.
- Rule 5: keep ?plan= param on the resume link; keep analytics events (none touched).
- No protected winner is touched (none of the 4 files is in protectedWinners). No sitemap/IndexNow/noindex change.
- House style: no em-dashes, UK English, no hype words.

## Tests
1. `node --check website/nav.js`
2. Targeted greps (expect 0): `grep -c "Most Popular" website/pricing.html`; `grep -c "Typical Competitor" website/pricing.html`; `grep -c "Some blockers charge" website/pricing.html`; `grep -c "still reserved" website/index.html`; `grep -c "deepblock_visited_order" website/index.html`; `grep -rc "may change with notice" website/order.html`.
   Expect 1: `grep -c "Price Lock:" website/terms.html`; `grep -c "£2.50 a month, paid yearly" website/pricing.html`; `grep -c 'id="resumeOrderBanner"' website/index.html`; `grep -c "I never raise prices in Year 2" website/pricing.html`; `grep -c "Yearly and 6-month plans renew at the same price" website/pricing.html`.
   Table check: `grep -c "<tr" website/pricing.html` drops by exactly 1 vs HEAD.
3. `node scripts/schema-pricing-parity-audit.mjs`
4. `node scripts/technical-seo-audit.mjs`
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari Windows-only)
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (nav.js is site-wide). Known pre-existing: /order tap-target failure and flaky /vs LongTask (see P0-14 review); compare against a HEAD baseline worktree if anything else fails (no git stash).
7. Optional small node/jsdom-free check: simulate a draft `{hasDetails:true,updatedAt:Date.now(),plan:'monthly'}` reasoning only; reviewer can verify by reading the code.
Afterwards discard test side effects: `git checkout -- data/` and `rm -rf extension/_metadata`.

## Owner steps
None blocking. Note for the owner in result: the new /terms "Price Lock" clause is a binding commitment that restates the flat-renewal promise already in terms section 3; if you ever want to raise prices for existing subscribers, this clause, the pricing FAQ and the pricing intro must change first (P0-2 also asked you to confirm dropping "Prices may change with notice").

## Likely grade changes (conservative)
- pricing: stays D. Resolves "Remove unbacked 'Most Popular' and unnamed competitor anchor", the price-lock contradiction and the Cognitive Bias evidence, but '[Just Updated]', '100 live daily updates', template copy and other D issues remain.
- home: stays C. Resolves "Remove fake 'offer reserved' banner" (home-AT9, uxLawIssues[2]); CTA below 390px fold, repeated bands, footer remain.
- order: stays F (no edit; contradiction already gone via P0-2, list "'Prices may change with notice' contradicts 'Locked-In £29.99/yr Rate'" as resolved).
- terms: stays D (resolves the missing price-lock clause; voice, 'we', long renewal sentence remain).
