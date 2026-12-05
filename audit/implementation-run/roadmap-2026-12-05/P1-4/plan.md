# P1-4 plan (refreshed for the merged tree): Stop paid users creating a second subscription; route upgrades to plan switch

Lane: `/home/claude/wt/FINAL` (all 7 lanes merged; HEAD ac8d251). Edit only there. Do not commit. Never use `git stash` (baseline runs use a throwaway worktree, see Tests).

This replaces the earlier L2 plan. What changed since then and how this plan handles it:
- `website/order.html` (L1: P0-1, P0-2, P0-18, P1-6, P2-7): every `/api/create-subscription` call site now runs `isIntroFallback(...)` (TR-95 intro 409) right after `res.json()`. The new existing-plan check goes before it. P0-2 added the inline `/login` link in `#orderTermsNote`, which fails e2e T2-20 (tap target under 48px). Fixed here (section B6).
- `extension/popup.js` (L7: P0-21, P1-2, P1-37): A3/A4/A5 are now one `chrome.storage.local.get([...])` priority chain (expired trial > P1-2 trial-ending > A4 > A3 > review > A5). The edits below target that chain. Button labels are now the critic-approved finals ("See price", "Unlock Pro", "See the Suite") and stay as they are.
- `server.js`: a TR-95 409 (`introNotEligible`) now sits right after `wasAlreadyActive`. The guard goes before it, so a paying user who sends `applyDiscount` gets `existing_plan`, not the intro message.
- `website/login.html`: unchanged since P1-3. Section C is the same as before, with a sharper fallback hint.

## Goal and the findings it closes

Today anyone who already pays can open `/order` with the same email and `/api/create-subscription` starts a second Stripe subscription. `wasAlreadyActive` only blocks the intro discount. Worse, `upsertLocalAccount(... status: 'pending')` then overwrites the paying account's local status before any money moves. The popup sends paying users straight to `/order?plan=...` (A4 step-up "See price", A5 Suite "See the Suite"). `/api/portal/switch-plan` answers an upgrade with `checkoutUrl: /order?plan=...`, the same trap. A5 fires for free and trial users (`triggerCleaner` has no plan test at all; `triggerVpn` tests `isPro`, which is true in a trial) and from the first paid day.

Findings closed:
- journeys.json, Signup/Checkout: "No guard against a second subscription: an already-active account can open /order and create a new Stripe subscription; /api/portal/switch-plan exists but no page calls it." (P1-3 added Switch plan on /login; this action adds the guard and the routing.)
- journeys.json, Expansion/Advocacy: "Upsells to paying users open /order, which creates a second subscription instead of switching plan." (popup.js A4/A5, server.js create-subscription, switch-plan checkoutUrl)
- `ext__popup` uxLawIssues "Fogg Behavior Model": the Suite cross-sell half ("Suite cross-sell fires for trial users after 150 blocks"; fix "Gate A5 to paid users after 30 days; gate A3 to day 5+ of trial").
- `ext__popup` lifecycle (Expansion/Advocacy) "Cross-sell and annual step-up shown before or during the first paid month": the "Suite only after 30 paid days" half (one-promo-at-a-time was P0-21).
- Extra (caller request): e2e T2-20 "Mobile tap targets < 48px on /order: a:/login". The inline `/login` link P0-2 put in `#orderTermsNote` is under 48px tall.

## Design decisions (read before coding)

1. **Server guard runs before anything is written.** It goes right after `const wasAlreadyActive = ...`, before the TR-95 intro check, `upsertLocalAccount(...)`, `checkout_started` telemetry and any Stripe write. A blocked request changes nothing.
2. **Local status says "paid", Stripe confirms.** Local `status` of `active`, `trialing` or `past_due` triggers a live check with P1-3's `findPortalStripeSubscription(existingAcc)` (server.js ~1630; anchors: stored sub id, stored customer, licence key; never a bare email search). Block when Stripe returns a subscription whose status is in `PORTAL_SUBSCRIPTION_STATUSES` (active, trialing, past_due, unpaid). Allow checkout when Stripe has no live subscription (null, canceled, or 404 `resource_missing`), so a stale local "active" never stops a real buyer. Any other Stripe error blocks (fail safe: a lost sale in a Stripe outage beats a double charge, and checkout would fail then anyway). `findPortalStripeSubscription` uses a 4 s timeout and no retries, so the extra wait is bounded.
3. **Where blocked users go.** `409 { ok:false, code:'existing_plan', error:<sentence>, redirect:'/login?switch=<plan>' }`. `<plan>` is the already-normalised `plan` (monthly | six_month | annual | suite_annual), so it is safe in a URL. `error` is a full sentence, so an old cached order.html still shows something sensible (its generic path shows `data.error`).
4. **Popup reroute only for paid users (TR-16).** One helper, `upgradeUrlFor(orderUrl, state, trialInfo)`, returns the order URL byte-identical for everyone not on a paid plan. For paid users it returns `https://sweeprdeepblock.com/login?switch=<plan value>` plus the same `utm_source` and `utm_medium` values. `winback=` and `intro=` never apply to paid users (win-back needs `!proActive`, A3 needs `!isPro`), so they are not carried. All 9 `https://sweeprdeepblock.com/order?...` literals in popup.js stay byte-identical.
5. **Tenure gate for A5.** A5 shows only to paid users on day 30+ of the current paid licence key. The popup has no purchase date, so it records `paidSinceAt` the first time it sees this paid key (with a short hash tag of the key, not the key). This can only start the clock late, never early. Existing paid users who update wait 30 days: acceptable and conservative. Free users no longer see A5 (the audit fix says "paid && days since purchase >= 30"); they still get A3 and the main upgrade CTA.
6. **Trial gate for A3/A4.** "Trial upsell on trial day >= 5": `trialUpsellReady` guards A3 and A4, so no promo of either kind in trial days 1-4. Today trial users never reach A3 (`!isPro`) or A4 (step-up needs a paid intro month, win-back needs `!proActive`), so this changes nothing now and stops a future regression. The P1-2 trial-ending card (last 24 hours, always day 7+ or 14 for referral trials) is already past day 5: do not gate it. I am NOT widening A3 to trial users from day 5: its copy says "Unlock Pro" to someone who already has Pro, and P1-2 owns the end-of-trial ask.
7. **Button labels stay.** "See price" (A4) and "See the Suite" (A5) are the critic-approved finals in `pages/ext__popup.json` (AT6/AT8; AT8 says "show only to paid users"). For paid users they now open /login, where the switch hint (section C) names the plan. No label change.
8. **Suite switches are done by hand.** P1-3's Switch plan opens Stripe's `subscription_update` flow and `canSwitchPlan` is false for `suite_annual`. The webhook takes the plan from `metadata.plan`, so a Stripe-portal move to a Suite price would charge it without granting Suite apps. On /login, `switch=suite_annual` shows "email me and I will switch it for you" (support link), not the Switch plan button. The owner must keep Suite prices out of the Stripe portal's product list (Owner steps).
9. **`/api/portal/switch-plan` upgrades.** Only change `checkoutUrl` from `/order?plan=...` to `/login?switch=...`. Its local-only downgrade path is a separate defect P1-3 recorded. Not in scope.
10. **Account-existence signal (known, accepted).** A 409 for an email that pays tells the caller that the email has a live plan. That cannot be avoided if the server must refuse the purchase. The route is same-origin only and rate-limited (`create_sub`, 15/min per IP). The message says no more than needed. TR-83 covers only the /login send-code reply, which is unchanged. Record this in exec.md.
11. The Safari copy `safari/SWEEPR DeepBlock/Shared (Extension)/Resources/popup.js` is a build output (`scripts/build-store-packages.mjs`). Do not edit it.

## Exact changes (5 files changed, 1 new test file)

### A. `server.js` (2 edits)

**A1. Guard in `/api/create-subscription`** (~line 5713). Locate:

```js
    const wasAlreadyActive = Boolean(existingAcc && (existingAcc.status === 'active' || existingAcc.status === 'trialing'));
    const canonicalEmail = canonicalizeEmailForDiscount(email);
```

Insert between those two lines:

```js
    // Audit P1-4: an email that already pays must not start a second subscription. Send it to
    // /login to switch plan instead. Local status says paid; Stripe confirms a live subscription.
    // No live subscription in Stripe (none, canceled, deleted) lets checkout go on. Any other
    // Stripe error blocks, so a Stripe outage can never cause a double charge. Runs before the
    // intro check and before anything is written.
    const hasPaidStatusLocally = Boolean(
      existingAcc && ['active', 'trialing', 'past_due'].includes(String(existingAcc.status || ''))
    );
    if (hasPaidStatusLocally) {
      let liveSub = null;
      let lookupFailed = false;
      try {
        liveSub = await findPortalStripeSubscription(existingAcc);
      } catch (err) {
        if (!(err && (err.status === 404 || err.code === 'resource_missing'))) {
          lookupFailed = true;
          console.error('[create-subscription] existing plan check failed:', err?.status || '', err?.code || err?.message || 'unknown');
        }
      }
      if (lookupFailed || (liveSub && PORTAL_SUBSCRIPTION_STATUSES.has(String(liveSub.status || '')))) {
        return sendJson(
          res,
          409,
          {
            ok: false,
            code: 'existing_plan',
            error: 'This email already has a plan. Sign in to change it, so you do not pay twice.',
            redirect: `/login?switch=${plan}`
          },
          {},
          req
        );
      }
    }
```

(Verified: `stripeRequest` (server.js ~528-537) throws `Error` with `err.status = res.status` and `err.code = data.error.code`, so the 404 / `resource_missing` test matches. `PORTAL_SUBSCRIPTION_STATUSES` is at ~1593 and `findPortalStripeSubscription` at ~1630, both top-level. `plan` is already normalised above this point.)

**A2. `/api/portal/switch-plan` upgrade answer** (~line 8193). Locate (inside the `billing_upgrade_required` 402 reply):

```js
            checkoutUrl: `/order?plan=${encodeURIComponent(targetPlan)}`,
```

Replace with:

```js
            // Audit P1-4: /order would start a second subscription; send upgrades to the portal switch.
            checkoutUrl: `/login?switch=${encodeURIComponent(targetPlan)}`,
```

Keep `error: 'billing_upgrade_required'` and status 402 (security-20 tests assert them).

### B. `website/order.html` (helpers, 4 call sites, T2-20 fix)

**B1. Helpers.** Locate `    function safeRedirectUrl(rawUrl, fallback = '/checkout/success?web=1') {` (~line 1864) and insert immediately before it:

```js
    // Audit P1-4: the server answers 409 existing_plan when this email already pays.
    // Send the buyer to sign in and switch plan, instead of starting a second plan.
    function isExistingPlanReply(res, data) {
      return Boolean(res && res.status === 409 && data && data.code === 'existing_plan');
    }
    function goToPlanSwitch(data) {
      window.location.href = safeRedirectUrl((data && data.redirect) || '/login', '/login');
    }

```

(`safeRedirectUrl` is a function declaration in the same script, so it is hoisted. A same-origin `/login?switch=...` passes it.)

**B2. Google Pay** (`paymentMethod: 'google_pay'`, ~line 1711). Locate:

```js
        const data = await res.json();
        if (isIntroFallback(data)) {
          applyIntroFallback(data);
          return;
        }
        if (!res.ok || !data.clientSecret) {
          throw new Error(data.error || 'Unable to start Google Pay subscription.');
```

Insert after `const data = await res.json();` (before `isIntroFallback`):

```js
        if (isExistingPlanReply(res, data)) {
          goToPlanSwitch(data);
          return;
        }
```

**B3. Payment Request / wallet** (`paymentMethod: 'wallet'`, ~line 1807). Locate:

```js
              const data = await res.json();
              if (isIntroFallback(data)) {
                ev.complete('fail');
```

Insert after `const data = await res.json();`:

```js
              if (isExistingPlanReply(res, data)) {
                ev.complete('fail');
                goToPlanSwitch(data);
                return;
              }
```

(Leave the generic error path's `ev.complete('success')` alone: out of scope.)

**B4. Card, Case A** (~line 2027). Locate:

```js
          const subData = await subRes.json();
          if (isIntroFallback(subData)) {
            restoreButtons();
            applyIntroFallback(subData);
```

Insert after `const subData = await subRes.json();`:

```js
          if (isExistingPlanReply(subRes, subData)) {
            restoreButtons();
            goToPlanSwitch(subData);
            return;
          }
```

**B5. Redirect methods, Case B** (`confirmOnServer: true`, ~line 2094). Locate:

```js
        const subData = await subRes.json();
        if (isIntroFallback(subData)) {
          restoreButtons();
          applyIntroFallback(subData);
          return;
        }
        if (subRes.ok && subData.redirectUrl) {
```

Insert after `const subData = await subRes.json();`:

```js
        if (isExistingPlanReply(subRes, subData)) {
          restoreButtons();
          goToPlanSwitch(subData);
          return;
        }
```

(`restoreButtons` is the `const` defined at the top of this submit handler, ~line 1986, the same one the intro path calls. It puts the Pay button back if the user comes back with the Back button.)

**B6. T2-20 tap target (caller request).** Locate in `#orderTermsNote` (~line 669):

```html
              Cancel in 1 click at <a href="/login" class="text-blue-600 underline font-medium">/login</a>.
```

Replace with:

```html
              <span class="block">Cancel in 1 click at <a href="/login" class="inline-flex items-center min-h-[48px] text-blue-600 underline font-medium">/login</a>.</span>
```

Why this shape: T2-20 checks every `a[href="/login"]` on /order at 360x800 for height >= 47.5px. `inline-flex` + `min-h-[48px]` gives the link a 48px box (the same pattern style.css uses for `footer a`). The `block` span puts the sentence on its own line, so the taller line box reads as a deliberate line, not a gap in the middle of the paragraph. The words "Cancel in 1 click at /login." stay exactly the same (TR-104 "1-click cancel at /login" fact). All three classes already exist in `website/sweepr-tailwind.min.css` (`.block`, `.inline-flex`, `.items-center`, `.min-h-\[48px\]` verified), so no CSS rebuild. Do not touch the /terms, /privacy and /refund inline links (the test does not select them, and the WCAG 2.5.8 inline exception covers them). No JS writes to `#orderTermsNote` (only `#renewalNote` inside it), so nothing else needs to change.

No other visible copy, plan tab, `?plan=` handling or analytics event on /order changes.

### C. `website/login.html` (3 edits; file unchanged since P1-3)

**C1.** Locate `    let portalPlanKey = '';` (~line 291, right after `PLAN_LABELS` and `CANCEL_LABEL`) and insert after it:

```js
    // Audit P1-4: checkout and the extension send people who already pay to /login?switch=<plan>,
    // so they change plan here instead of buying a second plan.
    const switchTarget = (() => {
      const p = String(new URLSearchParams(window.location.search).get('switch') || '').toLowerCase();
      return Object.prototype.hasOwnProperty.call(PLAN_LABELS, p) ? p : '';
    })();
```

**C2.** Locate the P1-3 block (~line 758):

```js
    if (new URLSearchParams(window.location.search).get('switched') === '1') {
      showMessage('Your plan change is done. Sign in to see your new plan and renewal date.', 'success');
    }
```

Insert after it:

```js
    if (switchTarget) {
      showMessage('You already have a plan with this email. Sign in to change it here, so you do not pay twice.', 'success');
    }
```

**C3.** Add a function right after the end of `function showBillingStatus(type) { ... }` (~line 999-1036, ends with `region.appendChild(box);\n    }`):

```js
    // Audit P1-4: after sign-in from /login?switch=<plan>, say what to do next. Moves to the Suite
    // are done by hand: Stripe's plan page cannot add the Suite apps to an account.
    function showSwitchHint(billing, cancelled, status) {
      if (!switchTarget || cancelled) return;
      if (['past_due', 'unpaid'].includes(String(status || '').toLowerCase())) return;
      const region = document.getElementById('billingStatus');
      if (!region) return;
      const target = PLAN_LABELS[switchTarget];
      const box = document.createElement('p');
      box.className = 'mt-2.5 text-xs font-semibold p-3 rounded-xl border bg-emerald-50 text-emerald-800 border-emerald-200';
      if (billing && billing.plan === switchTarget) {
        box.textContent = 'You are already on the ' + target + '.';
      } else if (billing && billing.canSwitchPlan && switchTarget !== 'suite_annual') {
        box.textContent = 'Use Switch plan below to move to the ' + target + '. You keep one plan and one bill.';
      } else if (billing) {
        box.appendChild(document.createTextNode('To move to the ' + target + ', email '));
        box.appendChild(supportLink('Please move me to the ' + target));
        box.appendChild(document.createTextNode(' and I will switch it for you.'));
      } else {
        box.appendChild(document.createTextNode('To switch plan, sign in with the code I email you. Still stuck? Email '));
        box.appendChild(supportLink('Please switch my plan'));
        box.appendChild(document.createTextNode(' and I will switch it for you.'));
      }
      region.appendChild(box);
    }
```

(`billing` is only sent after an emailed-code sign-in (server.js ~7536), so `billing === null` means a licence-key sign-in or a Stripe lookup failure; the last branch covers both. `canSwitchPlan` is false for Suite and non-active plans, which then get the email route.)

Then locate the single line `      renderPlanSummary(data.billing, cancelled);` (~line 469, in `renderSubscriptionResult`) and add directly after it:

```js
      showSwitchHint(data.billing, cancelled, data.status);
```

(`showBillingStatus(null)` earlier in that function clears the region first. The past-due message is not overwritten. `openSwitchPlan` calls `showBillingStatus(null)`, which clears the hint when clicked.) No change to title, h1, meta, form fields or the P1-3 controls.

### D. `extension/popup.js` (helpers + promo chain)

**D1. Helper block.** Locate the end of `deriveTrialState` (~line 103):

```js
    return { isPro, isActiveTrial, isTrialExpired, expiresAtMs: expMs, remainingShort, remainingVerbose };
  }
```

Insert after it (keep the two marker comments exactly; the test reads the block between them):

```js

  /* P1-4 helpers: start */
  // Audit P1-4: only users on a paid plan (not a trial) are sent to /login?switch= (TR-16).
  const P14_TRIAL_PLANS = ['trial_7d', 'referral_trial_14d'];
  function isPaidPlanState(state, trialInfo) {
    const st = state || {};
    const info = trialInfo || {};
    const status = String(st.subscriptionStatus || '').toLowerCase();
    const plan = String(st.plan || '').toLowerCase();
    return (
      Boolean(st.proActive) &&
      !info.isActiveTrial &&
      !info.isTrialExpired &&
      status !== 'trialing' &&
      !P14_TRIAL_PLANS.includes(plan)
    );
  }

  // A paying user who opens /order starts a second subscription. Send paid users to the plan
  // switch at /login instead. plan= becomes switch=; utm_source and utm_medium values are kept
  // byte-identical. Everyone else gets the order URL unchanged.
  function upgradeUrlFor(orderUrl, state, trialInfo) {
    if (!isPaidPlanState(state, trialInfo)) return orderUrl;
    try {
      const u = new URL(orderUrl);
      if (u.pathname !== '/order') return orderUrl;
      const out = new URL('https://sweeprdeepblock.com/login');
      out.searchParams.set('switch', u.searchParams.get('plan') || 'annual');
      for (const k of ['utm_source', 'utm_medium']) {
        const v = u.searchParams.get(k);
        if (v) out.searchParams.set(k, v);
      }
      return out.toString();
    } catch (e) {
      return orderUrl;
    }
  }

  // Short tag of the licence key, so a new key restarts the paid-days count without storing the key twice.
  function keyTag(key) {
    let h = 5381;
    const s = String(key || '');
    for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(16);
  }

  // Days on the current paid key, counted from the first time the popup saw it paid. That can
  // only be later than the real purchase, so the Suite offer can come late but never early.
  // Returns -1 when not on a paid plan or no key is known.
  function paidTenureDays(state, trialInfo, store, now, persist) {
    if (!isPaidPlanState(state, trialInfo)) return -1;
    const key = String((state && state.licenseKey) || '');
    if (!key) return -1;
    const tag = keyTag(key);
    const since = Number(store && store.paidSinceAt) || 0;
    if (!since || since > now || !store || store.paidSinceKey !== tag) {
      if (typeof persist === 'function') persist({ paidSinceAt: now, paidSinceKey: tag });
      return 0;
    }
    return Math.floor((now - since) / 86400000);
  }

  // Day of the trial (day 1 = first 24 hours). 0 when no trial is running.
  function trialDayNumber(state, trialInfo, now) {
    if (!trialInfo || !trialInfo.isActiveTrial) return 0;
    const started = Number(state && state.trialStartedAt) || 0;
    if (!started || started > now) return 1;
    return Math.floor((now - started) / 86400000) + 1;
  }
  /* P1-4 helpers: end */
```

(`GET_DASHBOARD_STATE` in background.js already returns `licenseKey`, `plan`, `subscriptionStatus`, `proActive` and `trialStartedAt`; nothing to add there.)

**D2. Storage keys.** In `renderState`, locate (~line 562):

```js
        ['a4DismissedAt', 'a3MilestoneDismissedAt', 'reviewPromptDismissed', 'a5DismissedAt', 'trialEndingDismissedAt'],
```

Replace with:

```js
        ['a4DismissedAt', 'a3MilestoneDismissedAt', 'reviewPromptDismissed', 'a5DismissedAt', 'trialEndingDismissedAt', 'paidSinceAt', 'paidSinceKey'],
```

**D3. Gate values.** In the same callback, locate:

```js
          const dismissedWithin = (ts, days) => Boolean(ts) && now - Number(ts) < days * 86400 * 1000;
```

Insert after it:

```js
          // Audit P1-4: no upgrade promo in trial days 1-4 (Fogg: ask once the user has seen the value).
          const trialUpsellReady = !trialInfo.isActiveTrial || trialDayNumber(promoState, trialInfo, now) >= 5;
          // Audit P1-4: days on the current paid plan (-1 when not paid). Starts the clock the first time it is seen.
          const paidDays = paidTenureDays(promoState, trialInfo, ps, now, (v) => chrome.storage.local.set(v));
```

(Computed on every popup open, before the early returns, so the paid clock starts even on opens where a higher-priority banner shows.)

**D4. A4 (step-up / win-back).** Locate:

```js
            stepUpAndWinbackBanner &&
            (promoState.stepUpSaveEligible || promoState.winbackEligible) &&
```

Replace with:

```js
            stepUpAndWinbackBanner &&
            trialUpsellReady &&
            (promoState.stepUpSaveEligible || promoState.winbackEligible) &&
```

In the A4 block, inside `a4SwitchPlanBtn.onclick`, locate the first `chrome.tabs.create({ url: targetUrl });` (the one after `a4SwitchPlanBtn.textContent = 'See price';`) and replace with:

```js
                chrome.tabs.create({ url: upgradeUrlFor(targetUrl, promoState, trialInfo) });
```

Paid step-up users (intro month) now go to `/login?switch=annual&utm_source=extension_a4`. Lapsed win-back users are not paid, so they keep the byte-identical `/order?plan=...&winback=...&utm_source=...` URL.

**D5. A3 (milestone).** Locate:

```js
            milestoneActionCard &&
            !hasPaymentIssue &&
            !isPro &&
```

Replace with:

```js
            milestoneActionCard &&
            !hasPaymentIssue &&
            trialUpsellReady &&
            !isPro &&
```

and in the A3 block replace `                chrome.tabs.create({ url: targetPlanUrl });` with:

```js
                chrome.tabs.create({ url: upgradeUrlFor(targetPlanUrl, promoState, trialInfo) });
```

(A3 needs `!isPro`, so this never reroutes today; it is a safety net if A3's audience changes. Both A3 literals stay byte-identical.)

**D6. A5 (Suite cross-sell).** Locate:

```js
          if (ecosystemCrossSellCard && !hasPaymentIssue && !dismissedWithin(ps.a5DismissedAt, 14) && (triggerCleaner || triggerVpn)) {
```

Replace with:

```js
          // Audit P1-4: the Suite offer is for paid users on day 30+ only (not trials, not free users).
          if (
            ecosystemCrossSellCard &&
            paidDays >= 30 &&
            !hasPaymentIssue &&
            !dismissedWithin(ps.a5DismissedAt, 14) &&
            (triggerCleaner || triggerVpn)
          ) {
```

Inside `a5CrossSellCtaBtn.onclick` (after `a5CrossSellCtaBtn.textContent = 'See the Suite';`) replace `chrome.tabs.create({ url: targetUrl });` with:

```js
                chrome.tabs.create({ url: upgradeUrlFor(targetUrl, promoState, trialInfo) });
```

Do not change any banner copy, button text, thresholds (100 / 1,000 / 20 tabs / 150 / 500), dismiss windows, the priority order, the P1-2 trial-ending card, the review banner, `upgradeCtaBtn` (hidden for Pro users; its `/order?utm_source=extension&utm_medium=popup` literal stays), or any order URL literal.

After the edit: `grep -c "chrome.tabs.create({ url: targetUrl });" extension/popup.js` must drop from 4 to 2 (the two update-banner ones in `triggerExtUpdate`); `grep -c "upgradeUrlFor(" extension/popup.js` = 4 (1 definition + 3 calls); `grep -c "sweeprdeepblock.com/order?" extension/popup.js` stays 9.

### E. New test `tests/p1-4-no-second-subscription.test.mjs`

Model it on `tests/p1-3-portal-billing.test.mjs` (same spawn/env pattern: temp `DATA_DIR`, mock CRM, mock Stripe at `STRIPE_API_BASE`, a test `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET: 'whsec_p14'`, `NODE_ENV: 'test'`, same readiness probe, same `after` cleanup). Seed local accounts with signed `customer.subscription.created` webhooks (copy `postSignedWebhook` from `tests/p1-1-payment-grace.test.mjs`), each with `metadata: { email, plan: 'monthly' }`, `status: 'active'`, its own `sub_*` id and `cus_*` customer. Mock Stripe `GET /v1/subscriptions/<id>`:
- `sub_live` -> `{ id:'sub_live', status:'active', customer:'cus_LIVE', metadata:{...} }`
- `sub_gone` -> same shape with `status: 'canceled'`
- `sub_404` -> HTTP 404 `{ error: { code: 'resource_missing', message: 'No such subscription' } }`
- `sub_err` -> HTTP 500 `{ error: { message: 'boom' } }`
Everything else: `POST /v1/customers` -> `{ id: 'cus_new' }`, other paths 404 `not mocked` (fine for "not blocked" tests). Record every call.

If seeding by webhook does not give a local account with `stripe_subscription_id` and `stripe_customer_id` (check the webhook branch's `upsertLocalAccount` call), note it in exec.md and seed another real way (for example the CRM `verify-otp` sign-in P1-3's test uses). Do not stub server internals.

Tests (all `POST /api/create-subscription` with `origin: baseUrl`, `paymentMethod: 'card'`):
1. Paid email (`sub_live`), `plan: 'annual'` -> 409, `code === 'existing_plan'`, `redirect === '/login?switch=annual'`, `typeof error === 'string'`. No Stripe `POST` call was made during this request.
2. Paid email, `plan: 'suite'` -> 409 with `redirect === '/login?switch=suite_annual'`.
3. Paid email, `plan: 'monthly'`, `applyDiscount: true` -> 409 `existing_plan` (not `introNotEligible`): the guard runs before the TR-95 check.
4. Stale local status (`sub_gone`, canceled in Stripe) -> status is not 409-`existing_plan`.
5. Stored subscription deleted in Stripe (`sub_404`) -> not `existing_plan`.
6. Stripe error (`sub_err`) -> 409 `existing_plan` (fail safe).
7. Brand-new email -> not `existing_plan`, and no `GET /v1/subscriptions/*` lookup was made for it.
8. After test 1, the paid account is still active locally (for example `/api/license-verify` for its key still answers valid/active, or whatever read path P1-1's test uses): the blocked request wrote nothing.
9. Static: server.js contains ``checkoutUrl: `/login?switch=${encodeURIComponent(targetPlan)}` `` and no ``checkoutUrl: `/order?plan=``.
10. Static: order.html has `function isExistingPlanReply` and exactly 4 `isExistingPlanReply(` call sites (5 matches with the definition); in each of the 4 call sites the `isExistingPlanReply` check comes before that site's `isIntroFallback(` check; the wallet one calls `ev.complete('fail')` before `goToPlanSwitch`.
11. Static T2-20: in order.html, `#orderTermsNote` still contains the text `Cancel in 1 click at` and every `<a href="/login"` inside it has `min-h-[48px]` and `inline-flex` in its class list.
12. Static: login.html contains `get('switch')`, `function showSwitchHint` and `showSwitchHint(data.billing, cancelled, data.status);`.
13. Popup helpers (vm): read extension/popup.js, take the text between `/* P1-4 helpers: start */` and `/* P1-4 helpers: end */`, run it in `vm.createContext({ URL })` with `+ '\n;({ isPaidPlanState, upgradeUrlFor, paidTenureDays, trialDayNumber, keyTag })'`. Assert:
    - paid `{ proActive:true, subscriptionStatus:'active', plan:'annual', licenseKey:'SWEEPR-DB-AAAA-BBBB-CCCC' }` with `trialInfo {isActiveTrial:false,isTrialExpired:false}`: `upgradeUrlFor('https://sweeprdeepblock.com/order?plan=suite_annual&utm_source=extension_a5&utm_medium=ram_trigger', ...)` === `'https://sweeprdeepblock.com/login?switch=suite_annual&utm_source=extension_a5&utm_medium=ram_trigger'`; and `.../order?plan=annual&utm_source=extension_a4` -> `'https://sweeprdeepblock.com/login?switch=annual&utm_source=extension_a4'`.
    - trial `{ proActive:true, subscriptionStatus:'trialing', plan:'trial_7d' }` with `isActiveTrial:true`, free `{ proActive:false }`, and lapsed win-back `{ proActive:false, subscriptionStatus:'canceled', plan:'annual' }`: each of the 8 promo order literals below comes back byte-identical.
    - `paidTenureDays`: paid state with an empty store -> 0 and `persist` called once with `paidSinceKey === keyTag(key)`. Store `{ paidSinceAt: now - 31*864e5, paidSinceKey: keyTag(key) }` -> 31, no persist. Same store with another key -> 0 and persist. Trial state -> -1. Paid state with no `licenseKey` -> -1.
    - `trialDayNumber`: active trial started `now - 4.5*864e5` -> 5; started `now - 3*864e5` -> 4; not in trial -> 0.
14. Static TR-16: every one of these 8 literals is still present in extension/popup.js:
    `https://sweeprdeepblock.com/order?plan=annual&utm_source=extension_a3_1000`, `https://sweeprdeepblock.com/order?plan=monthly&intro=1&utm_source=extension_a3_100`, `https://sweeprdeepblock.com/order?plan=annual&utm_source=extension_a4`, `https://sweeprdeepblock.com/order?plan=suite_annual&winback=tier_d90&utm_source=extension_d90`, `https://sweeprdeepblock.com/order?plan=annual&winback=tier_d60&utm_source=extension_d60`, `https://sweeprdeepblock.com/order?plan=six_month&winback=tier_d30&utm_source=extension_d30`, `https://sweeprdeepblock.com/order?plan=suite_annual&utm_source=extension_a5&utm_medium=ram_trigger`, `https://sweeprdeepblock.com/order?plan=suite_annual&utm_source=extension_a5&utm_medium=dns_trigger`.
    Also static: the A5 `if (` condition contains `paidDays >= 30`, and the A3 and A4 conditions contain `trialUpsellReady`.
    In the shell (not the test): `git -C /home/claude/wt/FINAL diff -U0 extension/popup.js | grep '^-' | grep 'sweeprdeepblock.com/order'` must print nothing.

## Guardrails to honour

- TR-16 (binding): "Change only the visible text. A diff of every href in A3/A4/A5 (plan=, winback=, utm_source values) must be byte-identical before merge." The action adds: "only isPro (paid) users are rerouted." Here no visible text changes at all. No order literal is edited. The reroute builds a new URL at click time only for `isPaidPlanState` users and copies `utm_source`/`utm_medium` values unchanged.
- TR-95 (P0-1, already in tree): the intro 409 and order.html `applyIntroFallback` stay as they are; the new check only runs first.
- TR-83 (P1-3): the /login send-code reply stays generic. Not touched.
- TR-104: keep the facts "14-day refund" and "1-click cancel at /login" word for word. The B6 edit keeps "Cancel in 1 click at /login." exactly; cancel flow untouched.
- CRM-checkout-plan-param: `/order?plan=` reading on order.html is unchanged. `?plan=` keeps working for everyone who does not already pay.
- Analytics: no event name added, removed or renamed (`order_payment_error`, `checkout_started`, `order_plan_switched` unchanged; a blocked request simply sends no `checkout_started`).
- Rule 3: no sitemap/IndexNow changes; /login keeps its robots/meta.
- Protected winners: none touched.
- Copy: plain UK English, first person where the maker speaks, no em-dashes, no hype. New strings: "This email already has a plan. Sign in to change it, so you do not pay twice." / "You already have a plan with this email. Sign in to change it here, so you do not pay twice." / "You are already on the Annual plan." / "Use Switch plan below to move to the Annual plan. You keep one plan and one bill." / "To move to the Complete Suite plan, email support@sweeprdeepblock.com and I will switch it for you." / "To switch plan, sign in with the code I email you. Still stuck? Email support@sweeprdeepblock.com and I will switch it for you."

Explicitly NOT to change: popup banner copy and button labels (critic-approved finals), the promo priority order, popup.html, the Safari Resources copy, `upgradeCtaBtn`, the review banner, the P1-2 trial-ending card, the `/api/portal/switch-plan` downgrade path, the wallet `ev.complete('success')` error path, the intro-discount logic that uses `wasAlreadyActive`, `background.js`, the /terms /privacy /refund inline links, and `sweepr-tailwind.min.css`.

## Tests to run

1. `node --check server.js && node --check extension/popup.js`
2. Inline-script syntax of the two pages: a `node -e` that pulls each `<script>` without `src` (and not `type="application/ld+json"`) from website/order.html and website/login.html and runs `new vm.Script(code)` (parse only).
3. `node --test tests/p1-4-no-second-subscription.test.mjs`
4. Regression: `node --test tests/p1-3-portal-billing.test.mjs tests/p0-23-billing-session.test.mjs tests/p1-1-payment-grace.test.mjs tests/p1-21-support-context.test.mjs`
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 and the Safari packaging suite need Windows: ignore. `trial-and-cmp` runs popup.js in a UI harness; if its fake `chrome.storage.local` lacks `set`, the persist call would throw: check and report, do not change the harness unless it truly lacks `set`.) Merge-log baseline: 93 pass / 1 fail (E20).
6. `node scripts/technical-seo-audit.mjs` and `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` (expect no change; /login and /order head tags untouched).
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server and checkout page changed; ~5 min). Merge-log baseline on ac8d251: failing T1-28, T2-20, T2-32, T3-18, T4-09 (T1-28, T2-32, T3-18, T4-09 are the :4173 dashboard / environmental ones). Expect T2-20 to pass now, and no new failures. If anything else fails, compare with a throwaway baseline: `git -C /home/claude/wt/FINAL worktree add /tmp/base-P1-4 HEAD`, run the same tier there, then `git -C /home/claude/wt/FINAL worktree remove --force /tmp/base-P1-4`. Never `git stash`. If the CDP tier is skipped in this environment, say so and run a headless check of /order at 360x800 instead if a browser is available (height of `#orderTermsNote a[href="/login"]` >= 48).
8. Greps: `grep -c "chrome.tabs.create({ url: targetUrl });" extension/popup.js` -> 2; `grep -c "upgradeUrlFor(" extension/popup.js` -> 4; `grep -c "sweeprdeepblock.com/order?" extension/popup.js` -> 9; the TR-16 diff check in test 14; `grep -c "isExistingPlanReply(" website/order.html` -> 5; `grep -n "—" ` on the added lines of the diff prints nothing (no em-dashes).
9. After tests: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata` (test side effects must not be left in the tree).

## Owner steps (cannot be done here)

1. Stripe Customer Portal settings (shared with P1-3): turn on "Customers can switch plans" and list only the Pro monthly, 6-month and annual prices. Do NOT list a Complete Suite price: a portal move to the Suite would charge the Suite price without granting Suite apps (the webhook reads `metadata.plan`). Until this is on, Switch plan on /login falls back to "email me and I will switch your plan".
2. Suite upgrades for existing payers arrive by email (subject "Please move me to the Complete Suite plan"). Do them by hand in Stripe: update the subscription price and set `metadata.plan = suite_annual` so the webhook grants Suite entitlements.
3. The popup part (A3/A4 trial gate, A5 30-day paid gate, paid reroute) reaches users only with the next extension release to the stores. The server guard, /login and /order parts (including the T2-20 fix) work on deploy.

## Pages likely to change grade (conservative)

- `ext__popup` (D): stays **D**. Still open: 9-11.5px text and small dismiss targets, "threats spotted" counting unblocked ads, A3 still reaches free users at 100 with emoji/"threats" copy. Record as resolved (grade unchanged): "Fogg Behavior Model" (Suite cross-sell half) and "Cross-sell and annual step-up shown before or during the first paid month" (Suite half).
- `order` (F): stays **F**. No page-level issue label covers the second-subscription guard (it is a journeys.json finding), the T2-20 tap fix is a test failure not an audit label, and the page's other F-level issues are untouched.
- `login` (C): stays **C**. New hint copy only. No open issue is closed by it.
- Journeys: Signup/Checkout "No guard against a second subscription ..." and Expansion/Advocacy "Upsells to paying users open /order ..." are fixed in code. The Expansion/Advocacy journey grade should not move until the popup ships (owner step 3).

Suggested result status: `done` for the code (the guard works on deploy). `ownerStep` = owner steps 1-3 above.
