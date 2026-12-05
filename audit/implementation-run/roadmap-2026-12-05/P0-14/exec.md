# P0-14 exec: day-8 gate next to the trial CTA (home + pricing)

Lane: /home/claude/wt/L1 (base 53a50b4). Not committed.

## Files changed (2)
- `website/index.html` (1 edit): hero microcopy under the CTA row replaced with home-AT8 final verbatim ("Every Pro tool is free for 7 days, no card. **On day 8 blocking pauses until you add a key.** Plans start at £1.99 for month 1, then £4.99 a month. 14-day refund."). `/pricing` link kept (same href and classes), link text now "Plans". CTA row untouched.
- `website/pricing.html` (8 changes):
  - 2a hero intro text replaced with pricing-AT2 final (`<p>` and `data-ab-paywall-*` elements untouched).
  - 2b `#compare` thead: new `<th>` "Day 8 Without a Key" between trial and Pro columns.
  - 2c tbody: 4 x `<td ...>Paused</td>` inserted after each "Included for 7 Days" cell.
  - 2d tfoot: empty `<td class="p-5"></td>` after the trial CTA cell.
  - 2e Pro section intro replaced with pricing-AT6 final ("After 7 days, ads, cookie banners and trackers come back until you add a key."). h2 unchanged.
- diffstat: 2 files, 9 insertions, 3 deletions.

## Deviations from plan
None.

## Test results
1. Targeted checks: all as expected. day-8 sentence 1 each in index/pricing; `>Paused</td>` 4; "Day 8 Without a Key" 1; old strings 0/0/0; em-dashes added 0; no `<title>`/`<h1>` lines in diff. Every `<tr>` in `#compare` has 4 cells (thead 1, tbody 4, tfoot 1).
2. `technical-seo-audit.mjs`: PASS (prints a robots.txt `missing_vpn_concepts_disallow` note, but final line "[PASS] All ... checks passed").
3. `schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (warnings are £19/£99/£217 competitor/context prices on /pricing and /vs/total-adblock; none from this change, which adds only £1.99 and £4.99).
4. `node --test extension-fixes + security-20-pentest + trial-and-cmp`: 45/46 pass; 1 fail = E20 (`spawnSync powershell ENOENT`, Windows-only, ignored per ROLES).
5. e2e tiers 1-4: T1 26/28, T2 30/32, T3 17/18, T4 13/15 (+1 skip LIVE_PROD_CHECK). 6 failures, none on `/` or `/pricing`:
   - T1-28, T2-32, T3-18, T4-09: localhost:4173 audit dashboard not running (ERR_CONNECTION_REFUSED / fetch failed). Environmental.
   - T1-10: `/vs/total-adblock` LongTask 375ms > 200ms (timing, page not touched).
   - T2-20: tap target < 48px on `/order` (`a:/login`), page not touched.
   T4-01 (mobile shopper / -> /pricing -> /order) passes.

Test side effects cleaned: `git checkout -- data/`, `rm -rf extension/_metadata`.
