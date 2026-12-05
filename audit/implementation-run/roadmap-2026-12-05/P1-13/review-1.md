# P1-13 review 1 (REVIEWER, lane L6)

Verdict: CHANGES REQUESTED (5 issues, 1 minor).

Scope checked: `git -C /home/claude/wt/L6 diff` (download.html +31, index.html +1, 15 setup pages 1 line each, new tests/download-permissions-table.test.mjs), plan.md, exec.md, extension/manifest.json, background.js, popup.js, welcome.js, content/*.js, rules/*.json, scripts/build-store-packages.mjs, scripts/lib/installer-builder.mjs.

## Tests I ran
- `node --test tests/download-permissions-table.test.mjs`: 5/5 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46; only E20 (Windows packaging) fails. Ignored per ROLES.
- `node scripts/technical-seo-audit.mjs`: PASS. `gsc-consolidation-redirect-guard --check --strict`: Healthy, 0 conflicts.
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: only the :4173 dashboard subtests fail (ERR_CONNECTION_REFUSED), same as exec.md. Not caused by this change.
- No JS files changed, so no `node --check` needed. Side effects cleaned (`git checkout -- data/`, `rm -rf extension/_metadata`).

## Rows verified as true against code
- Table set = manifest `permissions` (9) + `optional_permissions` (clipboardRead) + `host_permissions` (<all_urls>) = 11. Parity test enforces it.
- declarativeNetRequest: static rules 20000 + 12000 + 4000 + 18 + 1 = 36,019. No `declarativeNetRequestFeedback` permission. OK.
- WithHostAccess: tracker_params.json is 1 redirect rule removing 229 params; 4 surrogate redirects in static_ads_and_trackers.json. OK.
- scripting: `syncDeepStealthRegistration` (background.js ~360-400) registers deepstealth-main.js with `excludeMatches` for paused sites. OK.
- tabs: `AUTO_RAM_IDLE_MS = 10 min`, `chrome.tabs.discard`, Zapper via `tabs.sendMessage`; tab sync only when `cloudTabSyncEnabled === true` (default false at ~570). OK.
- alarms (exec's corrected row): licenseVerifyCheck / filterDeltaSync 720 min, weeklyHeartbeat 10080 min sending tier + host_permissions + device_id/browser/os/app_version; url-like keys stripped in `sendAnonymousTelemetry`. OK (good catch by the executor).
- contextMenus: exactly 3 `contextMenus.create` (~2118-2132). OK.
- identity.email: `getIdentityProfileEmail` is used only at ~1429 as a local gate; the chrome-auto-activate POST body has no email. OK.
- clipboardRead: `chrome.permissions.request` only inside the Paste click handlers (popup.js ~253-270, welcome.js ~689-705). OK.
- No em-dashes, no "Nothing leaves your browser"/"zero telemetry" in new copy; protected winners, titles, h1s, analytics, funnel params, sitemap untouched; table has caption, `scope=col/row`, overflow wrapper; note text is 14px.

## Issues

1. **The table describes one manifest, but each store ships a different one.** `scripts/build-store-packages.mjs` and `scripts/lib/installer-builder.mjs` build per-store manifests:
   - `identity` and `identity.email`: only in the Chrome Web Store build (`buildChromeWebStoreManifest` adds them, installer-builder.mjs:32). Stripped from Edge (build-store-packages.mjs ~243), Firefox (~369), Opera (~410) and Safari (~485).
   - `declarativeNetRequestWithHostAccess`: stripped from the Opera build (~410).
   - `clipboardRead`: stripped from the Safari build (~478-495).
   A Firefox, Edge or Opera user reading the table is told they grant an email permission they never grant. Fix: change the intro to say some stores get fewer permissions, and mark these 4 rows with where they apply, e.g. a short line in the Permission cell: "Chrome Web Store version only" (identity, identity.email), "Not in the Opera version" (WithHostAccess), "Not in the Safari version" (clipboardRead). Add a `data-stores`-style attribute or text check to the parity test so it fails if these notes are dropped.

2. **"Some browsers also list your email address." is vague, and on most setup pages it is about a build the reader is not installing.** It appears in download.html `#permissionNote` and all 15 setup notes, including the Firefox-family (firefox, kiwi, librewolf, waterfox, floorp, zen), Edge and Opera pages, whose store builds have no `identity.email`. Replace with a specific, true sentence, e.g. "The Chrome Web Store version also asks to know your email address." (keep FKGL <= 8). Update the test's expectations if they key on the old sentence.

3. **Storage row omits the automatic Pro key backup to the browser sync account.** `syncLicenseBackupToChromeSync` (background.js ~1184, called ~952 and ~1287) writes `sweeprLicenseBackup` (key, plan, expiry) to `chrome.storage.sync` with no opt-in, and `restoreLicenseFromChromeSync` (~1335) reads it back. The tabs row discloses sync for tab lists, so the storage row must disclose this too. Suggested: add to "Why": "Your Pro key is also saved to your browser's sync account, so it comes back on a new computer."

4. **Identity row only describes the automatic check.** There is also a user-started path: popup.js ~52 and welcome.js ~208 offer a Google button that sends `{interactive: true}` (background.js ~3063), which shows Google's consent screen. Add "or when you press the Google sign-in button". Optional but useful: the Chrome build's oauth2 block asks only for `userinfo.email` (installer-builder.mjs:38-41), which is the real basis for "never reads your mail, contacts or files"; a short "It only asks Google for your email address." makes the row stronger.

5. **The owner note in plan.md section 7 / exec.md is wrong and must not reach result.json.** It says the manifest has no `oauth2` so `getAuthToken` can never return a token. The Chrome Web Store build injects `oauth2` (client ID from `GOOGLE_CHROME_EXT_CLIENT_ID`, scope `userinfo.email`) and only warns if the env var is missing (build-store-packages.mjs ~214-218). Correct the note in exec.md to: "Confirm GOOGLE_CHROME_EXT_CLIENT_ID is set for the Chrome Web Store release build; if not, the Google check never completes while identity.email is still requested."

6. **Minor (alarms completeness).** The alarms row omits two timers: `resumeSite:<host>` (~2923, ends a 5-minute site pause) and `activationRescueCheck` (~2209, one check a day after install to see if protection is working). Neither sends data. Optional: add "It also ends a short site pause and runs one setup check the day after install."

Nothing else blocks approval: placement (download: under the store button/badge; home: under the hero CTA trial line; setup: P1-12 note) matches the action, and other lanes' hunks are untouched.
