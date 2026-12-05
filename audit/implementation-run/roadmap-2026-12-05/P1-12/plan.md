# P1-12 plan: Move install steps into the first screen on /setup pages

Lane: L6, worktree `/home/claude/wt/L6` (clean at fde24a9). The planner did not edit the worktree. The edit was dry-run on a copy in `/tmp/p112dry` and measured in headless Chrome.

Helper files in this folder:
- `build_copy.py` writes `copy.json`, which holds the exact new copy for all 15 pages: hero line, steps h2, step list, store button, status card line. **`copy.json` is the source of truth for every string below.**
- `apply_edits.py <worktree>` applies the whole change. It is all-or-nothing: it checks every file first, then writes.
- `check.mjs <before-root> <after-root>`: headings, `<details>`, card ids, em-dash count, FKGL and title/h1 parity.
- `measure.mjs <root> [w h]`: y positions of the h1, the install `<ol>`, the step-1 button and the status card.
- `baseline-390.json`, `dryrun-390.json`, `dryrun-1440.json`: the results of the planner's measurements.

## Goal and findings closed

On all 15 target pages the install steps start 2,656 to 3,262 px down at 390x844, between 3.1 and 3.9 screens (see `baseline-390.json`). Above them sit the status card, the hero with 3 buttons, the Direct Answer box, a caveats box, an architecture card and a comparison table. This change puts this order in `<main>`: h1, a short answer, the numbered steps with the store button in step 1, a permission note, the status card, the Direct Answer and caveats boxes, the FAQ, and then the architecture card and table. The CTA block, Related and Next Steps stay where they are.

Target files (15): `website/setup/` + arc-browser-windows-mac, brave-browser-deepstealth, chromium-linux-ubuntu, floorp-browser-firefox-fork, google-chrome-manifest-v3, kiwi-browser-android, librewolf-hardened-firefox, microsoft-edge-windows-11, mozilla-firefox-desktop-android, opera-gx-gaming-browser, orion-browser-macos-ios, ungoogled-chromium-mv3, vivaldi-power-user-browser, waterfox-privacy-browser, zen-browser-privacy-tabs (`.html`).

Findings closed. Each one is in the page audit of all 15 slugs (`setup__<slug>`) unless a slug is named:
- uxLaw **Paradox of the Active User** (Fail): "The numbered steps start 3.x mobile screens down ... The first screen is a status card plus a 3-line H1." Fix: "Put the 3-4 install steps in the first screen, with the store button inside step 1."
- contentIssue **Front-Load Information** (Fail): "Install steps <ol> at ... start at y=...". Fix: "Move the <ol> section directly under </header> and rename it 'Install on X in N steps'. Push the architecture card and table below the FAQ." (On arc, its other half, a dated alert, is not covered. See NOT done.)
- responsive (mobile): "Page is NNNNpx tall on a 844px screen and the install steps sit at y=NNNNpx."
- uxLaw **Choice Overload** (Needs Work), hero part only. Fix: "One primary button (store install). Demote the test lab to a text link after the steps. Delete the pricing button from the hero." The hero button row is deleted and the store button now sits in step 1. The test lab becomes a text link in the last step and in the card.
- deleteList item: Hero button "Pro Plans (£1.99 Intro)" ("pricing before install splits attention").
- contentIssue **Provide Helpful Microcopy at Friction Points**, permission part: "Add ... '<store> will ask to read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device. I do not see the pages you visit.' Link to /privacy." A permission note is added right after the steps. On chromium-linux-ubuntu, the other half ("Unpacked installs do not update themselves") is in step 2. On ungoogled-chromium-mv3 it is also in step 2.
- TR-46 (scope `group:setup`): "Move the card below the install steps; keep its id." The card body is replaced by each page's critic-approved aiTells final for `#glueStatusCard p (above h1)`. These are: chrome-AT11, arc-AT8, brave-browser-deepstealth-AT9, chromium-linux-ubuntu-AT6, floorp-AT9, kiwi-AT7, librewolf-AT6, edge-AT7, firefox-AT7, opera-AT6, orion-AT8, ungoogled-AT6, vivaldi-AT6, waterfox-AT5 and zen-AT7. The same items also close the deleteList item "Status card sentence 'Tested against live ad scripts...'" where a page lists it.
- aiTells finals used verbatim or with only small changes (they belong to the copy this action moves):
  - hero subhead AT1 on every page except Orion, which has no subhead tell (built from orion-AT2), and Floorp, which uses floorp-AT3;
  - install-step finals: chrome-AT9, brave-AT8, chromium-AT5, floorp-AT6/AT7, kiwi-AT2 (button label) and AT6, edge-AT5/AT6, firefox-AT6, zen-AT4/AT5;
  - arc-AT3 (export by 15 December).
- contentIssue **Write for Scannability**: chrome ("Split into step 3 'Pin the icon'..."), edge ("Move the MSN tip out of the <ol>": that tip is already in the Edge caveats box, so it is just removed from the list), opera ("Open Settings (Alt+P in both Opera and Opera GX), then Privacy protection").
- zen per-page action P0 "Remove Safari from the live-browser list in step 4" (zen-AT5 final: "one Pro key covers 5 devices across Chrome, Edge, Brave, Opera and Firefox").
- uxLaw **Information Scent**, partly: the steps and the card now say "8-point test lab". The CTA block, Next Steps and the nav still use other names. P1-15 and other actions own those.

## Exact changes (15 files)

Run once: `python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-12/apply_edits.py /home/claude/wt/L6`. Expect `OK: 15 files updated`.

Inside `<main>` of each file, the script does the following. Each `<main>` today has this exact order of top-level blocks: status card, `<header>`, 2 callout divs, architecture `glass-card` section, table section, steps section, FAQ, CTA, Related, Next Steps. The script stops if any page differs.

1. **Status card** `<div id="glueStatusCard" ...>`: unchanged except for one line. The old line is identical on all 15 pages:
   `<p class="mt-1 text-gray-700 leading-relaxed">Tested against live ad scripts, cookie pop-ups, and tab memory limits. Run the <a href="/tools/test-lab" class="font-bold text-emerald-800 underline">8-point adblock test lab</a> in 30 seconds.</p>`
   It becomes `<p class="mt-1 text-gray-700 leading-relaxed">{card}</p>`, where `{card}` is `copy.json pages.<slug>.card`. Every one links "8-point test lab" to `/tools/test-lab`. Chrome example: "Check `chrome://extensions` shows one ad blocker switched on, then run the 8-point test lab." `id="glueStatusCard"`, `id="glueVerifiedText"`, the text "Last verified 4 Dec 2026 (v1.4.1 release tests)" and the "v1.4.1 Live" pill are kept exactly.
2. **Header**: `<header class="space-y-4">` is indented to 4 spaces (it is at column 0 now). The breadcrumb, badge and h1 are kept exactly. The text of `<p class="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">` is replaced by `copy.json .sub`. The whole hero button row `<div class="flex flex-wrap gap-3 pt-2">` (3 `<a>`: store, "Verify in Live Test Lab", "Pro Plans (£1.99 Intro)") is deleted.
3. **New install section** goes directly after `</header>` and replaces the old steps section:
   ```html
   <section class="glass-card p-6 sm:p-8 bg-white border border-gray-200 rounded-2xl shadow-sm">
     <h2 class="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight mb-4">{h2}</h2>
     <ol class="list-decimal list-inside space-y-2.5 text-sm sm:text-base text-gray-700 leading-relaxed">
       <li>{step 1}<div class="mt-3"><a href="{store}" target="_blank" rel="noopener noreferrer" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">{label} &rarr;</a></div></li>
       <li>{step 2}</li> ...
     </ol>
     <p class="mt-4 text-sm text-gray-600 leading-relaxed">{Browser} may warn you that Sweepr DeepBlock can read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device, and I do not see the pages you visit. <a href="/privacy" class="text-emerald-700 underline font-semibold">Read my privacy policy</a>.</p>
   </section>
   ```
   On ungoogled, `{store}` is `/download`, so the button has no `target`/`rel`. The old "N Steps" / "Safe Migration" / "macOS Only" pill (`text-[11px]`) is dropped. The h2 gives the count, and the pill failed the 12px font check. Every class used already exists in `sweepr-tailwind.min.css` or `style.css`: `.btn` has `min-height:48px`, and `mt-3`, `mt-4` and `mb-4` are present.

   | page | h2 | step-1 button (label → store) | steps |
   |---|---|---|---|
   | google-chrome-manifest-v3 | Install on Chrome in 4 steps | Add to Chrome → CWS | add; pin + trial; one blocker only; test lab |
   | arc-browser-windows-mac | Install on Arc in 4 steps | Add to Arc → CWS | add; arc://extensions + Allow in Incognito; Alt+Shift+Z; export before 15 Dec, Zen guide |
   | brave-browser-deepstealth | Install on Brave in 3 steps | Add to Brave → CWS | Shields Standard then add; YouTube Shields; trial + lab |
   | chromium-linux-ubuntu | Install on Linux Chromium in 3 steps | Add to Chromium → CWS | add (116+); ZIP fallback + no auto-update; trial + lab + RAM calculator |
   | floorp-browser-firefox-fork | Install on Floorp in 4 steps | Add to Floorp → AMO | add (128+); allow all sites, one blocker; Alt+Shift+Z; trial + lab |
   | kiwi-browser-android | Move from Kiwi to Firefox for Android in 3 steps | Add to Firefox for Android → AMO | Firefox from Google Play (link `https://play.google.com/store/apps/details?id=org.mozilla.firefox`) then add; trial + lab; export Kiwi bookmarks, uninstall |
   | librewolf-hardened-firefox | Install on LibreWolf in 3 steps | Add to LibreWolf → AMO | add (128+); turn off bundled uBO; keep cookie wipe + trial + lab |
   | microsoft-edge-windows-11 | Install on Edge in 3 steps | Add to Edge → Edge Add-ons | Get/Add extension; Balanced + one blocker; trial + eye icon + lab |
   | mozilla-firefox-desktop-android | Install on Firefox in 3 steps | Add to Firefox → AMO | desktop add (128+); Android; ETP Standard + trial + lab |
   | opera-gx-gaming-browser | Install on Opera or Opera GX in 3 steps | Add to Opera → Opera Add-ons | add; Alt+P turn off Block ads/trackers; clear YouTube cookies + trial + lab |
   | orion-browser-macos-ios | Install on Orion for Mac in 4 steps | Add to Orion → AMO | turn on Firefox Extensions then add; or Chrome Extensions + CWS link; Content Blocker off; trial + lab |
   | ungoogled-chromium-mv3 | Install on Ungoogled Chromium | Get the offline ZIP → /download | Option A get ZIP; Load unpacked + no auto-update; Option B chromium-web-store; trial + lab |
   | vivaldi-power-user-browser | Install on Vivaldi in 3 steps | Add to Vivaldi → CWS | add; No Blocking; YouTube reset + trial + lab + Vivaldi RAM guide |
   | waterfox-privacy-browser | Install on Waterfox in 3 steps | Add to Waterfox → AMO | add (128+); Run in Private Windows; Standard + one blocker + trial + lab |
   | zen-browser-privacy-tabs | Install on Zen in 4 steps | Add to Zen → AMO | add; allow all sites; one blocker + tab unloader; trial + 5 devices + lab |

   Store URLs are reused from the pages and not changed:
   - CWS: `https://chromewebstore.google.com/detail/sweepr-deepblock-ad-cooki/bkdfhdgmglfancgpkcbdceinfdlccmpc`
   - AMO: `https://addons.mozilla.org/firefox/addon/sweepr-deepblock/`
   - Edge: `https://microsoftedge.microsoft.com/addons/detail/pbidlabhfmaoghmofkaegcgjgmaajhop`
   - Opera: `https://addons.opera.com/en/extensions/details/sweepr-deepblock/`

   Internal links kept from the old steps: `/tools/test-lab`, `/download`, `/tools/browser-ram-calculator`, `/setup/zen-browser-privacy-tabs`, `/guides/how-to-fix-high-ram-usage-on-vivaldi-browser`. The old step links to `/benchmarks` on chrome and firefox are dropped. `/benchmarks` is still linked from the chrome architecture card, the nav and the footer.
4. **New block order**: header, install section, status card, callout 1 (Direct Answer), callout 2 (caveats), FAQ, architecture section, table section, CTA, Related, Next Steps. Blocks are separated by one blank line, and apart from the changes above each block's inner HTML is byte-identical. (`apply_edits.py` also adds one blank line before the 6-space-indented Next Steps `<section>`. This only changes whitespace.)

### Why the step order changed and the store button is in step 1
The action text says "step 1 'Add to <browser>' button". Where a setting step came first and can safely be done after install (chrome, arc, opera, vivaldi, waterfox, floorp, librewolf, chromium), the add step moved to step 1. Where something must come first, step 1 does both parts in two short sentences and then shows the button. Those pages are brave ("Set Shields to Standard ... Then add"), orion ("turn on Firefox Extensions. Then add") and kiwi ("Install Firefox from Google Play. Then open this page in Firefox and add"). On ungoogled the "add" step is getting the ZIP (Option A). Version needs ("Firefox 128 or newer", "Chromium 116 or newer") are kept as a short clause in step 1.

### Copy facts check (no new claims)
- Trial: "Your 7-day Pro trial starts on install, no card." This is in BRIEF.
- 5 devices; Chrome, Edge, Brave, Opera and Firefox are the live stores. Safari is not called live anywhere.
- "Filtering runs on your device, and I do not see the pages you visit." This is backed by `extension/background.js` `sendAnonymousTelemetry`, which strips url/domain/hostname/query/path/referrer/history/title keys, and by `website/privacy.html:204`. The permission note says the browser "may warn". It does not say "will ask", because Load unpacked (ungoogled Option A) shows no prompt.
- No claim that any browser was tested. The card keeps "v1.4.1 release tests" (TR-46).
- No AI-slop, scam or fake-shop claims.
- The new copy has no em-dashes and no hype words, and the brand is always "Sweepr DeepBlock". The FKGL of the new copy is 3.7 to 5.8 per page. Whole-page FKGL drops on every page, for example chrome 12.2 → 9.2 and arc 9.1 → 7.3. The rest of each page is untouched copy owned by other actions.

## Guardrails honoured
- TR-46: "Move the card below the install steps; keep its id. Wording must stay true: 'v1.4.1 release tests' unless that browser was actually tested, never 'tested on <browser>' without a test record. Exclude the protected /setup/thorium-chromium-browser and /setup/brave-macos-apple-silicon." The card is moved below the steps and the permission note, both ids are kept, and glueVerifiedText is byte-identical. The thorium and brave-macos files are not touched.
- TR-109 / TR-114: template moves on thorium and brave-macos "wait until after the gate with a GSC baseline". Neither file is in the target list, and `apply_edits.py` only opens the 15 files.
- Protected winners: no slug, `<title>`, `<h1>`, meta, canonical or JSON-LD changes on any page. `check.mjs` asserts that title and h1 are byte-identical.
- No sitemap/IndexNow/noindex changes. Analytics: no event names or URL params change. Store links keep `chromewebstore.google.com`, `addons.mozilla.org` and the other store hosts, so `nav.js:512-524` `extension_install_started` still fires. Only `cta_text` values change (for example "Add to Chrome →").

## Deliberately NOT done (and why)
- **No `<details>`.** The action's fix says "architecture notes in <details>". Owner changelog `P2-5` (notes.md: "Unfolded `<details>` across all 18 `/setup/*` pages") is enforced by 4 tests: T1-19, T2-29, T3-14 and T4-10 ("0 <details> in <main>"). Re-folding would undo an earlier owner decision and fail those tests. Instead, the architecture card and table move below the FAQ, which is what each page audit's Front-Load fix asks for.
- `website/setup/index.html` (hub): it has no install steps, and P1-33 owns the hub's first screen ("You are on X"). The TR-46 hub card move should be done in P1-33.
- Kiwi hero "Get Firefox for Android" / "Add Sweepr DeepBlock" button pair (P1-33): this action deletes the hero row on kiwi. Step 1 now holds the Google Play link and the AMO button. **P1-33 should not re-add a hero row.** It should accept step 1 as the place for it. The ungoogled/chromium ZIP `href` → `/download/sweepr-deepblock-extension.zip` + SHA-256 also stays with P1-33.
- CTA block, Next Steps reorder and sticky bar (P1-15). Direct Answer / caveats / FAQ / architecture copy rewrites (other aiTells). Inline-link 24px tap targets (Fitts's Law CSS). Badge pill `text-[10px]/[11px]` in the header badge. The arc "Export by 15 December" alert under the h1. The Orion "Tab sleep may not work" note. Edge/Opera tracking in `nav.js` (P1-25).

## Tests to run
1. Apply: `python3 -I .../P1-12/apply_edits.py /home/claude/wt/L6` → `OK: 15 files updated`. `git -C /home/claude/wt/L6 diff --stat` must list exactly the 15 files, and none of `index.html`, `thorium-chromium-browser.html` or `brave-macos-apple-silicon.html`.
2. Before copy for comparisons: `rm -rf /tmp/p112before && mkdir -p /tmp/p112before && git -C /home/claude/wt/L6 archive HEAD website | tar -x -C /tmp/p112before`.
3. `node .../P1-12/check.mjs /tmp/p112before /home/claude/wt/L6`: every row must have h1 1, skips 0, details false, card 1, verified 1, next true, em-dash count less than or equal to before, testlab ≥ 3, title/h1 same true. Planner dry-run: all pass; testlab is 4 to 6.
4. Greps on the 15 files:
   - `Tested against live ad scripts`: 0 hits.
   - `flex flex-wrap gap-3 pt-2`: 0 hits.
   - `glueVerifiedText">Last verified 4 Dec 2026 (v1.4.1 release tests)<`: 1 hit each.
   - `Step-by-Step`: 0 hits in the steps h2.
   - `SWEEPR Deepblock` inside the new `<section>`: 0 hits.
   - In the new copy: `—` 0 hits, and `Safari` 0 hits in Zen step 4.
5. Layout: `cd /tmp && node .../P1-12/measure.mjs /home/claude/wt/L6 390 844` and `... 1440 900`. On all 15 pages, `first` must be `HEADER`, `olInFold` true and `btnFullyInFold` true (button bottom ≤ 844 − 69px sticky bar). Planner dry-run: button bottoms were 660 to 756 at 390x844 and 570 to 664 at 1440x900. Before the change, the ol was at 2,656 to 3,262.
6. `node scripts/technical-seo-audit.mjs`, `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` and `node scripts/schema-pricing-parity-audit.mjs`. No schema change is expected, so these should show no new issues.
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`. Ignore E20 (Windows).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`. This is a template change, so run all 4 tiers. Key tests: T1-11 (setup chrome: glue card, `/tools/test-lab`, nextStepHeading), T1-19/T2-29/T3-14/T4-10 (0 `<details>`, 0 heading skips, footer hub, glue card, Next-Step grid) and T4-10 CDP (no horizontal overflow at mobile on /setup/google-chrome-manifest-v3). Known failures that are not related: the :4173 dashboard tests (T1-28, T2-32, T3-18, T4-09) on this sandbox.
9. Cleanup before review: `git -C /home/claude/wt/L6 checkout -- data/ && rm -rf /home/claude/wt/L6/extension/_metadata`.

## Owner steps
None needed for this action, so it can be marked done. One optional check that does not block: the Arc dates now on the page ("stops working on 22 December 2026", "export ... before 15 December 2026") come from the existing page copy and the critic-approved finals arc-AT1/AT3/AT8. If Arc's shutdown notice changes, update copy.json and re-run.

## Pages likely to change grade (conservative)
I expect no letter-grade changes. The 15 pages are graded C (10) or D (arc, floorp, firefox, orion). Those grades rest on many open issues: the template CTA and Next Steps (P1-15), Direct Answer and FAQ copy and brand case, the 24px tap targets, the 11px pills, long lines and FKGL over 8 in the untouched sections. List each page's fixes as "resolved" with "to" = its current grade:
- Paradox of the Active User
- Front-Load Information
- the mobile "install steps sit at y=..." responsive item
- Choice Overload (hero)
- the "Pro Plans (£1.99 Intro)" hero deleteList item
- the status-card deleteList and aiTells item
- Provide Helpful Microcopy at Friction Points (permission)
- Write for Scannability on chrome, edge and opera

The reviewer could argue D → C for floorp and firefox, because their D rests mostly on the buried steps plus copy that is now fixed in the first screen. Only do that after re-reading their remaining issues.
