---
description: Read-only weekly GSC & GA4 organic search anomaly, cannibalization, and AI referral digest for sc-domain:sweeprdeepblock.com
---

# Weekly GSC & GA4 Anomaly + Cannibalization Digest (Read-Only)

Run a **READ-ONLY** weekly organic search & analytics check for `sc-domain:sweeprdeepblock.com`. Never modify repo HTML files, `website/sitemap.xml`, or push git commits.

1. Query live Google Search Console Search Analytics API (`dimensions: ['date']`, `['date','device']`, `['query','page']`, `['searchAppearance']`) for the last 28 days + 7-day post-update window, and inspect `website/sitemap.xml` indexation status.
2. Filter `google.com/goto` fake-click anomalies (flag any day with 2x+ click spike on flat impressions and Position > 10).
3. Enforce the 7-day Core Update wait rule before diagnosing drops; split Non-Branded vs. Branded traffic and Generative AI impressions (4–6+ word fan-outs).
4. Compute Site-Wide Indexation Ratio (`>= 90%` Healthy, `61–89%` Cleanup, `<= 60%` Alarm), Covered vs. Uncovered query cluster split, Click Decay Grade, Quick-Wins (pos 4–15), and 24-hour / multi-URL cannibalization pairs.
5. Query live GA4 (`properties/559863555`) checking `chatgpt.com`, `perplexity.ai`, `claude.ai`, `gemini.google.com` referrals, average session duration, and bot-filter leakage before `BOT_UA_RE`.
6. Verify CRM `/gsc/insights` matches live GSC (confirm zero 12x–32x rollup inflation) and append a dated weekly summary to `notes.md` + `POST /api/crm/seo/changelog?project=deepblock` (category: `weekly_digest`).
