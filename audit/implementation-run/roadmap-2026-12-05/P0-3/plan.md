# P0-3 plan: Make the portal cancel fail loudly when Stripe fails

Lane worktree: `/home/claude/wt/L2` (branch at 471d209). All paths below are relative to it.
Planner checked the code on 5 Dec 2026; line numbers are a guide only. Locate by the quoted text.

## 1. Goal and the findings it closes

The `/api/portal/cancel` handler swallows any Stripe error (`catch {}`), still sets
`record.cancelAtPeriodEnd = true`, and returns `ok:true`. The portal then shows
"AUTO-RENEW CANCELLED" even though Stripe will charge the card again. When the call fails,
the portal says nothing at all (it just puts the button back).

Findings closed:
- `login` / uxLawIssues / **Visibility of System Status** (Fail): "Cancel reports success even if Stripe update failed (server.js:6851-6856 catch {})".
- `login` / privacyPricing: "Cancel may silently fail at Stripe and still show 'Auto-Renewal Cancelled', leading to surprise renewal charges".
- `login` / contentIssues / **Provide Helpful Microcopy at Friction Points** (Fail): the **cancel half** only ("Cancel/remove failures show nothing (664-669 ...)"). The device-removal half (428-435) is NOT in this action and stays open.
- `login` / actions P0 "Make cancel fail loudly".
- `faq__how-to-cancel-sweepr-deepblock` / uxLawIssues / **Visibility of System Status** (Needs Work): "server.js:6850-6856 swallows any Stripe error ... the FAQ promises the renewal 'stops in one click'". Fixed by making the server promise true; the FAQ copy itself is not edited here.
- `faq__how-to-cancel-sweepr-deepblock` / lifecycle (Retention/Renewal): "Possible silent cancel failure (Stripe error swallowed)". The silent-failure part is fixed; the "confirmation email with the end date" part is an owner step (section 5).
- `faq__how-to-cancel-sweepr-deepblock` / actions P0 "Stop reporting a cancel as done when Stripe failed".

## 2. Exact changes

### 2a. `server.js` (1 file, 1 block)

Locate the `/api/portal/cancel` handler: `if (req.method === 'POST' && pathname === '/api/portal/cancel') {`
(about line 6806). Keep everything up to and including:

```js
    if (isEmail && record && !verifyLocalAccountKeyOrCode(record, lookupKey)) {
      return sendJson(res, 401, { ok: false, error: 'invalid_credentials' });
    }
```

Replace everything from the next line (`    if (record && record.stripe_subscription_id && STRIPE_SECRET_KEY) {`)
down to and including the handler's last line
`    return sendJson(res, 200, { ok: true, cancelAtPeriodEnd: true, status: record.status });`
(the line just before the closing `  }` of the handler, followed by the
`// Automation A4 + Phase 3 Step 3.3` comment) with exactly:

```js
    // Only report a cancel as done once Stripe (or the CRM) confirms it. A swallowed
    // Stripe error used to return ok:true while the card kept renewing (audit P0-3).
    const cancelFailedMessage =
      'Cancel did not go through. Email support@sweeprdeepblock.com and I will cancel it for you by hand.';
    let stripeConfirmed = false;
    let currentPeriodEnd = null;
    if (record && record.stripe_subscription_id && STRIPE_SECRET_KEY) {
      let updatedSub = null;
      try {
        updatedSub = await stripeRequest('POST', `subscriptions/${encodeURIComponent(record.stripe_subscription_id)}`, {
          cancel_at_period_end: 'true'
        });
      } catch (err) {
        console.error('[portal/cancel] Stripe cancel failed:', err?.status || '', err?.code || err?.message || 'unknown');
      }
      if (!updatedSub || updatedSub.cancel_at_period_end !== true) {
        return sendJson(res, 502, { ok: false, error: 'stripe_cancel_failed', message: cancelFailedMessage });
      }
      stripeConfirmed = true;
      record.cancelAtPeriodEnd = true;
      const periodEndSec = Number(updatedSub.current_period_end || updatedSub.items?.data?.[0]?.current_period_end || 0);
      if (Number.isFinite(periodEndSec) && periodEndSec > 0) currentPeriodEnd = periodEndSec;
    }

    const cancelReason = typeof body?.reason === 'string' ? body.reason.trim().slice(0, 500) : '';
    const crmCancel = await crm.portalCancel(effectiveLookup, false, lookupKey, getClientIp(req), cancelReason);
    if (crmCancel.ok && crmCancel.data && crmCancel.data.ok) {
      if (record) record.cancelAtPeriodEnd = true;
      return sendJson(res, 200, {
        ok: true,
        cancelAtPeriodEnd: true,
        status: crmCancel.data.status || record?.status || 'active',
        ...(currentPeriodEnd ? { currentPeriodEnd } : {})
      });
    }

    if (stripeConfirmed) {
      // Stripe is the billing source of truth; the subscription.updated webhook syncs the CRM.
      return sendJson(res, 200, {
        ok: true,
        cancelAtPeriodEnd: true,
        status: record.status,
        ...(currentPeriodEnd ? { currentPeriodEnd } : {})
      });
    }

    if (!record || (record.status !== 'active' && record.status !== 'trialing')) {
      return sendJson(res, 404, { ok: false, error: 'subscription_not_found' });
    }

    if (record.status === 'trialing') {
      // No-card trial with no Stripe subscription: nothing is billed, so nothing can renew.
      record.cancelAtPeriodEnd = true;
      return sendJson(res, 200, { ok: true, cancelAtPeriodEnd: true, status: record.status });
    }

    // An active paid record with no Stripe subscription, and the CRM did not confirm: nothing was cancelled.
    return sendJson(res, 502, { ok: false, error: 'cancel_not_confirmed', message: cancelFailedMessage });
```

Notes for the executor:
- `stripeRequest` (about line 403) already throws on non-2xx and returns the parsed body on success, so `updatedSub.cancel_at_period_end` and `current_period_end` (top level under the pinned `Stripe-Version: 2024-06-20`) are available. The `items.data[0]` fallback only matters if the API version is ever bumped.
- Do NOT pass a fixed `idempotencyKey` (Stripe caches error responses per key for 24h, which would block a retry). Keep the default random key.
- Do not log the email, key or lookup value (privacy). The log line above logs only HTTP status and Stripe error code/message.
- Behaviour kept on purpose: the CRM is still called after a confirmed Stripe cancel; a missing/expired record still returns 404 `subscription_not_found` (test T5H-13 in `tests/e2e-competitive-gaps/tier5-hardening.test.mjs` asserts 404 for an expired hydrated trial); a no-card trial still returns ok (unchanged).
- The failure message drops the word "today" from the action text ("... by hand today."). A same-day promise is a service commitment the owner has not stated anywhere in BRIEF.md (rule 1: do not invent facts). Owner may add "today" later (section 5). Wording matches the FAQ audit's "I will cancel it for you" (P1-20 / faq AT6 final) so the two read the same.

### 2b. `website/login.html` (1 file, 3 edits)

**Edit 1: a status line next to the cancel button.** Locate:

```html
          <button type="button" onclick="cancelInOneClick()" id="cancelBtn" class="btn bg-white ...">
            1-Click Cancel Auto-Renewal
          </button>
        </div>
```

Insert directly after the `</button>` (inside the same `<div class="flex flex-col gap-2.5 pt-2">`, before its `</div>`):

```html
          <p id="cancelStatus" role="status" aria-live="polite" class="hidden text-xs font-semibold p-3 rounded-xl border"></p>
```

Reason: `#message` sits above the whole portal card, far from the button (Law of Proximity); a screen reader user also needs the result announced (`role="status"`).

**Edit 2: clear a stale status when the portal re-renders.** In the render function, locate:

```js
      const badge = document.getElementById('subStatusBadge');
      const cancelBtn = document.getElementById('cancelBtn');
      if (data.cancelAtPeriodEnd) {
```

(about line 357; the FIRST occurrence, inside the portal render function, NOT the one inside `cancelInOneClick`). Insert just before `if (data.cancelAtPeriodEnd) {`:

```js
      const cancelStatusEl = document.getElementById('cancelStatus');
      if (cancelStatusEl) cancelStatusEl.classList.add('hidden');
```

**Edit 3: replace the whole `cancelInOneClick` function.** Locate from `    async function cancelInOneClick() {` to its closing `    }` (just before `  </script>`), and replace with:

```js
    function showCancelStatus(type, periodEndSec) {
      const box = document.getElementById('cancelStatus');
      if (!box) return;
      box.textContent = '';
      box.className = 'text-xs font-semibold p-3 rounded-xl border';
      if (type === 'success') {
        box.classList.add('bg-emerald-50', 'text-emerald-800', 'border-emerald-200');
        let endText = 'your paid period ends';
        const sec = Number(periodEndSec);
        if (Number.isFinite(sec) && sec > 0) {
          endText = new Date(sec * 1000).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            timeZone: 'UTC'
          });
        }
        box.textContent = 'Auto-renew is off. You keep Pro until ' + endText + '.';
      } else {
        box.classList.add('bg-red-50', 'text-red-700', 'border-red-200');
        box.appendChild(document.createTextNode('Cancel did not go through. Email '));
        const link = document.createElement('a');
        link.href = 'mailto:support@sweeprdeepblock.com?subject=' + encodeURIComponent('Please cancel my renewal');
        link.className = 'underline';
        link.textContent = 'support@sweeprdeepblock.com';
        box.appendChild(link);
        box.appendChild(document.createTextNode(' and I will cancel it for you by hand.'));
      }
      box.classList.remove('hidden');
    }

    async function cancelInOneClick() {
      if (!currentLookupValue) return;
      const cancelBtn = document.getElementById('cancelBtn');
      const cancelLabel = '1-Click Cancel Auto-Renewal';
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
          const badge = document.getElementById('subStatusBadge');
          badge.textContent = 'AUTO-RENEW CANCELLED (ACTIVE UNTIL TERM END)';
          badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800';
          cancelBtn.textContent = '✓ Auto-Renewal Cancelled in 1 Click';
          showCancelStatus('success', data.currentPeriodEnd);
        } else {
          cancelBtn.textContent = cancelLabel;
          cancelBtn.disabled = false;
          showCancelStatus('error');
        }
      } catch (e) {
        cancelBtn.textContent = cancelLabel;
        cancelBtn.disabled = false;
        showCancelStatus('error');
      }
    }
```

Copy check (house style): plain UK English, no em-dashes, no hype; first person "I" for the maker, "you" for the reader; brand not named. "Auto-renew is off. You keep Pro until 4 Jan 2027." and "Cancel did not go through. Email support@sweeprdeepblock.com and I will cancel it for you by hand." are both FKGL well under 8. The date shows only when Stripe returns it (no invented date: login-AT11 critic rejected a `[date]` the API could not supply; now the API supplies it on the Stripe path and the copy falls back to "until your paid period ends" otherwise, which matches the AT11 final's wording).

Build the error text with DOM nodes as above (no `innerHTML`), so the page stays safe under its CSP/XSS rules.

### 2c. `website/faq/how-to-cancel-sweepr-deepblock.html`: NO edit in this action

The FAQ's finding is a server behaviour issue and is closed by 2a. The FAQ copy is owned by other lane actions and must not be touched here, to avoid conflicting edits:
- P0-30 (same lane, next) rewrites the lede, paragraphs and Key Facts (AT1-AT5).
- P1-20 (same lane) replaces the sales ending with "Still stuck? ... I will cancel it for you."

File count changed by P0-3: **2** (`server.js`, `website/login.html`).

## 3. Guardrails to honour, and what NOT to change

- The action cites no tribunal ruling (`"guardrails": null`). General rules from ROLES.md apply.
- Rule 5: "Keep analytics event names and funnel URL params (?plan=, ?install=, ?ref=, &src=)". Do not touch the `/download?install=1` link next to the cancel button or any analytics call.
- Billing hooks are registry-protected (BRIEF: "ANY proposed change to ... billing hook ... must be listed in registryConflicts"). This action changes only the response of `/api/portal/cancel` on failure paths; the endpoint path, request fields (`lookup`, `key`, `reason`), the CRM call (`crm.portalCancel` args) and the success shape (`ok`, `cancelAtPeriodEnd`, `status`) are unchanged. `currentPeriodEnd` is additive.
- Do NOT change: the Stripe webhook handler (`cancellation_scheduled` etc., about line 5468-5550), `/api/portal/lookup`, `/api/portal/switch-plan`, `sweepr-client.js`.
- Do NOT rename the cancel button, the badge text or the header subtitle in this action. Those are login-AT10 ("Cancel renewal"), login-AT11 and login-AT2 finals and belong to the login copy / P0-23 / P1-3 actions. If another action has already renamed the button label by the time you execute, use that current label for `cancelLabel` (re-locate by content).
- Do NOT edit `#message` / `showMessage` (used by the OTP flow).
- No sitemap, IndexNow or noindex changes. No push, deploy, or network calls to Stripe/CRM production.

## 4. Tests

1. `node --check server.js`
2. Inline-script syntax check of login.html (small node script):
   ```
   node -e "const fs=require('fs'),vm=require('vm');const h=fs.readFileSync('website/login.html','utf8');let n=0;for(const m of h.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/g)){new vm.Script(m[1]);n++}console.log('ok',n,'inline scripts')"
   ```
3. Grep for leftovers: `grep -n "} catch {}" server.js` must not show a line inside the `/api/portal/cancel` handler; `grep -n "stripe_cancel_failed\|cancel_not_confirmed\|id=\"cancelStatus\"\|showCancelStatus" server.js website/login.html` shows the new code.
4. Targeted behaviour check with a local Stripe mock (write it OUTSIDE the repo, as `/home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P0-3/verify-cancel.mjs`; precedent: `tests/security-20-pentest.test.mjs` ~line 1190 uses `STRIPE_API_BASE`). Outline:
   - Start an `http` mock on a free 127.0.0.1 port. `GET /v1/subscriptions` returns `{data:[subA,subB,subC]}`, each `{id:'sub_A'|'sub_B'|'sub_C', status:'active', customer:'cus_X', metadata:{license_key:'SWEEPR-DB-AAAA-AAAA-AAAA' (B/C variants), email:'a@example.test' (b/c), plan:'annual'}}`. `POST /v1/subscriptions/sub_A` returns HTTP 400 `{error:{message:'mock failure',code:'resource_missing'}}` (400 so `stripeRequest` does not retry). `POST /v1/subscriptions/sub_B` returns 200 `{id:'sub_B', cancel_at_period_end:false}`. `POST /v1/subscriptions/sub_C` returns 200 `{id:'sub_C', cancel_at_period_end:true, current_period_end:1799999999}`.
   - Spawn the server from `/home/claude/wt/L2` the way `tests/e2e-helpers.mjs` `startEphemeralServer` does (`node -e "require('./server.js').listen(port,'127.0.0.1',...)"`, cwd = worktree) with env: `PORT`, `PUBLIC_URL=http://127.0.0.1:<port>`, `NODE_ENV=test`, `DISABLE_CMO_AUTOPILOT=1`, `DISABLE_CMO_SCHEDULER=true`, `ENABLE_IN_PROCESS_SEO_BUILDERS=false`, a temp `DATA_DIR`, `SESSION_SECRET`, `SWEEPR_CRM_URL=http://127.0.0.1:1` (dead), `STRIPE_SECRET_KEY=sk_test_mock_p03`, `STRIPE_API_BASE=http://127.0.0.1:<mockPort>`, `STRIPE_WEBHOOK_SECRET=''`, `TRUST_PROXY=''`, `TRUST_CLOUDFLARE=''`.
   - For each key: `POST /api/portal/lookup {lookup:key}` (Content-Type: application/json) to seed the record (expect 200, `cancelAtPeriodEnd:false`); then `POST /api/portal/cancel {lookup:key}`; then lookup again.
   - Expect: A -> 502 `stripe_cancel_failed`, follow-up lookup `cancelAtPeriodEnd:false`. B -> 502 `stripe_cancel_failed`, lookup `cancelAtPeriodEnd:false`. C -> 200 `{ok:true,cancelAtPeriodEnd:true,currentPeriodEnd:1799999999}`, lookup `cancelAtPeriodEnd:true`. Also `POST /api/portal/cancel {lookup:'SWEEPR-DB-ZZZZ-ZZZZ-ZZZZ'}` (unknown) -> 404 `subscription_not_found`.
   - Kill server and mock; remove the temp dir. Each key is used 3 times, under the 8 per 15 min `portal_target` limit.
   - If the boot or seeding path proves unworkable, record why in exec.md and fall back to tests 1-3 plus a code read; do not change server code to make the test pass.
5. Regression: `node --test --test-name-pattern="T5H-13" tests/e2e-competitive-gaps/tier5-hardening.test.mjs` (asserts the 404 on `/api/portal/cancel` for an expired trial).
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging failures that need Windows). Compare against a baseline run on a clean checkout if any failure looks unrelated.

The tier 1-4 SEO crawl is not needed: no nav, template, route or SEO change.

## 5. Owner steps (cannot be done here)

1. **Confirmation email.** This repo has no mail sender; all transactional email (OTP, receipts, renewal) is sent by the separate `sweepr_crm` service (report meta "notInRepo"). After a confirmed cancel the server still calls `crm.portalCancel`, and Stripe's `customer.subscription.updated` webhook already forwards a `cancellation_scheduled` event to the CRM (server.js ~5516-5532). Owner: in sweepr_crm, send a cancel confirmation email on `cancellation_scheduled` that says "Auto-renew is off. You keep Pro until <current_period_end>. You will not be charged again." Until that ships, the portal does not claim an email was sent.
2. **Optional:** if you can promise same-day handling, add "today" to the failure message in both places (`server.js` `cancelFailedMessage` and `login.html` `showCancelStatus`), matching the action's original text.
3. **Check after deploy (test mode):** cancel a Stripe test-mode subscription from /login and confirm the green line shows the right end date; then, in test mode, try a subscription that was already cancelled/deleted in the Stripe dashboard and confirm the red line appears.

Status expectation: **partial** (code fix done here; confirmation email is an owner step in sweepr_crm).

## 6. Pages likely to change grade (conservative)

- `login` (currently D): stays **D**. Resolved: uxLaw "Visibility of System Status" (cancel), privacyPricing "Cancel may silently fail at Stripe...", and the cancel half of "Provide Helpful Microcopy at Friction Points". Still open and grade-holding: the false "update payment methods" promise (Information Scent, P0-23), no renewal date/price before cancel (P1-3), silent device-removal failures, no refund path.
- `faq__how-to-cancel-sweepr-deepblock` (currently C): stays **C**. Resolved: uxLaw "Visibility of System Status" and the silent-failure part of the Retention/Renewal lifecycle issue. Its copy issues (wrong sign-in step, missing cancel traps, sales ending) are P0-30 / P1-20.
