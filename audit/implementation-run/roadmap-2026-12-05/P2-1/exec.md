# P2-1 exec: Cap prose at 68ch and lift tap targets to 24-44px site-wide

Lane: /home/claude/wt/FINAL (HEAD c84534e). Not committed. No `git stash` used; the baseline was a throwaway worktree `/tmp/base-P2-1` at HEAD (removed afterwards).

## Files changed: 123
- `website/style.css` (1): plan 2a items 1-4 exactly (72ch -> 68ch; footer/breadcrumb links get `justify-content:center` + `min-width:24px`, 48px min-height kept; `.kbd-tooltip` 11px -> 12px, `.kbd-badge` 10px -> 12px; appended P2-1 block with `:where()` inline-link padding, summary padding, range min-height, 20px radios/checkboxes, and the `.text-[9|10|11|11.5px]` / `.sm:text-[11px]` -> 12px override with the `.laptop-screen` exceptions). No `!important`.
- `website/**/*.html` (120): `/style.css?v=20261122` -> `/style.css?v=20261205`. `website/order.html` also gets the inline `.tooltip-box` 11px -> 12px (plan section 4 option, taken).
- `server.js` (1): 3 SSR `style.css?v=` links bumped; the `sweepr-tailwind.min.css?v=20261122` links and the preload `Link` header untouched.
- `scripts/lib/holographic-shell.mjs` (1): added `export const STYLE_CSS_VERSION = '20261205';` under `ASSET_VERSION` (unchanged) and pointed only the style.css link at it.
- Not touched: `website/solutions/1337x-torrent-indexer-block-video-ads.html` (TR-118), `website/ios-app.html`, `scripts/faq-next-steps.mjs`, docs. No HTML class edits.

The `?v=` bump is scripted and idempotent: `CACHE/impl/P2-1/bump_version.py <lane>`. First run changed 122 files (120 HTML + server.js + holographic-shell.mjs); a second run changed 0.

## Deviations from plan (2, both CSS-only in style.css)
1. **Added `#copyInstallLinkHint { white-space: normal; overflow: visible; text-overflow: clip; line-height: 1.25; }`.** The 12px override brought back the P1-14 regression that P1-14 review-2 fixed. At 360px the desktop-only subline was cut off with an ellipsis on google-chrome-manifest-v3 (177 px box) and librewolf-hardened-firefox ("LibreWolf runs on desktop only"). At 320px it was also cut off on arc and zen. This option comes from P1-14 review-1: drop the truncation and let the line wrap. After the fix the line wraps to 2 lines (30px) at 320px on 11 of 12 pages and at 360px on 5 of 12. It is 1 line at 390px everywhere. The sticky bar stays **69px on all 12 pages at 320/360/390**, because the 48px button sets its height, so the footer `pb-24` clearance P1-14 checked still holds. At 320px the cut-off sublines on the 9 pages that had them before this action are now shown in full.
2. **Added `flex-shrink: 0` to the 20px radio/checkbox rule.** One /uninstall radio was squeezed to 18x20 at 390px inside its flex label.

Why in-copy links get about 26px and not 44px: the line height is 25.6px. A 44px hit area on inline links would overlap the links on the lines above and below by about 18px, which causes mis-taps. WCAG 2.5.8 asks for 24px and exempts inline links. Padding on inline links does not change the line box, so running text does not move.

## Layout regression check for earlier actions (320/360/390/768/1440, before = HEAD worktree, after = lane)
Script: `CACHE/impl/P2-1/layout_probe.py`. It measured 29 pages x 5 widths = 145 cases. It records the element boxes, truncation, horizontal overflow and the count of elements past the right edge.
- **P1-14 copy-link bar (12 /setup pages):** see deviation 1. There is no new truncation, the bar is 69px both before and after, the button is unchanged and there is no overflow.
- **P1-27 locale sticky bar:** /de /es /fr bar elements are unchanged (they already use `text-xs`). On en-au/ca/ie/nz the subline goes from 11px to 12px: 28 -> 30px tall at 320px (already 2 lines on base), and 14 -> 15px at 360/390px. The bar height and button are unchanged and there is no overflow. The brand-name ellipsis at 320px was already there on base.
- **P1-37 extension popup:** `extension/*.html` link no stylesheet (inline CSS only), so this change cannot affect them. Confirmed by grep.
- **P2-6 /vs cards (9 pages):** the boxes of the comparison table and of rows 1, 2 and last are identical at every width. The before/after screenshot of an adblock-plus card at 320px is identical. Page heights grow 5-80px from other 12px pills and 68ch prose.
- **P2-7 /order plan tabs:** all 4 tab boxes are identical at every width. At 320px they are 134x48/48/64/64 both before and after (the "£1.99, then £4.99/mo" wrap was already there). Screenshots match apart from the slightly larger price text. Other changes on /order: `#productPriceSub` grows 9px wider. `#savingsSummaryNote` wraps to 2 lines at 320px only. Page +18px at 1440px and +143px at 320px (many 10/11px labels are now 12px).
- **Whole site:** 0 pages with horizontal overflow at 320px or 768px, before or after (all 133 HTML files). 0 overflow in all 145 probe cases.

## Test results
1. `node --check server.js`, `node --check scripts/lib/holographic-shell.mjs`: PASS.
2. `max-width: 72ch` count 0, `max-width: 68ch` count 1: PASS.
3. `style.css?v=20261122` in website/server.js/shell: 0 files. `style.css?v=20261205` in website: 131 files. PASS.
4. Protected winners: the 5 winners show only the `?v=` line in their diff, and the 1337x diff is empty. PASS.
5. `measure.py` on the lane, all 133 pages:
   - 1440px: links/inputs under 24px = 14 (473 before), text under 12px = 0 (376 before), p/li over 90ch = 2 (970 before).
   - 390px: links/inputs under 24px = 14 (399 before), text under 12px = 0 (379 before), over 90ch = 0.
   - The 14 are the radios and the /order checkbox listed in plan section 4, all 20x20 inside 48px labels. The 2 long lines are the footer copyright lines in order.html and es/index.html, which sit outside `<main>`.
6. technical-seo-audit: PASS (100%). gsc guard `--check --strict`: Healthy, 0 conflicts. schema-pricing-parity: 0 errors, 1 warning (the existing £89.97 one).
7. `node --test` extension-fixes, security-20-pentest and trial-and-cmp: 46/47. The 1 failure is E20, which is Windows-only and expected.
8. e2e tiers 1-4: tier 1 27/28, tier 2 31/32, tier 3 17/18, tier 4 13/15 (1 skipped, live prod). The only failures are the 4 known `:4173` dashboard environment failures (T1-28, T2-32, T3-18, T4-09). **T2-20 passes.**
9. Side effects: `data/` was not modified and there is no `extension/_metadata`, so nothing needed discarding.

## Known leftovers (as in the plan, not fixed here)
- 13 radios (/uninstall, /welcome) and the /order consent checkbox are 20x20, inside 48px labels.
- 2 footer copyright lines run past 90ch, outside `<main>`.
- The /order laptop mock keeps its 7.5-10px illustration text by design.
