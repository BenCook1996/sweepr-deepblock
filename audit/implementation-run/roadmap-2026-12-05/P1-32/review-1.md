# P1-32 review 1

Verdict: APPROVED (no blocking issues).

Checked
- Diff: 10 files (website/index.html + 9 website/vs/*.html), matches plan A1-A6 and B1-B6 exactly. index.html hunks are only inside #interactiveDemo (markup + its script) and #features. Nav mega-menu "Included in Pro" (line 160) kept; the 3 card badges are gone.
- Copy vs v1.4.1 facts (BRIEF.md): 36,019 rules, 160 named CMPs + 5 generic matchers, 229 params, 10-minute idle discard, Chrome/Edge/Brave/Opera/Firefox, 7-day no-card trial all match. YouTube step now says "muted and skipped", which matches initYouTubeAdShield; card 1's "including YouTube ... video ads" with the rules is also true (static_ads_and_trackers.json has youtube.com/pagead/, /api/stats/ads, /get_midroll_ rules). No AI-slop, scam or fake-shop claim in any added line or in the three store graphics now used (viewed slide-1, slide-3, slide-5): consistent with P0-7.
- Alt text: viewed every image. slide-1/3/5 are designed store mock-ups and the alts say "Store graphic: ..." and describe what is shown. Step 6 alt honestly describes the v1.4.0 DevTools capture (request blocking, not link cleaning). Step 1 alt copied per page.
- "see the capture above" is true: #verified-captures-home (41,924K Task Manager) sits above #features.
- Guardrails: #interactiveDemo not moved (TR-68); step_index 1,2,3,5,6 and demo_version kept, date comment added (TR-72/TR-78); step_title (home) / step_name (/vs) keys unchanged. No title/h1/meta/sitemap change.
- A11y: aria-live="polite" on counter, aria-pressed set in markup and kept in sync in JS; img.alt updates per step.
- House style: no em-dashes or hype words in added lines; brand "Sweepr DeepBlock".
- Tests (re-run by reviewer): inline demo scripts 10/10 parse, each steps array 1,2,3,5,6 with alt and existing png+webp; leftover-copy grep 0 hits; technical-seo-audit PASS; node --test 45/46 (E20 Windows-only); e2e tiers 1-4 fail only the 4 :4173 dashboard tests (ERR_CONNECTION_REFUSED, environmental, same as exec).

Non-blocking notes (owner / later)
1. slide-1 graphic still shows "Playing Immediately · 0 Ads", which overstates mute-and-skip. Already in the plan's owner step (real step 2 capture).
2. Home step 1 desc still names only Chrome and Edge while /vs lists 5 browsers. Out of scope (no home aiTell), true as written.
3. Step 3 and 4 still use store graphics, not real v1.4.1 captures; steps 2/3/6 real captures remain owner work.
