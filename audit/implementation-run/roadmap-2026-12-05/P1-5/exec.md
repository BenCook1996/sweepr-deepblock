# P1-5 exec notes

LANE: /home/claude/wt/L1. Not committed.

## Files changed (1)
- `server.js` (+110 / -5): new helpers above `renderCheckoutSuccessPage` (`httpsUrlOrNull`, `SUITE_VPN_URL`, `SUITE_CLEANER_URL`, `PLACEHOLDER_ACCOUNT_EMAIL`, `buildSuccessBillingFacts`, `formatReceiptAmount`, `formatReceiptDate`, `describeRenewalInterval`); new `billing` parameter; receipt block and Suite block inserted between the key card and the CTA grid; h1 (AT2), intro (AT3) and unlocked heading (AT5) replaced with the plan's copy; GET /checkout/success now builds `billing = buildSuccessBillingFacts(sub)` and passes it in.

## Deviations from the plan
1. **Suite app links have no default URLs (caller instruction).** The plan defaulted to `https://sweeprvpn.com/` and `https://sweeprcleaner.com/`. The orchestrator instructed: only show Sweepr VPN / Cleaner links if they point at real URLs configured by env; if no env value is set, omit the links rather than guessing. So `httpsUrlOrDefault(value, fallback)` became `httpsUrlOrNull(value)`; each "Get Sweepr VPN" / "Get Sweepr Cleaner" button renders only when `SUITE_VPN_DOWNLOAD_URL` / `SUITE_CLEANER_DOWNLOAD_URL` is a valid https URL. With neither set, the button row is omitted entirely.
2. Because the links can be absent, the Suite paragraph no longer says "Get each app below, then sign in ...". It now reads: "Your Suite includes Sweepr VPN and Sweepr Cleaner. Sign in to each app with the same email (x)." (or "... the same email you used here." when the email is the placeholder). True whether or not links show.

Everything else is as planned. gtag/purchase block, GA4 tag, SWEEPR_AUTO_ACTIVATE, storage clearing, Copy button, no-key paragraph, title, badge, Verify card and cancelled branch untouched.

## Tests
- `node --check server.js`: OK.
- Isolated render harness (temp copy of server.js required with an export appended, then deleted): 24/24 assertions pass. Covers monthly (You paid £1.99 / renews 5 January 2027 at £4.99 a month), suite (£89.99 a year, Suite block, email), six_month ("every 6 months"), cancel_at_period_end ("Auto-renew is off ...", no turn-off line), billing+invoice null fallback (monthly "Renews at £4.99 a month from month 2.", annual "Renews at £29.99 a year."), amount_paid 0 (no "You paid"), placeholder email hidden, no-key branch (h1 "Payment received.", fallback paragraph, no Copy button), no em-dash in body, div/p/h2/a balanced. EUR suite shows €99.99; JPY monthly shows ¥880.
- No env set: Suite block shows no links and no sweeprvpn.com / sweeprcleaner.com URL anywhere.
- Env override: `SUITE_VPN_DOWNLOAD_URL=javascript:alert(1)` -> VPN link omitted (Cleaner link from its own valid env shown); `https://sweeprvpn.com/download` -> used; empty -> no links.
- gtag `<script>` head: byte-identical to HEAD output for the same inputs (compared via throwaway worktree /tmp/base-P1-5, removed after; no git stash).
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45 pass, 1 fail (E20, Windows-only, ignored per ROLES).
- `node scripts/technical-seo-audit.mjs`: PASS (100% compliance).
- `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 7 warnings (pre-existing, /vs/total-adblock, untouched).
- Local server: `/checkout/success?session_id=test` 302 -> /order?error=payment_incomplete; `/checkout/cancel` 200.
- Grep: "You're Activated!" / "Unlocked on your account" 0 hits; `renderCheckoutSuccessPage(acc, false, paidInvoice, billing)` 1 hit; `buildSuccessBillingFacts(sub)` 2 hits (definition + call).
- Side effects cleaned: `git checkout -- data/`, `rm -rf extension/_metadata`. `git status`: only `M server.js`.

## Owner steps (unchanged from plan, step 2 now required for links to appear)
1. Confirm Suite buyers can sign in to Sweepr VPN and Sweepr Cleaner with the same email.
2. Set `SUITE_VPN_DOWNLOAD_URL` and `SUITE_CLEANER_DOWNLOAD_URL` on Railway to the real download pages. Until then the Suite block names both apps but shows no links.
3. Stripe test-mode purchases of each plan to check the receipt lines and (Suite) links.
