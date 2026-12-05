# P0-2 review 1

Verdict: CHANGES REQUESTED (1 issue, small). Everything else is approved as is.

## What I checked (all pass)
- Diff matches plan.md steps 1-8 exactly; no unplanned edits. Only website/order.html and server.js changed.
- Audit findings on `order`: both pre-ticked boxes gone; all 3 auto-tick sites gone (Google Pay handler, triggerApplePay, triggerCheckout else-branch); consent error check gone; draft no longer saves/restores consent and never restores the opt-in. `grep termsConsent|legalConsent` = 0 in order.html, tests and scripts (only the audit report file mentions them). `checked = true` = 0; no `checked` attribute on any checkbox.
- TR-90: one unticked `#marketingOptIn`, state sent in all 4 /api/create-subscription bodies and the lead body; /api/lead kept on blur/change and at submit; visible note under the email field; email + Stripe Elements field contract unchanged (`#email` id/type/autocomplete/required kept, only aria-describedby added). Server treats anything but literal `true` as false. Stripe metadata value is a string.
- Analytics: `add_payment_info`, `checkout_started`, `order_payment_error` names unchanged; only `marketing_opt_in` property added.
- Copy: plain, short, no em-dashes, no hype words, first person ("I save this address..."), brand untouched. Renewal sentence matches BRIEF facts (£1.99 then £4.99, £19.99/6mo, £29.99/yr, £89.99 suite, 1-click cancel at /login). "Prices may change with notice" removed (owner sign-off listed).
- Accessibility: label `for` + 20px box in a 44px row; aria-describedby wired to an existing id; text-gray-600 on white passes AA.
- Wallet note placement is correct (express row is always visible, PayPal + Google Pay always shown, Apple Pay on Apple devices).
- Tests (run by me): `node --check server.js` ok; 3 inline scripts parse; node --test 46/45 pass, 1 fail = E20 (Windows-only, expected); technical-seo-audit PASS; schema-pricing-parity 0 errors / 13 warnings (same as HEAD).

## Issues
1. Lead opt-in state can go stale, including after the buyer withdraws consent (TR-90: "do not send marketing unless the box is ticked").
   `captureOrderLead()` sends `marketingOptIn` only when the email is first captured, and dedupes on `lastCapturedLeadEmail`, so later ticks/unticks never reach /api/lead (the submit-time call is deduped too). Because the box sits below the email field, the lead is almost always recorded as `false` even when the buyer ticks it (safe), but this sequence records `true` for someone who withdrew: tick box -> edit email (new lead posted with true) -> untick -> leave. The CRM then holds `marketing_opt_in: true` for an abandoned lead.
   Fix (order.html, near `getMarketingOptIn`): split the `fetch('/api/lead', ...)` call into a small `postLead(email, name)` helper used by `captureOrderLead()`, and add a `change` listener on `#marketingOptIn` that, if `lastCapturedLeadEmail` is set and equals the current trimmed lowercase email, calls `postLead()` again with the new state. Do NOT re-fire `add_payment_info` on checkbox change (would double-count the funnel step). No server change needed (/api/lead already reads the flag on every call; rate limit 20/min is fine).

## Non-blocking nit (optional)
- `#walletTermsNote` `<p>` is indented 12 spaces inside a 14-space block (order.html ~574). Cosmetic only.
