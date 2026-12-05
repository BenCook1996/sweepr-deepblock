# P1-13 plan: Explain the permission prompt above every store button

Lane: L6, worktree `/home/claude/wt/L6` (branch `lane/L6`, HEAD f5db1ca). Planner wrote this; no code edited.

## 1. Goal and the findings it closes

Before a visitor clicks a store button, tell them the browser will ask to "read and change data on all sites", why, and link to a complete, true permission table on /download.

Findings closed:
- **download** (grade D): contentIssue "Provide Helpful Microcopy at Friction Points" (Fail): "Permissions list at 348-353 omits identity, identity.email and optional clipboardRead declared in extension/manifest.json". Raw action "Make the permissions and telemetry claims true: Full permission table from manifest.json; AT6 and AT9."
- **15 /setup pages** (arc, brave-browser-deepstealth, chromium-linux-ubuntu, floorp, google-chrome-manifest-v3, kiwi, librewolf, microsoft-edge-windows-11, mozilla-firefox-desktop-android, opera-gx, orion, ungoogled-chromium-mv3, vivaldi, waterfox, zen): privacyPricing "The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable." (The "Fogg Behavior Model" and "Provide Helpful Microcopy" permission parts were already closed by P1-12's permission note; this action adds the email disclosure and the link to the table.)
- **home**: no listed permission issue, but it is a target. Adds the pre-warning under the hero trial CTA (Fogg: raise Ability at the friction point).

## 2. Why the action's suggested copy is NOT used verbatim

The action text says "nothing leaves your browser". That is false and was rejected by the critic (download-AT9: "replaced the false 'Nothing leaves your browser' with what is actually sent (events + random device ID, background.js:660-690)"). The extension sends status pings with a random install ID (`extension/background.js` `sendAnonymousTelemetry`, ~line 660-696), licence checks, and a Google account check (background.js `attemptChromeProfileAutoActivation`, ~1407). Use the wording already approved and shipped by P1-12 on the setup pages: "Filtering runs on your device, and I do not see the pages you visit."

The link target is `/download#permissions` (the new full table), not `/download#faq`: the FAQ answer is one sentence; the table is the full "why".

## 3. Coordination with other lanes (important: avoid merge conflicts)

Other lanes already committed edits to the same files (not in lane/L6):
- `bea4db0` P0-5 (L3) edits download.html: Opera row "Zero telemetry..." -> "Same rules and features as Chrome." (~line 291), the "Minimal Permissions" card intro + adds Identity and Clipboard bullets (~lines 346-352), and the FAQ answer "Every ad blocker needs site access ... Nothing leaves your browser." (~line 366). It also edits index.html line ~281 ("Zero browsing data collected").
- `d82d150` P0-16 (L3) inserts `<p id="copyLinkStatus" ...>` directly after the `</a>` of `#addToBrowserBtn` (~line 187) and edits JS.
- `2a7c643` P0-14 (L1) rewrites index.html line ~274 (the trial line under the CTA).

Therefore, in this lane:
- **Do NOT edit** in download.html: the Opera row note, the "Minimal Permissions" card (h2, intro, bullet list), the FAQ answer "Why does the browser ask for site permissions?", the line right after `#addToBrowserBtn`'s `</a>`, or any JS. Those are owned by P0-5/P0-16. (A reviewer will see "Nothing leaves your browser" and "Zero telemetry" still in this lane's copy: they are fixed in bea4db0 and must not be touched here.)
- **Do NOT edit** index.html lines 273-275 (trial `<p>`) or 277-289 (`#heroLiveScannerCard`).
- Every insertion below keeps at least 1 unchanged line between it and those hunks, so git can merge cleanly.

## 4. Exact changes

### 4.1 website/download.html (2 insertions)

**(a) Permission note under the store button.** Locate this block (re-locate by content; ~lines 189-193):

```html
            <div id="detectedBrowserBadge" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-emerald-800">
              <span id="detectedBrowserIcon" ...>...</span>
              <span id="detectedBrowserText">Official Chrome Web Store Extension</span>
            </div>
```

Immediately after that closing `</div>` (the one that closes `#detectedBrowserBadge`) and before `<div class="w-full rounded-xl border border-gray-200 bg-gray-50/70 p-3 text-left space-y-2">` ("Direct installers for other browsers and systems:"), insert:

```html
            <p id="permissionNote" class="text-sm text-gray-600 leading-relaxed">When you add it, your browser will ask to let Sweepr DeepBlock read and change data on all sites. That is how it blocks ads and clicks Reject on cookie banners. Filtering runs on your device, and I do not see the pages you visit. Some browsers also list your email address. <a href="#permissions" class="font-semibold text-emerald-700 underline">See every permission and why</a>.</p>
```

(Use `text-sm` (14px), not `text-xs`: audit penalises <12/14px text. The parent is `flex flex-col items-center gap-2`, so the note sits between the badge and the installers box; it is centred by the card's `text-center`, which is fine.)

**(b) Full permission table.** Locate the end of the two-card grid section (the `</section>` that closes `<section class="grid grid-cols-1 md:grid-cols-2 gap-6">`, which contains "What Runs Locally in v1.4.1" and "Minimal Permissions"), immediately followed by a blank line and `<section id="faq" class="space-y-4">`. Insert between that `</section>` and the blank line before `<section id="faq"` (leave the `</section>` line itself untouched):

```html

    <section id="permissions" aria-labelledby="permissions-heading" class="glass-card bg-white border border-gray-200 rounded-2xl p-6 space-y-4">
      <h2 id="permissions-heading" class="text-xl font-extrabold text-gray-900">Every permission, and why I ask for it</h2>
      <p class="text-gray-600 leading-relaxed">This is every permission in the extension's manifest for v1.4.1. If one worries you, email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 underline font-semibold">support@sweeprdeepblock.com</a> and I will explain it. To see what data leaves your browser, read my <a href="/privacy" class="text-emerald-700 underline font-semibold">privacy policy</a>.</p>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm" style="min-width:40rem">
          <caption class="sr-only">Sweepr DeepBlock v1.4.1 permissions, why each one is needed, and what it never does</caption>
          <thead>
            <tr class="border-b border-gray-200 bg-gray-50">
              <th scope="col" class="p-3 font-bold text-gray-900">Permission</th>
              <th scope="col" class="p-3 font-bold text-gray-900">Why I need it</th>
              <th scope="col" class="p-3 font-bold text-gray-900">What it never does</th>
            </tr>
          </thead>
          <tbody class="text-gray-700">
            <tr data-permission="&lt;all_urls&gt;" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Read and change data on all sites<br><code class="text-xs font-normal">&lt;all_urls&gt;</code></th><td class="p-3">Lets the cookie banner tool, the anti-adblock shield and the Element Zapper run on the pages you open.</td><td class="p-3">It never sends me the pages you visit, your searches, form text or passwords.</td></tr>
            <tr data-permission="declarativeNetRequest" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Block content on pages<br><code class="text-xs font-normal">declarativeNetRequest</code></th><td class="p-3">Hands my 36,019 rules, plus up to 100 rules I update over the air, to your browser. The browser then blocks ad and tracker requests itself.</td><td class="p-3">It never tells me which pages you load or which requests were blocked.</td></tr>
            <tr data-permission="declarativeNetRequestWithHostAccess" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Change requests on sites<br><code class="text-xs font-normal">declarativeNetRequestWithHostAccess</code></th><td class="p-3">Lets rules swap some ad scripts for harmless stand-ins, so pages do not break, and cut 229 tracking tags from links.</td><td class="p-3">It never sends me the links you open.</td></tr>
            <tr data-permission="scripting" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Run scripts on pages<br><code class="text-xs font-normal">scripting</code></th><td class="p-3">Turns the anti-adblock shield (DeepStealth) on for sites, and off for sites you pause.</td><td class="p-3">It never sends page content to me.</td></tr>
            <tr data-permission="tabs" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">See your tabs<br><code class="text-xs font-normal">tabs</code></th><td class="p-3">Tab &amp; RAM Tamer finds tabs you have not used for 10 minutes and puts them to sleep. It also lets the Zapper and the pause button work on the tab you are on.</td><td class="p-3">It never sends your open tabs or history to me. Saved tab lists only go to your own browser sync account, and only while tab sync is on.</td></tr>
            <tr data-permission="alarms" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Timers<br><code class="text-xs font-normal">alarms</code></th><td class="p-3">Runs the idle-tab check every 5 minutes and tells the extension when your trial ends.</td><td class="p-3">It sends nothing. It is only a timer.</td></tr>
            <tr data-permission="contextMenus" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Right-click menu<br><code class="text-xs font-normal">contextMenus</code></th><td class="p-3">Adds 3 right-click items: hide an element, pause on this site, and put idle tabs to sleep.</td><td class="p-3">It sends nothing. It only adds menu items.</td></tr>
            <tr data-permission="storage" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Storage<br><code class="text-xs font-normal">storage</code></th><td class="p-3">Saves your settings, paused sites, trial dates, a random install ID and your Pro key in your browser.</td><td class="p-3">It never sends your settings or paused sites to me. Your Pro key is only sent to check that it is valid.</td></tr>
            <tr data-permission="identity" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Google account check<br><code class="text-xs font-normal">identity</code></th><td class="p-3">If you are signed into Chrome and do not have Pro, the extension asks Google for a sign-in token. If Google gives one, my licence server uses it to see if your Google email already has a paid plan. Then you do not have to type a key.</td><td class="p-3">It never posts to your Google account or reads your mail, contacts or files.</td></tr>
            <tr data-permission="identity.email" class="border-b border-gray-200" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Your email address<br><code class="text-xs font-normal">identity.email</code></th><td class="p-3">Lets the extension see if the browser is signed in to a Google account, so it only tries the check above when you are.</td><td class="p-3">The extension does not send this email to me. My server only learns it through the Google check above.</td></tr>
            <tr data-permission="clipboardRead" data-optional="true" style="vertical-align:top"><th scope="row" class="p-3 font-semibold text-gray-900">Read the clipboard (optional)<br><code class="text-xs font-normal">clipboardRead</code></th><td class="p-3">Lets you paste a Pro key with one tap. Your browser only asks for it when you press Paste.</td><td class="p-3">It never reads your clipboard in the background. It reads it once, when you press Paste.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
```

Fact sources for every row (the executor and reviewer should spot-check these; do not change a claim without re-checking code):
- manifest: `extension/manifest.json` `permissions` (9), `optional_permissions` (`clipboardRead`), `host_permissions` (`<all_urls>`), content script on `http://*/*`, `https://*/*`.
- all_urls "never" sentence: same wording as P0-5's privacy.html ("The extension never sends me the pages you visit, your searches, form text or passwords"), backed by `sendAnonymousTelemetry` stripping url/domain/hostname/query/path/referrer/history/title keys.
- declarativeNetRequest: 36,019 static rules + 100 OTA dynamic rules are canonical facts (BRIEF). No `declarativeNetRequestFeedback` permission, so the extension cannot read matched requests in store builds (`onRuleMatchedDebug` at background.js ~2103 only works unpacked).
- WithHostAccess: `rules/tracker_params.json` uses `"type": "redirect"` (229 params, canonical); surrogates in `rules/surrogates/*.js` (web_accessible_resources).
- scripting: `syncDeepStealthRegistration` (background.js ~360-400) registers `content/deepstealth-main.js` on http/https with `excludeMatches` for paused sites.
- tabs: `chrome.tabs.discard` (~2570), 10-minute idle (canonical), `chrome.tabs.sendMessage(... START_ELEMENT_ZAPPER)` (popup.js ~990), `chrome.tabs.query({active:true})` (popup.js ~293). Tab sync goes to `chrome.storage.sync` only (`syncSessionsToChromeSync`, ~2500); wording "only while tab sync is on" is true both before and after P0-5 made it opt-in.
- alarms: `ramTamerCheck` every 5 min (~1029, ~1294), `trialExpiryCheck` (~869).
- contextMenus: 3 items in `registerContextMenus` (~2116-2132).
- storage: `pausedSites`, `deviceId` (`ext_db_...`), trial dates, `licenseKey` in `chrome.storage.local`; licence check sends key + device_id (~1600).
- identity / identity.email: `getIdentityProfileEmail` (~1353) reads the profile email locally only to check sign-in; `getIdentityAuthToken` (~1373); POST body to `/api/license/chrome-auto-activate` is `google_access_token, device_id, device_name, os, app_version` (no email). No OAuth scopes are declared, so no Gmail/contacts/Drive access is possible.
- clipboardRead: `navigator.clipboard.readText()` and `chrome.permissions.request({permissions:['clipboardRead']})` only inside the Paste button click handler (popup.js ~250-270, welcome.js ~689-705).

### 4.2 website/index.html (1 insertion)

Locate the trial line under the hero CTA (~lines 273-275):

```html
      <p class="mt-3 text-gray-600 leading-relaxed">
        <strong class="text-gray-800">7-Day Free Pro Trial (No Card):</strong> Every fresh install ...
      </p>
```

Directly after its closing `</p>` (line ~275; leave that line and the trial line itself untouched), insert:

```html
      <p id="permissionNote" class="mt-2 text-sm text-gray-600 leading-relaxed">When you add it, your browser will ask to let Sweepr DeepBlock read and change data on all sites. That is how it blocks ads and cookie banners. <a href="/download#permissions" class="font-semibold text-emerald-700 hover:underline">See every permission and why</a>.</p>
```

Do not touch `#downloadBtn`, its href (`/download?install=1`), `#osDownloadText`, the hero h1, title, meta, JSON-LD, or the mobile scripts.

### 4.3 website/setup/*.html (15 files, 1 replacement each)

Files (15): arc-browser-windows-mac, brave-browser-deepstealth, chromium-linux-ubuntu, floorp-browser-firefox-fork, google-chrome-manifest-v3, kiwi-browser-android, librewolf-hardened-firefox, microsoft-edge-windows-11, mozilla-firefox-desktop-android, opera-gx-gaming-browser, orion-browser-macos-ios, ungoogled-chromium-mv3, vivaldi-power-user-browser, waterfox-privacy-browser, zen-browser-privacy-tabs.

In each, the P1-12 permission note is a single line (~177/178) matching the regex
`<p class="mt-4 text-sm text-gray-600 leading-relaxed">[^<]* may warn you that Sweepr DeepBlock can read and change data on all sites\.`
On that line only, replace the tail

```
Filtering runs on your device, and I do not see the pages you visit. <a href="/privacy" class="text-emerald-700 underline font-semibold">Read my privacy policy</a>.</p>
```

with

```
Filtering runs on your device, and I do not see the pages you visit. Some browsers also list your email address. <a href="/download#permissions" class="text-emerald-700 underline font-semibold">See every permission and why</a>, or <a href="/privacy" class="text-emerald-700 underline font-semibold">read my privacy policy</a>.</p>
```

Keep the "<Browser> may warn you" opening as is (P1-12 chose "may warn" because Load unpacked shows no prompt). Use a small script that does exactly 1 replacement per file and asserts 15 files changed. Do not touch any other line.

**Excluded (do not edit):**
- `setup/thorium-chromium-browser.html` and `setup/brave-macos-apple-silicon.html`: protected winners. TR-109 and TR-114 approve only a closed list of token-level fixes and reject template moves and copy rewrites until after the gate; adding a note is not on the approved list. (Owner step below.)
- `setup/index.html` (hub): it has no store button, only links to /download, where the note now sits.

### 4.4 New test: tests/download-permissions-table.test.mjs

This is the "generated from manifest.json" part: instead of a build step, a parity test fails if the manifest and the table drift. Use `node:test` + `node:assert/strict`, resolve paths from `import.meta.url` (repo root = `..` from tests/). Assertions:
1. Read `extension/manifest.json`; expected = `permissions` ∪ `optional_permissions` ∪ `host_permissions`. Extract the `<section id="permissions" ...>...</section>` block from `website/download.html`; collect every `data-permission="..."` (decode `&lt;`/`&gt;`). Assert the two sets are equal (same size, no extras, no missing).
2. Every name in `optional_permissions` has `data-optional="true"` on its row, and its row text contains "(optional)".
3. download.html has `id="permissionNote"` with `href="#permissions"`; index.html has `id="permissionNote"` with `href="/download#permissions"`.
4. Exactly the 15 setup files above contain `href="/download#permissions"`; thorium-chromium-browser.html and brave-macos-apple-silicon.html do not.
5. The new section, both `#permissionNote` paragraphs and the 15 changed lines contain no em-dash (U+2014) and none of "Nothing leaves your browser", "zero telemetry" (case-insensitive).

## 5. Guardrails to honour

- Protected winners (protected-registry.json): "/setup/brave-macos-apple-silicon", "/setup/thorium-chromium-browser" (+4 /solutions pages): "keep slug/title/h1/body". TR-109: "Reject now: aiTells rewrites ... plus CTA block, Next Steps, sticky bar and step reordering; revisit after the gate (~24 Dec)". TR-114: "Reject aiTells rewrites and template moves until thorium is Indexed and the P2-4 title test has a 14-28 day result." -> not edited.
- TR-46: "Exclude the protected /setup/thorium-chromium-browser and /setup/brave-macos-apple-silicon." -> honoured.
- TR-12 / TR-13 (download): keep event `extension_install_started`, keep `?install=1` and `store` params, do not touch `handleAutoBrowserInstall` (P1-25 owns that) -> no JS edits.
- TR-79 (home): "Reword index.html:281 ... Title and h1 unchanged." -> P0-5 owns line 281; not touched. Home title/h1 unchanged.
- TR-81 (home): "h1 and title unchanged" -> unchanged.
- No sitemap/IndexNow changes; no noindex changes; no title, h1, meta, canonical, JSON-LD, analytics event or funnel-param changes on any page.
- Canonical facts only: 36,019 rules, 100 OTA rules, 229 params, 10-minute idle sleep, v1.4.1, support@sweeprdeepblock.com. Do not claim AI-slop/scam filtering.
- House style: UK English, no em-dashes, no hype words, first person ("I"), "Sweepr DeepBlock". Copy above is FKGL-checked by design (short sentences); the executor should run `computeFkglFromHtml` from `tests/e2e-seo-master/lib/master-harness.mjs` on the new section HTML and report it (target <= 8; if the table body scores above 8, shorten the longest sentence, the identity row, by splitting it, without changing facts).

Explicitly NOT to change: anything listed in section 3; the "Minimal Permissions" card (owned by P0-5; after both lanes merge it becomes a short summary above the full table, see owner/integration note); `nav.js`; extension code; privacy.html.

## 6. Tests to run

1. `node --test tests/download-permissions-table.test.mjs` (new; must pass).
2. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 / Safari packaging failures need Windows: ignore those only).
3. `node scripts/technical-seo-audit.mjs` (no new errors vs HEAD).
4. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template change on 17 pages; compare any failure against a HEAD baseline with `git stash` before calling it new).
6. Targeted greps:
   - `grep -c 'href="/download#permissions"' website/setup/*.html` -> 1 for each of the 15, 0 for thorium/brave-macos/index.
   - `grep -c 'data-permission=' website/download.html` -> 11.
   - `git -C /home/claude/wt/L6 diff --stat` -> exactly 17 HTML files (download, index, 15 setup) + 1 new test file.
   - `git -C /home/claude/wt/L6 diff -U0 website/download.html website/index.html` shows insertions only (no `-` lines).
7. After tests: `git -C /home/claude/wt/L6 checkout -- data/ && rm -rf /home/claude/wt/L6/extension/_metadata` (test side effects).

## 7. Owner / integration steps

- **Integration (whoever merges the lanes):** after P0-5 (bea4db0) and this action are both merged, the "Minimal Permissions" card bullets on /download repeat the new table. Optional follow-up: cut the card's bullet list and change its intro to point at `#permissions`. Not done here to avoid a merge conflict with P0-5.
- **After the gate (~24 Dec) and the TR-109/TR-114 baselines:** add the same permission note to `/setup/thorium-chromium-browser` and `/setup/brave-macos-apple-silicon` (needs a tribunal OK for the body addition on these protected winners).
- **Code finding for the owner (not fixed here):** `extension/manifest.json` has no `oauth2` client ID, so `chrome.identity.getAuthToken` cannot return a token in v1.4.1; the Google account check never completes, but `identity.email` still reads the profile email. Either add the OAuth client or drop `identity`/`identity.email` (ties in with P1-37, which makes the check user-initiated). If dropped, delete the two table rows; the parity test will force that.

## 8. Pages likely to change grade (conservative)

- download (D): resolves contentIssue "Provide Helpful Microcopy at Friction Points" (full permission list incl. identity, identity.email, clipboardRead). Many other issues remain (Quick Links overload, install banner, '[Just Updated]' title, etc.): stays D.
- 15 setup pages: resolves privacyPricing "The identity.email permission is never explained. A privacy-minded visitor will see the browser profile email being readable." Grades unchanged (copy, brand-case, tap-target and link-farm issues remain).
- home: no audit issue maps to this; grade unchanged.
- thorium / brave-macos: not edited; unchanged.
