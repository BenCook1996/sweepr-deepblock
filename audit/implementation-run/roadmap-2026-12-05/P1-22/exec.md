# P1-22 exec notes (EXECUTOR)

Lane: /home/claude/wt/FINAL (base 87d01cb). Not committed. No `git stash` used (baseline ran in a throwaway worktree `/tmp/base-P1-22`, now removed).

## How it was applied

All edits come from one scripted, idempotent apply: `apply_p1_22.py` in this folder (`python3 -I apply_p1_22.py /home/claude/wt/FINAL`). A second run reports `files changed this run: 0`. Every replacement is an exact-string match with a count assert; the nav wrapper uses the plan's balanced `<div`/`</div>` scan, with an assert on the text that must follow the closing div in nav.js and holographic-shell.mjs.

## Files changed: 135

- 130 nav pages (127 standard + de/es/fr locale): nav link group `hidden md:flex` -> `hidden lg:block` wrapper + inner `flex items-center gap-2` (one extra `</div>`), `mobileMenuBtn` `md:hidden` -> `lg:hidden`, `mobileNavDrawer` `hidden md:hidden` -> `hidden lg:hidden`. `localeNavLinks` id kept on the outer div.
- `website/nav.js` (template: same 3 edits), `scripts/lib/holographic-shell.mjs` (same 3 edits; ASSET_VERSION untouched).
- `website/style.css`: `.badge` background #059669 -> #047857, border #047857 -> #065f46.
- `style.css?v=20261122` -> `?v=20261205` on welcome, deals, ai-info, releases, reddit (5 files; all among the 130).
- `website/order.html`: visible h1 (same text), 6 contrast class swaps (emerald-600 -> 700 x3, gray-400 -> 600 x3), `.box-badge` `color: #022c22`.
- `website/solutions/1337x-torrent-indexer-block-video-ads.html`: head `<style>` block only (TR-118).
- `website/benchmarks.html`: head `<style>` block (code wrap + card layout below 640px; labels = current `<th>` text verbatim).
- `website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html`: CTA section `md:flex-row ... md:items-center` -> `lg:`.
- `website/refund.html`: billing-help button row `flex flex-wrap items-center justify-center gap-3`.
- `website/tools/browser-ram-calculator.html`: CTA gets `max-w-full text-center` + `style="white-space:normal"`.

Integrity checks (script over every changed file vs HEAD):
- href / id / data-* (incl. data-cta-text, data-cta-browser-label) / on* / aria-* / src / name attributes: identical multiset in all 135 files, except the 5 intended style.css `?v=` hrefs.
- Nav pages, nav.js, shell: `<div` and `</div>` each +1; nothing else differs besides the 3 class strings (and the listed per-page edits).
- `<title>`, `<h1>`, meta description, canonical, robots: unchanged in every file (only order.html h1 class changed, text unchanged). Protected winners (1337x, investing-tradingview, brave-macos, thorium, fandom, geeksforgeeks) keep title/h1/meta/keyword byte-identical.
- Counts: 0 files left with `hidden md:flex items-center gap-2`, `mobileMenuBtn" class="md:hidden`, `mobileNavDrawer" class="hidden md:hidden`; 130 with each lg version.
- No change to sweepr-tailwind.min.css, sitemap, robots, data/.

## Deviation from the plan

1. 3.6 investing-tradingview: the extra `flex-wrap` on the button group was NOT kept. With it, the sweep showed a new 23px section overflow at 320px (in a column flex container, `flex-wrap` sizes each line to max-content, so "Unlock Pro (£2.50/mo Annual) →" stuck out). `sm:flex-wrap` is not in the shipped Tailwind file. Without `flex-wrap` the page is clean at 320, 360, 390, 600, 639, 640, 700, 768, 820, 900, 1000, 1023, 1024, 1100 and 1440.

## Measurements (before = clean 87d01cb worktree, after = lane), widths 360, 390, 768, 1024, 1440, all 133 pages

The plan's `measure.py` was run unchanged through a small wrapper (`/tmp/p1-22-run.py`) that only swaps in the viewport list (adds 360x800), port and JSON path. Outputs: `p1-22-before-full.txt`, `p1-22-after-full.txt`; sweeps `p1-22-sweep-before.txt`, `p1-22-sweep-after.txt`.

| Check (page x viewport) | Before | After |
|---|---|---|
| navOverlap @768 | 127 | 0 |
| contrast fails | 10 per width (50) | 0 |
| sr-only h1 (order) | 5 | 0 |
| overflowX (excl. test-lab adsbox bait) | 8 | 1 (1337x @360, pre-existing) |
| sectionOverflow | 9 | 2 (@360 only, pre-existing) |
| viewport-failures total | 178 | 8 (5 are the test-lab adsbox bait) |

Targeted run on the plan's 19 URLs (order x4 plans, 1337x, welcome, benchmarks, investing, pricing, index, de, refund, ram-calculator, ai-info, deals, reddit, releases, support, terms) at all 5 widths: 0 failures at 390/768/1024/1440. At 360 only the two pre-existing items below.

Sweep (320-1440): investing, benchmarks, ram-calculator all `o` 0 and `sec` [] at every width. benchmarks tables need 0px sideways scroll at 320-639 (was 88/308px at 390).

Nav/drawer check (pricing, index, de) at 360/390/768/1024/1440: hamburger shown and links hidden below lg; links shown and hamburger hidden at 1024 and 1440 (de/index shows the menu button below 1280 by its own existing locale CSS, as before). Drawer open at 768: first link top 88px, nav bottom 81px, so not clipped; aria-expanded toggles to true.

Pre-existing issues NOT fixed (out of the plan, at 320/360 only; for the reviewer / a follow-up):
- solutions/1337x-torrent-indexer-block-video-ads.html @360: `<main>` 18px wider than the viewport. Protected winner under TR-118 (CSS-only contrast fix now, template port deferred), so left alone.
- refund.html @320/360: long unbroken `support@sweeprdeepblock.com` / `sweeprdeepblock.com/login` in list items stick 4px (360) to 39-44px (320) into the card padding (no page scroll). A `main li a { overflow-wrap: anywhere; }` style would fix it.
- guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html @360: one glass-card section +15px.
- tools/test-lab.html: `.adsbox` at left:-10000px is the intentional ad-bait element.

## Tests

- `node --check website/nav.js`, `node --check scripts/lib/holographic-shell.mjs`: OK.
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy, 0 broken/loops/conflicts.
- `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 1 pre-existing warning (£89.97 on /pricing).
- `node --test` extension-fixes, security-20-pentest, trial-and-cmp, fact-sheet, download-permissions-table: 59/60 pass; the 1 fail is E20 (Windows-only, known).
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). The only failures are the known :4173 dashboard ones (T1-28, T2-32, T3-18, T4-09). No new failures.
- Test side effects discarded: `git checkout -- data/`, `rm -rf extension/_metadata`. `git status` shows only the 135 modified files.

## Iteration 1 (fixes for review-1.md)

1. refund.html: added before `</head>` a `<style>` block `main li a { overflow-wrap: anywhere; }` (comment "P1-22: let long email and login links wrap on small phones."). CSS only; no markup or copy change; no version bump needed.
2. guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html: step-1 CTA `<a href="/download?install=1" ...>` gets `max-w-full text-center` appended to its classes plus `style="white-space:normal"`. href, text and other classes unchanged. Both utilities exist in sweepr-tailwind.min.css.

Re-measured with sweep.py (headless Chrome) at 320/360/390:
- refund.html: o 0, w [], sec [] at all three widths.
- guide page: o 0, w [], sec [] at all three widths. (`tw` 148/108/78 is the page's own `.overflow-x-auto` table wrapper scrolling internally, not page overflow.)

Checks: visible text and href/id/src/name/rel/for/data-*/aria-*/on* attributes identical to HEAD on both pages; div balance unchanged; reviewer's /tmp/rv-p122/integ.py over all 135 files reports only the known benchmarks aria-labelledby false positive (selectors inside CSS). `node scripts/technical-seo-audit.mjs` PASS. git status still 135 files, no data/ or extension/_metadata side effects. Not committed; no git stash used.
