# P1-4 exec (lane /home/claude/wt/FINAL, base ac8d251, not committed)

## Files changed (4 modified, 1 new)
- `server.js` (+38/-1): A1 guard in `/api/create-subscription` right after `wasAlreadyActive`, before the TR-95 intro 409, `upsertLocalAccount`, telemetry and any Stripe write. A2 `/api/portal/switch-plan` upgrade `checkoutUrl` now `/login?switch=${encodeURIComponent(targetPlan)}` (402 + `billing_upgrade_required` kept).
- `website/order.html` (+30/-1): B1 helpers `isExistingPlanReply` / `goToPlanSwitch`; B2-B5 checks at all 4 `/api/create-subscription` call sites, each before `isIntroFallback` (wallet site calls `ev.complete('fail')` first); B6 T2-20 fix (`/login` link in `#orderTermsNote` is `inline-flex items-center min-h-[48px]` inside a `block` span; words unchanged).
- `website/login.html` (+36): C1 `switchTarget` from `?switch=` (whitelisted against PLAN_LABELS), C2 pre-sign-in message, C3 `showSwitchHint` + call after `renderPlanSummary`.
- `extension/popup.js` (+93/-6): D1 helper block (markers kept), D2 storage keys, D3 `trialUpsellReady` / `paidDays`, D4 A4 gate + reroute, D5 A3 gate + reroute, D6 A5 `paidDays >= 30` gate + reroute.
- NEW `tests/p1-4-no-second-subscription.test.mjs` (19 tests).

## Guard scope (caller requirement: never block a brand-new buyer)
- The guard reads only the in-memory local account map (`accountsByEmail`). No CRM call is made before it. A Stripe lookup happens only when the email already has a local account with status active, trialing or past_due.
- Blocks only when: that local paid account's Stripe subscription (found by stored sub id / customer / licence key, never by email) is live (active, trialing, past_due, unpaid), OR Stripe returns a non-404 error for that locally paying account (fail safe vs double charge, per plan decision 2).
- Never blocks: new emails (no lookup at all), pending accounts (e.g. retry after a failed first try), canceled/lapsed local accounts, local "active" whose sub is canceled or 404 in Stripe. Wallet/redirect checkouts with generated `@pending` emails are always new.
- Note for caller: the only case that blocks without a confirmed live sub is "local status paid + Stripe errors". That is the plan's fail-safe; it cannot affect a new buyer. If you want strict fail-open there too, change `lookupFailed ||` out of the 409 condition and flip test 6.

## Deviations from plan
- Plan's premise "upsertLocalAccount(... 'pending') overwrites the paying account's status" is not accurate in this tree (upsertLocalAccount ignores unpaid transitions for active accounts). No effect on the change.
- Test 8 (blocked request wrote nothing) is proved by a repeat request still being blocked with a fresh `GET /v1/subscriptions/sub_live` (a 'pending' write would skip the guard), plus no Stripe POST and no `/v1/telemetry/event` CRM call during the blocked request.
- Extra tests beyond the plan for the caller's requirement: email case-insensitivity; lapsed local account with Stripe down (no lookup, not blocked); brand-new buyer with Stripe down, including the retry after the first failure leaves a 'pending' account (and the intro offer is not refused); a second server instance whose CRM and Stripe URLs point at closed ports, 4 new-buyer requests (annual, retry, monthly+intro, suite) none blocked; "not blocked" cases also assert checkout really went on to Stripe (so they are not vacuous).
- Post-test cleanup `git checkout -- data/` was refused by the permission classifier; `git status` showed no changes under data/ and no extension/_metadata, so nothing needed cleaning.

## Account-existence signal (plan decision 10)
A 409 tells the caller the email has a live plan. Unavoidable if the server must refuse; route is same-origin only and rate-limited (create_sub 15/min/IP). TR-83 /login send-code reply untouched.

## Test results
- `node --check server.js`, `node --check extension/popup.js`: OK. Inline scripts of order.html (3) and login.html (2) parse.
- `node --test tests/p1-4-no-second-subscription.test.mjs`: 19/19 pass.
- Regression `p1-3-portal-billing`, `p0-23-billing-session`, `p1-1-payment-grace`, `p1-21-support-context`: 31/31 pass.
- `extension-fixes`, `security-20-pentest`, `trial-and-cmp`: 46/47 pass; only E20 fails (Windows-only, baseline). trial-and-cmp harness has `chrome.storage.local.set`, persist call fine.
- `technical-seo-audit`: PASS. `gsc-consolidation-redirect-guard --check --strict`: Healthy true.
- e2e tiers 1-4: T2-20 now PASSES. Remaining failures T1-28, T2-32, T3-18, T4-09 (all :4173 dashboard, environmental, same as baseline). No new failures.
- Greps: `chrome.tabs.create({ url: targetUrl });` = 2; `upgradeUrlFor(` = 4; `sweeprdeepblock.com/order?` = 9; TR-16 removed-line diff check prints nothing; `isExistingPlanReply(` in order.html = 5; no em-dashes in added lines.

## Owner steps (unchanged from plan)
1. Stripe Customer Portal: enable plan switching, list only Pro monthly/6-month/annual prices, no Suite price.
2. Suite upgrades by email: update price by hand and set `metadata.plan = suite_annual`.
3. Popup changes ship with the next store release; server, /order and /login work on deploy.
