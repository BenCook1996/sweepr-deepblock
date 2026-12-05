# P0-3 exec: Make the portal cancel fail loudly when Stripe fails

Lane: /home/claude/wt/L2 (not committed). Executed 5 Dec 2026.

## Files changed (2)
- `server.js` (1 block, +38/-6 approx): `/api/portal/cancel` handler body after the credential check replaced exactly as plan 2a. Swallowed `catch {}` removed; Stripe failure or a response without `cancel_at_period_end:true` now returns 502 `stripe_cancel_failed` with the support message; `record.cancelAtPeriodEnd` is set only after Stripe confirms; `currentPeriodEnd` added to success responses when Stripe returns it; active paid record with no Stripe sub and no CRM confirmation returns 502 `cancel_not_confirmed`; no-card trial and 404 paths kept. Log line logs only HTTP status and Stripe error code/message.
- `website/login.html` (3 edits, plan 2b): `#cancelStatus` live region under the cancel button; stale status hidden on portal render; `showCancelStatus()` added and `cancelInOneClick()` replaced (success requires `resp.ok && data.ok && data.cancelAtPeriodEnd`; error line built with DOM nodes, mailto link, no innerHTML).
- `website/faq/how-to-cancel-sweepr-deepblock.html`: not edited (per plan 2c).

## Deviations from the plan
None. Button label was still "1-Click Cancel Auto-Renewal", so `cancelLabel` uses it as written.

## Tests
1. `node --check server.js`: pass.
2. login.html inline-script syntax check: pass (2 inline scripts).
3. Grep: no `} catch {}` left inside the cancel handler; new identifiers present (`stripe_cancel_failed`, `cancel_not_confirmed` in server.js; `id="cancelStatus"`, `showCancelStatus` x4 in login.html).
4. Stripe mock check `CACHE/impl/P0-3/verify-cancel.mjs` (outside repo): 11/11 pass. Stripe 400 error -> 502 `stripe_cancel_failed`, lookup still `cancelAtPeriodEnd:false`; Stripe 200 with `cancel_at_period_end:false` -> 502, lookup false; Stripe confirmed -> 200 with `currentPeriodEnd:1799999999`, lookup true; unknown key -> 404 `subscription_not_found`; failure log contains no email/key.
5. `node --test --test-name-pattern="T5H-13" tests/e2e-competitive-gaps/tier5-hardening.test.mjs`: 1/1 pass.
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass; the 1 failure is E20 (build-store-packages, needs Windows; ignored per ROLES).

## Owner steps (unchanged from plan section 5)
1. sweepr_crm: send a cancel confirmation email on `cancellation_scheduled` with the period end date.
2. Optional: add "today" to the failure message in both server.js and login.html if same-day handling can be promised.
3. After deploy, in Stripe test mode: confirm the green line with the right end date, and the red line for an already-deleted subscription.

## Iteration 1 (fixing review-1.md, 2 issues)

File changed: `website/login.html` only (server.js untouched).

1. Live region announced reliably: `#cancelStatus` is now an always-rendered, empty `<div id="cancelStatus" role="status" aria-live="polite">` with no classes, placed just after the `flex flex-col gap-2.5` button column (so the empty region takes no space and adds no flex gap). `showCancelStatus()` clears the region, builds a styled inner `<p class="mt-2.5 text-xs font-semibold p-3 rounded-xl border ...">` and appends it, so text is inserted into an already-registered live region. The re-render path now clears the region's text instead of adding `hidden`. All classes used (incl. `mt-2.5`) are present in `sweepr-tailwind.min.css`.
2. Trial fallback copy: `showCancelStatus(type, periodEndSec, status)`; the success call passes `data.status`. No date + `status === 'trialing'` -> "Auto-renew is off. You keep Pro until your free trial ends."; no date otherwise -> "...until your paid period ends."; a real date from Stripe always wins (covers card trials).

Tests: login.html inline scripts parse (2); `verify-cancel.mjs` 11/11 pass; extension-fixes + security-20-pentest + trial-and-cmp 45/46 (only E20, Windows-only, ignored per ROLES). Stub-DOM check of `showCancelStatus` printed the expected four strings (trial no date, paid no date, dated "1 Jan 2027", error with mailto link).
