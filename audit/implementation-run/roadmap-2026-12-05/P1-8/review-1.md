# P1-8 review 1

Verdict: CHANGES REQUESTED (1 blocking issue, 1 note).

Scope checked: `git diff` (website/index.html only, 2 edits), plan.md, exec.md, TR-81 (title, h1, SVO subhead byte-identical: OK), ids `downloadBtn`, `osDownloadText`, `heroDeviceBadgeText`, `glueVerifiedText`, `?install=1`, sticky bar unchanged: OK. No JS file changed (inline script untouched).

Tests run by reviewer:
- verify-fold.py: PASS.
- technical-seo-audit.mjs: PASS (100%).
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 46/47, only E20 (Windows-only) fails.
- Test refs: tier1/3/4 only check that `id="glueStatusCard"` exists; extension-fixes:967 reads `heroDeviceBadgeText` by id. Both still hold.
- Side effects cleaned (data/ checked out, extension/_metadata removed).

Headless Chrome re-measure (Playwright, /usr/bin/google-chrome, baseline = throwaway worktree of HEAD 58f7dde; values are page-y top..bottom in px):

| Viewport | Element | Baseline | Lane |
|---|---|---|---|
| 360x740 Android (sticky bar top 671) | glue card | 96..300 | display:none |
| | h1 | 367..475 | 96..204 |
| | #downloadBtn | 874..922 (below fold) | 603..651 (above sticky) |
| | device pill | 316..347 | 838..869 |
| 390x844 iOS (sticky top 775) | h1 | 363..471 | 96..204 |
| | #downloadBtn | 871..919 | 603..651 |
| 390x844 Android (sticky top 775) | #downloadBtn | 854..902 | 603..651 |
| 1440x900 desktop | glue card | 128..259, block | 128..259, block (unchanged) |
| | device pill | 275..305 (above h1) | 932..962 (below fold) |
| | h1 | 325..509 | 275..459 |
| | #downloadBtn | 831..881 | 781..831 |
| | right column | top 435 | top 431 |

No horizontal overflow at any size (scrollWidth = viewport), no page errors.

Mobile goal is met at all three phone sizes.

## Issues

1. (Blocking) Desktop layout is not unchanged. Because the pill was moved in the DOM for every breakpoint, at 1440x900 the "Chrome, Edge, Firefox, Brave & Opera (Safari in review) · 5 Devices" pill leaves its spot above the h1 (y 275) and drops below the fold (y 932); h1 and CTA shift up 50px and the right column shifts 4px. The action targets the 390px fold only; desktop must keep its current hero.
   Fix: keep the original pill above the h1 for md+ and show the below-CTA pill only under md. The compiled CSS has `hidden`, `md:hidden`, `md:inline-flex` (there is no `sm:inline-flex` or `sm:hidden`, so use md), so no CSS rebuild:
   - Restore the original pill block above the `<h1>` with class `hidden md:inline-flex ...` (keep `mb-5`) and mark its text span `data-hero-device-badge`.
   - Keep the moved pill after the day-8 line with class `md:hidden mt-3 inline-flex ...` and its span keeps `id="heroDeviceBadgeText"` plus `data-hero-device-badge` (ids stay unique; extension-fixes:967 still finds it by id).
   - In the inline UA script, set text on every `[data-hero-device-badge]` (querySelectorAll) instead of only the id, so a wide mobile/tablet UA gets the same device text in whichever pill is shown.
   - Re-measure: 1440x900 must match baseline (pill 275..305, h1 325, CTA 831..881, right column top 435); 360x740 and 390x844 must keep CTA 603..651. Note 640..767px will show the glue card and the below-CTA pill; that is acceptable (CTA still above the fold there).

2. (Note, not blocking) At 360x740 the secondary "Compare Pro Plans" button (about 663..711) sits partly behind the sticky bar (top 671). The primary CTA is fully clear, which is what the action asks for. No change required; mention in exec notes.
