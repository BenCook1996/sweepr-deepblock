# P2-6 exec: Stack comparison tables into cards under 640px

Lane: /home/claude/wt/L4 (not committed). Executor followed plan.md.

## Files changed (9, all insert-only: 127 lines added, 0 removed)
- website/vs/index.html (+14, `#comparison-matrix`, 4 columns, no green rule)
- website/vs/adblock-plus.html (+14, `#comparison-table`, 3 columns)
- website/vs/adguard-extension.html (+15, `#comparison-table`, 4 columns)
- website/vs/brave-shields.html (+14, `#comparison-table`, 3 columns)
- website/vs/ghostery-privacy-ad-blocker.html (+14, `#comparison-table`, 3 columns)
- website/vs/pie-adblock.html (+14, `#comparison-table`, 3 columns)
- website/vs/windscribe-robert-adblock.html (+14, `#comparison-table`, 3 columns)
- website/vs/total-adblock.html (+14, `#compare-table`, 3 columns)
- website/vs/ublock-origin-lite.html (+14, `#compare-ubol`, 3 columns)

Each file got one inline `<style>` block with a `@media (max-width: 639px)` rule, inserted between the speculation-rules `</script>` and `</head>`. Selectors, labels and the green label rule (emerald-700 #047857, rival pages only) are as in the plan table. Before writing, I checked every `<thead>`: the column counts matched the plan, and every `<tbody>` row had the same number of `<td>` as the header.

## Deviations from the plan
None in the code. Deliberate deviations the planner had already set out, recorded here as the plan asked:
- No `<h3>` per row. The first cell is styled as the card title (16px, bold) instead, so the desktop heading outline does not change and no row markup is edited (this keeps merges with lanes L1 and L3 safe).
- No `data-label` attributes. Labels come from `td:nth-child(n)::before` in CSS.
- Brand spelling: the mobile labels say "Sweepr DeepBlock v1.4.1", but the desktop `<th>` on 7 pages still says "SWEEPR Deepblock v1.4.1". That is left for P1-18 (brand spelling), so mobile and desktop spell the brand differently until P1-18 lands.

## Tests
1. Targeted static check (/tmp/p26/check.mjs): 9/9 PASS. Each file has exactly one P2-6 block, inside `<head>`. The selector matches exactly one `<section>`. The number of label rules equals the column count minus 1. Row cell counts match the header. No em-dashes or placeholders. `git diff`: only the 9 vs files, 0 removed lines.
2. Measured render check: headless Chrome over CDP (/tmp/p26/measure.mjs), lane server on :3917 against a throwaway baseline worktree (/tmp/base-P2-6 at HEAD) on :3918. No git stash was used. The worktree was removed afterwards.
   - Mobile, 320/360/390px, all 9 pages (27 cases): the table wrapper's sideways scroll is 0 and the page's sideways scroll is 0 in every case. Before the change, the wrapper scrolled sideways by up to 227px; only total-adblock and ublock-origin-lite at 360/390px did not scroll. `thead` is hidden, every body row is a `display:grid` card, no cell overflows its card, the title is 16px and values are 15px, and every value cell shows its label. Full table below.
   - Desktop unchanged: the same measurements (table box, every `th` x/width/height/font-size, every cell box, row heights, `thead` display, page height) at 640, 768, 1024 and 1280px for all 9 pages are byte-identical between baseline and lane (`cmp` of the two JSON dumps: identical). 640px, the first width where the media query is off, is included.
   - Visual spot check (screenshots /tmp/p26/adguard-360.png and /tmp/p26/index-320.png): cards look clean, with a bold row title and labelled values. On the rival pages our label is green. The sticky install bar seen in the shots is existing page chrome and was not changed.
3. `node scripts/technical-seo-audit.mjs`: exit 0, "[PASS] All Technical SEO ... 100% compliance". The output is the same as the baseline.
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass. The 1 failure is E20 (store packaging, needs Windows), which also fails on baseline HEAD (45/46). No new failures.
5. Tier 1-4 e2e was not run. The plan marks it optional, and this change touches no nav, template or server code.
6. Cleanup: `git checkout -- data/` (tests had rewritten ab-experiments-state.json and deepblock-blocked-sites.json). There was no extension/_metadata. The lane now shows only the 9 vs files as modified.

## Stacked-row measurements (lane vs baseline)
| Width | Page | Before: table sideways scroll (px) | After: table scroll / page scroll (px) | Rows as grid cards | Widest card / viewport | Cells overflowing | Title / value font | Card height range (px) | Labels shown |
|---|---|---|---|---|---|---|---|---|---|
| 320 | /vs | 212 | 0 / 0 | 8/8 | 286 / 320 | 0 | 16px / 15px | 286-354 | yes |
| 320 | /vs/adblock-plus | 115 | 0 / 0 | 6/6 | 286 / 320 | 0 | 16px / 15px | 187-257 | yes |
| 320 | /vs/adguard-extension | 227 | 0 / 0 | 6/6 | 286 / 320 | 0 | 16px / 15px | 219-287 | yes |
| 320 | /vs/brave-shields | 147 | 0 / 0 | 6/6 | 286 / 320 | 0 | 16px / 15px | 210-255 | yes |
| 320 | /vs/ghostery-privacy-ad-blocker | 100 | 0 / 0 | 6/6 | 286 / 320 | 0 | 16px / 15px | 165-255 | yes |
| 320 | /vs/pie-adblock | 138 | 0 / 0 | 6/6 | 286 / 320 | 0 | 16px / 15px | 210-278 | yes |
| 320 | /vs/windscribe-robert-adblock | 140 | 0 / 0 | 6/6 | 286 / 320 | 0 | 16px / 15px | 252-321 | yes |
| 320 | /vs/total-adblock | 9 | 0 / 0 | 4/4 | 286 / 320 | 0 | 16px / 15px | 187-210 | yes |
| 320 | /vs/ublock-origin-lite | 20 | 0 / 0 | 4/4 | 286 / 320 | 0 | 16px / 15px | 187-210 | yes |
| 360 | /vs | 172 | 0 / 0 | 8/8 | 326 / 360 | 0 | 16px / 15px | 263-332 | yes |
| 360 | /vs/adblock-plus | 75 | 0 / 0 | 6/6 | 326 / 360 | 0 | 16px / 15px | 187-255 | yes |
| 360 | /vs/adguard-extension | 187 | 0 / 0 | 6/6 | 326 / 360 | 0 | 16px / 15px | 219-264 | yes |
| 360 | /vs/brave-shields | 107 | 0 / 0 | 6/6 | 326 / 360 | 0 | 16px / 15px | 209-233 | yes |
| 360 | /vs/ghostery-privacy-ad-blocker | 60 | 0 / 0 | 6/6 | 326 / 360 | 0 | 16px / 15px | 165-255 | yes |
| 360 | /vs/pie-adblock | 98 | 0 / 0 | 6/6 | 326 / 360 | 0 | 16px / 15px | 210-255 | yes |
| 360 | /vs/windscribe-robert-adblock | 100 | 0 / 0 | 6/6 | 326 / 360 | 0 | 16px / 15px | 209-257 | yes |
| 360 | /vs/total-adblock | 0 | 0 / 0 | 4/4 | 326 / 360 | 0 | 16px / 15px | 187-210 | yes |
| 360 | /vs/ublock-origin-lite | 0 | 0 / 0 | 4/4 | 326 / 360 | 0 | 16px / 15px | 187-210 | yes |
| 390 | /vs | 142 | 0 / 0 | 8/8 | 356 / 390 | 0 | 16px / 15px | 263-309 | yes |
| 390 | /vs/adblock-plus | 45 | 0 / 0 | 6/6 | 356 / 390 | 0 | 16px / 15px | 187-233 | yes |
| 390 | /vs/adguard-extension | 157 | 0 / 0 | 6/6 | 356 / 390 | 0 | 16px / 15px | 219-242 | yes |
| 390 | /vs/brave-shields | 77 | 0 / 0 | 6/6 | 356 / 390 | 0 | 16px / 15px | 188-233 | yes |
| 390 | /vs/ghostery-privacy-ad-blocker | 30 | 0 / 0 | 6/6 | 356 / 390 | 0 | 16px / 15px | 165-255 | yes |
| 390 | /vs/pie-adblock | 68 | 0 / 0 | 6/6 | 356 / 390 | 0 | 16px / 15px | 210-254 | yes |
| 390 | /vs/windscribe-robert-adblock | 70 | 0 / 0 | 6/6 | 356 / 390 | 0 | 16px / 15px | 209-234 | yes |
| 390 | /vs/total-adblock | 0 | 0 / 0 | 4/4 | 356 / 390 | 0 | 16px / 15px | 165-188 | yes |
| 390 | /vs/ublock-origin-lite | 0 | 0 / 0 | 4/4 | 356 / 390 | 0 | 16px / 15px | 164-210 | yes |
