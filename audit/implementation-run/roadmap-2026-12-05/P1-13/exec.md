# P1-13 exec notes (EXECUTOR, lane L6, /home/claude/wt/L6, not committed)

## Files changed (17 modified + 1 new = 18)
- website/download.html: +31 lines, insertions only. (a) `<p id="permissionNote">` after `#detectedBrowserBadge` closing `</div>`, linking `#permissions`. (b) New `<section id="permissions">` (heading, intro, 11-row table with caption, th scope) between the two-card grid `</section>` and `<section id="faq">`.
- website/index.html: +1 line, insertion only. `<p id="permissionNote">` after the trial `</p>` under the hero CTA, linking `/download#permissions`. Trial line, CTA, h1, title untouched.
- website/setup/*.html: 15 files, 1 line each (P1-12 note tail replaced per plan 4.3): arc-browser-windows-mac, brave-browser-deepstealth, chromium-linux-ubuntu, floorp-browser-firefox-fork, google-chrome-manifest-v3, kiwi-browser-android, librewolf-hardened-firefox, microsoft-edge-windows-11, mozilla-firefox-desktop-android, opera-gx-gaming-browser, orion-browser-macos-ios, ungoogled-chromium-mv3, vivaldi-power-user-browser, waterfox-privacy-browser, zen-browser-privacy-tabs. thorium / brave-macos-apple-silicon / setup index untouched.
- tests/download-permissions-table.test.mjs (new): 5 tests per plan 4.4 (manifest parity, optional marking, note links, 15-vs-protected setup links, no em-dash / false claims).

## Deviations from the plan
1. **alarms row corrected (fact error in plan).** Plan copy said "It sends nothing. It is only a timer." Code check (`extension/background.js` ~2223-2235, handler ~2630-2650): alarms also schedule `licenseVerifyCheck` (every 720 min, Pro key check), `filterDeltaSync` (every 720 min, rule update fetch) and `weeklyHeartbeat` (every 10080 min, calls `sendAnonymousTelemetry('heartbeat', {tier, host_permissions})`, which also sends device_id, browser, os, app_version). The "sends nothing" claim was therefore false. New row:
   - Why: "Runs the idle-tab check every 5 minutes and tells the extension when your trial ends. It also starts the rule update and Pro key check twice a day, and a weekly status ping."
   - Never: "It never sends the pages you visit. The weekly ping holds a random install ID and basic facts, such as your browser and whether you use Free or Pro."
   Everything else copied verbatim from the plan.
2. Spot-checked other rows: contextMenus = 3 `contextMenus.create` calls (ok); clipboardRead only via `chrome.permissions.request` in a click handler (welcome.js ~697) (ok); ramTamerCheck 5 min (ok); manifest sets match the 11 rows (enforced by the new test).

## Test results
- `node --test tests/download-permissions-table.test.mjs`: 5/5 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass; the 1 fail is E20 (Chrome store packaging, Windows-only, ignore per ROLES).
- `node scripts/technical-seo-audit.mjs`: PASS; 7 listed issues before and after (identical messages vs HEAD baseline via git stash, so no new issues).
- `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy: true, 0 conflicts/broken.
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip). All 4 failures are the :4173 audit dashboard tests (T1-28, T2-32, T3-18, T4-09) failing with fetch failed / ERR_CONNECTION_REFUSED on localhost:4173 (dashboard server not running in this environment), unrelated to this change.
- FKGL (`computeFkglFromHtml` / `computeFkglFromText` from master-harness): download note 4.38, index note 3.72, setup note (kiwi) 5.41, permissions section intro 7.45, full table text 3.8. All <= 8.
- Greps: `data-permission=` in download.html = 11; `/download#permissions` = 1 in each of the 15 setup files, 0 in thorium, brave-macos-apple-silicon, setup/index. `git diff -U0` of download.html and index.html has no removed lines.
- Side effects cleaned: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Notes for reviewer
- "Nothing leaves your browser" and "Zero telemetry" still appear elsewhere in download.html in this lane; they are owned and fixed by P0-5 (bea4db0, lane L3) and deliberately not touched here (plan section 3).
- Owner/integration steps unchanged from plan section 7 (Minimal Permissions card dedupe after merge; thorium/brave-macos after the gate; no oauth2 client ID in manifest so identity check cannot complete).

## Iteration 1 (ITERATOR, fixes for review-1.md, not committed)

Per-store facts checked in code first: `buildChromeWebStoreManifest` (scripts/lib/installer-builder.mjs) adds identity + identity.email and an oauth2 block (scope userinfo.email) only when GOOGLE_CHROME_EXT_CLIENT_ID is set. The same Chrome ZIP is copied to `website/sweepr-deepblock-extension.zip` (build-store-packages.mjs ~535), so the direct ZIP download also has identity/identity.email. Edge, Firefox, Opera, Safari strip identity/identity.email; Opera also strips declarativeNetRequestWithHostAccess; Safari also strips clipboardRead.

1. Per-store table notes (fixed). download.html intro now adds "Some stores get fewer: each row says if it is only in some versions." Four rows carry a visible `<span data-stores="...">` under the permission code: identity and identity.email "Only in the Chrome Web Store version and my ZIP download" (chrome-only); declarativeNetRequestWithHostAccess "Not in the Opera version" (not-opera); clipboardRead "Not in the Safari version" (not-safari). (The reviewer's suggested "Chrome Web Store version only" was widened to include the ZIP download, because the ZIP is the Chrome build.)
2. Vague email sentence (fixed). "Some browsers also list your email address." replaced in download.html #permissionNote and all 15 setup notes with "The Chrome Web Store version and my ZIP download also ask to see your email address." 0 leftovers of the old sentence.
3. Storage row (fixed). Why now adds: "Your Pro key is also saved to your browser's sync account, so it comes back on a new computer." (syncLicenseBackupToChromeSync / restoreLicenseFromChromeSync.)
4. Identity row (fixed). Why adds "It also does this when you press the button to check with your Google account." (popup/welcome CHROME_GOOGLE_AUTO_ACTIVATE interactive:true; the button text is "Verify with Chrome Google account", so the copy avoids calling it a "sign-in" button). Never adds "It only asks Google for your email address." (oauth2 scope userinfo.email only.)
5. Owner note (corrected). The plan section 7 / earlier exec note that "the manifest has no oauth2 so the identity check cannot complete" is WRONG and must not reach result.json. Correct owner step: "Confirm GOOGLE_CHROME_EXT_CLIENT_ID is set for the Chrome Web Store release build; if not, the Google check never completes while identity.email is still requested."
6. Alarms row (fixed). Why adds "It ends a short site pause, and runs one setup check the day after install." (resumeSite:<host> 5 min; activationRescueCheck 1440 min, local badge only.)

Parity test (tests/download-permissions-table.test.mjs), 2 new tests (7 total):
- "rows say which store versions leave a permission out": derives the Chrome set from `buildChromeWebStoreManifest`, and the stripped set per store by reading the Edge/Firefox/Opera/Safari sections of scripts/build-store-packages.mjs (`p !== '...'` filters and the `safariDisallowedPerms` set). Asserts the derived notes equal the expected 4, that each such row has exactly that `data-stores` value plus its visible text, and that every other row has no store note. Mutation check: removing `data-stores="not-opera"` makes it fail.
- "email notes name the Chrome Web Store version": old vague sentence absent, new sentence present in download note + 15 setup notes.

Tests:
- `node --test tests/download-permissions-table.test.mjs`: 7/7 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 (only E20, Windows packaging, ignored per ROLES).
- `node scripts/technical-seo-audit.mjs`: PASS. `gsc-consolidation-redirect-guard --check --strict`: Healthy, 0 conflicts/broken.
- `node --check` on the test file: ok. No em-dashes in download.html. FKGL (computeFkglFromHtml): permissions intro 6.51, download note 4.75, setup note (kiwi) 5.66.
- Side effects cleaned (`git checkout -- data/`, `rm -rf extension/_metadata`).

## Iteration 2

Fixes review-2 issue 1 (Windows installer also ships the Chrome Web Store build with identity + identity.email).
- website/download.html: `identity` and `identity.email` row notes now read "Only in the Chrome Web Store version, my Windows installer and my ZIP download"; `#permissionNote` now reads "The Chrome Web Store version, my Windows installer and my ZIP download also ask to see your email address."
- website/setup/*.html (15 files): same sentence update in each permission note.
- tests/download-permissions-table.test.mjs: STORE_NOTE_TEXT['chrome-only'] and the email-notes regex updated; test title updated.
- Leftover check: 0 matches for "version and my ZIP" in website/ and tests/. 0 em-dashes in added lines. Sentence stays short plain English.

Tests
- `node --test tests/download-permissions-table.test.mjs`: 7/7 pass.
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy, 0 conflicts, 0 broken.
