# P0-2 exec notes

Worktree: /home/claude/wt/L1 (base 22a3b94). Not committed.

## Files changed (2)
- website/order.html: all plan steps 1-7 applied.
  - Email field: `aria-describedby="emailReminderNote"` + reminder notice line (1 added `<p>`).
  - Wallet terms line `#walletTermsNote` inserted inside the express-row wrapper.
  - Two pre-ticked boxes (`#termsConsent`, `#legalConsent`) replaced by one unticked `#marketingOptIn` (20px box, 44px row, no `checked`, no `required`) plus `#orderTermsNote` with `#renewalNote`. "Prices may change with notice" removed.
  - Added `addMonthsClamped()` + `setRenewalNote()`; 5 `termsConsentLabel` writes replaced (2 annual/suite, 1 six-month, 2 monthly).
  - Order draft: consent save (2 props), restore (2 blocks) and change listeners (1 block) removed; opt-in is never restored.
  - Auto-tick removed at all 3 sites (Google Pay handler, triggerApplePay, triggerCheckout incl. the else-branch); the consent error check removed.
  - `getMarketingOptIn()` added; `marketingOptIn: getMarketingOptIn()` added to 4 create-subscription bodies + the /api/lead body (5 total). `add_payment_info` unchanged.
- server.js: /api/lead reads `marketingOptIn === true`, CRM lead payload gets `purpose: 'checkout_reminder'`, `marketing_opt_in`. /api/create-subscription reads it, stores `acc.marketing_opt_in` (+ `_at` when true), adds `marketing_opt_in` to `checkout_started` properties and Stripe metadata (string 'true'/'false').

## Deviations
None. (Wallet note `<p>` indentation follows the plan text verbatim.)

## Tests
1. `node --check server.js`: pass.
2. Inline scripts in order.html (3 non-JSON): all parse.
3. Greps: termsConsent/legalConsent/termsConsentLabel 0; "checked = true" 0; pre-checked checkbox none; `id="marketingOptIn"` 1; `marketingOptIn: getMarketingOptIn()` 5; reminder line 1; "Prices may change with notice" 0; no em-dashes in added lines; blur lead listener 1. All pass.
4. addMonthsClamped: 3/3 assertions pass (31 Jan+1 -> 28 Feb 2027; 5 Dec 2026+12 -> 5 Dec 2027; 31 Aug 2026+6 -> 28 Feb 2027).
5. node --test (3 suites): 46 tests, 45 pass, 1 fail = E20 (Windows-only, expected).
6. technical-seo-audit: PASS (output identical to HEAD). schema-pricing-parity: 0 errors, 13 warnings (identical to HEAD).
7. Local server smoke: GET /order serves `#marketingOptIn` with no `checked`, the email notice and wallet note. No POSTs made.
8. Side effects discarded (`git checkout -- data/`, `extension/_metadata` removed); `git status` shows only server.js and website/order.html.

## Owner steps (unchanged from plan)
CRM reminder/marketing gating in sweepr_crm; confirm dropping "Prices may change with notice"; privacy policy mention (P0-5); Stripe test-mode check of metadata and wallet clicks leaving the box unticked.

## Iteration 1
Fixed review-1 issue 1 (stale lead opt-in): in website/order.html the `/api/lead` fetch is now a `postLead(email, name)` helper used by `captureOrderLead()`. Added a `change` listener on `#marketingOptIn` that re-posts the lead with the current opt-in state when `lastCapturedLeadEmail` is set and equals the current trimmed lowercase email. It does not re-fire `add_payment_info`. No server change.
Also fixed the optional nit: `#walletTermsNote` indentation (12 -> 14 spaces).
Tests: 3 inline scripts parse; `node --check server.js` ok; technical-seo-audit PASS; node --test 46 tests, 45 pass, 1 fail (E20, Windows-only, expected). data/ and extension/_metadata side effects discarded. Not committed.
