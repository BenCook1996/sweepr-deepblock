# P1-8 review 2

Verdict: APPROVED.

Scope: `git diff` = website/index.html only (13+/6-). Round-1 blocking issue (desktop pill moved below fold) re-checked.

Headless Chrome, baseline = throwaway worktree of HEAD 58f7dde (removed after). Page-y px.

| Viewport | Baseline h1 / CTA / pill | Lane h1 / CTA / visible pill | Sticky top |
|---|---|---|---|
| 360x740 Android UA | 367 / 874..922 / 316..347 | 96 / 603..651 / 838..868 (below-CTA) | 671 |
| 390x844 iOS UA | 363 / 871..919 / 296..343 | 96 / 603..651 / 838..885 | 775 |
| 390x844 Android UA | 347 / 854..902 / 296..327 | 96 / 603..651 / 838..868 | 775 |
| 700x900 (sm, <md) | 299 / 740..788 / 249..279 | 249 / 690..738 / 813..843 (below-CTA) | 831 |
| 768x1024 | 299 / 714..764 / 249..279, right col 1030 | identical | none |
| 1024x768 | 394 / 952..1002 / 328..374 | identical (CTA below fold is pre-existing) | none |
| 1440x900 | 325 / 831..881 / 275..305, right col 435 | identical | none |

- Round-1 issue 1: FIXED. 768 and 1440 (and 1024) match baseline exactly.
- Duplicate ids: none at any width (scan of every [id] in the DOM). `id="heroDeviceBadgeText"` occurs once (below-CTA pill); top pill uses `data-hero-device-badge` only.
- Screen readers: at every width exactly one pill is rendered (other is display:none); Playwright aria snapshot of <main> contains "5 Devices" exactly once at all 7 sizes.
- UA script: mobile text written to both pills (Android text shows on Android UA at 360/390). No page errors; no horizontal overflow (scrollWidth = viewport) at any size.
- TR-81: <title>, <h1>, SVO subhead untouched. #downloadBtn, ?install=1, #osDownloadText, #glueVerifiedText, sticky bar untouched. Only existing compiled classes used (hidden, sm:block, md:hidden, md:inline-flex).

Tests (reviewer-run): verify-fold.py PASS; technical-seo-audit 100% PASS; node --test extension-fixes + security-20-pentest + trial-and-cmp 46/47 (only E20, Windows-only). No JS files changed (inline script only; parsed fine in Chrome, 0 page errors).

Notes (non-blocking): at 360x740 the secondary "Compare Pro Plans" button sits partly behind the sticky bar; primary CTA is clear. At 1024x768 the CTA was already below the fold before this change.
