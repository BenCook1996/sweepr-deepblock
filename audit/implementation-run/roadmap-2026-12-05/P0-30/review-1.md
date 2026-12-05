# P0-30 review 1

Verdict: APPROVED

Checked against the L2 /login portal as changed by P0-3 and P0-23:
- Sign-in: email field, "Send 6-Digit Login Code", then the 6-digit code ("Verify & Open Portal") (login.html:165-188, 630). FAQ "checkout email and the 6-digit code I send you" matches.
- Cancel button label "1-Click Cancel Auto-Renewal" (login.html:233, 374, 690); one click, no confirm dialog. Matches.
- /api/portal/cancel needs the licence key, but the portal passes it automatically after the code login (currentKeyValue), so no extra user step is missing from the FAQ.
- After P0-3, success sets the badge "AUTO-RENEW CANCELLED (ACTIVE UNTIL TERM END)" and adds "Auto-renew is off. You keep Pro until <date>." The FAQ quotes the badge in sentence case: accurate. "You will not be charged again" is now backed because the server only reports success after Stripe/CRM confirms.
- P0-23 Update card (OTP-only) does not alter the cancel path.
- Uninstall trap, ad blocking off at term end (background.js revokeProState), and £1.99 -> £4.99 before day 30 (refund.html:219) all verified.

Guardrails: title, h1, robots noindex, canonical, og:image unchanged (TR-21). No sitemap/IndexNow change. Next-step block and sticky bar left for P1-20. JSON-LD parses in both files. No em-dashes in changed copy. Critic finals AT1-AT5 and faq-AT6 used verbatim.

Tests (run by reviewer): plan targeted check OK; technical-seo-audit PASS (exit 0); schema-pricing-parity 0 errors, 13 pre-existing warnings; gsc guard Healthy: true. No JS changed. git status: only the 2 target files.

Issues: none blocking.

Non-blocking notes (not required for this action):
1. The FAQ does not say what to do if the cancel fails; the portal itself now shows a support mailto on failure (P0-3), so the user is not stranded.
2. website/refund.html:210 still says "click Cancel Auto-Renewal" (not "1-Click ..."); out of this action's targets, leave for a refund-page action.
