# P0-3 review round 1

Verdict: CHANGES REQUESTED (2 issues, both small, both in `website/login.html`).

## What I checked
- `git -C /home/claude/wt/L2 diff`: 2 files (`server.js`, `website/login.html`), matches plan 2a/2b exactly. FAQ untouched as planned.
- Server logic: the swallowed `catch {}` is gone; `record.cancelAtPeriodEnd` is set only after Stripe returns `cancel_at_period_end:true` (or the CRM confirms); Stripe failure -> 502 `stripe_cancel_failed`; active paid record with no Stripe sub and no CRM confirm -> 502 `cancel_not_confirmed`; missing/expired record still 404; no-card trial still ok. Log line has no email/key. No fixed idempotency key. Request/response shape is additive only (`currentPeriodEnd`). No analytics, funnel params, sitemap, noindex or protected-winner changes. No lifetime plan exists (BRIEF), so the new 502 for "active with no Stripe sub" cannot hit a lifetime buyer.
- Copy: no em-dashes, no hype, first person "I", UK English, FKGL low. "by hand today" correctly softened to "by hand" (no invented service promise).
- Tests I ran myself: `node --check server.js` ok; login.html inline scripts ok (2); `verify-cancel.mjs` 11/11 pass; T5H-13 1/1 pass; extension-fixes + security-20-pentest + trial-and-cmp 45/46 (only E20, Windows-only, ignored per ROLES). Leftover grep: the only `catch {}` near the handler is at ~6770 in `/api/portal/lookup` (out of scope).

## Issues

1. **Live region is not announced reliably (accessibility; this is the stated reason for `#cancelStatus`).** `#cancelStatus` starts with the `hidden` class (`display:none`), so it is not in the accessibility tree. `showCancelStatus()` writes the text while it is still hidden and only then removes `hidden`. NVDA, JAWS and VoiceOver often skip live regions that appear and get content in the same tick, so a screen reader user may hear nothing on failure, which is the exact failure this action exists to fix. Fix: keep the `<p id="cancelStatus" role="status" aria-live="polite">` always rendered and empty (put the padding/border/colour classes only on when there is text, e.g. toggle a class set, or wrap: an always-present empty live `<div>` containing a styled inner `<p>`), and in `showCancelStatus()` make the box visible first, then set its text (clear it on re-render instead of `display:none`, or clear text and hide only the styling). An empty `role="status"` element with no padding/border takes no visible space.

2. **Wrong fallback copy for no-card trial users.** The cancel button shows for trialing accounts. For a no-card trial the server returns `{ok:true, cancelAtPeriodEnd:true, status:'trialing'}` with no `currentPeriodEnd`, so the green line reads "Auto-renew is off. You keep Pro until your paid period ends." A free trial has no paid period, so this is inaccurate. Fix: pass `data.status` into `showCancelStatus` and, when there is no date and status is `trialing`, say "You keep Pro until your free trial ends." (keep "until your paid period ends" for paid accounts without a date; keep the real date whenever Stripe returns one, which also covers card trials).

Nothing else blocks approval. Do not touch server.js for these fixes.
