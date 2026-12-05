# SaaS Lifecycle & 3 Journeys

Traced through: website/nav.js CTA rewriting, index/download/pricing/order/login/support/uninstall pages, server.js (/download redirects, /api/create-subscription, Stripe webhook, /checkout/success|cancel, /api/portal/*, /api/support, license verify), extension background.js (install, trial, revoke, badges, setUninstallURL), welcome.html/js, popup.html/js. Live checks via curl against localhost:3456 with Android Chrome, iPhone Safari, Firefox Android, desktop Chrome and desktop Safari user agents. Screenshots: home/download/pricing/order mobile fold + full.

## Lifecycle scorecard

| Stage | Grade |
|---|---|
| Discovery | D |
| Signup/Checkout | D |
| Onboarding | C |
| Adoption | D |
| Retention/Renewal | D |
| Expansion/Advocacy | D |

### Discovery (D)

- **Issue:** Core facts contradict each other across routes (Safari live vs in review; 'free extension' vs 'not free forever'; Suite '4 apps' vs 3 named products). Rubric: contradictory facts harm credibility.
  - Evidence: consistency.json CX1, CX3, CX6; ios-app.html:411, solutions/fandom-game-wikis-reduce-browser-ram-usage.html:295, index.html:491
  - Fix: Apply CX1/CX3/CX6 fixes; add a build check that greps for 'Safari' + 'Available', 'Free Extension' and '4 apps'.
- **Issue:** Desktop hero shows two labels for one action side by side ('Add to Browser' in nav, 'Start 7-Day Chrome Trial' in hero).
  - Evidence: render/home.json desktop aboveFoldCtas; nav.js:243, nav.js:427
  - Fix: One label: nav and hero both 'Add to Chrome', hero sub-line 'Free for 7 days. No card. Blocking pauses on day 8 unless you subscribe.'
- **Issue:** On a 390px phone the hero install button sits below the fold; above the fold is a 'Last verified' status card and a device pill.
  - Evidence: render/home.json mobile aboveFoldCtas = ['EN','Login','Install Now'(sticky)]; screenshots/home.mobile.fold.jpg
  - Fix: Move the #glueStatusCard (index.html, first card in <main>) below the hero on <768px (order:2) so the H1 and the primary CTA sit in the first screen.
- **Issue:** Pricing is public and the trial is ungated (strength), but the competitor anchor (£99 Year 2) is unsourced and mixes £/$.
  - Evidence: pricing.html:414, pricing.html:451-452, vs/total-adblock.html:208
  - Fix: Add a dated source screenshot under the table or remove the anchor (CX8).
- **Issue:** Permission trust gap: desktop Chrome visitors are sent straight to the Chrome Web Store from the homepage, so the 'Why does the browser ask for site permissions?' answer on /download is never seen.
  - Evidence: nav.js:420-428 rewrites /download?install=1 to CWS; server.js:8595-8604 302s /download?install=1 to CWS; download.html:365
  - Fix: Add one line under the hero CTA (index.html:264): 'Chrome will ask to read and change site data. That is how blocking works; nothing leaves your browser. Why →' linking to /download#faq.

### Signup/Checkout (D)

- **Issue:** Install needs no account, card or email; trial auto-starts locally (strength).
  - Evidence: extension/background.js:2171-2183 startAutomatic7DayTrial on install; local SWEEPR-TRIAL key
  - Fix: Keep.
- **Issue:** Both consent boxes on checkout are pre-ticked, including the auto-renewal agreement ('I agree to pay £29.99 today which will auto renew...').
  - Evidence: order.html:711 (#termsConsent checked), order.html:718 (#legalConsent checked); screenshots/order.mobile.full.jpg
  - Fix: Remove the 'checked' attribute from both inputs; keep 'required'. (Registry: form field; log as conflict.)
- **Issue:** Checkout header carries contradictory rule numbers and a false mechanism ('38,231+ Ad & Tracker Rules • 36019 C++ DNR Rules') and '4-App' Suite claim at the exact moment of payment.
  - Evidence: screenshots/order.mobile.fold.jpg; order.html:321, order.html:329; nav.js:155
  - Fix: Replace ticker with '36,019 rules + 100 daily updates'; '4-App' -> 'Complete Suite (DeepBlock Pro, VPN, Cleaner)'.
- **Issue:** Mobile order page leads with 4 plan tabs plus a collapsed order summary; price and renewal terms only visible after expanding or scrolling to the consent text.
  - Evidence: render/order.json mobile aboveFoldCtas (4 tabs + 'ORDER SUMMARY ... Tap to expand'); screenshots/order.mobile.fold.jpg
  - Fix: Show the selected plan's 'Today £X, renews £Y on <date>' line expanded by default on mobile; collapse plan tabs into a 2x2 grid with prices on each tab.
- **Issue:** No guard against a second subscription: an already-active account can open /order and create a new Stripe subscription; /api/portal/switch-plan exists but no page calls it.
  - Evidence: server.js:4934-4944 (wasAlreadyActive only affects intro discount); grep: no 'switch-plan' caller in website/ or extension/
  - Fix: In /api/create-subscription, if wasAlreadyActive return {redirect:'/login?switch=<plan>'}; add a 'Switch plan' control in login.html calling /api/portal/switch-plan.

### Onboarding (C)

- **Issue:** Welcome tab opens in the background, so most users never see the trial confirmation, the pin-the-icon step or the 'Grant Site Access' prompt.
  - Evidence: extension/background.js:2207 chrome.tabs.create({url: welcome.html, active:false})
  - Fix: Set active:true on details.reason==='install' (the user just chose to install; a focused welcome is expected - Jakob's Law).
- **Issue:** Welcome page leads with selling, not setup: fallback badge 'Extension installed — activate Pro', a license-key box and two purchase CTAs ('Get Pro protection', 'Unlock Full Pro Protection') while a free trial is already running.
  - Evidence: extension/welcome.html:790, :811-860, :867-877; welcome.js:447
  - Fix: When trial is active, order the page: 1) 'Your 7-day trial is on. Day 8: blocking pauses unless you subscribe.' 2) Pin icon 3) Open youtube.com to see it work 4) License key collapsed under 'Already paid?'. Move purchase CTA to the bottom.
- **Issue:** Two different welcome pages: the extension's own welcome.html and an orphaned website /welcome (3-step checklist) that nothing links to.
  - Evidence: server.js:2046 maps /welcome; no link from extension/background.js or website; website/welcome.html:146-168
  - Fix: Either point background.js:2207 to https://sweeprdeepblock.com/welcome?src=install (keeps one editable page) or delete website/welcome.html and fold its 3-step checklist into extension/welcome.html.
- **Issue:** Activation rescue exists (badge '!' after 24h if zero blocks or missing host permission) - good, but it only sets a badge, no explanation.
  - Evidence: background.js:2209, :2652-2661, :2268-2271
  - Fix: When activationRescueBadge is true, popup shows a top card: 'Nothing blocked yet. Grant site access →' wired to chrome.permissions.request.

### Adoption (D)

- **Issue:** Value is invisible by default: silent mode is on during the trial so the toolbar badge shows no block count.
  - Evidence: background.js:991 and :1223 set silentMode:true; background.js:2285-2288 empty badge in silent mode
  - Fix: Default silentMode:false for the first 7 days (show count) so users see proof before the day-8 gate; let them switch to silent later.
- **Issue:** No pre-expiry warning: there is no day-5/6 notice; on day 8 blocking stops silently (adBlocking:false) and the user only learns when ads return.
  - Evidence: grep: no chrome.notifications, no trialEnding logic in background.js/popup.js; background.js:1744
  - Fix: Add a 'trialExpiryCheck' alarm at day 6 that sets badge 'D1' and shows a popup card: 'Your trial ends tomorrow. Ads come back on day 8. Plans from £1.99 →/pricing'.
- **Issue:** In-product name differs from site name for the RAM feature ('Auto-Hibernate' vs 'Total Tab & RAM Tamer'), breaking information scent between marketing and product.
  - Evidence: extension/popup.html:1083 vs pricing.html:335
  - Fix: Rename per CX5.
- **Issue:** Milestone cards count 'threats spotted' (ads + 'adsSpotted' + cookie prompts) - a vaguer metric than the 'blocks' the site promises.
  - Evidence: extension/popup.js:610-624
  - Fix: Show 'X ads blocked, Y cookie banners rejected' separately.

### Retention/Renewal (D)

- **Issue:** No failed-payment handling: no invoice.payment_failed handler, no dunning copy, no card-update path. A past_due subscription makes license verify return 403 and the extension revokes Pro with 'License key not recognized or no active paid subscription found.'
  - Evidence: server.js:5463-5552 (only subscription.* / checkout.session.completed / charge.refunded handled); server.js:6153-6154; background.js:1637-1666, :1679-1682
  - Fix: See Involuntary Churn Prevention fix.
- **Issue:** Portal promises 'update payment methods' but has none; it shows no renewal date or amount, no plan switch, no invoices; cancel fires with no confirmation and no 'resume'.
  - Evidence: login.html:156, login.html:231-232, login.html:646-670, login.html:365
  - Fix: Copy: 'Manage your plan, devices and billing.' Add: next charge date + amount, 'Update card' (Stripe Billing Portal session), 'Switch plan', 'Resume auto-renew' after cancel, and an inline confirm 'Cancel auto-renew? You keep Pro until <date>.'
- **Issue:** Support handoff loses context (see SaaS concept).
  - Evidence: support.html:399; server.js:7728-7736
  - Fix: See Self-Serve to Support fix.
- **Issue:** Uninstall feedback goes only to an analytics event; the user gets no reply path tied to their answer.
  - Evidence: uninstall.html:182-185 sweeprTrackEvent('extension_uninstalled_feedback'); uninstall.html:164
  - Fix: POST reason + URL to /api/support with category 'uninstall' when the user adds an email (optional field).
- **Issue:** Strength: 1-click cancel is real and reachable from footer, uninstall page and refund page.
  - Evidence: login.html:231, uninstall.html:162
  - Fix: Keep.

### Expansion/Advocacy (D)

- **Issue:** Upsells to paying users open /order, which creates a second subscription instead of switching plan.
  - Evidence: extension/popup.js:659-670 (Intro-month 'Switch to Annual Pro' -> /order?plan=annual), popup.js:707-709 (Suite cross-sell); server.js:4934
  - Fix: Point all in-extension upgrade buttons for isPro users to /login?switch=<plan> (calls /api/portal/switch-plan with proration).
- **Issue:** Suite buyers are never told where to get Sweepr VPN or Sweepr Cleaner: no links anywhere in the repo, success page lists only DeepBlock features.
  - Evidence: grep: no sweeprvpn/sweeprcleaner URLs in website/, extension/, server.js; server.js:3191-3199
  - Fix: For plan==='suite_annual', success page and portal show 'Your Suite includes: Sweepr VPN (download link) and Sweepr Cleaner (download link). Use the same email to sign in.'
- **Issue:** Win-back copy states wrong saving (25% vs 33%).
  - Evidence: popup.js:669
  - Fix: Fix per CX7.
- **Issue:** Cross-sell triggers fire for users who have not paid (Cleaner trigger at 20 hibernated tabs even on trial) - pushy before value is proven.
  - Evidence: popup.js:704 triggerCleaner ignores isPro
  - Fix: Require isPro && days since purchase >= 30 for Suite cross-sell.
- **Issue:** Referral loop exists only inside /tools/test-lab (14-day friend trial, +30 days for referrer); not surfaced in popup, welcome or portal.
  - Evidence: tools/test-lab.html:306-313; server.js:4048 /api/referral/create
  - Fix: Add 'Give a friend 14 days free' to the portal and to the popup after 1,000 blocks.

## SaaS concepts

### Time to Value (B)

Desktop Chrome: 4 user actions from landing to first blocked ad, no account, no card. 1) click hero CTA (nav.js rewrites to CWS) 2) 'Add to Chrome' on CWS 3) confirm permission dialog 4) open any site with ads; trial auto-starts on install. Value is then invisible (silent badge, background welcome tab). Mobile Android/iOS: no path to value (APK or /pricing).

Evidence: nav.js:420-428; server.js:8595-8604; background.js:2171-2183, :2207 (active:false), :991 silentMode:true; curl: Android UA -> APK

Fix: Keep the 4-step path; add the permission line under the hero, open welcome focused, show block count during trial. Mobile: see Journey 3.

### Self-Serve to Support Handoffs (D)

Neither support form captures plan, license status, trial state, extension version, browser or OS. Website form sends {name,email,category,subject,message} only and asks the user to type their browser; the extension form hard-codes os:'browser_extension' and labels the free-text box 'Diagnostic details' without attaching any. Server drops User-Agent although it has extractClientTelemetryMeta.

Evidence: support.html:246 placeholder 'Share your browser, device, or checkout email...'; support.html:399; welcome.js:847-854; welcome.html:937; server.js:7728-7736, :7801-7865

Fix: Extension form: attach {extension_version: chrome.runtime.getManifest().version, browser, os, plan, subscriptionStatus, trialExpiresAt, hostPermissionsGranted, rulesetsEnabled} (show it to the user in a read-only <details> 'Sent with your message'). Website form: add browser/OS from extractClientTelemetryMeta(req) server-side and a 'Checkout email' field. Rename welcome.html:937 label to 'What happened?'.

### Lifecycle Messaging Alignment (D)

No email templates exist in the repo; OTP, receipt, welcome and renewal emails are sent by the external CRM and cannot be verified. Copy references emails that may not exist ('Found in your welcome email' welcome.js:743; 'Check your confirmation email for your SWEEPR-DB key' server.js:3090). All lifecycle nudges are in-extension banners that only show when the popup is opened (popup.js:648 'Zero Emails'). No trial-ending, renewal-reminder or failed-payment message exists in this repo.

Evidence: welcome.js:743; server.js:3090; popup.js:605-692; grep: no email templates, no renewal reminder

Fix: Document which CRM emails exist and their triggers in OPERATOR_CHECKLIST.md; add a trial-day-6 in-extension alert (see Adoption) and require the CRM to send a 7-day-before renewal reminder for annual plans (UK CMA subscription rules). Until a welcome email is confirmed, change 'Found in your welcome email' -> 'Shown on your order confirmation page and in the Customer Portal'.

### Involuntary Churn Prevention (F)

No invoice.payment_failed / past_due handling, no dunning copy, no card-update path, no grace period. A past_due subscriber is cut off on the next 12-hourly license check with a message that blames the key. The portal claims payment methods can be updated but cannot.

Evidence: server.js:5463-5552 webhook types handled; server.js:6153-6154 past_due -> 403; background.js:1637-1666 'License key not recognized...'; background.js:2224 licenseVerifyCheck 720 min; login.html:156

Fix: 1) Webhook: handle invoice.payment_failed -> mark account 'payment_issue', keep Pro for 7 days grace. 2) License verify: past_due -> 200 with {status:'past_due', graceUntil} instead of 403. 3) Popup card: 'Your last payment failed. Update your card to keep blocking on. Update card →' linking to /login?action=update_card which creates a Stripe Billing Portal session. 4) Enable Stripe Smart Retries and Stripe's failed-payment emails until the CRM sends its own.

## Journeys

### Cold Visitor -> Install (C)

| # | Page | What the user sees | Drop-off | Friction | Fix |
|---|---|---|---|---|---|
| 1 | website/index.html (desktop 1440) | 'Last verified 4 Dec 2026' status card, H1 'Watch YouTube & Browse Without Ads or Cookie Pop-Ups.', nav 'Add to Browser' + hero 'Start 7-Day Chrome Trial'. | Low | Two labels for one action; no mention that blocking pauses on day 8 next to the CTA. | Single label 'Add to Chrome' + sub-line 'Free for 7 days, no card. Day 8: subscribe to keep blocking.' |
| 2 | nav.js:420-428 -> chromewebstore.google.com | Click goes straight to the Chrome Web Store (no /download page). | Med | Permission warning ('read and change all your data') appears with no prior explanation; the FAQ answering it (download.html:365) is skipped. | Add permission line under hero CTA (index.html:264) linking to /download#faq. |
| 3 | Chrome Web Store listing | Store page titled 'SWEEPR DeepBlock: Ad Blocker & Cookie Blocker' (different casing from site); store reviews count unknown. | Med | Brand mismatch (CX4) and no visible social proof on the site to carry over. | Align casing; once reviews exist, show the real CWS rating on the homepage with a dated link. |
| 4 | Chrome permission dialog -> install; background.js onInstalled | Extension installs; trial starts locally; welcome tab opens unfocused. | Med | User stays on the CWS tab and may never see the welcome/pin step (background.js:2207 active:false). | active:true for install. |
| 5 | extension/welcome.html | Badge '7-Day Pro Trial · N days left', a license key box, 'Get Pro protection →' and 'Unlock Full Pro Protection' CTAs, QR pairing, support form. | Med | Sales-first layout during trial; no 'go to YouTube to see it work' step. | Reorder: trial status -> pin -> open youtube.com test -> keys collapsed. |
| 6 | First site visit (time to value) | Ads blocked, cookie banner rejected. Toolbar badge empty (silent mode). | Low | No visible proof it worked (Visibility of System Status). | Show block count for the trial period. |
| 7 | Day 8 (background.js revokeProState) | Blocking switches off silently; ads return. | High | No warning before; user may uninstall thinking it broke. Uninstall survey lists 'trial ended' (uninstall.html:153). | Day-6 alert + day-8 popup card with plan prices and 1-click to /pricing. |

### Free -> Paid Upgrade (D)

| # | Page | What the user sees | Drop-off | Friction | Fix |
|---|---|---|---|---|---|
| 1 | extension/popup.html (trial active) | 'Unlock Full Pro Protection' button with no price (popup.html:942 'Zero prices or amounts'); milestone cards at 100/1,000 'threats spotted'. | Med | No price anchor in the place the decision is made; button opens /order (popup.js:917) skipping comparison. | Show 'From £2.50/mo on annual' under the button; link to /pricing?src=popup for trial users, /order only after a plan is chosen. |
| 2 | website/pricing.html | Annual £29.99 (Save 50%), 6-month £19.99, Monthly £1.99 then £4.99, Suite £89.99 '4 apps'; competitor £99 anchor table. | Med | Suite '4 apps' contradiction; unsourced competitor anchor; 'Tab & RAM Saver' naming (pricing.html:377). | Apply CX5, CX6, CX8. |
| 3 | website/order.html (checkout) | Dark header with 'Verified Live: 38,231+ ... 36019 C++ DNR Rules'; plan tabs; PayPal/Google Pay; email, card, name, postcode; two pre-ticked consents. | High | Contradictory numbers and 'C++' at payment; pre-ticked auto-renew consent; 4 inputs + card for a £1.99 product. | Fix ticker (CX2); untick consents; drop cardholder name (Stripe does not need it for UK cards) to cut one field. |
| 4 | /checkout/success (server.js:3123-3210) | Dark-navy page 'You're Activated!', license key with Copy, 'Install Browser Extension' and 'Open Customer Portal'. Key auto-posts to the extension (SWEEPR_AUTO_ACTIVATE). | Low | Visual style breaks from the light site; no amount, renewal date, refund window or receipt note; Suite buyers get no VPN/Cleaner links. | Add 'Charged £X today. Renews £Y on <date>. 14-day refund: email support@...'. Add Suite app links. |
| 5 | Popup step-up/win-back banners (popup.js:648-692) | Intro-month users see 'Switch to Annual Pro' -> /order?plan=annual; D30/D60/D90 win-backs. | High | Creates a second subscription (no switch-plan UI; server.js:4934); D30 says 'Save 25%' (wrong). | Route paid users to /login?switch=annual using /api/portal/switch-plan; fix to 33%. |
| 6 | Suite cross-sell (popup.js:694-729) | 'Bundle DeepBlock Pro + Cleaner + VPN' after 20 hibernated tabs. | Med | Fires for trial users; after purchase there is no way to obtain VPN/Cleaner. | Gate on isPro and 30 days; add Suite fulfilment links. |

### Mobile Visitor -> Desktop Install (F)

| # | Page | What the user sees | Drop-off | Friction | Fix |
|---|---|---|---|---|---|
| 1 | website/index.html at 390px | Status card + device pill fill the first screen; Android pill 'Built for Android · Install on Firefox for Android (5 Devices)'; only CTA in view is sticky 'Install Now'. | High | Mobile is presented as the primary install target although the product is a desktop browser extension; the hero CTA is below the fold. | Detect mobile and show: 'Sweepr DeepBlock runs in desktop browsers. Send yourself the link' + [Email me the link] [Copy link]; Firefox-for-Android as a secondary link. |
| 2 | Android Chrome: tap 'Install for Firefox on Android' or sticky 'Install Now' | Browser immediately downloads SWEEPRDeepblock.apk (29 KB). | High | Label promises a Firefox add-on, delivers an unknown APK sideload (Android shows 'This type of file can harm your device'). Severe trust break. Verified by curl with Android Chrome UA. | nav.js:410 and index.html:552: Android non-Firefox -> '/download?platform=android' page; never direct=1 from a CTA. |
| 3 | Firefox for Android: tap sticky 'Install Now' | Hero button correctly goes to AMO (nav.js:400-408), but the sticky button was already rewritten by index.html:552 to /download?platform=android&direct=1 and serves the APK. | High | Same visitor gets two different install targets on one page. | Run the Firefox branch first in the inline script, or remove the inline script at index.html:542-561 and let nav.js own all CTA rewriting. |
| 4 | iPhone: tap 'Safari (iOS Status) & Downloads' -> /download?platform=ios | Button labelled 'Safari Web Extension (iOS App Store Review)' whose href is /pricing; copy says Safari 'includes' a native extension. | High | A button named after the product that goes to a pricing page; nothing to install; no way to continue on desktop. | Replace with a non-button status line 'Safari for iPhone: in App Store review' + [Email me the desktop link] + [Join Safari waitlist]. |
| 5 | /download at 390px (any mobile) | 'Add to Google Chrome (Web Store)' on emulated Chrome; direct installers .exe/.command/.apk/.zip listed as equal options. | Med | Desktop installers offered to phones; no 'copy link' or 'email to desktop' anywhere (grep: no copy-link/email-me in index/download/pricing). | Hide .exe/.command/.zip on mobile; add the send-to-desktop block (POST email to /api/lead with source='mobile_handoff', or navigator.share / clipboard). |
| 6 | /pricing at 390px | Status card, H1 'Simple Pricing With Zero Renewal Shock', plan cards below; sticky 'Install Now' (APK on Android). | Med | A phone visitor can buy a plan they cannot use on the phone (except Firefox Android) with no warning. | Add under plan cards on mobile: 'Works in desktop Chrome, Edge, Brave, Opera, Firefox and Firefox for Android.' |
| 7 | Desktop return | No email/link was captured, so the visitor must remember the site name. | High | Hand-off depends entirely on memory (Working Memory, Zeigarnik). | The send-to-desktop email should carry /download?install=1&src=mobile_handoff so the desktop click lands on the store in one tap. |

## Weakest step
Journey 3, step 2: an Android Chrome visitor taps 'Install for Firefox on Android' / 'Install Now' and silently receives an APK download (nav.js:410, index.html:552, server.js:8593-8594).