# P0-24 exec notes

## Files changed (1)
- `website/uninstall.html` (+62 / -13): all three plan changes applied verbatim.
  1. AT7 label + cleaned `#brokenSiteUrl` input (inputmode=url, autocomplete=off, maxlength=200, placeholder bbc.co.uk); new optional `#uninstallEmail` field with `#uninstallEmailHelp`.
  2. `#billingWarning` (amber box, "Removing the extension does not cancel a paid plan." + Customer Portal link) above the buttons; buttons relabelled "Send reason" / "Cancel my renewal" (aria-describedby=billingWarning); AT5 ack text with role=status; new `#uninstallTicketMsg` (role=status).
  3. Script: GA4 event now `extension_uninstalled_feedback` with `{ reason }` only; `toDomain()` sanitiser; optional same-origin POST to `/api/support` (category `uninstall`) only when an email is given and valid.

No server, extension, sitemap, nav or template change. Not committed.

## Deviations
- None to the copy or code. Class check: `bg-amber-50` and `border-amber-300` exist in `sweepr-tailwind.min.css`. `mb-0` does not exist in the built CSS, but the preflight already sets `p{margin:0}`, so it is a harmless no-op; kept as planned.

## Tests
- Inline script syntax (`new Function` on 2 scripts): ok.
- Greps: `site: site` 0; `{ reason: reason }` 1; billing warning 1; `category: 'uninstall'` 1; `noindex, nofollow` 1; em-dash 0. `git diff --stat`: only website/uninstall.html.
- toDomain: `https://www.bbc.co.uk/news?x=1`->`bbc.co.uk`, `me@mail.com`->``, `bbc.co.uk/path`->`bbc.co.uk`, `hello there`->``, ``->``. All as expected.
- FKGL (computeFkglFromHtml): 5.72 (baseline 5.71, limit 8.5).
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node --test extension-fixes + security-20-pentest + trial-and-cmp`: 45/46 pass; only failure E20 (Windows packaging, ignore per ROLES).
- `run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip LIVE_PROD). The 4 failures are all the :4173 audit dashboard tests (T1-28, T2-32, T3-18, T4-09) with `fetch failed` (no dashboard server on localhost:4173 in this sandbox); unrelated to this change. T1-13 and T4-06 (the /uninstall tests) pass.
- Test side effects (data/*.json, extension/_metadata) left for the reviewer to discard before commit.

## Iteration 1 (fixes for review-1.md)

1. Redundant link: `#billingWarning` "Customer Portal" is now `<strong>` text, not an `<a>`. `href="/login"` count in website/uninstall.html went 5 -> 4. The "Cancel my renewal" button keeps `href="/login"` and `aria-describedby="billingWarning"`.
2. Live regions: `#uninstallAck` and `#uninstallTicketMsg` lost `role="status"` and now sit inside an always-rendered `<div role="status" aria-live="polite" style="margin-top:0">`. Ids and `hidden` toggling unchanged. Spacing: the form's `space-y-4` would give the empty wrapper a 1rem top margin (the selector only skips the `[hidden]` attribute, not the `.hidden` class), so the wrapper sets `margin-top:0` inline (CSP allows 'unsafe-inline' styles; no Tailwind `!mt-0`/`mb-0` in the compiled CSS) and each `<p>` carries `m-0 mt-4` (`.mt-4` comes after `.m-0` in sweepr-tailwind.min.css, so top = 1rem, bottom = 0). Visual result matches before: no gap when both are hidden, 1rem above each when shown.

Tests: inline script parse 2/2 ok; technical-seo-audit PASS; e2e tier 1: only T1-28 fails (:4173 dashboard, no server here), T1-13 ok; tier 4: only T4-09 fails (:4173), T4-06 ok.
Note: tests rewrote data/*.json; I could not run `git checkout -- data/` (blocked by permission classifier), so the reviewer's pre-commit cleanup step still applies. `git status` currently shows only website/uninstall.html modified.
