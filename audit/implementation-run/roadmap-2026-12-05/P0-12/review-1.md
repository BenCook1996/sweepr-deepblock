# P0-12 review 1

Verdict: CHANGES REQUESTED (1 issue)

## What I checked
- `git -C /home/claude/wt/L4 diff`: 17 files, 43+/28-, matches plan.md items 1-17 exactly. No title, h1, meta, canonical or JSON-LD changes. The protected 1337x page has only the two TR-119 token edits ("or Safari" -> "Safari is in App Store review", "150+" -> "160"). The benchmarks title and meta are untouched (TR-6). The cookie guide has only the Safari line changed (TR-33). Ghostery's own cell is untouched. The Orion extension-bridge sentence is kept (TR-47). The FAQ page keeps noindex. support.html uses `.value` only and adds no new field (TR-25).
- Facts: every new line says live on Chrome, Edge, Brave, Opera and Firefox (desktop and Android), with Safari in App Store review. The Orion line "does not offer a DNS profile" holds: server.js 302s `/download/sweepr-deepblock.mobileconfig` to `/download?ios=coming-soon`.
- Support prefill: `#supportSubject`, `#supportMessage` and `[data-category-val="general"]` exist, and `chipsWrap` is in scope (declared at :366).
- House style: 0 em-dashes in added lines. New copy uses "Sweepr DeepBlock", plain UK English ("licence") and the first-person maker voice on the FAQ page.
- Tests (run by me):
  - inline script parse: 4/4 ok
  - technical-seo-audit: PASS
  - redirect guard: Healthy true, 0 conflicts
  - schema parity: 0 errors, 13 warnings (pre-existing /vs/total-adblock)
  - node --test: 45/46 (only E20 fails, Windows-only)
- Site-wide grep: I searched `website/**`, server.js-generated copy and README for "Safari", "iOS", "iPhone" and "iPad" alongside ships/available/live/supported/install/covered. Everything else is now "in review" or "waiting for approval", or it is UA-sniff code or a 410 route list. The en-* homepages, faq/index, nav.js/index.html "Safari (iOS Status)", the download.html status table row, and server.js:4614/8477 are all correct.

## Issues
1. website/download.html: one live-Safari claim is left (not in the plan's target list, and missed by its "already says App Store review" check). In `applyBrowserInstructions`, the `info.id === 'safari'` branch (desktop Safari on a Mac) sets the main download button to:
   `if (btnLabelEl) btnLabelEl.textContent = 'Safari Web Extension & macOS Setup (.command)';`
   That button downloads `/download/SWEEPR-Deepblock-Installer.command`. The script (website/SWEEPR-Deepblock-Installer.command) only opens the Chrome Web Store or Firefox Add-ons; it installs nothing for Safari. So a Mac Safari visitor sees a button that offers the Safari Web Extension as a download today.
   Fix: replace the label with `'Mac setup for Chrome, Brave, Edge or Firefox (.command)'`. Leave the subtitle and step1 strings in that branch as they are (already accurate), and keep the `downloadHref`, `downloadName` and `id: 'safari'` unchanged (analytics/funnel).

## Non-blocking (accepted as owner steps, no change needed)
- 1337x JSON-LD `operatingSystem` still lists "iOS" and "Safari". It is schema on a protected winner, and TR-119 covers body tokens only, so it stays an owner step.
- download.html `extUrl` strings "...(App Store Submission in Progress)" and the iOS subtitle "includes a native Apple Safari Web Extension (App Store review in progress)" are qualified and accurate. Leave them.
