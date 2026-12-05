# D1 plan: Pricing and legal (owner decisions 1-6)

Worktree: `/home/claude/wt/DEC` (branch `owner-decisions`, base c08c6f0). Planner did not edit code.
Neither the planner nor the executor is a lawyer. Every clause below is plain English, fair to the customer, and promises only what the code or the owner (by hand) actually does. Recommend a lawyer read /terms before or soon after deploy (owner note, not a blocker).

## 1. Goal and the findings it closes

Owner decisions (DECISIONS.md, 5 Dec 2026) override earlier holds where they conflict. Record each override in exec.md.

| Decision | What D1 does | Audit findings closed |
|---|---|---|
| 1 P0-31: remove "Locked-In" | Delete every "Locked-In" rate claim: order.html static subheadline, order.html currency-swap JS, server.js paywall arm `renewal_transparency` (badge, headline, subheadline). No price-lock clause is added. Overrides the TR-85 hold on the subheadline. | order: "Block Ads, Cookie Pop-Ups & Trackers with Locked-In £29.99/yr Rate and 14-Day Guarantee." (aiTells); order privacyPricing: "'Prices may change with notice' contradicts 'Locked-In £29.99/yr Rate' and pricing FAQ 'I never raise prices'" |
| 2 P1-31: reword held clauses, add them, add address | Six clauses reworded and added to /terms; postal address in sections 1 and 11; change log and dates. | terms contentIssues "Provide Helpful Microcopy at Friction Points" (no trader address, price changes, ending, suspension, changes to terms); terms lifecycle "No price-change or renewal-notice clause"; terms privacyPricing "No digital-content consent wording, though the trial starts and paid Pro unlocks immediately" |
| 3 P0-2: drop "Prices may change with notice" | Already gone. Verified by grep: 0 hits in `website/`, `server.js`, `extension/`, `scripts/`. The new terms section 5 covers Monthly price changes. No edit needed, only the grep check in tests. | order "Remove 'Prices may change with notice' or the price-lock claims" (already resolved under P0-31; this closes the P0-2 owner step) |
| 4 P1-19: no competitor price | Replace the 2 remaining competitor price cells ("Not checked yet") with a neutral "not shown" cell. Drop the screenshot owner step. | vs__total-adblock "Source, date and unify the Total Adblock price"; benchmarks "Unsourced Total Adblock price cell" (cells no longer promise a figure is coming) |
| 5 P1-1: retries fail, plan is cancelled | Terms section 3, refund.html and the pricing FAQ say what happens: Pro keeps working 7 days, the payment is retried, after the last failed try the plan is cancelled. | refund "No failed-payment (dunning) handling or copy exists" (copy now complete) |
| 6 P0-23 / P1-3: portal shows invoices and customer details; refund requests from portal | Add an "Invoices and billing details" button that opens the full Stripe portal (the current "Update card" deep link hides the rest of the portal, see note), and mention invoices and "Request refund" in portal, refund and pricing copy. | login "No refund route" / Information Scent (portal promises now match) |

Note on decision 6 (why a small code change is needed). `/api/portal/billing-session` creates a Stripe portal session with `flow_data.type = 'payment_method_update'` (server.js, inside the `/api/portal/billing-session` handler, the final `stripeRequest('POST', 'billing_portal/sessions', ...)`). Stripe's docs say that in a flow "Navigational components to access the rest of the customer portal are hidden so the customer can focus on the single action" (https://docs.stripe.com/customer-management/portal-deep-links, checked 5 Dec 2026). So today no button reaches the invoice history, and copy that says "see your invoices" would be false. Section 3.C adds one OTP-only route that opens the portal home page (no `flow_data`).

## 2. Exact changes

Locate every edit by the quoted text; line numbers are hints only.

### 2.A `website/terms.html` (P1-31 clauses, address, failed payments, consent, dates)

Keep `<title>`, meta description, og/twitter tags, JSON-LD, h1 and the existing section ids (`agreement`, `licence`, `billing`, `refunds`, `ending`, `compatibility`, `liability`, `changes`, `law`) unchanged. Two new ids: `price-changes`, `suspension`. Use the same classes as the neighbouring sections (`<section id="..." class="scroll-mt-24">`, `<h2 class="text-xl font-extrabold text-gray-900 mb-3">`, lists `class="list-disc pl-6 space-y-2 text-gray-700"`, links `class="text-emerald-600 underline font-semibold"`). No em-dashes.

New section order (11 sections):
1 Who these terms are with, 2 Your licence and the 5-device limit, 3 Plans, payment and renewal, 4 Refunds, **5 Price changes (new)**, 6 Cancelling and ending your plan, **7 When I can suspend a key (new)**, 8 Using Sweepr DeepBlock safely, 9 Your rights and my liability, 10 Changes to these terms, 11 The law and how to contact me.

A1. Short-version box. In the bullet that ends `<a href="#ending" ...>See section 5</a>` change `See section 5` to `See section 6`. No other change to the box.

A2. Section 1 (`id="agreement"`). After the first `<p class="mb-3">` (ends "By installing or using Sweepr DeepBlock, you agree to them.") insert:
```html
        <p class="mb-3">
          My postal address is 87 Upper Brighton Road, BN14 9HZ, United Kingdom.
        </p>
```
Use the address exactly as the owner gave it. Do not add a town or anything else.

A3. Section 3 (`id="billing"`).
- Replace the bullet
  `<li><strong>Access starts straight away:</strong> your licence key is ready as soon as you pay. You still keep the 14-day refund in section 4.</li>`
  with
  `<li><strong>Access starts straight away:</strong> your licence key is ready as soon as you pay. By paying, you ask me to start Pro straight away. You still keep the 14-day refund in section 4.</li>`
- Insert a new bullet directly after the "Access starts straight away" bullet (before "Cancelling:"):
```html
          <li><strong>If a payment fails:</strong> Pro keeps working for 7 days after a renewal payment fails, and the payment is tried again a few times. To fix it, sign in at <a rel="nofollow" href="/login?action=update_card" class="text-emerald-600 underline font-semibold">/login</a> with the code I email you and click <strong>Update card</strong>. If a later try works, Pro carries on. If the last try fails, your plan is cancelled and Pro stops.</li>
```
Facts behind it: server grace = 7 days from the first unpaid invoice, then 403 past_due (P1-1, `getPastDueGrace`); `invoice.paid` restores Pro; `/login?action=update_card` opens the card page after sign-in (P1-1). "Cancelled after the last try" is true only once the owner sets Stripe's "If all retries for a payment fail" to cancel (owner step 1).
- Leave the "Renewal:", "Other currencies:" and "Cancelling:" bullets as they are (they already match the renewal facts and the new section 5).

A4. New section 5, inserted after the closing `</section>` of `id="refunds"`:
```html
      <section id="price-changes" class="scroll-mt-24">
        <h2 class="text-xl font-extrabold text-gray-900 mb-3">5. Price changes</h2>
        <p class="mb-3">
          6-month, annual and Complete Suite plans renew at the same price, as section 3 says.
        </p>
        <p>
          If I change the Monthly price, I will email you at least 30 days before your first payment at the new price. You can cancel before then and you will not pay it. A new price never applies to a month you have already paid for.
        </p>
      </section>
```

A5. Section `id="ending"`: heading `5. Cancelling your plan` becomes `6. Cancelling and ending your plan`. Replace its single `<p>` with:
```html
        <ul class="list-disc pl-6 space-y-2 text-gray-700">
          <li><strong>You:</strong> you can cancel in 1 click at <a rel="nofollow" href="/login" class="text-emerald-600 underline font-semibold">/login</a>. Sign in with the code I email you and click <strong>Cancel renewal</strong>. Pro stays on until the time you paid for ends. Removing the extension does not cancel your plan.</li>
          <li><strong>Me:</strong> if I stop selling Sweepr DeepBlock Pro, I will email you as early as I can, and before Pro stops working. I will refund the part of your plan you have not used.</li>
        </ul>
```

A6. New section 7, inserted after the `id="ending"` section:
```html
      <section id="suspension" class="scroll-mt-24">
        <h2 class="text-xl font-extrabold text-gray-900 mb-3">7. When I can suspend a key</h2>
        <p class="mb-3">I only suspend a licence key for one of these reasons:</p>
        <ul class="list-disc pl-6 space-y-2 text-gray-700 mb-3">
          <li>it is sold, or shared with other people beyond your own 5 devices (see section 2)</li>
          <li>it was bought with a stolen card or by other fraud</li>
          <li>it is used to get round the licence check or to attack my servers</li>
        </ul>
        <p>
          Before I suspend a key, I will email you to say why, so you can reply. If I must act at once to stop fraud or an attack, I will email you straight after. If you think I got it wrong, reply to that email and I will look again. If I suspended it by mistake, I will turn it back on.
        </p>
      </section>
```
Nothing in the repo suspends a key automatically or sends this email; both are by hand (owner step 4). Do not add any wording that implies automation.

A7. Section `id="compatibility"`: heading number `6.` becomes `8.`. Text unchanged.

A8. Section `id="liability"`: heading `7. Your rights and my liability` becomes `9. Your rights and my liability`. Replace its three `<p>` with:
```html
        <p class="mb-3">
          Your legal rights as a consumer still apply. Under UK law, digital content you pay for must be of satisfactory quality, fit for purpose and as described. Nothing in these terms takes those rights away.
        </p>
        <p class="mb-3">
          I cannot promise that Sweepr DeepBlock will block every ad or work on every site.
        </p>
        <p>
          If something goes wrong, the most I will pay you is what you paid me for Sweepr DeepBlock in the 12 months before it happened. This limit does not apply where the law does not allow it, such as death or injury caused by my negligence, or fraud.
        </p>
```
(Drops the "as it is" disclaimer, as the owner file's draft 5 does; section 11 still keeps non-UK consumers' own rights.)

A9. Section `id="changes"`: replace the whole section body (heading `8. Change log` and its `<p>`) with:
```html
        <h2 class="text-xl font-extrabold text-gray-900 mb-3">10. Changes to these terms</h2>
        <p class="mb-3">
          I may update these terms when the law or Sweepr DeepBlock changes. When I do, I change the date at the top of this page.
        </p>
        <p class="mb-3">
          If a change is worse for you, I will email you at least 30 days before it applies to you. It will not apply to you before your next renewal, so you can cancel first. The one exception is a change the law makes me apply sooner.
        </p>
        <h3 class="text-base font-bold text-gray-900 mb-2">Change log</h3>
        <ul class="list-disc pl-6 space-y-2 text-gray-700">
          <li>5 December 2026: rewritten in plain English. Added my postal address, what happens when a payment fails, price changes, how either of us can end a plan, when I can suspend a key, how these terms can change, and fuller wording on your rights. Prices, the 14-day refund and the 5-device limit did not change.</li>
        </ul>
```

A10. Section `id="law"`: heading `9.` becomes `11.`. In its `<p>`, replace
`email me at <a href="mailto:support@sweeprdeepblock.com" ...>support@sweeprdeepblock.com</a> or use the <a href="/support" ...>Support page</a>.`
with
`email me at <a ...same...>support@sweeprdeepblock.com</a>, use the <a ...same...>Support page</a>, or write to me at 87 Upper Brighton Road, BN14 9HZ, United Kingdom.`

A11. "Last updated: 5 December 2026." in the header stays (today). If the owner deploys later, the date and the change-log date move together (owner step 6).

Consistency checks the executor must make after A1-A10: the 30-day figure appears in sections 5 and 10 and on refund.html and pricing.html (2.D, 2.E) and nowhere contradicts; "Cancel renewal", "Update card", "Request refund" match the live /login button labels.

### 2.B `website/order.html` (decision 1)

B1. Static subheadline (`<p id="bannerSubtitle" ... data-ab-paywall-subheadline>`). Replace
`Block Ads, Cookie Pop-Ups &amp; Trackers with Locked-In £29.99/yr Rate and 14-Day Guarantee.`
with the critic-approved final (pages/order.json aiTells):
`One key covers 5 devices. Cancel at /login in 1 click, or ask for a full refund within 14 days.`
Keep the element, its id and `data-ab-paywall-subheadline` attribute.

B2. Currency-swap JS (inside `if (p?.currencyCode && p.currencyCode !== 'GBP') {`). Delete these 4 lines (the new text has no price, so there is nothing to localise):
```js
        const abSub = document.querySelector('[data-ab-paywall-subheadline]');
        if (abSub && abSub.textContent.includes('£')) {
          abSub.textContent = `Block Ads, Cookie Pop-Ups & Trackers with a Locked-In ${annualFmt}/yr Rate and 14-Day Guarantee.`;
        }
```
Keep the `abBadge` block above it unchanged.

Do not touch: the consent sentence above Pay ("By paying you agree to the Terms, Privacy Policy and Refund Policy."), the renewal note (`setRenewalNote`), "You get access straight away. You can still ask for a full refund within 14 days.", `marketing_opt_in`, form fields, Stripe Elements, analytics events, `?plan=` handling.

### 2.C `server.js` (decisions 1 and 6)

C1. Paywall arm `renewal_transparency` in `buildLocalizedPaywallVariants` (owner decision 1 overrides TR-85 here; record it). Keep `id`, `legacyAlias: 'variant_b_risk_free_14d'`, `experiment`, `ctaLabel`, `defaultPlan` and the arm key, so bandit stats, `/api/ab/convert` attribution and `paywall_ab_impression` are unchanged. This copy is only returned in the `/api/ab/paywall` JSON (`config`, `allVariants`); nav.js keeps the SSR text on pages and the extension reads only `data.variant`, so no visitor-facing text changes from this edit. Replace:
- `badge: 'ZERO RENEWAL TRAPS • 14-DAY GUARANTEE',` with `badge: 'CANCEL IN 1 CLICK • 14-DAY REFUND',`
- ``headline: `No Year-2 Renewal Shock. Locked-In ${p.annualFormatted}/yr Rate + 1-Click Cancel`,`` with ``headline: `Pro on 5 devices for ${p.annualFormatted} a year. Cancel in 1 click`,``
- ``subheadline: `Escape surprise Year-2 price hikes. Transparent ${p.annualFormatted}/yr Pro rate, zero Acceptable Ads whitelists, and instant 1-click self-serve refund guarantee.`,`` with ``subheadline: `One key covers 5 devices. Cancel at /login in 1 click, or ask for a full refund within 14 days.`,``
  ("instant 1-click self-serve refund" was false: P1-3's Request refund opens a ticket and the refund is done by hand.)

C2. `/api/portal/billing-session`: add a portal-home flow for invoices and billing details.
- After `const wantsSwitch = body.flow === 'switch_plan';` add `const wantsHome = body.flow === 'billing_home';`
- Add messages next to the existing ones:
  `const homeFailedMessage = 'I could not open your billing page. Email support@sweeprdeepblock.com and I will send you your invoices.';`
- Change `const codeRequiredMessage = wantsSwitch ? 'To switch plan, sign in with the code I email you.' : emailCodeMessage;` to
  `const codeRequiredMessage = wantsSwitch ? 'To switch plan, sign in with the code I email you.' : wantsHome ? 'To see your invoices, sign in with the code I email you.' : emailCodeMessage;`
- Customer resolution stays exactly as it is (stored id, then stored subscription, then licence-key `subscriptions/search`; never a bare email search; OTP-only `resolveOtpSessionAccount`; same `BILLABLE_STATUSES`).
- In the final session creation, build the params so `wantsHome` omits `flow_data`:
```js
    const portalParams = {
      customer: customerId,
      return_url: `${resolveTrustedOrigin(req)}/login`
    };
    if (!wantsHome) {
      portalParams.flow_data = {
        type: 'payment_method_update',
        after_completion: { type: 'redirect', redirect: { return_url: `${resolveTrustedOrigin(req)}/login` } }
      };
    }
    portalSession = await stripeRequest('POST', 'billing_portal/sessions', portalParams);
```
- On failure (`503 billing_unavailable`, `502 billing_session_failed`) use `wantsHome ? homeFailedMessage : billingFailedMessage` as `message`. Error codes unchanged.
- Add a one-line comment: `// D1 / owner decision 6: 'billing_home' opens the portal home page (invoice history, billing details), which the card deep link hides.`

### 2.D `website/login.html` (decision 6)

D1. Subtitle `#headerSubtitle`: replace
`See your key and your devices. Update your card, or cancel renewal in 1 click.`
with
`See your key and your devices. Update your card, see your invoices, ask for a refund, or cancel renewal in 1 click.`
Leave the `<meta name="description">`, og/twitter and JSON-LD descriptions as they are (still true; /login is noindex).

D2. New button directly after `#updateCardBtn`, same classes:
`<button type="button" id="invoicesBtn" class="btn bg-white hover:bg-gray-50 text-slate-700 border-slate-200 text-xs font-bold w-full justify-center transition-colors">Invoices and billing details</button>`

D3. Script: add `openBillingHome()` modelled on `openBillingPortal()`: requires `currentLookupValue`; sets `invoicesBtn` to "Opening..." and disabled; `showBillingStatus(null)`; POSTs `/api/portal/billing-session` with `JSON.stringify({ flow: 'billing_home' })`; on `ok` with an `https://` url, `window.location.assign(data.url)`; on 401 or `email_code_required` call `showBillingStatus('code_home')`; on `no_billing_account` `showBillingStatus('none')`; otherwise `showBillingStatus('home_error')`; then reset the button text to "Invoices and billing details" and enable it. Register `document.getElementById('invoicesBtn')?.addEventListener('click', openBillingHome);` next to the other listeners, and reset it in the existing `pageshow` bfcache handler too.

D4. `showBillingStatus(type)`: add two branches (same red box style, before the final `else`):
- `code_home`: text `To see your invoices, sign in with the code I email you.`
- `home_error`: `I could not open your billing page. Email ` + `supportLink('Please send me my invoices')` + ` and I will send you your invoices.` (`supportLink` already exists in the file.)

### 2.E `website/refund.html` (decisions 1, 5, 6)

E1. Heading `3. Flat Renewals &amp; Monthly Intro` becomes `3. Renewals, Price Changes &amp; Failed Payments`.

E2. Replace the bullet
`<li><strong>6-Month, Annual &amp; Suite Plans:</strong> These renew at the same flat rate (£19.99/6 mo, £29.99/yr, or £89.99/yr) with zero Year-2 price hikes.</li>`
with
`<li><strong>6-Month, Annual &amp; Suite Plans:</strong> These renew at the same price: £19.99 every 6 months, £29.99 a year or £89.99 a year.</li>`

E3. Insert after that bullet:
`<li><strong>Price Changes:</strong> If I change the Monthly price, I email you at least 30 days before your first payment at the new price. You can cancel before then and you will not pay it. See section 5 of the <a href="/terms#price-changes" class="text-emerald-700 font-semibold underline">Terms</a>.</li>`

E4. Replace the Failed Payment bullet
`<li><strong>Failed Payment:</strong> If a renewal payment fails, sign in at <a rel="nofollow" href="/login?action=update_card" class="text-emerald-700 font-semibold underline">sweeprdeepblock.com/login</a> with the code I email you and click Update card, or email me at <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 font-semibold underline">support@sweeprdeepblock.com</a> and I will help you change it.</li>`
with
`<li><strong>Failed Payment:</strong> If a renewal payment fails, Pro keeps working for 7 days and the payment is tried again a few times. To fix it, sign in at <a rel="nofollow" href="/login?action=update_card" class="text-emerald-700 font-semibold underline">sweeprdeepblock.com/login</a> with the code I email you and click Update card, or email me at <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 font-semibold underline">support@sweeprdeepblock.com</a> and I will help you change it. If the last try fails, your plan is cancelled and Pro stops.</li>`

E5. Section 4 "How to Ask for a Refund": replace the first `<li>` (`Open the Support page or email support@...`) with
`<li>Sign in at <a rel="nofollow" href="/login" class="text-emerald-700 font-semibold underline">sweeprdeepblock.com/login</a> with the code I email you and click Request refund. The button shows for orders less than 14 days old. Or open the <a href="/support" class="text-emerald-700 font-semibold underline">Support page</a> or email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 font-semibold underline">support@sweeprdeepblock.com</a>.</li>`
and the second `<li>` (`Share the email address used at checkout so I can find your receipt fast.`) with
`<li>If you email me, write from the address you paid with so I can find your receipt fast.</li>`
Third item unchanged. "Last updated: 5 December 2026." unchanged.

### 2.F `website/pricing.html` (decisions 2, 5, 6; FAQ section `id="faq"`, no FAQPage JSON-LD on this page)

F1. "How does the Monthly Plan work?" answer: append ` If I ever change the Monthly price, I email you at least 30 days first, and you can cancel before you pay it.`
F2. "How do I ask for a refund?" answer: replace
`Email <code class="font-mono bg-gray-100 px-1 rounded">support@sweeprdeepblock.com</code> within 14 days. I approve and process refunds within 1 working day.`
with
`Within 14 days, sign in at <a rel="nofollow" href="/login" class="text-emerald-700 font-semibold underline">/login</a> and click Request refund, or email <code class="font-mono bg-gray-100 px-1 rounded">support@sweeprdeepblock.com</code>. I approve and process refunds within 1 working day.`
F3. Add a 5th card after the refund card, same markup as its siblings:
```html
        <div class="glass-card p-5 bg-white border border-gray-200 rounded-2xl space-y-2">
          <h3 class="text-base font-bold text-gray-900">What happens if a payment fails?</h3>
          <p class="text-gray-600 leading-relaxed">Pro keeps working for 7 days and the payment is tried again a few times. Sign in at <a rel="nofollow" href="/login?action=update_card" class="text-emerald-700 font-semibold underline">/login</a> and click Update card to fix it. If the last try fails, your plan is cancelled and Pro stops.</p>
        </div>
```
F4. `Last updated: 3 December 2026 &middot; By Benjamin Cook` becomes `Last updated: 5 December 2026 &middot; By Benjamin Cook`.
Do not touch the h1 ("Simple Pricing With Zero Renewal Shock", registry SEO-pricing), title, meta, plan cards or `view_item_list` (TR-94).

### 2.G Competitor price cells (decision 4)

G1. `website/vs/total-adblock.html`, row "Year 1 &amp; Year 2 Price" (TR-69 allows price-cell edits; title, h1, slug, lede untouched):
- our cell `£29.99/yr flat (£1.99 first month intro option)` becomes the critic final `£29.99 a year, same at renewal. Or £1.99 first month, then £4.99 a month.`
- Total Adblock cell `Not checked yet` (the one in this row only) becomes `Not shown here. See Total Adblock's own site.`
- Leave the "Free 7-Day Trial" row's `Not checked yet` (not a price).
G2. `website/benchmarks.html`, row "Transparent Annual Price", Total Adblock column: `Not checked yet` becomes `Not shown here`.
Do not touch the "Free" / "Free (OSS)" / "Free (donations)" cells: they describe free products, not a price anchor. Do not touch `website/videos/total-adblock-cancel-comparison.html` (no price figure remains; it is a transcript).

### 2.H `audit/implementation-run/terms-new-clauses-for-owner.md`

Insert under the title: `**Status (5 December 2026): applied.** The owner approved rewording and adding these clauses (owner decisions, 5 Dec 2026). The reworded versions are live in website/terms.html sections 1, 3, 5, 6, 7, 9, 10 and 11, with the postal address. The drafts below are kept for the record; the live page wins where they differ.`

### Files affected: 9
`website/terms.html`, `website/order.html`, `server.js`, `website/login.html`, `website/refund.html`, `website/pricing.html`, `website/vs/total-adblock.html`, `website/benchmarks.html`, `audit/implementation-run/terms-new-clauses-for-owner.md`, plus 1 test file edit (`tests/p0-23-billing-session.test.mjs`, see 4).

## 3. Guardrails and what NOT to change

- Owner decisions override: TR-85 ("Do not overwrite existing arms ... retire the flagged arms") for the `renewal_transparency` copy and the order.html subheadline. Arm ids, `legacyAlias`, `paywall_ab_impression` and its params stay. Log the override in exec.md.
- TR-94: "plan cards and view_item_list stay unchanged". TR-69: "Edits limited to sourcing and the price cells ... Keep FKGL <= 8.5, the 'I' voice, title, h1 and slug." TR-66 is superseded by decision 4 (no competitor figure at all).
- Hard rules: no sitemap/IndexNow edits, no noindex removal, keep `?plan=`, `?install=`, `?ref=`, `&src=`, keep analytics event names. No em-dashes, no hype words, "Sweepr DeepBlock" casing, first person "I".
- Protected ranking winners (1337x, Fandom, GeeksforGeeks, Investing-TradingView, Thorium, Brave-macOS): not touched by D1 (D5 owns them).
- Do NOT edit `website/faq/14-day-refund-policy.html` or `website/faq/index.html`: D4's patch deletes/redirects the first and edits the second; touching them breaks `git apply --3way`.
- Do NOT add a price-lock clause or "Locked"/"lock" wording anywhere.
- Not changed, on purpose: the "flat pricing" template strings ("Keep renewals flat with 1-click portal cancellation.", "See Flat Pricing", "flat Year-2 pricing" nav snippets, 42 files incl. 3 protected winners) and the `/pricing` FAQ "Does the Annual Plan jump in price in Year 2? No. ..." These describe the fixed-term plan renewals that terms section 3 already backs, are not "Locked-In"/price-lock claims, and a template rewrite would hit protected pages. Listed for D6/owner as a possible follow-up only.
- Not changed: terms JSON-LD `SoftwareApplication` name "SWEEPR Deepblock" (site-wide `#software` node; outside D1).
- Owner note on scope: terms section 3 (live since before 5 Dec in its old form) says 6-month, annual and Suite plans renew at the same price, so in practice those plans cannot be re-priced for existing subscribers. The new section 5 lets only Monthly change, as DECISIONS D1 says. If the owner wants freedom to re-price fixed-term plans too, section 5 and many "renews at £29.99" claims would need a separate change.

## 4. Tests

1. `node --check server.js`; compile login.html and order.html inline scripts (e.g. `new Function` on each non-JSON `<script>` body, as P1-1 exec did).
2. Add to `tests/p0-23-billing-session.test.mjs`:
   - `D1: billing_home opens the portal home page without a flow`: OTP sign-in (PASTDUE_EMAIL/PASTDUE_OTP; if the OTP is single-use, reuse the cookie captured in the existing past_due test via a module-level variable, or seed a second OTP the same way the harness seeds the first), POST `/api/portal/billing-session` with `{ flow: 'billing_home' }` and the cookie: expect 200, `ok:true`, `url` https; the Stripe `POST /v1/billing_portal/sessions` body has `customer=cus_LIVEPASTDUE`, `return_url=${baseUrl}/login` and NO `flow_data[type]` param; no `/v1/customers` call.
   - `D1: billing_home with a licence key only is refused`: POST `{ flow: 'billing_home', key: ACTIVE_KEY }` with no cookie: 401, `error: 'email_code_required'`, message matches `/invoices/`, no new Stripe call.
   Run: `node --test tests/p0-23-billing-session.test.mjs tests/p1-3-portal-billing.test.mjs tests/p1-1-payment-grace.test.mjs` (all pass).
3. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 Windows-only fail is expected).
4. `node scripts/technical-seo-audit.mjs` (no new findings vs baseline); `node scripts/schema-pricing-parity-audit.mjs`; `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server.js and /login changed; known `:4173` dashboard fails and T4-15 skip are baseline).
6. Greps (expected result):
   - `grep -rniE "locked[- ]in|price[- ]lock" website server.js extension scripts --include=*.html --include=*.js --include=*.mjs` = 0
   - `grep -rn "Prices may change" website server.js extension` = 0
   - `grep -rn "Year-2 Renewal Shock\|ZERO RENEWAL TRAPS\|zero Year-2\|self-serve refund guarantee" website server.js` = 0
   - `grep -c "Not checked yet" website/vs/total-adblock.html` = 1 (trial row); `website/benchmarks.html` = 0
   - `grep -c "87 Upper Brighton Road, BN14 9HZ, United Kingdom" website/terms.html` = 2
   - `grep -c 'id="price-changes"\|id="suspension"' website/terms.html` = 2; section headings numbered 1 to 11 with no gaps or repeats
   - `grep -c "/terms#price-changes" website/refund.html` = 1 and the id exists
   - `grep -c 'id="invoicesBtn"' website/login.html` = 1; `grep -c "billing_home" server.js` >= 1
   - em-dashes (U+2014) added in the diff = 0
7. FKGL of terms `<main>` with `computeFkglFromHtml` (tests/e2e-seo-master/lib/master-harness.mjs): <= 8 (was 4.6). Also check refund.html and pricing FAQ additions read at about FKGL 8 or lower.
8. Before commit: `git -C /home/claude/wt/DEC checkout -- data/ && rm -rf /home/claude/wt/DEC/extension/_metadata`.

## 5. Owner steps (cannot be done here)

1. Stripe (test, then live), Billing > Revenue recovery: keep retries on with a retry window of at least 1 week, and set "If all retries for a payment fail" to **Cancel the subscription**. Do this before deploying, because terms section 3, refund.html and /pricing now say the plan is cancelled after the last try.
2. Stripe Customer Portal configuration (test, then live): invoice history ON, customer information update ON, payment method update ON; subscription cancellation either OFF (customers use Cancel renewal on /login) or set to "at end of billing period", so "Pro stays on until the time you paid for ends" stays true. Then sign in at /login with an emailed code on a test paid account and check "Invoices and billing details" shows past invoices and returns to /login.
3. The terms now promise 30 days' email notice for a Monthly price change and for any change that is worse for the customer. Nothing sends that email automatically: it is by hand (or via sweepr_crm). If 30 days is not a number you will keep, change it in terms sections 5 and 10, refund.html section 3 and the /pricing FAQ before deploy.
4. Key suspension (terms section 7) is by hand: confirm you can disable one key (sweepr_crm or by cancelling its Stripe subscription) and that you will send the "why" email yourself.
5. Optional but recommended: have a solicitor or a consumer-law adviser read /terms (neither the planner nor the executor is a lawyer).
6. If you deploy after 5 December 2026, change "Last updated" and the change-log date on /terms (and "Last updated" on /refund and /pricing) to the deploy date.

## 6. Underlying action status (for the reviewer's result.json updates)

- P0-31: done (Locked-In claims gone; owner chose no price-lock clause).
- P1-31: done for the repo; ownerStep only the optional legal read and the deploy-date check (or partial if the reviewer counts owner step 3 as open).
- P0-2: stays partial; ownerStep keeps only the sweepr_crm marketing/reminder config and the Stripe test-mode check (drop "confirm dropping 'Prices may change with notice'").
- P1-19: done once the reviewer confirms no competitor price figure remains (screenshot step dropped by decision 4); keep the re-check of the 3 linked rival sources only if they are still linked with dates.
- P1-1: partial; ownerStep = owner step 1 plus the existing renewal-reminder and store-release steps.
- P0-23 and P1-3: partial; ownerStep = owner step 2 plus the existing Stripe test-mode runs (drop "turn off invoice history" and "confirm whether renewals are refundable from the portal").

## 7. Pages likely to change grade (conservative)

- terms: C to B likely. Its C rationale named only the missing trader address and the held price-change, suspension and terms-change clauses; all are added. Resolves "Provide Helpful Microcopy at Friction Points", "No price-change or renewal-notice clause", "No digital-content consent wording, though the trial starts and paid Pro unlocks immediately". Reviewer must confirm FKGL stays <= 8 and no new issue appears.
- order: stays F (other checkout issues remain). Resolves the "Locked-In" aiTell.
- refund: stays C (templated 3-card trio and other issues remain); failed-payment copy now complete.
- pricing: stays D. login: stays C. vs__total-adblock: stays D. benchmarks: stays D.
