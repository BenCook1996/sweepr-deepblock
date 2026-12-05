# P0-23 plan: Make the portal's 'update payment methods' promise true

Lane worktree: `/home/claude/wt/L2` (branch already carries P0-3, commit 526beeb: `/api/portal/cancel` fails loudly + `#cancelStatus` region in login.html). Build on that; do not undo it.

## Goal and findings closed

The /login portal promises card changes it cannot do. This action ships the real control (Stripe Billing Portal session + "Update card" button) and rewrites the promise so the copy only claims what the page does.

Findings (from `CACHE/pages/login.json`):
- uxLawIssues **Information Scent (Fail)**: "Subtitle promises 'update payment methods' (156) and meta 'update billing in 1 click' (12); no such control". Fix: "Add Stripe Billing Portal link or remove the promise."
- aiTells **login-AT2** (`website/login.html:156`, `#headerSubtitle`, Feature-not-outcome): before "Manage your subscription, update payment methods, and download the app." Critic-approved final: "See your key and your devices. Cancel renewal in 1 click."
- lifecycle **Retention/Renewal**: "No renewal date, no receipt link, no card update: involuntary churn risk when cards expire" (card-update part only; renewal date and receipts stay open).
- actions **P0 "Remove or deliver the billing promise"** (Information Scent).
- gradeRationale sentence: "the portal promises 'update payment methods' (156) and meta 'update billing in 1 click' (12) with no billing UI".

Action fix text (actions.json P0-23): "Add POST /api/portal/billing-session that creates a Stripe Billing Portal session for the verified customer and returns its URL; add an 'Update card' button in login.html beside Cancel. Until it ships, change login.html:156 ... and meta :12 to match."

Decision: the endpoint and button are built now (full fix). Because Stripe only serves a Billing Portal after the owner saves a portal configuration in the Stripe Dashboard (we must not touch Stripe), the button fails safe: any Stripe error shows a support mailto. Status will be **partial** until the owner step below is done.

## Exact changes

Two files only: `server.js`, `website/login.html`. No other file in the repo promises billing/card updates (checked: `grep -rIl -i -E "update (your )?(billing|payment method|card)"` outside `audit/` and JSON hits only `website/login.html` and the report).

### 1. server.js: new route `POST /api/portal/billing-session`

Location: insert directly AFTER the closing `}` of the `/api/portal/cancel` block and BEFORE the comment line
`  // Automation A4 + Phase 3 Step 3.3: In-Portal & In-Extension 1-Click Plan Switch & Escalating D30/D60/D90 Win-Back (Zero Emails)`
(currently ~line 6910). Same scope as the other `/api/portal/*` routes, so the hoisted `resolveAccountFromSessionOrCredentials` (declared ~line 7057, already used by switch-plan above its declaration) is in scope.

Insert exactly:

```js
  // Audit P0-23: open a Stripe Billing Portal session so a verified customer can update their card.
  // Needs a saved Customer Portal configuration in the Stripe Dashboard; any Stripe error fails safe
  // with a support message instead of a broken link.
  if (req.method === 'POST' && pathname === '/api/portal/billing-session') {
    if (!isSameOriginWriteRequest(req)) {
      return sendJson(res, 403, { ok: false, error: 'cross_origin_forbidden' }, {}, req);
    }
    if (!checkRateLimit(req, 'portal_billing_session', 10, 60000)) {
      return sendJson(res, 429, { ok: false, error: 'rate_limit_exceeded' }, {}, req);
    }
    const body = await readBody(req);
    if (body && body.__tooLarge) return sendJson(res, 413, { ok: false, error: 'payload_too_large' }, {}, req);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(res, 400, { ok: false, error: 'invalid_body' }, {}, req);
    }
    const billingFailedMessage =
      'I could not open the card page. Email support@sweeprdeepblock.com and I will help you change your card.';
    const noCardMessage =
      'I could not find a card on this plan. If you pay for Sweepr DeepBlock, email support@sweeprdeepblock.com and I will help.';
    const acc = await resolveAccountFromSessionOrCredentials(req, body);
    if (!acc) {
      return sendJson(res, 401, { ok: false, error: 'unauthorized', message: 'Please sign in again.' }, {}, req);
    }
    if (!STRIPE_SECRET_KEY) {
      return sendJson(res, 503, { ok: false, error: 'billing_unavailable', message: billingFailedMessage }, {}, req);
    }
    const CUSTOMER_ID_RE = /^cus_[A-Za-z0-9]+$/;
    let customerId = CUSTOMER_ID_RE.test(String(acc.stripe_customer_id || '')) ? String(acc.stripe_customer_id) : '';
    try {
      if (!customerId && acc.stripe_subscription_id) {
        const sub = await stripeRequest('GET', `subscriptions/${encodeURIComponent(acc.stripe_subscription_id)}`);
        const subCustomer = typeof sub?.customer === 'string' ? sub.customer : String(sub?.customer?.id || '');
        if (CUSTOMER_ID_RE.test(subCustomer)) customerId = subCustomer;
      }
      const accEmail = String(acc.email || '').trim().toLowerCase();
      if (
        !customerId &&
        isValidEmail(accEmail) &&
        !/@(?:pending|crm)\.sweeprdeepblock\.com$/.test(accEmail)
      ) {
        const found = await stripeRequest('GET', 'customers', { email: accEmail, limit: 1 });
        const first = Array.isArray(found?.data) ? found.data[0] : null;
        if (first && CUSTOMER_ID_RE.test(String(first.id || ''))) customerId = String(first.id);
      }
    } catch (err) {
      console.error('[portal/billing-session] Stripe customer lookup failed:', err?.status || '', err?.code || err?.message || 'unknown');
    }
    if (!customerId) {
      return sendJson(res, 404, { ok: false, error: 'no_billing_account', message: noCardMessage }, {}, req);
    }
    let portalSession = null;
    try {
      portalSession = await stripeRequest('POST', 'billing_portal/sessions', {
        customer: customerId,
        return_url: `${resolveTrustedOrigin(req)}/login`,
        flow_data: { type: 'payment_method_update' }
      });
    } catch (err) {
      console.error('[portal/billing-session] Stripe portal session failed:', err?.status || '', err?.code || err?.message || 'unknown');
    }
    const portalUrl = String(portalSession?.url || '');
    if (!/^https:\/\/[^\s]+$/.test(portalUrl)) {
      return sendJson(res, 502, { ok: false, error: 'billing_session_failed', message: billingFailedMessage }, {}, req);
    }
    return sendJson(res, 200, { ok: true, url: portalUrl }, {}, req);
  }
```

Notes for the executor:
- `isSameOriginWriteRequest`, `checkRateLimit`, `readBody`, `sendJson(res, code, payload, extraHeaders, req)`, `stripeRequest`, `flattenStripeParams` (handles the nested `flow_data`), `resolveTrustedOrigin`, `isValidEmail`, `STRIPE_SECRET_KEY` all exist already; do not add helpers.
- No extension origin (`allowExtension` stays false): this is a web-portal-only action.
- Do not persist the looked-up customer id onto `acc` (avoid side effects on account records).
- Never log the email or customer id (log status/code only, as above, matching P0-3's cancel logging).
- `flow_data[type]=payment_method_update` sends the user straight to the card form (Stripe API version pinned in `stripeRequest` is 2024-06-20, which supports it).

### 2. website/login.html

Re-locate everything by quoted text.

**2a. Subtitle** (`#headerSubtitle`, ~line 156)
- Find: `Manage your subscription, update payment methods, and download the app.`
- Replace with: `See your key and your devices. Update your card, or cancel renewal in 1 click.`

Rationale: this is the critic-approved AT2 final ("See your key and your devices. Cancel renewal in 1 click.") plus the card action that this change makes real. Keeps the canonical fact "1-click cancel". Do not use the interim "email support" wording from the action: the control now exists.

**2b. Meta descriptions** (4 identical strings: `<meta name="description">` ~line 12, `og:description` ~25, `twitter:description` ~33, and the JSON-LD `WebPage` `"description"` ~37)
- Find (all 4, exact): `Sign in to your SWEEPR Deepblock Customer Portal with your email to view your license key, manage connected browsers, or update billing in 1 click.`
- Replace with: `Sign in with your email to see your Sweepr DeepBlock key and devices, update your card, or cancel renewal in 1 click.`
- Use a replace-all on that exact string; afterwards `grep -c "update billing in 1 click" website/login.html` must be 0 and `grep -c "update your card, or cancel renewal in 1 click." website/login.html` must be 4.
- Do NOT touch `<title>`, `og:title`, `twitter:title`, `og:image:alt`, the JSON-LD `name` fields, `<h1>Login</h1>`, robots (`noindex, nofollow`) or canonical. Those belong to other actions (login-AT1 etc.).

**2c. Update card button** in the actions block. Find:

```html
          <a href="/download?install=1" class="btn btn-go w-full justify-center text-xs font-bold">Install Browser Extension</a>
          <button type="button" onclick="cancelInOneClick()" id="cancelBtn"
```

Insert a new button between the Install link and the Cancel button (so it sits directly above/beside Cancel):

```html
          <button type="button" id="updateCardBtn" class="btn bg-white hover:bg-gray-50 text-slate-700 border-slate-200 text-xs font-bold w-full justify-center transition-colors">Update card</button>
```

Then, directly after the closing `</div>` of that `flex flex-col gap-2.5 pt-2` container and BEFORE `<div id="cancelStatus" role="status" aria-live="polite"></div>`, add an always-rendered status region (same pattern P0-3 used, so screen readers register it before text is inserted):

```html
        <div id="billingStatus" role="status" aria-live="polite"></div>
```

All classes above already exist in `website/sweepr-tailwind.min.css` (checked: `bg-white`, `hover:bg-gray-50`, `text-slate-700`, `border-slate-200`, `transition-colors`); tier-3 test scans login.html for missing Tailwind tokens, so do not invent new classes.

The `?install=1` funnel param on the Install link is unchanged. The cancel button label/onclick are unchanged (login-AT10 relabel is a separate action).

**2d. JavaScript** (inline `<script>`):

(i) In `renderSubscriptionResult`, directly after the two existing lines
```js
      const cancelStatusEl = document.getElementById('cancelStatus');
      if (cancelStatusEl) cancelStatusEl.textContent = '';
```
add:
```js
      showBillingStatus(null);
      resetUpdateCardBtn();
```

(ii) After the end of the `cancelInOneClick` function (just before `</script>`), add:

```js
    const updateCardLabel = 'Update card';

    function resetUpdateCardBtn() {
      const btn = document.getElementById('updateCardBtn');
      if (!btn) return;
      btn.textContent = updateCardLabel;
      btn.disabled = false;
    }

    function showBillingStatus(type) {
      // #billingStatus is an always-rendered, empty role="status" region (same pattern as #cancelStatus).
      const region = document.getElementById('billingStatus');
      if (!region) return;
      region.textContent = '';
      if (!type) return;
      const box = document.createElement('p');
      box.className = 'mt-2.5 text-xs font-semibold p-3 rounded-xl border bg-red-50 text-red-700 border-red-200';
      const link = document.createElement('a');
      link.href = 'mailto:support@sweeprdeepblock.com?subject=' + encodeURIComponent('Please help me change my card');
      link.className = 'underline';
      link.textContent = 'support@sweeprdeepblock.com';
      if (type === 'none') {
        box.appendChild(document.createTextNode('I could not find a card on this plan. If you pay for Sweepr DeepBlock, email '));
        box.appendChild(link);
        box.appendChild(document.createTextNode(' and I will help.'));
      } else {
        box.appendChild(document.createTextNode('I could not open the card page. Email '));
        box.appendChild(link);
        box.appendChild(document.createTextNode(' and I will help you change your card.'));
      }
      region.appendChild(box);
    }

    async function openBillingPortal() {
      if (!currentLookupValue) return;
      const btn = document.getElementById('updateCardBtn');
      btn.textContent = 'Opening...';
      btn.disabled = true;
      showBillingStatus(null);
      try {
        const resp = await fetch('/api/portal/billing-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lookup: currentLookupValue, key: currentKeyValue })
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.ok && typeof data.url === 'string' && data.url.startsWith('https://')) {
          window.location.assign(data.url);
          return;
        }
        showBillingStatus(data.error === 'no_billing_account' ? 'none' : 'error');
      } catch (e) {
        showBillingStatus('error');
      }
      resetUpdateCardBtn();
    }

    document.getElementById('updateCardBtn')?.addEventListener('click', openBillingPortal);
    // Coming back from Stripe with the Back button can restore this page from the bfcache with the button stuck on 'Opening...'.
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) resetUpdateCardBtn();
    });
```

Notes: function declarations are hoisted, so calling `showBillingStatus`/`resetUpdateCardBtn` from `renderSubscriptionResult` is safe; `updateCardLabel` is only read at click/render time after the script has fully run. Requests use same-origin fetch, so the `sweepr_session` cookie set by `/api/verify-otp` is sent and `resolveAccountFromSessionOrCredentials` accepts it; `lookup`/`key` are the same body fields `cancelInOneClick` already sends. Do not add a new analytics event (none required; existing event names untouched).

### Copy check (house style)
New user-facing strings: "See your key and your devices. Update your card, or cancel renewal in 1 click."; meta "Sign in with your email to see your Sweepr DeepBlock key and devices, update your card, or cancel renewal in 1 click."; "Update card"; "Opening..."; "I could not open the card page. Email support@sweeprdeepblock.com and I will help you change your card."; "I could not find a card on this plan. If you pay for Sweepr DeepBlock, email support@sweeprdeepblock.com and I will help."; "Please sign in again." All: plain UK English, first person maker / second person reader, no em-dashes, no hype, brand spelled "Sweepr DeepBlock", short sentences (FKGL well under 8). No invented facts (no timings like "today" or "within X hours").

## Guardrails to honour
- action `guardrails`: null; no TR ruling targets this change. Related login ruling **TR-83** (CRM-forms): "Ship autocomplete=\"email\" and autocomplete=\"one-time-code\" now, keeping field names email and code ..." -> this plan must NOT touch the login form, the `email`/`code` fields, `requestOtpForSignedUpEmail`, or `/api/portal-login` / `/api/verify-otp`.
- Registry **CRM-forms** (portal login OTP: email, code): untouched.
- Registry **CL-notes-SOT**: keep "1-click /login cancel" and "14-day refund" facts; the new subtitle and meta keep "cancel renewal in 1 click".
- `/login` is `noindex, nofollow` and not in sitemap; there is no SEO-login registry entry, so the meta/og/JSON-LD description change has no ranking risk. Not a protected winner. Do not add anything to sitemap.xml or IndexNow.
- Funnel params: keep `/download?install=1` on the Install link and `/order` link unchanged.
- Do not change P0-3's cancel logic or `#cancelStatus`.
- Do not call Stripe or production; no network calls beyond the local test server.

Explicitly NOT in scope (other actions / later): h1 "Login" and title (login-AT1), cancel button label (AT10) and badge copy (AT11), renewal date/price display, receipt link, refund mailto, device-removal error messages, "already have a code" behaviour (TR-83), plan-switch UI (P1 "Add plan switch UI").

## Tests to run
1. `node --check server.js`
2. Extract and syntax-check the inline login script: `node -e "const h=require('fs').readFileSync('website/login.html','utf8');const m=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]);m.forEach((s,i)=>{new Function(s)});console.log('inline scripts ok',m.length)"` (run from the worktree root).
3. Targeted grep: `grep -c "update payment methods" website/login.html` = 0; `grep -c "update billing in 1 click" website/login.html` = 0; `grep -c 'id="updateCardBtn"' website/login.html` = 1; `grep -c 'id="billingStatus"' website/login.html` = 1; `grep -c "/api/portal/billing-session" server.js` = 1; JSON-LD still parses: `node -e "const h=require('fs').readFileSync('website/login.html','utf8');for(const m of h.matchAll(/<script type=\"application\/ld\+json\">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);console.log('ld ok')"`.
4. Endpoint smoke test against a throwaway local server (no Stripe key in env, so nothing leaves the box): start `PORT=3987 STRIPE_SECRET_KEY= node server.js` in the worktree in the background, wait for it to listen, then:
   - `curl -s -o /dev/null -w "%{http_code}" -X POST -H "Origin: https://evil.example" -H "Content-Type: application/json" -d '{}' http://localhost:3987/api/portal/billing-session` -> 403
   - `curl -s -w " %{http_code}" -X POST -H "Origin: http://localhost:3987" -H "Content-Type: application/json" -d '{}' http://localhost:3987/api/portal/billing-session` -> 401 `unauthorized`
   - `-d '[]'` with same-origin -> 400 `invalid_body`
   Then stop the server. (If the server needs other env to boot, mirror how `tests/security-20-pentest.test.mjs` starts it.) Do not use port 3456 (shared server).
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging Windows-only failures; compare against the pre-change baseline if anything else fails).
6. `node scripts/technical-seo-audit.mjs` (meta description change on a noindex page; confirm no new errors).
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server route + template-class scan in tier 3; ~5 min).

After tests: tests and the local server rewrite `data/*.json`; leave them for the reviewer to discard (`git checkout -- data/`), do not commit.

## Owner steps (cannot be done here)
1. Stripe Dashboard (test mode first, then live): Settings -> Billing -> Customer portal. Turn on "Customers can update payment methods" (and keep cancellation off there or on as you prefer; the site's own 1-click cancel stays the main route), set the business name and links to https://sweeprdeepblock.com/terms and /privacy, then Save so a default portal configuration exists. Without a saved configuration, `billing_portal/sessions` returns an error and the button shows the "I could not open the card page" support message.
2. After deploy, in Stripe test mode: sign in at /login with a test paid account, click "Update card", confirm it opens Stripe's card form, change to `4242 4242 4242 4242`, and confirm the Return link lands on https://sweeprdeepblock.com/login. Also sign in with a no-card trial account and confirm the red "I could not find a card on this plan" line shows.
3. If step 1 cannot be done before this ships, revert `#headerSubtitle` to the critic-approved AT2 final "See your key and your devices. Cancel renewal in 1 click." and drop "update your card, " from the 4 meta strings, so the page does not promise a control that only shows an error.

## Pages likely to change grade
- **login** (currently D after P0-3): stays **D**. This removes the false billing promise and adds card updates (Information Scent Fail; AT2; the card-update part of the Retention/Renewal lifecycle issue), but remaining issues still hold it at D: no renewal date or price, silent device-removal failures, no refund route, h1 "Login" vs title mismatch and em-dash title, "already have a code" requests a new code, no plan-switch UI. Resolved labels to record: "Information Scent", "login-AT2", "Retention/Renewal: no card update (card-update part)".
- No other page changes: the promise exists only on /login.
