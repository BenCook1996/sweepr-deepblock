# P0-1 plan: Charge £1.99 for the first month when /order?plan=monthly is opened

LANE worktree: `/home/claude/wt/L1` (branch base 471d209). Edit only there.

## Goal and findings closed

The pricing card and every "£1.99 first month" claim promise a £1.99 first month, but `/order?plan=monthly`
sends `applyDiscount:false` unless the exit-intent / 90 s inactivity modal fires, so Stripe charges £4.99.

Findings this closes:
- `order` (grade F) privacyPricing: "Monthly plan charges £4.99 on first payment by default although every page promises £1.99" (order.html:1050, 1528-1530; pricing.html:271).
- `pricing` (grade D) privacyPricing: "Monthly card promises '£1.99 first month' but /order?plan=monthly charges £4.99 unless the exit-intent modal fires".
- Tribunal TR-86, TR-92, TR-93, TR-95 (all Approve with Guardrails), shipped as ONE change set.

Partly addressed, NOT closed here (other actions own them): order uxLaw "Cognitive Bias" / "Flow" / "Error Prevention" (modal, timers, silent plan switch) = P0-18; pre-ticked consent = P0-2; Pay-button amount = P1-6; second subscription for active users = P1-4.

## Exact changes

Three files: `server.js`, `website/order.html`, `website/pricing.html`. Re-locate by the quoted text (line numbers are from base 471d209).

### 1. server.js: fix the coupon fallback (TR-92, must land first in the same change set)

Locate `async function getOrCreateIntroCoupon(currency, discountAmount) {` (~line 507). Replace ONLY the final catch block:

```js
  } catch {
    return STRIPE_COUPON;
  }
}
```
(the one directly after `cachedIntroCoupons.set(couponId, created.id);\n    return created.id;`) with:

```js
  } catch (createErr) {
    // Another request may have created the coupon a moment ago: look it up once more.
    try {
      const retry = await stripeRequest('GET', `coupons/${encodeURIComponent(couponId)}`);
      if (retry && retry.id) {
        cachedIntroCoupons.set(couponId, retry.id);
        return retry.id;
      }
    } catch {}
    // STRIPE_COUPON is a fixed GBP amount_off coupon. Never attach it to another currency (TR-92).
    if (normCurr === 'gbp' && STRIPE_COUPON && STRIPE_COUPON !== couponId) return STRIPE_COUPON;
    console.error(`[intro-coupon] could not get or create ${couponId}: ${createErr && createErr.message ? createErr.message : createErr}`);
    return '';
  }
}
```
Do not cache `''`. Keep `STRIPE_COUPON` const (line ~234) and the `sweepr_intro_<currency>_<amount>` naming unchanged.

### 2. server.js: /api/create-subscription, returning customers and coupon failure

a) Locate the eligibility block (KEEP IT BYTE-FOR-BYTE, TR-92/TR-86 guardrail):
```js
    const eligibleForIntroDiscount =
      applyDiscount &&
      !wasAlreadyActive &&
      !existingAcc?.introDiscountUsed &&
      !usedIntroDiscountEmails.has(email) &&
      !usedIntroDiscountEmails.has(canonicalEmail);
```
Immediately AFTER it and BEFORE `const acc = upsertLocalAccount({`, insert:
```js
    if (applyDiscount && !eligibleForIntroDiscount) {
      // Returning customer: do not silently charge the full price after the page showed the intro price (TR-95).
      return sendJson(res, 409, {
        error: `You have used the ${localizedPricing.introMonthlyFormatted} intro month before, so today is ${localizedPricing.monthlyFormatted}.`,
        introNotEligible: true
      });
    }
```
(No account upsert, no Stripe call, no CRM event happens on this path. `localizedPricing` is already defined above the block.)

b) Locate:
```js
      const introCouponId =
        !isAnnual && !isSixMonth && eligibleForIntroDiscount
          ? await getOrCreateIntroCoupon(localizedPricing.currency, localizedPricing.introSavingsAmount)
          : '';
```
Immediately after it insert:
```js
      if (!isAnnual && !isSixMonth && eligibleForIntroDiscount && !introCouponId) {
        console.error(`[create-subscription] intro coupon unavailable for ${localizedPricing.currency}; no charge made`);
        return sendJson(res, 409, {
          error: `I could not add the ${localizedPricing.introMonthlyFormatted} first month just now, so today is ${localizedPricing.monthlyFormatted}. Pay that now, or try again in a few minutes for ${localizedPricing.introMonthlyFormatted}.`,
          introUnavailable: true
        });
      }
```
This is the TR-92 option "fail with a logged error and show the full price with a message": no subscription is created, no GBP coupon touches a non-GBP subscription.

Do NOT change: the `applyDiscount` parse line (`Boolean(body.applyDiscount || body.discountApplied) && plan === 'monthly'`), `checkout_started` event, metadata, PRICING_BY_CURRENCY, the three `...(introCouponId ? { discounts: ... } : {})` spreads.

### 3. website/order.html: apply the intro by default for plan=monthly (TR-86/TR-93)

a) State. Locate `    let isDiscountApplied = false;` (~line 900). Add directly below:
```js
    let introUsedBefore = false;
```

b) URL branch. Locate (~line 1528):
```js
      } else if (p === 'monthly') {
        selectedPlan = 'monthly';
        updateOrderUI();
```
Change to:
```js
      } else if (p === 'monthly') {
        selectedPlan = 'monthly';
        isDiscountApplied = true;
        updateOrderUI();
```
Do NOT call `activateDiscountOffer()` here (it rewrites the banner to "Special Introductory Offer" and scrolls; that is modal UX owned by P0-18). The `begin_checkout` call right after stays exactly as is (its value now reports 1.99 for these sessions; owner annotation below).

c) In-page Monthly tab. Locate in `function selectCheckoutPlan(plan) {`:
```js
        selectedPlan = plan;
        try { sessionStorage.setItem('deepblock_selected_plan', plan); } catch (e) {}
```
Change to:
```js
        selectedPlan = plan;
        if (plan === 'monthly' && !introUsedBefore) isDiscountApplied = true;
        try { sessionStorage.setItem('deepblock_selected_plan', plan); } catch (e) {}
```
(So a buyer who lands on annual and clicks Monthly also sees and pays £1.99. `order_plan_switched` name/params unchanged.)

d) Modal guard. Locate `    function showDiscountModal(force = false) {` and make its first line:
```js
      if (introUsedBefore) return;
```
(stops the modal offering £1.99 to someone the server just told has used it; the rest of the modal is left for P0-18).

e) Helper. Directly above `    function showError(msg) {` add:
```js
    function isIntroFallback(data) {
      return Boolean(data && (data.introNotEligible || data.introUnavailable));
    }

    function applyIntroFallback(data) {
      if (data.introNotEligible) introUsedBefore = true;
      isDiscountApplied = false;
      updateOrderUI();
      const note = document.getElementById('introPriceNote');
      if (note) {
        note.textContent = data.error || '';
        note.classList.remove('hidden');
        note.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
```
(It does not call `showError`, so `order_payment_error` is not fired for this expected case; no new analytics event is added.)

f) Note element above #submitBtn. Locate:
```html
          <div class="pt-3">
            <button type="submit" id="submitBtn"
```
Insert directly before `<div class="pt-3">`:
```html
          <p id="introPriceNote" class="hidden bg-amber-50 border border-amber-200 text-amber-900 text-sm p-3 rounded-lg" role="status" aria-live="polite"></p>
```

g) Handle the 409 at all FOUR `/api/create-subscription` call sites (grep `fetch('/api/create-subscription'` must return 4):
1. Google Pay (`paymentMethod: 'google_pay'`): after `const data = await res.json();` insert
   ```js
        if (isIntroFallback(data)) {
          applyIntroFallback(data);
          return;
        }
   ```
2. PaymentRequest (`paymentMethod: 'wallet'`): after `const data = await res.json();` insert
   ```js
              if (isIntroFallback(data)) {
                ev.complete('fail');
                applyIntroFallback(data);
                return;
              }
   ```
3. Card, Case A (`paymentMethod: 'card'`): after `const subData = await subRes.json();` insert
   ```js
          if (isIntroFallback(subData)) {
            restoreButtons();
            applyIntroFallback(subData);
            return;
          }
   ```
4. Case B (`confirmOnServer: true`): same block as 3, after its `const subData = await subRes.json();`.

The buyer's next click sends `applyDiscount:false` (because `isDiscountApplied` is now false) and the terms label, summary and wallet totals already show the full price via `updateOrderUI()`.

Do NOT change: any `?plan=` value or parsing, `begin_checkout` / `order_plan_switched` names or params, `applyDiscount: isDiscountApplied && selectedPlan === 'monthly'` expressions, modal markup, timers, `activateDiscountOffer` (P0-18), consent checkboxes (P0-2), submit label (P1-6).

### 4. website/pricing.html: qualifier for new customers (TR-95)

a) Monthly card (~line 271):
- Before: `<div class="text-xs font-semibold text-emerald-700 mt-1">£1.99 first month, then £4.99/mo</div>`
- After: `<div class="text-xs font-semibold text-emerald-700 mt-1">£1.99 first month for new customers, then £4.99/month</div>`

b) Monthly card paragraph (~line 274):
- Before: `Pay £1.99 for your first month. Stay flexible and cancel in 1 click anytime.`
- After: `If you are new, you pay £1.99 for your first month. Cancel in 1 click at any time.`

c) FAQ "How does the Monthly Plan work?" (~line 495):
- Before: `Your first 30 days cost £1.99, then billing is £4.99 per month. Cancel in 1 click inside the portal anytime.`
- After: `If you are new to Sweepr DeepBlock, your first month costs £1.99. After that it is £4.99 a month. If you had the £1.99 month before, you pay £4.99 from the start. Cancel in 1 click at /login any time.`

Do NOT change: the `Flexible &middot; £1.99 Intro` badge, the `£4.99` headline price, the JSON-LD offers (name "Monthly Plan (£1.99 1st Month Intro)", price 1.99), `href="/order?plan=monthly"`, `id="compareBtnMonthly"`, title/h1/meta.

File count: 3 files changed (server.js, website/order.html, website/pricing.html).

## Guardrails honoured (quoted)

- TR-86: "/order?plan=monthly sends applyDiscount=true by default for first-time buyers (server eligibility at server.js:4937-4942 unchanged). Keep the ?plan= values, preselection logic and begin_checkout (order.html:1537) name and params." ... "Requires the TR-92 coupon fallback fix first. Add a dated GA4/CRM annotation for the begin_checkout value step (4.99 to 1.99)." The modal "behind a disabled flag" part is delivered by P0-18 (same lane, next action); this plan only adds a guard so it never offers the intro to a known returning customer.
- TR-92: "change the catch at server.js:528-530 so a failed coupon creation never returns STRIPE_COUPON 'sweepr_intro_gbp_300' for a non-GBP currency: return the currency's own coupon id via a retry, or fail with a logged error and show the full price with a message. Keep coupon ID naming sweepr_intro_<currency>_<amount>, keep the eligibility check at server.js:4937-4942." Both options are used: one GET retry, then logged failure + 409 with the full price message.
- TR-93: "All ~380 /order?plan= links and their values stay unchanged; verify by a link crawl count before and after."
- TR-95: "Add the qualifier 'first month for new customers' next to £1.99 on the pricing card in the same release, and show returning customers a line at checkout explaining the £4.99 price."
- Hard rules: no sitemap/IndexNow changes; no analytics event renamed; pricing and order are not protected winners; house style (UK English, no em-dashes, short sentences, "Sweepr DeepBlock").

## Tests

1. `node --check server.js`
2. Extract and syntax-check the order.html inline scripts:
   `node -e "const s=require('fs').readFileSync('website/order.html','utf8');let i=0;for(const m of s.matchAll(/<script(?![^>]*(src=|application\/ld\+json))[^>]*>([\s\S]*?)<\/script>/g)){i++;try{new Function(m[2])}catch(e){console.error('script',i,e.message);process.exitCode=1}}console.log('scripts',i)"`
3. Link-count guard (TR-93), run before editing and after, counts must match:
   `grep -rho '/order?plan=[a-z_0-9]*' website nav.js 2>/dev/null | sort | uniq -c`
4. Leftover / presence greps:
   - `grep -n "return STRIPE_COUPON;" server.js` -> 0 hits (only the guarded `if (normCurr === 'gbp' ...) return STRIPE_COUPON;` remains)
   - `grep -c "isIntroFallback(" website/order.html` -> 5 (1 definition + 4 call sites)
   - `grep -n "first month, then £4.99/mo\|first 30 days cost" website/pricing.html` -> 0
   - `grep -n "—" ` on the changed lines -> none
5. Targeted unit check of the fallback: a small node script that loads nothing from Stripe is not practical; instead read the diff and confirm no path returns `STRIPE_COUPON` when `normCurr !== 'gbp'`.
6. Local smoke (server on http://localhost:3456 if the lane runs one, no real Stripe): `curl -s -X POST -H 'Content-Type: application/json' -H 'Origin: http://localhost:3456' http://localhost:3456/api/create-subscription -d '{...}'` is NOT required and must not hit live Stripe; skip if keys are live.
7. `node scripts/schema-pricing-parity-audit.mjs` (pricing copy and JSON-LD still agree)
8. `node scripts/technical-seo-audit.mjs`
9. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari packaging). T4 posts to /api/create-subscription without applyDiscount, so it is unaffected; confirm it still passes.

## Owner steps (cannot be done here)

1. Stripe TEST mode verification (TR-86/TR-92/TR-95), before merge to production:
   - New email, /order?plan=monthly, card 4242: first invoice is the intro price in GBP (£1.99), USD ($1.99), EUR (€1.99), CAD (CA$2.99); renewal price on the subscription is the standard monthly.
   - Email that already had the intro (in `usedIntroDiscountEmails` / `introDiscountUsed`): checkout shows "You have used the £1.99 intro month before, so today is £4.99." above the Pay button, no charge on the first click, £4.99 on the second.
   - Force coupon creation to fail (e.g. a restricted test key without coupon write, or temporarily point stripeRequest at a bad coupon) for GBP, USD, EUR, CAD, AUD and JPY: no Stripe error, no GBP coupon on a non-GBP subscription, the full-price message shows.
2. Deploy day: add a dated GA4 annotation and a CRM sync note: "begin_checkout value for plan=monthly drops from 4.99 to 1.99 (P0-1, intro applied by default)".
3. Note for the owner: `usedIntroDiscountEmails` is an in-memory Set rebuilt from accounts; if accounts are not persisted across restarts, a returning customer may get the intro twice. Not changed here.

## Pages likely to change grade (conservative)

- `order` (F): closes its headline privacyPricing failure, but pre-ticked consent (P0-2), the modal (P0-18), the ticker (P0-17), "Prices may change" (P0-31) and contrast/clipped h1 remain. Stays F. Resolved label: "Monthly plan charges £4.99 on first payment by default although every page promises £1.99".
- `pricing` (D): closes the £1.99 mismatch, but unnamed competitor anchor, unbacked "Most Popular", no day-8 statement and the AI-slop/scam claims remain. Stays D. Resolved label: "Monthly card promises '£1.99 first month' but /order?plan=monthly charges £4.99 unless the exit-intent modal fires".
