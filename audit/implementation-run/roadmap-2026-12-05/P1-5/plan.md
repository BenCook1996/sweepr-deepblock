# P1-5 plan: Show receipt facts and Suite app links on the success page

LANE: /home/claude/wt/L1 (branch has P0-1 ... P0-31 committed; tree clean at planning time). Only file: `server.js`.

## Goal and audit findings closed

Page `ssr__checkout-success` (/checkout/success, grade D). This action closes:
- contentIssues **Provide Helpful Microcopy at Friction Points** (Fail): "No amount, renewal date, refund window or support email (server.js:3165-3220)".
- uxLawIssues **Peak-End Rule** (Fail): "Generic celebration with no receipt facts. Fix: Receipt facts + clear next step."
- lifecycle **Retention/Renewal**: "No renewal date or cancel link at purchase time" (verifier-corrected fix: "Your plan renews on {date} at {price}. Cancel any time ... at /login").
- journeys.md:105-107 (Suite fulfilment): "Suite buyers are never told where to get Sweepr VPN or Sweepr Cleaner: no links anywhere in the repo".
- aiTells **AT3** (intro), **AT5** (unlocked list heading, "Desktop or Mobile" Mental Model issue), and **AT2** (h1, so the heading matches the new receipt and the no-key branch). Critic-approved finals are used verbatim.
- proofOfWork item 1: "Show the actual ... amount and renewal date returned by the subscription ... already fetched".

Action fix text: "add 'Charged £X today. Renews at £Y on <date>. 14-day refund: email support@sweeprdeepblock.com.'; for plan==='suite_annual' add 'Your Suite includes Sweepr VPN (<download link>) and Sweepr Cleaner (<download link>). Sign in with the same email.'"

## Facts used (never invent)
- Amount paid today: `sub.latest_invoice.amount_paid` (already read into `paidInvoice` by P0-22 / TR-139).
- Renewal date: `sub.current_period_end` (top-level field under `Stripe-Version: 2024-06-20`, server.js:411).
- Renewal price: `sub.items.data[].price.unit_amount * quantity`. Subscriptions are created with `price_data` at the full plan price (server.js ~5074-5097); the intro coupon is `duration: 'once'` (getOrCreateIntroCoupon), so the item price is the renewal price.
- Interval: `sub.items.data[0].price.recurring.{interval, interval_count}`.
- `sub.cancel_at_period_end`.
- 14-day refund by email to support@sweeprdeepblock.com (website/faq/14-day-refund-policy.html:137). Auto-renew off at /login (P0-30 FAQ: "press 'Cancel auto-renew'").
- Sweepr VPN = https://sweeprvpn.com/, Sweepr Cleaner = https://sweeprcleaner.com/ (owner's own sites: handover/handover.md:13; data/daily-seo-audit-report.json:88-89 "includedApps"). No deeper download URL exists anywhere in the repo, so link the site roots and make them overridable by env.
- When any Stripe fact is missing (page served from the local-account branch at server.js:~5781 with no subscription fetch), fall back to the critic-approved per-plan renewal line (AT3 final), and print NO amount-paid line and NO date.

## Exact changes (server.js only)

### 1. New helpers: insert directly ABOVE `function renderCheckoutSuccessPage(` (after `minorToMajorAmount`)

```js
// P1-5: Suite app links on the success page. Owner can point these at exact download pages via env.
function httpsUrlOrDefault(value, fallback) {
  const v = String(value || '').trim();
  return /^https:\/\/[a-z0-9.-]+(\/[^\s"'<>]*)?$/i.test(v) ? v : fallback;
}
const SUITE_VPN_URL = httpsUrlOrDefault(process.env.SUITE_VPN_DOWNLOAD_URL, 'https://sweeprvpn.com/');
const SUITE_CLEANER_URL = httpsUrlOrDefault(process.env.SUITE_CLEANER_DOWNLOAD_URL, 'https://sweeprcleaner.com/');
const PLACEHOLDER_ACCOUNT_EMAIL = 'customer@sweeprdeepblock.com';

// P1-5: receipt facts for the success page, read from the verified Stripe subscription (never invented).
function buildSuccessBillingFacts(sub) {
  if (!sub || typeof sub !== 'object') return null;
  const items = Array.isArray(sub.items && sub.items.data) ? sub.items.data : [];
  let renewalMinor = items.length ? 0 : null;
  for (const it of items) {
    const unit = Number(it && it.price && it.price.unit_amount);
    const qty = Number.isFinite(Number(it && it.quantity)) && Number(it.quantity) > 0 ? Number(it.quantity) : 1;
    if (!Number.isFinite(unit) || unit < 0) { renewalMinor = null; break; }
    renewalMinor += unit * qty;
  }
  const recurring = (items[0] && items[0].price && items[0].price.recurring) || {};
  const periodEnd = Number(sub.current_period_end);
  return {
    renewalMinor,
    currency: String((items[0] && items[0].price && items[0].price.currency) || sub.currency || '').toUpperCase(),
    interval: String(recurring.interval || ''),
    intervalCount: Number(recurring.interval_count) > 0 ? Number(recurring.interval_count) : 1,
    renewsAtSec: Number.isFinite(periodEnd) && periodEnd > 0 ? periodEnd : null,
    cancelAtPeriodEnd: sub.cancel_at_period_end === true
  };
}

function formatReceiptAmount(minor, currency) {
  const cfg = ownProp(PRICING_BY_CURRENCY, String(currency || '').toLowerCase());
  if (cfg) return formatAmount(minor, cfg);
  return `${(Number(minor) / 100).toFixed(2)} ${String(currency || '').toUpperCase()}`.trim();
}

function formatReceiptDate(sec) {
  try {
    return new Date(sec * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });
  } catch {
    return '';
  }
}

function describeRenewalInterval(interval, count) {
  if (interval === 'year') return count > 1 ? `every ${count} years` : 'a year';
  if (interval === 'month') return count > 1 ? `every ${count} months` : 'a month';
  return '';
}
```

### 2. `renderCheckoutSuccessPage` signature
Current: `function renderCheckoutSuccessPage(acc, isCancelled = false, paidInvoice = null) {`
New: `function renderCheckoutSuccessPage(acc, isCancelled = false, paidInvoice = null, billing = null) {`
(The cancelled branch is unchanged; it belongs to P2-9.)

### 3. Build receipt and Suite HTML: insert right AFTER the line `const txId = escapeHtml(acc?.stripe_subscription_id || acc?.id || \`ord_${Date.now()}\`);`

```js
  // P1-5: receipt facts (Peak-End Rule). Only facts Stripe returned; per-plan fallback otherwise.
  const realEmail = acc?.email && String(acc.email).toLowerCase() !== PLACEHOLDER_ACCOUNT_EMAIL ? email : '';
  const receiptLines = [];
  if (paidInvoice && Number.isFinite(paidInvoice.amountPaidMinor) && paidInvoice.amountPaidMinor > 0) {
    receiptLines.push(`You paid ${escapeHtml(formatReceiptAmount(paidInvoice.amountPaidMinor, paidInvoice.currency || purchaseCurrency))} today for the ${planLabel}.`);
  }
  const renewDate = billing && billing.renewsAtSec ? formatReceiptDate(billing.renewsAtSec) : '';
  const renewEvery = billing ? describeRenewalInterval(billing.interval, billing.intervalCount) : '';
  if (billing && billing.cancelAtPeriodEnd && renewDate) {
    receiptLines.push(`Auto-renew is off. Your plan ends on ${escapeHtml(renewDate)}.`);
  } else if (billing && renewDate && renewEvery && Number.isFinite(billing.renewalMinor)) {
    receiptLines.push(`Your plan renews on ${escapeHtml(renewDate)} at ${escapeHtml(formatReceiptAmount(billing.renewalMinor, billing.currency || purchaseCurrency))} ${renewEvery}.`);
  } else {
    const p = localizedPurchasePricing;
    receiptLines.push(escapeHtml(
      acc?.plan === 'suite_annual'
        ? `Renews at ${p.suiteAnnualFormatted} a year.`
        : acc?.plan === 'annual'
        ? `Renews at ${p.annualFormatted} a year.`
        : acc?.plan === 'six_month'
        ? `Renews at ${p.sixMonthFormatted} every 6 months.`
        : `Renews at ${p.monthlyFormatted} a month from month 2.`
    ));
  }
  if (!(billing && billing.cancelAtPeriodEnd)) {
    receiptLines.push('Turn off auto-renew any time at <a href="/login" class="text-emerald-300 underline">your account page</a>.');
  }
  receiptLines.push('Changed your mind? Email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-300 underline">support@sweeprdeepblock.com</a> within 14 days for a full refund.');
  const receiptHtml = `<div class="bg-slate-900/90 border border-slate-700/80 rounded-2xl p-5 space-y-3 text-left">
      <h2 class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Your receipt</h2>
      ${receiptLines.map((line) => `<p class="text-sm text-slate-300">${line}</p>`).join('\n      ')}
    </div>`;
  const suiteHtml = acc?.plan === 'suite_annual'
    ? `<div class="bg-slate-900/80 border border-sky-500/30 rounded-2xl p-4 text-left space-y-2">
      <h2 class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">Your other 2 Suite apps</h2>
      <p class="text-xs text-slate-300">Your Suite includes Sweepr VPN and Sweepr Cleaner. Get each app below, then sign in with the same email${realEmail ? ` (${realEmail})` : ' you used here'}.</p>
      <div class="flex flex-wrap gap-2 pt-1">
        <a href="${escapeHtml(SUITE_VPN_URL)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold no-underline">Get Sweepr VPN</a>
        <a href="${escapeHtml(SUITE_CLEANER_URL)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold no-underline">Get Sweepr Cleaner</a>
      </div>
    </div>`
    : '';
```
Notes: `planLabel` and `email` are already escaped. Every interpolated Stripe-derived string is escaped. Only Tailwind classes that already appear in this template are used (the compiled `/sweepr-tailwind.min.css` has no `text-sky-300`, `bg-sky-500/15`, `border-sky-500/40`, so do not use them).

### 4. Copy changes inside the template (critic finals)

a. h1 (AT2). Current:
`<h1 class="text-3xl sm:text-4xl font-black tracking-tight">You're Activated!</h1>`
New:
`<h1 class="text-3xl sm:text-4xl font-black tracking-tight">${rawKey ? 'Payment received. Here is your key.' : 'Payment received.'}</h1>`

b. Intro (AT3). Current:
`Thank you for purchasing <strong>SWEEPR Deepblock Pro</strong>${email ? \` (${email})\` : ''}. Your instant activation key is ready below.`
New:
`${rawKey ? \`Your key is below.${realEmail ? \` I have also sent it to ${realEmail}.\` : ''}\` : 'Thank you for your order.'}`
(The renewal half of the AT3 final now lives in the receipt block, with a real date where Stripe gives one.)

c. Unlocked list heading (AT5). Current:
`<div class="font-bold text-slate-200 mb-1">Unlocked on your account (Up to 5 Devices — Desktop or Mobile):</div>`
New:
`<div class="font-bold text-slate-200 mb-1">Your plan covers 5 devices and includes:</div>`
(Removes an em-dash and the "Desktop or Mobile" claim while iOS/Safari is not live.)

d. Insert `${receiptHtml}` and `${suiteHtml}` between the closing `</div>` of the key card (the card that ends just after the `hasRamTamer` line) and `<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">` (the Install/Portal CTA grid). Order: key card, receipt, Suite apps (Suite only), CTAs, Verify card.

### 5. Route GET /checkout/success
- Beside `let paidInvoice = null;` add `let billing = null;`.
- Directly after the `if (amountPaidMinor !== null) { paidInvoice = {...}; }` block add: `billing = buildSuccessBillingFacts(sub);`
- Change `return sendHtml(res, 200, renderCheckoutSuccessPage(acc, false, paidInvoice));` to `return sendHtml(res, 200, renderCheckoutSuccessPage(acc, false, paidInvoice, billing));`
- Do NOT change the Stripe `expand` list (items.data.price is returned by default on a subscription retrieve), the ownership check, the CRM sync, or the redirects.

## Guardrails to honour
- TR-139 (Approve with Guardrails): "Use latest_invoice.amount_paid for value; keep event name purchase, the currency field and transaction_id." -> do not touch the gtag `purchase` block, `purchaseValue`, `purchaseCurrency`, `txId`, item_id/item_name.
- TR-140 (Reject removing GA4 from the success page): keep `/metrics/js?id=G-01MNBQSL9K` and the gtag config.
- Keep the `SWEEPR_AUTO_ACTIVATE` postMessage, the localStorage/cookie clearing, the P0-22 Copy button and no-key fallback paragraph exactly.
- Keep funnel URLs/params: `/download?install=1`, `/login`, `/tools/test-lab`.
- House style: no em-dashes in new copy, no hype, "Sweepr DeepBlock" not used bare as "Sweepr" (the app names "Sweepr VPN" and "Sweepr Cleaner" are product names and are correct).
- No sitemap/IndexNow changes; page stays `noindex, nofollow`.

## Explicitly NOT in this action
- `<title>` (AT1), emoji tile, dark theme, `SWEEPR Deepblock` spelling in the badge/gtag item_name, the `/checkout/cancel` page, the "Total Tab & RAM Tamer Included" highlight, CTA label AT6, Verify card AT7: all belong to P2-9 (restyle) or later. Leave them.
- The invented fallback email `customer@sweeprdeepblock.com` written at server.js ~5764 (privacyPricing issue): not this action; only avoid displaying it.
- Activation ack (proofOfWork item 2): not this action.

## Tests
1. `node --check server.js`.
2. Isolated render check (as P0-22 did): load `renderCheckoutSuccessPage` and the new helpers in a `vm` context with the real `escapeHtml`, `PRICING_BY_CURRENCY`, `formatAmount`, `ownProp`, `buildLocalizedPricing`, `HIGH_ENTROPY_LICENSE_KEY_RE` (or require-free extraction by slicing the source), then assert:
   - monthly, amount_paid 199 GBP, items unit_amount 499 month, current_period_end = 1799107200 (5 Jan 2027 00:00 UTC): contains "You paid £1.99 today for the Monthly Plan.", "Your plan renews on 5 January 2027 at £4.99 a month.", "Turn off auto-renew", "within 14 days for a full refund", and NOT "Your other 2 Suite apps".
   - suite_annual, 8999, year: contains "Your plan renews on ... at £89.99 a year.", "Get Sweepr VPN" with href https://sweeprvpn.com/, "Get Sweepr Cleaner" with href https://sweeprcleaner.com/, target="_blank" rel="noopener".
   - six_month interval_count 6: "every 6 months".
   - cancel_at_period_end true: "Auto-renew is off. Your plan ends on" and no "Turn off auto-renew".
   - billing null and paidInvoice null (local branch): no "You paid", has "Renews at £4.99 a month from month 2." (monthly) / "Renews at £29.99 a year." (annual).
   - amount_paid 0: no "You paid".
   - EUR suite: "€99.99"; JPY monthly 880: "¥880".
   - email 'customer@sweeprdeepblock.com': not shown anywhere in the body text; Suite line ends "the same email you used here.".
   - No-key branch: h1 "Payment received." and the P0-22 fallback paragraph still present, no Copy button.
   - gtag `purchase` block byte-identical to before (diff the `<script>` head section against HEAD's output for the same inputs).
   - No em-dash (U+2014) in any new line; every `<p>`/`<div>` balanced.
3. Env override: with `SUITE_VPN_DOWNLOAD_URL=javascript:alert(1)` the link stays https://sweeprvpn.com/; with `https://sweeprvpn.com/download` it uses that.
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20).
5. `node scripts/technical-seo-audit.mjs` and `node scripts/schema-pricing-parity-audit.mjs` (expect no new errors).
6. Local server smoke: `/checkout/success?session_id=test` still 302, `/checkout/cancel` 200.
7. Grep: `You're Activated!` 0 hits, `Unlocked on your account` 0 hits, `buildSuccessBillingFacts(sub)` 1 hit, `renderCheckoutSuccessPage(acc, false, paidInvoice, billing)` 1 hit.
8. After tests: `git -C /home/claude/wt/L1 checkout -- data/ && rm -rf /home/claude/wt/L1/extension/_metadata`. Never use git stash.

## Owner steps (cannot be done here) -> status "partial"
1. Confirm that a Complete Suite buyer can sign in to Sweepr VPN and Sweepr Cleaner with the same email (that the central SWEEPR CRM `suite_sweepr_vpn_pro` / `suite_sweepr_cleaner_pro` entitlements are honoured by both apps). If not, tell me the real activation step and the copy changes to match.
2. Set `SUITE_VPN_DOWNLOAD_URL` and `SUITE_CLEANER_DOWNLOAD_URL` on Railway to the exact download pages if they are not the site roots.
3. Stripe test mode: buy Monthly (new email, £1.99), 6-month, Annual and Suite; check the success page shows the paid amount, the right renewal date/price, and (Suite) both app links. Reload after cancelling auto-renew at /login to see the "Auto-renew is off" line.

## Grade outlook (conservative)
`ssr__checkout-success` stays **D**. This closes the Peak-End Rule and Helpful Microcopy Fails, the Retention/Renewal lifecycle gap, AT2/AT3/AT5 and the Suite fulfilment gap, but the dark off-brand theme, emoji `<title>`, "SWEEPR Deepblock" spelling, missing activation ack, invented fallback email and no render/screenshot coverage remain (P2-9 and others). Report as resolved issues with "to": "D".
