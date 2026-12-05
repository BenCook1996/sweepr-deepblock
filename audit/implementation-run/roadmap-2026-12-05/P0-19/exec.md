# P0-19 exec

Lane: /home/claude/wt/L3. Not committed.

## Files changed (1)
- `website/ios-app.html` (19 insertions, 35 deletions)

## What was done (per plan)
1. Inline GA block (the `<script>` after `</style>`, with `__sweeprGaInit`, consent default, `gtag('config','G-01MNBQSL9K', ...)` and the `/metrics/js` loader) replaced with `<script src="/nav.js?v=20261205" defer></script>`. nav.js and server.js untouched.
2. Viewport meta now `width=device-width, initial-scale=1` (pinch zoom back).
3. Safari copy: 3a coverage card rows (desktop row and Safari row, Safari status now muted "In App Store review"), 3b details line, 3c JS iOS branch (orb "IN REVIEW", headline "Waiting for App Store approval", new message). All exactly as in the plan.
4. Saved-key `.catch` no longer shows "PRO ACTIVE" without a past verification; it shows "Not checked" with "Could not check your key. Try again." in #b91c1c. `activateDeepblock()` network error text changed to the same wording.

## Extra item (from the P1-36 review-1 cross-lane note)
P1-36 removed licence activation and the device seat from the Android companion app, but /ios-app still said the app stores the activation.
- "How Mobile Protection Works Today" Android line (was: "Android Companion App: Checks your device's system Private DNS status and stores your 5-device license activation.") now reads: "Android companion app: Checks your phone's Private DNS setting. It does not block ads, does not activate Pro and does not use one of your 5 devices."
- Activate Pro card (`#view-account`): added one muted line under the existing intro: "The Android companion app does not activate Pro and does not use one of your 5 devices. To use Pro on Android, activate it in the Sweepr DeepBlock add-on in Firefox for Android." (I checked that the extension has licence activation: extension/popup.js, background.js.) The card's own form and `activateDeepblock()` logic were not changed. This web page still sends `device_name: 'Android Phone'` when someone activates in a mobile browser. That is the web page activating, not the companion app, so I left it alone.

## Deviations
- None to the plan's edits. One plan test expectation is wrong: `grep -ci "shipped\|Available Now\|ships a native"` returns 1, not 0. It is case-insensitive, so it matches the plan's own new desktop row "Available now" (Chrome, Edge, Brave, Opera and Firefox, which are really available). "shipped" and "ships a native" both return 0, and "Available Now" with that capitalisation returns 0.

## Test results
- Inline script parse: 1 inline script, parses OK (GA block gone).
- Greps: googletagmanager 0; nav.js tag 1; `__sweeprGaInit|gtag('config'` 0; `user-scalable|maximum-scale` 0; `!verifiedAt ||` 0; `noindex, nofollow` 1; `grep -rL nav.js website/*.html` empty (every page now loads nav.js); "stores your 5-device" 0.
- server.js and website/nav.js unchanged; `BOT_UA_RE.test(ua) && !(HONOR_GPC` still present in server.js.
- `git diff --stat`: only website/ios-app.html.
- Served page (PORT=3471): /ios-app has no googletagmanager; Googlebot UA gets 200 with no `/metrics/js` tag in the HTML (nav.js 1).
- Playwright on /ios-app (after a mouse move and 3 s wait): only request host was localhost:3471 (thirdPartyHosts empty). `#sweeprConsentBar` present (1). Viewport is `width=device-width, initial-scale=1`.
- `node --test` on extension-fixes, security-20-pentest and trial-and-cmp: 46 tests, 45 pass, 1 fail. The failure is E20, which needs Windows (expected).
- `node scripts/technical-seo-audit.mjs`: PASS, exit 0. Its warnings match the pre-change baseline exactly.
- Test side effects cleaned (`git checkout -- data/`, `extension/_metadata` removed).

## Owner steps (unchanged from plan)
- Add a GA4 annotation on deploy day (TR-82).
- After deploy, re-run the render crawl for /ios-app and confirm thirdPartyHosts is empty.
