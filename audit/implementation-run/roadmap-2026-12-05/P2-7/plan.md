# P2-7 plan: Use official wallet buttons and price-labelled plan tabs on /order

Lane: /home/claude/wt/L1 (branch HEAD bcf15ca, after P1-6). One file: `website/order.html`.
Locate everything by quoted text (line numbers below are as of bcf15ca and are hints only).

## Goal and findings closed (pages/order.json, slug `order`)
- uxLawIssues **Law of Similarity** (Needs Work): "Hand-drawn brand marks: Google letters coloured individually (557), text 'stripe' logo (606), text 'amazon pay' (625)". Fix: official Google Pay / Apple Pay buttons only, no hand-drawn marks.
- uxLawIssues **Working Memory** (Needs Work): "Plan tabs show no price (338-349)". Fix: price on each tab label.
- responsive **mobile**: "Plan tabs stack 4 full-width rows and fill the first screen; form is below the fold (order.html:337 grid-cols-1)". Fix: grid-cols-2 at base, sm:grid-cols-4.
- contentIssues **Front-Load Information** (Needs Work): "Price and form start under a 4-row plan tab stack on mobile". Fix: 2x2 tabs with prices.
- Action fix text also asks: order summary expanded by default under 768px; "More ways to pay" disclosure for Revolut Pay and Amazon Pay (part of the **Choice Overload** finding: "Revolut/Amazon under 'More ways to pay'"; the rest of Choice Overload, e.g. cutting tabs to 3, is NOT in this action).
- Uses critic-approved finals: **order-AT10** ("⚡ 1-Click Express Checkout / Instant Activation" -> "Pay with a wallet") and **order-AT21** (mobile summary hint -> "Show what is included").

## Design decisions (read before editing)
1. Wallets: a wallet slot is shown ONLY when its official button has rendered. Apple Pay = the Stripe Payment Request Button (already mounted by `setupStripePaymentRequest` when `canMakePayment().applePay`). Google Pay = Google's own `google.payments.api` `createButton` (already in `setupGooglePayButton`); this is Google's official button, and Stripe allows only one `paymentRequestButton` element per Elements instance, so it cannot host both wallets. Both hand-drawn fallback buttons are deleted. If neither wallet is available, only PayPal shows. The CSS that crops/clips Google's button iframe is deleted (altering the official button is what this action removes).
2. PayPal has no official button here (it goes through `triggerCheckout('paypal')`, a Stripe-hosted flow). Replace the fake two-tone italic "PayPal" wordmark with a plain text label; keep the button, its id, colours and onclick.
3. Card selector: delete the hand-drawn text "stripe" logo SVG; keep the Visa / Mastercard / Amex acceptance marks (not flagged); add the visible word "Card".
4. Revolut Pay and Amazon Pay move into a `<details>` "More ways to pay" disclosure, with plain-text names (no hand-drawn logos). Same `data-logo-method` values and `selectPaymentLogoMethod()` behaviour, so the submit button still reads "CONTINUE WITH REVOLUT PAY" (tests/e2e-tier5-adversarial.test.mjs:752 relies on it).
5. Summary: the summary column is visible by default below lg (covers <768px as asked; 768-1023px also starts open, which is harmless and avoids a second breakpoint state). The toggle still collapses it.
6. Only use Tailwind classes that already exist in `website/sweepr-tailwind.min.css` (it is a static build). Every class used below was checked present EXCEPT the ones handled by the page `<style>` block in step 1. Do not run `scripts/build-static-tailwind.mjs`.

## Exact changes (website/order.html)

### Step 1. Head `<style>`: remove Google Pay crop hacks, add disclosure marker CSS
Delete the two rule blocks that start with
```
    #googlePayButtonContainer > div,
    #googlePayButtonContainer button,
```
and
```
    #googlePayButtonContainer .gpay-card-info-iframe,
    #googlePayButtonContainer .gpay-card-info-animation-container {
```
(through each closing `}`; the block ends just before `/* 3D Box Mockup (SweeprCleaner Style) */`). In their place insert:
```css
    #moreWaysToPay > summary { list-style: none; }
    #moreWaysToPay > summary::-webkit-details-marker { display: none; }
    #moreWaysToPay > summary::after { content: '+'; margin-left: 0.5rem; font-weight: 700; }
    #moreWaysToPay[open] > summary::after { content: '\2212'; }
```

### Step 2. Plan tabs: 2x2 grid with prices (around line 337-350)
Replace the container opening
`<div class="bg-white rounded-2xl p-1.5 border border-gray-200/90 shadow-xs mb-5 grid grid-cols-1 sm:grid-cols-4 gap-1.5">`
with
`<div class="bg-white rounded-2xl p-1.5 border border-gray-200/90 shadow-xs mb-5 grid grid-cols-2 sm:grid-cols-4 gap-1.5" role="group" aria-label="Choose a plan">`

Keep each button's `id`, `onclick` and `class` exactly (tier2 test requires `id="planTabAnnual"` before `bg-emerald-700` in the tag). Add `aria-pressed` (true on Annual, false on the rest) and replace the inner text:
- `★ Annual Plan` -> `<span class="block">Annual</span><span class="block text-[11px] font-medium tabular-nums">£29.99/year</span>`
- `Semi-Annual Plan` -> `<span class="block">6 months</span><span class="block text-[11px] font-medium tabular-nums">£19.99/6 months</span>`
- `Monthly Plan` -> `<span class="block">Monthly</span><span class="block text-[11px] font-medium tabular-nums">£1.99, then £4.99/mo</span>`
- `Complete Suite Bundle` -> `<span class="block">Complete Suite</span><span class="block text-[11px] font-medium tabular-nums">£89.99/year</span>`

### Step 3. Tab labels in JS (updateOrderUI, the block after `const tabAnnual = document.getElementById('planTabAnnual');`)
Keep `activeTabCls` / `inactiveTabCls` strings unchanged. Add above the tab block:
```js
      const tabLabel = (name, price) =>
        `<span class="block">${name}</span><span class="block text-[11px] font-medium tabular-nums">${price}</span>`;
      const monthlyTabPrice = introUsedBefore ? `${monthlyFmt}/mo` : `${introFmt}, then ${monthlyFmt}/mo`;
```
Replace the four `textContent` lines:
- `tabAnnual.textContent = '★ Annual Plan';` -> `tabAnnual.innerHTML = tabLabel('Annual', `${annualFmt}/year`); tabAnnual.setAttribute('aria-pressed', String(selectedPlan === 'annual'));`
- `tabSix.textContent = 'Semi-Annual Plan';` -> `tabSix.innerHTML = tabLabel('6 months', `${sixFmt}/6 months`); tabSix.setAttribute('aria-pressed', String(selectedPlan === 'six_month'));`
- `tabMonthly.textContent = 'Monthly Plan';` -> `tabMonthly.innerHTML = tabLabel('Monthly', monthlyTabPrice); tabMonthly.setAttribute('aria-pressed', String(selectedPlan === 'monthly'));`
- `tabSuite.textContent = 'Complete Suite Bundle';` -> `tabSuite.innerHTML = tabLabel('Complete Suite', `${suiteFmt}/year`); tabSuite.setAttribute('aria-pressed', String(selectedPlan === 'suite_annual'));`
(`annualFmt`, `sixFmt`, `monthlyFmt`, `introFmt`, `suiteFmt` are already defined earlier in `updateOrderUI`; values come from server pricing, not user input, so innerHTML is safe.)

### Step 4. Mobile order summary open by default (around line 353-371)
- `#mobileSummaryToggleBtn`: `aria-expanded="false"` -> `aria-expanded="true"`; also add `aria-controls="orderSummaryColumn"`.
- Inside it: `<span>🛒 Order Summary (SWEEPR Deepblock Pro)</span>` -> `<span>Order summary</span>`.
- `#mobileAccordionHint` text `Tap to expand itemized summary &amp; plan breakdown &darr;` -> `Hide the summary &uarr;`.
- `#orderSummaryColumn` class: remove the leading `hidden ` so it starts `lg:block lg:col-span-6 ...`.
- `toggleMobileOrderSummary()`: when showing set hint `innerHTML = 'Hide the summary &uarr;'`; when hiding set `innerHTML = 'Show what is included &darr;'` (AT21 final; replaces the stale "1-click add-on" text).

### Step 5. Express wallet row (around line 539-576)
Replace the whole block from `<div class="space-y-1.5">` (the one containing `⚡ 1-Click Express Checkout`) through the closing `</div>` after `#walletTermsNote`'s parent, with:
```html
          <div class="space-y-1.5">
            <div class="text-xs font-bold text-gray-600">Pay with a wallet</div>
            <div id="expressPaymentRow" class="grid grid-cols-1 gap-2 sm:gap-2.5">
              <div id="expressSlot_paypal" class="min-w-0">
                <button type="button" id="paypalBtn" onclick="triggerCheckout('paypal')" class="w-full h-11 bg-[#ffc439] hover:bg-[#f4bb33] text-[#003087] font-bold rounded-xl flex items-center justify-center transition-all shadow-xs cursor-pointer px-2" aria-label="Pay with PayPal">
                  <span class="text-sm sm:text-base font-bold">PayPal</span>
                </button>
              </div>
              <div id="expressSlot_google_pay" class="hidden min-w-0">
                <div id="googlePayButtonContainer" class="w-full h-11 overflow-hidden rounded-xl"></div>
              </div>
              <div id="expressSlot_apple_pay" class="hidden min-w-0">
                <div id="stripePaymentRequestContainer" class="w-full h-11 overflow-hidden rounded-xl">
                  <div id="paymentRequestBtn"></div>
                </div>
              </div>
            </div>
            <p id="walletTermsNote" class="text-xs text-gray-600 text-center">If you pay with PayPal, Google Pay or Apple Pay, you agree to the terms at the bottom of this form.</p>
          </div>
```
Notes: `#walletTermsNote` text is unchanged (P0-2); it moves out of the grid (it was a grid cell). `#expressGPayBtn` and `#expressApplePayBtn` are deleted. The AT10 final replaces both "⚡ 1-Click Express Checkout" and "Instant Activation" (also fixes the 2.54:1 contrast of that label by using text-gray-600 at 12px).

### Step 6. Payment method selector + "More ways to pay" (around line 586-632)
Replace the whole `<div id="paymentLogoStripBar" ... role="tablist" ...>` block (through its closing `</div>` after the Amazon Pay button) with:
```html
          <div id="paymentLogoStripBar" class="space-y-2">
            <button type="button" data-logo-method="card" aria-pressed="true" onclick="selectPaymentLogoMethod('card')" class="h-12 px-1.5 rounded-lg flex items-center justify-center transition-all cursor-pointer bg-white text-gray-900 shadow-xs border-2 border-emerald-500 w-full" aria-label="Pay by card (Visa, Mastercard, Amex)">
              <span class="flex items-center justify-center gap-1.5">
                [KEEP the existing Visa SVG verbatim]
                [KEEP the existing Mastercard SVG verbatim]
                [KEEP the existing Amex SVG verbatim]
                <span class="text-sm font-bold">Card</span>
              </span>
            </button>
            <details id="moreWaysToPay" class="rounded-lg border border-gray-200 bg-white">
              <summary class="flex items-center justify-between min-h-[44px] px-3 text-sm font-bold text-gray-700 cursor-pointer select-none">More ways to pay</summary>
              <div class="grid grid-cols-2 gap-1.5 px-1.5 pb-2">
                <button type="button" data-logo-method="revolut_pay" aria-pressed="false" onclick="selectPaymentLogoMethod('revolut_pay')" class="h-12 px-1.5 rounded-lg flex items-center justify-center transition-all cursor-pointer bg-white/60 hover:bg-white text-gray-700 border border-transparent opacity-80 w-full"><span class="text-sm font-bold">Revolut Pay</span></button>
                <button type="button" data-logo-method="amazon_pay" aria-pressed="false" onclick="selectPaymentLogoMethod('amazon_pay')" class="h-12 px-1.5 rounded-lg flex items-center justify-center transition-all cursor-pointer bg-white/60 hover:bg-white text-gray-700 border border-transparent opacity-80 w-full"><span class="text-sm font-bold">Amazon Pay</span></button>
              </div>
            </details>
          </div>
```
- The "stripe" text SVG (`<svg class="h-5 w-[34px] ... fill="#635BFF"` with `<text ...>stripe</text>`) is deleted.
- The hand-drawn Revolut "R" SVG and the text-built "amazon pay" SVG are deleted.
- `role="tablist"` is dropped (the children were never `role="tab"`); `aria-pressed` carries state instead.
- Checked present in the static CSS: `gap-1.5`, `px-1.5`, `pb-2`, `bg-white/60`, `opacity-80`, `border-transparent`, `min-h-[44px]`. NOT present: `pt-0`, `pb-1.5`, `hover:opacity-100` (the existing JS inactive class string already carries `hover:opacity-100`; it is a harmless no-op, leave it).

### Step 7. `selectPaymentLogoMethod()` (around line 1319)
- Keep the selector `logoBar.querySelectorAll('button[data-logo-method]')`: the disclosure sits inside `#paymentLogoStripBar`, so it already finds all three buttons. Append ` w-full` to BOTH class strings (active and inactive) so the card button stays full width, and add `btn.setAttribute('aria-pressed', String(isActive));` in the loop.
- After the loop add:
```js
      const moreWays = document.getElementById('moreWaysToPay');
      if (moreWays && selectedLogoMethod !== 'card') moreWays.open = true;
```

### Step 8. Wallet readiness drives the express row (around line 1290-1317)
Add above `function applyGeoPaymentLayout()`:
```js
    // P2-7: only show a wallet once its official button has rendered (no hand-drawn fallbacks).
    const walletReady = { paypal: true, google_pay: false, apple_pay: false };

    function refreshExpressRow() {
      const expressRow = document.getElementById('expressPaymentRow');
      if (!expressRow) return;
      const order = isAppleDevice() ? ['apple_pay', 'paypal', 'google_pay'] : ['paypal', 'google_pay', 'apple_pay'];
      expressRow.querySelectorAll('[id^="expressSlot_"]').forEach((slot) => slot.classList.add('hidden'));
      let shownCount = 0;
      order.forEach((methodId) => {
        if (!walletReady[methodId]) return;
        const slot = document.getElementById(`expressSlot_${methodId}`);
        if (!slot) return;
        slot.classList.remove('hidden');
        expressRow.appendChild(slot);
        shownCount += 1;
      });
      const cols = shownCount >= 3 ? 'grid-cols-3' : shownCount === 2 ? 'grid-cols-2' : 'grid-cols-1';
      expressRow.className = `grid ${cols} gap-2 sm:gap-2.5`;
    }

    function markWalletReady(methodId, ready = true) {
      walletReady[methodId] = ready;
      refreshExpressRow();
    }
```
Replace the body of `applyGeoPaymentLayout()` with:
```js
    function applyGeoPaymentLayout() {
      refreshExpressRow();
      selectPaymentLogoMethod(selectedLogoMethod || 'card', false);
    }
```

### Step 9. Google Pay setup (`setupGooglePayButton`, around line 1659-1676)
Replace
```js
              container.appendChild(gpayButton);
              container.classList.remove('hidden');

              const fallbackBtn = document.getElementById('expressGPayBtn');
              if (fallbackBtn) fallbackBtn.classList.add('hidden');
```
with
```js
              container.appendChild(gpayButton);
              markWalletReady('google_pay');
```
Update the comment `// 3a. Official Google Pay Dynamic Button (Renders user's saved card icon + last 4 digits)` -> `// 3a. Google's official Google Pay button (shown only when the browser can pay)`.

### Step 10. Apple Pay setup (`setupStripePaymentRequest`, around line 1806-1825)
Replace the `if (canMakePaymentResult.applePay) { ... }` block with:
```js
          if (canMakePaymentResult.applePay) {
            const prBtnMount = document.getElementById('paymentRequestBtn');
            try {
              const prButton = elements.create('paymentRequestButton', {
                paymentRequest: paymentRequestInstance,
                style: { paymentRequestButton: { theme: 'dark', height: '44px', type: 'default' } }
              });
              markWalletReady('apple_pay');
              prButton.mount(prBtnMount);
            } catch (mountErr) {
              markWalletReady('apple_pay', false);
              console.warn('Apple Pay button mount error:', mountErr);
            }
          }
```
(Slot is un-hidden before mount so Stripe measures a visible container.)

### Step 11. Dead references in `triggerCheckout()` (around line 2018-2042)
Delete the lines that reference the removed button: `const expressGPayBtn = document.getElementById('expressGPayBtn');`, `const originalGPayHTML = expressGPayBtn ? expressGPayBtn.innerHTML : '';`, the `if (expressGPayBtn) { ... }` block inside `restoreButtons`, and `if (expressGPayBtn) expressGPayBtn.disabled = true;`. Keep `triggerApplePay()` and `triggerExpressWallet()` (still called from `handleGooglePayClick`). After this, `grep -c "expressGPayBtn\|expressApplePayBtn" website/order.html` must be 0.

## Guardrails to honour
- TR-90 (CRM-forms): "Keep the email and Stripe Elements field contract." and "Verify: page loads and wallet clicks leave the box unticked." Do not touch `#email`, `#emailReminderNote`, `#marketingOptIn`, `#orderTermsNote`, Stripe card mounts, or `getMarketingOptIn()`.
- TR-88 (CRM-event-order_plan_switched): "keep the event name" with `source: 'tab'` (already in `selectCheckoutPlan`). Do not change `selectCheckoutPlan()` or any `sweeprTrackEvent` call/param.
- House rule 5: keep analytics event names and `?plan=` handling. Do not change `initCheckout()` plan parsing.
- /order is `noindex, nofollow`; do not touch head meta/title/canonical/JSON-LD. Not a protected winner.
- Do NOT change in this action: header banner/badge/ticker copy (AT1-AT4), product h2 (AT5), feature rows/RAM card (AT6/AT7), trust grid (AT8), guarantee strip (AT14), the software-box mock (P2-2), the dark discount modal (P0-18), wider contrast work (P1-22), the number of plan tabs (Choice Overload "3 tabs" is not in this action's fix).
- No invented facts: tab prices are the canonical £29.99/yr, £19.99/6 months, £1.99 then £4.99/mo, £89.99/yr, overwritten at runtime by server pricing.
- No `git stash`. Do not commit (reviewer commits). Discard `data/` side effects after tests.

## Tests
1. `node -e` extract-and-check the inline scripts parse: `node -e "const h=require('fs').readFileSync('website/order.html','utf8');const s=[...h.matchAll(/<script(?![^>]*src)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);s.forEach((c,i)=>{try{new Function(c)}catch(e){console.error('script',i,e.message);process.exit(1)}});console.log('ok',s.length)"`
2. Class presence check for every new class token: `node -e "const css=require('fs').readFileSync('website/sweepr-tailwind.min.css','utf8');const esc=c=>'.'+c.replace(/([:\[\]\/\.#%(),])/g,'\\\\$1');for(const c of ['grid-cols-2','sm:grid-cols-4','grid-cols-1','grid-cols-3','block','text-[11px]','font-medium','tabular-nums','min-h-[44px]','px-3','text-sm','font-bold','text-gray-700','text-gray-600','cursor-pointer','select-none','gap-1.5','px-1.5','pb-2','bg-white/60','opacity-80','border-transparent','w-full','rounded-lg','border-gray-200','space-y-2']){const e=esc(c);console.log(c,[ '{',':',',',' ','>'].some(t=>css.includes(e+t)))}"` (all must be true; swap any false one for an existing equivalent and note it in exec.md).
3. Leftover grep (all must print 0): `grep -c 'expressGPayBtn\|expressApplePayBtn' website/order.html`; `grep -c '>stripe</text>' website/order.html`; `grep -c 'text-\[#EA4335\]' website/order.html`; `grep -c '>amazon</text>' website/order.html`; `grep -c 'gpay-card-info' website/order.html`; `grep -c 'Semi-Annual Plan\|★ Annual Plan\|Complete Suite Bundle' website/order.html`; `grep -c '1-Click Express Checkout' website/order.html`.
4. Positive grep: `grep -c 'id="moreWaysToPay"' website/order.html` = 1; `grep -c 'grid grid-cols-2 sm:grid-cols-4' website/order.html` = 1; `grep -o 'id="planTabAnnual"[^>]*bg-emerald-700' website/order.html` matches.
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
6. `node scripts/technical-seo-audit.mjs` and `node scripts/schema-pricing-parity-audit.mjs` (no new failures vs baseline; baseline via a throwaway worktree `git -C /home/claude/wt/L1 worktree add /tmp/base-P2-7 HEAD`, never `git stash`).
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template/checkout change; T2 planTabAnnual and T4-13 tab contrast must pass). Compare failures to baseline from the throwaway worktree.
8. If puppeteer is available, also run the T5-03.4 case in `tests/e2e-tier5-adversarial.test.mjs` (Revolut button inside the closed `<details>` is clicked programmatically; must still hide card fields and show "CONTINUE WITH REVOLUT PAY"). If not runnable, a headless check at 390x844 that: plan tab grid has 2 columns, `#orderSummaryColumn` is visible on load, `#moreWaysToPay` is closed on load, only the PayPal slot is visible when wallets are unavailable, scrollWidth == innerWidth.
9. Afterwards: `git -C /home/claude/wt/L1 checkout -- data/ && rm -rf /home/claude/wt/L1/extension/_metadata`.

## Owner steps
- Before deploy, on a real device in Stripe test mode: Safari on iPhone/Mac (Apple Pay button appears via Stripe and completes), Chrome on Android/desktop with a saved card (Google's Google Pay button appears and completes), a browser with no wallet (only PayPal shows, no empty boxes). Apple Pay also needs the domain verified in the Stripe dashboard (already required today; no change).
- Optional: if you want logos rather than plain names for Revolut Pay and Amazon Pay, download the official marks from their brand kits and drop them into the two "More ways to pay" buttons. Not needed to close this finding.

## Pages likely to change grade
- `order` stays **F**. The F is driven by issues outside this action (header claims, pre-tick history now fixed by P0-2 but other D/E-pillar items remain such as the software-box mock, 'Bank-grade'/'256-bit SSL' copy, decorative trust grid, contrast fails, dark modal still in markup). Resolved labels for result.json: "Law of Similarity", "Working Memory", "responsive mobile: plan tabs 2x2", "Front-Load Information" (partly: tabs no longer fill the first screen, but the open summary now sits above the form on mobile, as the action asks), and "Choice Overload" partly (Revolut/Amazon behind 'More ways to pay'; tab count unchanged). Pillar C may move from D toward C, but do not change the letter grade.
