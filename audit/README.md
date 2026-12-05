# Audit archive

Snapshot of every audit produced for `sweeprdeepblock.com` (Sweepr DeepBlock), taken 2026-12-04. Files here are **copies**. The live originals stay where the server, scripts, and tests expect them, so do not move them.

| Folder | Contents | Live original |
| --- | --- | --- |
| `dashboards/` | `sweeprdeepblock-master-seo-audit.html` (14-pillar master audit, 593/1,400 baseline, 1,365 projected), `content-effort-audit.html` (content effort / information gain audit, 62 then 78/100), `sweepr-deepblock-scorecard.html`, `sweepr-audit-report.html` (4 Dec page-by-page content, design and UI/UX audit of all 142 pages, overall F) | repo root (served on `http://localhost:4173` by the `SWEEPR_Audit_4173` scheduled task) |
| `content-ux-audit/` | Sources behind `sweepr-audit-report.html`: per-page audits, rewrites, tribunal rulings, journeys, scorecards, roadmap and the build script (see its README) | `.audit-cache/` (local working folder) |
| `master-seo-audit/` | The 5-milestone report set behind the master audit: M1 discovery (GSC/CRM, technical, source of truth), M3 pillar grading and matrices, M4 roadmap with ready-to-paste patches, gate reviews, M5 dashboard build | `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\` |
| `implementation-run/` | Records of the run that executed the audit roadmap (P0 to P4): `PROJECT.md`, `progress.md`, Victory Auditor and Sentinel handoffs, plus `OPERATOR_CHECKLIST.md` and `notes.md` snapshots | `OPERATOR_CHECKLIST.md`, `notes.md` in repo root |
| `logs/` | `TECHNICAL_SEO_AUDIT_LOG.md`, `SECURITY_AUDIT_LOG.md`, `AD_FILTER_PIPELINE_LOG.md` | repo root |
| `data-reports/` | Machine-generated reports: security audit, daily SEO audit, GSC strike zone, GSC/GA4 sync, consolidation health, reinvestment gate, CRO funnel, intent gaps | `data/` |
| `earlier-audits/` | Walkthrough of the first content-effort audit | n/a |

Start with `dashboards/sweeprdeepblock-master-seo-audit.html`, then `master-seo-audit/m4_roadmap_patches_copy.md` for the exact patches.
