# P1-32 plan: Match demo captures to steps and rewrite the features band on home and /vs

LANE: `/home/claude/wt/L4` (HEAD 43da02d). P0-7 already cut the demo to 5 steps (stepIndex 1,2,3,5,6; `demo_version: '5step-2026-12'`). This action fixes what each remaining step shows and says, adds a11y, and rewrites the home `#features` band.

## Goal and findings closed

- `home`: uxLaw **Mental Model** (Fail): "Demo step 3 'Cookie Banners Auto-Rejected' shows a DevTools network image; step 6 reuses it". aiTells **home-AT1, AT2, AT3, AT4** (features band), **home-AT10, AT11, AT13, AT14** (demo strings). contentIssue **Eliminate Redundancy** (part: "'Included in Pro' badge on all 3 cards") and deleteList item "Per-card 'Included in Pro' badges (index.html:453, 464, 475)". contentIssue **Keep Voice Consistent** (part: "features band 444-478 switches to faceless marketing voice"; AT1/AT2 bring back the "I/my" voice).
- 9 `/vs` pages (`vs`, `vs__adblock-plus`, `vs__adguard-extension`, `vs__brave-shields`, `vs__ghostery-privacy-ad-blocker`, `vs__pie-adblock`, `vs__total-adblock`, `vs__ublock-origin-lite`, `vs__windscribe-robert-adblock`): uxLaw **Information Scent** (Fail: Cookies step shows the DevTools panel, Links step reuses it, slide-3 unused) and **Visibility of System Status** (Needs Work: alt never changes, counter has no aria-live, buttons have no aria-pressed). aiTells per page: step 1 desc, step 2 title+desc, step 3 desc, step 6 (now 5) desc; plus `vs__total-adblock-AT8` (demo h2). IDs per page:
  - vs: AT9, AT10, AT11, AT13 | adblock-plus: AT9, AT10, AT11, AT13 | adguard-extension: AT8, AT9, AT10, AT12 | brave-shields: AT8, AT9, AT10, AT12 | ghostery: AT7, AT8, AT9, AT11 | pie-adblock: AT9, AT10, AT11, AT13 | total-adblock: AT8, AT10, AT11, AT12, AT14 | ublock-origin-lite: AT6, AT7, AT8, AT10 | windscribe: AT8, AT9, AT10, AT12.

Scope note: the /vs pages have no features band (the only "Included in Pro" on /vs is the nav mega-menu at vs/index.html:113, shared nav markup: do NOT touch). "Features band on /vs" in the title = the demo block there.

## Image mapping (both home and /vs, same for all 10 files)

Images that exist now (png + webp pairs both present; the render code swaps `.png` -> `.webp` for the `<source>`):

| stepIndex | step | img now | img after | alt (new) |
|---|---|---|---|---|
| 1 | Install | `/screenshots/deepblock-popup-real.png` | unchanged | keep each page's current alt for the popup (home: `Sweepr DeepBlock extension popup running in Chrome`; /vs: whatever the page's `#demoStageImg` alt is now, e.g. `Sweepr DeepBlock popup running in Chrome` or `Sweepr DeepBlock popup in Chrome`) |
| 2 | YouTube | `/store-assets/slide-1-hero-before-after.png` | unchanged (owner capture pending) | `Store graphic: a YouTube video page without and with Sweepr DeepBlock` |
| 3 | Cookies | `/screenshots/devtools-network-blocked-real.png` | `/store-assets/slide-3-cookie-autoreject.png` | `Store graphic: Sweepr DeepBlock clicking Reject All on a cookie banner, next to the extension popup` |
| 5 | RAM | `/screenshots/chrome-task-manager-ram-real.png` | `/store-assets/slide-5-ram-tamer-privacy.png` | `Store graphic: Tab and RAM Tamer putting tabs idle for 10 minutes to sleep, next to the extension popup` |
| 6 | Links | `/screenshots/devtools-network-blocked-real.png` | unchanged (owner capture pending) | `Chrome DevTools Network panel showing ad and tracker scripts blocked on a test page` |

Why the alts say "Store graphic": slides 1, 3 and 5 are designed store mock-ups, not screen captures (checked visually). Alt text must describe what the image is; never call them captures. Step 6 alt describes the DevTools image honestly (it does not show link cleaning; that needs the owner capture).

## Exact changes

### A. `website/index.html` (1 file)

A1. `#demoStepCounter` (search `id="demoStepCounter">Step 1 of 5</span>`): add `aria-live="polite"` to that `<span>` (keep all classes and text).

A2. The 5 `.demo-step-btn` buttons (search `data-step="0" class="demo-step-btn` ... `data-step="4"`): add `aria-pressed="true"` to data-step 0 and `aria-pressed="false"` to data-step 1-4. Keep labels, classes, data-step values.

A3. `#demoStageImg` initial markup: unchanged (step 1 image + alt stay).

A4. Steps array (search `var DEMO_VERSION = '5step-2026-12';`). Directly above `var steps = [`, add the comment line:
`      // 2026-12-05 (P1-32): step_title strings and step images changed; step_index (1,2,3,5,6) and demo_version unchanged (TR-72/TR-78). Annotate dashboards on ship day.`
Replace the 5 step objects with (stepIndex values unchanged, keep order):
```js
        { stepIndex: 1, img: '/screenshots/deepblock-popup-real.png', alt: 'Sweepr DeepBlock extension popup running in Chrome', title: '1. Pin & Start Your 7-Day Trial', desc: 'Install in Chrome or Edge. No credit card or email is required to block ads right away.' },
        { stepIndex: 2, img: '/store-assets/slide-1-hero-before-after.png', alt: 'Store graphic: a YouTube video page without and with Sweepr DeepBlock', title: '2. YouTube video ads muted and skipped', desc: 'When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.' },
        { stepIndex: 3, img: '/store-assets/slide-3-cookie-autoreject.png', alt: 'Store graphic: Sweepr DeepBlock clicking Reject All on a cookie banner, next to the extension popup', title: '3. Cookie Banners Auto-Rejected', desc: 'It finds the Reject All button on 160 named cookie banner tools and clicks it for you.' },
        { stepIndex: 5, img: '/store-assets/slide-5-ram-tamer-privacy.png', alt: 'Store graphic: Tab and RAM Tamer putting tabs idle for 10 minutes to sleep, next to the extension popup', title: '4. Tab & RAM Tamer Saves Memory', desc: 'Leave a tab alone for 10 minutes and Sweepr DeepBlock puts it to sleep with your browser\'s own tab discard, so it stops using memory.' },
        { stepIndex: 6, img: '/screenshots/devtools-network-blocked-real.png', alt: 'Chrome DevTools Network panel showing ad and tracker scripts blocked on a test page', title: '5. Trackers Stripped From Links', desc: '229 tracking tags such as utm_source, fbclid and gclid are cut from links before the request leaves your browser.' }
```
Copy sources: step 3 desc = home-AT11 final; step 4 (RAM) desc = home-AT13 final; step 5 (Links) desc = home-AT14 final. Step 2: DEVIATION from home-AT10 final ("2. YouTube ads blocked"): home-AT10 was approved only for the title while the old desc ("stripped before video playback begins") stayed; the /vs critic (vs-AT10 rounds 1-2) proved from `extension/content/deepblock-content.js:847-925` (initYouTubeAdShield: waits for `ad-showing`, mutes, sets `currentTime = duration`, clicks Skip) that the ad is muted and skipped, not stopped. Use the critic-approved vs-AT10 pair on home too so home and /vs say the same true thing. Step 1 unchanged on home (no home aiTell for it). Note the `\'` escape in the RAM desc (string is single-quoted).

A5. `render()` (search `if (img) img.src = s.img;`): replace with
`        if (img) { img.src = s.img; img.alt = s.alt; }`
In the `btns.forEach(function(b, idx) {` loop inside render, add `b.setAttribute('aria-pressed', idx === i ? 'true' : 'false');` as the first line of the loop body (keep the className logic as is). Event call unchanged: `window.sweeprTrackEvent('demo_step_completed', { step_index: s.stepIndex, step_title: s.title, demo_version: DEMO_VERSION });`.

A6. Features band `#features`:
- h2 (search `Everything You Need for a Cleaner, Safer Web`) -> `Your browser runs all 36,019 rules. Your pages never reach my servers.` (home-AT1 final). Keep the h2 element and classes.
- subhead `<p>` (search `Works quietly in the background without slowing down your computer`) -> `Filtering runs inside your browser, so your pages are never sent to me. In my Chrome Task Manager test it used about 41 MB (see the capture above).` (home-AT2 final; the 41,924K Task Manager capture is in the `#verified-captures-home` section, which sits above `#features`, so "above" is true).
- Card 1 body (search `Stops annoying video ads and flashing banners`) -> `Blocks ad and tracker requests, including YouTube and other video ads, with 36,019 rules that your browser runs itself. Clicks Reject All on 160 cookie banner systems.` (home-AT3 final).
- Card 3 body (search `Keeps playback smooth against anti-adblock overlays`) -> `Stops sites spotting the blocker, so 'turn off your ad blocker' walls do not load. Right-click any box to hide it. Tabs you have not touched for 10 minutes go to sleep and free their memory.` (home-AT4 final). In HTML write the quotes as plain `'` (fine inside `<p>` text).
- Delete the 3 badge spans inside `#features`: `<span class="text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">Included in Pro</span>` (3 occurrences, inside the cards only). Keep the wrapper `<div class="flex items-center justify-between mb-4">` and the icon div. Do NOT touch the "Included in Pro" at index.html:160 (nav mega-menu).
- Card titles, card 2 body, the suite card: unchanged (not in this action).

### B. `website/vs/*.html` (9 files: index, adblock-plus, adguard-extension, brave-shields, ghostery-privacy-ad-blocker, pie-adblock, total-adblock, ublock-origin-lite, windscribe-robert-adblock)

The demo block is identical in all 9 except: the `#demoStageImg` alt (see B3) and step 1 desc on total-adblock + ublock-origin-lite ("no card needed"). Apply to each file:

B1. `id="demoStepCounter"` span: add `aria-live="polite"`.

B2. The 5 `.demo-step-btn` buttons: `aria-pressed="true"` on data-step 0, `aria-pressed="false"` on 1-4.

B3. Steps array (search `var steps = [` inside the `#interactiveDemo` script). Directly above it add:
`        // 2026-12-05 (P1-32): step_name strings and step images changed; step_index (1,2,3,5,6) and demo_version unchanged (TR-72/TR-78). Annotate dashboards on ship day.`
Replace the 5 objects with (STEP1_ALT = that file's current `#demoStageImg` alt, copied verbatim):
```js
          { stepIndex: 1, img: '/screenshots/deepblock-popup-real.png', alt: 'STEP1_ALT', title: '1. Pin & Start Your 7-Day Trial', desc: 'Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.' },
          { stepIndex: 2, img: '/store-assets/slide-1-hero-before-after.png', alt: 'Store graphic: a YouTube video page without and with Sweepr DeepBlock', title: '2. YouTube video ads muted and skipped', desc: 'When a YouTube ad starts, Sweepr DeepBlock mutes it and jumps to the end.' },
          { stepIndex: 3, img: '/store-assets/slide-3-cookie-autoreject.png', alt: 'Store graphic: Sweepr DeepBlock clicking Reject All on a cookie banner, next to the extension popup', title: '3. Cookie Banners Auto-Rejected', desc: 'Sweepr DeepBlock clicks Reject All for you on 160 named cookie pop-up systems. 5 generic checks catch others it does not know by name.' },
          { stepIndex: 5, img: '/store-assets/slide-5-ram-tamer-privacy.png', alt: 'Store graphic: Tab and RAM Tamer putting tabs idle for 10 minutes to sleep, next to the extension popup', title: '4. Tab & RAM Tamer Saves Memory', desc: 'Idle background tabs sleep after 10 minutes.' },
          { stepIndex: 6, img: '/screenshots/devtools-network-blocked-real.png', alt: 'Chrome DevTools Network panel showing ad and tracker scripts blocked on a test page', title: '5. Trackers Stripped From Links', desc: 'Sweepr DeepBlock strips 229 tracking tags, such as utm_source and fbclid, from links before the page loads.' }
```
(Copy = the per-page aiTells finals listed above: step 1 desc, step 2 title + desc, step 3 desc, links desc. RAM desc unchanged: no aiTell, already accurate.)

B4. Initial step-1 desc in markup (search `<p id="demoStepDesc"` ... `Install in Chrome or Edge with no credit card needed.` / on total-adblock + ublock-origin-lite `Install in Chrome or Edge with no card needed.`) -> `Add it to Chrome, Edge, Brave, Opera or Firefox. Your 7-day Pro trial starts with no card.` so the no-JS state matches step 1. Initial `#demoStepTitle` unchanged.

B5. Click handler (search `if (img) img.src = s.img;`) -> `if (img) { img.src = s.img; img.alt = s.alt; }`. In the `btns.forEach(function(other, j){` loop add `other.setAttribute('aria-pressed', j === idx ? 'true' : 'false');` before the className assignment. Event call unchanged (`step_name: s.title`, `demo_version: '5step-2026-12'`).

B6. `website/vs/total-adblock.html` only: demo h2 (search `Walk Through Sweepr DeepBlock in 5 Steps`) -> `What happens after you install, in 5 steps` (vs__total-adblock-AT8 final, with "6" corrected to 5 because P0-7 removed the AI-slop step).

Files affected: 10 (`website/index.html` + 9 `website/vs/*.html`). Verify with:
`grep -c "slide-3-cookie-autoreject.png" website/index.html website/vs/*.html` -> each >= 1 (home 1, each vs 1);
`grep -c "img.alt = s.alt" ...` -> 1 each; `grep -c 'aria-live="polite"' ...` (counter) -> >= 1 each;
`grep -rn "YouTube Ads Blocked Native\|Pre-roll video ads are blocked\|Pre-roll ads and sidebar promos\|rejects tracking cookies across 160\|Over 229 UTM\|Everything You Need for a Cleaner\|Works quietly in the background" website/index.html website/vs/` -> 0 hits.

## Guardrails to honour (quoted)

- TR-68: "Reject moving #interactiveDemo above the explainers. demo_step_completed keeps its name and payload, with indices per TR-72." -> Do NOT move `#interactiveDemo` or its script on any page (the vs audits' Serial Position Effect fix is rejected).
- TR-72: "Keep the original step_index values (1,2,3,5,6); never reuse 4. Add demo_version='5step-2026-12' to the payload. Annotate the dashboards on ship day."
- TR-78: "Keep the event name, step_index gaps (no reuse of 4) and add demo_version; annotate the step_title change date." -> date comment in code (A4/B3) + owner dashboard step.
- TR-77: "SEO-home title and h1 unchanged."
- Event keys: home sends `step_title`, /vs sends `step_name`. Keep each as is (do not unify).

NOT to change: page `<title>`, `<h1>`, meta, canonical, schema; nav mega-menu "Included in Pro" (index.html:160, vs/index.html:113); demo button labels and data-step; `#interactiveDemo` position; the Next Steps cards (P0-8 already did the Test Lab card); `#verified-captures-home` section; suite card (home-AT15 is a separate action); sitemap/IndexNow; any funnel params. No protected winner is touched.

## Tests

1. Extract and syntax-check every changed inline script: small node script that pulls the `<script>` containing `var steps = [` from each of the 10 files and runs `new Function(code)` (or writes to /tmp and `node --check`). Expect 10/10 parse.
2. A node/grep check that each steps array has `stepIndex` sequence 1,2,3,5,6, 5 `alt:` entries, and `demo_version` present.
3. `node scripts/technical-seo-audit.mjs`
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (home demo counters, src changes, FKGL<=8.5 / 0 em-dash on index.html, vs/total-adblock.html, vs/ublock-origin-lite.html). Run the same suite on a throwaway baseline worktree (`git -C /home/claude/wt/L4 worktree add /tmp/base-P1-32 HEAD`, then `git worktree remove --force /tmp/base-P1-32`) if anything fails, to separate pre-existing failures. NEVER use git stash.
6. Copy checks on new strings: 0 em-dashes, no hype words, brand "Sweepr DeepBlock".
Afterwards: `git -C /home/claude/wt/L4 checkout -- data/ && rm -rf /home/claude/wt/L4/extension/_metadata` before review.

## Owner steps (cannot be done here)

1. Capture 3 real v1.4.1 screenshots (1280x800, PNG + WebP pair, same base name) and swap them into the steps arrays on all 10 pages, updating the alt:
   - step 2 (YouTube): a YouTube ad playing muted then skipped with the extension on (e.g. `/screenshots/demo-youtube-ad-skipped-real.png`). The current slide-1 graphic claims "Playing Immediately · 0 Ads", which overstates the mute-and-skip mechanism.
   - step 3 (Cookies): a real UK news site (BBC or Guardian) cookie banner before, then rejected, with the popup's cookie counter (e.g. `/screenshots/demo-cookie-reject-real.png`).
   - step 6 (Links): address bar before/after for a URL with `?utm_source=x&fbclid=y` (`/screenshots/param-strip-real.png`, name from the vs audits).
2. On ship day annotate GA4/CRM dashboards: `demo_step_completed` step_title (home) and step_name (/vs) strings changed on the ship date; step_index and `demo_version='5step-2026-12'` unchanged (TR-72/TR-78).

Expected status after review: **partial** (code and copy done; real captures for steps 2, 3, 6 are owner work).

## Pages likely to change grade (conservative)

- `home` (C): stays **C**. Fixes Mental Model (partly: steps 3 and RAM now match, step 6 still mismatched), the features-band aiTells and badge redundancy. Other open issues (mobile fold CTA, glue card, trial repetition) remain. resolved: home-AT1..AT4, AT10, AT11, AT13, AT14; "Per-card 'Included in Pro' badges".
- 9 `/vs` pages (C or D): stay at current grade. Fixes Information Scent (partly) and Visibility of System Status, plus 4-5 aiTells each; the brand casing ("SWEEPR Deepblock"), Fogg CTA and Serial Position (rejected by TR-68) issues remain.
