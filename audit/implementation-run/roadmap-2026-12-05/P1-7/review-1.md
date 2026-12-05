# P1-7 review 1

Verdict: APPROVED

Checked: `git -C /home/claude/wt/L3 diff` (3 files: website/nav.js, website/privacy.html, scripts/reinvestment-stage-gate.mjs), plan.md, exec.md, action P1-7, TR-73/89/147/152 guardrails.

Findings
- Audit finding fixed on every target: /order, /checkout, /tools, /tools/*, /test-lab no longer fire any segment event; /vs/* (and /campaigns/*) fire `audience_segment_seen` with unchanged `audience_segment: 'Competitor_VS_Readers'` and `page_path` payload, gated on no licence key. Reviewer's own logic harness (eval of the live block, 10 paths x with/without key): 20/20 pass.
- TR-89 precondition recorded (exec.md Step 0); begin_checkout kept in order.html. TR-147/152: test_lab_benchmark_completed and test_lab_referral_shared kept. TR-73: renamed, payload and value kept, disclosed on /privacy; CRM/GA4 query update is an owner step (external service not in repo). No rename-only fix elsewhere (TR-24/98 respected).
- Leftovers: `git grep` for retargeting_audience_hit / Order_Page_Abandoners / TestLab_Runners_NoPurchase / retargetingAudiencesConfigured finds only audit/ snapshots and generated data/*.json. server.js `/api/analytics/event` is generic (no event allowlist), so the new name is accepted.
- Privacy copy: first sentence is the action's approved copy verbatim; "see Site visits and clicks above" points to a real row (privacy.html:207) that discloses the CRM copy, so the old inaccurate "stay in Google Analytics" claim is corrected. No em-dashes, first-person, plain UK English, short sentences.
- No protected winner, title, h1, slug, canonical, sitemap or noindex touched. No markup or accessibility change beyond one text node.
- Tests (run by reviewer): node --check nav.js + reinvestment-stage-gate.mjs OK; node --test extension-fixes + security-20-pentest + trial-and-cmp 45/46 (only E20, Windows-only, ignored); technical-seo-audit PASS 100%.

Non-blocking notes (no change required)
1. The event still fires on /campaigns/*, while /privacy says "On comparison pages". In practice no /campaigns page exists (uk-ad-load-index.html is not in the repo; renewal-shock-switcher redirects to /vs/total-adblock), so the disclosure is accurate today. If a campaign page is ever published, widen the /privacy sentence or drop /campaigns/ from the condition.
2. data/reinvestment-*.json still holds the old `retargetingAudiencesConfigured` key until the script is next run; generated, unread, and must not be committed.

Owner step: in sweepr_crm (Railway) and GA4, delete queries/jobs on `ga4_retargeting_audience_hit` for Order_Page_Abandoners / TestLab_Runners_NoPurchase, repoint Competitor_VS_Readers to `audience_segment_seen` on release day, then confirm in DebugView.
