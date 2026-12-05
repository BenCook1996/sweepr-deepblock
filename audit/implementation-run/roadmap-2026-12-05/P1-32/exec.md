# P1-32 exec

Implemented plan.md exactly in /home/claude/wt/L4 (not committed). Applied with one scripted pass (/tmp/p132/apply.py). Each replacement asserted its exact expected match count.

## Files changed (10)
- website/index.html (37 lines in diff): A1 counter aria-live="polite"; A2 aria-pressed on the 5 buttons (0 true, 1-4 false); A4 date comment plus the new steps array with alt per step (images for step 3 now slide-3-cookie-autoreject, step 4 now slide-5-ram-tamer-privacy; copy as given in the plan); A5 render() sets img.alt and updates aria-pressed. A6 #features: new h2, subhead, card 1 and card 3 bodies; 3 "Included in Pro" card badges removed. All edits stayed inside the #features section. The nav mega-menu badge (line 160) is untouched (1 "Included in Pro" left in the file).
- website/vs/{index,adblock-plus,adguard-extension,brave-shields,ghostery-privacy-ad-blocker,pie-adblock,total-adblock,ublock-origin-lite,windscribe-robert-adblock}.html (9 files, about 28 lines each): B1 aria-live; B2 aria-pressed; B3 date comment plus new steps array, with STEP1_ALT copied from each file's #demoStageImg alt ("Sweepr DeepBlock popup running in Chrome" in 7 files, "Sweepr DeepBlock popup in Chrome" on total-adblock and ublock-origin-lite); B4 initial #demoStepDesc now matches step 1; B5 the click handler sets img.alt and updates aria-pressed. B6 is on total-adblock only: the demo h2 is now "What happens after you install, in 5 steps".

Not touched: #interactiveDemo position, event names and keys (step_title on home, step_name on /vs), demo_version, step_index values, titles, h1s, meta, nav, sitemap.

## Deviations
None.

## Tests
- Inline demo script check (node, all 10 files): 10/10 parse with new Function. Each has stepIndex 1,2,3,5,6, 5 alts and demo_version, with no em-dash. All referenced png and webp files exist.
- Plan greps: slide-3-cookie-autoreject.png appears at least once in each file (ublock-origin-lite has 2; one was already in its body). "img.alt = s.alt" appears once in each file. aria-pressed appears 6 times in each file (5 in markup, 1 in the script). The plan's old-copy pattern returns 0 hits. The em-dash and hype-word scan of added lines returns 0 hits.
- node scripts/technical-seo-audit.mjs: PASS ("All Technical SEO ... checks passed").
- node --test extension-fixes, security-20-pentest, trial-and-cmp: 45/46 pass. The 1 failure is E20 (Windows-only, ignored per ROLES).
- e2e-seo-master tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/14 (+1 skip). All 4 failures are the :4173 audit dashboard tests (T1-28, T2-32, T3-18, T4-09). They fail with ERR_CONNECTION_REFUSED / fetch failed because the dashboard server is not running in this environment, so they are not related to this change. All home, /vs, FKGL and demo tests pass.
- Side effects cleaned: git checkout -- data/; rm -rf extension/_metadata.

## Owner steps (from plan)
1. Real v1.4.1 captures for step 2 (YouTube muted and skipped), step 3 (cookie banner rejected on a real UK site) and step 6 (address bar before and after param strip). Then swap them into all 10 steps arrays and update the alts.
2. Annotate GA4/CRM dashboards on ship day: the demo_step_completed step_title/step_name strings changed; step_index and demo_version are unchanged.
