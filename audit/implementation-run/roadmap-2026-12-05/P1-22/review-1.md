# P1-22 review 1 (REVIEWER)

Verdict: CHANGES REQUESTED (2 small issues). Everything else is approved as is.

Lane: /home/claude/wt/FINAL (HEAD 87d01cb, 135 modified files, not committed). No `git stash` used; the baseline ran in a throwaway worktree (`/tmp/base-P1-22-rv`, since removed).

## What I checked independently

1. Diff read in full for order, 1337x, style.css, refund, ram-calculator, investing-tradingview, nav.js, holographic-shell.mjs, de/index.html, plus the nav pattern on the rest. It matches the plan, with the one recorded deviation (no `flex-wrap` on investing-tradingview; that deviation is correct).
2. Integrity script over all 135 changed files against HEAD (`/tmp/rv-p122/integ.py`):
   - href / id / src / name / rel / for / data-* / aria-* / on* attribute multisets are identical, except the 5 intended `style.css?v=` bumps. (benchmarks shows extra `aria-labelledby` strings only because they appear inside its new CSS selectors; the markup is unchanged.)
   - `<title>`, `<h1>` text, meta description, canonical and robots: unchanged in every file.
   - Visible text (tags and `<style>` blocks removed): byte-identical in every file. No copy change anywhere.
   - `<div` / `</div>` balance holds in every file.
   - 0 leftovers of `hidden md:flex items-center gap-2`, `mobileMenuBtn" class="md:hidden`, `mobileNavDrawer" class="hidden md:hidden` in website/ and scripts/.
   - No change to sweepr-tailwind.min.css, sitemap, robots or data/.
3. TR-118 (1337x, protected winner): the only change is a `<style>` block in `<head>`. Title, h1, meta, canonical, robots, slug, body markup and text are unchanged. The second rule (`main footer > div` to #94a3b8) also lifts the copyright line from 4.08:1; it is still a CSS-only contrast fix, so it stays within the ruling. No template port. OK.
4. TR-85 (order): the visible h1 keeps the same text and stays inside `<main>` (T1-12 and T4-13 still pass). `#bannerTitle`, `#bannerSubtitle`, `data-ab-paywall-*`, the arm code and `paywall_ab_impression` are untouched. Making the h1 visible does not alter any A/B arm. OK.
5. Rendered check (headless Chrome), 49 pages (all 17 root pages, 4 each from solutions/guides/setup/faq/vs/videos, the 3 tools, glossary, de/es/fr/en-au) at 360/390/768/1024/1440. Before = HEAD worktree, after = lane:
   - Nav: at 360/390/768 the links are hidden and the hamburger shows on all 46 nav pages (before: 768 showed the links on 43 pages, with 43 overlaps). At 1024 and 1440 the links show and the hamburger is hidden. de/es/fr keep the hamburger up to 1279px because of their own locale CSS, as before. Their `#mobileNavDrawer:not(.hidden){display:block!important}` rule means the drawer still opens there.
   - Drawer: on every page and width where the hamburger shows, clicking opens the drawer, `aria-expanded` becomes true, the first link is on top and clickable (not hidden under the nav), and a second click closes it. 0 failures.
   - Contrast: 0 fails at every width (order, 1337x, welcome badge and the rest are all clean).
   - Failures: 93 before, 7 after. The 7 are: 5 x test-lab `.adsbox` at left:-10000 (intentional ad bait), 1337x `<main>` +18px at 360 (protected), and refund section +4px at 360. No new failures.
6. Tests run by me: `node --check` nav.js and holographic-shell.mjs OK; technical-seo-audit PASS; redirect guard healthy (0 broken/loops); schema parity 0 errors (1 known £89.97 warning); node --test 59/60 (E20 Windows-only); e2e tiers 1-4: the only failures are the known :4173 ones (T1-28, T2-32, T3-18, T4-09). `git status` shows only the 135 intended files (no data/ or extension/_metadata side effects).

## Issues (fix both now: small, CSS/class-only, non-protected pages)

1. **refund.html: long link text overflows at 320-360px.** `sweeprdeepblock.com/login` and `support@sweeprdeepblock.com` (list item links at lines ~202, 203, 214, 221) cannot break. They stick out of their `space-y-2` section by 4px at 360 and by 39-44px at 320, and the glass-card by 20px at 320. The text runs into the card padding and edge on small phones. Fix (CSS only, no markup or copy change). Insert before `</head>`:
   ```html
   <style>
     /* P1-22: let long email and login links wrap on small phones. */
     main li a { overflow-wrap: anywhere; }
   </style>
   ```
   refund already loads `style.css?v=20261205`, so you do not need a version bump. Verify with `sweep.py` at 320,360,390: `sec` [] and `o` 0.

2. **guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html: the CTA button is nowrap and too wide.** The step-1 button `<a href="/download?install=1" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm justify-center no-underline">Add Sweepr DeepBlock to Chrome</a>` (line ~236) has `white-space: nowrap` from `.btn`. Its right edge is at 358px at every width up to 375. That pushes the glass-card section out by 15px at 360 and 55px at 320, so the button sticks 38px past a 320px screen. Use the same fix as welcome.html (P2-11) and the ram calculator: add `max-w-full text-center` to the class list and `style="white-space:normal"`. Keep href, text and the other classes unchanged. Verify with `sweep.py` at 320,360,390: `o` 0 and `sec` []. This is the only page with this button pattern (grep checked). The page is not a protected winner.

Not requested (stays out of scope):
- 1337x `<main>` +18px at 360. TR-118 allows only the CSS contrast fix before the gate. Leave it for the template port after ~24 Dec, and tell the owner about it.
- test-lab `.adsbox` (intentional bait).

After the fixes, re-run the integrity check (attributes and visible text unchanged on both pages) and `node scripts/technical-seo-audit.mjs`.
