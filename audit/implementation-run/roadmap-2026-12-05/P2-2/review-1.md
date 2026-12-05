# P2-2 review 1

Verdict: APPROVED (status partial: 3 of the 19 source /solutions pages are protected winners and keep their pills until the owner step).

## What I checked
- Diff: 42 files, 51 insertions, 386 deletions. It matches plan sections 2a-2d. On /solutions only 3 kinds of line change: 186 pill `<span>` lines are deleted, and the browser line is added on 25 pages. No title, h1, meta, JSON-LD, id, href or funnel param changed.
- Protected winners: `git diff --stat` is empty for the 4 /solutions and 2 /setup winners. The pill class is left only in fandom, geeksforgeeks and investing-tradingview, as planned. The fandom page height is the same before and after at all 4 widths (CSS-only change).
- Deviation 1 (browser line on 25 pages). It is accurate: BRIEF line 21 says "Live: Chrome, Edge, Brave, Opera, Firefox". Safari is left out, which is correct. I ran my own check of the setup section on every /solutions page, with the new line stripped out:
  - It was added on exactly the 25 pages whose setup section does not name all 5 browsers. On 23 of them the section names only Firefox, and on 2 (bing-copilot, tradingview-charts-web) it leaves out Brave and Opera.
  - On 17 of the 25, Edge and/or Opera appear nowhere else on the page, so without this line the fact would have been lost.
  - It appears once per page (count 1) and on none of the 11 pages that already name all 5, so nothing is duplicated.
  - It sits directly under the "Step-by-Step Setup on Supported Desktop & Firefox Android Browsers" h2, which is the right place. It is plain copy with no hype and no em-dash, and it is styled like body text, not as a pill.
- Deviation 2 (T1-06). It is acceptable and it still blocks invented numbers. A mutation test against the real order.html gave these results:
  - "Rules: <strong>40,000</strong>" FAILS the test.
  - "CMPs: 250" FAILS.
  - The old "1,482 ads" FAILS.
  - The correct "Rules: 36,019 · CMPs: 160" PASSES.
  - The unchanged file PASSES.
  The old asserts only checked that "36,019" and "160" appeared somewhere (any "160" matched). They never blocked a wrong number, so the new test is stricter where it matters. "5 Devices" is still asserted and still present.
- Lost facts: I spot-checked 14 eyebrow subtitles (Miner, IMA, CarbonAds, Outbrain, HTPC, DEXScreener, Ultimate Guitar, RAM, US news ...). Each term still appears 5-13 times in the page body. The version still appears in the body. "Verified Research" carried no fact. The hub count pills can be counted from the cards. The hub "36,019 Static DNR Rules" total is lost, but the hero still lists the ruleset sizes, so that is fine. On /order, the "Rules 36,019 / CMPs 160" in the laptop mock was inside a modal that never opens (`ENABLE_INTRO_MODAL = false`). Product name, 5 devices and plan prices are still in the summary.
- Leftovers: no `blur-3xl`, `software-box`, `laptop-` or `bg-gradient` remain on /order. index and pricing have no `gradient`. style.css has gradients only on `.btn-go`. Tailwind `backdrop-blur-*` is still in markup on about 395 elements, and sweepr-ui.css still defines it. Every HTML page that uses those classes also loads style.css, and so do the server.js SSR templates, so the `!important` override covers all of them. Measured blur is 0 on every page I probed.
- Re-measure: I compared a throwaway HEAD worktree with the lane (Playwright). Pages: /, /pricing, /order, /solutions, tumblr, anilist, crunchyroll and protected fandom. Widths: 320, 390, 768 and 1440.
  - Horizontal overflow is 0 everywhere, before and after. Off-right element counts are unchanged, and /order goes from 1 to 0.
  - Home and /pricing: page height and every measured box (h1, suite card, #compareCardAnnual, #compareCardSuiteAnnual, sticky CTA) are identical at all widths.
  - /order: plan tabs and #submitBtn are identical. The summary h2 is wider (2 lines down to 1 at 320). The page is 112px shorter at 320 and 46px shorter at 390, with no change at 768 or 1440. The screenshot at 320 is clean.
  - /solutions pages are 62-208px shorter (the pill height). The screenshot at 320 is clean.
  - The nav is rgb(255,255,255) with backdrop-filter none on every page. Body background-image is none.
  - Gradient elements per page: home 4->3, pricing 6->4, order 7->1 at 1440. All remaining gradients are primary buttons.
- Tests (my runs):
  - `node --check` on the changed test file: OK.
  - technical-seo-audit: PASS 100%.
  - redirect guard --strict: Healthy, 0 conflicts.
  - schema parity: 0 errors, 1 warning (the existing £89.97).
  - node --test: 46/47 (only E20 fails, Windows-only).
  - e2e tiers 1-4: 27/28, 31/32, 17/18 and 13/15 (1 skipped). The only failures are the 4 known :4173 dashboard ones (T1-28, T2-32, T3-18, T4-09). T1-06 and T2-20 pass.

## Issues
None blocking.

Notes, not changes:
1. At 320px the nav logo text overlaps the language flag. A HEAD screenshot shows the same overlap, so it is not caused by this change and is not in scope here. It is worth a follow-up.
2. With the blur gone, the mobile sticky bar and the menus are `bg-white/95`, so content behind them shows through faintly at 5%. The text is still readable. If the owner wants it fully opaque, a follow-up could make them `bg-white`.
3. The T1-06 guard only catches counts written as "Rules:" or "CMPs:". A bare "50,000 rules" would pass, but the old test would not have caught it either.
