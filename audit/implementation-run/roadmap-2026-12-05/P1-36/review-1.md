# P1-36 review 1

Verdict: APPROVED (no blocking issues; 2 nits recorded, not required).

## What I checked
- Diff of all 6 files in /home/claude/wt/L7 against plan.md: every item A1-A10, B1-B2, C1-C3, D1-D2, E1 is present and matches the plan text.
- Audit findings on `app__android-companion`: Mental Model (home headline + AMO button), Front-Load, seat spend (no activation, no fetch, no device id), privacy link (footer), pinch-zoom (viewport), 10px labels and proBadge timing (both removed with their markup). Fixed in source.
- Audit findings on `app__safari-container`: permission reassurance (iOS + macOS), Zeigarnik "What next" (iOS always, macOS only when enabled via `.state-on`), privacy and terms links. Fixed in source.
- Tests re-run by me:
  - Parity `DEEPBLOCK_ANDROID_HTML === index.html`: ok.
  - `node --check`: Android inline script, `scripts/deepblock-mobile-ui.mjs`, Safari `Script.js`: all ok.
  - Leftover grep (em-dash, maximum-scale, user-scalable, proBadge, activateDeepblock, license-verify, redeem-token, statusHeadline, orbLabel, PLANNED, SWEEPR, "Deepblock", "License", lightweight) in both Android files: 0. Main.html em-dash: 0. No JS reference to removed ids.
  - extension-fixes + security-20-pentest + trial-and-cmp: 45 pass / 1 fail (E20, Windows-only, baseline).
  - e2e-p0 tier1-3: 72 pass / 33 fail. Android-related failures are T1-P0-7.4 and T3-10; T3-10 fails on the `/download` page text (no "companion" word), not on the changed source HTML; both are pre-existing and match exec.md's baseline comparison.
- Swift (`ViewController.swift`, not compilable here), read by eye:
  - Signature `webView(_:decidePolicyFor:decisionHandler:)` with `@escaping (WKNavigationActionPolicy) -> Void` matches the WKNavigationDelegate optional requirement. The target is `SWIFT_VERSION = 5.0`, so the newer SDK's `@MainActor @Sendable` annotation on the handler does not stop this witness from matching.
  - `ViewController.swift` is compiled only into the two app targets (iOS and macOS sources phases), not the extension target, so `UIApplication.shared` is allowed. `UIApplication.shared.open(url)` uses default `options`/`completionHandler`. `NSWorkspace.shared.open(url)` is an imported ObjC method, so the unused Bool result gives no warning. UIKit/Cocoa are already imported under the same `#if`. Class is main-actor isolated (UIViewController/NSViewController), so the UI calls are on the main actor.
  - Only `.linkActivated` https navigations are diverted; the initial `loadFileURL` (navigationType `.other`) is still allowed. `loadFileURL(... allowingReadAccessTo: Bundle.main.resourceURL ...)` unchanged.
- Server side, removing Android Pro activation:
  - The server never serves or imports `deepblock-mobile-ui.mjs`; only `scripts/build-android-apk.mjs` and test E15 read it.
  - `/api/license-verify` and `/api/device-link/redeem(-token)` are unchanged and still used by the extension and website, so nothing loses an endpoint. No server code expects the companion to call in (no polling, no android-only path). `/api/portal/devices/remove` exists, so the owner step "remove old Mobile Phone seats at /login" is real.
  - Android app links (AMO, Play, /privacy, /terms, /login) go to an external browser through `MainActivity.shouldOverrideUrlLoading` (only `sweeprdeepblock.com/app/` stays in the WebView). `/privacy`, `/terms`, `/login` routes exist in server.js.
- Guardrails: no protected winner, sitemap, IndexNow, noindex, analytics or funnel params touched. AndroidManifest versionName 1.4.1 kept (CL-v141). Safari badge v1.4.1 kept (TR-4). Privacy wording "the pages you visit are not sent to me" follows TR-99 (no "nothing leaves your device"). Canonical "5 devices" kept. Copy: UK English, no em-dashes, no hype; FKGL from exec 4.1-4.5.
- Accessibility: legal links 44px min-height, underlined, `--text` colour; Safari legal nav has `aria-label`; body padding keeps the Android footer above the fixed bottom nav; zoom re-enabled.

## Nits (not blocking)
1. `clearOldLicenceData()` removes `sweepr_db_key` and `sweepr_db_verified_at` but not the old generated device id `sweepr_db_and_id`. Harmless (it is no longer read or sent), but could be removed too for tidiness.
2. Safari Main.html now has "Sweepr DeepBlock" in the new lines and "SWEEPR DeepBlock" in the untouched title/badge/state lines. Intended by the plan (those are P2 actions AT1/AT2/AT5), so leave for that action.

## Left for the owner (unchanged from plan)
- Rebuild and sign the APK on Windows after bumping `android:versionCode` 27 -> 28 (keep versionName 1.4.1); until then the served APK still activates and spends a seat.
- Remove existing "Mobile Phone"/android seats at /login (or in the CRM).
- Build the Safari app in Xcode/CI for iOS and macOS, tap Privacy policy / Terms on both, include in the App Store submission.
- Other lane: `website/ios-app.html:423` (and the `activateDeepblock` card at :457) still describe the Android companion storing a 5-device licence activation.
