# P0-24 review 1

Verdict: CHANGES REQUESTED (2 issues, both small). The core fix is right and the tests pass.

## What I checked (passes)
- Diff touches only `website/uninstall.html`. No sitemap, IndexNow, nav, server or extension change. `noindex, nofollow` kept (1). TR-158 kept: URL, canonical and `extension/background.js` untouched.
- TR-157: event name `extension_uninstalled_feedback` and `reason` kept; GA4 payload is now `{ reason }` only. No new reason values, so no bucket mapping is due. No leftover `site:` param anywhere (grep of website/, server.js, tests).
- Copy matches the critic-approved finals word for word: AT3 (warning + "Send reason" / "Cancel my renewal"), AT5 (ack), AT7 (field label). 0 em-dashes. FKGL 5.72 (exec), T1-13 passes. Facts match BRIEF canon (14-day refund, cancel at /login). "/login" is titled "Customer Portal", so the name in the warning is right.
- Warning sits above the buttons in source order, so it shows above them on mobile too.
- `/api/support` (server.js:7868) needs same origin + valid email + subject + message; the POST sends all four, `category: 'uninstall'` (under 64 chars). Fetch only runs with a valid email. `toDomain` rejects `@`, strips path/query/`www.`. Ticket message uses `textContent`, so no injection.
- Tests I ran: inline script parse ok (2 scripts); `technical-seo-audit.mjs` PASS; unit suites 45/46 (only E20, Windows packaging, ignored); e2e tier 1: 27/28, tier 4: 13/14 + 1 skip. Only failures are the :4173 dashboard tests (T1-28, T4-09), no server in this sandbox. T1-13 and T4-06 pass.

## Issues

1. **New redundant link makes an open audit finding worse.** The page already fails "Eliminate Redundancy" (Customer Portal linked twice). The new `#billingWarning` adds a third `/login` link ("Customer Portal") directly above the "Cancel my renewal" button that goes to the same place. The AT3 final only needs the words "cancel in the Customer Portal", not a link. Fix: make "Customer Portal" plain text (or `<strong>`), drop that `<a>`. Keep `aria-describedby="billingWarning"` on the button, and keep the button's `a[href="/login"]` (T4-06 needs one inside `#uninstallForm`; it will still be there).

2. **Live regions may not be announced.** `#uninstallAck` and `#uninstallTicketMsg` carry `role="status"` but start as `display:none` (`hidden`). Many screen readers do not announce a live region that only appears when it is un-hidden, so blind users may get no confirmation. Fix: wrap both `<p>`s in an always-rendered container, e.g. `<div role="status" aria-live="polite" class="space-y-2">...</div>`, and remove `role="status"` from the two `<p>`s. Keep the ids and the `hidden` class toggling exactly as now (T4-06 checks `#uninstallAck` loses `hidden`). Check the wrapper adds no visible gap when both are hidden (`space-y-*` on hidden children is fine; if `gap`/margin shows, use no class).

Re-run after fixes: inline script parse, `grep -c 'href="/login"' website/uninstall.html` (should be one fewer than now), and `node tests/e2e-seo-master/run-all.mjs --tier=1,4` (T1-13, T4-06).
