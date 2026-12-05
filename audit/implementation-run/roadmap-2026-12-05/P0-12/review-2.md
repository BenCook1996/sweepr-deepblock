# P0-12 review 2

Verdict: APPROVED

## Round-1 issue
1. FIXED. website/download.html `applyBrowserInstructions`, `info.id === 'safari'` branch: label is now 'Mac setup for Chrome, Brave, Edge or Firefox (.command)'. Subtitle, step1, downloadHref, downloadName and `id: 'safari'` unchanged. The diff for this file is that one line only. The iOS branch label 'Safari Web Extension (iOS App Store Review)' and the extUrl strings are qualified and accurate.

## Re-checks
- Re-grep of website/, server.js and README.md for Safari/iOS/iPhone/iPad near ships/available/live/supported/install/works/runs/covers/download, excluding review/approval/coming/not-yet/UA-sniff lines: 0 live claims. Remaining "Safari" hits are "when it is live" notify copy or "Safari status" meta, which are accurate.
- Inline JS in download.html: 2/2 parse.
- technical-seo-audit: PASS. Redirect guard: Healthy true, 0 conflicts. Schema parity: 0 errors, 13 pre-existing warnings. node --test: 45/46 (E20 Windows-only).
- 18 files, 44+/29-, 0 em-dashes in added lines.

## Owner steps (non-blocking)
- 1337x JSON-LD operatingSystem still lists iOS and Safari (protected winner schema, outside TR-119).
- Glance at the terms.html browser-list wording (legal text).
- When Safari goes live: answer "Safari notify" tickets and flip the "App Store review" lines site-wide.
