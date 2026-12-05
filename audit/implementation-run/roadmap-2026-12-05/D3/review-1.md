# D3 review 1 (reviewer, independent)

Verdict: **CHANGES REQUESTED (1 issue)**. Everything else is approved as is. No commit made, P1-5/result.json not touched.

## What was checked
- Diff of `/home/claude/wt/DEC` against 4ac99d3: `server.js` (+56/-13) and new `tests/d3-suite-downloads.test.mjs`. Matches plan.md 4a-4c exactly.
- Hub re-fetch (WebFetch, 5 Dec 2026), every per-OS target still listed:
  - sweeprvpn.com/download: SWEEPRVPN.exe, SWEEPRVPN.dmg, SWEEPRVPN.mobileconfig, Play `id=com.sweepr.vpn`; Linux has .deb/.rpm/.AppImage so hub is right. (Also: MS Store link, APK labelled v2.5.3 vs v2.6.0 page, as the plan noted.)
  - sweeprcleaner.com/download: `?platform=windows|mac|linux|ios`, Play `id=com.sweepr.app` (plus `?platform=android`, unused by decision).
- Detection order is the same as `website/nav.js:536-542` `detectedOs`: iOS (incl. iPadOS `MacIntel` + `maxTouchPoints > 1`) then Android (incl. `linux` + touch) then windows, cros, mac, linux, other. Bot branch dropped, which only sends bots to the hub. Same edge cases as nav.js (touch ChromeOS and touch Linux laptops get the Play links); acceptable, Play works on ChromeOS.
- Script safety: only the fixed `SUITE_APP_OS_DOWNLOADS` constant is serialised (with `<` escaped); no request, Stripe or env value reaches the script. The script only sets `href` from that constant, keyed by an OS string it computes itself; the `hasOwnProperty` guard blocks prototype keys. Wrapped in try/catch, so the no-JS/hub fallback stays on error.
- CSP: the page is served by `sendHtml`, whose CSP has `script-src 'self' 'unsafe-inline'` with no nonce or hash, so the inline script runs. No CSP change.
- GA4 head / P0-22 / P2-9: exec.md byte-identity check is sound; my own run of the tests confirms the head guard.
- Copy: "Download Sweepr VPN", "Download Sweepr Cleaner", "Setting up another device? See every download for Sweepr VPN and Sweepr Cleaner." Plain UK English, no em-dash, no hype, true with or without JS. Old "Get Sweepr VPN/Cleaner" gone.
- Tests (run by me): `node --check server.js` OK; d3 suite 18/18; extension/security/trial 47 tests, 46 pass, only E20 (Windows-only) fails; p1-4/p0-23/p1-3 36/36. Tree contains only the two expected files.

## Issues

1. **Env overrides are https-only but not limited to allowed hosts.** `SUITE_VPN_URL` / `SUITE_CLEANER_URL` use `httpsUrlOrNull`, which accepts any https host (`https://evil.example/x`, `https://sweeprvpn.com.evil.example/`, or the VPN hub set as the Cleaner override). The override becomes the no-JS button href, the fallback for Linux/ChromeOS/unknown, and both "every download" links, so a typo or a bad env value would send paying Suite customers to the wrong site with no error. Fix (keep `httpsUrlOrNull` byte-identical, as the plan requires):
   - Add a small helper, e.g. `suiteHubOverride(value, host)`, that returns `httpsUrlOrNull(value)` only when `new URL(v).hostname` is exactly `host` or ends with `'.' + host` (VPN: `sweeprvpn.com`; Cleaner: `sweeprcleaner.com`), else null, and use it for the two constants (defaults unchanged).
   - Update the server.js comment to say "https on sweeprvpn.com / sweeprcleaner.com only".
   - Extend the invalid-override test with `https://evil.example/download`, `https://sweeprvpn.com.evil.example/download` (VPN) and `https://sweeprvpn.com/download` used as the Cleaner override: each must fall back to its default hub. Keep the existing valid-override test (`https://sweeprvpn.com/download/all`, `https://sweeprcleaner.com/download/all`) passing.
   - Re-run `node --check server.js`, the d3 suite, and the p1-4/p0-23/p1-3 suites; clean data/ and extension/_metadata.

## For the next round
On approval the reviewer will: commit only `server.js` and `tests/d3-suite-downloads.test.mjs`; update `P1-5/result.json` (drop owner step 2 about the env vars; keep the same-email sign-in confirmation and add a post-deploy per-OS Suite purchase test; regrade `ssr__checkout-success` with `to` = its current grade); run `apply.py P1-5`.
