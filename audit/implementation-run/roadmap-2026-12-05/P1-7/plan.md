# P1-7 plan: Stop retargeting segments on /order and /tools; rename and disclose the event on /vs

Lane worktree: `/home/claude/wt/L3` (HEAD ecd8ace). Planner did not edit code.

## Goal and audit findings closed
`website/nav.js` (currently lines ~616-633, block headed `// Stage-Gated First-Party Retargeting Audience Segmentation`) fires `retargeting_audience_hit` for visitors without a licence key with three segments: `TestLab_Runners_NoPurchase` (/tools/*, /tools/test-lab, /test-lab), `Order_Page_Abandoners` (/order, /checkout), `Competitor_VS_Readers` (/vs/*, /campaigns/*). This action:
- deletes the /tools and /order segments (TR-147, TR-152, TR-89);
- renames the remaining /vs event to `audience_segment_seen`, same payload (TR-73);
- updates the /privacy disclosure to match (TR-73).

Findings closed:
- `order`: privacyPricing "Tracking on checkout: ... retargeting_audience_hit 'Order_Page_Abandoners' fires on every page load" (the retargeting half only; the GA4 half is not in scope). Also its registryConflict CRM-event-retargeting_audience_hit (TR-89). The `order` action "Stop pre-purchase lead capture and checkout retargeting" is only partly covered: the nav.js part. captureOrderLead and GA4 on /order are not in scope.
- `tools`: uxLawIssues Cognitive Bias "website/tools/index.html:168 vs website/nav.js ... TestLab_Runners_NoPurchase"; privacyPricing "'Zero browsing history logged' / 'never log' while /tools/* visitors are put in a retargeting audience" (retargeting half only; GA4 half remains); registryConflict TR-147.
- `tools__test-lab`: privacyPricing "Visitors tagged TestLab_Runners_NoPurchase for retargeting"; registryConflict TR-152.
- `vs__adblock-plus`, `vs__adguard-extension`, `vs__brave-shields`, `vs__ghostery-privacy-ad-blocker`, `vs__pie-adblock`, `vs__total-adblock`, `vs__windscribe-robert-adblock` (TR-73 pages) and `vs__ublock-origin-lite`: privacyPricing "Page claims or implies no browsing data leaves the browser, but the site tags every /vs/ reader into a retargeting audience". Resolved by rename plus disclosure, which is the TR-73 remedy.
- `vs` (hub): privacyPricing "Retargeting segment fires on /vs/*" (the hub itself never fired; children now use the neutral, disclosed event).
- `privacy`: privacyPricing "Event named retargeting_audience_hit with segments like 'Order_Page_Abandoners' contradicts 'Zero Third-Party Advertising Pixels' framing". Note: its registryConflict (TR-98, rename-only) was REJECTED. We do not do a rename-only fix: the rename happens only alongside stopping two of the three segments, as TR-73 + TR-89/147/152 require.

## Step 0 (TR-89 precondition): CRM read check. RESULT, recorded by the planner
Checked the whole worktree with `git grep -n "retargeting_audience_hit\|Order_Page_Abandoners\|TestLab_Runners\|Competitor_VS\|audience_segment"` (excluding audit HTML):
- Only emitter: `website/nav.js` (the block above).
- server.js:8498-8560 `/api/analytics/event` is generic: any event name goes to GA4 (only if consented) and to the external CRM as `ga4_<eventName>` via `reportToSweeprCrm('/v1/telemetry/event', ...)`. No server code reads any segment value.
- `scripts/reinvestment-stage-gate.mjs:238-242` holds a static list `retargetingAudiencesConfigured: ['TestLab_Runners_NoPurchase','Order_Page_Abandoners','Competitor_VS_Readers']` that is only written out to `data/reinvestment-stage-gate-report.json` and `data/reinvestment-allocation.json`. Nothing reads that key (`git grep retargetingAudiences` shows only the script and generated JSON). It is a label list, not a query.
- No test, scheduled script (`scripts/`, `package.json`), or other job reads `Order_Page_Abandoners`.
- The CRM itself (sweepr_crm, external service on Railway) is NOT in this repository, so its saved queries/win-back jobs on `ga4_retargeting_audience_hit` cannot be checked here. That is the owner step below.
Executor: copy this result into exec.md.

## Exact changes

### 1. `website/nav.js` (1 file)
Locate by content (do not trust line numbers):
```js
      // Stage-Gated First-Party Retargeting Audience Segmentation
      const hasProKey = Boolean(localStorage.getItem('sweepr_license_key') || localStorage.getItem('deepblock_license_key'));
      if (!hasProKey) {
        let audienceSegment = '';
        if (currentPath === '/tools/test-lab' || currentPath === '/test-lab' || currentPath.startsWith('/tools/')) {
          audienceSegment = 'TestLab_Runners_NoPurchase';
        } else if (currentPath === '/order' || currentPath === '/checkout') {
          audienceSegment = 'Order_Page_Abandoners';
        } else if (currentPath.startsWith('/vs/') || currentPath.startsWith('/campaigns/')) {
          audienceSegment = 'Competitor_VS_Readers';
        }
        if (audienceSegment) {
          window.sweeprTrackEvent('retargeting_audience_hit', {
            audience_segment: audienceSegment,
            page_path: currentPath
          });
        }
      }
```
Replace with:
```js
      // First-party page-group count for comparison pages (disclosed on /privacy, TR-73).
      // No segment on /tools or /order (TR-89, TR-147, TR-152): begin_checkout without purchase is the abandon signal.
      const hasProKey = Boolean(localStorage.getItem('sweepr_license_key') || localStorage.getItem('deepblock_license_key'));
      if (!hasProKey && (currentPath.startsWith('/vs/') || currentPath.startsWith('/campaigns/'))) {
        window.sweeprTrackEvent('audience_segment_seen', {
          audience_segment: 'Competitor_VS_Readers',
          page_path: currentPath
        });
      }
```
Notes:
- Keep `/campaigns/` in the condition: it is part of the existing `Competitor_VS_Readers` segment and TR-73 says keep the segment values. Only the /tools and /order+/checkout branches are deleted (TR-147 "Delete the /tools/* branch ... only"; TR-89 "delete the /order and /checkout branch").
- Keep the `hasProKey` gate, the `audience_segment` and `page_path` keys and the value `Competitor_VS_Readers` unchanged.
- Do not touch `page_view_verified`, `cta_click`, `install_started`, or any other event, nor `sweeprTrackEvent` itself.
- Do not bump `nav.js?v=20261205` across the 132 HTML files (already today's version; out of scope).

### 2. `website/privacy.html` (1 file)
Locate in section "4. Who else handles your data":
```
I tag some visits by page group, such as comparison pages or the order page, to see where people stop. These tags stay in Google Analytics with the rest of my site stats.</li>
```
Replace with:
```
On comparison pages I record which page group you viewed (no personal data) to measure interest. I do not tag visits to the order page or my free tools. This count goes with the rest of my site stats (see Site visits and clicks above).</li>
```
Why the second and third sentences differ from the old copy: the old "stay in Google Analytics" is inaccurate. server.js sends every `/api/analytics/event` to the CRM as `ga4_<event>` (with path, no ID) and to Google only with consent; the "Site visits and clicks" row of the "What leaves your browser" table already discloses exactly that. The first sentence is the action's approved copy verbatim.

Optional, only if the executor confirms it reads cleanly: none. Do not change the "Last updated: 5 December 2026" line (already today).

### 3. `scripts/reinvestment-stage-gate.mjs` (1 file; the in-repo "CRM query" list, TR-73 "update CRM queries in the same release")
Locate:
```js
  retargetingAudiencesConfigured: [
    'TestLab_Runners_NoPurchase',
    'Order_Page_Abandoners',
    'Competitor_VS_Readers'
  ],
```
Replace with:
```js
  audienceSegmentsConfigured: [
    'Competitor_VS_Readers'
  ],
```
Do NOT run this script (it rewrites data/*.json). Do NOT edit `data/*.json` or `audit/data-reports/*.json` snapshots (generated; data/ must never be committed).

Total files changed: 3 (website/nav.js, website/privacy.html, scripts/reinvestment-stage-gate.mjs).

## Guardrails to honour (quoted)
- TR-89: "Before removal, check the CRM and any scheduled job for reads of audience_segment 'Order_Page_Abandoners' and record the result. Then delete the /order and /checkout branch in nav.js:483-499. Keep begin_checkout without purchase as the abandon signal. Verify: loading /order fires no retargeting_audience_hit in DebugView."
- TR-147: "Delete the /tools/* branch in nav.js:487-489 only. Keep test_lab_benchmark_completed (test-lab.html:643) and test_lab_referral_shared. Verify /tools pages fire no retargeting_audience_hit."
- TR-152: "Same edit as TR-147 (one nav.js change covers both). Keep test_lab_benchmark_completed and test_lab_referral_shared."
- TR-73: "Rename the event to a neutral name (e.g. audience_segment_seen); keep the audience_segment and page_path payload and the segment values. Disclose it on /privacy. Update CRM queries in the same release."
- TR-24 / TR-98 (Reject): no rename-only fix elsewhere; do not add the event to /faq or anywhere else.
- House style: no em-dashes, plain UK English, first person, brand "Sweepr DeepBlock".
- Do NOT change: `website/order.html` (begin_checkout at ~1551 stays), `website/tools/test-lab.html` (test_lab_benchmark_completed ~650, test_lab_referral_shared ~706 stay), server.js, any title/h1/slug/canonical, sitemap, noindex.

## Tests
1. `node --check website/nav.js && node --check scripts/reinvestment-stage-gate.mjs`
2. Leftover grep (expect only audit HTML/report files and data/ snapshots, no website/ or scripts/ hits):
   `git -C /home/claude/wt/L3 grep -n "retargeting_audience_hit\|Order_Page_Abandoners\|TestLab_Runners_NoPurchase" -- website scripts server.js tests`
3. Kept events still present: `git grep -n "begin_checkout" website/order.html; git grep -n "test_lab_benchmark_completed\|test_lab_referral_shared" website/tools/test-lab.html` (each must match).
4. Small node check: run the new nav.js block logic against paths `/order`, `/checkout`, `/tools/test-lab`, `/test-lab`, `/tools/browser-ram-calculator`, `/vs/adblock-plus`, `/campaigns/uk-ad-load-index`, `/vs` and assert only the /vs/ and /campaigns/ paths produce `audience_segment_seen` with `audience_segment: 'Competitor_VS_Readers'` (extract the condition or stub window/localStorage and eval the snippet).
5. `grep -c "—" ` on the changed privacy.html line: no new em-dashes; `grep -n "On comparison pages I record which page group you viewed" website/privacy.html` matches once.
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
7. `node scripts/technical-seo-audit.mjs` (sanity; nav.js is site-wide). The e2e tier suite is not required (no nav/template markup change), but run `node tests/e2e-seo-master/run-all.mjs --tier=1` if time allows.
After tests: `git -C /home/claude/wt/L3 checkout -- data/ && rm -rf /home/claude/wt/L3/extension/_metadata`.

## Owner steps (cannot be done here)
1. In the external sweepr_crm service (Railway), search saved queries, segments and any win-back/scheduled job for `ga4_retargeting_audience_hit` or audience_segment `Order_Page_Abandoners` / `TestLab_Runners_NoPurchase`; delete those and repoint any `Competitor_VS_Readers` query to `ga4_audience_segment_seen`, on the same day this ships (TR-73, TR-89). Use `begin_checkout` without `purchase` as the /order abandon signal.
2. In GA4 (G-01MNBQSL9K), repoint any audience/exploration on `retargeting_audience_hit` to `audience_segment_seen`, and after deploy check DebugView: /order and /tools/test-lab fire no `retargeting_audience_hit`; /vs/adblock-plus fires `audience_segment_seen`.
Status after review: "partial" (code and disclosure done; external CRM/GA4 check is the owner step).

## Pages likely to change grade (conservative)
- None expected to move a letter. `order` (F) keeps pre-tick/£1.99/GA4/lead-capture issues; `tools__test-lab` (F) keeps the rigged 8/8 issue; `tools` (D) keeps the GA4 half of its privacy claim conflict; `privacy` (D) has other code/copy mismatches; the 8 `vs__*` pages (C) and `vs` (D) keep their other issues.
- Record as `resolved` (grade unchanged): order "retargeting_audience_hit on checkout"; tools "TestLab_Runners_NoPurchase segment (Cognitive Bias)"; tools__test-lab "TestLab_Runners_NoPurchase segment"; privacy "retargeting_audience_hit naming"; each vs__* "undisclosed retargeting audience on /vs/".
