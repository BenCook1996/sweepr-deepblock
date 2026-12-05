# P1-7 exec notes

Lane: /home/claude/wt/L3. Not committed.

## Step 0 (TR-89 precondition) result (copied from plan)
- Only emitter of retargeting_audience_hit: website/nav.js.
- server.js `/api/analytics/event` is generic: any event goes to GA4 (consent only) and to the external CRM as `ga4_<eventName>`. No server code reads any segment value.
- scripts/reinvestment-stage-gate.mjs held a static label list `retargetingAudiencesConfigured` written only to data/*.json; nothing reads it.
- No test, scheduled script or package.json job reads Order_Page_Abandoners.
- The external sweepr_crm (Railway) is not in this repo; its saved queries/win-back jobs cannot be checked here (owner step).

## Files changed (3)
1. website/nav.js: replaced the "Stage-Gated First-Party Retargeting Audience Segmentation" block (18 lines) with a 9-line block that fires `audience_segment_seen` {audience_segment: 'Competitor_VS_Readers', page_path} only for /vs/* and /campaigns/* when no licence key. /tools/*, /test-lab, /order, /checkout branches deleted.
2. website/privacy.html: section 4 "No advertising pixels" item, page-group sentence replaced with the plan's copy (1 line).
3. scripts/reinvestment-stage-gate.mjs: `retargetingAudiencesConfigured` (3 values) -> `audienceSegmentsConfigured: ['Competitor_VS_Readers']`. Script not run.

## Deviations
None.

## Tests
1. node --check nav.js and reinvestment-stage-gate.mjs: pass.
2. Leftover grep (website scripts server.js tests) for retargeting_audience_hit / Order_Page_Abandoners / TestLab_Runners_NoPurchase: 0 hits.
3. Kept events: begin_checkout in order.html (1), test_lab_benchmark_completed / test_lab_referral_shared in test-lab.html (2 lines): pass.
4. Logic check (extracted block, stubbed window/localStorage): 16/16 pass (8 paths x with/without licence key; only /vs/adblock-plus and /campaigns/uk-ad-load-index fire audience_segment_seen with Competitor_VS_Readers, none fire with a key).
5. privacy.html: new sentence present once; 0 em-dashes on the changed line.
6. node --test extension-fixes + security-20-pentest + trial-and-cmp: 45/46 pass; 1 fail = E20 (Windows-only Safari/store packaging, ignored per ROLES).
7. technical-seo-audit.mjs: PASS (100% compliance line).
8. e2e tier 1 (optional): 27/28 pass; fail T1-28 is "fetch failed" on localhost:4173 audit dashboard (external server not running; environmental, unrelated).
Cleanup done: data/ restored, extension/_metadata removed.
