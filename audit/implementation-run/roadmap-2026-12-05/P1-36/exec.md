# P1-36 exec notes

LANE: `/home/claude/wt/L7` (not committed).

## Files changed (6)
1. `mobile/android/assets/index.html` (+48 / -225): A1-A10 as planned. Viewport zoom re-enabled; title "Sweepr DeepBlock for Android"; brand "Sweepr DeepBlock"; proBadge and its CSS removed; orb, location card, change pill CSS/markup removed; metrics row single column; new home (h1 "This app does not block ads.", subline, AMO button, Firefox-on-Play help line, DNS card with "does not use one of your 5 Pro devices"); Firefox tab rewritten (PLANNED row gone, no em-dash/APK/MV3/lightweight); licence tab replaced (no inputs, no activation; "Manage your devices" -> /login); legal footer (privacy + terms) before bottom nav; nav label "Licence"; script cut to theme/drawer/tab functions + new DNS status + `clearOldLicenceData()` + sync `init()`. All `fetch`, `license-verify`, `redeem-token`, device-id code removed.
2. `scripts/deepblock-mobile-ui.mjs`: regenerated from the HTML (byte parity verified).
3. `mobile/android/src/com/sweepr/deepblock/MainActivity.java` (B1 Javadoc, B2 fallback HTML).
4. `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html` (C1 macOS note + What next (state-on), C2 iOS step 4 simplified + note + What next, C3 legal nav).
5. `safari/SWEEPR DeepBlock/Shared (App)/Resources/Style.css` (D1 footer margin 4px, D2 .note/.next/.legal rules).
6. `safari/SWEEPR DeepBlock/Shared (App)/ViewController.swift` (E1 `decidePolicyFor` opens https link clicks in default browser).

## Deviations from the plan
None. Cosmetic only: one leftover blank line where the orb CSS block was removed; the unused `.c3-bottom-deck` rule and `--orb-*` variables remain (plan allowed this).

## Tests
- T1 parity (`DEEPBLOCK_ANDROID_HTML === index.html`): pass.
- T2 `node --check`: Android inline script pass; Safari Script.js pass; deepblock-mobile-ui.mjs pass.
- T3 leftover greps: Android HTML 0, .mjs 0, backticks 0; Main.html em-dash 0, /privacy 1, /terms 1, "What next" 2; MainActivity.java old strings 0. All as required.
- T4 required strings (companion app / Firefox for Android / addons.mozilla.org): all present.
- T5 `extension-fixes + security-20-pentest + trial-and-cmp`: 45 pass / 1 fail (E20, Windows-only; same as baseline).
- T6 e2e-p0 tier1-3: 72 pass / 33 fail, identical failure list to baseline HEAD. Android-specific: T1-P0-7.2, T1-P0-7.3, T2-P0-7.3, T2-P0-7.4 pass. T1-P0-7.4 (/download copy) and T3-10 fail on baseline too (pre-existing, not caused here).
- T7 safari-and-packaging: 3 pass / 0 fail at top level, subtest failures T4-T11 identical to baseline (Windows/archives).
- T8 FKGL (computeFkglFromHtml): Android home 4.2, licence tab 4.4, Firefox tab 4.5, Safari new copy 4.1. All <= 8.
- T9 Swift: not compiled (no Xcode here). Owner/reviewer check.
- Test side effects discarded (`git checkout -- data/`, `rm -rf extension/_metadata`); `git status` shows only the 6 files.

## Follow-ups (not done here, other lanes / owner)
- `website/ios-app.html:423` still says the Android Companion App "stores your 5-device license activation". Belongs to P0-19 (L3) / P1-29. Exact fix: "<strong>Android Companion App:</strong> Checks your phone's Private DNS setting. It does not block ads and does not use one of your 5 Pro devices."
- Owner: rebuild APK on Windows (`node scripts/build-android-apk.mjs`) after bumping `android:versionCode` 27 -> 28 (keep versionName 1.4.1); until then the served APK still activates and spends a seat. Existing "Mobile Phone"/android seats can be removed at /login. Safari: build in Xcode / CI, tap the legal links on iOS and macOS, include in App Store submission.
