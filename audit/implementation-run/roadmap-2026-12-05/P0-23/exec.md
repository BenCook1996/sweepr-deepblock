# P0-23 exec notes

Lane: /home/claude/wt/L2 (on top of P0-3 commit 526beeb). Not committed.

## Files changed (2)
- `server.js` (+67): new `POST /api/portal/billing-session` route inserted verbatim from plan, after the `/api/portal/cancel` block and before the "Automation A4 + Phase 3 Step 3.3" comment. Same-origin only, rate limit `portal_billing_session` 10/min, body validation, session/credential auth, Stripe customer lookup (account id -> subscription -> email, skipping pending/crm placeholder emails), `billing_portal/sessions` with `flow_data[type]=payment_method_update` and return_url `<trusted origin>/login`; fails safe with support messages (503 no key, 404 no_billing_account, 502 billing_session_failed). Logs status/code only.
- `website/login.html` (+72 / -5):
  - `#headerSubtitle`: "See your key and your devices. Update your card, or cancel renewal in 1 click." (1)
  - meta description, og:description, twitter:description, JSON-LD WebPage description: "Sign in with your email to see your Sweepr DeepBlock key and devices, update your card, or cancel renewal in 1 click." (4)
  - New `#updateCardBtn` "Update card" between the Install link and the Cancel button (1)
  - New always-rendered `<div id="billingStatus" role="status" aria-live="polite">` before `#cancelStatus` (1)
  - `renderSubscriptionResult` now calls `showBillingStatus(null); resetUpdateCardBtn();` after the cancelStatus reset
  - New JS after `cancelInOneClick`: `updateCardLabel`, `resetUpdateCardBtn`, `showBillingStatus` (DOM-built mailto, no innerHTML), `openBillingPortal`, click listener, bfcache `pageshow` reset.
  - Title, h1, robots, canonical, og/twitter titles, Install link `?install=1`, cancel button, login form untouched.

## Deviations from plan
None.

## Test results
1. `node --check server.js`: pass.
2. Inline login scripts compile (`new Function`): pass (2 scripts).
3. Greps: "update payment methods" 0; "update billing in 1 click" 0; `id="updateCardBtn"` 1; `id="billingStatus"` 1; "update your card, or cancel renewal in 1 click." 4; `/api/portal/billing-session` in server.js 1; JSON-LD parses: pass.
4. Endpoint smoke test (PORT=3987, empty STRIPE_SECRET_KEY): cross-origin -> 403; same-origin `{}` -> 401 `unauthorized` "Please sign in again."; same-origin `[]` -> 400 `invalid_body`; GET /login -> 200. Server stopped.
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46 tests, 45 pass, 1 fail (E20 store packaging, Windows-only, ignored per ROLES).
6. `node scripts/technical-seo-audit.mjs`: [PASS]; 7 findings both before and after the change (identical count, none mention login).
7. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: 93 tests, 88 pass, 1 skip (T4-15 live prod gate), 4 fail: T1-28, T2-32, T3-18, T4-09, all `:4173` audit dashboard tests failing with "fetch failed"/ERR_CONNECTION_REFUSED because no dashboard server is running on :4173 in this environment. Unrelated to this change. All login/server/template tests pass.

Test side effects in `data/*.json` left for the reviewer to discard (`git checkout -- data/`).

## Owner steps (unchanged from plan)
Save a Stripe Customer Portal configuration with "update payment methods" on (test then live), then verify the button in test mode; otherwise revert subtitle/meta to the AT2 final per plan step 3.

## Iteration 1 (fixes for review-1.md, 4/4)

1. Auth (key-only access). `signSessionCookie(accountId, email, extra = {})` now merges extra claims (other callers unchanged). `/api/verify-otp` adds `amr: 'otp'` only when the code is the 6-digit emailed code (`/^\d{6}$/`); sign-in with a full licence key as the "code" gets no amr. `/api/portal/billing-session` no longer reads body `lookup`/`key` and no longer calls `resolveAccountFromSessionOrCredentials`: it requires `verifySessionCookie(req)` with `amr === 'otp'`, else 401 `{ error: 'email_code_required', message: 'To change your card, sign in with the code I email you.' }`. `flow_data.after_completion` = redirect to `<trusted origin>/login`. Client sends `{}`.
2. Wrong customer. Bare `GET customers?email=` removed. Order now: stored `stripe_customer_id`, then `stripe_subscription_id`, then `GET subscriptions/search` with `metadata['license_key']:'<KEY>'` (key validated by `HIGH_ENTROPY_LICENSE_KEY_RE` before interpolation), keeping only subscriptions whose metadata key matches, status in active/trialing/past_due/unpaid, and `metadata.email` (if set) equal to the account email. None -> 404 `no_billing_account`.
3. past_due/unpaid. Account resolved from the OTP session (`sess.sub`, then `sess.email`, with email match; CRM `portalLookup(email)` rebuild if missing, same as the shared resolver), `evictExpiredTrialAccountIfNeeded` still applied, allowed statuses active/trialing/past_due/unpaid; other statuses -> 404 `no_billing_account`. The shared resolver is untouched, so other routes keep active/trialing only.
4. Client copy. `openBillingPortal` shows "To change your card, sign in with the code I email you." (no support link) on 401 / `email_code_required`; other errors unchanged.

New test file `tests/p0-23-billing-session.test.mjs` (mock CRM + mock Stripe via `STRIPE_API_BASE`): key-only POST (`{key}` and `{lookup,key}`) with no session -> 401 and zero Stripe calls; session from key-as-code has no amr -> 401; past_due account signed in with 6-digit code -> 200, customer `cus_LIVEPASTDUE` picked from subscriptions/search over a canceled sub and a different-email sub, no `/v1/customers` call, `after_completion` redirect present.

Tests: `node --check server.js` pass; login inline scripts compile (2); `node --test tests/p0-23-billing-session.test.mjs` 3/3 pass; `node --test` extension-fixes + security-20-pentest + trial-and-cmp: 46 tests, 45 pass, 1 fail (E20, Windows-only, ignored). data/*.json side effects left for the reviewer to discard.

Owner step addition: in the Stripe Customer Portal configuration, turn off "customer information update" and invoice history if you do not want them shown.
