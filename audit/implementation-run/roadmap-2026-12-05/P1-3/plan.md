# P1-3 plan: Show next charge date, amount and plan in the portal; add plan switching and refund requests

Lane: `/home/claude/wt/L2` (HEAD 22c387a, after P0-3 526beeb, P0-23 a196d74, P0-24, P0-30, P1-1 22c387a). Edit only there. Do not commit.

## Goal and the findings it closes

Today a signed-in customer on /login sees a status pill with a raw plan id (`ACTIVE PRO (SIX_MONTH)`), their key and devices, an Update card button (P0-23) and a cancel button. They cannot see what they will be charged or when. They cannot switch plan or ask for a refund. Device removal is one tap with no confirm and fails silently. The OTP form has no autocomplete. "Already have a code" sends a new code, and the send-code route tells anyone whether an email is a customer (TR-83).

Findings closed (page slug: issue label):
- `login`: contentIssues "Focus on User Outcomes, Not Features" (Portal shows no renewal date or price)
- `login`: contentIssues "Use Plain, Everyday Language" (badge prints raw plan ids)
- `login`: contentIssues "Provide Helpful Microcopy at Friction Points" (the device-removal half; the cancel half was closed by P0-3)
- `login`: uxLawIssues "Jakob's Law" (no plan switch in portal). Code done here; goes live when the owner turns on plan switching in the Stripe Customer Portal (Owner steps).
- `login`: uxLawIssues "Error Prevention" (device Remove acts on one tap)
- `login`: uxLawIssues "Postel's Law" (no autocomplete=email / one-time-code)
- `login`: uxLawIssues "Mental Model" ('Already have a code' requests a new one)
- `login`: privacyPricing "Error text reveals whether an email has a paid account"
- `login`: lifecycle "No refund request path from the portal although refunds are by email"
- `login`: lifecycle "No monthly-to-annual switch despite API" (see the switch design decision below)
- `login`: lifecycle "No renewal date, no receipt link, no card update ..." (renewal date part; card update was P0-23; the last paid order is shown when it is refundable)
- `login`: lifecycle (Adoption) "Trial users with no purchase hit 'sign up first' with no sign-up page" (TR-83 'No account? Start a free trial' link)
- `login` aiTells applied because this action rewrites those exact elements: login-AT3 ("I already have a code"), login-AT6 ("You are signed in."), login-AT10 ("Cancel renewal"), login-AT11 ("Renewal off. Pro stays on until ..."). login-AT4 and login-AT5 are superseded by TR-83 (a reply that says "I could not find a paid plan for that email" or "New code sent" would leak or misstate account existence), so the TR-83 generic text is used instead.

## Design decisions (read before coding)

1. **Billing facts come only from Stripe.** A new server helper reads the customer's live Stripe subscription (stored id, else the subscription carrying this account's licence key and email, the same anchors as P0-23; never a bare email search). Next amount = Stripe's upcoming invoice `amount_due`; if that call fails, fall back to the item unit price only when the subscription has no discount; otherwise the amount is left out. Any Stripe error gives `billing: null` and the portal just shows the plan name. Nothing is guessed.
2. **Only the emailed-code session gets billing facts and billing actions.** The summary is returned by `/api/verify-otp` only when the code was the 6-digit OTP (the session carries `amr: 'otp'`, P0-23). Refund request, resume and plan switch all require that session. A licence key alone (shared with family) never can restart billing, request a refund or switch plan.
3. **Switch plan goes through Stripe's Customer Portal, not `/api/portal/switch-plan`.** Deliberate deviation from the action text. `/api/portal/switch-plan` (server.js "Automation A4 + Phase 3 Step 3.3") changes `acc.plan` locally and never touches Stripe for downgrades or same-rank moves, and for upgrades it returns 402 with `checkoutUrl: /order?plan=...`, which opens a second subscription (the P1-4 defect). A portal button wired to it would show a new plan while Stripe keeps charging the old one. That would be a false status. Instead "Switch plan" calls the existing `/api/portal/billing-session` with `{ flow: 'switch_plan' }`. This opens Stripe's `subscription_update` flow, and Stripe does the price change and proration. The endpoint is left unchanged (the extension win-back flow uses it; P1-4 owns its billing fix). Until the owner turns on plan switching in the Stripe portal config, the button fails safe with a support line.
4. **No confirm step on Cancel. Show the confirm's facts up front and give an undo.** The action asks for an inline confirm "Cancel auto-renew? You keep Pro until <date>." The tribunal guardrail TR-104 says: "Keep the facts '14-day refund' and '1-click cancel at /login' word for word". The /login subtitle and meta also promise "cancel renewal in 1 click". A confirm step would make that published fact false. So the cancel stays one click. The confirm's information sits above the button before the click: "Cancel before then and you will not be charged again. You keep Pro until 12 Jan 2027." After cancelling, a "Resume auto-renew" button undoes it. That covers Error Prevention (show the facts before the click, undo after) and keeps the canonical fact true.
5. **Refund request = a billing ticket, not an automatic refund.** Shown only when the latest paid Stripe invoice (amount_paid > 0) was paid under 14 days ago. The ticket carries the order number (Stripe invoice number, else invoice id), the invoice id, amount, paid date and plan. It goes through the same CRM/DLQ path as /api/support. The confirmation copy is the action's own: "Refund requested. I will reply within 1 working day." This matches the existing site promise ("I process approved refunds within 1 working day", refund.html:231, pricing.html:480). It promises a reply, not that the money is sent, so TR-104's "Refund sent in 1 working day" limit is respected. A repeat request for the same invoice returns ok without opening a second ticket.
6. **Device Remove confirm wording uses "device", not "browser".** The action text says 'Remove this browser? It will stop blocking.' The critic ruled on login-AT8/AT9 that this page must say "device" (licence is 5 devices, and QR-linked phones are listed too). Use "Remove this device? It will stop blocking." This is true: /faq/is-sweepr-deepblock-free says "On Day 8, ad blocking and Pro tools pause until you add a key".
7. **TR-83 is implemented in full here.** It is the guardrail this action cites, and no other action carries it. All three parts are done: the autocomplete attributes; "I already have a code" showing the code field with no network call, plus a visible "Send me a new code" link; and one generic reply for known and unknown emails, plus a "No account? Start a free trial" link.

## Exact changes

### A. `server.js` (7 edits)

**A1. New top-level helpers.** Insert immediately before the line `function timingSafeStringMatch(a, b) {` (after the end of P1-1's `async function getPastDueGrace(key, acc, ...)`, which ends with `return { graceUntil, inGrace: Date.now() < graceUntil };\n}`):

```js
// Audit P1-3: the portal shows the plan, the next charge date and amount, and a refund request for
// orders under 14 days. Every fact comes from Stripe; on any Stripe error the summary is null and
// the portal shows less. Nothing is guessed.
const PORTAL_REFUND_WINDOW_SEC = 14 * 24 * 60 * 60;
const PORTAL_PLAN_LABELS = Object.freeze({
  monthly: 'Monthly plan',
  six_month: '6-month plan',
  annual: 'Annual plan',
  suite_annual: 'Complete Suite plan'
});
const PORTAL_SUBSCRIPTION_STATUSES = new Set(['active', 'trialing', 'past_due', 'unpaid']);
const PORTAL_STRIPE_OPTS = Object.freeze({ timeoutMs: 4000, maxRetries: 0 });

function formatPortalAmount(amountMinor, currency) {
  const n = Number(amountMinor);
  if (!Number.isFinite(n) || n < 0) return null;
  const cur = String(currency || '').toLowerCase();
  const cfg = ownProp(PRICING_BY_CURRENCY, cur);
  if (cfg) return formatAmount(n, cfg);
  if (!/^[a-z]{3}$/.test(cur)) return null;
  return `${(n / 100).toFixed(2)} ${cur.toUpperCase()}`;
}

// Plan from what Stripe actually bills (interval), so a plan switched in the Stripe portal shows
// correctly even though subscription metadata.plan still holds the original plan.
function portalPlanFromStripeSub(sub, fallbackPlan) {
  const item = sub?.items?.data?.[0];
  const rec = item?.price?.recurring || item?.plan || null;
  const interval = String(rec?.interval || '');
  const count = Number(rec?.interval_count || 1);
  const metaPlan = String(sub?.metadata?.plan || fallbackPlan || '').toLowerCase();
  if (interval === 'year' && count === 1) return metaPlan === 'suite_annual' ? 'suite_annual' : 'annual';
  if (interval === 'month' && count === 6) return 'six_month';
  if (interval === 'month' && count === 1) return 'monthly';
  return Object.hasOwn(PORTAL_PLAN_LABELS, metaPlan) ? metaPlan : null;
}

// This account's Stripe subscription, with latest_invoice expanded. Same anchors as
// /api/portal/billing-session: the stored subscription id, else the subscription that carries this
// account's licence key (and, when set, its email). Never a bare email search. Throws on Stripe errors.
async function findPortalStripeSubscription(acc) {
  if (!acc || !STRIPE_SECRET_KEY) return null;
  const SUB_ID_RE = /^sub_[A-Za-z0-9]+$/;
  let subId = SUB_ID_RE.test(String(acc.stripe_subscription_id || '')) ? String(acc.stripe_subscription_id) : '';
  if (!subId) {
    const accKey = String(acc.licenseKey || '').trim().toUpperCase();
    if (!HIGH_ENTROPY_LICENSE_KEY_RE.test(accKey)) return null;
    const accEmail = String(acc.email || '').trim().toLowerCase();
    const found = await stripeRequest(
      'GET',
      'subscriptions/search',
      { query: `metadata['license_key']:'${accKey}'`, limit: 20 },
      PORTAL_STRIPE_OPTS
    );
    const subs = Array.isArray(found?.data) ? found.data : [];
    const match = subs.find((s) => {
      if (String(s?.metadata?.license_key || '').trim().toUpperCase() !== accKey) return false;
      if (!PORTAL_SUBSCRIPTION_STATUSES.has(String(s?.status || ''))) return false;
      const metaEmail = String(s?.metadata?.email || '').trim().toLowerCase();
      if (metaEmail && metaEmail !== accEmail) return false;
      return SUB_ID_RE.test(String(s?.id || ''));
    });
    if (!match) return null;
    subId = String(match.id);
  }
  const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(subId)}`, { expand: ['latest_invoice'] }, PORTAL_STRIPE_OPTS);
  return sub && sub.id === subId ? sub : null;
}

async function buildPortalBillingSummary(acc) {
  try {
    const sub = await findPortalStripeSubscription(acc);
    const status = String(sub?.status || '');
    if (!sub || !PORTAL_SUBSCRIPTION_STATUSES.has(status)) return null;
    const plan = portalPlanFromStripeSub(sub, acc?.plan);
    const periodEnd = Number(sub.current_period_end || sub.items?.data?.[0]?.current_period_end || 0);
    const cancelAtPeriodEnd = Boolean(sub.cancel_at_period_end);
    let currency = String(sub.currency || '').toLowerCase();
    let nextAmountMinor = null;
    if (!cancelAtPeriodEnd) {
      try {
        const upcoming = await stripeRequest('GET', 'invoices/upcoming', { subscription: sub.id }, PORTAL_STRIPE_OPTS);
        const due = Number(upcoming?.amount_due);
        if (upcoming && Number.isFinite(due) && due >= 0) {
          nextAmountMinor = due;
          if (upcoming.currency) currency = String(upcoming.currency).toLowerCase();
        }
      } catch {}
      const hasDiscount = Boolean(sub.discount) || (Array.isArray(sub.discounts) && sub.discounts.length > 0);
      if (nextAmountMinor === null && !hasDiscount) {
        const items = Array.isArray(sub.items?.data) ? sub.items.data : [];
        const total = items.reduce((sum, it) => sum + Number(it?.price?.unit_amount ?? NaN) * Number(it?.quantity || 1), 0);
        if (items.length > 0 && Number.isFinite(total) && total >= 0) nextAmountMinor = total;
      }
    }
    const inv = sub.latest_invoice && typeof sub.latest_invoice === 'object' ? sub.latest_invoice : null;
    const paidAt = Number(inv?.status_transitions?.paid_at || 0);
    const latestOrder =
      inv && inv.status === 'paid' && Number(inv.amount_paid) > 0 && paidAt > 0
        ? {
            id: String(inv.number || inv.id || ''),
            invoiceId: String(inv.id || ''),
            amountFormatted: formatPortalAmount(inv.amount_paid, inv.currency || currency),
            paidAt
          }
        : null;
    const refundUntil = latestOrder ? latestOrder.paidAt + PORTAL_REFUND_WINDOW_SEC : null;
    return {
      plan,
      planLabel: plan ? PORTAL_PLAN_LABELS[plan] : 'Pro plan',
      status,
      currentPeriodEnd: Number.isFinite(periodEnd) && periodEnd > 0 ? periodEnd : null,
      cancelAtPeriodEnd,
      currency: currency || null,
      nextAmountMinor,
      nextAmountFormatted: nextAmountMinor === null ? null : formatPortalAmount(nextAmountMinor, currency),
      latestOrder,
      refundEligible: Boolean(latestOrder && latestOrder.invoiceId && Math.floor(Date.now() / 1000) < refundUntil),
      refundUntil,
      canSwitchPlan: status === 'active' && !cancelAtPeriodEnd && plan !== null && plan !== 'suite_annual'
    };
  } catch (err) {
    console.error('[portal/billing-summary] Stripe lookup failed:', err?.status || '', err?.code || err?.message || 'unknown');
    return null;
  }
}

// Shared by /api/portal/billing-session, /api/portal/refund-request and /api/portal/resume. Only a
// session proven by the emailed 6-digit code (amr: 'otp', audit P0-23) counts; a licence key never does.
async function resolveOtpSessionAccount(req) {
  const sess = verifySessionCookie(req);
  if (!sess || sess.amr !== 'otp' || !sess.sub) return null;
  const sessEmail = String(sess.email || '').trim().toLowerCase();
  let acc = accountsById.get(sess.sub) || (sessEmail ? accountsByEmail.get(sessEmail) : null) || null;
  if (acc && sessEmail && String(acc.email || '').trim().toLowerCase() !== sessEmail) acc = null;
  if (!acc && isValidEmail(sessEmail) && !String(sess.sub).startsWith('trial_')) {
    try {
      const crmLookup = await crm.portalLookup(sessEmail, '', getClientIp(req));
      if (crmLookup && crmLookup.ok && crmLookup.data?.ok) {
        const d = crmLookup.data;
        acc = upsertLocalAccount({
          email: sessEmail,
          plan: d.plan || 'annual',
          ramTamerAddon: true,
          status: d.status || 'active',
          ...(d.licenseKey || d.license_key ? { licenseKey: String(d.licenseKey || d.license_key) } : {})
        });
      }
    } catch {}
  }
  if (acc && evictExpiredTrialAccountIfNeeded(acc)) acc = null;
  return acc;
}
```

The helpers must not write to `acc` (no caching of Stripe ids). That keeps the P0-23 test's call accounting and the P1-1 grace logic unchanged.

**A2. Shared support-ticket submitter.** Insert immediately after the closing `}` of `async function requestSweeprCrm(pathAndQuery, ...) { ... }` (the function that ends with `return { ok: false, status: 502, data: { error: err?.message || 'crm_unreachable' } };\n  }\n}`):

```js
// Audit P1-3: shared by /api/support and the portal refund request. Sends the ticket to the CRM, or
// queues it in the support DLQ when the CRM is down. Returns { status, body } for sendJson.
async function submitSupportTicket(ticketPayload) {
  const crmRes = await requestSweeprCrm('/api/support/contact', {
    method: 'POST',
    body: ticketPayload
  });
  const fallbackTicketNo = 'DB-' + crypto.randomInt(100000, 999999);
  if (crmRes.ok) {
    return {
      status: 200,
      body: {
        ok: true,
        ticket_number: crmRes.data?.ticket_number || crmRes.data?.id || fallbackTicketNo,
        ...(crmRes.data && typeof crmRes.data === 'object' ? crmRes.data : {})
      }
    };
  }
  try {
    let existingQueue = [];
    if (fs.existsSync(SUPPORT_DLQ_FILE)) {
      try {
        const parsed = JSON.parse(fs.readFileSync(SUPPORT_DLQ_FILE, 'utf8'));
        if (Array.isArray(parsed)) existingQueue = parsed;
      } catch {}
    }
    existingQueue.push({
      ticket_number: fallbackTicketNo,
      queuedAt: new Date().toISOString(),
      crmStatus: crmRes.status || 0,
      payload: ticketPayload
    });
    fs.mkdirSync(path.dirname(SUPPORT_DLQ_FILE), { recursive: true });
    const tmpDlq = `${SUPPORT_DLQ_FILE}.tmp`;
    fs.writeFileSync(tmpDlq, JSON.stringify(existingQueue, null, 2), 'utf8');
    fs.renameSync(tmpDlq, SUPPORT_DLQ_FILE);
    return {
      status: 202,
      body: { ok: true, queued: true, ticket_number: fallbackTicketNo, message: 'Support request queued for delivery.' }
    };
  } catch {
    return {
      status: 503,
      body: {
        ok: false,
        error: 'support_unavailable',
        message: 'Support ticketing is temporarily unavailable. Please try again shortly.'
      }
    };
  }
}
```

Then in the `/api/support` route (`// API 4: Customer Support Ticket Submission -> Central CRM`), replace everything from `    const crmRes = await requestSweeprCrm('/api/support/contact', {` down to the end of the final `catch { return sendJson(res, 503, { ... 'Support ticketing is temporarily unavailable. Please try again shortly.' ... }, {}, req); }` block (the route's closing `  }` stays) with:

```js
    const ticketResult = await submitSupportTicket(ticketPayload);
    return sendJson(res, ticketResult.status, ticketResult.body, {}, req);
```

Behaviour of /api/support is byte-for-byte the same (same statuses and bodies).

**A3. TR-83 generic send-code reply.** In the `/api/portal-login` route, replace:

```js
    if (!crmOtpSent && (!isSignedUp || crmReachable)) {
      return sendJson(res, 404, {
        ok: false,
        otpSent: false,
        error: 'No account found for this email address. Please sign up first or check your email.'
      });
    }

    return sendJson(res, 200, { ok: true, otpSent: true });
```

with:

```js
    // TR-83: the same status and text whether or not this email has an account, so the form cannot
    // be used to find out who is a customer. otpSent here means "request accepted", not "mail sent".
    // Only a CRM outage differs, and that says nothing about the email.
    if (!crmOtpSent && !crmReachable) {
      return sendJson(res, 503, {
        ok: false,
        otpSent: false,
        error: 'I could not send a code just now. Please try again in a few minutes.'
      });
    }

    return sendJson(res, 200, {
      ok: true,
      otpSent: true,
      message: 'If this email has a paid plan, I have sent it a 6-digit code. Check your inbox and spam folder.'
    });
```

(Known email + CRM sent = 200 generic; unknown email + CRM 404 = 200 generic; CRM 5xx/unreachable = 503 for everyone. The old path "CRM unreachable but signed up = 200 with no code sent" now returns an honest 503.)

**A4. verify-otp returns the billing summary.** In the `/api/verify-otp` route, after the `const sessionToken = signSessionCookie(...)` statement and before `const isHttps = ...`, insert:

```js
    // Audit P1-3: plan, next charge date and amount, and refund eligibility, read from Stripe. Only for
    // the emailed-code sign-in, the same proof the card, refund, resume and switch actions need.
    const billing = /^\d{6}$/.test(code) && localAcc ? await buildPortalBillingSummary(localAcc) : null;
```

and in the 200 payload object change:

```js
      {
        ...verifiedData,
        devices_used: ...
```

to

```js
      {
        ...verifiedData,
        ...(billing ? { cancelAtPeriodEnd: billing.cancelAtPeriodEnd } : {}),
        billing,
        devices_used: ...
```

(Stripe is the billing source of truth, so its cancel_at_period_end wins over the CRM flag when we have it.)

**A5. billing-session: use the shared resolver and add the switch flow.** In `/api/portal/billing-session`:

(a) Replace the block from `    const sess = verifySessionCookie(req);` through `    if (acc && evictExpiredTrialAccountIfNeeded(acc)) acc = null;` (inclusive) with:

```js
    const acc = await resolveOtpSessionAccount(req);
```

Keep the three comment lines above it and the `if (!acc) { return sendJson(res, 401, ...emailCodeMessage...) }` below it unchanged.

(b) After the line `    const emailCodeMessage = 'To change your card, sign in with the code I email you.';` add:

```js
    const wantsSwitch = body.flow === 'switch_plan';
    const switchFailedMessage =
      'I could not open the plan page. Email support@sweeprdeepblock.com and I will switch your plan for you.';
```

and change the two 401 responses in this route to use `wantsSwitch ? 'To switch plan, sign in with the code I email you.' : emailCodeMessage` as the message (error code stays `email_code_required`).

(c) Immediately after the `const customerOf = (obj) => { ... };` definition, insert the switch branch:

```js
    // Audit P1-3: 'Switch plan' opens Stripe's own plan-change page, so Stripe changes the price and
    // prorates. /api/portal/switch-plan is not used here: it changes the plan locally without billing.
    if (wantsSwitch) {
      let switchSub = null;
      try {
        switchSub = await findPortalStripeSubscription(acc);
      } catch (err) {
        console.error('[portal/billing-session] Stripe plan lookup failed:', err?.status || '', err?.code || err?.message || 'unknown');
      }
      const switchCustomer = switchSub ? customerOf(switchSub) : '';
      if (
        !switchSub ||
        !switchCustomer ||
        String(switchSub.status || '') !== 'active' ||
        switchSub.cancel_at_period_end ||
        portalPlanFromStripeSub(switchSub, acc.plan) === 'suite_annual'
      ) {
        return sendJson(res, 404, { ok: false, error: 'switch_unavailable', message: switchFailedMessage }, {}, req);
      }
      let switchSession = null;
      try {
        switchSession = await stripeRequest('POST', 'billing_portal/sessions', {
          customer: switchCustomer,
          return_url: `${resolveTrustedOrigin(req)}/login`,
          flow_data: {
            type: 'subscription_update',
            subscription_update: { subscription: switchSub.id },
            after_completion: { type: 'redirect', redirect: { return_url: `${resolveTrustedOrigin(req)}/login?switched=1` } }
          }
        });
      } catch (err) {
        console.error('[portal/billing-session] Stripe plan switch session failed:', err?.status || '', err?.code || err?.message || 'unknown');
      }
      const switchUrl = String(switchSession?.url || '');
      if (!/^https:\/\/[^\s]+$/.test(switchUrl)) {
        return sendJson(res, 502, { ok: false, error: 'switch_session_failed', message: switchFailedMessage }, {}, req);
      }
      return sendJson(res, 200, { ok: true, url: switchUrl }, {}, req);
    }
```

The default flow (no `flow` or any other value) is unchanged: `payment_method_update`.

**A6. New route `/api/portal/refund-request`.** Insert directly after the closing `}` of the `/api/portal/billing-session` route and before the comment `// Automation A4 + Phase 3 Step 3.3: ...`:

```js
  // Audit P1-3: 'Request refund' opens a billing ticket with the order ID. Only for an emailed-code
  // session and a paid order under 14 days old. The refund itself stays my decision, made by hand.
  if (req.method === 'POST' && pathname === '/api/portal/refund-request') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_refund_request', 5, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const refundFailedMessage =
      'I could not send your request. Email support@sweeprdeepblock.com with your order number and I will help.';
    const acc = await resolveOtpSessionAccount(req);
    if (!acc) {
      return sendJson(
        res,
        401,
        { ok: false, error: 'email_code_required', message: 'To ask for a refund, sign in with the code I email you.' },
        {},
        req
      );
    }
    const accEmail = String(acc.email || '').trim().toLowerCase();
    if (!checkRateLimit(req, `portal_refund_email:${accEmail}`, 3, 86400000, false)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded', message: refundFailedMessage }, {}, req);
    }
    const summary = await buildPortalBillingSummary(acc);
    const order = summary?.latestOrder || null;
    if (!order || !order.invoiceId) {
      return sendJson(res, 404, { ok: false, error: 'no_recent_order', message: refundFailedMessage }, {}, req);
    }
    if (!summary.refundEligible) {
      return sendJson(
        res,
        403,
        {
          ok: false,
          error: 'refund_window_closed',
          message: 'This order is more than 14 days old, so I cannot refund it from here. Email support@sweeprdeepblock.com if something went wrong.'
        },
        {},
        req
      );
    }
    const requested = Array.isArray(acc.refundRequestedInvoiceIds) ? acc.refundRequestedInvoiceIds : [];
    if (requested.includes(order.invoiceId)) {
      return sendJson(res, 200, { ok: true, alreadyRequested: true, orderId: order.id }, {}, req);
    }
    const ticketResult = await submitSupportTicket({
      project_id: 'deepblock',
      email: accEmail,
      name: typeof acc.name === 'string' ? acc.name.slice(0, 120) : '',
      subject: `Refund request: order ${order.id}`.slice(0, 200),
      message: [
        'Refund request from the customer portal (/login).',
        `Order: ${order.id}`,
        `Stripe invoice: ${order.invoiceId}`,
        `Paid: ${order.amountFormatted || 'amount not shown'} on ${new Date(order.paidAt * 1000).toISOString().slice(0, 10)}`,
        `Plan: ${summary.planLabel}`,
        `Account: ${acc.crm_account_id || acc.id || 'unknown'}`
      ].join('\n'),
      category: 'billing',
      os: 'web_portal'
    });
    if (!ticketResult.body || ticketResult.body.ok !== true) {
      return sendJson(res, 503, { ok: false, error: 'refund_request_failed', message: refundFailedMessage }, {}, req);
    }
    acc.refundRequestedInvoiceIds = [...requested, order.invoiceId].slice(-20);
    return sendJson(
      res,
      200,
      { ok: true, orderId: order.id, ticket_number: ticketResult.body.ticket_number || null },
      {},
      req
    );
  }
```

**A7. New route `/api/portal/resume`.** Insert directly after the A6 route:

```js
  // Audit P1-3: 'Resume auto-renew' undoes a scheduled cancel. Turning billing back on needs an
  // emailed-code session (a shared licence key is not enough), and only Stripe's answer counts.
  if (req.method === 'POST' && pathname === '/api/portal/resume') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_resume', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    const resumeFailedMessage =
      'I could not turn renewal back on. Email support@sweeprdeepblock.com and I will do it for you.';
    const acc = await resolveOtpSessionAccount(req);
    if (!acc) {
      return sendJson(
        res,
        401,
        { ok: false, error: 'email_code_required', message: 'To turn renewal back on, sign in with the code I email you.' },
        {},
        req
      );
    }
    if (!STRIPE_SECRET_KEY) {
      return sendJson(res, 503, { ok: false, error: 'billing_unavailable', message: resumeFailedMessage }, {}, req);
    }
    let sub = null;
    try {
      sub = await findPortalStripeSubscription(acc);
    } catch (err) {
      console.error('[portal/resume] Stripe lookup failed:', err?.status || '', err?.code || err?.message || 'unknown');
    }
    if (!sub || !['active', 'trialing', 'past_due'].includes(String(sub.status || ''))) {
      return sendJson(res, 404, { ok: false, error: 'resume_unavailable', message: resumeFailedMessage }, {}, req);
    }
    if (sub.cancel_at_period_end) {
      let updated = null;
      try {
        updated = await stripeRequest('POST', `subscriptions/${encodeURIComponent(sub.id)}`, {
          cancel_at_period_end: 'false'
        });
      } catch (err) {
        console.error('[portal/resume] Stripe resume failed:', err?.status || '', err?.code || err?.message || 'unknown');
      }
      if (!updated || updated.cancel_at_period_end !== false) {
        return sendJson(res, 502, { ok: false, error: 'stripe_resume_failed', message: resumeFailedMessage }, {}, req);
      }
    }
    acc.cancelAtPeriodEnd = false;
    // The customer.subscription.updated webhook reports 'cancellation_reactivated'; this sync only
    // clears a CRM-side cancel flag and never creates an invoice.
    syncSubscriptionWithSweeprCrm(acc, { skipInvoice: true, notes: 'Renewal resumed in the customer portal' }).catch(() => {});
    const billing = await buildPortalBillingSummary(acc);
    return sendJson(res, 200, { ok: true, cancelAtPeriodEnd: false, billing }, {}, req);
  }
```

Do NOT change: `/api/portal/switch-plan`, `/api/portal/cancel` (P0-3), the Stripe webhook, `/api/portal/lookup`, `/api/portal/devices/remove`, rate-limit buckets of existing routes.

### B. `website/login.html` (HTML: 6 edits; script: 12 edits)

Use only Tailwind classes that already exist in `website/sweepr-tailwind.min.css`. Every class below was checked present (including `min-h-[44px]`, `text-[11px]`, `flex-wrap`, `justify-end`, `mt-1`, `underline`, `hover:bg-gray-50`, `hover:bg-red-100`, `p-3.5`, `space-y-1.5`).

**B1. Email input (line ~162).** Add `autocomplete="email"`:
`<input type="email" id="email" autocomplete="email" required placeholder="you@example.com" class="...unchanged...">`

**B2. haveCodeBtn (lines ~164-166).** Text becomes `I already have a code` (login-AT3 final), and add `min-h-[44px]` to its class list (fixes the 16px tap target from responsive/mobile while here):
```html
            <button type="button" id="haveCodeBtn" class="min-h-[44px] text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer">
              I already have a code
            </button>
```

**B3. OTP helper text (lines ~175-177).** Replace
`Enter the 6-digit login code for <strong id="targetEmail" ...></strong>.`
with
`Enter the 6-digit code for <strong id="targetEmail" class="text-gray-800 font-semibold"></strong>.`

**B4. OTP input (line ~178).** Add `autocomplete="one-time-code"` (keep id `otp`, `inputmode`, `pattern`, `maxlength`).

**B5. Resend button + trial link (lines ~180-184).** Button text `Didn't receive it? Resend code` becomes `Send me a new code`. Directly after that `</div>` (still inside `#otpSection`) add:
```html
          <p class="mt-1 text-xs text-gray-500 text-center">No account? <a href="/download?install=1" class="font-semibold text-emerald-700 underline">Start a free trial</a></p>
```

**B6. Portal block: plan summary, new buttons, refund status (lines ~229-237).** Replace the block

```html
        <div class="flex flex-col gap-2.5 pt-2">
          <a href="/download?install=1" ...>Install Browser Extension</a>
          <button type="button" id="updateCardBtn" ...>Update card</button>
          <button type="button" onclick="cancelInOneClick()" id="cancelBtn" ...>
            1-Click Cancel Auto-Renewal
          </button>
        </div>
        <div id="billingStatus" role="status" aria-live="polite"></div>
        <div id="cancelStatus" role="status" aria-live="polite"></div>
```

with (Install link and Update card button kept byte-identical; Cancel button keeps every attribute and class, only its text changes):

```html
        <div id="planSummary" class="hidden rounded-2xl border border-gray-200 bg-white p-3.5 space-y-1.5">
          <p id="planSummaryLine" class="text-sm font-bold text-gray-900"></p>
          <p id="planSummaryNote" class="hidden text-xs text-gray-500"></p>
          <p id="refundOrderLine" class="hidden text-xs text-gray-500"></p>
        </div>

        <div class="flex flex-col gap-2.5 pt-2">
          <a href="/download?install=1" class="btn btn-go w-full justify-center text-xs font-bold">Install Browser Extension</a>
          <button type="button" id="updateCardBtn" class="btn bg-white hover:bg-gray-50 text-slate-700 border-slate-200 text-xs font-bold w-full justify-center transition-colors">Update card</button>
          <button type="button" id="switchPlanBtn" class="hidden btn bg-white hover:bg-gray-50 text-slate-700 border-slate-200 text-xs font-bold w-full justify-center transition-colors">Switch plan</button>
          <button type="button" id="refundBtn" class="hidden btn bg-white hover:bg-gray-50 text-slate-700 border-slate-200 text-xs font-bold w-full justify-center transition-colors">Request refund</button>
          <button type="button" onclick="cancelInOneClick()" id="cancelBtn" class="...unchanged...">
            Cancel renewal
          </button>
          <button type="button" id="resumeBtn" class="hidden btn bg-white hover:bg-gray-50 text-slate-700 border-slate-200 text-xs font-bold w-full justify-center transition-colors">Resume auto-renew</button>
        </div>
        <div id="billingStatus" role="status" aria-live="polite"></div>
        <div id="refundStatus" role="status" aria-live="polite"></div>
        <div id="cancelStatus" role="status" aria-live="polite"></div>
```

**B7. Script: new state, labels and date helper.** Right after `const resEl = document.getElementById('portalResult');` add:

```js
    const PLAN_LABELS = { monthly: 'Monthly plan', six_month: '6-month plan', annual: 'Annual plan', suite_annual: 'Complete Suite plan' };
    const CANCEL_LABEL = 'Cancel renewal';
    let portalBilling = null;
    let portalPlanKey = '';

    function formatPortalDate(sec) {
      const n = Number(sec);
      if (!Number.isFinite(n) || n <= 0) return '';
      return new Date(n * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    }

    function setStatusBadge(kind) {
      const badge = document.getElementById('subStatusBadge');
      if (!badge) return;
      if (kind === 'cancelled') {
        badge.textContent = 'Renewal off';
        badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800';
      } else if (kind === 'past_due') {
        badge.textContent = 'Payment failed';
        badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-red-700';
      } else {
        badge.textContent = 'Pro active';
        badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800';
      }
    }

    function renderPlanSummary(billing, cancelled) {
      portalBilling = billing && typeof billing === 'object' ? billing : null;
      const box = document.getElementById('planSummary');
      const line = document.getElementById('planSummaryLine');
      const note = document.getElementById('planSummaryNote');
      const orderLine = document.getElementById('refundOrderLine');
      const switchBtn = document.getElementById('switchPlanBtn');
      const refundBtn = document.getElementById('refundBtn');
      const resumeBtn = document.getElementById('resumeBtn');
      if (!box || !line || !note || !orderLine) return;
      const b = portalBilling;
      const label = (b && b.planLabel) || PLAN_LABELS[portalPlanKey] || 'Pro plan';
      const dateText = b ? formatPortalDate(b.currentPeriodEnd) : '';
      const failed = Boolean(b && (b.status === 'past_due' || b.status === 'unpaid'));
      note.textContent = '';
      if (cancelled) {
        line.textContent = label + '. Renewal off. Pro stays on until ' + (dateText || 'your paid period ends') + '.';
      } else if (failed || !dateText) {
        line.textContent = label;
      } else {
        line.textContent = b.nextAmountFormatted
          ? label + ' · renews at ' + b.nextAmountFormatted + ' on ' + dateText
          : label + ' · renews on ' + dateText;
        note.textContent = 'Cancel before then and you will not be charged again. You keep Pro until ' + dateText + '.';
      }
      note.classList.toggle('hidden', !note.textContent);
      box.classList.remove('hidden');

      const order = b && b.refundEligible && b.latestOrder ? b.latestOrder : null;
      if (order) {
        const until = formatPortalDate(b.refundUntil);
        orderLine.textContent =
          'Order ' + order.id + ': ' + (order.amountFormatted || 'paid') + ' on ' + formatPortalDate(order.paidAt) + '.' +
          (until ? ' You can ask for a refund until ' + until + '.' : '');
      } else {
        orderLine.textContent = '';
      }
      orderLine.classList.toggle('hidden', !order);
      if (refundBtn) refundBtn.classList.toggle('hidden', !order);
      if (switchBtn) switchBtn.classList.toggle('hidden', !(b && b.canSwitchPlan && !cancelled));
      if (resumeBtn) resumeBtn.classList.toggle('hidden', !(b && cancelled));
    }
```

**B8. Resend cooldown labels.** In `updateResendText()` change the text to `'Send me a new code in ' + cooldownSeconds + 's'`. In `startCooldown()` and in `showOtpStep()` (else branch) change `"Didn't receive it? Resend code"` to `'Send me a new code'`. In the resend click handler's two failure branches also change `"Didn't receive it? Resend code"` to `'Send me a new code'`.

**B9. `renderSubscriptionResult(data, email, code)`.** Replace the whole block from `const badge = document.getElementById('subStatusBadge');` through the closing `}` of the `if / else if / else` badge chain with:

```js
      const cancelBtn = document.getElementById('cancelBtn');
      const cancelStatusEl = document.getElementById('cancelStatus');
      if (cancelStatusEl) cancelStatusEl.textContent = '';
      const refundStatusEl = document.getElementById('refundStatus');
      if (refundStatusEl) refundStatusEl.textContent = '';
      showBillingStatus(null);
      resetUpdateCardBtn();
      portalPlanKey = String(data.plan || '').toLowerCase();
      const cancelled = Boolean(data.cancelAtPeriodEnd);
      if (cancelled) {
        setStatusBadge('cancelled');
        cancelBtn.textContent = 'Renewal cancelled';
        cancelBtn.disabled = true;
      } else if (['past_due', 'unpaid'].includes(String(data.status || '').toLowerCase())) {
        setStatusBadge('past_due');
        cancelBtn.textContent = CANCEL_LABEL;
        cancelBtn.disabled = false;
        showBillingStatus('past_due');
      } else {
        setStatusBadge('active');
        cancelBtn.textContent = CANCEL_LABEL;
        cancelBtn.disabled = false;
      }
      renderPlanSummary(data.billing, cancelled);
```

(Keep `resEl.classList.remove('hidden');` and the `renderPortalDevices(... data.devices_max || 5)` call after it unchanged; tier-5 test T5-01.3 requires `devices_max || 5`.)

**B10. Device Remove confirm and failure text.** In `renderPortalDevices`, replace from `const rmBtn = document.createElement('button');` through `row.appendChild(rmBtn);` with:

```js
        const actions = document.createElement('div');
        actions.className = 'flex flex-wrap items-center justify-end gap-1.5';
        const btnClass = 'px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[11px] font-bold cursor-pointer';
        const rmBtn = document.createElement('button');
        rmBtn.type = 'button';
        rmBtn.className = btnClass;
        rmBtn.textContent = 'Remove';
        const confirmText = document.createElement('span');
        confirmText.className = 'hidden text-[11px] text-gray-700';
        confirmText.textContent = 'Remove this device? It will stop blocking.';
        const yesBtn = document.createElement('button');
        yesBtn.type = 'button';
        yesBtn.className = 'hidden ' + btnClass;
        yesBtn.textContent = 'Remove';
        const keepBtn = document.createElement('button');
        keepBtn.type = 'button';
        keepBtn.className = 'hidden px-2.5 py-1 rounded-lg bg-white hover:bg-gray-50 text-slate-700 border border-gray-200 text-[11px] font-bold cursor-pointer';
        keepBtn.textContent = 'Keep';
        const errText = document.createElement('span');
        errText.className = 'hidden text-[11px] text-red-700';
        errText.setAttribute('role', 'status');
        const showConfirm = (on) => {
          rmBtn.classList.toggle('hidden', on);
          confirmText.classList.toggle('hidden', !on);
          yesBtn.classList.toggle('hidden', !on);
          keepBtn.classList.toggle('hidden', !on);
        };
        rmBtn.addEventListener('click', () => {
          errText.classList.add('hidden');
          showConfirm(true);
          yesBtn.focus();
        });
        keepBtn.addEventListener('click', () => {
          showConfirm(false);
          rmBtn.focus();
        });
        yesBtn.addEventListener('click', async () => {
          yesBtn.disabled = true;
          keepBtn.disabled = true;
          yesBtn.textContent = 'Removing...';
          let removed = false;
          try {
            const r = await fetch('/api/portal/devices/remove', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                device_id: d.device_id,
                email: currentLookupValue,
                key: currentKeyValue
              })
            });
            const resData = await r.json().catch(() => ({}));
            if (r.ok && resData.ok) {
              removed = true;
              renderPortalDevices(resData.devices || [], resData.devices_used || 0, resData.devices_max || 5);
            }
          } catch {}
          if (!removed) {
            yesBtn.disabled = false;
            keepBtn.disabled = false;
            yesBtn.textContent = 'Remove';
            showConfirm(false);
            errText.textContent = 'Could not remove it. Try again.';
            errText.classList.remove('hidden');
          }
        });
        actions.appendChild(errText);
        actions.appendChild(rmBtn);
        actions.appendChild(confirmText);
        actions.appendChild(yesBtn);
        actions.appendChild(keepBtn);
        row.appendChild(info);
        row.appendChild(actions);
```

(The existing `row.appendChild(info);` line before `row.appendChild(rmBtn);` is part of the replaced range; make sure `info` is appended exactly once. The `listEl.appendChild(row);` after it stays.)

**B11. `requestOtpForSignedUpEmail` (TR-83 generic reply).** Keep the function name. Change `loginBtnText.textContent = 'Checking account...';` to `'Sending code...'`. Replace the success branch and error fallback:

```js
        if (res.ok && data.otpSent) {
          showOtpStep(email, withCooldown);
          showMessage(data.message || 'If this email has a paid plan, I have sent it a 6-digit code. Check your inbox and spam folder.', 'success');
          return true;
        } else {
          showMessage(data.error || 'I could not send a code. Please try again.', 'error');
```

(rest of the function unchanged; the catch keeps 'Network error. Please try again.').

**B12. haveCodeBtn handler (TR-83: no network call).** Replace the handler body with:

```js
    haveCodeBtn.addEventListener('click', () => {
      const email = emailInput.value.trim();
      if (!email || !email.includes('@')) {
        showMessage("Enter your email first, then tap 'I already have a code'.", 'error');
        emailInput.focus();
        return;
      }
      showMessage('', false);
      showOtpStep(email, false);
    });
```

(`showOtpStep(email, false)` leaves "Send me a new code" enabled and visible.)

**B13. Auto-submit on the 6th digit.** Replace the otp `input` listener with:

```js
    otpInput.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9]/g, '').slice(0, 6);
      if (awaitingOtp && e.target.value.length === 6 && !loginBtn.disabled) {
        if (typeof loginForm.requestSubmit === 'function') loginForm.requestSubmit();
        else loginBtn.click();
      }
    });
```

**B14. Resend success message.** Replace `showMessage('A fresh 6-digit login code has been sent! Please check your inbox and spam folder.', 'success');` with `showMessage(data.message || 'If this email has a paid plan, I have sent it a new code. Check your inbox and spam folder.', 'success');`

**B15. Verify success and the ?switched=1 return.** Replace `showMessage('Signed in! Your active subscription details are shown below.', 'success');` with `showMessage('You are signed in.', 'success');` (login-AT6). After the `if (openCardPageAfterSignIn) { ... }` block near the `update_card` comment, add:

```js
    // Audit P1-3: Stripe's plan-change page sends people back to /login?switched=1 when the change is done.
    if (new URLSearchParams(window.location.search).get('switched') === '1') {
      showMessage('Your plan change is done. Sign in to see your new plan and renewal date.', 'success');
    }
```

**B16. Cancel: labels, badge, summary, resume; plus resume, switch and refund functions.** Replace `showCancelStatus` and `cancelInOneClick` with the versions below, and add `resumeAutoRenew`, `openSwitchPlan`, `requestRefund`, `showRefundStatus`:

```js
    function supportLink(subject) {
      const link = document.createElement('a');
      link.href = 'mailto:support@sweeprdeepblock.com?subject=' + encodeURIComponent(subject);
      link.className = 'underline';
      link.textContent = 'support@sweeprdeepblock.com';
      return link;
    }

    function showCancelStatus(type, periodEndSec, status, errorCode) {
      // #cancelStatus is an always-rendered, empty role="status" region, so
      // screen readers have it registered before text is inserted into it.
      const region = document.getElementById('cancelStatus');
      if (!region) return;
      region.textContent = '';
      const box = document.createElement('p');
      box.className = 'mt-2.5 text-xs font-semibold p-3 rounded-xl border';
      const dateText = formatPortalDate(periodEndSec);
      if (type === 'success') {
        box.classList.add('bg-emerald-50', 'text-emerald-800', 'border-emerald-200');
        const endText = dateText || (status === 'trialing' ? 'your free trial ends' : 'your paid period ends');
        box.textContent = 'Auto-renew is off. You keep Pro until ' + endText + '.';
      } else if (type === 'resumed') {
        box.classList.add('bg-emerald-50', 'text-emerald-800', 'border-emerald-200');
        box.textContent = dateText ? 'Auto-renew is back on. Your plan renews on ' + dateText + '.' : 'Auto-renew is back on.';
      } else if (type === 'resume_error') {
        box.classList.add('bg-red-50', 'text-red-700', 'border-red-200');
        if (errorCode === 'email_code_required') {
          box.textContent = 'To turn renewal back on, sign in with the code I email you.';
        } else {
          box.appendChild(document.createTextNode('I could not turn renewal back on. Email '));
          box.appendChild(supportLink('Please turn my renewal back on'));
          box.appendChild(document.createTextNode(' and I will do it for you.'));
        }
      } else {
        box.classList.add('bg-red-50', 'text-red-700', 'border-red-200');
        box.appendChild(document.createTextNode('Cancel did not go through. Email '));
        box.appendChild(supportLink('Please cancel my renewal'));
        box.appendChild(document.createTextNode(' and I will cancel it for you by hand.'));
      }
      region.appendChild(box);
    }

    async function cancelInOneClick() {
      if (!currentLookupValue) return;
      const cancelBtn = document.getElementById('cancelBtn');
      cancelBtn.textContent = 'Cancelling...';
      cancelBtn.disabled = true;
      try {
        const resp = await fetch('/api/portal/cancel', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lookup: currentLookupValue, key: currentKeyValue })
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.ok && data.cancelAtPeriodEnd) {
          setStatusBadge('cancelled');
          cancelBtn.textContent = 'Renewal cancelled';
          const periodEnd = data.currentPeriodEnd || (portalBilling && portalBilling.currentPeriodEnd);
          renderPlanSummary(
            portalBilling ? Object.assign({}, portalBilling, { cancelAtPeriodEnd: true, currentPeriodEnd: periodEnd || portalBilling.currentPeriodEnd }) : null,
            true
          );
          showCancelStatus('success', periodEnd, data.status);
        } else {
          cancelBtn.textContent = CANCEL_LABEL;
          cancelBtn.disabled = false;
          showCancelStatus('error');
        }
      } catch (e) {
        cancelBtn.textContent = CANCEL_LABEL;
        cancelBtn.disabled = false;
        showCancelStatus('error');
      }
    }

    async function resumeAutoRenew() {
      const btn = document.getElementById('resumeBtn');
      if (!btn) return;
      btn.textContent = 'Turning renewal on...';
      btn.disabled = true;
      try {
        const resp = await fetch('/api/portal/resume', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({})
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.ok && data.cancelAtPeriodEnd === false) {
          const cancelBtn = document.getElementById('cancelBtn');
          cancelBtn.textContent = CANCEL_LABEL;
          cancelBtn.disabled = false;
          setStatusBadge('active');
          const nextBilling = data.billing || (portalBilling ? Object.assign({}, portalBilling, { cancelAtPeriodEnd: false }) : null);
          renderPlanSummary(nextBilling, false);
          showCancelStatus('resumed', nextBilling && nextBilling.currentPeriodEnd);
        } else {
          showCancelStatus('resume_error', null, null, data.error);
        }
      } catch (e) {
        showCancelStatus('resume_error');
      }
      btn.textContent = 'Resume auto-renew';
      btn.disabled = false;
    }

    function showRefundStatus(type, serverMessage) {
      // #refundStatus is an always-rendered, empty role="status" region (same pattern as #cancelStatus).
      const region = document.getElementById('refundStatus');
      if (!region) return;
      region.textContent = '';
      if (!type) return;
      const box = document.createElement('p');
      box.className = 'mt-2.5 text-xs font-semibold p-3 rounded-xl border';
      if (type === 'success') {
        box.classList.add('bg-emerald-50', 'text-emerald-800', 'border-emerald-200');
        box.textContent = 'Refund requested. I will reply within 1 working day.';
      } else {
        box.classList.add('bg-red-50', 'text-red-700', 'border-red-200');
        if (typeof serverMessage === 'string' && serverMessage) {
          box.textContent = serverMessage;
        } else {
          const orderId = portalBilling && portalBilling.latestOrder ? portalBilling.latestOrder.id : '';
          box.appendChild(document.createTextNode('I could not send your request. Email '));
          box.appendChild(supportLink('Refund request' + (orderId ? ': order ' + orderId : '')));
          box.appendChild(document.createTextNode(' with your order number and I will help.'));
        }
      }
      region.appendChild(box);
    }

    async function requestRefund() {
      const btn = document.getElementById('refundBtn');
      if (!btn) return;
      btn.textContent = 'Sending...';
      btn.disabled = true;
      showRefundStatus(null);
      try {
        const resp = await fetch('/api/portal/refund-request', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({})
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.ok) {
          btn.textContent = 'Refund requested';
          showRefundStatus('success');
          return;
        }
        showRefundStatus('error', data.message);
      } catch (e) {
        showRefundStatus('error');
      }
      btn.textContent = 'Request refund';
      btn.disabled = false;
    }

    async function openSwitchPlan() {
      const btn = document.getElementById('switchPlanBtn');
      if (!btn) return;
      btn.textContent = 'Opening...';
      btn.disabled = true;
      showBillingStatus(null);
      try {
        const resp = await fetch('/api/portal/billing-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ flow: 'switch_plan' })
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.ok && typeof data.url === 'string' && data.url.startsWith('https://')) {
          window.location.assign(data.url);
          return;
        }
        showBillingStatus(resp.status === 401 || data.error === 'email_code_required' ? 'code_switch' : 'switch_error');
      } catch (e) {
        showBillingStatus('switch_error');
      }
      btn.textContent = 'Switch plan';
      btn.disabled = false;
    }
```

In `showBillingStatus(type)` add two branches before the final `else` (the generic card error). The existing `link` element stays for the card branches:

```js
      } else if (type === 'code_switch') {
        box.appendChild(document.createTextNode('To switch plan, sign in with the code I email you.'));
      } else if (type === 'switch_error') {
        box.appendChild(document.createTextNode('I could not open the plan page. Email '));
        box.appendChild(supportLink('Please switch my plan'));
        box.appendChild(document.createTextNode(' and I will switch your plan for you.'));
```

At the bottom, next to `document.getElementById('updateCardBtn')?.addEventListener('click', openBillingPortal);` add:

```js
    document.getElementById('switchPlanBtn')?.addEventListener('click', openSwitchPlan);
    document.getElementById('refundBtn')?.addEventListener('click', requestRefund);
    document.getElementById('resumeBtn')?.addEventListener('click', resumeAutoRenew);
```

and in the `pageshow` handler also reset the switch button: `const sw = document.getElementById('switchPlanBtn'); if (sw) { sw.textContent = 'Switch plan'; sw.disabled = false; }`.

`supportLink` is a function declaration, so it is hoisted and usable from `showBillingStatus`.

### C. New test `tests/p1-3-portal-billing.test.mjs`

Copy the harness from `tests/p0-23-billing-session.test.mjs`: free ports, mock CRM, mock Stripe, `spawn(server.js)` with `STRIPE_API_BASE`, `SWEEPR_CRM_URL`, `SESSION_SECRET` and a temp `DATA_DIR`. Use the same `postJson`, `sessionCookieFrom` and `decodeSessionPayload` helpers. Use a fresh `x-forwarded-for` per test only if rate limits bite; `TRUST_PROXY` is off, so stay under 10 portal-login calls per minute in total.

Fixtures: `PAID_EMAIL='paid-user@example.com'`, `PAID_KEY='SWEEPR-DB-PAID-2026-CCCC'`, `PAID_OTP='615204'`; `OLD_EMAIL='old-order@example.com'`, `OLD_KEY='SWEEPR-DB-OLDO-2026-DDDD'`, `OLD_OTP='730118'`.

Mock CRM:
- `/v1/account/send-otp`: email PAID_EMAIL gives 200 `{ok:true, otpSent:true}`; any other email gives 404 `{ok:false, error:'not_found'}`.
- `/v1/account/verify-otp`: PAID_EMAIL+PAID_OTP and OLD_EMAIL+OLD_OTP give 200 `{ok:true, status:'active', active:true, plan:'annual', licenseKey:<key>}`; PAID_EMAIL+PAID_KEY also gives 200 (key login); anything else gives 401.
- `/v1/license/portal-lookup` and other verify paths give 404.
- `/api/support/contact` records the body and returns 200 `{ok:true, ticket_number:'T-100'}`.
- Default: 200 `{ok:true}`.

Mock Stripe (record every call):
- `GET /v1/subscriptions/search`: for PAID_KEY return `[{id:'sub_paid', status:'active', customer:'cus_PAID', metadata:{license_key:PAID_KEY, email:PAID_EMAIL}}]`; for OLD_KEY return `[{id:'sub_old', status:'active', customer:'cus_OLD', metadata:{license_key:OLD_KEY, email:OLD_EMAIL}}]`.
- `GET /v1/subscriptions/sub_paid`: `{id:'sub_paid', status:'active', customer:'cus_PAID', currency:'gbp', cancel_at_period_end:<state>, current_period_end: NOW+30d, metadata:{plan:'annual', license_key:PAID_KEY, email:PAID_EMAIL}, items:{data:[{price:{unit_amount:2999, recurring:{interval:'year', interval_count:1}}, quantity:1}]}, latest_invoice:{id:'in_paid', number:'ABCD-0001', status:'paid', amount_paid:2999, currency:'gbp', status_transitions:{paid_at: NOW-3d}}}`. `<state>` is a mutable variable, starts `false`.
- `GET /v1/subscriptions/sub_old`: same shape with plan monthly (`recurring:{interval:'month'}`, unit_amount 499), latest invoice `in_old` paid NOW-20d.
- `GET /v1/invoices/upcoming?subscription=sub_paid`: `{amount_due:2999, currency:'gbp'}`. For sub_old: 404 (exercises the no-discount unit-price fallback, giving £4.99).
- `POST /v1/subscriptions/sub_paid`: parse the form body; if `cancel_at_period_end=false`, set `<state>=false` and return the sub with `cancel_at_period_end:false`.
- `POST /v1/billing_portal/sessions`: `{id:'bps_p13', url:'https://billing.stripe.com/p/session/test_p13'}`.

Tests:
1. **TR-83 generic reply**: `/api/portal-login` for PAID_EMAIL and for `nobody@example.com`. Both give status 200 and deep-equal JSON bodies, and `body.message` matches /If this email has a paid plan/.
2. **Billing summary on OTP sign-in**: verify-otp PAID_EMAIL+PAID_OTP gives 200. `billing.planLabel === 'Annual plan'`, `billing.nextAmountFormatted === '£29.99'`, `billing.currentPeriodEnd` equals the mock value, `billing.cancelAtPeriodEnd === false`, `billing.refundEligible === true`, `billing.latestOrder.id === 'ABCD-0001'`, `billing.canSwitchPlan === true`. The session cookie has `amr === 'otp'`.
3. **No billing on key sign-in**: verify-otp PAID_EMAIL+PAID_KEY gives `billing === null`, and no Stripe call is made during that request (compare stripeCalls length).
4. **Fallback amount**: verify-otp OLD_EMAIL+OLD_OTP gives `planLabel 'Monthly plan'`, `nextAmountFormatted '£4.99'`, `refundEligible false`.
5. **Refund request**: with no cookie it gives 401 `email_code_required`. With the PAID OTP cookie it gives 200 `{ok:true, orderId:'ABCD-0001'}`; the CRM got one `/api/support/contact` body with `category 'billing'`, a subject containing 'ABCD-0001', and a message containing 'in_paid'. A second call gives 200 `alreadyRequested:true` and no new CRM ticket. With the OLD OTP cookie it gives 403 `refund_window_closed`.
6. **Resume**: with no cookie it gives 401. A key-login cookie (no amr) gives 401. Set mock `<state>=true`; with the PAID OTP cookie it gives 200 `{ok:true, cancelAtPeriodEnd:false}`, Stripe got `POST /v1/subscriptions/sub_paid` with body `cancel_at_period_end=false`, and `billing.cancelAtPeriodEnd === false`.
7. **Switch plan**: with the PAID OTP cookie, `/api/portal/billing-session` `{flow:'switch_plan'}` gives 200 with the url. The Stripe POST body has `flow_data[type]=subscription_update`, `flow_data[subscription_update][subscription]=sub_paid`, `customer=cus_PAID`, and `flow_data[after_completion][redirect][return_url]=${baseUrl}/login?switched=1`. A plain `{}` call still sends `flow_data[type]=payment_method_update` (regression).
8. **login.html static**: read the file and assert: `autocomplete="email"` and `autocomplete="one-time-code"` are present; ids `email` and `otp` are unchanged. The `haveCodeBtn` click handler body (slice from `haveCodeBtn.addEventListener` to the next `});`) does not contain `requestOtpForSignedUpEmail` or `fetch(`. The page contains `Send me a new code`, `No account?`, `href="/download?install=1"`, `Remove this device? It will stop blocking.`, `Refund requested. I will reply within 1 working day.`, `Resume auto-renew`, `Switch plan` and `devices_max || 5`. It does not contain `1-Click Cancel Auto-Renewal`, `No account found for this email` or `—` inside the `<main>` block.
9. **/api/support unchanged**: POST `/api/support` `{email:'a@example.com', subject:'x', message:'y'}` gives 200 `{ok:true, ticket_number:'T-100'}`.

## Guardrails to honour (quoted)

- TR-83 (cited by this action): "Ship autocomplete=\"email\" and autocomplete=\"one-time-code\" now, keeping field names email and code. 'Already have a code' must show the code field without calling requestOtpForSignedUpEmail (login.html:553-561), with a visible 'Send me a new code' link kept for bounced mail. The generic reply (server.js:6491-6498) must return the same status and text for known and unknown emails and add 'No account? Start a free trial' as a link. Verify by a manual OTP run for an existing and a non-existent email before deploy." → field ids `email`/`otp` and API keys `email`/`code` unchanged; the manual OTP run is an owner step.
- TR-104: "Keep the facts '14-day refund' and '1-click cancel at /login' word for word. Do not publish 'Refund sent in 1 working day' unless 30 days of Stripe refund records show it is met" → cancel stays one click (no confirm step); refund copy promises a reply, not a sent refund.
- ROLES rule 5: funnel params kept (`/download?install=1` is the existing install param). No analytics event names change (login.html fires none beyond gtag config).
- Canonical facts: 14-day refund, 5 devices, 1-click cancel at /login, £29.99/yr etc. No price is hardcoded in login.html; all amounts come from Stripe.
- House style: plain UK English, first person ("I will reply"), no em-dashes in new copy, no hype words.

## Explicitly NOT changing

- `/api/portal/switch-plan`, `/api/portal/cancel`, `/api/portal/lookup`, `/api/portal/devices/remove`, the Stripe webhook, `/api/create-subscription` (P1-4 owns the second-subscription fix and the `/login?switch=<plan>` entry; this plan adds no handler for `?switch=`).
- login.html `<title>`, h1 "Login", `#headerSubtitle`, meta/OG/Twitter/JSON-LD, "Active Modules" line, QR copy, upsell footer, nav. These are other aiTells/actions; the subtitle "Cancel renewal in 1 click" stays true.
- No sitemap/IndexNow change; /login stays `noindex, nofollow`.

## Tests to run

1. `node --check server.js`
2. Extract and syntax-check the login.html inline script: `node -e "const h=require('fs').readFileSync('website/login.html','utf8');const s=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);s.forEach((c,i)=>{new Function(c)});console.log('ok',s.length)"`
3. `node --test tests/p1-3-portal-billing.test.mjs tests/p0-23-billing-session.test.mjs tests/p1-1-payment-grace.test.mjs`
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
5. `node scripts/technical-seo-audit.mjs`
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server.js routes changed)
7. Leftover greps (each must print nothing): `grep -n "1-Click Cancel Auto-Renewal\|No account found for this email\|Already have a 6-digit code\|Resend code\"\|A fresh 6-digit" website/login.html server.js`
8. Em-dash check on new copy: `git -C /home/claude/wt/L2 diff -U0 | grep '^+' | grep -c '—'` must be 0.
9. Afterwards: `git -C /home/claude/wt/L2 checkout -- data/ && rm -rf /home/claude/wt/L2/extension/_metadata`.

## Owner steps (cannot be done here)

1. **Stripe Customer Portal, plan switching** (test mode, then live): in Settings → Billing → Customer portal, turn on "Customers can switch plans". Add product `prod_VTi9pQfsnRD8Uo` (STRIPE_PRODUCT_MAIN) with recurring Prices for Monthly £4.99, 6-month £19.99 and Annual £29.99, plus the other currencies you sell in (see PRICING_BY_CURRENCY). Do not add the Complete Suite price. Choose the proration behaviour. Until this is saved, "Switch plan" shows the support fallback line.
2. **TR-83 verification before deploy**: run the /login OTP flow once with a paying email and once with an email that has no account. Both must show the same green line, and only the paying email receives a code. Also tap "I already have a code" and confirm no email is sent.
3. **Stripe test-mode run**: sign in with the emailed code on a test paid account. Check the line "Annual plan · renews at £29.99 on <date>". Cancel, then check "Renewal off. Pro stays on until <date>." and that Resume auto-renew turns it back on in Stripe. Click Request refund on an order under 14 days old and confirm the billing ticket reaches the CRM (or support-dlq.json) with the invoice number.
4. **Policy check**: the Request refund button shows for any paid invoice under 14 days old, renewals included. refund.html says "within 14 days of purchase". If renewals should not be refundable, say so and the eligibility can be limited to `billing_reason === 'subscription_create'`.
5. **Follow-up for P1-4**: after a plan switch in the Stripe portal, `subscription.metadata.plan` still holds the old plan. The portal reads the real interval, but other code that reads `acc.plan` (badge in the extension, `/api/portal/switch-plan` ranking) will be stale until the webhook derives plan from the price interval.

## Pages likely to change grade (conservative)

- `login` D → C, if the reviewer confirms all parts. The P0-23 regrade note lists what holds the page at D: "no renewal date or price before cancel, silent device-removal failures, raw plan ids and no refund route". All four are closed here, along with TR-83 (Mental Model, Postel's Law, account enumeration). It stays at C, not B, because the h1 "Login", the "Active Modules" AI-cliché line (login-AT7), the SWEEPR casing in title/meta, OG/JSON-LD on a noindex page, the QR copy and the tablet nav issue remain. Plan switching also depends on an owner Stripe switch.
- `refund`, `ssr__checkout-success`, `faq__how-to-cancel-sweepr-deepblock`: no grade change. The checkout success renewal line is P1-5.
- Expected action status after review: **partial** (owner steps 1-3).
