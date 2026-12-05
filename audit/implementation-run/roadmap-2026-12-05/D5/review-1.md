# D5 Protected pages: review 1

Reviewer, 5 Dec 2026 13:2x UTC. Worktree `/home/claude/wt/DEC` (branch `owner-decisions`). Independent critic: I did not write the plan or the code.

## Verdict: APPROVED (commit 7fb1505)

0 blocking issues. 8 files committed: the 6 protected pages, `notes.md`, `audit/content-ux-audit/protected-registry.json`. data/ was clean and extension/_metadata absent before commit.

## What I checked (re-run myself, not taken from exec.md)

1. Ranking protection, all 6 pages vs HEAD (faf545c): `<title>`, `<h1>`, `<link rel="canonical">`, `<meta name="robots">`, `og:title`, `twitter:title` and every `hreflang` alternate are byte-identical (1337x has 0 hreflang before and after; the other 5 have 4 each). Slugs unchanged.
2. Primary keywords (whole file, case-insensitive), before -> after: "1337x ads" 10->10 (main 3->3), "1337x" 35->35; "fandom" 34->34; "geeksforgeeks ad block" 6->6; "sponsored clutter" 11->11, "malvertising" 12->12; "brave" 45->45; "thorium ad block" 4->4. Secondary terms that sat only inside deleted decorative pills drop by 1-2 (e.g. GeeksforGeeks main 16->15, "apple silicon" 20->19, Thorium "MV3" 17->15); these pills were deleted by owner decision 15 and the aiTells critic finals ("keyword kept"), so this is expected, not a regression. TR-120 on 1337x: main words 1032->1015 (-1.6%), inside +/-5%.
3. Truth of every new sentence:
   - "4 blocking and 4 stealth checks. None look for Sweepr DeepBlock itself. For a second opinion, try d3ward toolz." matches /tools/test-lab (its JSON-LD: "4 blocking checks ... and 4 stealth checks ... No check looks for Sweepr DeepBlock itself"; the page links d3ward.github.io/toolz). Same string is already on 9 other pages.
   - No "passes the Test Lab" / "8/8" claim anywhere on the 6 pages (0 hits for 8/8, "Passes the", "passes the", "confirm full DeepStealth"). The 1337x step now says "run the 8-check Test Lab to test your ad blocker in this browser", which makes no result claim (P1-24 found DeepBlock currently shows Detected on check 6).
   - "Blocks ad hosts before they load" (investing description): true of static DNR rules.
   - "Works in Chrome, Edge, Brave, Opera and Firefox.": matches canonical browser support.
   - "Store mock-up: " added only to figures whose src is /store-assets/slide-*.png (checked every figure); captures under /screenshots/*-real.png are not relabelled.
   - "Mock-ups and captures (none taken on Fandom / Investing.com)": no figure caption claims a capture on those sites.
   - Fandom CTA "Start 7-Day Free Trial" -> /download?install=1, the label TR-131 approved on geeksforgeeks.
   - D1 follow-up card "Yearly and 6-month plans renew at the same price. Cancel in 1 click." matches terms.html section 3 ("6-month, annual and Complete Suite plans renew at the same price") and the 1-click /login cancel.
   - 1337x JSON-LD operatingSystem now "Windows, macOS, Android, Chrome, Edge, Firefox, Brave, Opera" (Android = Firefox Android, live).
4. 1337x overflow (headless Chrome probe, 320/360/390/768/1440): HEAD had `<main>` 0..378 at 320 and 360 with every child sticking out at 320; now `wide` is empty and main = [0,w] at every mobile/tablet width. Desktop box at 1440 is [216,1224] before and after (unchanged). Other 5 pages: `wide` empty at every width; geeksforgeeks `sc` at 320/360 is the pre-existing long code token inside the answer box (no page scroll, out of scope).
5. Registry: the 6 `metaDescription` baselines equal the files' live meta descriptions; title/h1/canonical/robots/hreflang entries untouched; `CL-D5-2026-12-05` appended after `CL-D1-2026-12-05` and accurately describes the change; file re-serialises byte-identically with `json.dumps(indent=1, ensure_ascii=False)`.
6. Leftovers on the 6 pages: 0 for `Free Extension`, `AI slop`, `Verified Research`, `Related Verified`, `Verified Guide`, `Explore verified`, `verifying`, `rounded-full text-[11px]`, `Safari","`. "SWEEPR Deepblock" left only where pinned: 1337x 2 and investing 1 (data-cta-text), brave-macos 3 (title/og:title/twitter:title). "verified" only in `verifiedCapturesHeading`, `glueVerifiedText` and the static TR-132 card. No em-dash added (the one on 1337x is pre-existing).
7. Markup: every JSON-LD block parses; div/span/p/section/main/a/li/figure/h2 open-close balance is 0 on all 6 pages, same as HEAD.
8. Tests: `technical-seo-audit.mjs` PASS; redirect guard `--check --strict` Healthy, 0 broken/conflicts; `schema-pricing-parity-audit.mjs` 0 errors, 1 known £89.97 warning; `node --test` extension-fixes + security-20 + trial-and-cmp 46/47 (E20 Windows-only); e2e tier 1 27/28 (only the known :4173 dashboard T1-28). Executor's tiers 2-4 results are consistent with the known :4173 failures. No JS files changed, so no `node --check` targets.

## Non-blocking notes (for D6 / later)

- n1. The D1 follow-up (flat-pricing card on investing, brave-macos, thorium) is outside plan.md but was orchestrator-requested and closes D1's "left for D5" item. It also resolves the brave-macos/thorium aiTells "Keep renewals flat" card (AT13/AT14) and their privacyPricing "See Flat Pricing" item; these belong to P0-31 (D1), which this review does not edit. D6 may add them to P0-31's resolved list.
- n2. The changed text of the "See Pricing" and "Run the 8-check Test Lab" cards changes `cta_click.cta_text` on 3 pages; P0-8's ship-day GA4 annotation already covers the Test Lab label. The pricing label change is the same one D1 made on the /vs pages.
- n3. Grades unchanged. investing stays F ("6 Pro protection modules" contradiction, unsourced "250ms-800ms" row, no on-site proof); brave-macos stays F (two Shields settings, per P0-26); 1337x stays F (62%, unsourced table, legacy template). fandom, geeksforgeeks, thorium stay D.
