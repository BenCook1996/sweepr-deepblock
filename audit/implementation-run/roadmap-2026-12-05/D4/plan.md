# D4 plan: redirect the 2 duplicate FAQ pages now (owner decision 14, closes P2-13)

Worktree: /home/claude/wt/DEC (branch owner-decisions, HEAD c08c6f0). Planner did not edit code. Dry run done in a throwaway
`git worktree add --detach /tmp/base-D4 HEAD` (removed afterwards; no stash used).

## Goal and findings closed
- Action P2-13 "Settle held FAQ duplicates at the gate review" (targets website/faq/14-day-refund-policy.html, website/faq/sweepr-deepblock-vs-ublock-origin-lite.html).
- Page audits: faq__14-day-refund-policy (grade C) and faq__sweepr-deepblock-vs-ublock-origin-lite (grade D) duplicate the protected /refund and /vs/ublock-origin-lite. Registry conflict TR-19 / CL-P0-3 ("Drop /faq/14-day-refund-policy from the held set"; "301 /faq/sweepr-deepblock-vs-ublock-origin-lite -> /vs/ublock-origin-lite at gate").
- Owner decision 14 (DECISIONS.md, 5 Dec 2026): "REDIRECT the 2 duplicate FAQ pages now (apply the prepared gate patch)". This OVERRIDES the TR-19 timing clause "decide at the gate review (~24 Dec), not before". Record that override in exec.md.

## Dry-run result: `git apply --3way --check` of audit/implementation-run/gate-P2-13-faq-duplicates.patch on HEAD
| File | Hunks | Result |
|---|---|---|
| scripts/faq-next-steps.mjs | 3 (header comment; drop `'sweepr-deepblock-vs-ublock-origin-lite'` CONFIG entry; drop `'14-day-refund-policy'` CONFIG entry) | clean |
| server.js | 2 (EXPLICIT_CONSOLIDATION_REDIRECTS +2; KEPT_HTML_ROUTES -2) | clean (KEPT hunk lands with offset, now ~line 2832) |
| website/faq/14-day-refund-policy.html | delete | FAILS: file changed since patch built (P1-18/P1-22/P2-1/P2-4 etc.). Needs manual `git rm`. |
| website/faq/sweepr-deepblock-vs-ublock-origin-lite.html | delete | FAILS: same reason. Needs manual `git rm`. |
| website/faq/index.html | 2 (JSON-LD FAQPage trim at :49; delete 2 cards at :154) | CONFLICT, both hunks. P2-4 already removed the whole FAQPage node from the hub (JSON-LD is now BreadcrumbList only), and P1-18/P2-1/P2-2 regrouped the hub into 4 `<section>`s (Price and billing / Privacy / Browsers / Features) with `<h3>` cards. The patch's version is the old flat 12-card grid. Resolve by taking OURS (current HEAD) for the whole file, then hand-edit the 2 cards (step 4). |

So 3 of 5 files need manual resolution: the 2 deletions (trivial) and the hub (take ours + hand edit).

## Exact changes (in /home/claude/wt/DEC)

1. Apply the clean parts:
   `git -C /home/claude/wt/DEC apply --3way --exclude='website/faq/14-day-refund-policy.html' --exclude='website/faq/sweepr-deepblock-vs-ublock-origin-lite.html' audit/implementation-run/gate-P2-13-faq-duplicates.patch`
   (exit 1 with "Applied patch to 'website/faq/index.html' with conflicts" is expected), then
   `git -C /home/claude/wt/DEC checkout --ours website/faq/index.html`.
   Result in server.js (verify by eye):
   ```
     ['/tools/is-my-adblocker-working', '/tools/test-lab'],
     // P2-13 / TR-19 gate default: fold the 2 held FAQ duplicates into their stronger pages (301, never 410)
     ['/faq/14-day-refund-policy', '/refund'],
     ['/faq/sweepr-deepblock-vs-ublock-origin-lite', '/vs/ublock-origin-lite']
   ]);
   ```
   and both `'/faq/14-day-refund-policy',` / `'/faq/sweepr-deepblock-vs-ublock-origin-lite',` gone from `KEPT_HTML_ROUTES`.
   Optional comment tweak (recommended): change the comment to `// P2-13 / TR-19, owner decision 5 Dec 2026: fold the 2 FAQ duplicates into their stronger pages (301, never 410)`.
   In scripts/faq-next-steps.mjs both CONFIG entries are gone and line 3 reads `// Support-intent answers (cancel: TR-18) get ...`.

2. Delete the 2 pages: `git -C /home/claude/wt/DEC rm -q website/faq/14-day-refund-policy.html website/faq/sweepr-deepblock-vs-ublock-origin-lite.html`
   (Required: the server's static/canonical normaliser would otherwise still serve them; with files gone the explicit 301 wins. Verified in the dry run.)

3. Fix pre-existing drift in scripts/faq-next-steps.mjs (NOT caused by D4, but `--check` cannot pass without it):
   `node scripts/faq-next-steps.mjs --check` already FAILS on HEAD (12 files out of date). Cause: a later action changed the Test Lab link text in the FAQ pages to "Run the 8-check Test Lab" but the script still says 8/8. Line 17:
   - current: `  testLab: { label: 'Run 8/8 Test Lab', href: '/tools/test-lab' },`
   - new:     `  testLab: { label: 'Run the 8-check Test Lab', href: '/tools/test-lab' },`
   With this change, --check reports 0 files out of date (the only drift lines were 10 x "Run 8/8 Test Lab" vs "Run the 8-check Test Lab"). DO NOT run `node scripts/faq-next-steps.mjs` in write mode before this fix: it would put "8/8" back on 10 FAQ pages (regresses P0-8, owner decision 15 spirit).

4. website/faq/index.html (after `checkout --ours`): retarget the 2 cards straight to the stronger pages instead of deleting them. Reason: the hub lede still says "Short answers on price, cancelling, refunds, browsers and privacy", the refund question would otherwise vanish from the hub, and internal links must not point at a 301.
   - Price and billing section: change `<a href="/faq/14-day-refund-policy" class="glass-card ...">` to `<a href="/refund" class="glass-card ...">` (keep class, h3 "How Does the 14-Day Refund Policy Work?" and lede unchanged; if D1 has already changed refund wording elsewhere, make the lede match /refund §1 wording).
   - Features section: change `<a href="/faq/sweepr-deepblock-vs-ublock-origin-lite" class="glass-card ...">` to `<a href="/vs/ublock-origin-lite" class="glass-card ...">` (keep h3 and lede).
   - Do not touch the JSON-LD (already BreadcrumbList only after P2-4; nothing of these 2 questions remains in it).
   Fallback if the reviewer prefers the patch literally: delete the 2 `<a ...>...</a>` blocks (4 lines each). Either way, zero `/faq/14-day-refund-policy` or `/faq/sweepr-deepblock-vs-ublock-origin-lite` hrefs may remain.

5. scripts/demo-videos.json (missed by the patch): clip `test-lab-8-of-8-walkthrough` has `"faq": "website/faq/sweepr-deepblock-vs-ublock-origin-lite.html"`. `scripts/insert-demo-videos.mjs` reads that file once the clip is recorded (readFileSync at ~line 286) and would crash. Each FAQ takes one clip (applyFaq replaces any existing demo link), so pick an unused FAQ. Change to:
   `"faq": "website/faq/is-sweepr-deepblock-free.html",`
   (pre-purchase page that already links to the Test Lab; no other clip uses it). Keep `faqLinkText` unchanged. Then `node scripts/insert-demo-videos.mjs --check` must still exit 0 (all clips pending).

6. OPERATOR_CHECKLIST.md AND audit/implementation-run/OPERATOR_CHECKLIST.md (identical copies; edit both the same way). Replace the block that starts `- [ ] **Decide the 2 duplicate FAQ pages at the gate review (\`P2-13\`, tribunal \`TR-19\`):**` and ends with the `Check after deploy:` bullet with:
   ```
   - [x] **2 duplicate FAQ pages redirected (`P2-13`, owner decision 5 Dec 2026, overrides the `TR-19` gate timing):**
     - Applied on 5 Dec 2026 (D4): `/faq/14-day-refund-policy` 301s to `/refund` and `/faq/sweepr-deepblock-vs-ublock-origin-lite` 301s to `/vs/ublock-origin-lite` (server.js `EXPLICIT_CONSOLIDATION_REDIRECTS`). Both pages are deleted, out of `KEPT_HTML_ROUTES`, out of `scripts/faq-next-steps.mjs`, and the FAQ hub cards now link straight to `/refund` and `/vs/ublock-origin-lite`. Never 410 them.
     - Do not add either old URL to the gate sitemap or IndexNow.
   - [ ] **After the next deploy:** check both old URLs return one `301` with the right `Location`, and `/refund` and `/vs/ublock-origin-lite` return `200`.
   ```
   Leave the Gate 1 "Unlock ... the 10 Wave 1 /faq/* pages left after the P2-13 decision" line as is (still 10).

## Reference sweep (nothing else points at the 2 old URLs)
Grepped the whole worktree excluding node_modules/.git/audit/.audit-cache:
- website/sitemap.xml, sitemap-index.xml, sitemap-sites.xml, sitemap-consolidations.xml: no /faq entries at all. Nothing to change; do NOT add the redirects to sitemap-consolidations.xml (hard rule 3).
- IndexNow: website/indexing-queue.json, scripts/indexnow-410-ping.mjs, scripts/daily-50-seo-pages.mjs, outreach-seed-deepblock.json: no hits.
- llms files: none exist in the repo (no llms*.txt); /ai-info has no hit.
- Internal links: only website/faq/index.html:155 and :205 (step 4). /refund, /vs/ublock-origin-lite, all other FAQ pages, video pages, data/*.json, tests/: no hits.
- Live-code hits: server.js (step 1), scripts/faq-next-steps.mjs (step 1), scripts/demo-videos.json (step 5), OPERATOR_CHECKLIST.md x2 (step 6).
- Records for D6 (do NOT edit in D4, list for the D6 planner): .audit-cache/impl/OWNER-STEPS.md:83 and P2-4 result.json ownerStep ask for a Rich Results Test on /faq/14-day-refund-policy (now a 301; drop it from that list); OWNER-STEPS.md:126-132 P2-13 gate step (now done, remove). Historical audit/* files (content-ux-audit, roadmap-2026-12-05/*, dashboards) mention the URLs as history: leave them.

## Guardrails
- TR-19 (quoted): "Default: leave both URLs out of the gate sitemap submission and 301 /faq/14-day-refund-policy -> /refund and /faq/sweepr-deepblock-vs-ublock-origin-lite -> /vs/ublock-origin-lite ... never 410". Honoured: 301 only, never 410, not added to any sitemap/IndexNow. Only the timing ("decide at the gate review (~24 Dec), not before") is overridden by owner decision 14.
- Hard rule 3: no sitemap/IndexNow additions; do not remove noindex from any held route (the 10 remaining /faq/* keep noindex).
- Protected winners /refund and /vs/ublock-origin-lite: NOT edited (slug, title, h1, keyword untouched). Only linked to.
- Do not edit 410 allowlists. Do not touch the TR-18/TR-27 support-intent logic for /faq/how-to-cancel-sweepr-deepblock.
- Never run faq-next-steps in write mode before step 3.

## Tests (all passed in the dry run unless noted)
1. `node --check server.js && node --check scripts/faq-next-steps.mjs`
2. `node scripts/faq-next-steps.mjs --check` -> must print 0 files out of date (dry run without step 3: 10 out of date, all the Test Lab label drift; that drift also exists on HEAD).
3. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` -> Healthy: true, Server Explicit 301s: 11, Loops 0, Chains 0, Broken 0 (dry run result).
4. `node scripts/technical-seo-audit.mjs` (compare to baseline; expect no new errors).
5. Server smoke test on a free port (dry run results): `PORT=3917 timeout 25 node server.js &` then curl -> `/faq/14-day-refund-policy`, `/faq/14-day-refund-policy/`, `.html`, `/FAQ/14-Day-Refund-Policy` each one 301 to `/refund`; `?ref=x` keeps the query (`/refund?ref=x`); `/faq/sweepr-deepblock-vs-ublock-origin-lite` -> 301 `/vs/ublock-origin-lite`; `/refund`, `/vs/ublock-origin-lite`, `/faq` -> 200; `curl -s :3917/faq | grep -c 'faq/14-day-refund-policy\|faq/sweepr-deepblock-vs-ublock'` -> 0. Stop the server by its own timeout (do not pkill broadly).
6. `node scripts/insert-demo-videos.mjs --check` -> exit 0.
7. `grep -rIn --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=audit --exclude-dir=.audit-cache -e 'faq/14-day-refund-policy' -e 'faq/sweepr-deepblock-vs-ublock-origin-lite' .` -> only server.js redirect map lines and the 2 OPERATOR_CHECKLIST copies.
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server change; T1-18 needs 10-20 FAQ answer files, we leave exactly 10). Compare with a baseline run in a throwaway worktree if anything fails.
9. Before commit: `git -C /home/claude/wt/DEC checkout -- data/ && rm -rf /home/claude/wt/DEC/extension/_metadata`.

## Owner steps remaining
- After the next deploy (owner deploys; we never deploy): confirm both old URLs return a single 301 with the right Location and both targets return 200. Optionally use GSC URL Inspection on the 2 old URLs. Nothing else; the GSC/PAA gate check is no longer needed (owner decided).

## Grades (conservative)
- faq__14-day-refund-policy (C) and faq__sweepr-deepblock-vs-ublock-origin-lite (D): pages no longer exist (301). Reviewer should mark P2-13 resolved; record them as retired/redirected rather than inventing a new grade (if apply.py needs a value, keep current grade with resolved=["duplicate of /refund" / "duplicate of /vs/ublock-origin-lite", TR-19]).
- faq (hub, D): no letter change. Dead-end-to-redirect links removed, but its other issues (copied ledes etc.) remain.
- /refund and /vs/ublock-origin-lite: unchanged.
- P2-13 result.json: status -> "done", ownerStep -> the post-deploy 301 check only (or null if the reviewer treats post-deploy checks as routine; prefer keeping it).
