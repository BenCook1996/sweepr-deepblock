# P1-25 review 1 (REVIEWER)

Verdict: APPROVED (no blocking issues).

## The 4 deviations in exec.md
1. Comment rewording in download.html ("install-started event"): accepted. The plan's own grep=0 check could not pass otherwise. It is only a comment.
2. JS disclosure button in place of `<details>`: accepted. T1-12 and T3-08 (from P1-4) require 0 `<details>` in download.html <main>. The action's goal (fold the 5 chips, Choice Overload) is still met. The button has type=button, aria-expanded and aria-controls, a 44px target, and is progressive enhancement: with JS off the list stays visible (checked). The 5 chip anchors are unchanged. `.hidden` comes after `.flex` in sweepr-tailwind.min.css, so it wins.
3. Kiwi inlink kept as a second sentence: accepted. Without it, /setup/kiwi-browser-android drops below the 4-inlink minimum (new weak_sitemap_inlinks error). The target is the Kiwi EOL guide, so the link is relevant. The copy is plain, no em-dash, and there is no sitemap change. The "Android setup guide" link now goes to the Firefox guide as the audit asked.
4. E16 assertion widened to `/Sweepr DeepBlock|SWEEPR Deepblock/` plus `id="addToBrowserBtn"`: accepted. The test intent (HTML, not a binary) is kept and it is stricter, not weaker.

## One event per click (download.html + nav.js)
- Static: download.html has 0 hits for handleAutoBrowserInstall, extension_install_started and sweeprTrackEvent. In website/ and server.js, the only emitter is nav.js:666 (inside the single delegated document click listener). No other page has its own install tracking. nav.js is included once in download.html.
- Live (local server on :3917, all non-local requests aborted, events read from the /api/analytics/event beacons, 16/16 PASS):
  - Edge `/download?install=1&src=ram_calculator`: 0 events on load, banner hidden, button focused, installers folded. The toggle opens the list and fires no install event. One click on the button gives exactly 1 event {official_store, os:windows, src:ram_calculator}. Banner title "Opening Edge Add-ons...".
  - Chrome /download: 0 on load, 1 on click (official_store, src "(none)"). The Firefox chip click gives exactly 1 event.
  - Chrome calculator "Start 7-Day Free Trial": 1 event {direct_installer, src:ram_calculator}.
  - Opera setup page Opera Add-ons click: 1 event official_store. Edge setup page Edge Add-ons click: 1 event official_store.
  - JS off: the installer list is visible.
- The iOS button click still goes to the copy-desktop-link `cta_click` branch (data-action set at download.html:603), so it sends no install event. That is unchanged.

## Other checks
- Guardrails: TR-12 (load event and onclick event removed, single nav.js event, os added), TR-13 (only focus on ?install=1/store=chrome, banner after a real click, params kept), TR-49 (Edge/Opera hosts in isStore, install_method values kept), TR-150 (src carried; the /order?plan=annual&src=ram_calculator CTA is untouched, as TR-149 requires). No sitemap/IndexNow/noindex changes. The download <title>/h1 are unchanged.
- Copy: the banner title and body match the critic finals AT12/AT13 for all 4 stores. No em-dashes in added lines. Brand is "Sweepr DeepBlock".
- Tests (run by reviewer): node --check nav.js, the audit script and the test file all pass. download.html inline scripts parse (2). technical-seo-audit: 0 errors / 7 warnings, no duplicate_install_event or missing_ga4_* issues. Unit suites: 45/46 pass; the only failure is E20 (Windows/Safari packaging, failed on baseline too). e2e tiers 1-4: the only failures are the 4 :4173 dashboard tests (T1-28, T2-32, T3-18, T4-09), the same set as the executor's baseline.

## Non-blocking notes (no change required)
- a. The nav.js comment hard-codes "5 Dec 2026" as the change date. The owner's GA4 annotation must use the real deploy date.
- b. Pre-existing and out of scope: on Opera, browser_detected reports "chrome" (nav.js has no OPR branch). os and install_method are correct.
