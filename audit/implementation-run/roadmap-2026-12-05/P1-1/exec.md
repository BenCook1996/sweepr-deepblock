# P1-1 exec: Handle failed payments and send renewal reminders

Lane: `/home/claude/wt/L2` (base e313875). Not committed.

## Files changed (7)

| File | Edits | Diff |
|---|---|---|
| `server.js` | 4 plan edits (1a helpers; 1b webhook: clear on active + new `invoice.payment_failed` / `invoice.paid` / `invoice.payment_succeeded` branch; 1c verify route: JWS offline, CRM branch incl. 403 past_due body, local past_due lookup, live-Stripe past_due, local grace gate + 403 body) | +165 / -? |
| `extension/background.js` | 6 (verify grace gate, past_due in `isExplicitlyInactive` + message, `paymentGraceUntil` on activate, on revoke, integrity check (cache guard + offline grace), dashboard key) | 21 lines |
| `extension/popup.html` | 1 (`#paymentIssueCard` after `#hostPermBanner`) | +4 |
| `extension/popup.js` | 3 (`renderPaymentIssueCard`, call in `renderState`, `!hasPaymentIssue` on A3 milestone and A5 cross-sell) | +31 / -2 |
| `website/login.html` | 3 (PAYMENT FAILED badge branch, `past_due` amber status box, `?action=update_card` auto-open after emailed-code sign-in) | +23 |
| `website/refund.html` | 2 (Last updated 5 December 2026; one Failed Payment bullet, reworded, see deviation) | +2 / -1 |
| `tests/p1-1-payment-grace.test.mjs` | new, 6 tests, harness copied from p0-23 | 332 lines |

Total: 6 modified + 1 new. manifest.json not bumped (as planned).

## Deviations from the plan

1. **refund.html bullets (caller instruction overrides plan 6.2).** Stripe Smart Retries, Stripe failed-payment emails and Stripe upcoming-renewal emails are not confirmed on. So I did not publish any promise that depends on them:
   - **"Renewal Reminder" bullet: left out.** It promised a 7-day reminder email, which only exists if the owner turns on Stripe "Send emails about upcoming renewals" (or the CRM sends one). Recorded as an owner step below.
   - **"Failed Payment" bullet: reworded** to what the code already guarantees (P0-23 billing-session accepts past_due/unpaid with an emailed-code session; this action's `?action=update_card` opens the card page after sign-in). Dropped "Pro stays on for 7 days while your card is tried again" (the grace only holds while Stripe keeps the subscription `past_due`, which depends on the retry settings) and "I email you" (depends on Stripe dunning emails). New text:
     `<li><strong>Failed Payment:</strong> If a renewal payment fails, you can change your card at <a rel="nofollow" href="/login?action=update_card" ...>sweeprdeepblock.com/login</a>. Sign in with the code I email you and the card page opens.</li>`
     ("the code I email you" is the existing login OTP email, which already exists.)
   - Plan grep `grep -c "Renewal Reminder:" website/refund.html` is therefore 0, not 1 (intended).
2. No other deviations. All other code is as written in plan.md.

## Test results

- `node --check` server.js, extension/background.js, extension/popup.js: OK.
- login.html inline scripts: 3 found, 1 is JSON-LD (skipped), 2 compile with `new Function`: OK.
- `node --test tests/p1-1-payment-grace.test.mjs`: **6/6 pass** (grace within 7 days, lapsed 403 with past graceUntil, CRM grace_until wins with no Stripe search, active/canceled unchanged, webhook failed -> grace -> paid -> 403 with both invoice events forwarded to CRM, unsigned webhook 400).
- `node --test tests/p0-23-billing-session.test.mjs`: **3/3 pass**.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: **45/46**, only E20 fails (Windows-only, ignored per ROLES).
- `node scripts/technical-seo-audit.mjs`: 7 findings, same as baseline (7 before the change).
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: 88 pass, 4 fail, 1 skip. The 4 fails are the known `:4173` dashboard ERR_CONNECTION_REFUSED tests (T1-28, T2-32, T3-18, T4-09); skip is T4-15 LIVE_PROD_CHECK. As expected.
- Greps: `invoice.payment_failed` in server.js = 2; `getPastDueGrace(` = 3; `paymentGraceUntil` in background.js = 5; `id="paymentIssueCard"` = 1; `login?action=update_card` in popup.js = 1; `action') === 'update_card'` in login.html = 1; `Renewal Reminder:` = 0 (deviation 1); `Failed Payment:` = 1; em-dashes added = 0.
- `git status`: no data/ or extension/_metadata side effects.

## Owner steps (unchanged from plan, plus the refund copy)

1. Stripe Dashboard (test then live): Smart Retries on; failed-payment and expiring-card emails on; upcoming-renewal emails on at 7 days with Manage link `https://sweeprdeepblock.com/login`; add `invoice.payment_failed`, `invoice.paid`, `invoice.upcoming` to the `/api/webhooks/stripe` endpoint.
2. **Once step 1 is confirmed on**, add to refund.html section 3 (and update "Last updated"):
   - `<li><strong>Renewal Reminder:</strong> Before a 6-month, yearly or Suite plan renews, I email you 7 days ahead with the price and the date. You can cancel in 1 click at <a rel="nofollow" href="/login" class="text-emerald-700 font-semibold underline">sweeprdeepblock.com/login</a>.</li>` (match "7 days" to the Stripe setting).
   - Extend the Failed Payment bullet with: "Pro stays on for 7 days while your card is tried again. I email you, and the extension shows an Update card button."
3. Stripe test-clock check (plan owner step 2).
4. CRM: return `grace_until` from `/v1/license/verify-key` for past_due; later move the reminder/dunning emails to the CRM.
5. Extension store release of background.js, popup.js, popup.html.

Expected status: partial.

## Iteration 1 (fixes for review-1, 4/4)

1. **Grace restarting each billing period (important): fixed.** `server.js` new `getPastDueAnchorFromStripe(sub)`: `GET invoices?subscription=<sub.id>&status=open&limit=100`, anchor = smallest `created`. `current_period_start` is used only when Stripe lists no open invoice. Any error (Stripe error, missing sub id, no `data` array) throws, and `getPastDueGrace` returns null (403, no grace). Used by both the `liveSub` branch (local path) and the stored-sub / `subscriptions/search` branch (CRM path, uses the found sub's id). New `rememberPastDueAnchor` caches the invoice anchor per key for 10 min (the liveSub branch now also reads/writes the cache, so it does not call Stripe on every verify). Lookup errors are not cached. The grace now ends 7 days after the first failed payment, however many periods Stripe opens while past_due.
2. **refund.html card-page promise (important): fixed.** Bullet is now the reviewer's wording: "If a renewal payment fails, sign in at sweeprdeepblock.com/login with the code I email you and click Update card, or email me at support@sweeprdeepblock.com and I will help you change it." ("Update card" is the existing button label on /login.) "the card page opens" removed (grep = 0).
3. **JWS offline past_due (minor): fixed.** `/api/license-verify` offline branch: `status === 'past_due'` with `grace_until * 1000` missing or not in the future returns `403 { valid:false, status:'past_due', error:'subscription_inactive', paymentIssue:true, graceUntil? }` (graceUntil omitted when the claim is missing).
4. **preserveOfflineGraceSession (minor): fixed.** `extension/background.js`: `paymentGraceUntil` added to the storage read; returns null when `subscriptionStatus === 'past_due'` and `paymentGraceUntil <= Date.now()`.

Tests added to `tests/p1-1-payment-grace.test.mjs` (Stripe mock now serves `/v1/invoices`, a 500 for unknown subs; `/v1/subscriptions` list and `/v1/subscriptions/<id>` for two local-path accounts):
- CRM path, past_due across two periods: `current_period_start` = now - 1 day, open invoices created now - 20 days and now - 1 day: 403, `graceUntil` = first invoice + 7 days (in the past), same answer on a second call (anchor not reset).
- CRM path, two periods, first invoice now - 4 days: 200 with `graceUntil` = first invoice + 7 days (not new period + 7 days).
- CRM path, invoice lookup 500: 403, no graceUntil.
- Local Stripe path (live sub past_due), two periods: 403 with the first-invoice anchor on two calls; asserts the live sub and its open invoices were read.
- Local Stripe path, invoice lookup 500: 403, no graceUntil.

Results:
- `node --check` server.js, extension/background.js, extension/popup.js: OK.
- `node --test tests/p1-1-payment-grace.test.mjs tests/p0-23-billing-session.test.mjs`: **14/14 pass** (11 P1-1 + 3 P0-23). Against the pre-P1-1 server.js the new two-period tests fail as expected.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 (E20 only, Windows-only).
- `node scripts/technical-seo-audit.mjs`: PASS.
- Em-dashes added: 0. No data/ or extension/_metadata side effects.

Owner steps added:
6. Stripe Dashboard (test then live), Billing > Subscriptions and emails > "If all retries for a payment fail": set to "cancel the subscription" or "mark the subscription as unpaid", not "leave the subscription past-due". (The server now caps the grace at 7 days from the first unpaid invoice either way, but leaving it past_due keeps opening unpaid invoices.)
7. Confirm the P0-23 Customer Portal configuration ("Customers can update payment methods" on, test and live) before any copy says the card page opens after sign-in.
