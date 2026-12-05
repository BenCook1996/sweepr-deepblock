# P1-1 review 2

Verdict: APPROVED.

Checked: `git -C /home/claude/wt/L2 diff` (6 files + tests/p1-1-payment-grace.test.mjs), exec.md "Iteration 1".

Round-1 issues:
1. Grace restarting each billing period: FIXED. `getPastDueAnchorFromStripe(sub)` lists `invoices?subscription=<id>&status=open&limit=100` and takes the smallest `created`; `current_period_start` only when no open invoice. Missing sub id, a non-array response or any Stripe error throws and `getPastDueGrace` returns null (403). Used on both the liveSub (local) branch and the stored-sub/search (CRM) branch with the found sub's id. Anchor cached 10 min per key; errors not cached. Tests 10-14 cover two-period lapse, two-period inside grace, and lookup-error fail-closed on both paths.
2. refund.html card-page promise: FIXED. Bullet now uses the round-1 wording ("sign in ... with the code I email you and click Update card, or email me at support@..."). "card page opens" grep = 0. Owner step 7 added (confirm P0-23 Customer Portal config).
3. JWS offline past_due: FIXED. past_due token with missing or past `grace_until` returns 403 `{valid:false,status:'past_due',error:'subscription_inactive',paymentIssue:true}`, graceUntil only when the claim exists.
4. preserveOfflineGraceSession: FIXED. Reads `paymentGraceUntil`; returns null for past_due with lapsed grace, before the trial/plan checks.

Tests run by the reviewer:
- `node --check` server.js, extension/background.js, extension/popup.js: OK.
- `node --test tests/p1-1-payment-grace.test.mjs tests/p0-23-billing-session.test.mjs`: 14/14 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 (E20 only, Windows-only).
- `node scripts/technical-seo-audit.mjs`: PASS.
- Em-dashes in diff: 0. No data/ or extension/_metadata side effects.

Note (not blocking): if the owner marks the first invoice uncollectible while Stripe keeps the sub past_due, there is no open invoice and the anchor falls back to `current_period_start`. Owner step 6 (set "If all retries fail" to cancel/unpaid) closes this.

Status: partial. The renewal reminder email, Smart Retries, Stripe dunning emails, webhook event subscriptions, retry-exhaustion setting, Customer Portal confirmation and the extension store release are owner steps (exec.md Owner steps 1-7).
