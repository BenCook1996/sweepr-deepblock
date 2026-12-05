# P1-11 review 1

Verdict: APPROVED

Checks (run independently by the reviewer on /home/claude/wt/L5, base 140a0fd):
- Scope: 56 files (18 guides incl. index, 37 solutions incl. index, website/nav.js). Nothing outside website/guides, website/solutions, website/nav.js.
- Protected winners: 1337x, fandom-game-wikis, geeksforgeeks, investing-tradingview have no diff (git diff --quiet). The 2 /setup winners are outside the diff.
- Region confinement: a normalising script replaced the closing CTA section, the old Next Steps section and the sticky subline in HEAD and working copies of all 55 HTML files; the rest of every file is byte-identical (0 files with edits outside those regions).
- Link diff (TR-32): linkdiff.py -> "pages 59 decreases 0". The Next Steps targets (/tools/test-lab, /download, /pricing) survive as a data-sweepr-related text line in the 19 merged files; buttons are 2 per CTA (TR-32 max 3).
- Day-8 line "On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year." is on all 55 pages, missing only on the 4 protected files. Accurate: background.js TRIAL_DURATION_MS = 7 days; on expiry revokeProState / syncExtensionProtectionRules(false,false) disables the rulesets; ad blocking requires auth.proActive (~:449). Prices match BRIEF (£1.99 first month, £4.99/mo, £29.99/yr). Read each of the 55 paragraphs: no duplicated "free for 7 days", no "From day 8 it costs" / "After that, Pro is" leftovers.
- Sticky line "Free for 7 days. 14-day refund on paid plans." on all 55 pages; matches BRIEF (7-day no-card trial; 14-day refund, /refund page). truncate -> leading-tight avoids an ellipsis at 390px.
- One id="nextStepHeading" per page; T1-11 and T4-10 pass.
- House style: 0 em-dashes added, brand "Sweepr DeepBlock" in the badge, no hype words in new h2s; h2s are page-specific (pass the Swap Test).
- Tests: node --check nav.js OK; technical-seo-audit PASS; node --test 45/46 (E20 Windows-only, same on baseline); e2e tiers 1-4 all pass except the 4 :4173 dashboard tests (server not running here; unrelated).

Notes (non-blocking, no change needed in this action):
1. nav.js labels Opera/Brave "Add to Opera"/"Add to Brave", but the existing Chromium branch (~:426) already rewrites the button href to the Chrome Web Store for them. Brave installs from CWS natively; Opera needs its CWS helper. Pre-existing href behaviour; owner may want Opera pointed at the Opera add-ons listing later.
2. guides/index.html:178 and solutions/index.html:171 still have a hero "Start 7-Day Free Trial" button. That is the top of the hub, not the closing CTA, so out of scope.
3. scripts/lib/holographic-shell.mjs still emits the old labels for regenerated pages (planner owner note).
4. The 4 protected winners keep the old CTA/sticky copy until a tribunal ruling after the ~24 Dec gate.
