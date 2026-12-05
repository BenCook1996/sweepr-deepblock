# Owner steps left after the owner decisions

Branch owner-decisions, HEAD 7fb1505 (D1 to D5), records commit D6, 5 Dec 2026. Status: 50 done, 27 partial, 4 blocked. Nothing is deployed.
Source: `ownerStep` in `.audit-cache/impl/<ID>/result.json` and the owner answers in `impl/DECISIONS.md`. Each step is listed once, under its main theme, with every action it unblocks.
Partial and blocked actions are marked by ID. Follow-ups on actions that are already done are marked `(done)`.

## Settled by the owner on 5 Dec 2026 (no step left)
These are decided and, where code was needed, done in D1 to D5. They are listed here so nobody reopens them.
- Price lock: no price-lock clause. Every "Locked-In" claim is removed. **P0-31 (done)**
- /terms: the held clauses are reworded in plain English and live, with the postal address 87 Upper Brighton Road, BN14 9HZ, United Kingdom. A lawyer's read is optional. **P1-31**
- "Prices may change with notice" is gone from checkout. **P0-2**
- Competitor prices: none are shown anywhere. The dated Total Adblock checkout screenshot is no longer needed. **P1-19 (done)**
- Six-month plan: it stays a full plan card. The TR-94 28-day demotion test is dropped. **P2-8 (done)**
- Failed payments: when all retries fail, the subscription is cancelled. **P1-1**
- Stripe portal: shows invoice history and customer details, and takes refund requests. **P0-23, P1-3**
- Suite download buttons pick the visitor's OS. SUITE_VPN_DOWNLOAD_URL and SUITE_CLEANER_DOWNLOAD_URL are now optional overrides; the hubs are the defaults. **P1-5**
- Microsoft Clarity stays. GA4 retention is 14 months. **P0-5**
- GPC: count for 14 days, then turn HONOR_GPC on (steps below). **P0-6**
- /ai-info no longer says "Verified". **P1-26**
- Arc shutdown date is sourced (TechCrunch, 22 Oct 2026). **P0-28 (done)**
- The 2 duplicate FAQ pages redirect. **P2-13 (done)**
- Protected pages: the leftover "Verified", "Free Extension", "8/8", "SWEEPR Deepblock" wording, the 1337x iOS/Safari JSON-LD, the investing "AI slop" description, the 1337x:141 Test Lab line, the decorative pills and the 1337x 360px overflow are fixed. **P0-7, P0-8, P0-10, P0-12, P0-13, P1-18, P1-22, P1-24, P2-2**

## 1. Owner settings to apply (from DECISIONS.md)
- [ ] Stripe Billing > Revenue recovery (test mode, then live):
  - Turn on Smart Retries with a retry window of **at least 7 days**, so Pro's 7-day grace always ends before the plan is cancelled.
  - Set "If all retries for a payment fail" to **cancel the subscription**.
  - Turn on the failed-payment and expiring-card emails.
  - Turn on the upcoming-renewal email at 7 days, with the Manage link https://sweeprdeepblock.com/login.
  - Add `invoice.payment_failed`, `invoice.paid` and `invoice.upcoming` to the /api/webhooks/stripe endpoint.
  - **P1-1**
- [ ] Stripe Customer Portal configuration (test mode, then live):
  - Turn **on** invoice history, customer information update and payment method update.
  - Turn **on** refund requests from the portal.
  - Set portal cancellation to **cancel at the end of the billing period**.
  - Turn on plan switching, listing only the Pro monthly, 6-month and annual prices. Leave out the Complete Suite price.
  - **P0-23, P1-3, P1-4**
- [ ] Railway production: set `CLARITY_PROJECT_ID`. The privacy page already says Clarity is in use; it only loads once the ID is set. **P0-5**
- [ ] GA4 Admin > Data settings > Data retention: set and confirm **14 months**, the figure the privacy page states. **P0-5**
- [ ] GPC: deploy with HONOR_GPC unset, read the `[gpc-count]` lines in the Railway logs daily for **14 days**, then set `HONOR_GPC=1` (full steps in section 3). **P0-6**
- [ ] Send the **30-day notice emails by hand**: a Monthly price change at least 30 days ahead, and a key-suspension notice when one applies. /terms promises both. **P1-31**
- [ ] Confirm that Complete Suite buyers can sign in to Sweepr VPN and Sweepr Cleaner **with the same email** they bought with, and that the CRM emails the licence key at purchase. **P1-5**

## 2. Stripe test-mode checks (before deploy)
- [ ] Run checkout in test mode and confirm each result:
  - Monthly with a new email charges £1.99.
  - Monthly with an email already in usedIntroDiscountEmails charges £4.99 and shows the note.
  - A forced coupon failure in USD or EUR shows introUnavailable and attaches no GBP coupon.
  - Annual, 6-month and Suite orders complete, and the success page shows the amount paid and the renewal date and price.
  - **P0-1, P0-22, P1-5**
- [ ] Check that card, Google Pay and PayPal orders carry `marketing_opt_in` metadata that matches the box. Clicking a wallet must leave the box unticked. **P0-2**
- [ ] In GA4 DebugView, confirm that both purchase events report the charged value (`latest_invoice.amount_paid`) and that the CRM amount matches the invoice. **P0-22**
- [ ] Test the portal cancel. The green line must show the right period-end date. Cancelling an already-deleted subscription must show the red line. **P0-3**
- [ ] Sign in at /login on a test paid account. Choose Update card, change the card to 4242 4242 4242 4242 and confirm you land back on /login. Then open Invoices and billing details and confirm the invoice list shows. **P0-23**
- [ ] Run the portal for the summary, cancel, resume, refund request, invoices page and plan switch. Do a manual OTP run with a paying email and an email that does not exist, and confirm that the reply is identical (TR-83). **P1-3**
- [ ] Do Suite upgrades for existing payers by hand. Update the price and set `metadata.plan = suite_annual`. **P1-4**
- [ ] Check the wallets on real devices. Apple Pay must work in Safari on iPhone and Mac. Google Pay must work in Chrome with a saved card. With no wallet, only PayPal must show and there must be no empty boxes. Optionally, add the official Revolut Pay and Amazon Pay logos. **P2-7 (done)**
- [ ] After the renewal emails are on, add the Renewal Reminder bullet to refund.html (P1-1 exec.md step 2). **P1-1**
- [ ] Optional: check 30 days of refund records against "approved refunds within 1 working day". Change or remove that line if it is not met. **P1-20 (done)**

## 3. Deploy and post-deploy checks (Railway, Cloudflare)
- [ ] GPC, in order:
  - Before deploy, add a dated GA4 annotation and export 14 days of sessions.
  - Deploy with HONOR_GPC unset and purge the Cloudflare HTML cache.
  - Read the `[gpc-count]` lines in the Railway logs daily for 14 days.
  - Then set HONOR_GPC=1 and purge again.
  - In Brave or Firefox with GPC on, check that there are no /metrics requests and no bar.
  - In a fresh private window, check that no `_ga` cookie is set before Yes.
  - Remove the counter code and its privacy sentence.
  - **P0-6**
- [ ] Cloudflare purges:
  - /nav.js*, / and /download?platform=android* **(P0-15 (done))**
  - /tools/test-lab **(P1-24)**
  - Then check on an Android phone that Chrome opens the /download Firefox steps and Firefox opens AMO.
- [ ] After deploy, buy the Suite in test mode on Windows, macOS, iPhone and Android and check that each Download button opens the right file or store page. **P1-5**
- [ ] After deploy, confirm that GA4 realtime still shows country and the plan, ref and src attribution. **P0-4**
- [ ] Re-run the render crawl for /ios-app and confirm that thirdPartyHosts is empty. Deploy it with the APK from P1-36. **P0-19 (done)**
- [ ] Check the /ai-info `Accept: text/markdown` response through Cloudflare. In DebugView, there must be exactly one page_view on /ai-info and on one /faq page. Run the Rich Results Test. If you deploy after 5 Dec, update UPDATED in scripts/lib/fact-sheet.cjs and dateModified in ai-info.html, then run `node scripts/build-ai-info.mjs` again. Deploy before the ~24 Dec gate. **P1-26**
- [ ] Run the Rich Results Test on /solutions/lyrics-and-chords-tabs-block-video-ads, /setup/google-chrome-manifest-v3, the two MV3 and sponsored-ads guides, and /pricing. **P2-4 (done)**
- [ ] Check that both old FAQ URLs return a single 301 with the right Location, and that /refund and /vs/ublock-origin-lite return 200. **P2-13 (done)**
- [ ] Run `curl -I` on 3 retired paths and expect 410 with `X-Robots-Tag: noindex, nofollow`. View one of them on a phone. **P1-30 (done)**
- [ ] Check each /vs URL in a social-card validator. When a table row shown on a card changes, run `node scripts/build-vs-og-images.mjs --version v2`. **P2-5**
- [ ] Support tickets: send one test ticket from /support and one from the extension welcome page, and confirm that the CRM message ends with the "Sent with this message" block. Once the CRM schema accepts them, move the fields to top-level keys. **P1-21**
- [ ] If you deploy after 5 Dec, update the "Last updated" and change-log dates in /terms. **P1-31**

## 4. Extension builds and store releases
- [ ] Load the unpacked extension in fresh Chrome and Firefox profiles and check:
  - The welcome tab opens in front, exactly one `/api/trial/start` fires at install, and the /welcome link works.
  - The badge shows the block count during the trial, the D1 badge and card appear in the final 24 hours, and day 8 shows "Blocking is paused".
  - There is no Google consent or chrome-auto-activate call at install or restart, and "Find my paid plan" still activates a paid account during the trial.
  - **P0-20, P1-2, P1-37**
- [ ] Rebuild with `node scripts/build-store-packages.mjs` and submit to every store. This one release carries the welcome tab (P0-20), the popup banners (P0-21 (done)), the trial badge (P1-2), the paid-user reroute and Suite cross-sell (P1-4), the failed-payment pause (P1-1), the opt-in tab sync (P0-5), the brand strings (P1-18) and the identity change (P1-37).
- [ ] Paste the updated `dist/store-listings/<locale>.md` feature lines into the Chrome, Edge, Firefox and Opera listings. Re-render slide-5-ram-tamer-privacy.png and the other creatives that show the old names. **P1-18**
- [ ] In the same release, update the privacy-practices fields in the Chrome Web Store, Edge Add-ons and Firefox AMO: the persistent install ID, the IP passed to the CRM and the Google check change. **P0-4, P1-37**
- [ ] Next release: replace `x-sweepr-forwarded-ip` on /api/telemetry with a country code derived on the server (TR-99). **P0-4**
- [ ] After the opt-in sync build is in every store, including Safari, remove the "Version 1.4.1 turns this on during the trial..." sentence from privacy row 7, the FAQ table and the FAQ JSON-LD. **P0-5**
- [ ] Android APK: on the Windows build machine, bump android:versionCode from 27 to 28, run `node scripts/build-android-apk.mjs` and replace website/SWEEPRDeepblock.apk. Then remove the old "Mobile Phone" Android seats at /login. **P1-36**
- [ ] Safari: build the app in Xcode for iOS and macOS, tap Privacy policy and Terms on both, and include it in the App Store submission. **P1-36**
- [ ] Confirm that GOOGLE_CHROME_EXT_CLIENT_ID is set for the Chrome Web Store build. **P1-13 (done)**
- [ ] Optional: re-translate the 8 non-English `uiGrantPermissions` strings. **P1-37**

## 5. GA4 and CRM annotations and configuration
- [ ] Add a dated GA4 annotation and a CRM note on deploy day for each of these changes:
  - begin_checkout monthly value moves from 4.99 to 1.99. **P0-1**
  - Consent Mode is denied by default (see the GPC steps). **P0-6**
  - order_plan_switched now carries `source=tab`, and the intro modal is off. Same day as P0-1. **P0-18**
  - The purchase value now equals `latest_invoice.amount_paid`. **P0-22**
  - extension_install_started is redefined (one event per click, Edge and Opera count as official_store, os and src added). Register os and src as event-scoped dimensions, check DebugView for 1 event per click and 0 on `/download?install=1`, and ship before about 24 Dec. **P1-25**
  - cta_text changed site-wide (TR-45). Replace PENDING in notes.md with the date. **P1-9, P0-13, P1-27 (done)**
  - welcome_tab_choice and welcome_friction_survey. Replace PENDING in notes.md with the date. **P0-20**
  - demo_step_completed: step_title on home and step_name on /vs changed. **P1-32**
  - The 5-step demo: step_index 4 is retired and demo_version is new (register it as a custom dimension). Add the TR-33 correction to the Railway CRM changelog. **P0-7 (done)**
  - The Test Lab cta_text changed. **P0-8 (done), P1-24**
  - /ios-app moved to nav.js. **P0-19 (done)**
- [ ] In sweepr_crm, send at most one checkout reminder, and send marketing only when `marketing_opt_in` is true. **P0-2**
- [ ] In sweepr_crm, send a cancel confirmation email on `cancellation_scheduled` that states the period end date. **P0-3**
- [ ] Have the CRM return `grace_until` for past_due accounts. **P1-1**
- [ ] In sweepr_crm and GA4, on release day: delete saved queries, segments and win-back jobs on `ga4_retargeting_audience_hit` for Order_Page_Abandoners and TestLab_Runners_NoPurchase; repoint Competitor_VS_Readers to `audience_segment_seen`; use begin_checkout without a purchase as the abandon signal; check DebugView. **P1-7**
- [ ] Optional: register `reason_bucket` as a dimension and point the uninstall churn report at it. **P2-11 (done)**
- [ ] After deploy, compare 14 days before and after of GA4 select_item on /setup going to /order?plan=suite_annual (TR-48). **P1-15 (done)**

## 6. Gate and data-dependent timing (~24 Dec)
- [ ] /download title: if GSC shows impressions, hold the "[Just Updated]" removal until a 14-day CTR baseline is recorded (by about 18 Dec). Ship before the gate either way. **P2-5**
- [ ] TR-76: ship the h1 changes on /vs/total-adblock and /vs/ublock-origin-lite. After 7 or more days, remove "[Just Updated]" from their titles in a separate commit (on uBOL also change "Honest MV3 Test" to "Honest MV3 Comparison") and flip the tier1 assert. **P2-5**
- [ ] Record the /pricing GSC impressions and CTR for 14 days after deploy (TR-96). **P2-5, P2-4 (done)**
- [ ] Decide the Roblox and MangaDex slug 301s after 28 days of GSC data. **P0-7 (done)**
- [ ] At Gate 3, decide whether to rewrite or merge the en-* pages. Stage the title and h1 changes per TR-43. Do not run seo:build-eu until the generator is updated. Get a signed native-speaker review of /de, /fr and /es before lifting noindex. **P1-27 (done)**
- [ ] One billing cycle after deploy, delete the #discountModal markup, its CSS, the timer and exit-intent functions, show/closeDiscountModal, the flag and the modal lines in updateOrderUI. Keep activateDiscountOffer or update T5-04.3. **P0-18**

## 7. Tribunal rulings still open
- [ ] Rule on the held title of the Test Lab walkthrough video. **P0-8 (done)**
- [ ] Rule on recasing "SWEEPR Deepblock" outside the 6 protected pages: the registry and held page heads, the store extName and the generator templates. **P1-18**
- [ ] After the gate, rule on setting `protected` to false so that the 4 protected pages (1337x, fandom, geeksforgeeks, investing) can get proof captures. **P1-17 (blocked)**

## 8. Real-world captures, benchmarks, videos and sources
- [ ] Proof captures for 53 unprotected pages, listed in scripts/proof-captures.json:
  - Pick the site or URL wherever the record is empty: 18 siteLabels and 34 captureUrls. Decide on or drop the crypto-miner and fake-captcha guides.
  - Capture each URL in Chrome with Sweepr DeepBlock v1.4.1 off, then on: same URL, same day, personal data blurred.
  - Save the captures as website/img/proof/`<slug>`-off.webp and -on.webp, and fill in the page's captured record.
  - Run `node scripts/insert-proof-captures.mjs --check`, then run it without `--check`, and commit.
  - **P1-17 (blocked)**
- [ ] RAM benchmark: on one real machine with Chrome, on the same day, run `node scripts/ram-benchmark-harness.mjs --tabs=50 --runs=3 --settle=40` and `node scripts/ram-benchmark-harness.mjs --per-site --runs=3 --settle=25` (ideally with `--urls` pointing to 50 distinct news and video sites). Check there is no "Incomplete" warning and commit data/benchmarks. Then fill /benchmarks section 2, add the measured fields to the exports (TR-5) and replace the calculator constants. **P1-23 (blocked)**
- [ ] Test Lab rival scores: on one machine, one day and one Chrome version, use fresh default profiles for uBlock Origin Lite, AdGuard, AdBlock Plus, Sweepr DeepBlock (Pro trial) and no blocker. Screenshot the score card and all 8 check cards, check that network-only blockers show check 6 as "Not detected", publish the dated table in "How other blockers score", and update testLabScore in /api/benchmarks.json, /benchmarks.csv and geo-benchmark-feed.json. **P1-24 (blocked), P0-8 (done)**
- [ ] Film the 5 demo clips (Test Lab off and on; YouTube off and on in Chrome v1.4.1; cookie banners on 3 CMPs; 30 tabs of RAM in Task Manager; Total Adblock vs Sweepr DeepBlock cancel). Put the mp4, poster jpg and vtt for each in website/media/, fill in `recorded` in scripts/demo-videos.json, run `node scripts/insert-demo-videos.mjs --check` then without `--check`, then `node scripts/video-launch-gate.mjs`; on launch day run it with `--base-url https://sweeprdeepblock.com` before any /videos URL goes into the sitemap. **P1-35 (blocked)**
- [ ] Capture demo screenshots from real v1.4.1 at 1280x800, as PNG and WebP: step 2 (a YouTube ad muted, then skipped), step 3 (a cookie banner rejected on a UK site, with the popup counter), step 6 (the address bar before and after stripping `?utm_source&fbclid`). Swap them into all 10 steps arrays and update the alt text. **P1-32**
- [ ] Check the /releases dates against the Chrome Web Store, AMO and GitHub. Say whether v1.3.2 shipped, and decide whether changelog pages may name v1.2.x. **P1-28 (done)**

## Optional clean-up
- [ ] Remove the Suite StrikethroughPrice 164.97 from the home JSON-LD (log it in the registry first). Drop "Save 45%" from the server.js suite label and the /deals h2. **P0-17 (done)**
- [ ] Add the Mac key to the head descriptions that still lack it. Ship this with or after P1-25 (TR-35). **P1-34 (done)**
