# D5 Protected pages: exec

Executor, 5 Dec 2026. Worktree `/home/claude/wt/DEC` (branch `owner-decisions`). Not committed.

Precondition: tree was clean at start (D1-D4 committed: 7df867f D2, 5014e00 D4, 4ac99d3 D1, faf545c D3).

## Override record
Owner decision 15 (DECISIONS.md, 5 Dec 2026) and the D5 scope supersede the TR-58, TR-118, TR-119, TR-120, TR-122, TR-127, TR-128, TR-131 and TR-133 holds for exactly the items in plan.md section 1, on the 6 protected winners only. Everything else those rulings froze stays frozen. The D1 follow-up (flat-pricing card) is applied under owner decisions 1/3 (D1 scope), which override the protected-page carve-out D1 left for D5.

## Files changed (8)
| File | Change |
|---|---|
| website/solutions/1337x-torrent-indexer-block-video-ads.html | overflow CSS (`main { width: calc(100% - 48px); }` in head style), 6 recasings, JSON-LD operatingSystem drops iOS + Safari, nav "Free Extension" -> "Download", eyebrow pill deleted, setup step 3 Test Lab line reworded, "Explore verified..." intro deleted |
| website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html | 7 recasings, 5 pills deleted, "Works in Chrome, Edge, Brave, Opera and Firefox." line added, gallery h2, 3 captions, CTA "Install Free Extension" -> "Start 7-Day Free Trial", related h2 |
| website/solutions/geeksforgeeks-dev-portals-block-video-ads.html | 7 recasings, 5 pills deleted, browser line added, 2 "Store mock-up: " captions, related h2 |
| website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html | description x4 (meta/og/twitter/TechArticle) without "AI slop" and "8/8", 7 recasings, 5 pills deleted, hero p, bullet, 2 table cells, step 3, gallery h2, 2 captions, FAQ answer, Next Steps Test Lab card; D1 follow-up pricing card |
| website/setup/brave-macos-apple-silicon.html | 11 recasings, eyebrow + 3 pills deleted, Next Steps Test Lab card; D1 follow-up pricing card |
| website/setup/thorium-chromium-browser.html | same as brave-macos (11 recasings, eyebrow + 3 pills, Test Lab card); D1 follow-up pricing card |
| notes.md | P0-13 TR-45 annotation row now includes the Fandom CTA |
| audit/content-ux-audit/protected-registry.json | 6 seo `metaDescription` baselines updated to the live meta; changelog `CL-D5-2026-12-05` appended |

## How applied
- `apply_d5.py` dry run: every check OK (43 HTML checks, notes.md row, registry 6/6). D1 had not moved any string the helper targets, so it needed no changes. Then `--apply`: "WRITTEN 6 HTML files + notes.md + protected-registry.json".
- D1 follow-up (not in apply_d5.py; done with sed on the 3 pages, 1 hit each, exact D1 final strings as on website/vs/brave-shields.html):
  - `See Flat Pricing &rarr;` -> `See Pricing &rarr;`
  - `Keep renewals flat with 1-click portal cancellation.` -> `Yearly and 6-month plans renew at the same price. Cancel in 1 click.`
  Pages: investing-tradingview, brave-macos-apple-silicon, thorium-chromium-browser. 0 "flat" left on any of the 6 pages. The card href is unchanged.

## Deviations
- The D1 follow-up above. It is an addition requested by the orchestrator and is not in plan.md. The registry baselines are unaffected because the change is body copy only.
- Test 6: by my count (strip script/style, take main, unescape) "1337x ads" is 2 both at HEAD and after the edit, not the 3 the plan gives. It is unchanged, so TR-120 is met. Words in main: 1032 -> 1015 (-1.6%). "1337x" 14 -> 14.
- The one `iOS` grep hit left on 1337x is the related-card title "Orion Browser Ad Blocker Guide (macOS &amp; iOS)". It names another guide and is not an availability claim (the JSON-LD iOS/Safari entries are gone). Left as is.

## Test results
1. Dry run all OK; apply OK.
2. `<title>`, `<h1>`, canonical, robots, og:title, twitter:title and hreflang are byte-identical to HEAD on all 6 pages (no output).
3. Leftovers on the 6 pages: 0 each for `8/8`, `Free Extension`, `AI slop`, `Verified Research`, `Related Verified`, `Verified Guide`, `Explore verified`, `verifying`, `rounded-full text-[11px]`, `Safari","`, `confirm full DeepStealth`, `Flat Pricing`, `renewals flat`, `flat` (case-insensitive). `SWEEPR Deepblock`: 1337x 2 (data-cta-text), investing 1 (data-cta-text), brave-macos 3 (title/og:title/twitter:title), others 0. `verified` (case-insensitive) only in `verifiedCapturesHeading`, `glueVerifiedText` and "Last verified 4 Dec 2026".
4. All JSON-LD blocks parse. div/span/section/main/p open-close balance is the same as HEAD (all 0).
5. Overflow probe (headless Chrome), at 320/360/390/768/1440:
   - 1337x: `wide` empty at every width. main [0,320], [0,360], [0,390], [0,768], [216,1224] (the desktop box is unchanged). P1-22 is fixed.
   - fandom, investing, brave-macos, thorium: `wide` and `sc` empty at every width.
   - geeksforgeeks: `wide` empty. The `sc` entries at 320/360 are the long code tokens in the answer box. They were there before D5 and are out of scope.
6. TR-120 counts: see Deviations. Within +/-5%.
7. `technical-seo-audit.mjs` PASS. `gsc-consolidation-redirect-guard.mjs --check --strict` Healthy: true, 0 broken, 0 conflicts. `schema-pricing-parity-audit.mjs` 0 errors, 1 known warning (£89.97 on /pricing).
8. `node --test` extension-fixes + security-20 + trial-and-cmp: 47 tests, 46 pass. The 1 failure is E20, which only runs on Windows.
9. e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). The only failures are the known `:4173` dashboard ones (T1-28, T2-32, T3-18, T4-09), all ERR_CONNECTION_REFUSED on localhost:4173. The protected-winner title checks pass.
10. The registry parses. Its 6 metaDescription values match the files' meta descriptions. The changelog ends with CL-D1-2026-12-05, CL-D5-2026-12-05.
11. data/ restored and extension/_metadata removed. `git status` shows only the 8 files above.

## For the reviewer
plan.md section 5 lists the proposed result.json updates (P0-10, P0-12, P0-13, P0-7, P0-8, P1-18, P1-22, P1-24, P2-2) and the OWNER-STEPS §7 trims for D6. Also: D1's exec.md "Hits on protected winners, left for D5" item is now closed.
