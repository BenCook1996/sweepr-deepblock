# P0-22 plan: Fix the checkout success page key fallback, Copy state and purchase value

Lane worktree: `/home/claude/wt/L1` (branch head `eaa6729`). Only file to edit: `server.js`.

## Goal and findings closed

Page `ssr__checkout-success` (/checkout/success, grade D):
- **Visibility of System Status (Fail)**: "Copy button sets 'Copied ✓' even if clipboard write fails, and copies the fallback sentence (3190). Fix: await clipboard promise; hide button when no key."
- **AT4 (key fallback)**: the sentence "Check your confirmation email for your SWEEPR-DB key" is rendered inside the key slot (`#licenseKeyText`) and is then copied as if it were a key.
- **Privacy and pricing trust**: "GA4 purchase value for monthly is always introMonthlyAmount even when £4.99 was charged (server.js:3106-3111 vs order.html:1050). Fix: Use invoice amount_paid."
- What to delete: "Fallback sentence inside the license key slot (3090) and its Copy button when no key."

Page `order` (related): "Purchase value for monthly is reported as intro price even when £4.99 was charged ... Fix: Use the actual invoice amount from Stripe." The `/order` GA4 `purchase` event (website/order.html:1397) takes its value from the server's `conversionValue` in `POST` confirm-subscription (server.js, "const conversionValue = Number(((totalAmount || 5999) / 100)..."), which sums list `unit_amount`s, so it reports £4.99 when the £1.99 intro was charged (the opposite error). Both purchase events share the same `transaction_id`, so both must report the same charged amount or GA4 will keep whichever arrives first. TR-139's changelogRef names "order.html:1410 / checkout-success", so this server-side value is in scope. No order.html change is needed.

## Guardrails (binding)

- TR-139 (Approve with Guardrails): "Use latest_invoice.amount_paid for value; keep event name purchase, the currency field and transaction_id. Annotate GA4 and the CRM sync on deploy day. Verify a test-mode £4.99 and £1.99 purchase each report the charged amount."
- ROLES rule 5: keep analytics event names (`purchase`, `purchase_completed`) and funnel params (`?install=1` on the /download link) unchanged.
- Keep the element id `#licenseKeyText` (it is listed as a protected cosmetic canary in scripts/ad-filter-pipeline/regression-guard.mjs:196) and keep the `SWEEPR_AUTO_ACTIVATE` postMessage and the localStorage key writes exactly as they are.
- Not a protected ranking winner (noindex route). No sitemap/IndexNow changes.

## Exact changes (all in `server.js`)

### 1. New helper (place directly above `function renderCheckoutSuccessPage(acc, isCancelled = false) {`)

```js
// TR-139: purchase value is what Stripe actually charged on the first invoice (minor units).
function getInvoiceAmountPaidMinor(sub) {
  const inv = sub && sub.latest_invoice && typeof sub.latest_invoice === 'object' ? sub.latest_invoice : null;
  if (!inv) return null;
  const paid = Number(inv.amount_paid);
  return Number.isFinite(paid) && paid >= 0 ? Math.round(paid) : null;
}

function minorToMajorAmount(minor, currency) {
  const cfg = PRICING_BY_CURRENCY[String(currency || 'gbp').toLowerCase()];
  return cfg && cfg.zeroDecimal ? Math.round(minor) : Number((minor / 100).toFixed(2));
}
```

(Using the currency's zero-decimal flag instead of a bare `/ 100` keeps JPY correct; for GBP/USD/EUR etc. it is exactly `amount_paid / 100`, as the action asks.)

### 2. `renderCheckoutSuccessPage`: accept the invoice amount

Change the signature
`function renderCheckoutSuccessPage(acc, isCancelled = false) {`
to
`function renderCheckoutSuccessPage(acc, isCancelled = false, paidInvoice = null) {`

Replace the key fallback line
```js
  const licenseKey = escapeHtml(rawKey || 'Check your confirmation email for your SWEEPR-DB key');
```
with
```js
  const licenseKey = escapeHtml(rawKey);
```

Replace
```js
  const purchaseCurrency = String(acc?.currency || 'GBP').trim().toUpperCase() || 'GBP';
```
with
```js
  const purchaseCurrency = String(paidInvoice?.currency || acc?.currency || 'GBP').trim().toUpperCase() || 'GBP';
```

Replace the block that starts `const purchaseMinorAmount =` and ends with the `const purchaseValue = Number(...);` statement (the `purchaseValue` block, 3 lines) with:
```js
  const listMinorAmount =
    acc?.plan === 'suite_annual'
      ? localizedPurchasePricing.suiteAnnualAmount
      : acc?.plan === 'annual'
      ? localizedPurchasePricing.annualAmount
      : acc?.plan === 'six_month'
      ? localizedPurchasePricing.sixMonthAmount
      : localizedPurchasePricing.introMonthlyAmount;
  // TR-139: prefer the amount Stripe charged (latest_invoice.amount_paid); the plan price is only a fallback
  // for page loads that did not re-fetch the subscription.
  const purchaseMinorAmount = Number.isFinite(paidInvoice?.amountPaidMinor) ? paidInvoice.amountPaidMinor : listMinorAmount;
  const purchaseValue = Number(
    (purchaseMinorAmount / localizedPurchasePricing.divisor).toFixed(localizedPurchasePricing.zeroDecimal ? 0 : 2)
  );
```
Leave the `gtag('event', 'purchase', { transaction_id, value, currency, items: [...] })` call itself unchanged (event name, `transaction_id`, `currency` and item fields stay; `value` and item `price` keep reading `purchaseValue`).

### 3. Key card markup: separate fallback paragraph, Copy only when a key exists, honest Copy state

Replace this whole block (from `<div class="flex items-center justify-between border-b border-slate-800 pb-3">` to its closing `</div>` just before `<div class="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-800/80">`):

```html
      <div class="flex items-center justify-between border-b border-slate-800 pb-3">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Your Extension License Key</div>
          <div id="licenseKeyText" class="font-mono text-xl sm:text-2xl font-black text-emerald-400 tracking-wider mt-0.5">${licenseKey}</div>
        </div>
        <button onclick="navigator.clipboard.writeText(document.getElementById('licenseKeyText').textContent.trim()); this.textContent='Copied ✓';" class="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer">
          Copy Key
        </button>
      </div>
```
with a template expression:
```js
      ${rawKey ? `<div class="flex items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <div>
          <div class="text-[11px] font-bold uppercase tracking-wider text-slate-400">Your Extension License Key</div>
          <div id="licenseKeyText" class="font-mono text-xl sm:text-2xl font-black text-emerald-400 tracking-wider mt-0.5">${licenseKey}</div>
        </div>
        <button type="button" aria-live="polite" onclick="(async (btn) => { try { await navigator.clipboard.writeText(document.getElementById('licenseKeyText').textContent.trim()); btn.textContent = 'Copied'; } catch (e) { btn.textContent = 'Select and copy the key above'; } })(this)" class="px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold cursor-pointer">
          Copy Key
        </button>
      </div>` : `<p class="text-sm text-slate-300 border-b border-slate-800 pb-3">Your key is on its way to your email. If it is not there in a few minutes, email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-300 underline">support@sweeprdeepblock.com</a>.</p>`}
```
Notes:
- The fallback copy is the critic-approved final for AT4 ("Your key is on its way to your email. If it is not there in a few minutes, email support@sweeprdeepblock.com.").
- `navigator.clipboard` being undefined (non-secure context) throws inside the `try`, so it shows the select-and-copy message too.
- "Copied" replaces "Copied ✓" (action text). The CSP for this route allows inline handlers (`'unsafe-inline'`), as the old button already relied on.

### 4. `/checkout/success` route: pass the invoice amount and send it to the CRM

In `if (req.method === 'GET' && pathname === '/checkout/success') {`:

a. Directly after `let acc = (accountId ? accountsById.get(accountId) : null) || null;` add:
```js
    let paidInvoice = null;
```
b. Directly after the ownership check block (after the `if (!metaAccountId || (accountId !== metaAccountId && sessionData?.sub !== metaAccountId)) { ... }` block, before `acc = upsertLocalAccount({`) add:
```js
        const amountPaidMinor = getInvoiceAmountPaidMinor(sub);
        if (amountPaidMinor !== null) {
          paidInvoice = {
            amountPaidMinor,
            currency: String(sub.latest_invoice.currency || sub.currency || '').toUpperCase()
          };
        }
```
c. In the same branch's `await syncSubscriptionWithSweeprCrm(acc, {` call (the one with `notes: \`Checkout Success Verified ${sub.id} ...\``), add a first property:
```js
          amountCents: paidInvoice ? paidInvoice.amountPaidMinor : undefined,
```
(`undefined` keeps the existing default in `syncSubscriptionWithSweeprCrm`, so behaviour without an invoice is unchanged.)
d. Change `return sendHtml(res, 200, renderCheckoutSuccessPage(acc, false));` to
`return sendHtml(res, 200, renderCheckoutSuccessPage(acc, false, paidInvoice));`

Leave the `/checkout/cancel` call `renderCheckoutSuccessPage(null, true)` unchanged.

### 5. Confirm-subscription route (feeds the /order GA4 `purchase` value and CRM `purchase_completed`)

In the handler containing `const totalAmount = (sub.items?.data || []).reduce(` (the route that later returns `redirect: \`/checkout/success?web=1&subscription_id=...`):

a. Directly after the `totalAmount` reduce statement add:
```js
      const amountPaidMinor = getInvoiceAmountPaidMinor(sub);
      const chargedMinorAmount = amountPaidMinor !== null ? amountPaidMinor : totalAmount || 5999;
```
b. In the following `await syncSubscriptionWithSweeprCrm(acc, {` call change `amountCents: totalAmount || 5999,` to `amountCents: chargedMinorAmount,`.
c. Change
`const conversionValue = Number(((totalAmount || 5999) / 100).toFixed(2));`
to
`const conversionValue = minorToMajorAmount(chargedMinorAmount, sub.currency || 'gbp');`

`conversionCurrency`, `contentIds`, the `purchase_completed` event name and its properties stay as they are.

## Explicitly NOT changing (other actions / out of scope)

- h1 "You're Activated!", `<title>` with emoji, intro sentence, "Up to 5 Devices — Desktop or Mobile", "Total Tab & RAM Tamer Included", CTA labels, verify card, dark theme, `lang="en"`, receipt/renewal block (AT1-AT3, AT5-AT7, P1 receipt facts, P2 theme). Note for a later action: AT2 final says "Payment received." when no key exists.
- `break-all` on `#licenseKeyText` (responsive issue, separate).
- The `'customer@sweeprdeepblock.com'` fallback email (separate privacy finding).
- website/order.html (its `value > 0 ? ... : 29.99` fallback and `calculateTotalPence()` fallback stay; with step 5 the server value is correct whenever a positive amount was paid).
- Webhook and license-verify callers of `syncSubscriptionWithSweeprCrm` that omit `amountCents` (default 5999): pre-existing, not part of this action.
- GA4 removal/consent on this page (CRM-ga4-firstparty, other actions).

## Tests

1. `node --check server.js`
2. Targeted render check (no network; stub Stripe-free call). Small script run from the worktree, e.g. `node -e` that `require`s nothing but greps, or better:
   - `grep -n "Check your confirmation email" server.js` returns nothing.
   - `grep -n "Copied ✓" server.js` returns nothing.
   - `grep -n "latest_invoice" server.js` shows the new helper.
   - `grep -c "renderCheckoutSuccessPage(acc, false, paidInvoice)" server.js` = 1.
   - If server.js exports nothing, extract `renderCheckoutSuccessPage` is not practical; instead start the server locally (`PORT=<free port> node server.js`), `curl -s -o /dev/null -w "%{http_code}" "http://127.0.0.1:<port>/checkout/cancel"` returns 200 and `/checkout/success?session_id=test` returns 302 (unchanged behaviour without Stripe).
3. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
4. `node scripts/technical-seo-audit.mjs` and `node scripts/schema-pricing-parity-audit.mjs` (no regressions expected).
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server route change; tier1 hits /checkout/success). Ignore E20 / Safari packaging (Windows-only).
6. After tests: `git -C /home/claude/wt/L1 checkout -- data/ && rm -rf /home/claude/wt/L1/extension/_metadata` before review.

## Owner steps (cannot be done here)

1. Stripe test mode, before deploy: buy Monthly with a new email (expect £1.99 charged) and with an email that has used the intro (expect £4.99). For each, confirm in GA4 DebugView that both `purchase` events (from /order and /checkout/success, same `transaction_id`) report the charged value (1.99 / 4.99) and that the CRM record's amount matches the Stripe invoice. Also check one Annual purchase reports 29.99.
2. Check the success page with a subscription whose key is not yet issued shows the email/support paragraph and no Copy button, and that Copy shows "Copied" in Chrome (and the fallback text when the clipboard is blocked, e.g. via an http:// LAN origin).
3. On deploy day, add a GA4 annotation and a CRM note: "Purchase value now = Stripe latest_invoice.amount_paid (was plan list price / intro price)" so the revenue series break is explained.

Status expectation: **partial** (code done; TR-139 test-mode verification and annotation are owner steps).

## Grade outlook (conservative)

- `ssr__checkout-success` stays **D**. Resolves "Visibility of System Status" (copy bug), AT4 fallback-in-key-slot and the GA4 purchase-value trust issue, but the emoji title, "You're Activated!" h1, no receipt/renewal facts, "Desktop or Mobile" claim, dark off-brand theme and `lang="en"` all remain.
- `order` grade unchanged (its larger issues are elsewhere); list "Purchase value reported wrong" as resolved there.
