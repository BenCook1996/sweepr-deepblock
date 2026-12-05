# app__safari-container (Safari container app)

**File:** `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html`  
**Grade:** C  
**Pillars:** A: C, B: C, C: B, D: C, E: C

**Rationale:** A close copy of Apple's Safari Web Extension template: plain, platform-correct and with dark mode. It is generic (the subtitle is a spec list), says 'Safari Preferences' in one state and 'Safari Settings' in another, gives no reassurance at the 'Allow on All Websites' step, and offers no next step after the extension is on. No render data; audited from source and Style.css.

**Summary:** Fine as a template; needs one reassurance line at the scary permission step and a clear 'what next'.

> Audited from Main.html, Style.css and Script.js only; no render data exists for app UI.

## AI tells and copy rewrites (draft round)

### app__safari-container-AT1: subtitle (Feature-not-outcome)
- Location: `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html:15-18`
- Before: "36,019 declarative rules, 229 stripped URL tracking parameters, 160 CMP cookie banner frameworks, and a no-card 7-day full Pro trial."
- Draft: "Blocks ads, rejects cookie banners and strips tracking tags from links, all inside Safari. Your 7-day Pro trial needs no card."
- Status: draft (final pending Editorial Critic)

### app__safari-container-AT2: enabled / disabled states (Filler)
- Location: `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html:23-24`
- Before: "SWEEPR DeepBlock is currently enabled in Safari Preferences. / ...disabled. Turn it on in Safari Settings → Extensions."
- Draft: "Sweepr DeepBlock is on in Safari. / Sweepr DeepBlock is off. Turn it on in Safari Settings, then Extensions."
- Status: draft (final pending Editorial Critic)

### app__safari-container-AT3: iOS step 4 (Feature-not-outcome)
- Location: `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html:34`
- Before: "Set website permissions to Allow for All Websites to enable ad, tracker, and cookie auto-reject protection."
- Draft: "Set Sweepr DeepBlock to Allow on All Websites. Safari warns that it can read pages. It needs that to find ads and cookie banners. Nothing you browse is sent to me."
- Status: draft (final pending Editorial Critic)

### app__safari-container-AT4: macOS button (Filler)
- Location: `safari/SWEEPR DeepBlock/Shared (App)/Resources/Script.js:12-14`
- Before: "Quit and Open Safari Extensions Preferences..."
- Draft: "Open Safari Settings"
- Status: draft (final pending Editorial Critic)

### app__safari-container-AT5: badge (Filler)
- Location: `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html:13`
- Before: "SWEEPR DeepBlock v1.4.1"
- Draft: "Sweepr DeepBlock"
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Add a screenshot of the exact Safari permission sheet with an arrow to 'Always Allow on Every Website' for macOS and iOS.

## Content / UX writing issues

- **Provide Helpful Microcopy at Friction Points** (Needs Work): No reassurance at the all-websites permission (Main.html:34). Fix: AT3.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): 'Preferences' at :23 vs 'Settings' at :24; Script.js switches the button text but not the paragraph. Fix: Use 'Settings' everywhere (current macOS naming).
- **Focus on User Outcomes, Not Features** (Needs Work): Subtitle is a spec list (Main.html:15-18). Fix: AT1.

## UX law issues

- **Zeigarnik Effect** (Needs Work): After the extension is on, nothing tells the user what to do next (no Pro key, no test, no /login link). Fix: Add in the enabled state: 'Next: open a news site in Safari. Have a Pro key? Add it from the Sweepr DeepBlock button in Safari's toolbar.'
- **Visibility of System Status** (Needs Work): 'Checking Safari extension status…' stays forever if the message handler is missing (Main.html:22; Script.js only posts). Fix: After 3 seconds show 'Could not check. Open Safari Settings to see if Sweepr DeepBlock is on.'

## Responsive

- **mobile**: Layout is fine (max-width 540px, 14-24px type, dark mode) (evidence: Style.css:37-63). Fix: No change.

## Privacy and pricing

- No link to the privacy policy or terms from the app (evidence: Main.html (no links)). Fix: Add a footer line with links to sweeprdeepblock.com/privacy and /terms (App Store review also checks this).

## SaaS lifecycle

- **Onboarding**: Trial start and licence entry are not explained in the container app (evidence: Main.html:15-35). Fix: One line on the trial and where to enter a key.

## Technical / SEO

None flagged.

## What to delete / cut

- Version number in the badge (Main.html:13): users need status, not a build number. Nothing else to cut; the page is already minimal.

## Registry conflicts (to tribunal)

- `CL-v141`: Remove 'v1.4.1' from the visible badge only; app version metadata stays at 1.4.1. Why: Guardrail for v1.4.1 parity

## Actions

- **P1** Add permission reassurance and a next step [safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html] Pillar B, Provide Helpful Microcopy at Friction Points, effort Low, impact Med. AT3 and the Zeigarnik fix.
- **P2** Unify Settings wording and subtitle [safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html, safari/SWEEPR DeepBlock/Shared (App)/Resources/Script.js] Pillar B, Keep Voice Consistent, Adapt Tone to Context, effort Low, impact Low. AT1, AT2, AT4.
- **P2** Add privacy and terms links [safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html] Pillar E, Jakob's Law, effort Low, impact Low. Footer links.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### app__safari-container-AT1 (subtitle, `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html:15-18`)
- **Before:** 36,019 declarative rules, 229 stripped URL tracking parameters, 160 CMP cookie banner frameworks, and a no-card 7-day full Pro trial.
- **Final:** Blocks ads with 36,019 rules, rejects banners from 160 cookie tools and strips 229 tracking tags from links. Your 7-day Pro trial needs no card.
- **Iteration note:** R1 caught a Swap Test fail; R2 approved with 36,019 / 160 / 229.

### app__safari-container-AT2 (enabled / disabled states, `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html:23-24`)
- **Before:** SWEEPR DeepBlock is currently enabled in Safari Preferences. / ...disabled. Turn it on in Safari Settings → Extensions.
- **Final:** Sweepr DeepBlock is on in Safari. / Sweepr DeepBlock is off. Turn it on in Safari Settings, then Extensions.
- **Iteration note:** R1 approved: tightened both states.

### app__safari-container-AT3 (iOS step 4, `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html:34`)
- **Before:** Set website permissions to Allow for All Websites to enable ad, tracker, and cookie auto-reject protection.
- **Final:** Set Sweepr DeepBlock to Allow on All Websites. Safari warns that it can read pages. It needs that to find ads and cookie banners. Nothing you browse is sent to me.
- **Iteration note:** R1 approved: added the why behind Safari's scary permission prompt.

### app__safari-container-AT4 (macOS button, `safari/SWEEPR DeepBlock/Shared (App)/Resources/Script.js:12-14`)
- **Before:** Quit and Open Safari Extensions Preferences...
- **Final:** Open Safari Settings
- **Iteration note:** R1 approved: 'Quit and Open Safari Extensions Preferences...' cut to the action.

### app__safari-container-AT5 (badge, `safari/SWEEPR DeepBlock/Shared (App)/Resources/Base.lproj/Main.html:13`)
- **Before:** SWEEPR DeepBlock v1.4.1
- **Final:** Sweepr DeepBlock
- **Iteration note:** R1 approved: fixed casing, dropped version noise.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected actions[2] -> fix: "Add a footer to Main.html with two links opening in the default browser: 'Privacy' -> https://sweeprdeepblock.com/privacy and 'Terms' -> https://sweeprdeepblock.com/terms (text-sm, min-height 44px)."
