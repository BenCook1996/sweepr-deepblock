# app__android-companion (Android companion app)

**File:** `mobile/android/assets/index.html`  
**Grade:** C  
**Pillars:** A: C, B: C, C: C, D: D, E: C

**Rationale:** Unusually honest: it says plainly it 'does not run a local VPN or filter non-browser app traffic'. But the honest line is buried on secondary tabs, the home screen is a decorative 'orb', 'Activate Pro on This Device' spends one of 5 licence seats on an app that blocks nothing, the PRO ACTIVE badge is set from localStorage before verification (index.html:599), and pinch-zoom is disabled. No render data; audited from source.

**Summary:** A status shell whose main job should be: 'This app does not block ads. Use Firefox with the add-on.' Say that first and stop spending licence seats.

> Audited from source only; no render data exists for app UI.

## AI tells and copy rewrites (draft round)

### app__android-companion-AT1: <title> (Em-dash)
- Location: `mobile/android/assets/index.html:7`
- Before: "SWEEPR Deepblock — Android Companion"
- Draft: "Sweepr DeepBlock for Android"
- Status: draft (final pending Editorial Critic)

### app__android-companion-AT2: status pill + subline (Filler)
- Location: `mobile/android/assets/index.html:357-359`
- Before: "COMPANION APP • FIREFOX + PRIVATE DNS / Firefox for Android add-on + lightweight Private DNS & license companion app (no local VPN)"
- Draft: "This app does not block ads by itself. To block ads on your phone, use Firefox with the Sweepr DeepBlock add-on."
- Status: draft (final pending Editorial Critic)

### app__android-companion-AT3: coverage row (Hedged/neutral)
- Location: `mobile/android/assets/index.html:396`
- Before: "Android Private DNS Status Check  ACTIVE"
- Draft: "Private DNS check: available"
- Status: draft (final pending Editorial Critic)

### app__android-companion-AT4: roadmap row (Filler)
- Location: `mobile/android/assets/index.html:397`
- Before: "System-Wide VPN / DoH Adblocking  NOT IN THIS APP (PLANNED)"
- Draft: "(delete)"
- Status: draft (final pending Editorial Critic)

### app__android-companion-AT5: DNS active message (Em-dash)
- Location: `mobile/android/assets/index.html:520`
- Before: "DoT: dns.example — Use Firefox for Android + DeepBlock add-on for browser ad blocking."
- Draft: "Private DNS is on (dns.example). For ad blocking in your browser, use Firefox with the Sweepr DeepBlock add-on."
- Status: draft (final pending Editorial Critic)

### app__android-companion-AT6: activate Pro card (Filler)
- Location: `mobile/android/assets/index.html:411-414`
- Before: "Activate Pro Device / ... (up to 5 devices) / Activate Pro on This Device"
- Draft: "Link this phone to your licence. It uses 1 of your 5 devices. / Link this phone"
- Status: draft (final pending Editorial Critic)

### app__android-companion-AT7: activation success (Filler)
- Location: `mobile/android/assets/index.html:570`
- Before: "Pro Activated! Returning to Companion Status..."
- Draft: "Pro is linked to this phone."
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Put a screenshot of Firefox for Android with the add-on blocking a real page on the home screen, with one 'Open Firefox add-on page' button.

## Content / UX writing issues

- **Front-Load Information** (Needs Work): The key fact ('does not run a local VPN') is on the Firefox tab (index.html:398) and DNS tab (:404), not on the home screen. Fix: Use AT2 as the home headline.
- **Use Plain, Everyday Language** (Fail): 'Private DNS', 'DoT', 'DoH', 'AMO', 'MV3', 'ptk_' (index.html:357-414). Fix: Explain once or drop: 'Private DNS (a phone setting some people use to block ads system-wide)'.

## UX law issues

- **Mental Model** (Fail): Users installing an ad-blocker app expect it to block ads; the app filters nothing (index.html:398). Fix: Lead with AT2 and a single Firefox button.
- **Visibility of System Status** (Needs Work): proBadge set to 'PRO ACTIVE' from stored key before verification, and up to 12 hours stale (index.html:597-601, SESSION_RECHECK_MS). Fix: Show 'Checking...' until verify returns; then Pro or Free.
- **Occam's Razor** (Needs Work): Power orb, drawer menu duplicating bottom nav, theme toggle. Fix: Delete all three; 2 tabs are enough (Status, Licence).

## Responsive

- **mobile**: Pinch-zoom disabled (evidence: index.html:5 'maximum-scale=1,user-scalable=no'). Fix: Remove maximum-scale and user-scalable.
- **mobile**: 10px uppercase labels (evidence: index.html:373 inline font-size:10px). Fix: 12px minimum.

## Privacy and pricing

- Activating Pro spends a licence seat on an app with no Pro feature (evidence: index.html:411-414 vs :398). Fix: Remove activation from the app, or make it free of seat cost (server: platform 'android_companion' not counted).
- No privacy policy link in the app (evidence: index.html (no /privacy link)). Fix: Add a footer link to https://sweeprdeepblock.com/privacy (also needed for the Play Store data-safety form).

## SaaS lifecycle

- **Adoption**: Multi-device setup: the app does not move the user to the place where blocking happens (Firefox add-on) (evidence: index.html home view). Fix: One primary button 'Open Firefox add-on page'.

## Technical / SEO

None flagged.

## What to delete / cut

- Power orb (index.html:362-367).
- Drawer and theme toggle (index.html:340-352).
- 'System-Wide VPN / DoH ... PLANNED' row (index.html:397).

## Registry conflicts (to tribunal)

None flagged.

## Actions

- **P1** Lead with the honest 'this app does not block ads' line [mobile/android/assets/index.html] Pillar A, Mental Model, effort Low, impact High. AT2 as home headline + Firefox button.
- **P1** Stop spending a licence seat on the companion [mobile/android/assets/index.html, server.js] Pillar E, Error Prevention, effort Low, impact Med. Remove activation or exclude platform from seat count.
- **P2** Re-enable zoom and fix badge timing [mobile/android/assets/index.html] Pillar E, Visibility of System Status, effort Low, impact Low. Viewport meta; 'Checking...' state.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### app__android-companion-AT1 (<title>, `mobile/android/assets/index.html:7`)
- **Before:** SWEEPR Deepblock — Android Companion
- **Final:** Sweepr DeepBlock for Android
- **Iteration note:** R1 approved: removed the em-dash.

### app__android-companion-AT2 (status pill + subline, `mobile/android/assets/index.html:357-359`)
- **Before:** COMPANION APP • FIREFOX + PRIVATE DNS / Firefox for Android add-on + lightweight Private DNS & license companion app (no local VPN)
- **Final:** This app checks your Private DNS and links your phone to your Pro licence. It does not block ads itself. For that, use Firefox with the Sweepr DeepBlock add-on.
- **Iteration note:** R1 front-loaded what the app does; R2 approved.

### app__android-companion-AT3 (coverage row, `mobile/android/assets/index.html:396`)
- **Before:** Android Private DNS Status Check  ACTIVE
- **Final:** Private DNS check: available
- **Iteration note:** R1 approved: status row made plain.

### app__android-companion-AT4 (roadmap row, `mobile/android/assets/index.html:397`)
- **Before:** System-Wide VPN / DoH Adblocking  NOT IN THIS APP (PLANNED)
- **Final:** (delete)
- **Iteration note:** R1 approved deletion of a 'planned' row.

### app__android-companion-AT5 (DNS active message, `mobile/android/assets/index.html:520`)
- **Before:** DoT: dns.example — Use Firefox for Android + DeepBlock add-on for browser ad blocking.
- **Final:** Private DNS is on (dns.example). For ad blocking in your browser, use Firefox with the Sweepr DeepBlock add-on.
- **Iteration note:** R1 approved: removed the em-dash and DoT jargon.

### app__android-companion-AT6 (activate Pro card, `mobile/android/assets/index.html:411-414`)
- **Before:** Activate Pro Device / ... (up to 5 devices) / Activate Pro on This Device
- **Final:** Link this phone to your licence. It uses 1 of your 5 devices. / Link this phone
- **Iteration note:** R1 approved: explained the device-slot cost.

### app__android-companion-AT7 (activation success, `mobile/android/assets/index.html:570`)
- **Before:** Pro Activated! Returning to Companion Status...
- **Final:** Pro is linked to this phone.
- **Iteration note:** R1 approved: cut the exclamation and the 'Returning...' noise.
