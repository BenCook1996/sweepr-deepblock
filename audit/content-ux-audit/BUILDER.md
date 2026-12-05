# Report Builder brief (Phase 5)

Build `sweepr-audit-report.html` in the repository root, compiled ONLY from files in `.audit-cache/`. Never modify any other source file.

## Inputs
- `manifest.json` (142 pages), `pages/<slug>.json` (one per page), `consistency.json`, `journeys.json`, `tribunal.json`, `verification.json`, `scorecards.json` (site-wide 10-principle and 34-law matrices + pillar grades + overall grade + top 5 fixes, computed in `summary.json`), `actions.json` (deduplicated P0/P1/P2 roadmap), `render-digest.md`, `protected-registry.json`, `spec.md` (the required sections).
- Use `summary.json` for every headline number; do not recompute differently.

## Output requirements (from spec.md section 5)
Single self-contained HTML file: embedded CSS + vanilla JS, NO external requests of any kind (no CDN, no web fonts, no images by URL; inline SVG only if needed). Embed the data as one JSON object in a `<script type="application/json" id="data">` block (escape `</` as `<\/`) and render with vanilla JS.

Six sections, with sticky in-page navigation:
1. **Executive Dashboard**: overall site grade (A-F) and the 5 pillar grades, with the strict rubric visible (A..F definitions); summary metrics (pages audited, AI tells found, Swap Test failures, content pieces iterated, UX law violations, changelog conflicts resolved); "Top 5 Highest-Impact Fixes"; Cross-Page Inconsistencies Log (from consistency.json, sortable by severity).
2. **Pillar-by-Pillar Breakdown & Interactive Scorecards**: per pillar grade, rationale, systemic patterns. A filterable 10-principle scorecard (filter by category: Clarity & Structure / Relevance & Intent / Voice, Tone & Empathy, and by Pass / Needs Work / Fail) and a filterable 34-law scorecard (filter by category: Perception & Grouping / Memory, Attention & Decisions / System & Design Principles / Interaction Mechanics & Conversion Friction, and by status). Each row: status, number of pages affected, worst examples (page links that jump to the explorer), fix.
3. **SaaS Lifecycle & Journeys**: 6-stage scorecard with grades + the 4 SaaS concept findings; the 3 journeys as step timelines with drop-off risk badges.
4. **Changelog Conflict & Tribunal Log**: every ruling with Challenger, Defender (with changelog reference) and Judge verdict badge (Approve / Reject / Approve with Guardrails) + guardrails; filter by verdict.
5. **Page-by-Page Audit Explorer**: every one of the 142 pages. Filter by grade, by group, by text search; collapsible cards. Card header: grade, URL, file path, summary. Inside: AI tells & Swap Test failures as "Before -> Final Iterated Rewrite" pairs with the 1-line Editorial Iteration Note; Proof-of-Work opportunities; ONLY Failed/Needs Work principles and laws; responsive, privacy/pricing, lifecycle, technical/SEO issues; "What to Delete / Cut"; registry conflicts with their tribunal verdict.
6. **Prioritized Action Plan**: P0 / P1 / P2 groups; each item: target pages/files, pillar/principle, effort, impact, tribunal guardrails (if any), exact fix. Filter by priority, pillar, effort, impact.

## Quality bar
Executive-grade, calm, readable: light theme, one accent colour, system font stack, generous whitespace, max ~1200px content width, tables scroll inside their own container (0 horizontal page overflow at 390px), WCAG AA contrast, visible focus states, keyboard-operable filters and toggles (buttons, not divs), print styles. Grade badges: A green, B teal, C amber, D orange, F red, with the letter always visible (not colour alone). No emoji, no decorative gradients. Include a header line: "Audit of the repository at commit <git HEAD short sha> on branch audit-regrade-2026-12-04, 4 Dec 2026; rendered at 1440/768/390 on a local server." and a short methods note (how pages were rendered, what could not be measured: live CrUX, Search Console, store data, emails sent by the external CRM).
Test it: open with headless Chrome at 1440 and 390 widths, check 0 console errors, 0 horizontal overflow, every filter works, every one of the 142 pages appears in the explorer. Report the file size.
