# P1-13 review 2 (REVIEWER, lane L6)

Verdict: CHANGES REQUESTED (1 issue). All 6 round-1 issues are fixed; 1 new accuracy issue found while checking the fix for issue 1/2.

## Round-1 issues: verified
1. Per-store notes: FIXED. Checked against scripts/build-store-packages.mjs and scripts/lib/installer-builder.mjs. identity + identity.email are added only by `buildChromeWebStoreManifest` (installer-builder.mjs:32) and stripped for Edge (:243), Firefox (:370, asserted :310), Opera (:411, asserted :340), Safari (:478/485). declarativeNetRequestWithHostAccess stripped only for Opera (:411, asserted :337). clipboardRead stripped only for Safari (:478/491). Table rows carry matching visible `data-stores` notes; the intro says some stores get fewer. The parity test derives the expected notes from the build scripts.
2. Vague email sentence: FIXED. 0 leftovers of "Some browsers also list your email address."; download note + all 15 setup notes now name the Chrome build. (See new issue 1: the list of Chrome-build downloads is incomplete.)
3. Storage row: FIXED. Discloses the Pro key sync backup.
4. Identity row: FIXED. Covers the button path and "It only asks Google for your email address" (oauth2 scope is userinfo.email only, installer-builder.mjs:38-41).
5. Owner note: FIXED in exec.md Iteration 1 (GOOGLE_CHROME_EXT_CLIENT_ID step; old "no oauth2" note marked wrong).
6. Alarms row: FIXED. Site pause end + day-after-install check added.

## Tests I ran
- `node --test tests/download-permissions-table.test.mjs`: 7/7 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46, only E20 (Windows packaging) fails, ignored per ROLES.
- `node scripts/technical-seo-audit.mjs`: PASS. `gsc-consolidation-redirect-guard --check --strict`: Healthy, 0 conflicts, 0 broken.
- No changed JS files besides the test (exec ran `node --check` on it). 0 em-dashes in added lines. Side effects cleaned.

## Issues

1. **The Windows installer also ships the Chrome build, but the copy says only "the Chrome Web Store version and my ZIP download".** `compileWindowsInstallerExe` (installer-builder.mjs ~49-80) embeds `website/sweepr-deepblock-extension.zip` (the Chrome Web Store ZIP, copied at build-store-packages.mjs:535) as the `SWEEPRDeepblock.Extension.zip` resource, and installer/SWEEPRDeepblockSetup.cs extracts it (~306, ~360). So `SWEEPRDeepblockSetup.exe` installs a manifest with identity + identity.email. That .exe is the default direct download for Windows visitors on this very page (download.html ~197, ~210, and the `desktopInstallerHref` logic ~546), so a Windows Edge/Brave/Opera user who uses it is told they will not be asked for email when they will. (The Mac .command installer only opens store pages, so it is fine.)
   Fix: in the identity and identity.email row notes, download.html `#permissionNote` and all 15 setup notes, name the Windows installer too, e.g. row note "Only in the Chrome Web Store version, my Windows installer and my ZIP download", and sentence "The Chrome Web Store version, my Windows installer and my ZIP download also ask to see your email address." Keep FKGL <= 8. Update tests/download-permissions-table.test.mjs expectations (the "email notes" test and the chrome-only row text check) to match.

Nothing else blocks approval.
