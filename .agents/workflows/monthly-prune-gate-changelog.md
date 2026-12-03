---
description: Draft-only monthly Prune-Before-Launch Gate, HTTP 410 recrawl check, and CRM SEO Changelog correlation audit
---

# Monthly Prune-Gate, `410` Recrawl & CRM Changelog Correlation Review (Draft-Only)

Run a **DRAFT-ONLY** monthly site quality & changelog audit for `c:\Users\Benjamin\Downloads\adblocker`. Do NOT push to `main`, alter live production routes, or mutate `website/sitemap.xml` directly.

1. Compare `git log -n 40 --oneline` against Railway CRM `GET /api/crm/seo/changelog?project=deepblock&limit=200`. Flag any structural deploy missing a CRM changelog entry.
2. Evaluate every open 30–90 day SEO change against Gary Illyes timing benchmarks (New URL ~20h, Sitemap ~1d, Title/snippet 1–2d, Canonical 1–3w, Known refresh ~1m, Core Update 3–6+m) and record outcomes in CRM + `notes.md`.
3. Verify the Prune-Before-Launch Gate: confirm `curl -sI` returns `HTTP 410 Gone` for purged `/site/*`, `/glossary/*` children, `/stories/*`, stub `/setup/*`, `/llms.txt`, and `sweepr-vpn-*` URLs, `0` internal links to `/site` or `410`s, and `0` legacy `sitemap-consolidations.xml` / `sitemap-sites.xml` entries in GSC.
4. Check GSC External Links + CRM DataForSEO backlinks before recommending any new removal (`301` only if genuine external links exist; otherwise `410`). Confirm GSC Disavow remains empty unless an active unnatural-links Manual Action exists.
5. Output ONLY draft-only PR patches (`node scripts/daily-seo-pagespeed-audit.mjs --draft-pr 0`) or a `Wave 1+` content brief queue (10–20 PAA pages max per batch, strictly post-purge) and protect ranking/converting winners (`1337x`, `thorium`, `brave-macos-apple-silicon`, `fandom`, `geeksforgeeks`, `investing-tradingview`).
