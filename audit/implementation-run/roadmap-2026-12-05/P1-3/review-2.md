# P1-3 review 2

Verdict: APPROVED. Both round-1 issues are fixed, and nothing has regressed.

## Round-1 issues

1. **Old cancel button label on other pages: fixed.** I read each file in the lane diff:
   - `website/faq/how-to-cancel-sweepr-deepblock.html`: the visible step (line 137) and the FAQPage JSON-LD acceptedAnswer (line 52) both now say "then click Cancel renewal." The two match word for word. The title, h1 and schema types are unchanged.
   - `website/faq/index.html`: the hub card (line 155) and the hub FAQPage JSON-LD (line 52) both say "and click Cancel renewal." The two match.
   - `website/terms.html:218`: says "via <strong>Cancel renewal</strong> in the Customer Portal".
   - `website/refund.html:210`: says "and click Cancel renewal." The "Online in 1 Click:" lead is still there, so the TR-104 "1-click cancel at /login" fact is intact. The h2 "2. How to Cancel Auto-Renewal" is a heading, not a button label, and is left as instructed.
   - `website/login.html` uses `CANCEL_LABEL = 'Cancel renewal'` and the same button text, so all 4 pages now match the portal.
   - Leftover grep for "1-Click Cancel Auto" / "Cancel Auto-Renewal" across the site's html/js: the only hit is the refund.html h2 named above. Other hits are in audit dashboards and in the P1-3 test, which asserts that the old label is gone. The `server.js:4054` headline "+ 1-Click Cancel" is the TR-104 fact, not a button label, so it is correct to keep it.
2. **Resend fallback copy: fixed.** `website/login.html:735` now reads 'I could not send a new code. Please try again.'

## Tests (run by me)

- `node --check server.js`: pass.
- JSON-LD parses on the faq hub, the cancel FAQ, login, refund and terms. The inline JS in login, refund and terms parses.
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node --test tests/p1-3-portal-billing.test.mjs tests/p0-23-billing-session.test.mjs tests/p1-1-payment-grace.test.mjs`: 26/26 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46. The only fail is E20, which is Windows-only, so I ignored it.
- Em-dashes in added lines: 0.
- I did not re-run the e2e tiers. The only change since round 1 is copy in 5 static files. In round 1 they gave 88 pass, 1 skip and 4 fails, all from the known :4173 environment baseline.

## Notes for the owner (carried from round 1, not blocking)

- The refund dedupe list is kept in memory and resets on restart. The per-email limit of 3 a day backs it up.
- `/api/portal-login` still searches Stripe customers by email before the CRM call. TR-83 is met (the same status and text for every email). The timing difference was there before this change and is worth a later hardening pass.
