# P0-9 exec notes

Worktree: /home/claude/wt/L5 (not committed). Edits applied with a scripted exact-match replacer that asserted every match count before writing.

## Files changed (3)
- website/setup/brave-macos-apple-silicon.html: card text + badge to static v1.4.1 card; 14-line date/UA script deleted; 9 further v1.4.0 -> v1.4.1 token swaps (meta, og, twitter, TechArticle description, :198, :211, :224, :237, pill). 36 lines changed in diff.
- website/setup/thorium-chromium-browser.html: same card fix + script deletion; 10 further token swaps (4 descriptions, subhead, :198, h2, table row, install step, pill); TR-114 sentence edit: "If you want MV2/WebRequest support, ... (Firefox or LibreWolf) still support it natively." Links unchanged.
- website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html: same card fix + script deletion; 8 token swaps; 5 image strings had the version dropped (h2 "Verified Screenshots on Financial &amp; Chart Tabs", 3 alts, 1 figcaption).
Totals: 3 files, 39 insertions, 81 deletions.

## Deviations
- None to the edits. Card's closing `</div>` is now followed by `<header ...>` (brave/thorium: unindented `<header`, same as the 39 reference pages; investing: keeps its original 4-space indent; whitespace only).
- Test 2 extractor: the plan described the card end as `</div>\n    </div>`; the card actually ends `</p>\n    </div>`, so the extractor uses the first `\n    </div>` after the card start. Not a code deviation.
- Not touched (per plan): title, h1, canonical, robots, dateModified, form-dirty sentences (P0-26), Shields advice, AI-slop/Verified wording (P0-7/P0-10).

## Test results
1. Targeted greps: all as expected. v1.4.0 count 0/0/0; "Verified Working as of" none site-wide; no getElementById('glueVerifiedText') script site-wide; static card text 1/1/1; toLocaleDateString/navigator.userAgent 0/0/0; "guaranteed" on thorium 0; form-dirty 1/1 (left for P0-26); all 42 glueVerifiedText pages contain "Last verified".
2. Card parity vs crunchyroll reference (whitespace-normalised): PASS on 3/3; next element is `<header` on 3/3.
3. Protected-winner diff check (title/h1/canonical/robots): no output (PASS).
4. JSON-LD parses on 3/3; no "1.4.0" in LD; softwareVersion 1.4.1: PASS.
5. technical-seo-audit.mjs: PASS (100% compliance line).
6. schema-pricing-parity-audit.mjs: 0 errors, 13 warnings (pricing/vs pages, not these files).
7. gsc-consolidation-redirect-guard --check --strict: Healthy true, 0 conflicts.
8. node --test (3 suites): 46 tests, 45 pass, 1 fail = E20 (Windows-only packaging test; ignored per ROLES).
