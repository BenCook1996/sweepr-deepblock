# Content, design and UI/UX audit (4 Dec 2026)

Page-by-page audit of all 142 pages of sweeprdeepblock.com (133 HTML files plus checkout, error, extension and app pages), rendered at 1440, 768 and 390 px. The compiled report is `../dashboards/sweepr-audit-report.html` (also at the repo root as `sweepr-audit-report.html`).

Result: overall site grade F; pillars A F, B D, C C, D D, E F; 18 F, 79 D, 45 C pages; 1,698 copy rewrites through a draft, critique and refine loop; 439 changelog conflicts ruled on by a 3-role tribunal; 81 roadmap actions (31 P0).

| File | What it is |
| --- | --- |
| `spec.md` | The audit brief as written by the owner |
| `BRIEF.md`, `CRITIC.md`, `TRIBUNAL.md`, `VERIFY.md`, `BUILDER.md` | Instructions each role worked from |
| `manifest.json`, `batches.json` | Every page audited and how pages were split between auditors |
| `protected-registry.json` | Protected SEO fields, CRM hooks and changelog entries |
| `render/`, `render-digest.md` | Rendered measurements per page and viewport |
| `pages/<slug>.md` / `.json` | One audit per page: grade, issues, before -> final rewrites, delete list, actions |
| `consistency.md`, `journeys.md` | Cross-page contradictions; lifecycle and the 3 user journeys |
| `conflicts.json`, `tribunal.md` / `.json` | Registry conflicts and the Challenger / Defender / Judge rulings |
| `verification.md` / `.json` | Independent verifier's corrections |
| `summary.json`, `scorecards.json`, `actions.json` | Grades, 10-principle and 34-law scorecards, roadmap |
| `build-report.mjs` | Rebuilds the report: `node audit/content-ux-audit/build-report.mjs` (writes `audit/sweepr-audit-report.html`) |

Screenshots (12 MB) are not committed; they are in the separate `audit-cache-2026-12-04.zip`.
