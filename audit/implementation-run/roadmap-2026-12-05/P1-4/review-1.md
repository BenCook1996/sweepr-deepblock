# P1-4 review 1 (independent critic)

Lane: /home/claude/wt/FINAL (base ac8d251). Diff: server.js +38/-1, website/order.html +30/-1, website/login.html +36, extension/popup.js +93/-6, new tests/p1-4-no-second-subscription.test.mjs.

## Verdict: APPROVED

## Checks done

1. Server guard (server.js /api/create-subscription). Sits right after `wasAlreadyActive`, before the TR-95 intro 409, `upsertLocalAccount`, telemetry and any Stripe write. Matches plan A1 word for word.
2. New buyers can never be blocked. Traced every path:
   - The guard only runs when `accountsByEmail.get(email)` has status active, trialing or past_due. `accountsByEmail` is written only by `upsertLocalAccount` (and the PayPal payer-email rename). Install/referral trials live in `store.trials` with the placeholder email `trial@sweeprdeepblock.com`, so a trial user converting with their own email has no entry and gets no lookup.
   - A first attempt leaves the account `pending`/`incomplete`; `upsertLocalAccount` never upgrades that to active without a paid webhook. A retry after a failed first try is not looked up.
   - Wallet/redirect checkouts without an email get a fresh random `@pending` address, so they are always new.
   - Stripe returns no live sub (null, canceled, incomplete, 404 `resource_missing`): allowed. `findPortalStripeSubscription` filters by live statuses and never searches by bare email.
   - The only block without a confirmed live sub is "local account already paid + Stripe non-404 error", the fail-safe the orchestrator chose to keep. It cannot reach a brand-new email. Tests 10-12 prove it, including Stripe and CRM both unreachable.
3. `/api/portal/switch-plan` upgrade `checkoutUrl` now `/login?switch=...`; 402 + `billing_upgrade_required` kept (security-20 passes).
4. order.html: `isExistingPlanReply` check is first at all 4 `/api/create-subscription` sites, before `isIntroFallback`; the wallet site calls `ev.complete('fail')` first; card and redirect sites call `restoreButtons()` (P1-6 Pay label restored). `goToPlanSwitch` goes through `safeRedirectUrl` (same-origin only).
5. T2-20 fix keeps the terms wording: "Cancel in 1 click at /login." is unchanged word for word (TR-104). Only a `block` span wrapper and `inline-flex items-center min-h-[48px]` on the link were added. e2e T2-20 now passes.
6. TR-16: all 8 promo order literals present once, as at HEAD. The full ordered list of `sweeprdeepblock.com/order...` strings in popup.js is identical to HEAD (diff empty). No removed diff line contains an order URL. Rerouting happens only at click time for `isPaidPlanState` users. Visible copy and button labels unchanged.
7. Earlier behaviour intact. The only removed lines are the popup storage-key array (now extended), 3 `chrome.tabs.create` calls (now wrapped), the A5 condition (all old terms kept plus `paidDays >= 30`), and the order.html terms line (wording kept).
   - P0-21: the one-promo priority chain and its early returns are unchanged.
   - P1-2: the trial-ending card is untouched and still runs before the new gates.
   - P1-37: popup text and the Google button are untouched.
   - A3 audience: unchanged, because `!isPro` already excludes active trials and expired trials return early.
   - A4: trial users could not reach it before either.
   - A5: free and trial users no longer see it, as the audit fix and the AT8 note require.
   - P0-1: intro fallback and TR-95 ordering are kept.
   - P0-2: the unticked consent box and the wallet note are untouched.
   - P0-18: the modal flag is untouched.
   - P1-6: the Pay label and error mapping are untouched.
   - P2-7: wallet buttons and tabs are untouched.
8. login.html: `?switch=` is whitelisted against PLAN_LABELS. The hint is built with textContent and `supportLink`, with no HTML injection. Suite moves go to email, as the plan's design decision 8 requires.
9. Copy: no em-dashes in the added lines. Plain UK English, first person ("I will switch it for you"). No hype.
10. The Safari Resources build copy was not edited. Nothing was added to the sitemap or IndexNow, and no noindex was changed.

## Tests (run by reviewer)
- `node --check server.js`, `node --check extension/popup.js`: OK. Inline scripts parse (order.html 3, login.html 2).
- `tests/p1-4-no-second-subscription.test.mjs`: 19/19.
- p1-3, p0-23, p1-1, p1-21 regression: 31/31.
- extension-fixes + security-20-pentest + trial-and-cmp: 46/47 (only E20, Windows-only, baseline).
- technical-seo-audit: PASS. gsc-consolidation-redirect-guard --strict: Healthy true.
- e2e tiers 1-4: T2-20 now passes. Failing: T1-28, T2-32, T3-18, T4-09 (all :4173 dashboard ERR_CONNECTION_REFUSED, same as baseline). No new failures.
- Greps: `chrome.tabs.create({ url: targetUrl });` = 2, `upgradeUrlFor(` = 4, `isExistingPlanReply(` = 5.

## Non-blocking notes (no change required)
- A 409 shows that an email has a live plan (plan decision 10, accepted; the endpoint is rate-limited and same-origin only).
- Existing paid users wait 30 days after updating before A5 can show. This is conservative and intended.
