# P0-5 plan: Rewrite the privacy policy and every 'zero data' claim to match the code

Lane worktree: `/home/claude/wt/L3` (HEAD 98fb157 = P0-4, which already rewrote privacy.html bullets AT4, AT5, AT6, AT7, AT10 and the date line; do not undo them).

## 1. Goal and findings closed

Make every privacy statement on the site describe what v1.4.1 and the server actually do, and make extension tab-session sync opt-in (owner decision: follow the audit, ROADMAP-RUN.md).

Findings closed (page slug: issue label):
- privacy: "'Cookieless' claim is false ..." (already fixed by P0-4 copy; P0-5 keeps it), "Country.is and GeoJS are listed but no code calls them", technicalSeo "Meta description claims 'zero browsing logs uploaded, and full GDPR, UK DPA 2018, and CCPA compliance'", contentIssues "Provide Helpful Microcopy at Friction Points" (no lawful basis / ICO / transfers / retention), "Front-Load Information", "Keep Voice Consistent, Adapt Tone to Context", "Use Plain, Everyday Language", aiTells privacy-AT1, AT2, AT3, AT8, AT9, AT11, AT12, AT13.
- home: privacyPricing "'Zero browsing data collected' sits next to a GA4 tag proxied through /metrics ..." (TR-79).
- faq__does-sweepr-deepblock-track-browsing-history: privacyPricing "'Stores zero web history' is false for the extension", contentIssues "Front-Load Information", "Provide Helpful Microcopy at Friction Points", "Eliminate Redundancy" (Key Facts list), privacyPricing "'Built ... in London' is an unverified location claim", actions "Make tab-session sync opt-in", "Publish the outbound-data table"; aiTells AT1, AT2, AT3, AT4, AT5, AT6.
- glossary: privacyPricing "\"All filtering runs on your device\" sits on a page that sends GA4 events ..." (TR-29).
- reddit: privacyPricing "The privacy answer leaves out GA4 on the site" (TR-102, AT5).
- ai-info: privacyPricing "The privacy row leaves out the analytics this page itself runs", "'Zero browsing logs uploaded' is true, but the extension does send funnel telemetry" (TR-3 disclosure part, AT11).
- tools: privacyPricing "\"Zero browsing history logged\" / \"never log\" ..." (copy half only; the nav.js /tools segment is P1-7), aiTells tools-AT2, tools-AT7.
- download: privacyPricing "'Zero telemetry' claim for Opera is false", "'Nothing leaves your browser' is false for license checks and telemetry", "identity.email permission ... is not disclosed"; aiTells download-AT6, AT8, AT9.
- Leftover sweep (same false absolutes, not in the target list but covered by "every 'zero data' claim"): faq/index.html hub card, benchmarks.html privacy row, tools/browser-ram-calculator.html, vs/pie-adblock.html, vs/ghostery-privacy-ad-blocker.html, and the generator scripts/build-interactive-tools.mjs (so a rebuild does not bring the old copy back).

## 2. Verified code facts the copy relies on (do not state anything beyond these)

- Telemetry: 6 events to /api/telemetry with a persistent `ext_db_` install ID, browser, OS, locale, country_hint; server forwards IP to the CRM (P0-4 copy already says this).
- Trial start (background.js:873-900): install ID, browser+OS fingerprint, version, to /api/trial/start (fallback sweepr-crm-production.up.railway.app).
- Licence re-check every 12 hours (alarm `licenseVerifyCheck` 720 min): key + install ID to /api/license-verify (Railway fallback).
- Google sign-in check (background.js:1424-1470, called with interactive:false at :2172 onInstalled and :2240 onStartup when not Pro): only runs if a browser profile email exists; sends `google_access_token` + install ID + OS + version to /api/license/chrome-auto-activate (Railway fallback); server passes it to the CRM.
- Upgrade-offer check (background.js:2826): `/api/ab/paywall?vid=<install ID>` when the popup/dashboard state loads, at most every 6 hours.
- Filter updates every 12 hours (`filterDeltaSync` 720 min): only `current_version` in the query.
- Local tab sessions (background.js:2576-2611): when Tab & RAM Tamer sleeps tabs (Pro/trial only), up to 5 sessions of up to 30 tab titles and links, stored in chrome.storage.local. Links have secret-looking params (token, key, session, password ...) and #fragments removed (sanitizeTabUrlForBackup, :109).
- Sync (background.js:2500-2518): if `cloudTabSyncEnabled`, last 2 sessions, 15 tabs each, title cut to 60 chars, link to 200, written to chrome.storage.sync; turning it off removes them (`chrome.storage.sync.remove`).
- Pro key backup (background.js:1184-1197): paid key, plan and expiry go to chrome.storage.sync; removed when the key is cleared (:1753).
- Country.is / GeoJS: no script calls them (only listed in server.js CSP connect-src). Microsoft Clarity: CSP allow-list only, no tag on any page.
- No data-retention/purge code exists in this repo for CRM, support or telemetry data. Do NOT invent retention periods.

## 3. Exact changes

### 3.1 extension: make tab-session sync opt-in (default off)

Product decision per audit (faq__does-sweepr-deepblock-track-browsing-history actions "Make tab-session sync opt-in"); keep the popup toggle (popup.html:1088-1094) unchanged.

1. `extension/background.js`, `startLocalTrial...` trialSettings (locate `const trialSettings = {` ... `cloudTabSyncEnabled: true`, ~line 987-994): change `cloudTabSyncEnabled: true` to `cloudTabSyncEnabled: false`.
2. `extension/background.js`, `applyVerifiedLicenseActivation` (locate the block):
   ```js
        cloudTabSyncEnabled:
          priorState && priorState.subscriptionStatus === 'trial_expired'
            ? true
            : Boolean(priorSettings.cloudTabSyncEnabled)
   ```
   replace with:
   ```js
        cloudTabSyncEnabled: Boolean(priorSettings.cloudTabSyncEnabled)
   ```
3. `extension/popup.js`, 3 places that build activation settings with `cloudTabSyncEnabled: true` (near lines 1061, 1159, 1340; locate by content `autoRamTamer: true,\n              cloudTabSyncEnabled: true` etc.): replace `cloudTabSyncEnabled: true` with
   `cloudTabSyncEnabled: Boolean(currentState && currentState.settings && currentState.settings.cloudTabSyncEnabled)`
   (`currentState` is the module-level `let currentState` at popup.js:56; this keeps a user's own earlier choice and otherwise starts off).
4. `extension/welcome.js`:
   - In `directVerifyAndPersistLicense` (two objects near lines 57-64 and 109-116, both `cloudTabSyncEnabled: true`): set `cloudTabSyncEnabled: false`. (No prior-state object in scope there; off is the opt-in default.)
   - In the `markProActivated(finalRes.licenseKey || key, finalRes.settings || { ... cloudTabSyncEnabled: true })` fallback (~line 625-632): replace with `cloudTabSyncEnabled: Boolean(dashboardState.settings && dashboardState.settings.cloudTabSyncEnabled)`.
5. Do NOT edit `safari/SWEEPR DeepBlock/Shared (Extension)/Resources/*` (that build is in App Store review; owner step below).
6. Tests that encode the old default (update the expectation, do not delete the test):
   - `tests/trial-and-cmp.test.mjs` ~line 579 (`online.localStore.settings.cloudTabSyncEnabled, true` after trial install) -> `false`.
   - `tests/trial-and-cmp.test.mjs` ~line 793 (paid upgrade after trial_expired; prior settings all false) -> `false`.
   - `tests/e2e-competitive-gaps/tier1-features.test.mjs` ~line 384 (`state.settings.cloudTabSyncEnabled, true` during trial) -> `false`, and append to that test's title ", tab sync off until the user turns it on" only if the title mentions sync (it says "5-device sync"; leave the title as is).
   - Leave fixture objects that set `cloudTabSyncEnabled: true` as input data untouched.

### 3.2 website/privacy.html (slug, `<title>`, h1, canonical and JSON-LD stay byte-identical)

a. Meta (TR-101 "drop now"; describes only what ships): line 15 `<meta name="description" content="Sweepr DeepBlock Privacy Policy by Benjamin Cook: local ad blocking, zero browsing logs uploaded, and full GDPR, UK DPA 2018, and CCPA compliance.">` ->
   `<meta name="description" content="What Sweepr DeepBlock and sweeprdeepblock.com collect, why, who gets it and how long I keep it. By Benjamin Cook, UK sole trader.">`
   og:description and twitter:description (both `Local on-device ad blocking. Sweepr DeepBlock never uploads, reads, or sells your browsing history.`) -> `Filtering runs in your browser. Here is exactly what Sweepr DeepBlock and this website send, where it goes and how long it is kept.`
   Do not touch title, og:title, twitter:title, canonical, hreflang, the ld+json block, or the inline gtag block (P0-6 owns consent).

b. Hero badge (privacy-AT1 final = delete): remove the whole line `<div class="badge px-3.5 py-1.5 text-xs font-bold mx-auto">GDPR, UK DPA 2018 &amp; CCPA Compliant</div>`. Keep h1 and the "Last updated: 5 December 2026. Benjamin Cook, UK sole trader, trading as Sweepr DeepBlock." line.

c. Summary card (AT2 + AT3, adapted to opt-in sync and to be true both before and after the extension release ships):
   - h2 `100% Local On-Device Blocking Guarantee` -> `What stays in your browser`
   - p -> `Blocking happens inside your browser. The extension never sends me the pages you visit, your searches, form text or passwords. Tab &amp; RAM Tamer keeps a list of the tabs it puts to sleep, and that list stays on your device. The table below lists everything that does leave your browser.`

d. New section directly after the summary card and before the big white card, id `what-leaves-your-browser`:
   ```html
    <section id="what-leaves-your-browser" aria-labelledby="what-leaves-heading" class="glass-card bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8 space-y-4">
      <h2 id="what-leaves-heading" class="text-xl font-extrabold text-gray-900">What leaves your browser</h2>
      <p class="text-gray-700 leading-relaxed">This is every kind of data that Sweepr DeepBlock or this website sends out, and where it goes.</p>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm" style="min-width:40rem">
          <thead>
            <tr class="border-b border-gray-200 bg-gray-50">
              <th scope="col" class="p-3 font-bold text-gray-900">What is sent</th>
              <th scope="col" class="p-3 font-bold text-gray-900">When</th>
              <th scope="col" class="p-3 font-bold text-gray-900">Where it goes</th>
              <th scope="col" class="p-3 font-bold text-gray-900">How long it is kept</th>
            </tr>
          </thead>
          <tbody class="text-gray-700">
            ROWS
          </tbody>
        </table>
      </div>
      <p class="text-gray-700 leading-relaxed">Like any website, my hosts (Cloudflare and Railway) see your IP address when your browser or the extension contacts my server.</p>
      <p class="text-gray-700 leading-relaxed"><strong>Stays on your device only:</strong> your allowlist, block counts, settings, and up to 5 saved tab lists (30 tab titles and links each) that Tab &amp; RAM Tamer makes when it sleeps tabs. Removing the extension deletes them.</p>
    </section>
   ```
   Each ROW is `<tr class="border-b border-gray-200" style="vertical-align:top"><td class="p-3"><strong>LABEL</strong> DETAIL</td><td class="p-3">WHEN</td><td class="p-3">WHERE</td><td class="p-3">KEPT</td></tr>`. Rows, in this order:
   1. `<strong>Site visits and clicks</strong>`: `Pages you view, buttons you click, a Google Analytics cookie ID, and a shortened IP address. Page addresses keep only the plan, ref, src, install and utm_ tags.` | `Each time you use sweeprdeepblock.com` | `My server (/metrics), then Google Analytics 4` | `Google keeps visit-level data for 2 or 14 months, as set in my Google Analytics account.`
   2. `<strong>Extension status pings</strong>`: `The 6 pings listed in section 1A, with your install ID, browser, OS, language and a country guess.` | `At install, on your first block, at block milestones, on onboarding choices and once a week` | `My server, then my customer records system on Railway, with your IP address` | `No time limit is set yet. Ask me and I will delete it.`
   3. `<strong>Trial and licence checks</strong>`: `Your install ID, browser, OS and extension version. Your Pro key, if you have one.` | `When the trial starts, then every 12 hours` | `My licence server (on my own domain, or on Railway if that is down)` | `No time limit is set yet. Ask me and I will delete it.`
   4. `<strong>Google account check</strong>`: `A Google sign-in token and your install ID. My licence server uses the token to see if your Google email has a paid plan.` | `At install and when the browser starts, only if you are signed into Chrome and do not have Pro` | `My licence server` | `No time limit is set yet. Ask me and I will delete it.`
   5. `<strong>Upgrade offer check</strong>`: `Your install ID, so the popup shows the same offer each time.` | `When you open the popup, at most every 6 hours` | `My server` | `No time limit is set yet. Ask me and I will delete it.`
   6. `<strong>Filter updates</strong>`: `Only the extension version number.` | `Every 12 hours` | `My server` | `Nothing about you is sent.`
   7. `<strong>Saved tab lists (optional)</strong>`: `Your last 2 saved tab lists, up to 15 tab titles and links each. Login codes are cut from the links first.` | `Only while Sync Saved Tab Sessions is on in the popup` | `Your own browser sync account (for example, your Google account in Chrome). Never to me.` | `Until you turn the switch off, which removes them.`
   8. `<strong>Pro key backup</strong>`: `Your Pro key, plan and end date, so Pro follows you to your other devices.` | `After you activate a paid key` | `Your own browser sync account. Never to anyone else.` | `Until the key is removed from the extension.`
   9. `<strong>Purchases</strong>`: `Your email, plan and billing details. I never see your card number.` | `When you buy` | `Stripe or PayPal, and my customer records system` | `Billing records: at least 5 years after the 31 January tax return deadline for that year, as HMRC requires.`
   10. `<strong>Support messages</strong>`: `Your name, email and message.` | `When you email me or use the support form` | `My customer records system on Railway` | `No time limit is set yet. Ask me and I will delete it.`

e. Section 1 (`#user-data-collection`):
   - h2 `1. Data I Collect (And What I Never Collect)` -> `1. What I collect`
   - intro p (`Installing the free extension needs no account, email, or card. I collect minimal data on ... only when you buy Pro, sign in, or ask for help:`) -> `Installing the extension needs no account, email or card. Here is what I collect and why:`
   - Account bullet: delete the last sentence ` Free installs never save your email or profile.` (unverified now that the Google account check exists; owner step).
   - Add `id="site-analytics"` to the `<li>` that starts `<strong>Site analytics (Google Analytics 4):</strong>` (P0-4 copy, keep its text).
   - Bullet `<strong>Zero Browsing Logs:</strong> The browser extension never sends visited links, page text, or searches to my servers.` -> `<strong>Your browsing:</strong> The extension never sends me the links you visit, page text or searches.`
   - 1A block: keep P0-4 text as is.

f. Section 3 (`#ai-disclosure`): h2 `3. Automated Filter Builds &amp; Zero AI Training` -> `3. Filter builds and AI`. Bullet `<strong>Support Tools:</strong> I may use helper tools internally to sort bug notes faster.` -> `<strong>Support:</strong> Support messages are stored in my customer records system, hosted on Railway. I answer every message myself.` (AT9 final). Bullet label `Zero AI Training on User Data:` -> `No AI training on your data:` (text after it unchanged).

g. Section 4 (`#third-party-data-collectors`):
   - h2 `4. Service Providers &amp; Zero Advertising Pixels` -> `4. Who else handles your data`
   - intro `The browser extension runs zero third-party SDKs or trackers. This website works only with named infrastructure partners:` -> `The extension contains no third-party code or trackers. This website uses these companies:`
   - GA4 bullet: keep P0-4 text.
   - Stripe bullet -> `<strong>Stripe, Inc. &amp; PayPal:</strong> Handle checkout payments, billing addresses and fraud checks. Stripe's payment form sets its own cookies on the order page to spot fraud.`
   - Pixels bullet -> `<strong>No advertising pixels:</strong> There are no Meta, Reddit, Microsoft UET or other ad pixels on <code class="text-emerald-700 font-semibold">sweeprdeepblock.com</code> or in the extension. I tag some visits by page group, such as comparison pages or the order page, to see where people stop. These tags stay in Google Analytics with the rest of my site stats.` (AT11 final, generalised so P1-7 can trim it.)
   - Cloudflare bullet: keep.
   - Delete the `<li><strong>Country.is &amp; GeoJS:</strong> ...</li>` line (AT12).
   - Add after the list, before the "I never sell" p: `<p>Google, Stripe, PayPal, Cloudflare and Railway are US companies, so your data may be stored or handled in the US.</p>`
   - Keep `I never sell, rent, or trade your personal data to brokers or marketers.`

h. Section 5 permissions:
   - intro `Every permission in ... v1.4.1 powers one user feature:` -> `Here is what each permission in <code ...>manifest.json</code> v1.4.1 is for:` (keep the code element markup).
   - declarativeNetRequest bullet -> `Runs the 36,019 built-in rules and up to 100 over-the-air (OTA) rule updates inside your browser. It does not read page text.`
   - identity bullet text after the label -> AT8 final: `When you install, and each time the browser starts without Pro, the extension asks Chrome for a Google sign-in token. It sends the token and your install ID to my licence server, which checks whether your Google email has a paid plan. This only happens if you are signed into Chrome.` Label: replace `&amp;` between the two codes with `and` is optional; keep as is.
   - storage bullet -> `Saves your allowlist, block count, settings, saved tab lists and signed Pro token on your device.`
   - clipboardRead / host_permissions bullet -> `Lets you paste a key (asked only when you paste), and lets the rules work on the sites you open. Neither sends the sites you visit to me.`
   - Keep the Limited Use paragraph.

i. Section 6 (`#data-retention`): h2 `6. Data Security &amp; Retention` -> `6. How long I keep it`. Replace the p with: `<p>I keep billing records for at least 5 years after the 31 January tax return deadline for that year, as HMRC requires. For the other items, the table above says how long they are kept. Licence keys are signed with Ed25519, a type of digital signature, so the extension can check they came from me.</p>` (AT13 final + plain gloss; drops "TLS 1.3" marketing per deleteList.)

j. New section 7 before rights, id `lawful-basis`:
   ```html
      <section id="lawful-basis" class="space-y-3">
        <h2 class="text-xl font-extrabold text-gray-900">7. Why I am allowed to use your data</h2>
        <ul class="list-disc pl-6 space-y-2 text-gray-700">
          <li><strong>To give you what you paid for (contract):</strong> your email, plan, Pro key, device limit, receipts and support replies.</li>
          <li><strong>Because the law says so (legal obligation):</strong> billing records for HMRC.</li>
          <li><strong>To keep the product working and fair (legitimate interests):</strong> extension status pings, trial and licence checks, the Google account check and stopping key sharing.</li>
          <li><strong>To see which pages help people (legitimate interests):</strong> site analytics. You can object at any time by emailing me.</li>
        </ul>
      </section>
   ```
   (P0-6 must change the analytics line to consent when the consent bar ships; note left for it below.)

k. Rights section, renumber to 8: h2 `7. Your Rights Under GDPR, UK DPA 2018 &amp; CCPA` -> `8. Your rights`. List:
   - `<strong>See your data:</strong> Ask for a copy of what I hold about you.`
   - `<strong>Fix or delete:</strong> Ask me to correct or erase your account record, device hashes and support messages.`
   - `<strong>Object:</strong> Ask me to stop using your data for analytics or pings.`
   - `<strong>No data sale:</strong> Benjamin Cook (trading as Sweepr DeepBlock) never sells personal data.`
   Keep the "To use any right ..." p. Then add:
   `<p><strong>Who is responsible:</strong> Benjamin Cook, UK sole trader, trading as Sweepr DeepBlock, is the data controller. Contact: <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 underline font-semibold">support@sweeprdeepblock.com</a>.</p>`
   `<p>If you are unhappy with how I handle your data, you can complain to the Information Commissioner's Office (ICO) at <a href="https://ico.org.uk/make-a-complaint/" class="text-emerald-700 underline font-semibold" rel="noopener">ico.org.uk/make-a-complaint</a>.</p>`
   Do NOT add a postal address (not known; owner step).

### 3.3 website/index.html (TR-79; title and h1 unchanged)
Line ~281: `<a href="/privacy" class="underline hover:text-emerald-700">Zero browsing data collected</a>` ->
`<a href="/privacy#what-leaves-your-browser" class="underline hover:text-emerald-700">The extension collects no browsing data</a> &middot; <a href="/privacy#site-analytics" class="underline hover:text-emerald-700">This site uses Google Analytics</a>`
Leave line ~394 ("I ship zero ad pixels on this site and sell zero browsing logs") unchanged: true as written. Do not touch the GA4 tag on home.

### 3.4 website/faq/does-sweepr-deepblock-track-browsing-history.html (held page: no sitemap/IndexNow, keep noindex, h1 and title unchanged)
- Meta description, og:description, twitter:description (all three identical, lines ~15/25/30) -> `No. Filtering runs in your browser and no web address reaches my server. Here is the full list of what does leave it.` (TR-21 approved.)
- Date pill `Last Updated: Dec 3, 2026 &middot; Answered by Benjamin Cook` -> `Last updated 5 Dec 2026 &middot; Answered by Benjamin Cook`.
- Lede line 137 -> AT1 final: `No. I never see the pages you visit. Ad, tracker and cookie filtering runs inside your browser, and the extension never sends a web address to my server.`
- h2 `Full Answer and Verified Details` -> `What leaves your browser, exactly` (AT5).
- Keep the p `All 36,019 filter rules, cookie clicks, and link cleanups run locally on your own computer or phone.`
- Replace the p `When you enter a Pro key, the app only checks your key status ...` AND the `<h3>Key Facts at a Glance</h3>` + its `<ul>` (3 bullets, incl. London; AT4/AT6) with:
  ```html
      <p class="text-base text-gray-700 leading-relaxed max-w-prose m-0">These things do leave your browser. None of them include the pages you visit.</p>
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm" style="min-width:32rem">
          <thead><tr class="border-b border-gray-200 bg-gray-50"><th scope="col" class="p-3 font-bold text-gray-900">What</th><th scope="col" class="p-3 font-bold text-gray-900">When</th><th scope="col" class="p-3 font-bold text-gray-900">Where it goes</th></tr></thead>
          <tbody class="text-gray-700">
            <tr class="border-b border-gray-200" style="vertical-align:top"><td class="p-3">Your Pro key (if any) and an install ID that stays the same until you uninstall</td><td class="p-3">When the trial starts, then every 12 hours</td><td class="p-3">My licence server</td></tr>
            <tr class="border-b border-gray-200" style="vertical-align:top"><td class="p-3">A Google sign-in token and the install ID</td><td class="p-3">At install and browser start, only if you are signed into Chrome and do not have Pro</td><td class="p-3">My licence server, to check if your Google email has a paid plan</td></tr>
            <tr class="border-b border-gray-200" style="vertical-align:top"><td class="p-3">6 kinds of status ping: browser, OS, language, a country guess and the install ID</td><td class="p-3">At install, first block, block milestones and once a week</td><td class="p-3">My server, then my customer records system, with your IP address</td></tr>
            <tr class="border-b border-gray-200" style="vertical-align:top"><td class="p-3">Your last 2 saved tab lists, up to 15 tab titles and links each</td><td class="p-3">Only while Sync Saved Tab Sessions is on in the popup</td><td class="p-3">Your own browser sync account, never to me</td></tr>
          </tbody>
        </table>
      </div>
      <p class="text-base text-gray-700 leading-relaxed max-w-prose m-0">This website counts visits with Google Analytics 4, sent through my own domain. It sets first-party _ga cookies and passes a shortened form of your IP address to Google. It runs no Meta, Reddit, Bing or OpenAI pixels. The full list is in my <a href="/privacy#what-leaves-your-browser" class="text-emerald-700 underline font-semibold">privacy policy</a>.</p>
  ```
  (AT2 + AT3 finals, adapted: "shortened" IP matches P0-4's truncation; sync described by switch state, not by trial default.)
- JSON-LD line 52: keep the FAQPage node (removal is TR-23, a separate action) but replace the `acceptedAnswer.text` string with: `No. I never see the pages you visit. Ad, tracker and cookie filtering runs inside your browser, and the extension never sends a web address to my server. It does send your Pro key (if any), a random install ID, a Google sign-in token if you are signed into Chrome without Pro, and 6 kinds of status ping with your browser, OS, language and a country guess. Saved tab lists go to your own browser sync account only if you turn on Sync Saved Tab Sessions.` Keep the JSON valid (escape nothing special; no double quotes in the text).
- Leave the next-step block (`#nextStepHeading`, TR-20) unchanged.

### 3.5 website/faq/index.html (hub card, same false lede)
Line ~183 `No. Sweepr DeepBlock stores zero web history, and I run zero Meta, Reddit, or Bing ad pixels on this site.` -> `No. I never see the pages you visit. Filtering runs inside your browser, and the extension never sends a web address to my server.`

### 3.6 website/glossary/index.html (TR-29)
Line ~448 p text -> `All filtering runs on your device. This site counts visits with Google Analytics, sent through my own server. See what Sweepr DeepBlock stores in the <a href="/privacy" class="font-bold text-emerald-800 underline">privacy policy</a>.`

### 3.7 website/reddit.html (TR-102; held page)
Line ~180 answer p -> `No browsing logs. Filtering runs on your device, and the extension never sends me the pages you visit. It does send a few usage events (install, first block, block milestones and a weekly check-in) with a random install ID and no page addresses. My website counts visits with Google Analytics 4, sent through my own domain (/metrics). There are no Meta, Reddit or Bing ad pixels. The full list is in my <a href="/privacy#what-leaves-your-browser" class="text-emerald-700 underline font-semibold">privacy policy</a>.`
Keep the h2 question. No other reddit edits.

### 3.8 website/ai-info.html (TR-3 disclosure part; held page)
- dd for `Privacy &amp; Ad Pixels` (line ~177) -> `Filtering runs on your device. The extension never sends me the pages you visit. It does send a few usage events (install, first block, block-count milestones and a weekly check-in) with a random install ID and no page addresses. This website uses Google Analytics 4 through my own domain (/metrics). There are no Meta, Reddit or Microsoft ad pixels. <a href="/privacy#what-leaves-your-browser" class="text-emerald-700 underline font-semibold">Full list</a>.`
- Badge `Verified Fact Sheet &middot; Updated 3 Dec 2026` -> `Verified Fact Sheet &middot; Updated 5 Dec 2026` (content changed today).
- Do NOT remove the inline gtag block (TR-3's removal needs the owner's DebugView check; leave for P0-6, which rewrites gtag config on all pages). Do not change title, h1, schema.

### 3.9 website/tools/index.html + scripts/build-interactive-tools.mjs (keep both in sync)
- Hero lede (html ~168, script line 53 `lead:`) -> `Test whether sites can detect your ad blocker, and estimate how much memory your tabs use. Both run in your browser. This site counts visits with Google Analytics (see the privacy policy).`
- FAQ answer (html ~237, script line 66 `a:`) -> `Not your browsing history. The checks run in your browser. My site does record that a test ran and your score, using Google Analytics sent through my own server. Google gets a shortened form of your IP address.` In the HTML only, append ` See the <a href="/privacy#what-leaves-your-browser" class="text-emerald-700 underline font-semibold">privacy policy</a>.` if the script renders `a` as escaped text; if the script inserts `a` as raw HTML, put the same link in the script string too. Check how line 66 is rendered before editing.
- Do not touch nav.js segments (P1-7) or Test Lab copy (P0-8).

### 3.10 website/download.html
- Opera row notes (~291) `Zero telemetry, 18 miner rules, 10-minute idle tab sleep` -> `Same rules and features as Chrome.` (AT6)
- Permissions intro (~346) -> `Here is what each permission does. Questions about any of them? Email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 underline font-semibold">support@sweeprdeepblock.com</a>.` (AT8 final)
- Permissions list: append two items after the Storage item:
  `<li><strong>Identity</strong> lets the extension check, if you are signed into Chrome, whether your Google email already has a paid plan.</li>`
  `<li><strong>Clipboard (optional)</strong> lets you paste a Pro key. It is only asked for when you paste.</li>`
- FAQ answer (~366) -> `Site access lets the rules remove ads and click cookie banners on pages you open. The extension also sends me a few status pings with a random install ID. It never sends the pages you visit.` (AT9 final minus the inaccurate word "anonymous": the ID is persistent.)
- Leave the iPhone button (P0-16) and install events (TR-12) alone.

### 3.11 Leftover sweep (one phrase each, no other edits on these pages)
- `website/benchmarks.html` ~234-235: row `Privacy &amp; Telemetry Pledge` | `Zero Browsing History Collected` | `All filtering, cookie rejection &amp; tab hibernation run 100% locally in-browser` -> `Privacy` | `No browsing history sent to me` | `Filtering, cookie rejection and tab sleep run in your browser. <a href="/privacy#what-leaves-your-browser" class="text-emerald-700 underline">What the extension does send</a>`.
- `website/tools/browser-ram-calculator.html` ~220 and `scripts/build-interactive-tools.mjs` ~179: delete the text ` (zero browsing history logged)` after the Privacy Policy link.
- `website/vs/pie-adblock.html` ~169: `, and zero browsing history logged.` -> `, and no browsing history sent to me.`; ~207: replace `zero browsing history logged` (inside the Permissions Transparency cell) with `no browsing history sent to me`.
- `website/vs/ghostery-privacy-ad-blocker.html` ~205: `zero browsing history logged` -> `no browsing history sent to me`.
  (These vs/* edits are single-phrase so they merge cleanly with lane L4's P0-7/P0-8 work.)

## 4. Guardrails (quote and honour)
- TR-101: "Drop 'full GDPR ... CCPA compliance' and 'zero browsing logs uploaded' now, even if the full rewrite waits. Slug, title, h1, canonical and schema unchanged." "describe only what ships" -> no consent wording yet (P0-6 not shipped); keep 'Benjamin Cook' and 'Sweepr DeepBlock'.
- TR-28: "privacy.html:183 and :203: disclose local tab snapshots, opt-in sync and device_id in pings now ... keep the /privacy slug, title and canonical."
- TR-79: "Reword index.html:281 to 'The extension collects no browsing data' and link the /privacy note about site analytics. Do not remove GA4 from the homepage; keep the P0-5 !BOT_UA_RE gate. Title and h1 unchanged."
- TR-29 (approve), TR-3 ("Keep measurement ID G-01MNBQSL9K, the /metrics transport, first_party_collection and all event names ... Add one disclosure line linking /privacy"), TR-102 ("FKGL <= 8.5, 0 em-dashes, first person. The privacy answer (AT5) must mention GA4 through /metrics and funnel telemetry ... Do not add /reddit to sitemap.xml or IndexNow").
- TR-21: FAQ meta approved; "h1/title edits must keep question phrasing" (no h1/title edit here).
- NOT to change: any `<title>`, h1, canonical, hreflang, JSON-LD on privacy/ai-info, GA4 tags/IDs/event names, nav.js, server.js, sitemap.xml, IndexNow, noindex on /ai-info, /reddit, /faq/*; the 6 protected winners (none are touched); Safari build; popup.html toggle label; `#nextStepHeading` FAQ block; funnel params.
- House style: plain UK English, no em-dashes, no hype, brand "Sweepr DeepBlock". Do not reintroduce "SWEEPR Deepblock" in new text.
- Note for P0-6 (same lane, next): update privacy.html section 7 analytics line to consent, add GPC/consent wording to the GA4 bullet and table row 1, and the meta can then add "after you agree" per TR-101.

## 5. Tests
1. `node --check extension/background.js extension/popup.js extension/welcome.js scripts/build-interactive-tools.mjs` (run node --check per file).
2. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari packaging, Windows-only).
3. `node --test tests/e2e-competitive-gaps/tier1-features.test.mjs` (only to confirm the F4.2 sync expectation; note unrelated pre-existing failures rather than fixing them).
4. `node scripts/technical-seo-audit.mjs`; `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`; `node scripts/schema-pricing-parity-audit.mjs`.
5. Targeted grep (each must return 0 lines under website/, excluding audit/ and dashboards):
   `grep -rn -i "zero browsing\|browsing logs uploaded\|zero telemetry\|nothing leaves your browser\|stores zero web history\|CCPA Compliant\|Local On-Device Blocking Guarantee\|Country.is\|in London" website --include=*.html`
   and `grep -rn "cloudTabSyncEnabled: true" extension/background.js extension/popup.js extension/welcome.js` returns 0.
6. JSON-LD still parses on the FAQ page: small node script extracting every `application/ld+json` block in the 9 changed HTML files and `JSON.parse` each.
7. Copy checks with `tests/e2e-seo-master/lib/master-harness.mjs`: computeFkglFromHtml on privacy.html main prose (target <= 8; report the number), countEmDashes = 0 on every changed HTML file, and FKGL <= 8.5 on reddit.html (TR-102).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template-wide copy change across 12 HTML files; ~5 min). Report pre-existing failures separately.
9. Discard data/ side effects before handing over (`git checkout -- data/`).

Files expected to change (16): extension/background.js, extension/popup.js, extension/welcome.js, tests/trial-and-cmp.test.mjs, tests/e2e-competitive-gaps/tier1-features.test.mjs, scripts/build-interactive-tools.mjs, website/privacy.html, website/index.html, website/faq/does-sweepr-deepblock-track-browsing-history.html, website/faq/index.html, website/glossary/index.html, website/reddit.html, website/ai-info.html, website/tools/index.html, website/tools/browser-ram-calculator.html, website/download.html, website/benchmarks.html, website/vs/pie-adblock.html, website/vs/ghostery-privacy-ad-blocker.html (19 if both tests and the script count; 13 HTML).

## 6. Owner steps (cannot be done here)
1. Supply a contact/postal address for the data controller line if you want one shown (not invented here).
2. Set and confirm retention limits for CRM records (telemetry, licence checks, Google account checks, support messages) and the GA4 data-retention setting (2 or 14 months); then replace "No time limit is set yet" and the GA4 cell with the real numbers.
3. Confirm whether the CRM stores the Google email from the account check when no paid plan matches; if it does not, the sentence "Free installs never save your email" can return.
4. Confirm transfer safeguards for US processors (UK IDTA, UK Extension to the EU-US Data Privacy Framework, or each provider's DPA) and add one line naming them.
5. Legal read of section 7 (lawful basis), especially analytics on legitimate interests until P0-6 ships consent.
6. Ship the tab-sync default change in the next Chrome/Edge/Firefox/Opera release (and port it to the Safari build after App Store review); update each store's privacy-practices form. Decide whether existing trial users who were opted in by default should be switched off on update (not done here).

## 7. Likely grade changes (conservative)
- privacy (currently F after P0-4): the remaining F causes named in P0-4's result (compliance badge, '100% Guarantee', meta, missing lawful basis/ICO/transfers/retention) are all addressed, but GA4 still loads before consent (P0-6) and retention is "not set yet". Likely F -> D at most; reviewer to judge against the rubric.
- faq__does-sweepr-deepblock-track-browsing-history (F): false absolute and London claim gone, table added; FAQPage schema, 7-button grid and thin content remain. Possibly F -> D.
- home (D), glossary (D), reddit (C), ai-info (D), tools, download: one issue each resolved; grade unchanged (list the resolved labels only).
