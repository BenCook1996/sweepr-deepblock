# P1-33 review 1

Verdict: APPROVED (0 blocking issues, 3 non-blocking notes)

## What I checked
- Diff: 5 files (server.js +34, setup hub +93/-1, kiwi +3/-2, ungoogled +~20/-3, chromium-linux +~20/-2). Matches plan; only deviation is an extra comment line.
- Audit findings: hub Mental Model / Front-Load Information (detected-browser banner), TR-52 h1; kiwi button order (Play then AMO, h2 now "4 steps"); ungoogled ZIP button and closing CTA now link the file, SHA-256 line, /releases update line; chromium-linux step 2 and callout link the file with SHA-256 and /releases line. All fixed on every target. `Get the offline ZIP` count 0.
- SHA-256 route security (ran lane server on :3931):
  - Exact `pathname ===` match; file path is a constant `path.join(WEBSITE_DIR, 'sweepr-deepblock-extension.zip')`. Nothing from the request reaches the fs call.
  - `?f=../server.js` -> same fixed ZIP hash; `/download/../server.js.sha256`, `/download/%2e%2e/server.js.sha256`, uppercase variant, `/download/x.sha256` -> 404.
  - Body equals `sha256sum` of website/sweepr-deepblock-extension.zip and of the bytes served at /download/sweepr-deepblock-extension.zip (2c5aa7d2...7af1).
  - HEAD 200, text/plain, X-Robots-Tag noindex nofollow, nosniff, Content-Length 97, empty body.
  - Cached by size:mtimeMs in a module-level var; rehashes only when the file changes.
  - Returns before `forwardDownloadTelemetry` (server.js ~8474); server log showed no telemetry for checksum fetches. Not a download event.
  - Not in CLEAN_ROUTES, sitemap, IndexNow, or any HTML `<a href>`.
- Store URLs in the banner (CWS, AMO, Edge, Opera, Play Firefox) all already used elsewhere on the site; all 6 guide targets exist.
- Canonical facts: Safari "in App Store review" matches BRIEF.md. No invented numbers. No em-dashes or hype words in added lines. Copy plain, second person.
- Headless Chrome (own run): Chrome UA -> CWS + Chrome guide; iPhone and macOS Safari -> text + note, no buttons render; Android Chrome at 390 -> "Get Firefox for Android" (Play); Googlebot -> banner hidden. No horizontal overflow. SHA line visible with the right hash on both ZIP pages at 390.
- Earlier lane work intact (counts vs HEAD on all 4 pages for permission copy (P1-13), install_link_copied / desktop-only / copy-link (P1-14), nextStepHeading CTA (P1-15), mobile sticky, `<title>`): unchanged. P1-12's no-auto-update sentence is replaced by the clearer /releases line, as planned.
- Tests: node --check server.js OK; technical-seo-audit PASS (0 broken_internal_link); gsc guard Healthy true; node --test 45/46 (only E20, Windows-only); e2e tiers 1-4: 4 fails, all the known :4173 dashboard ERR_CONNECTION_REFUSED (T1-28, T2-32, T3-18, T4-09).

## Non-blocking notes
1. `/download/sweepr-deepblock-extension.zip.sha256/` (trailing slash) also returns 200 because pathname is slash-stripped. Same fixed file, noindex: harmless.
2. Two simultaneous first requests after a ZIP rebuild each hash the file once (no in-flight dedupe). Small file, harmless.
3. Hub `/download?install=1` count is 3 vs 2 at HEAD: the extra is the hidden static fallback on `#detectedBrowserStore`, always replaced before it can show. Fine.

Owner note (from plan, not a blocker): `scripts/build-category-hubs.mjs` would regenerate the hub with the old h1 if the daily SEO job runs.
