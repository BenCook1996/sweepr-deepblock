# P1-11 exec notes

LANE: /home/claude/wt/L5 (base HEAD 140a0fd). Not committed.

## Files changed: 56 (399 insertions, 754 deletions)
- 18 `website/guides/*.html` (17 guides + index.html)
- 37 `website/solutions/*.html` (36 pages + index.html)
- 1 `website/nav.js`
- The 4 protected winners (1337x, fandom-game-wikis, geeksforgeeks, investing-tradingview) are untouched.

## What was done (per plan, applied by a one-off script /tmp/p111/apply.py that reads cta-map.json and asserts every replacement hits exactly once)
- 3b: removed the old "Next Steps" 3-card section in 19 files (18 guides files + solutions/crunchyroll).
- 3a: closing CTA section on 55 files: `aria-labelledby="nextStepHeading"` on the section, `id="nextStepHeading"` on the h2, h2 text -> page's approved final, badge "Sweepr DeepBlock v1.4.1", paragraph -> approved final + day-8 line (18 guides), day-8 sentence swap (26 solutions), unchanged (11 solutions already carrying it). Text-link line with `data-sweepr-related="1"` (test lab, install steps, plans) added in the 19 merged files. Primary button -> `data-cta-browser-label` "Add to your browser" (href `/download?install=1` kept). Secondary -> "See plans" (/pricing); on guides/index the "Run Test Lab" button became `/pricing` "See plans".
- 3c: mobile sticky line -> "Free for 7 days. 14-day refund on paid plans." with `leading-tight` instead of `truncate` (55 files).
- 3d: nav.js: `ctaBrowserName` block added directly after `detectedPlatform`, exactly as in the plan. Self-contained, no other nav.js lines touched.
- Edits are confined to the closing CTA section, the deleted Next Steps block and the sticky bar line; nothing near the top of the guide files (L6's status card area) was touched.

## Deviations
- None in code. One test-check note: the plan's leftover grep includes "SWEEPR Deepblock v1.4.1", which also matches body copy elsewhere on 58 pages (out of scope for this action). Checked the CTA badge form `text-emerald-800">SWEEPR Deepblock v1.4.1</span>` instead: present only in the 3 protected files that have it. "Run Clean, Light Manifest V3", "Compare Pro Plans", "14-Day Money-Back Guarantee" remain only in protected files (fandom, geeksforgeeks, investing-tradingview).

## Tests
1. `node --check website/nav.js`: OK.
2. linkdiff.py: `pages 59 decreases 0` (TR-32 satisfied).
3. Greps: day-8 line missing only on the 4 protected files; `id="nextStepHeading"` exactly 1 in each of the 55 files; ">Next Steps</h2>" only on investing-tradingview (protected); "From day 8 it costs" / "After that, Pro is" 0 files; exactly 2 `class="btn` anchors in every closing section; `data-sweepr-related` text line in 19 files; diff touches only guides/, solutions/, nav.js; 0 em-dashes added.
4. analyzeHeadings over the 55 files: 0 skips, 1 h1 each.
5. technical-seo-audit.mjs: PASS; issue list identical to baseline (throwaway worktree /tmp/base-P1-11, removed after).
6. node --test extension-fixes / security-20-pentest / trial-and-cmp: 45/46 pass; the 1 fail is E20 (spawnSync powershell ENOENT, Windows-only), same on baseline.
7. e2e-seo-master tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip). All 4 failures are the :4173 audit dashboard (fetch failed / ERR_CONNECTION_REFUSED; the dashboard server is not running here), not this change. T1-11 and T4-10 (`aria-labelledby="nextStepHeading"` on YouTube guide / Crunchyroll) pass.
8. Side effects discarded (`git checkout -- data/`, `rm -rf extension/_metadata`).
