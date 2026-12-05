# Cross-Page Consistency Pass

Scope: 133 website HTML files, extension/popup.html, extension/welcome.html (+ popup.js, welcome.js, background.js strings), README.md, website/pad.xml, website/geo-benchmark-feed.json, server.js render templates, website/nav.js. Method: grep/regex scripts over all files plus curl of the live local server with mobile/desktop user agents.

## Checked and consistent (no finding)
- Device limit: '5 devices' (170x) / '5-device' (50x); server MAX_DEVICES_PER_LICENSE=5 (server.js:836). Only nuance: '5 browsers' at download.html:254, pricing.html:464, support.html:304 (acceptable).
- Refund window: 14 days everywhere; '1 working day' handling consistent.
- Rule counts: 36,019 / 20,000 / 12,000 / 4,000 / 18 / 229 params / 160 CMPs / 100 OTA / 9 locales are consistent in static copy (exception: CX2 runtime ticker).
- GBP/AUD/CAD/NZD/EUR price points match PRICING_BY_CURRENCY (server.js:243-248); £2.50, £3.33, £29.89, £7.50, £164.97, 45%, 50% derive correctly.
- Minimum versions: Chromium 116+, Gecko 128.0+ match extension/manifest.json:9,79.
- Store URLs/IDs identical across files.

## Inconsistencies (16)

### CX1 Safari availability (High)

- **Safari listed as live/available**: website/ios-app.html:411 ('Desktop Extension (Chrome / Edge / Firefox / Safari / Brave) ... Available Now'); website/vs/pie-adblock.html:209 (Supported Browsers incl. 'Safari (macOS & iOS)'); website/solutions/1337x-torrent-indexer-block-video-ads.html:139 ('Add ... to ... Orion, or Safari'); website/setup/index.html:186 ('Verified distribution channels: ... Apple Safari Web Extension'); website/benchmarks.html:185 (metrics 'across ... Apple Safari (macOS & iOS)'); website/benchmarks.html:319 ('Create a fresh ... Safari profile'); README.md:19 ('Apple Safari ... distributed via /download')
- **Safari 'shipped in v1.4.1 (submission in progress)' (ambiguous)**: website/ios-app.html:424; website/ios-app.html:551; website/setup/index.html:233; website/setup/orion-browser-macos-ios.html:241; website/download.html:614
- **Safari in App Store review, not live**: website/faq/is-safari-supported-yet.html:137; website/faq/is-safari-supported-yet.html:143; website/benchmarks.html:388; website/pad.xml:59; extension/welcome.html:758; website/geo-benchmark-feed.json:42

**Canonical:** Safari is in App Store review and not live (BRIEF). Live: Chrome, Edge, Brave, Opera, Firefox desktop + Android.

**Fix:** Replace every 'available'/'ships'/'verified channel' Safari claim with: 'Safari: in App Store review. Not live yet.' ios-app.html:411 -> split row: 'Desktop extension (Chrome, Edge, Firefox, Brave, Opera): Live' and keep the Safari row at :413 as 'In App Store review'. vs/pie-adblock.html:209 -> 'Chrome, Edge, Brave, Opera, Firefox (desktop and Android). Safari in App Store review.' Remove 'or Safari' from 1337x:139 and Safari from benchmarks.html:185/:319 (no Safari build can be benchmarked). README.md:19 -> 'Safari: Xcode wrapper in App Store review; not distributed yet.'

### CX2 Rule-count claims on the checkout page (live-proof ticker) (High)

- **'Verified Live: 38,231+ Ad & Tracker Rules • 36019 C++ DNR Rules' (rendered; fallback 10,218+)**: website/nav.js:155; website/order.html:329; screenshot order.mobile.fold.jpg
- **36,019 static DNR rules (JSON rulesets, not C++)**: website/index.html (site-wide, 301 occurrences of '36,019' across scanned files); website/vs/index.html:169; website/pad.xml:42; README.md:31

**Canonical:** 36,019 static MV3 DNR rules in 5 rulesets + 100 OTA dynamic rules. DNR rules are JSON declarations evaluated by the browser, not 'C++ rules'. The 38,231 figure is a count of blocked domains from data/deepblock-blocked-sites.json, a different metric.

**Fix:** nav.js:155 -> el.textContent = `${(data.activeMv3StaticRules||36019).toLocaleString('en-GB')} static rules + ${data.activeOtaDeltaRules||100} daily updates • Cookie auto-reject`. Drop the blocked-domains number and the words 'Verified Live' and 'C++' from the checkout header entirely.

### CX3 Is it free? ('Install Free Extension' vs 'not free forever') (High)

- **Calls it free**: website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:295 ('Install Free Extension'); website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:288 ('Install Free Extension'); website/solutions/1337x-torrent-indexer-block-video-ads.html:76 ('Free Extension'); website/solutions/index.html:385 ('install SWEEPR Deepblock free'); website/guides/index.html:300 ('install SWEEPR Deepblock free'); website/privacy.html:191 ('Installing the free extension'); website/de/index.html:159 ('Kostenlos installieren'); website/fr/index.html:159 ('Installer gratuitement')
- **Not free: blocking pauses on day 8**: website/faq/is-sweepr-deepblock-free.html:137; website/faq/is-sweepr-deepblock-free.html:142; website/reddit.html:172; website/faq/index.html:143; extension/background.js:1744 (revokeProState sets adBlocking:false)

**Canonical:** 7-day full Pro trial, no card. On day 8 blocking and Pro tools pause until a paid key is added. There is no free tier.

**Fix:** Replace every 'Install Free Extension'/'Free Extension'/'install ... free' label with 'Start 7-day free trial' (no card). privacy.html:191 'Installing the free extension needs no account' -> 'Installing the extension and starting the trial needs no account'. de/fr/es hero: 'Kostenlos installieren' -> '7 Tage kostenlos testen'; 'Installer gratuitement' -> 'Essai gratuit de 7 jours'.

### CX4 Brand casing (Med)

- **Sweepr DeepBlock (site standard; 1,294 occurrences / 136 files)**: website/index.html:7; website/pricing.html (23x); website/pad.xml (7x)
- **SWEEPR Deepblock (1,432 occurrences / 105 files; extension UI, templates, legal)**: extension/popup.html:7; extension/welcome.html:7; extension/welcome.html:751; website/login.html (10x); website/order.html (17x); website/terms.html:196 (legal trading name); server.js:3075, server.js:3123, server.js:3180 (checkout cancel/success templates)
- **SWEEPR DeepBlock (store listing name)**: extension/_locales/en/messages.json:3; README.md:16-20; extension/welcome.js:542
- **SWEEPR DEEPBLOCK**: website/order.html:384; server.js:4510

**Canonical:** Sweepr DeepBlock (BRIEF rule 7).

**Fix:** Global replace 'SWEEPR Deepblock' and 'SWEEPR DeepBlock' -> 'Sweepr DeepBlock' in user-facing copy (website/*.html, extension/*.html, extension/*.js strings, server.js render templates). order.html:384 'SWEEPR DEEPBLOCK' -> 'Sweepr DeepBlock' (use CSS text-transform if caps wanted). Store extName (messages.json:3) is a store-listing change: log as registry conflict before editing. terms.html:196 trading name must match the footer 'trading as Sweepr DeepBlock'.

### CX5 Tab & RAM Tamer feature name (Med)

- **Total Tab & RAM Tamer / Total Tab &amp; RAM Tamer**: website/index.html:159; website/pricing.html:335; website/pricing.html:398; website/login.html:103; server.js:3197 (checkout success); website/geo-benchmark-feed.json:5
- **Total Tab and RAM Tamer**: website/order.html:400; website/pricing.html:397; website/videos/tab-ram-tamer-demo.html:15
- **Tab & RAM Tamer**: website/index.html:404; website/index.html:488
- **Tab & RAM Saver**: website/pricing.html:377
- **Tab Sleeper**: website/ai-info.html:175
- **Tab Tamer**: website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html:7; ...:24; ...:29
- **Tab RAM Tamer / RAM Tamer**: website/download.html:179; website/pricing.html:499; extension/welcome.js:387
- **Auto-Hibernate / 'Hibernate Idle Tabs' (what the popup actually shows)**: extension/popup.html:1083

**Canonical:** Tab & RAM Tamer (BRIEF). 'Total' prefix collides with the competitor brand Total Adblock/TotalAV that the site attacks on /vs/total-adblock.

**Fix:** Use 'Tab & RAM Tamer' everywhere. Remove 'Total'. pricing.html:377 'Tab & RAM Saver' -> 'Tab & RAM Tamer'. ai-info.html:175 'Tab Sleeper' -> 'Tab & RAM Tamer'. Rename the popup toggle (popup.html:1083) to 'Tab & RAM Tamer: sleep idle tabs after 10 min' so the in-product name matches the site. Guide title change is a registry item (title).

### CX6 Complete Suite contents ('4 apps' vs 3 named products) (High)

- **All 4 apps / 4-App Suite**: website/index.html:491; website/pricing.html:301; website/order.html:321; website/order.html:1144; website/order.html:1155; website/deals.html:15
- **Three products named: DeepBlock Pro + Sweepr VPN Pro + Sweepr Cleaner Pro**: website/pricing.html:292; website/index.html:488; extension/popup.js:663 ('DeepBlock+VPN+Cleaner')

**Canonical:** Complete Suite £89.99/yr = Pro + Sweepr VPN + Sweepr Cleaner (3 products; Tab & RAM Tamer is part of Pro).

**Fix:** 'All 4 apps' -> 'All 3 apps'; '4-App Complete Security Suite' -> 'Complete Suite (DeepBlock Pro, Sweepr VPN, Sweepr Cleaner)'. Show the £164.97 'standalone' anchor only with a per-product breakdown and a link to where VPN and Cleaner are sold; otherwise remove the strikethrough (unverifiable anchor).

### CX7 6-month plan saving % (Med)

- **Save 33% (£19.99 vs 6x£4.99=£29.94)**: website/order.html:1180; website/order.html:1185; website/pricing.html (6-month card)
- **Save 25%**: extension/popup.js:669 (D30 win-back banner)

**Canonical:** £19.99 / 6 months = 33% off 6 months at £4.99.

**Fix:** popup.js:669 -> `6-month plan: £19.99 (save 33%)` or compute from /api/pricing sixMonthSavings instead of hard-coding.

### CX8 Competitor Year-2 renewal price (unsourced, mixed currency) (Med)

- **£99 / ~£99**: website/pricing.html:414; website/pricing.html:451-452; website/benchmarks.html:295; website/vs/total-adblock.html:179; website/videos/total-adblock-cancel-comparison.html:159; server.js:3678
- **~$99**: website/vs/total-adblock.html:208; website/vs/index.html:186; website/vs/index.html:205
- **near $100**: website/reddit.html:192
- **$40/yr ABP Premium**: website/vs/adblock-plus.html:192

**Canonical:** No canonical fact exists; claims about competitor prices need a dated source (screenshot of the competitor checkout/renewal email).

**Fix:** Pick one currency per page (GBP on UK pages): 'about £99 in year 2 (checked <date>, see screenshot)'. vs/total-adblock.html:208 '~$99/yr' -> '~£99/yr'. Add a dated source footnote or delete the figure; never mix £ and $ for the same claim.

### CX9 Version number on live pages (Med)

- **v1.4.0 (zero v1.4.1 mentions on these pages)**: website/setup/brave-macos-apple-silicon.html:15,164,198,211,224,237,263; website/setup/thorium-chromium-browser.html:15,164,188,198,208,224,238,262; website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:15,167,175,180,184,221; website/solutions/geeksforgeeks-dev-portals-block-video-ads.html:167,175,181,197; website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html:165,188,190,197; website/solutions/1337x-torrent-indexer-block-video-ads.html:81,91,96,109
- **v1.4.1 (1,115 occurrences; manifest)**: extension/manifest.json:6; website/download.html:166
- **1.1.6 fallback version**: server.js:1778; server.js:3590

**Canonical:** v1.4.1.

**Fix:** Replace 'v1.4.0' with 'v1.4.1' on the 6 listed pages (meta descriptions are registry items: log). Better: drop version numbers from evergreen body copy and keep them only in the /download status card and /releases.

### CX10 Install CTA label for the same action (Med)

- **Add to Browser (nav)**: website/nav.js:243; website/download.html:140 (130 pages)
- **Start 7-Day Chrome Trial (hero, JS-rewritten)**: website/nav.js:427
- **Start 7-Day Free Pro Trial**: website/index.html:264
- **Start 7-Day Free Trial**: website/pricing.html:344 (80 pages)
- **Install Now (mobile sticky)**: website/index.html:538 (123 pages)
- **Download Extension →**: website/nav.js:290 (mobile drawer, 131 pages)
- **Install Extension / Install Browser Extension / Install Free Extension**: website/vs/adguard-extension.html:173; website/login.html:230; website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html:295
- **Install for Firefox on Android / Install on Firefox for Android**: website/index.html:313; website/nav.js:418

**Canonical:** One label per action: 'Add to <detected browser> – free 7-day trial' (desktop), with the browser name filled by detection.

**Fix:** Standardise: nav button, hero, sticky and drawer all read 'Add to Chrome' / 'Add to Firefox' / 'Add to Edge' (detected) with sub-label 'Free 7-day trial, no card'. Remove 'Download Extension' and 'Install Now'. Both index.html:313 and nav.js:418 must use the same Android wording (see CX11).

### CX11 Android CTA label vs what it delivers (High)

- **Label: 'Install on Firefox for Android' / 'Install for Firefox on Android'**: website/nav.js:418; website/index.html:313
- **Actual target: /download?platform=android&direct=1 -> server serves SWEEPRDeepblock.apk (29 KB application/vnd.android.package-archive)**: website/nav.js:410; website/index.html:552; server.js:8593-8594 (wantsAndroidBinary); curl test: Android Chrome UA and Firefox-Android UA both receive the APK
- **APK described elsewhere as a companion app that only checks Private DNS**: website/ios-app.html:423

**Canonical:** Firefox for Android add-on is the only live Android blocker (AMO). The APK is a companion app.

**Fix:** nav.js:410 and index.html:552: targetHref for Android = 'https://addons.mozilla.org/firefox/addon/sweepr-deepblock/' when UA is Firefox, else '/download?platform=android' (the page, no direct=1). Never auto-serve an APK from a button labelled Firefox.

### CX12 Trial wording (Low)

- **7-day trial 'syncs across 5 browsers'**: website/download.html:620
- **'activate your Pro key before day 7'**: website/setup/zen-browser-privacy-tabs.html:225
- **Day 8 gates Pro**: website/faq/is-sweepr-deepblock-free.html:142
- **14-day referral trial**: website/tools/test-lab.html:306; website/tools/test-lab.html:309

**Canonical:** 7-day full Pro trial per install, no card, no account; day 8 pauses blocking. Referral trial is a separate 14-day offer.

**Fix:** download.html:620 -> '2. Your 7-day free trial starts on install. No card needed.' (the trial is per-install, it does not sync). zen-browser:225 -> 'add a key by day 8'. Label the referral offer on test-lab as 'Friend referral: 14-day trial' so it is not read as the standard trial.

### CX13 Intro month length ('first month' vs 'first 30 days') (Low)

- **first 30 days / before day 30**: website/pricing.html:495; website/refund.html:219
- **1st month / first month**: website/order.html:833; website/en-au/index.html:138; website/de/index.html:261

**Canonical:** £1.99 first month (Stripe monthly interval = calendar month).

**Fix:** pricing.html:495 and refund.html:219 -> 'Your first month costs £1.99, then £4.99 a month.'

### CX14 Payment methods listed (Low)

- **Card, Apple Pay, Google Pay only**: website/order.html:10 (meta description)
- **PayPal, Revolut Pay, Amazon Pay also offered**: website/order.html (rendered express buttons; render/order.json aboveFoldCtas); server.js:4899; website/refund.html:191

**Canonical:** Card, Apple Pay, Google Pay, PayPal (plus redirect methods).

**Fix:** order.html:10 meta: add 'PayPal'. Registry item (meta description).

### CX15 Social proof / video proof that does not exist yet (Med)

- **VideoObject schema with uploadDate, duration PT1M12S and contentUrl**: website/videos/block-youtube-ads-chrome-mv3.html (JSON-LD); website/videos/*.html (5 pages, 0 <video>/<iframe> elements)
- **Body says recording 'pending human upload'**: website/videos/block-youtube-ads-chrome-mv3.html:146; website/videos/tab-ram-tamer-demo.html:146
- **'Chrome Web Store Reviews' link as trust badge on checkout with no rating shown**: website/order.html:747
- **'Your 50% Off ... offer is still reserved' (offer is the standard annual price)**: website/index.html:216

**Canonical:** No ratings, user counts or videos are published. Gated pages (/videos/*) are out of sitemap until ~24 Dec.

**Fix:** Remove VideoObject JSON-LD until a real file exists (registry: schema). index.html:216 -> 'You left an order unfinished. Resume order →' (no 'reserved' scarcity). Keep the CWS reviews link only once there are reviews to read; else remove from order.html:747.

### CX16 Product name in legal vs voice (Low)

- **terms.html: 'trading as SWEEPR Deepblock, "SWEEPR", "we", "us"'**: website/terms.html:196
- **Footer: 'Benjamin Cook (trading as Sweepr DeepBlock). UK sole trader' + first-person 'I' voice**: website/index.html footer (128 files); website/refund.html:199

**Canonical:** Benjamin Cook trading as Sweepr DeepBlock, UK sole trader, first-person voice.

**Fix:** terms.html:196 -> '... and Benjamin Cook, a UK sole trader trading as Sweepr DeepBlock ("I", "me", "my")'.
