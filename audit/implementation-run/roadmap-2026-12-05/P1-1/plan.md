# P1-1 plan: Handle failed payments and send renewal reminders

Lane: `/home/claude/wt/L2` (HEAD e313875, on top of P0-3 526beeb and P0-23 a196d74). Edit only there.

## Goal and the findings it closes

When a renewal payment fails today, the customer loses Pro at once and is not told why. The verify route answers 403 for `past_due` (server.js, CRM branch, `if (crmStatus === 'canceled' || ... || crmStatus === 'past_due')`). The extension then revokes Pro with no message about the card. There is also no renewal reminder before a 6-month, yearly or Suite plan renews.

Findings closed (slug: issue label):
- `refund`: lifecycle "Involuntary churn: no dunning copy or card-update path"
- `refund`: lifecycle "Silent renewals with no reminder raise refund and chargeback risk" (the code and copy part; the email itself is an owner switch in Stripe, see Owner steps)
- `refund`: privacyPricing "No failed-payment (dunning) handling or copy exists"
- `refund`: privacyPricing "No renewal reminder exists for £29.99 annual or £89.99 Suite renewals" (as above, the email goes live when the owner turns it on)
- `login`: lifecycle "No renewal date, no receipt link, no card update: involuntary churn risk when cards expire". Only the failed-payment part. P0-23 already added the card update. The renewal date and receipt link are still open.

What is already done in this lane and is reused, not rebuilt:
- P0-23: `POST /api/portal/billing-session` (Stripe card page, needs an emailed-code session, accepts past_due/unpaid) and the `#updateCardBtn` / `openBillingPortal()` / `#billingStatus` code on /login.
- P0-3: cancel fails loudly.

Design decisions:
- **Grace length.** Grace is 7 days from the failed renewal (action fix 1 and 2). Stripe Smart Retries keep trying in the background (owner step). After 7 days the server answers 403 `past_due` again and the extension pauses Pro. The "Update card" path stays open after that, because billing-session allows past_due and unpaid.
- **Grace anchor, in this order.** Accounts are held in memory only, so the anchor has to survive a restart. (1) CRM `grace_until` if the CRM sends one. The CRM already signs `grace_until` into JWS tokens: sweepr-client.js:131-138. (2) `acc.paymentIssueSince`, set by the new `invoice.payment_failed` webhook. (3) The live Stripe subscription's `current_period_start`. Stripe moves the period forward and creates the renewal invoice at the same moment, and the API version is pinned to 2024-06-20, so the field is still on the subscription. (4) A Stripe `subscriptions/search` on `metadata['license_key']`, the same query P0-23 uses. Results are cached for 10 minutes.
- **No anchor means fail closed.** If no anchor can be found, the server keeps today's 403. The 403 now carries `status: 'past_due'`, so the extension still shows the Update card prompt. It never grants open-ended grace.
- **No new emails from server.js.** This server cannot send email; the CRM sends all mail. `invoice.*` events keep going to the CRM through the existing raw forward (`syncedViaApi` stays false for them), so no CRM contract changes. Stripe's own failed-payment and renewal emails are the stop-gap (action fix 4 and 5) and are owner switches.

## Exact changes

### 1. `server.js` (4 edits)

**1a. New helpers.** Insert right after the closing `}` of `async function getCachedActiveStripeSubs() { ... }` and before `function timingSafeStringMatch(a, b) {`:

```js
// Audit P1-1: when a renewal payment fails (Stripe status past_due), Pro stays on for 7 days
// while Stripe retries the card. The grace is anchored on the failed renewal, never on "now".
const PAYMENT_GRACE_MS = 7 * 24 * 60 * 60 * 1000;
const PAST_DUE_GRACE_CACHE_TTL_MS = 10 * 60 * 1000;
const pastDueGraceCache = new Map(); // UPPER licence key -> { anchorMs, checkedAt }

function toEpochMs(value) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n < 1e12 ? n * 1000 : n;
}

function findLocalAccountByLicenseKey(key) {
  const upperKey = String(key || '').trim().toUpperCase();
  if (!upperKey) return null;
  for (const acc of accountsById.values()) {
    if (acc && String(acc.licenseKey || '').toUpperCase() === upperKey) return acc;
  }
  return null;
}

function clearPaymentIssue(acc) {
  if (!acc) return;
  acc.paymentIssue = false;
  acc.paymentIssueSince = 0;
  if (acc.licenseKey) pastDueGraceCache.delete(String(acc.licenseKey).toUpperCase());
}

async function getPastDueGrace(key, acc, { liveSub = null, crmGraceUntil = 0 } = {}) {
  const fromCrm = toEpochMs(crmGraceUntil);
  if (fromCrm) return { graceUntil: fromCrm, inGrace: Date.now() < fromCrm };
  const upperKey = String(key || '').trim().toUpperCase();
  let anchorMs = toEpochMs(acc && acc.paymentIssueSince);
  if (!anchorMs && liveSub && liveSub.status === 'past_due') anchorMs = toEpochMs(liveSub.current_period_start);
  if (!anchorMs && HIGH_ENTROPY_LICENSE_KEY_RE.test(upperKey)) {
    const cached = pastDueGraceCache.get(upperKey);
    if (cached && Date.now() - cached.checkedAt < PAST_DUE_GRACE_CACHE_TTL_MS) {
      anchorMs = cached.anchorMs;
    } else if (STRIPE_SECRET_KEY) {
      try {
        let sub = null;
        if (acc && acc.stripe_subscription_id) {
          sub = await stripeRequest(
            'GET',
            `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`,
            undefined,
            { timeoutMs: 4000, maxRetries: 0 }
          );
        }
        if (!sub || sub.status !== 'past_due') {
          const found = await stripeRequest(
            'GET',
            'subscriptions/search',
            { query: `metadata['license_key']:'${upperKey}'`, limit: 20 },
            { timeoutMs: 4000, maxRetries: 0 }
          );
          const subs = Array.isArray(found?.data) ? found.data : [];
          sub =
            subs.find(
              (s) => String(s?.metadata?.license_key || '').trim().toUpperCase() === upperKey && s?.status === 'past_due'
            ) || null;
        }
        anchorMs = sub && sub.status === 'past_due' ? toEpochMs(sub.current_period_start) : 0;
        if (pastDueGraceCache.size >= 2000) {
          const firstKey = pastDueGraceCache.keys().next().value;
          if (firstKey) pastDueGraceCache.delete(firstKey);
        }
        pastDueGraceCache.set(upperKey, { anchorMs, checkedAt: Date.now() });
      } catch {}
    }
  }
  if (!anchorMs) return null;
  if (acc && !acc.paymentIssueSince) {
    acc.paymentIssueSince = anchorMs;
    acc.paymentIssue = true;
  }
  const graceUntil = anchorMs + PAYMENT_GRACE_MS;
  return { graceUntil, inGrace: Date.now() < graceUntil };
}
```
(`upperKey` is checked against `HIGH_ENTROPY_LICENSE_KEY_RE` before it goes into the search query, the same safety rule as P0-23.)

**1b. Stripe webhook** (`// API 2d: Live Stripe Webhook Handler`):
- In the `customer.subscription.*` branch, right after `syncedAcc.cancelAtPeriodEnd = cancelAtPeriodEnd;`, add:
  ```js
            if (subStatus === 'active') clearPaymentIssue(syncedAcc);
  ```
- Insert a new branch right before `} else if (event.type === 'charge.refunded' || event.type === 'charge.dispute.created') {`:
  ```js
      } else if (
        event.type === 'invoice.payment_failed' ||
        event.type === 'invoice.paid' ||
        event.type === 'invoice.payment_succeeded'
      ) {
        // Audit P1-1: a failed renewal marks the account 'payment_issue' and starts the 7-day grace
        // (Pro stays on while Stripe Smart Retries run). A paid invoice clears it. syncedViaApi stays
        // false, so the raw event is still forwarded to the CRM below for its own emails.
        const invSubId = typeof obj.subscription === 'string' ? obj.subscription : obj.subscription?.id;
        const invCustId = typeof obj.customer === 'string' ? obj.customer : obj.customer?.id;
        const invEmail = String(obj.customer_email || '').trim().toLowerCase();
        const invAcc =
          (invSubId && accountsBySubscriptionId.get(invSubId)) ||
          (invEmail && accountsByEmail.get(invEmail)) ||
          (invCustId ? Array.from(accountsById.values()).find((a) => a.stripe_customer_id === invCustId) : null) ||
          null;
        if (invAcc) {
          if (event.type === 'invoice.payment_failed') {
            if (obj.billing_reason !== 'subscription_create') {
              if (!invAcc.paymentIssueSince) {
                invAcc.paymentIssueSince = (Number(obj.created) || Math.floor(Date.now() / 1000)) * 1000;
              }
              invAcc.paymentIssue = true;
            }
          } else {
            clearPaymentIssue(invAcc);
          }
        }
  ```
  `invoice.upcoming` gets no new branch. It already reaches the CRM through the raw forward, and the customer email comes from Stripe's "upcoming renewals" setting (owner step). Do not report a new CRM billing event type. That would double-count with the raw forward.

**1c. `/api/license-verify` route** (`// API 3: Extension License Verification`):

- JWS offline path: in the 200 payload, change `status: offline.claims.status || 'active'` to:
  ```js
            status: offline.claims.status || 'active',
            ...(String(offline.claims.status || '') === 'past_due' && Number(offline.claims.grace_until) > 0
              ? { paymentIssue: true, graceUntil: Number(offline.claims.grace_until) * 1000 }
              : {})
  ```
- CRM branch. Replace
  ```js
    if (crmVerify.ok && crmVerify.data && typeof crmVerify.data.valid === 'boolean') {
      const crmStatus = String(crmVerify.data.status || 'active').toLowerCase();
      if (crmVerify.data.valid && (crmStatus === 'active' || crmStatus === 'trialing')) {
  ```
  with
  ```js
    const crmSaysPastDue = String(crmVerify.data?.status || '').toLowerCase() === 'past_due';
    if ((crmVerify.ok || (crmVerify.status === 403 && crmSaysPastDue)) && crmVerify.data && typeof crmVerify.data.valid === 'boolean') {
      const crmStatus = String(crmVerify.data.status || 'active').toLowerCase();
      // Audit P1-1: a failed renewal (past_due) keeps Pro for 7 days while Stripe retries the card.
      const pastDueGrace =
        crmStatus === 'past_due'
          ? await getPastDueGrace(key, licenses.get(key) || findLocalAccountByLicenseKey(key), {
              crmGraceUntil: crmVerify.data.grace_until ?? crmVerify.data.graceUntil
            })
          : null;
      const inPaymentGrace = Boolean(pastDueGrace && pastDueGrace.inGrace);
      if ((crmVerify.data.valid && (crmStatus === 'active' || crmStatus === 'trialing')) || inPaymentGrace) {
  ```
  Inside that success block:
  - Right after the `const localRec = ...` line, add `if (!inPaymentGrace) clearPaymentIssue(localRec);`
  - In the 200 payload, right after `status: crmStatus,`, add `...(inPaymentGrace ? { paymentIssue: true, graceUntil: pastDueGrace.graceUntil } : {}),`

  Replace the inactive return
  ```js
        return sendJson(res, 403, { valid: false, status: crmStatus, error: 'subscription_inactive' });
  ```
  (the one inside `if (crmStatus === 'canceled' || ... 'past_due')`) with
  ```js
        return sendJson(res, 403, {
          valid: false,
          status: crmStatus,
          error: 'subscription_inactive',
          ...(crmStatus === 'past_due' && pastDueGrace ? { paymentIssue: true, graceUntil: pastDueGrace.graceUntil } : {})
        });
  ```
- Local fallback (after the CRM block). The code reads `record = licenses.get(key) || licenses.get(key.toUpperCase());` and then has the `if (record && evictExpiredTrialAccountIfNeeded(record)) { ... }` block. Right after that block, and before `const negExpiresAt = ...`, add:
  ```js
    // Audit P1-1: a paid account whose renewal failed is dropped from the active licence map; find it
    // so the 7-day grace still applies.
    if (!record && !referralTrialRec && !trialRec && isHighEntropyKey) {
      const pastDueAcc = findLocalAccountByLicenseKey(key);
      if (pastDueAcc && pastDueAcc.status === 'past_due') record = pastDueAcc;
    }
  ```
- Inside `if (record) {`, replace the live-Stripe block
  ```js
      if (record.stripe_subscription_id && STRIPE_SECRET_KEY) {
        try {
          const liveSub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(record.stripe_subscription_id)}`);
          if (liveSub.status !== 'active' && liveSub.status !== 'trialing') {
            ...
          }
          record.status = 'active';
        } catch {}
      }
  ```
  with (keep the existing 403 body unchanged in the middle branch):
  ```js
      let pastDueLiveSub = null;
      if (record.stripe_subscription_id && STRIPE_SECRET_KEY) {
        try {
          const liveSub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(record.stripe_subscription_id)}`);
          if (liveSub.status === 'past_due') {
            record.status = 'past_due';
            pastDueLiveSub = liveSub;
          } else if (liveSub.status !== 'active' && liveSub.status !== 'trialing') {
            record.status = liveSub.status || 'canceled';
            return sendJson(res, 403, {
              valid: false,
              status: record.status,
              error: 'subscription_inactive'
            });
          } else {
            record.status = 'active';
            clearPaymentIssue(record);
          }
        } catch {}
      }
  ```
- In the same `if (record) {` block, replace `if (record.status === 'active' || record.status === 'trialing') {` (the one with `registerLocalDeviceForAccount`, after the two trial-expiry checks) with
  ```js
      const localPastDueGrace =
        record.status === 'past_due' ? await getPastDueGrace(key, record, { liveSub: pastDueLiveSub }) : null;
      const localInPaymentGrace = Boolean(localPastDueGrace && localPastDueGrace.inGrace);
      if (record.status === 'active' || record.status === 'trialing' || localInPaymentGrace) {
  ```
  In its 200 payload, right after `status: record.status,`, add `...(localInPaymentGrace ? { paymentIssue: true, graceUntil: localPastDueGrace.graceUntil } : {}),`. Replace the block's closing `return sendJson(res, 403, { valid: false, status: record.status, error: 'subscription_inactive' });` with
  ```js
      return sendJson(res, 403, {
        valid: false,
        status: record.status,
        error: 'subscription_inactive',
        ...(localPastDueGrace ? { paymentIssue: true, graceUntil: localPastDueGrace.graceUntil } : {})
      });
  ```
  Leave unchanged: the trial, referral-trial, device-limit and negative-cache logic, plus every other route. The shared resolver keeps active/trialing only.

### 2. `extension/background.js` (6 edits)

1. `verifyLicenseWithServer`. Replace
   ```js
            const subStatus = String(data.status || 'active').toLowerCase();
            if (subStatus === 'active' || subStatus === 'trialing') {
   ```
   with
   ```js
            const subStatus = String(data.status || 'active').toLowerCase();
            // Audit P1-1: a failed renewal keeps Pro on until the server's graceUntil.
            const inPaymentGrace = subStatus === 'past_due' && Number(data.graceUntil || 0) > Date.now();
            if (subStatus === 'active' || subStatus === 'trialing' || inPaymentGrace) {
   ```
2. Same function, `isExplicitlyInactive`: add `statusReason === 'past_due' ||` to the list (next to `'unpaid'`). In the returned `error:` ternary, add a past_due case between the trial and default messages:
   ```js
                  statusReason === 'trial_expired'
                    ? 'Your 7-day Pro trial has expired. Please upgrade to restore Pro features.'
                    : statusReason === 'past_due'
                    ? 'Your last payment failed, so Pro is paused. Update your card at sweeprdeepblock.com/login to turn it back on.'
                    : 'Your Pro subscription is no longer active. Please renew to unlock Pro features.'
   ```
3. `applyVerifiedLicenseActivation`, in the `chrome.storage.local.set({...})`: after `subscriptionStatus: subStatus,` add
   `paymentGraceUntil: subStatus === 'past_due' ? Number((data && data.graceUntil) || 0) : 0,`
4. `revokeProState`, in its `chrome.storage.local.set({...})`: after `subscriptionStatus: reasonStr,` add
   `...(reasonStr === 'past_due' ? {} : { paymentGraceUntil: 0 }),`
5. `enforceStoredSubscriptionIntegrity`: add `'paymentGraceUntil'` to the `chrome.storage.local.get([...])` key list. After `const planName = String(store.plan || '').toLowerCase();` add
   `const paymentGraceLapsed = subStatus === 'past_due' && Number(store.paymentGraceUntil || 0) <= Date.now();`
   Then change the 12-hour cache guard `if (!force && verifiedSession.coldChecked && verifiedAt > 0 && ...)` to `if (!force && !paymentGraceLapsed && verifiedSession.coldChecked && verifiedAt > 0 && ...)`. In `withinOfflineGrace`, change `!isLocalTrialExpired(store);` to `!isLocalTrialExpired(store) &&\n        !paymentGraceLapsed;`.
6. `GET_DASHBOARD_STATE` handler: add `'paymentGraceUntil'` to the extra key list after `'deviceId'`. `...store` then passes it to the popup.

### 3. `extension/popup.html` (1 edit)

Right after the closing `</div>` of `<div id="hostPermBanner" class="host-perm-banner">...</div>` and before `<div id="siteBar" class="site-card">`, insert:
```html
  <div id="paymentIssueCard" role="status" style="display:none;margin-top:8px;padding:8px 10px;border-radius:10px;background:#fef2f2;border:1px solid #fca5a5;align-items:center;justify-content:space-between;gap:8px;">
    <span id="paymentIssueText" style="font-size:12px;font-weight:700;color:#991b1b;line-height:1.35;">Your last payment failed. Update your card to keep blocking on.</span>
    <button type="button" id="paymentIssueBtn" style="flex-shrink:0;background:#b91c1c;color:#fff;border:none;border-radius:6px;padding:6px 10px;min-height:28px;font-size:12px;font-weight:800;cursor:pointer;">Update card →</button>
  </div>
```
(Contrast: #991b1b on #fef2f2 is about 8:1; white on #b91c1c is about 6.5:1. The 12px text and 28px target keep it out of the font-size and tap-size findings.)

### 4. `extension/popup.js` (3 edits)

1. Right before `function renderState(state) {`, add:
   ```js
  // Audit P1-1: a failed renewal shows one plain card with an Update card button (Stripe card page via /login).
  const PAYMENT_UPDATE_URL = 'https://sweeprdeepblock.com/login?action=update_card';
  function renderPaymentIssueCard(st, isPro) {
    const card = document.getElementById('paymentIssueCard');
    const text = document.getElementById('paymentIssueText');
    const btn = document.getElementById('paymentIssueBtn');
    if (!card || !text) return false;
    const status = String((st && st.subscriptionStatus) || '').toLowerCase();
    if (status !== 'past_due') {
      card.style.display = 'none';
      return false;
    }
    const graceMs = Number((st && st.paymentGraceUntil) || 0);
    if (isPro && graceMs > Date.now()) {
      const day = new Date(graceMs).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
      text.textContent = `Your last payment failed. Update your card to keep blocking on. Pro stays on until ${day}.`;
    } else if (isPro) {
      text.textContent = 'Your last payment failed. Update your card to keep blocking on.';
    } else {
      text.textContent = 'Your last payment failed, so blocking is paused. Update your card to turn it back on.';
    }
    if (btn) btn.onclick = () => chrome.tabs.create({ url: PAYMENT_UPDATE_URL });
    card.style.display = 'flex';
    return true;
  }
   ```
2. In `renderState`, right after the `if (hostPermBannerEl) { ... }` block, add
   `const hasPaymentIssue = renderPaymentIssueCard(currentState, isPro);`
3. Do not upsell someone whose card just failed. In the A3 milestone condition, change `if (!isPro && mState.totalThreats >= 100 && !dismissedRecent) {` to `if (!hasPaymentIssue && !isPro && mState.totalThreats >= 100 && !dismissedRecent) {`. In the A5 cross-sell condition, change `if (!dismissedRecent && (triggerCleaner || triggerVpn)) {` to `if (!hasPaymentIssue && !dismissedRecent && (triggerCleaner || triggerVpn)) {`. Do not touch the A4 win-back logic: `winbackEligible` already excludes past_due. Do not touch banner copy or any `?plan=`, `winback=` or `utm_` URLs.

### 5. `website/login.html` (3 edits)

1. `renderSubscriptionResult`: between the `if (data.cancelAtPeriodEnd) { ... }` branch and its `else { ... }`, insert:
   ```js
      } else if (['past_due', 'unpaid'].includes(String(data.status || '').toLowerCase())) {
        badge.textContent = 'PAYMENT FAILED';
        badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-red-700';
        cancelBtn.textContent = '1-Click Cancel Auto-Renewal';
        cancelBtn.disabled = false;
        showBillingStatus('past_due');
   ```
   (Use `bg-red-50 text-red-700`. `bg-red-100` is not in sweepr-tailwind.min.css.)
2. `showBillingStatus(type)`: right after `if (!type) return;` and the `const box = document.createElement('p');` line, add:
   ```js
      if (type === 'past_due') {
        box.className = 'mt-2.5 text-xs font-semibold p-3 rounded-xl border bg-amber-50 text-amber-900 border-amber-200';
        box.textContent = 'Your last payment failed. Update your card to keep Pro on.';
        region.appendChild(box);
        return;
      }
   ```
   (Put it after `box` is created and before the red className and mailto code are used. The amber-50, amber-900 and amber-200 classes all exist in the min.css.)
3. `?action=update_card`. Right before `loginForm.addEventListener('submit', async (e) => {`, add:
   ```js
    // Audit P1-1: the extension's 'Update card' button opens /login?action=update_card.
    // After the emailed-code sign-in, open Stripe's card page straight away.
    let openCardPageAfterSignIn = new URLSearchParams(window.location.search).get('action') === 'update_card';
    if (openCardPageAfterSignIn) {
      showMessage('Sign in with your email to update your card.', 'success');
    }
   ```
   In the submit handler, right after `renderSubscriptionResult(data, email, code);`, add:
   ```js
          if (openCardPageAfterSignIn) {
            openCardPageAfterSignIn = false;
            openBillingPortal();
          }
   ```
   If someone signs in with a key instead of the code, `openBillingPortal` already shows "To change your card, sign in with the code I email you." There is no auto-open on page load (no session restore exists), so nothing can loop. Stripe's return_url is plain `/login`.

Do not change: title, h1 "Login", `#headerSubtitle`, meta, og, twitter, JSON-LD, robots noindex, canonical, field names `email`/`code`, the OTP flow, `#updateCardBtn` or `#cancelBtn`.

### 6. `website/refund.html` (2 edits)

1. `Last updated: 3 December 2026.` becomes `Last updated: 5 December 2026.`
2. In section `3. Flat Renewals &amp; Monthly Intro`, after the `<li><strong>Accidental Renewal:</strong> ...</li>` line, add:
   ```html
          <li><strong>Renewal Reminder:</strong> Before a 6-month, yearly or Suite plan renews, I email you 7 days ahead with the price and the date. You can cancel in 1 click at <a rel="nofollow" href="/login" class="text-emerald-700 font-semibold underline">sweeprdeepblock.com/login</a>.</li>
          <li><strong>Failed Payment:</strong> If a renewal payment fails, Pro stays on for 7 days while your card is tried again. I email you, and the extension shows an Update card button. You can change your card at <a rel="nofollow" href="/login?action=update_card" class="text-emerald-700 font-semibold underline">sweeprdeepblock.com/login</a>.</li>
   ```
   Do not apply refund-AT5/AT6/AT7 or touch the card trio, h1, meta or JSON-LD. Those belong to other actions.

### 7. New test `tests/p1-1-payment-grace.test.mjs`

Copy the harness from `tests/p0-23-billing-session.test.mjs`: free ports, temp DATA_DIR, spawn `server.js` with the same env, mock CRM, mock Stripe via `STRIPE_API_BASE`, `STRIPE_WEBHOOK_SECRET: 'whsec_p11'`. Keys must match `^SWEEPR-[A-Z0-9]{2,8}-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$`.

Mock CRM:
- `/v1/license/verify-key`, switching on the `key` query:
  - GRACE `SWEEPR-DB-GRCE-2026-AAAA` → **HTTP 403** `{valid:false,status:'past_due',error:'subscription_inactive'}`
  - LAPSED `SWEEPR-DB-LAPS-2026-BBBB` → 200 `{valid:false,status:'past_due'}`
  - CRMGRACE `SWEEPR-DB-CRMG-2026-CCCC` → 200 `{valid:true,status:'past_due',plan:'annual',grace_until:<nowSec+3d>}`
  - ACTIVE `SWEEPR-DB-ACTV-2026-DDDD` → 200 `{valid:true,status:'active',plan:'annual',licenseKey:<key>}`
  - CANCELED `SWEEPR-DB-CNCL-2026-EEEE` → 200 `{valid:false,status:'canceled'}`
  - WEBHOOK `SWEEPR-DB-WHOK-2026-FFFF` → 200 `{valid:false,status:'past_due'}`
- `/v1/account/verify-otp`: `{email:'wh-user@example.com', code:'551177'}` → 200 `{ok:true,status:'past_due',active:false,plan:'annual',licenseKey:WEBHOOK}`
- Record every path hit. `/api/webhooks/stripe/deepblock` → 200.

Mock Stripe `GET /v1/subscriptions/search`, switching on the query `metadata['license_key']:'<KEY>'`:
- GRACE → `[{id:'sub_g', status:'past_due', current_period_start: nowSec-2d, metadata:{license_key:GRACE}}]`
- LAPSED → `[{..., status:'past_due', current_period_start: nowSec-9d}]`
- anything else → `[]`
- Record calls.

Tests (`GET /api/license-verify?key=...&device_id=t1`):
1. GRACE → 200, `valid:true`, `status:'past_due'`, `paymentIssue:true`, `graceUntil === (nowSec-2d)*1000 + 7d` (±5 s tolerance, or compare to the mocked value exactly).
2. LAPSED → 403, `error:'subscription_inactive'`, `status:'past_due'`, `graceUntil < Date.now()`.
3. CRMGRACE → 200, `graceUntil === grace_until*1000`, and no Stripe search call for that key.
4. ACTIVE → 200, `status:'active'`, no `graceUntil` key. CANCELED → 403 `subscription_inactive` with no `graceUntil`.
5. Webhook flow:
   - POST `/api/verify-otp` `{email:'wh-user@example.com', code:'551177'}` → 200 (creates the local account with key WEBHOOK).
   - POST a signed `invoice.payment_failed` to `/api/webhooks/stripe`. Header: `t=<ts>,v1=<hex HMAC-SHA256(secret, ts + '.' + raw)>`. Object: `{id:'in_wh1', object:'invoice', customer_email:'wh-user@example.com', billing_reason:'subscription_cycle', created: nowSec-1d}` → 200 `{received:true}`.
   - Verify WEBHOOK → 200 with `graceUntil === (nowSec-1d)*1000 + 7d`.
   - POST a signed `invoice.paid` (new event id) for the same email → 200.
   - Verify WEBHOOK again → 403 `past_due` (the anchor is cleared, and Stripe search returns `[]`).
   - After a short wait (~300 ms), assert the mock CRM got raw forwards on `/api/webhooks/stripe/deepblock` for the invoice events (the forward is kept).
6. An unsigned `invoice.payment_failed` → 400 `invalid_signature`.

## Guardrails to honour

- The action has `"guardrails": null` and cites no TR id. Registry: "Any proposed fix that changes ... a billing hook ... must be logged". The owner chose to follow the audit recommendation (ROADMAP-RUN.md). So this change adds new webhook branches only. Every existing branch, event name, `externalEventId` and the raw CRM forward stay unchanged.
- TR-83 (`CRM-forms`, login): keep the field names `email` and `code`. Do not change the OTP request or verify behaviour.
- CRM-ab-paywall / TR-15: do not touch the A/B paywall copy or variant ids in popup.js.
- Funnel params: no `?plan=`, `?install=`, `?ref=` or `&src=` is added or changed. `/login?action=update_card` is new. /login is noindex and robots-disallowed, so it is not a funnel or SEO surface. Analytics event names: none added or changed.
- No sitemap or IndexNow changes. No noindex changes. None of the 6 protected winners is touched.
- House style for new copy: UK English, short sentences, first person ("I email you"), no em-dashes, no hype words, "Sweepr DeepBlock" brand. New strings:
  - "Your last payment failed. Update your card to keep blocking on." (action's own copy)
  - "Pro stays on until {d Mon}."
  - "Your last payment failed, so blocking is paused. Update your card to turn it back on."
  - "Update card →"
  - "PAYMENT FAILED"
  - "Your last payment failed. Update your card to keep Pro on."
  - "Sign in with your email to update your card."
  - The two refund.html bullets.
- Canonical facts: 7-day grace and 7-day reminder are new policy from the action. Prices are untouched. Do not claim the reminder covers monthly plans.
- Do not bump `extension/manifest.json` version (other lanes touch the extension). The store release is an owner step.
- Merge risk: lane L7 (P0-21, P1-2) also edits popup.js and background.js. Keep these edits small and anchored on the quoted lines above. Do not reflow nearby code.

## Explicitly NOT changing

- Renewal date or price on /login, the refund button, plan switch (separate login actions).
- terms.html renewal-notice clause (terms lifecycle finding, not in this action's targets).
- faq/14-day-refund-policy.html (Prune-Gate held route, not a target).
- Any CRM (`sweepr_crm`) code. That is a separate repo.

## Tests to run

1. `node --check server.js && node --check extension/background.js && node --check extension/popup.js`
2. Login inline scripts compile: extract each `<script>` without `src` from website/login.html and run `new Function(code)` (2 scripts, as in P0-23).
3. `node --test tests/p1-1-payment-grace.test.mjs` (new, all pass)
4. `node --test tests/p0-23-billing-session.test.mjs` (regression, 3/3)
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`. Expect 45/46: E20 is Windows-only, ignore it.
6. `node scripts/technical-seo-audit.mjs` (same finding count as before: 7)
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`. Server change. Expect the known 4 `:4173` dashboard fetch failures and 1 skip only.
8. Greps:
   - `grep -c "invoice.payment_failed" server.js` ≥ 1
   - `grep -c "getPastDueGrace(" server.js` = 3 (1 def + CRM branch + local branch)
   - `grep -c "paymentGraceUntil" extension/background.js` ≥ 5
   - `grep -c 'id="paymentIssueCard"' extension/popup.html` = 1
   - `grep -c "login?action=update_card" extension/popup.js` = 1
   - `grep -c "action') === 'update_card'" website/login.html` = 1
   - `grep -c "Renewal Reminder:" website/refund.html` = 1
   - `grep -c "Failed Payment:" website/refund.html` = 1
   - no `—` added in any changed file (`git diff | grep '^+' | grep -c '—'` = 0)
9. Discard test side effects before handing over (`git checkout -- data/`, `rm -rf extension/_metadata`). The reviewer does this.

## Owner steps (cannot be done here)

1. **Stripe Dashboard, test mode then live, before deploying the refund.html lines:**
   a. Revenue recovery > Retries: turn on **Smart Retries** (for example 8 tries within 2 weeks). Set "If all retries for a payment fail" to cancel the subscription, or mark it unpaid.
   b. Revenue recovery > Emails: turn on **Send emails when card payments fail** and **Send emails about expiring cards**. Set the link to the Stripe-hosted page.
   c. Settings > Billing > Subscriptions and emails: turn on **Send emails about upcoming renewals**. Set **Prevent failed payments > Upcoming renewal events** to **7 days**. If 7 is not offered, pick the nearest value and change "7 days" in the refund.html bullet to match. Set the **Manage subscription link** to `https://sweeprdeepblock.com/login`.
   d. Developers > Webhooks (the endpoint for `/api/webhooks/stripe`): add the events `invoice.payment_failed`, `invoice.paid` and `invoice.upcoming`.
   If a–c are not on at deploy time, remove the two new refund.html bullets. Otherwise the page promises emails that are not sent.
2. **Stripe test clock check:**
   - Make a subscription with card `4000 0000 0000 0341` (it attaches, but every charge fails) and advance the clock past renewal.
   - The extension popup should show the red "Your last payment failed..." card with a date 7 days on.
   - "Update card" should open /login?action=update_card. After the emailed code it should go straight to Stripe's card page.
   - Change to `4242 4242 4242 4242` and check that the card disappears after the next licence check.
   - Advance 8 days without paying and check that Pro pauses and the card text changes to "blocking is paused".
3. **CRM (sweepr_crm):** have `/v1/license/verify-key` return `grace_until` (epoch seconds) for past_due, as it already does in JWS claims. Later, send the CRM's own failed-payment and 7-day renewal emails from the forwarded `invoice.payment_failed` and `invoice.upcoming` events, then turn off the Stripe emails in 1b/1c to avoid sending twice. The direct CRM verify endpoint (the extension's second URL, used only when sweeprdeepblock.com is down) still answers 403 for past_due until then.
4. **Extension release:** ship background.js, popup.js and popup.html in the next store build (version bump and Chrome, Edge, Firefox and Opera uploads).

Expected status after this action: **partial** (code and copy done; Stripe settings, the CRM side and the store release left for the owner).

## Pages likely to change grade (conservative)

- `refund` (C): resolves "Involuntary churn: no dunning copy or card-update path" and "No failed-payment (dunning) handling or copy exists". The two renewal-reminder findings ("Silent renewals with no reminder raise refund and chargeback risk", "No renewal reminder exists for £29.99 annual or £89.99 Suite renewals") resolve only once owner step 1c is on, so record them as resolved-pending-owner. The grade **stays C**: the redundancy card trio, Tesler's Law refund route, AT copy and tap sizes remain.
- `login` (D): resolves the failed-payment state, but renewal date and price, refund route, raw plan ids and silent device removal remain. **Stays D.**
- `ext__popup` (D): adds a needed status card, but no audited popup issue is fully fixed (AT copy, win-back labels and 10px banners remain). **Stays D.**
