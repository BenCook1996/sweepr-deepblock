# P1-29 review 1

Verdict: APPROVED

Scope: `git -C /home/claude/wt/L3 diff` = 1 file, `website/ios-app.html` (166+/633-). Matches plan (draft) plus the one executor deviation (Android companion-app facts line), which is correct and wanted.

## Orchestrator checks
1. nav.js / consent bar: `<script src="/nav.js?v=20261205" defer></script>` present once. nav.js builds `#sweeprConsentBar` on DOMContentLoaded (nav.js:197-299) with no page markup needed; `lang="en-GB"` -> English copy. Consent reset lives on /privacy (only page with `data-sweepr-consent-reset`), linked from the new footer. No gtag/googletagmanager (TR-82 honoured).
2. noindex: `noindex, nofollow` kept; server.js no-store and Clarity exclusion for ios-app.html untouched; no sitemap/IndexNow change.
3. Safari copy: "Safari for iPhone is in App Store review" (status), "You can't add ... yet", "Safari on Mac is in App Store review too." Matches BRIEF (Safari in review, not live).
4. Android facts (P0-19/P1-36): "does not block ads, does not activate Pro and does not use one of your 5 devices" present; Pro activated in the Firefox add-on with key from /login; "Each phone uses one of your 5 devices". "Private DNS" rephrased as "one network setting" (jargon finding).
5. Device detection: simulated the inline script with 6 UAs (iPhone; iPadOS MacIntel+touch; Android Firefox; Android Chrome; Windows Chrome; Mac Safari no touch) -> ios, ios, android, android, desktop, desktop. Other sections hidden; "Show other devices" reveals all 3 and hides itself. No-JS: all three visible.
6. Nothing users relied on was lost, except the deliberate removal of the pairing/licence form:
   - Pairing QR from /login encodes `/pair?token=` (server.js:7326), not /ios-app; ptk_ codes are still redeemable in the extension popup/welcome and /pair. /api/license-verify and /api/device-link/* stay in use elsewhere.
   - Android APK loads its own bundled assets (MainActivity.java:84-85) and opens non-/app/ URLs externally, so the removed `SweeprAndroid` bridge code on this page was dead.
   - No site page, extension or app links into /ios-app with a hash or query (only the canonical self-link), so no deep links break.
   - AMO add-on link kept; desktop store links added (same URLs as download.html); .zip links removed per deleteList.

## Tests (run by reviewer)
- Inline script syntax: ok 1. No changed .js files.
- Leftover/banned grep (gtag, googletagmanager, user-scalable, maximum-scale, .zip, license-verify, device-link, SweeprAndroid, ptk_, Private DNS, VpnService, DoH, type="email", SWEEPR, em-dash): 0.
- FKGL 4.08, 0 em-dashes, 1 h1, h2s only, no skips. No hype words; first-person maker voice ("I will put the App Store link on this page").
- node --test extension-fixes / security-20-pentest / trial-and-cmp: 46 tests, 45 pass, 1 fail (E20 Windows-only, ignored).
- technical-seo-audit: PASS. gsc-consolidation-redirect-guard --check --strict: exit 0.
- e2e-seo-master tiers 1-4: only the 4 known :4173 dashboard failures (T1-28, T2-32, T3-18, T4-09), same as executor's baseline.
- Link targets /pricing /support /login /privacy /terms /refund all routed; /og/ios-app.png is served dynamically.

## Non-blocking notes (no change required)
1. The old Safari bullet also said "When it goes live, your Pro licence covers it as one of your 5 devices." That line was dropped. Optional to re-add to `#device-ios` later.
2. `#copyLinkStatus` is `hidden` until the first message, so some screen readers may not announce the first update (text set and region shown at the same time). Same pattern as download.html; low impact.
3. Header/footer are hand-built rather than the shared site template (noted in plan as a remaining grade limiter).
