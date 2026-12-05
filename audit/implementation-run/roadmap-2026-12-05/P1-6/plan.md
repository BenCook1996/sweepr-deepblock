# P1-6 plan: Show amount and renewal on the Pay button and map card errors to plain English

Lane: /home/claude/wt/L1 (branch already carries P0-1, P0-2, P0-14, P0-17, P0-18, P0-22, P0-31, P1-5). One file changes: `website/order.html`. No server, nav.js, sitemap or test edits.

## Goal and audit findings closed

Page `order` (grade F), from `CACHE/pages/order.json`:
- Content issue **Prioritize Action-Oriented Labels** (Needs Work): "Submit 'Complete Secure Order' (731) hides the amount. Fix: AT13 with live price."
- Content issue **Provide Helpful Microcopy at Friction Points** (Fail), the part "errors are raw Stripe messages (2102) ... map Stripe decline codes to plain messages (AT18)". (The renewal-date and wallet-terms parts were already done by P0-2.)
- aiTells `order-AT13` (submit button), `order-AT18` (generic error), plus the same-area error/processing finals `order-AT17`, `order-AT19`, `order-AT20`.
- Action text: "#submitBtn 'Complete Secure Order' -> 'Pay £1.99 today' with sub-line 'Then £4.99/month from <date>. Cancel any time.' (AT12/AT13). Map Stripe codes card_declined, insufficient_funds, expired_card, incorrect_cvc to one-line messages that all end 'You have not been charged.'; drop the 'Name On Card' field."

Label choice: the AT13 critic final is "Pay £29.99 and get my key"; the roadmap action (written later, and paired with the sub-line) is "Pay £X today". Use the action's form `Pay £X today` because the sub-line starts "Then ...", which only reads right after "today". Built from the live `totalFormatted`, so Monthly reads "Pay £1.99 today" and non-GBP shows the local amount. Wallet / local-method labels ("CONTINUE WITH REVOLUT PAY" etc.) stay unchanged (AT13 note: "wallet labels unchanged"; test T5-03.4 asserts /REVOLUT PAY/).

## Exact changes (all in website/order.html; locate by quoted text)

### 1. Submit button markup and sub-line (around line 727-733)
Current:
```html
              <span id="submitBtnText">Complete Secure Order</span>
            </button>
          </div>
```
New (also add `aria-describedby="submitBtnSubline"` to the `<button type="submit" id="submitBtn" ...>` opening tag; keep every other attribute and class as is):
```html
              <span id="submitBtnText">Pay £29.99 today</span>
            </button>
            <p id="submitBtnSubline" class="mt-2 text-center text-sm text-gray-700">Then £29.99/year. Cancel any time.</p>
          </div>
```
(The static text matches the static annual default already used by `#renewalNote`; JS replaces both on load.)

### 2. Pay label state + `setRenewalNote` (function at ~line 1082)
Just above `function setRenewalNote(`, add:
```js
    // Label for the card Pay button, kept in step with the plan and price.
    let payButtonLabel = 'Pay £29.99 today';
    const RENEW_SUFFIX = { 1: '/month', 6: ' every 6 months', 12: '/year' };

    function applyPayButtonLabel() {
      const t = document.getElementById('submitBtnText');
      if (t && (selectedLogoMethod || 'card') === 'card') t.textContent = payButtonLabel;
    }
```
Replace the body of `setRenewalNote` so it also sets the label and sub-line. Keep the existing `renewalNote` text exactly as it is (P0-2 consent copy). New function:
```js
    function setRenewalNote(todayFmt, renewFmt, months, cadence) {
      let dateText = '';
      try {
        dateText = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
          .format(addMonthsClamped(new Date(), months));
      } catch (e) {}
      const el = document.getElementById('renewalNote');
      if (el) {
        el.textContent = dateText
          ? `You pay ${todayFmt} today. Your plan renews at ${renewFmt} on ${dateText}, then ${cadence}, until you cancel.`
          : `You pay ${todayFmt} today. Your plan renews at ${renewFmt} ${cadence} until you cancel.`;
      }
      payButtonLabel = `Pay ${todayFmt} today`;
      applyPayButtonLabel();
      const sub = document.getElementById('submitBtnSubline');
      if (sub) {
        const suffix = RENEW_SUFFIX[months] || ` ${cadence}`;
        sub.textContent = dateText
          ? `Then ${renewFmt}${suffix} from ${dateText}. Cancel any time.`
          : `Then ${renewFmt}${suffix}. Cancel any time.`;
      }
    }
```
Note `selectedLogoMethod` is a `let` declared at ~line 1262, after this function in source order but before any call at runtime (updateOrderUI is first called from initCheckout on DOMContentLoaded). Executor: confirm with a quick load that there is no TDZ ReferenceError; if there is, read it as `typeof selectedLogoMethod === 'undefined'` is not usable for `let`, so instead move `let selectedLogoMethod = 'card';` above `payButtonLabel` (delete it at its old place).

Expected results: Annual "Pay £29.99 today" / "Then £29.99/year from 5 December 2027. Cancel any time."; 6-month "Then £19.99 every 6 months from 5 June 2027. ..."; Monthly intro "Pay £1.99 today" / "Then £4.99/month from 5 January 2027. Cancel any time."; Monthly returning customer "Pay £4.99 today" / "Then £4.99/month from ..."; Suite "Pay £89.99 today" / "Then £89.99/year from ...".

### 3. `selectPaymentLogoMethod` (~line 1309-1365)
- Delete the lines that fetch and use `cardNameLabel`, `cardNameInput`, `cardNameCol` (the three `const` lines and the six `if (cardName...)` lines in both branches).
- Card branch: replace `if (submitBtnText) submitBtnText.textContent = 'Complete Secure Order';` with `if (submitBtnText) submitBtnText.textContent = payButtonLabel;`
- Non-card branch: keep `CONTINUE WITH ${meta.shortUpper}` unchanged.

### 4. Drop the 'Name On Card' field
- Markup (~line 691-703): delete the whole `<div id="cardNameCol" class="col-span-7"> ... </div>` block (label "Name On Card", input `#cardName` placeholder "John Doe"). Change `<div id="postcodeCol" class="col-span-5">` to `<div id="postcodeCol" class="col-span-12 sm:col-span-6">`. Keep the postcode input, its label, `required`, and the show/hide logic in selectPaymentLogoMethod.
- `saveOrderDraft`: delete `const cardName = ...` line, the `cardName ||` term in `hasAnyInput`, and `cardName: document.getElementById('cardName')?.value || '',` in `draftPayload`.
- `restoreOrderDraft`: delete `setVal('cardName', draft.cardName);`.
- `bindOrderDraftListeners`: remove `'cardName',` from `textIds`.
- Google Pay direct (~line 1726): `const payerName = paymentData?.paymentMethodData?.info?.billingAddress?.name || undefined;`
- PaymentRequest (~line 1829): `const payerName = ev.payerName || undefined;`
- `triggerCheckout`: delete `const cardName = document.getElementById('cardName').value.trim();` (this one has no `?.`, so it would throw once the input is gone). Delete the block
  ```js
          if (!cardName) {
            document.getElementById('cardName').focus();
            throw new Error('Please enter the name on your card.');
          }
  ```
  In the card `/api/create-subscription` body delete `name: cardName,`; in `billing_details` delete `name: cardName,` (Stripe does not require a cardholder name; server.js treats `body.name` as optional and only adds it to the customer when present). In the non-card body delete `name: cardName || undefined,`.
- `captureOrderLead`: delete `const nameEl = document.getElementById('cardName');` and set `const name = undefined;` or simply call `postLead(email);` (postLead already sends `name` as undefined -> dropped by JSON.stringify). Same in the `marketingOptIn` change listener: delete the `const name = ...cardName...` line and call `postLead(email);`.
- After the edits, `grep -n "cardName" website/order.html` must return 0 hits.

### 5. Plain-English Stripe errors (new helper, put just above `function showError(`)
```js
    // Plain-English messages for common card errors. Each one is shown before any money is taken.
    const FRIENDLY_PAYMENT_ERRORS = {
      insufficient_funds: 'Your bank says there is not enough money on this card. Try another card or another way to pay. You have not been charged.',
      expired_card: 'This card has expired. Check the expiry date or use another card. You have not been charged.',
      incorrect_cvc: 'The security code does not match. Check the 3 digits on the back of your card (4 on the front for Amex). You have not been charged.',
      card_declined: 'Your bank declined this card. Try another card, or call your bank and try again. You have not been charged.'
    };
    const GENERIC_PAYMENT_ERROR = 'That payment did not go through and you have not been charged. Try again or pick another way to pay. Still stuck? Email support@sweeprdeepblock.com.';

    function friendlyPaymentError(stripeErr) {
      if (!stripeErr) return GENERIC_PAYMENT_ERROR;
      const keys = [stripeErr.decline_code, stripeErr.code];
      for (const k of keys) {
        if (k && FRIENDLY_PAYMENT_ERRORS[k]) return FRIENDLY_PAYMENT_ERRORS[k];
      }
      // Field checks ("Your card number is incomplete.") happen before any charge and are already clear.
      if (stripeErr.type === 'validation_error' && stripeErr.message) return stripeErr.message;
      return GENERIC_PAYMENT_ERROR;
    }

    function paymentErrorCode(stripeErr) {
      return String((stripeErr && (stripeErr.decline_code || stripeErr.code)) || '').slice(0, 40);
    }
```
Order matters: `decline_code` first (Stripe sends `code: 'card_declined'` with `decline_code: 'insufficient_funds'`; `incorrect_cvc` and `expired_card` can arrive as either field).

Use it:
- Card path in `triggerCheckout`: replace
  `throw new Error(stripeErr.message || 'Payment was declined by your card issuer.');`
  with
  ```js
            const payErr = new Error(friendlyPaymentError(stripeErr));
            payErr.paymentCode = paymentErrorCode(stripeErr);
            throw payErr;
  ```
  and change the catch at the end of `triggerCheckout` from `showError(err.message || 'An unexpected error occurred. Please verify your details.');` to `showError(err.message || 'An unexpected error occurred. Please verify your details.', err && err.paymentCode);` (fallback text unchanged on purpose: this catch also runs after a successful charge if /api/confirm-subscription fails, so it must not say "not charged").
- PaymentRequest path: `showError(confirmError.message || 'Payment confirmation failed.');` -> `showError(friendlyPaymentError(confirmError), paymentErrorCode(confirmError));` and `showError(actionError.message || '3D Secure authentication failed.');` -> `showError(friendlyPaymentError(actionError), paymentErrorCode(actionError));`. `showError(data.error || 'Payment failed.');` -> `showError(data.error || GENERIC_PAYMENT_ERROR);`.
- `showError(msg)` -> `showError(msg, code)`; inside the `order_payment_error` payload keep `error_message`, `plan`, `payment_method` exactly and add `error_code: String(code || '')`. Event name unchanged.

### 6. Other critic-approved error/processing finals on the same Pay flow
- AT17 processing span (~line 2049): `<span class="uppercase tracking-wide font-black">Processing Secure Payment...</span>` -> `<span class="font-black">Taking payment. Do not close this tab.</span>`
- AT18 fallbacks before any charge: `throw new Error(subData.error || 'Unable to initiate card payment.');` -> `throw new Error(subData.error || GENERIC_PAYMENT_ERROR);` and `throw new Error(subData.error || 'Unable to process payment. Please verify your payment details.');` -> `throw new Error(subData.error || GENERIC_PAYMENT_ERROR);` (server error text still wins when present).
- AT20: `throw new Error('Secure card payment form is still loading. Please wait a moment or refresh the page.');` -> `throw new Error('The card form is still loading. Wait a few seconds, then try again.');`
- AT19: `throw new Error('Blocked unsafe checkout redirect URL.');` -> `throw new Error('Something went wrong on my side. Please do not pay again. Email support@sweeprdeepblock.com and I will check your order.');`

### NOT to change
- `#renewalNote` and `#orderTermsNote` wording, `#walletTermsNote`, `#marketingOptIn`, `#emailReminderNote`, `#introPriceNote` (P0-1/P0-2 copy, legal consent).
- Wallet and local-method button labels; `PAYMENT_METHOD_META`.
- Event names `order_payment_error`, `add_payment_info`, `begin_checkout`, `purchase`, `order_plan_switched`; existing params; `?plan=`, `?offer=`, `&src=` handling; `applyDiscount` logic.
- The `?error=payment_cancelled` message at ~line 1515, the Google Pay direct `err.message` fallback, `'Connection error during wallet checkout.'` (may run after a charge), and the final catch fallback text.
- The disabled intro modal (P0-18 owns its removal); the header, h1, ticker, trust badges, guarantee strip (other actions: P1-22, P2-2, P2-7).
- `server.js`, `nav.js`, sitemap, IndexNow, noindex.

## Guardrails honoured (quoted)
- TR-90 (CRM-forms): "Keep the email and Stripe Elements field contract." Email and the three Stripe Elements are untouched; only the free-text name input goes, which the action asks for and server.js treats as optional (`const name = typeof body.name === 'string' ? ... : ''`, then `...(name ? { name } : {})`). Log for the owner: CRM-forms field `cardName` removed; leads and customers will no longer carry a typed name (wallet payer names still flow).
- TR-87 (add_payment_info): untouched in this action ("Keep the event name add_payment_info ...").
- TR-86/TR-92: "Keep the ?plan= values, preselection logic and begin_checkout ... name and params." No change to them.
- AT18 critic note: "R1 caught card advice on the wallet path and the analytics payload change (CRM-event-order_payment_error)". The generic message has no card advice; `error_message` values change and a new `error_code` param is added, so the owner annotates it.
- ROLES rule 5: keep analytics event names and funnel params. Done.
- House style: no em-dashes, UK English, first person ("on my side", "I will"), FKGL low (short sentences).

## Tests
1. Inline-script syntax check:
   `node -e "const s=require('fs').readFileSync('website/order.html','utf8');const m=[...s.matchAll(/<script(?![^>]*src)(?![^>]*application\/(?:ld\+)?json)[^>]*>([\s\S]*?)<\/script>/g)];m.forEach((x,i)=>{try{new Function(x[1])}catch(e){console.error('script',i,e.message);process.exitCode=1}});console.log(m.length,'inline scripts parsed')"` (run from the lane root).
2. `grep -c "cardName\|Name On Card\|Complete Secure Order\|Processing Secure Payment\|Blocked unsafe checkout\|Unable to process payment\|Unable to initiate card" website/order.html` -> 0.
3. Mapping unit check: small node script that slices `FRIENDLY_PAYMENT_ERRORS` through `paymentErrorCode` out of order.html, evals it, and asserts: `{code:'card_declined',decline_code:'insufficient_funds'}` -> insufficient message; `{code:'expired_card'}`, `{code:'incorrect_cvc'}`, `{code:'card_declined',decline_code:'incorrect_cvc'}`, `{code:'card_declined',decline_code:'generic_decline'}` -> matching messages; all four end with "You have not been charged."; `{type:'validation_error',message:'Your card number is incomplete.'}` -> that message; `{code:'processing_error',type:'card_error'}` and `null` -> GENERIC.
4. `node scripts/technical-seo-audit.mjs` (order.html still has begin_checkout, order_payment_error, 'purchase').
5. `node scripts/schema-pricing-parity-audit.mjs`.
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari Windows-only failures; compare with baseline if any fail, using a throwaway worktree, never git stash).
7. Browser check (if puppeteer is available locally, as the tier-5 suite uses): load http://localhost:<port>/order, /order?plan=monthly, /order?plan=six_month, /order?plan=suite_annual: no console errors; `#submitBtnText` reads "Pay £29.99 today" / "Pay £1.99 today" / "Pay £19.99 today" / "Pay £89.99 today"; `#submitBtnSubline` matches /^Then £\d+\.\d{2}(\/month|\/year| every 6 months) from \d{1,2} [A-Z][a-z]+ \d{4}\. Cancel any time\.$/; click Revolut Pay tab -> label /REVOLUT PAY/, back to card -> "Pay £X today"; no `#cardName` in DOM. Optionally run `node --test --test-name-pattern="T5-03" tests/e2e-tier5-adversarial.test.mjs`.
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` is not required (no nav/template/server change); run it only if time allows.
9. Afterwards: `git -C /home/claude/wt/L1 checkout -- data/` and `rm -rf /home/claude/wt/L1/extension/_metadata` if tests touched them (reviewer does this before commit).

## Owner steps
- In Stripe test mode, try the test cards 4000000000009995 (insufficient_funds), 4000000000000069 (expired_card), 4000000000000127 (incorrect_cvc) and 4000000000000002 (card_declined) on /order and confirm each shows its plain message ending "You have not been charged." and that `order_payment_error` arrives in GA4 DebugView with `error_code` set.
- On deploy day, add a GA4/CRM annotation: "order_payment_error: error_message values now plain-English; new error_code param; Name On Card field removed from /order".
These are verification steps, not blockers: the code change is complete here, so the action can be "done" once reviewed (or "partial" if the reviewer wants the Stripe test-card run as a gate).

## Pages likely to change grade
- `order` stays **F**. This resolves "Prioritize Action-Oriented Labels" (Needs Work) and the raw-Stripe-errors part of "Provide Helpful Microcopy at Friction Points", plus aiTells AT13, AT17, AT18, AT19, AT20, but the F rests on many remaining issues (fake software box, 'Included Free' stacking, uppercase SSL/'100% RISK-FREE' badges, hand-drawn wallet logos, clipped h1 and contrast fails, choice overload, the still-present dark modal markup). Regrade entry: `{"slug":"order","to":"F","resolved":["Prioritize Action-Oriented Labels","Provide Helpful Microcopy at Friction Points (raw Stripe errors)","order-AT13","order-AT17","order-AT18","order-AT19","order-AT20"]}`.
