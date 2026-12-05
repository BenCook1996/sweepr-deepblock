# P0-2 plan: Remove the pre-ticked consent boxes and auto-ticking on /order

LANE worktree: `/home/claude/wt/L1` (HEAD 22a3b94, P0-1 already committed). Edit only there. Line numbers below are from 22a3b94; re-locate by the quoted text.

## Goal and findings closed

Pre-ticked consent is not valid consent under UK GDPR/PECR, and the wallet buttons tick both boxes in code. The email is also sent to the CRM on blur with no notice.

Findings this closes on `order` (current grade F):
- privacyPricing: "Pre-ticked consent checkboxes and auto-ticking on wallet click" (order.html:711, 718, 1970-1971, 2015-2016; now 711, 718, 1684-1687, 1983-1986, 2013-2031).
- privacyPricing: "Email sent to CRM as a lead on blur before purchase, with no notice" (closed in the TR-90 form: capture kept, now disclosed, marketing gated on an unticked box).
- lifecycle (Signup/Checkout): "Plan switch modal and pre-ticked boxes create chargeback and refund risk" (the pre-ticked half only; the modal half is P0-18).
- contentIssues "Provide Helpful Microcopy at Friction Points": "Terms text omits the renewal date (713); no line explains that wallet buttons accept the terms" (both parts; the "raw Stripe errors" part is P1-6).
- uxLaw "Fitts's Law": "Checkboxes 13x16 px" (the two boxes go; the one new box is 20px in a 44px row).
- order consent copy "Prices may change with notice" (713) against "Locked-In £29.99/yr Rate": the line is deleted with the box (owner to confirm, see Owner steps).

NOT closed here (other actions own them): exit-intent/inactivity modal and silent plan switch (P0-18), ticker (P0-17), Pay button amount and Stripe error mapping (P1-6), "Locked-In" price-lock claim wording (P0-31), terms rewrite (P1-31), wallet logos (P2-7), guarantee strip AT14 and badges AT8. Do not touch them.

## Guardrails (TR-90, Approve with Guardrails, binding)

> Remove the pre-ticked boxes and the auto-tick on wallet click (order.html:711/718, 1970-1971, 2015-2016) now. Replace them with one unticked marketing opt-in checkbox whose state is sent with the order. Keep /api/lead on email blur only with a visible line under the email field saying the address is saved to send a checkout reminder, and do not send marketing unless the box is ticked. Keep the email and Stripe Elements field contract. Verify: page loads and wallet clicks leave the box unticked.

Also:
- Keep `#email` (id, type, autocomplete, required), `#cardName`, `#billingPostcode`, `#stripeCardNumber/#stripeCardExpiry/#stripeCardCvc` exactly as they are (CRM-forms field contract).
- Keep the `/api/lead` blur/change listeners and the submit-time `captureOrderLead()` call. Keep the `add_payment_info` event name and its existing properties. Keep `checkout_started`, `order_payment_error` names. Only ADD properties.
- Keep every `/api/create-subscription` body field; only ADD `marketingOptIn`.
- `/order` is not a protected ranking winner; do not change its `<title>` or `<h1>` in this action anyway.
- No sitemap/IndexNow change. No em-dashes. Brand "Sweepr DeepBlock".

## Exact changes

Two files: `website/order.html`, `server.js`.

### 1. website/order.html: email notice (under the email field)

Locate (line ~652-653):
```html
              <input type="email" id="email" required placeholder="you@example.com" autocomplete="email" inputmode="email"
                class="w-full p-2.5 sm:p-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all">
            </div>
```
Replace with (adds `aria-describedby` and one `<p>`; nothing else on the input changes):
```html
              <input type="email" id="email" required placeholder="you@example.com" autocomplete="email" inputmode="email" aria-describedby="emailReminderNote"
                class="w-full p-2.5 sm:p-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all">
              <p id="emailReminderNote" class="mt-1 text-xs text-gray-600">I save this address to send you one reminder if you do not finish.</p>
            </div>
```
Leave the label text ("Email Address (For instant license key)") and the Stripe Link pill unchanged (AT11 is not in this action).

### 2. website/order.html: wallet line under the express row

Locate the end of the express block (line ~573-575):
```html
              </div>
            </div>
          </div>

          
          <div class="relative flex py-1.5 items-center">
```
i.e. the closing `</div>` of `#expressPaymentRow` followed by the closing `</div>` of its `space-y-1.5` wrapper. Insert, between the `#expressPaymentRow` closing `</div>` and the wrapper's closing `</div>`:
```html
            <p id="walletTermsNote" class="text-xs text-gray-600 text-center">If you pay with PayPal, Google Pay or Apple Pay, you agree to the terms at the bottom of this form.</p>
```

### 3. website/order.html: replace the two pre-ticked boxes

Locate the whole block (lines 709-723), starting:
```html
          <div class="space-y-2 text-xs text-gray-700 pt-1">
            <label class="flex items-start gap-2.5 cursor-pointer select-none">
              <input type="checkbox" id="termsConsent" required checked
```
and ending with the `</div>` after the `#legalConsent` label (the one containing "I agree to the <a href="/terms" ...>Terms of Service</a>, ... and <a href="/refund" ...>Refund Policy</a>."). Replace the whole block with:
```html
          <div class="space-y-2 text-xs text-gray-700 pt-1">
            <label for="marketingOptIn" class="flex items-center gap-2.5 min-h-[44px] cursor-pointer select-none">
              <input type="checkbox" id="marketingOptIn" name="marketingOptIn" class="w-5 h-5 shrink-0 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer">
              <span class="leading-snug">Email me tips and offers (optional)</span>
            </label>

            <p id="orderTermsNote" class="leading-snug">
              By paying you agree to the <a href="/terms" class="text-blue-600 underline font-medium">Terms</a>, <a href="/privacy" class="text-blue-600 underline font-medium">Privacy Policy</a> and <a href="/refund" class="text-blue-600 underline font-medium">Refund Policy</a>.
              <span id="renewalNote">You pay £29.99 today. Your plan renews at £29.99 each year until you cancel.</span>
              Cancel in 1 click at <a href="/login" class="text-blue-600 underline font-medium">/login</a>.
            </p>
          </div>
```
The checkbox has NO `checked` and NO `required`. `#introPriceNote` and `#submitBtn` stay directly below, unchanged.

### 4. website/order.html: one renewal-note helper replaces the 5 `termsConsentLabel` writes

4a. Add these two functions directly above `function updateOrderUI() {` (line ~1086):
```js
    function addMonthsClamped(date, months) {
      const d = new Date(date.getTime());
      const day = d.getDate();
      d.setDate(1);
      d.setMonth(d.getMonth() + months);
      const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
      d.setDate(Math.min(day, lastDay));
      return d;
    }

    function setRenewalNote(todayFmt, renewFmt, months, cadence) {
      const el = document.getElementById('renewalNote');
      if (!el) return;
      let dateText = '';
      try {
        dateText = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
          .format(addMonthsClamped(new Date(), months));
      } catch (e) {}
      el.textContent = dateText
        ? `You pay ${todayFmt} today. Your plan renews at ${renewFmt} on ${dateText}, then ${cadence}, until you cancel.`
        : `You pay ${todayFmt} today. Your plan renews at ${renewFmt} ${cadence} until you cancel.`;
    }
```

4b. In `updateOrderUI()`, replace each of the five two-line statements that start `document.getElementById('termsConsentLabel').textContent =` (with their template-literal line) as follows:
- suite_annual branch (text "...annually unless I cancel before my next renewal. I can cancel anytime in 1 click via my online Customer Portal."): `setRenewalNote(totalFormatted, totalFormatted, 12, 'every year');`
- annual branch (same text): `setRenewalNote(totalFormatted, totalFormatted, 12, 'every year');`
- six_month branch ("...every 6 months unless I cancel..."): `setRenewalNote(totalFormatted, totalFormatted, 6, 'every 6 months');`
- monthly + `isDiscountApplied` branch ("I agree to pay ${totalFormatted} today for my 1st month..."): `setRenewalNote(totalFormatted, monthlyFmt, 1, 'every month');`
- monthly, no discount branch ("...auto renew at ${totalFormatted} monthly..."): `setRenewalNote(totalFormatted, monthlyFmt, 1, 'every month');`

After this, `grep -c termsConsentLabel website/order.html` must be 0.

Resulting copy (GBP, 5 Dec 2026): annual "You pay £29.99 today. Your plan renews at £29.99 on 5 December 2027, then every year, until you cancel."; monthly intro "You pay £1.99 today. Your plan renews at £4.99 on 5 January 2027, then every month, until you cancel."; six-month "... renews at £19.99 on 5 June 2027, then every 6 months, ..."; suite "... £89.99 ... 5 December 2027, then every year, ...". Uses localized `*Formatted` values, so other currencies work unchanged.

### 5. website/order.html: order draft no longer stores or restores consent

5a. In `saveOrderDraft` `draftPayload` (line ~972-976) delete the two lines
```js
          termsConsent: Boolean(document.getElementById('termsConsent')?.checked),
          legalConsent: Boolean(document.getElementById('legalConsent')?.checked)
```
and remove the now-trailing comma after `isRamTamerAdded: Boolean(isRamTamerAdded),` (leave it as `isRamTamerAdded: Boolean(isRamTamerAdded)`).

5b. In `restoreOrderDraft` delete the two `if (typeof draft.termsConsent === 'boolean') {...}` and `if (typeof draft.legalConsent === 'boolean') {...}` blocks (lines ~1004-1011). Do NOT add a restore for `marketingOptIn`: a restored page always shows the box unticked.

5c. In `bindOrderDraftListeners` delete the whole `['termsConsent', 'legalConsent'].forEach((id) => { ... });` block (lines ~1034-1040).

### 6. website/order.html: remove all three auto-tick sites

6a. `async function handleGooglePayClick(cardPaymentMethod) {` (line ~1683): delete its first four lines
```js
      const termsConsent = document.getElementById('termsConsent');
      const legalConsent = document.getElementById('legalConsent');
      if (termsConsent) termsConsent.checked = true;
      if (legalConsent) legalConsent.checked = true;
```
(and the blank line after them).

6b. `function triggerApplePay() {` (line ~1982): delete the same four lines (and the blank line after).

6c. `async function triggerCheckout(method = 'card') {` (line ~2008):
- delete `const termsConsent = document.getElementById('termsConsent');` and `const legalConsent = document.getElementById('legalConsent');`
- replace
```js
      if (method !== 'paypal' && method !== 'apple_pay') {
        if (!termsConsent.checked || (legalConsent && !legalConsent.checked)) {
          showError('Please agree to the subscription terms, Terms of Service, and Privacy Policy to proceed.');
          return;
        }
        if (!email || !email.includes('@')) {
```
with
```js
      if (method !== 'paypal' && method !== 'apple_pay') {
        if (!email || !email.includes('@')) {
```
- delete the `} else {` branch that sets `termsConsent.checked = true; legalConsent.checked = true;` so the block closes with a plain `}` after the email check's `return; }`.

Afterwards `grep -nE "termsConsent|legalConsent|\.checked = true" website/order.html` must return nothing.

### 7. website/order.html: send the opt-in state with the order and with the lead

7a. Add near `let lastCapturedLeadEmail = '';` (line ~2242), above it:
```js
    function getMarketingOptIn() {
      return Boolean(document.getElementById('marketingOptIn')?.checked);
    }
```
(It must be a function declaration so it is hoisted for the wallet handlers defined earlier in the script.)

7b. Add `marketingOptIn: getMarketingOptIn(),` as a new property after `paymentMethod: ...` in ALL FOUR `/api/create-subscription` bodies:
- Google Pay (`paymentMethod: 'google_pay'`, line ~1739)
- Payment Request `paymentmethod` handler (`paymentMethod: 'wallet'`, line ~1840)
- card case A (`paymentMethod: 'card'`, line ~2092)
- redirect/wallet case B (`paymentMethod: method,` followed by `confirmOnServer: true`, line ~2157): put it between those two lines.
Mind commas: each preceding line needs a trailing comma; the last property must not end with one.

7c. In `captureOrderLead()` change the lead body
```js
        body: JSON.stringify({ email, name })
```
to
```js
        body: JSON.stringify({ email, name, marketingOptIn: getMarketingOptIn() })
```
Do not change the `add_payment_info` event.

### 8. server.js: record the opt-in, gate the lead as reminder-only

8a. `/api/lead` handler (locate `// API 1b: Lead Capture when visitor enters email on /order`). After `const safeName = ...;` add:
```js
    const marketingOptIn = body.marketingOptIn === true;
```
and in the `reportToSweeprCrm('/api/crm/leads?project=deepblock', { ... source: 'order_page' })` payload add two properties after `source: 'order_page'`:
```js
      source: 'order_page',
      purpose: 'checkout_reminder',
      marketing_opt_in: marketingOptIn
```
(Response body unchanged.)

8b. `/api/create-subscription` handler (locate `// API 2: Create Stripe Subscription for On-Page Stripe Elements`). After `const includeRamTamer = true;` add:
```js
    const marketingOptIn = body.marketingOptIn === true;
```
After the `upsertLocalAccount({...status: 'pending'});` call (the `const acc = upsertLocalAccount({` inside this handler) add:
```js
    acc.marketing_opt_in = marketingOptIn;
    if (marketingOptIn) acc.marketing_opt_in_at = new Date().toISOString();
```
In the `checkout_started` telemetry `properties: { plan, ramTamerAddon: includeRamTamer, paymentMethod, ...` add `marketing_opt_in: marketingOptIn,` after `paymentMethod,`.
In the Stripe `const metadata = { ... }` object add `marketing_opt_in: marketingOptIn ? 'true' : 'false',` after the `addons:` line (Stripe metadata values must be strings).

Do not change validation, pricing, coupon or any other field. `body.marketingOptIn` missing or non-boolean means `false` (never opt in by default).

## Tests to run

1. `node --check server.js`
2. Extract and syntax-check the inline script: `node -e "const h=require('fs').readFileSync('website/order.html','utf8');const m=[...h.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]);m.forEach((s,i)=>{try{new Function(s)}catch(e){console.error('script',i,e.message);process.exitCode=1}});console.log(m.length,'inline scripts ok')"` (skip JSON-LD blocks if any fail only because they are JSON).
3. Greps (all must hold):
   - `grep -cE "termsConsent|legalConsent|termsConsentLabel" website/order.html` -> 0
   - `grep -c "checked = true" website/order.html` -> 0
   - `grep -nE 'type="checkbox"[^>]*checked' website/order.html` -> none
   - `grep -c 'id="marketingOptIn"' website/order.html` -> 1; `grep -c "marketingOptIn: getMarketingOptIn()" website/order.html` -> 5 (4 create-subscription bodies + lead)
   - `grep -c "I save this address to send you one reminder if you do not finish." website/order.html` -> 1
   - `grep -c "Prices may change with notice" website/order.html` -> 0
   - `grep -n "—" ` on the added lines -> none (no em-dashes)
   - `grep -c "addEventListener('blur', captureOrderLead)" website/order.html` -> 1 (lead capture kept)
4. Small node check of the date helper: copy `addMonthsClamped` into a script and assert 31 Jan 2027 + 1 -> 28 Feb 2027, 5 Dec 2026 + 12 -> 5 Dec 2027, 31 Aug 2026 + 6 -> 28 Feb 2027.
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari Windows-only failures; compare against a run on HEAD if anything else fails).
6. `node scripts/technical-seo-audit.mjs` and `node scripts/schema-pricing-parity-audit.mjs` (no new failures vs HEAD).
7. If the local server is used: `curl -s localhost:3456/order | grep -c 'id="marketingOptIn"'` -> 1 and no `checked` on it. Do NOT POST to /api/create-subscription or /api/lead against production; local only, and only if Stripe is not configured (expect 503 stripe_not_configured).
8. Afterwards discard test side effects: `git -C /home/claude/wt/L1 checkout -- data/ && rm -rf /home/claude/wt/L1/extension/_metadata`.

## Owner steps (cannot be done here)

1. sweepr_crm (separate service, not in this repo): send at most ONE checkout reminder to leads with `source: 'order_page'` / `purpose: 'checkout_reminder'`, and send marketing email only where `marketing_opt_in` is true (CRM lead payload, `checkout_started` property, Stripe customer metadata `marketing_opt_in`). Until that is configured, the page promise "one reminder" depends on the CRM's current behaviour: check it before deploy.
2. Confirm dropping "Prices may change with notice" from checkout (the critic flagged this for owner sign-off in order-AT12; P1-31 owns the terms page wording).
3. Privacy policy should mention the checkout reminder email (owned by P0-5; flag there).
4. Before deploy: in Stripe test mode, check that a card, Google Pay and PayPal order each create a customer with `marketing_opt_in` metadata matching the box, and that clicking each wallet button leaves the box unticked.

## Pages likely to change grade

- `order` stays **F**. This removes the pre-ticked consent and auto-tick (a legal defect) and discloses the lead capture, but the silent plan-switching exit-intent modal (P0-18), the "38,231+ ... C++" ticker (P0-17), the "Locked-In" vs price-change tension in the price-lock claim (P0-31), clipped h1 and 8 contrast fails (P1-22) all remain, and any one of those keeps it credibility-harming. List as resolved: "Pre-ticked consent checkboxes and auto-ticking on wallet click", "Email sent to CRM as a lead on blur before purchase, with no notice", and the consent part of the Fitts's Law and microcopy findings.
- No other page changes.
