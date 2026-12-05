# P0-23 review 2

Verdict: APPROVED. All 4 issues from review-1 are fixed.

1. Key-only access: fixed. `signSessionCookie(accountId, email, extra = {})` merges extra claims before sub/email/iat/exp/jti (cannot override them). `/api/verify-otp` adds `amr: 'otp'` only when the code matches `/^\d{6}$/` (licence keys are high-entropy, never 6 digits). The billing route ignores body lookup/key, requires `verifySessionCookie(req)` with `amr === 'otp'`, else 401 `email_code_required`. All other `signSessionCookie` callers (lines ~5352, ~6787 portal-lookup, ~7419/~7615 device-link) are unchanged and carry no amr. `flow_data.after_completion` redirect to `<trusted origin>/login` is present.
2. Wrong customer: fixed. Bare `customers?email=` search removed. Order: stored customer id, stored subscription id, then `subscriptions/search` on `metadata['license_key']` (key validated by `HIGH_ENTROPY_LICENSE_KEY_RE` before interpolation), filtered to matching key, billable status and matching `metadata.email` when set.
3. past_due/unpaid: fixed in the route only (active, trialing, past_due, unpaid; trial eviction kept). `resolveAccountFromSessionOrCredentials` is not in the diff, so other routes keep active/trialing only.
4. Client copy: 401 / `email_code_required` shows "To change your card, sign in with the code I email you." with no support link; client sends `{}`. Plain, first person, no em-dashes.

Tests I ran: `node --check server.js` pass; `node --test tests/p0-23-billing-session.test.mjs` 3/3 pass (key-only -> 401 with zero Stripe calls; key-minted session has no amr -> 401; past_due OTP session -> 200, licence-matched `cus_LIVEPASTDUE`, no `/v1/customers` call, after_completion present); extension-fixes + security-20-pentest + trial-and-cmp 46 tests, 45 pass, 1 fail (E20, Windows-only, ignored); technical-seo-audit PASS; e2e tiers 1-4: 89 ok, 4 fail (T1-28, T2-32, T3-18, T4-09, all :4173 dashboard ERR_CONNECTION_REFUSED, same environment-only baseline as exec). Old copy greps ("update billing in 1 click", "update payment methods") = 0.

Non-blocking note: the "sign in with the code" message uses the red error box style; acceptable.
