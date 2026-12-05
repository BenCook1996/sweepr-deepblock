# P0-19 review 1

Verdict: APPROVED (no blocking issues; 3 notes recorded).

## What I checked
- Diff: only `website/ios-app.html` (19+/35-). nav.js and server.js unchanged.
- TR-82: inline GA block gone; page now loads `/nav.js?v=20261205` (same tag and version as the other pages, e.g. index.html). nav.js keeps G-01MNBQSL9K, `/metrics` transport_url, first_party_collection and the consent default; server `BOT_UA_RE.test(ua) && !(HONOR_GPC` gate still present. `googletagmanager` 0, `__sweeprGaInit|gtag('config'` 0 in the page (no second GA client). Every website/*.html now loads nav.js. No conflict with page globals (nav.js defines no applyTheme/toggleTheme/switchTab/activateDeepblock).
- Served page (worktree server, port 3473, Googlebot UA): 200, no googletagmanager or `/metrics/js` in HTML, nav.js returns 200.
- Pinch zoom: viewport is `width=device-width, initial-scale=1`; no maximum-scale/user-scalable left.
- Safari copy (AT1-AT3): no "shipped", "ships a native", "Available Now" for Safari; Safari row muted "In App Store review"; iOS JS branch says "waiting for App Store approval". Matches BRIEF ("Safari: in App Store review (not live)"; live list Chrome, Edge, Brave, Opera, Firefox).
- False PRO ACTIVE: `.catch` now needs a real past `verifiedAt` within grace; otherwise "Not checked" plus "Could not check your key. Try again." (#b91c1c). `#actMsg` and `#proBadge` ids exist.
- Android companion lines (orchestrator request): checked against P1-36 commit 1487eba (lane/L7) `scripts/deepblock-mobile-ui.mjs` / `mobile/android/assets/index.html`: app "only checks your phone's Private DNS setting", "does not block ads", "does not use one of your 5 Pro devices", "To use Pro on this phone, open the Sweepr DeepBlock add-on in Firefox and add your licence key there". The ios-app wording matches these facts. Extension popup has licence activation (`handlePopupActivate`), and the Firefox manifest declares Android support, so the Firefox-for-Android pointer is real.
- Guardrails: noindex kept, title/slug untouched, no sitemap/IndexNow, event names and funnel params unchanged, not a protected winner.
- House style in new copy: UK "licence", no em-dashes, no hype, plain short sentences, brand "Sweepr DeepBlock".
- Tests (re-run by me): inline script parse 1/OK; `node --check website/nav.js` OK; extension-fixes + security-20-pentest + trial-and-cmp 45/46 pass (E20 Windows-only, baseline); technical-seo-audit PASS exit 0.

## Notes (not blocking)
1. Timing: the new Android lines ("does not activate Pro and does not use one of your 5 devices") are true for the P1-36 source, but the served `website/SWEEPRDeepblock.apk` still activates and spends a seat until the owner rebuilds it (P1-36 owner step). Ship this together with the rebuilt APK, or accept a short mismatch; recorded in ownerStep.
2. The Activate Pro card now tells Android users to activate in the Firefox add-on, while the form below still offers "Activate Pro on This Device" (on an Android browser it sends device_name 'Android Phone' and spends a seat on a web page that blocks nothing). Pre-existing behaviour, outside this action; worth a later action.
3. Plan test `grep -ci "shipped\|Available Now\|ships a native"` expects 0 but returns 1 because it is case-insensitive and matches the correct desktop row "Available now". Executor flagged this correctly; not a defect.
