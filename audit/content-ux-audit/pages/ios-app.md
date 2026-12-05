# ios-app (/ios-app)

**File:** `website/ios-app.html`  
**Grade:** F  
**Pillars:** A: D, B: D, C: D, D: F, E: F

**Rationale:** The only page on the site that loads googletagmanager.com directly (ios-app.html:329-335; render-digest third-party hosts), which breaks the privacy policy's first-party claim. It has 0 h1, blocks pinch-zoom (user-scalable=no), lists Safari as 'Available Now' on desktop and says the Safari extension 'shipped', and shows non-iOS visitors 'Use Firefox for Android' on a page titled iOS.

**Summary:** A copied Android app shell served as a web page. It contradicts the Safari facts and the privacy policy, and offers iPhone visitors no useful next step.

## AI tells and copy rewrites (draft round)

### ios-app-AT1: coverage row (Hedged/neutral)
- Location: `website/ios-app.html:412`
- Before: "Desktop Extension (Chrome / Edge / Firefox / Safari / Brave) Available Now"
- Draft: "Desktop: Chrome, Edge, Brave, Opera and Firefox. Safari: waiting for App Store approval."
- Status: draft (final pending Editorial Critic)

### ios-app-AT2: How mobile protection works: Safari bullet (Hedged/neutral)
- Location: `website/ios-app.html:423`
- Before: "Native Safari Web Extension shipped in v1.4.1 (App Store submission in progress), covered under your 5-device Pro license and no-card 7-day full Pro trial."
- Draft: "The Safari version is built and waiting for App Store approval. When it goes live, your Pro licence covers it as one of your 5 devices."
- Status: draft (final pending Editorial Critic)

### ios-app-AT3: iOS status message (Feature-not-outcome)
- Location: `website/ios-app.html:551 (JS, iOS branch)`
- Before: "SWEEPR Deepblock v1.4.1 ships a native Safari Web Extension for macOS & iOS (App Store submission in progress), plus Chrome/Edge/Firefox on desktop and Firefox for Android."
- Draft: "Sweepr DeepBlock for iPhone and iPad is waiting for App Store approval. Today you can use it on a computer in Chrome, Edge, Brave, Opera or Firefox."
- Status: draft (final pending Editorial Critic)

### ios-app-AT4: drawer labels (Filler)
- Location: `website/ios-app.html:362-365`
- Before: "Power Orb Shield / Protection Overview / System Private DNS / Profile & License"
- Draft: "Status / Browsers / Private DNS / Licence"
- Status: draft (final pending Editorial Critic)

### ios-app-AT5: status pill + headline (Filler)
- Location: `website/ios-app.html:372-374`
- Before: "COMPANION APP • MOBILE GUIDE / SWEEPR Deepblock Mobile"
- Draft: "(h1) Sweepr DeepBlock on your phone"
- Status: draft (final pending Editorial Critic)

### ios-app-AT6: meta description (Hedged/neutral)
- Location: `website/ios-app.html:9`
- Before: "Pair your device and manage network protection."
- Draft: "See which phones and tablets Sweepr DeepBlock works on today, and add your phone to your Pro licence."
- Status: draft (final pending Editorial Critic)

### ios-app-AT7: detected-browser notes (Em-dash)
- Location: `website/ios-app.html:646-651`
- Before: "Thorium Chromium detected — install the MV3 package below:"
- Draft: "Thorium found. Install the Chrome package below."
- Status: draft (final pending Editorial Critic)

### ios-app-AT8: DNS button (Filler)
- Location: `website/ios-app.html:447`
- Before: "Open Android Network Settings"
- Draft: "(remove on web; a web page cannot open Android settings)"
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Show a real screenshot of Firefox for Android with the Sweepr DeepBlock add-on blocking a YouTube or news-site ad, in the Firefox row.
- When the App Store build is approved, add the App Store badge and a screenshot of Safari's Extensions settings with Sweepr DeepBlock on. Until then show the review status with the submission date.

## Content / UX writing issues

- **Front-Load Information** (Fail): render/ios-app.json h1 count 0 at all viewports; headline is a div (ios-app.html:373). Fix: Make the headline an h1: 'Sweepr DeepBlock on your phone'.
- **Use Plain, Everyday Language** (Fail): 'Private DNS', 'DoH', 'VpnService', 'MV3', 'ptk_' (ios-app.html:413, 444, 452). Fix: Drop DNS/VPN rows; explain pairing as 'a code from your account page'.
- **Focus on User Outcomes, Not Features** (Needs Work): The orb button only re-runs a status check (ios-app.html:378-381). Fix: Replace the orb with the next step for the detected device (see Mental Model).

## UX law issues

- **Mental Model** (Fail): screenshots/ios-app.mobile.fold.jpg shows 'Use Firefox for Android' and 'Install' for a non-iOS UA on a page titled 'iOS'; iOS visitors get a status claim and no action. Fix: Branch on device: iPhone/iPad: 'Waiting for App Store approval' + 'Email me the desktop link'; Android: Firefox add-on; desktop: /download.
- **Visibility of System Status** (Fail): Badge text 'Ready' means nothing (ios-app.html:352); on network error the catch sets 'PRO ACTIVE' even when the key was never verified ('!verifiedAt ||', ios-app.html:676-679). Fix: Change the condition to 'verifiedAt && Date.now()-verifiedAt < OFFLINE_GRACE_MS'; replace 'Ready' with 'Free' or 'Pro'.
- **Jakob's Law** (Needs Work): App-style bottom tab bar and drawer on a website with no site header, footer or route back to sweeprdeepblock.com (ios-app.html:341-479). Fix: Use the standard site header and footer from support.html.
- **Occam's Razor** (Needs Work): Drawer (ios-app.html:360-367) duplicates the bottom nav (:462-479); theme toggle and power orb add nothing. Fix: Delete drawer, theme toggle and orb.

## Responsive

- **mobile**: Pinch-zoom disabled (evidence: ios-app.html:5 'maximum-scale=1,user-scalable=no' (WCAG 1.4.4)). Fix: Set content='width=device-width, initial-scale=1, viewport-fit=cover'.
- **mobile**: Brand text fails contrast; 6 elements under 12px (evidence: render/ios-app.json contrastSamples 'Deepblock 3.60:1 @16px', fontUnder12 6). Fix: Use #047857 for the brand span (CL-P1-2 colour); raise 10-11px labels to 12px minimum.
- **desktop**: Phone-shaped layout stretched on 1440px (evidence: screenshots/ios-app.desktop.fold.jpg). Fix: Wrap the app shell in max-width 480px centred, or use the site layout.

## Privacy and pricing

- Loads Google's tag directly from www.googletagmanager.com with no consent, the only third-party host on the site (evidence: ios-app.html:329-335; render-digest.md 'Third-party hosts: www.googletagmanager.com: 1'). Fix: Delete the inline gtag snippet and load nav.js (first-party /metrics) behind the consent gate, like the rest of the site.
- Licence key sent in a GET query string, so it lands in server and CDN logs (evidence: ios-app.html:659 fetch('/api/license-verify?key=...')). Fix: Use POST with a JSON body, as mobile/android/assets/index.html:604 already does.

## SaaS lifecycle

- **Discovery**: Mobile visitor to desktop install: no 'send to my computer' or copy-link fallback; the page offers a desktop .zip download on a phone (evidence: ios-app.html:436 and :452 '/sweepr-deepblock-extension.zip'). Fix: Add 'Email me the install link' (single email field, sends /download link) and 'Copy link' buttons; remove .zip links on mobile.

## Technical / SEO

- No h1; lang='en' instead of en-GB; no canonical (evidence: ios-app.html:2, 373). Fix: Add h1, lang='en-GB', canonical https://sweeprdeepblock.com/ios-app (noindex can stay).

## What to delete / cut

- Inline googletagmanager.com gtag snippet (ios-app.html:329-335): third-party tracker contradicting the privacy policy.
- Power orb (ios-app.html:377-382): decoration posing as a control.
- Drawer menu and theme toggle (ios-app.html:353-367): duplicate navigation.
- 'SWEEPR DoH / Android VpnService: Planned' row (ios-app.html:413): roadmap noise.
- Desktop .zip links on a mobile page (ios-app.html:436, 452).

## Registry conflicts (to tribunal)

- `CRM-ga4-firstparty`: Remove the direct googletagmanager gtag on /ios-app and use the first-party nav.js path. Why: The registry rule keeps GA4 on the first-party transport; this page bypasses it

## Actions

- **P0** Remove the direct googletagmanager tag [website/ios-app.html] Pillar E, Cognitive Bias, effort Low, impact High. Delete ios-app.html:329-335; include nav.js.
- **P0** Fix Safari status copy [website/ios-app.html] Pillar A, Information Scent, effort Low, impact High. Apply AT1-AT3.
- **P0** Re-enable pinch zoom [website/ios-app.html] Pillar E, Fitts's Law, effort Low, impact Med. Fix viewport meta at line 5.
- **P1** Rebuild as a device-aware mobile page with an h1 and desktop-link fallback [website/ios-app.html] Pillar D, Mental Model, effort Med, impact High. iOS/Android/desktop branches; 'Email me the install link'.
- **P2** Fix false PRO ACTIVE on network error and move key to POST [website/ios-app.html] Pillar E, Visibility of System Status, effort Low, impact Med. ios-app.html:659 and :676-679.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### ios-app-AT1 (coverage row, `website/ios-app.html:412`)
- **Before:** Desktop Extension (Chrome / Edge / Firefox / Safari / Brave) Available Now
- **Final:** Desktop: Chrome, Edge, Brave, Opera and Firefox. Safari: waiting for App Store approval.
- **Iteration note:** R1 approved: removed the false Safari availability claim.

### ios-app-AT2 (How mobile protection works: Safari bullet, `website/ios-app.html:423`)
- **Before:** Native Safari Web Extension shipped in v1.4.1 (App Store submission in progress), covered under your 5-device Pro license and no-card 7-day full Pro trial.
- **Final:** The Safari version is built and waiting for App Store approval. When it goes live, your Pro licence covers it as one of your 5 devices.
- **Iteration note:** R1 approved: replaced 'shipped in v1.4.1' with the accurate App Store status.

### ios-app-AT3 (iOS status message, `website/ios-app.html:551 (JS, iOS branch)`)
- **Before:** SWEEPR Deepblock v1.4.1 ships a native Safari Web Extension for macOS & iOS (App Store submission in progress), plus Chrome/Edge/Firefox on desktop and Firefox for Android.
- **Final:** Sweepr DeepBlock for iPhone and iPad is waiting for App Store approval. Today you can use it on a computer in Chrome, Edge, Brave, Opera or Firefox.
- **Iteration note:** R1 approved: removed implied iOS availability.

### ios-app-AT4 (drawer labels, `website/ios-app.html:362-365`)
- **Before:** Power Orb Shield / Protection Overview / System Private DNS / Profile & License
- **Final:** Status / Browsers / Private DNS / Licence
- **Iteration note:** R1 approved: drawer labels cut to one word each.

### ios-app-AT5 (status pill + headline, `website/ios-app.html:372-374`)
- **Before:** COMPANION APP • MOBILE GUIDE / SWEEPR Deepblock Mobile
- **Final:** (h1) Sweepr DeepBlock on your phone
- **Iteration note:** R1 approved: replaced the shouty pill and vague title with a plain h1.

### ios-app-AT6 (meta description, `website/ios-app.html:9`)
- **Before:** Pair your device and manage network protection.
- **Final:** See which phones Sweepr DeepBlock works on today, and how to add an Android phone to your Pro licence.
- **Iteration note:** R1 caught an iPhone overclaim in the meta; R2 approved Android-only wording.

### ios-app-AT7 (detected-browser notes, `website/ios-app.html:646-651`)
- **Before:** Thorium Chromium detected — install the MV3 package below:
- **Final:** Thorium found. Install the Chrome package below.
- **Iteration note:** R1 approved: removed the em-dash and the MV3 jargon.

### ios-app-AT8 (DNS button, `website/ios-app.html:447`)
- **Before:** Open Android Network Settings
- **Final:** (remove on web; a web page cannot open Android settings)
- **Iteration note:** R1 approved removal of a button that cannot work on the web.
