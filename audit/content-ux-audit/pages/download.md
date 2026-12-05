# download (/download)

**File:** `website/download.html`  
**Grade:** D  
**Pillar grades:** A: C, B: C, C: C, D: D, E: D

**Rationale:** Browser detection and official store links work for desktop Chrome, Edge, Opera and Firefox. But iPhone visitors get a primary button that leads to /pricing (download.html:473, 754), macOS Safari users are handed a .command shell script under a 'Safari Web Extension' label (506, 623) while Safari is not live, the 'Minimal Permissions' list omits identity, identity.email and optional clipboardRead (extension/manifest.json), the Opera row claims 'Zero telemetry' while the extension posts funnel events with a device_id (extension/background.js:679), and ?install=1 shows an 'Opening Chrome Web Store...' banner although nothing opens.

**Summary:** Good desktop store routing, but the mobile, Safari and permission stories are misleading on the page whose only job is a trusted install.

## AI tells and Swap Test failures

### download-AT1 (Feature-not-outcome, Swap Test FAIL)
- Location: `website/download.html:179` (#downloadSubtitle)
- Before: "Click Add to Browser below to start your free 7-day Pro trial with no credit card required. You get 36,019 rules, YouTube shielding, cookie auto-reject, and Tab RAM Tamer on 5 devices."
- Draft (round 1): "Install from your browser's official store. Every Pro tool works for 7 days with no card or email. On day 8 blocking pauses until you add a key."
- Status: draft

### download-AT2 (Filler)
- Location: `website/download.html:168` (glue card)
- Before: "I test every build myself before shipping. Run the 8-point adblock test lab after you install."
- Draft (round 1): "I test every build myself before it ships. After you install, run my 8-point test to check it is working."
- Status: draft

### download-AT3 (AI cliche, Swap Test FAIL)
- Location: `website/download.html:221` (setup heading)
- Before: "How 1-Click Setup Works:"
- Draft (round 1): "What happens next"
- Status: draft

### download-AT4 (Hedged/neutral)
- Location: `website/download.html:224` (step 3)
- Before: "Browse ad-free for 7 days with no card. After 7 days, enter a key across up to 5 devices."
- Draft (round 1): "Day 1 to 7: everything works, no card. Day 8: blocking pauses until you add a key. One key covers 5 browsers."
- Status: draft

### download-AT5 (Filler)
- Location: `website/download.html:254` (matrix intro)
- Before: "I build and sign each release for official stores and desktop setups. One key covers 5 browsers on Windows, Mac, Linux, and Android."
- Draft (round 1): "Each release goes through the store's own review. One key covers 5 browsers."
- Status: draft

### download-AT6 (Swap Test fail, Swap Test FAIL)
- Location: `website/download.html:291` (Opera row notes)
- Before: "Zero telemetry, 18 miner rules, 10-minute idle tab sleep"
- Draft (round 1): "Same rules and features as Chrome."
- Status: draft

### download-AT7 (Hype adjective)
- Location: `website/download.html:333` ('What Runs Locally' intro)
- Before: "Sweepr DeepBlock runs rules inside your browser engine so ads and trackers stop before a network connection opens."
- Draft (round 1): "Your browser applies my 36,019 rules itself, so an ad request is cancelled before it is sent. Your page content is never sent to me."
- Status: draft

### download-AT8 (Hedged/neutral)
- Location: `website/download.html:346` ('Minimal Permissions' intro)
- Before: "I ask only for the permissions needed to block ads and sleep idle tabs. I never log or sell your visited links."
- Draft (round 1): "Here is every permission the extension asks for and why. If one surprises you, email me."
- Status: draft

### download-AT9 (Hedged/neutral)
- Location: `website/download.html:366` (FAQ permissions answer)
- Before: "Every ad blocker needs site access so rules can strip ads and close cookie pop-ups on pages you load. Nothing leaves your browser."
- Draft (round 1): "Site access lets the rules remove ads and click cookie banners on pages you open. The extension sends me anonymous install and trial events with a random device ID. It never sends the pages you visit."
- Status: draft

### download-AT10 (Feature-not-outcome)
- Location: `website/download.html:612 (JS)` (iOS button label)
- Before: "Safari Web Extension (iOS App Store Review)"
- Draft (round 1): "Safari is waiting for Apple. Email me the desktop link"
- Status: draft

### download-AT11 (Hedged/neutral)
- Location: `website/download.html:623 (JS)` (macOS Safari button label)
- Before: "Safari Web Extension & macOS Setup (.command)"
- Draft (round 1): "Safari is still in Apple review. Install for Chrome, Edge, Brave or Firefox"
- Status: draft

### download-AT12 (Hedged/neutral)
- Location: `website/download.html:700 (JS)` (install-started banner title)
- Before: "✓ Opening Official Chrome Web Store for Google Chrome..."
- Draft (round 1): "Opens the Chrome Web Store in this tab"
- Status: draft

### download-AT13 (Filler)
- Location: `website/download.html:703 (JS)` (install banner body)
- Before: "Click Add to Chrome on the official Chrome Web Store page to install and activate SWEEPR Deepblock in 1 click."
- Draft (round 1): "On the store page, click Add to Chrome, then pin the Sweepr DeepBlock shield."
- Status: draft

### download-AT14 (Filler)
- Location: `website/download.html:252` (matrix h2)
- Before: "Official Browser Stores & OS Matrix (v1.4.1)"
- Draft (round 1): "Where to get it"
- Status: draft

## Proof of work to add

- Replace the 'Minimal Permissions' bullets with a table generated from extension/manifest.json: each permission (declarativeNetRequest, declarativeNetRequestWithHostAccess, storage, alarms, tabs, contextMenus, scripting, identity, identity.email, <all_urls>, optional clipboardRead) with the exact browser prompt text and the feature that uses it.
- Show the exact /api/telemetry payload fields (event_name, os, browser, device_id, app_version) from extension/background.js:679-690 so 'what leaves the browser' is checkable.
- Add a 20-second screen recording of a Chrome install from this page to the first blocked ad, with the elapsed time shown (Time to Value proof).
- Publish SHA-256 hashes next to the .exe, .apk and .zip links (notes.md records the .exe hash) so direct installers can be verified.

## Content issues (UX writing)

- **Provide Helpful Microcopy at Friction Points** (Fail): Permissions list at 348-353 omits identity, identity.email and optional clipboardRead declared in extension/manifest.json. Fix: List every permission with its reason; explain identity.email in plain words or remove it from the manifest.
- **Front-Load Information** (Needs Work): Glue card sits above the h1 (163-169); mobile fold shows the CTA only at the bottom edge (screenshots/download.mobile.fold.jpg). Fix: Move glue card under the install card.
- **Prioritize Action-Oriented Labels** (Needs Work): iOS label 'Safari Web Extension (iOS App Store Review)' is a status, not an action, and links to /pricing. Fix: AT10.
- **Use Plain, Everyday Language** (Needs Work): 'Minimum Engine', 'Chromium 116+', 'Gecko 128.0+', 'WebKit MV3', 'OTA rules'. Fix: Put engine versions behind a 'Technical details' <details>; table shows browser + store link + 'works' only.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): JS banners say 'SWEEPR Deepblock' (703, 712, 721, 730, 738) while the page says 'Sweepr DeepBlock'. Fix: Use 'Sweepr DeepBlock'.
- **Eliminate Redundancy** (Needs Work): Two Pro CTAs (216, 228), two portal links (215, 229), 11 Quick Links (233-245) on an install page. Fix: Keep one Install CTA, one 'Already paid? Open portal' link.

## UX law issues

- **Flow** (Fail): iOS: button href '/pricing' (473, 754); no way to send the link to a desktop. Fix: Replace with 'Email me the desktop link' (consented, single email) or 'Copy link' with toast.
- **Visibility of System Status** (Fail): ?install=1 runs handleAutoBrowserInstall() on load (786-788), showing '✓ Opening Official Chrome Web Store...' although nothing navigates. Fix: Show the banner only after a click; title 'Store opened in this tab'.
- **Mental Model** (Fail): macOS Safari users get a .command script download (506) labelled as a Safari extension (623). Fix: For Safari UA, show store links for Chrome/Edge/Brave/Firefox and an 'Email me when Safari is live' option. Never auto-offer .command.
- **Choice Overload** (Needs Work): 5 direct installer chips (196-200) right under the primary button. Fix: Collapse into <details><summary>Other ways to install</summary>.
- **Miller's Law** (Needs Work): 11 'Quick Links' (234-244). Fix: Cut to 3: Test lab, Pricing, Privacy.
- **Information Scent** (Needs Work): 'Android setup guide' links to /setup/kiwi-browser-android while the answer says use Firefox (370). Fix: Link /setup/mozilla-firefox-desktop-android.
- **Selective Attention** (Needs Work): pulse-glow animation on the primary button (184). Fix: Remove pulse-glow; the button is already the only green block.
- **Fitts's Law** (Needs Work): render/download.json desktop.tapUnder24=17 ('Browser matrix 88x15'). Fix: min-h-[44px] on inline links or remove them.
- **Zeigarnik Effect** (Needs Work): Install banner pushes 'Upgrade to Pro' (216) before the trial even starts. Fix: Replace with 'Next: pin the shield icon'.

## Responsive

- **mobile**: Sticky 'Install Now' bar duplicates the main button and on iOS points to /download?platform=ios (the same page) (evidence: download.html:413 + nav.js:410). Fix: Hide the sticky bar on /download.
- **mobile**: Primary button at the very bottom of the first screen under a 4-line subtitle (evidence: screenshots/download.mobile.fold.jpg). Fix: Hide glue card below sm and shorten #downloadSubtitle to AT1.
- **mobile**: Matrix table scrolls sideways with 4 columns at 390px (evidence: download.html:258-300 overflow-x-auto). Fix: Stack rows as cards below sm (grid-cols-1, hide 'Minimum Engine').

## Privacy and pricing trust

- 'Zero telemetry' claim for Opera is false: the extension posts funnel events with a device_id to /api/telemetry (evidence: download.html:291 vs extension/background.js:660-690). Fix: AT6; describe telemetry honestly (AT9).
- 'Nothing leaves your browser' is false for license checks and telemetry (evidence: download.html:366). Fix: AT9.
- identity.email permission (reads the signed-in browser account email) is not disclosed (evidence: extension/manifest.json permissions). Fix: Disclose or remove; it is the permission most likely to scare a privacy buyer.
- Sideloaded .apk and .command offered beside store links with no signature info (evidence: download.html:197, 199). Fix: Publish hashes; label 'For advanced users'.

## SaaS lifecycle

- **Onboarding**: Time to Value on Chrome desktop is 3 clicks (button, store Add, confirm), good; but no post-install hand-off is described on this page (evidence: download.html:221-225). Fix: Step 2 should say 'A welcome tab opens. Pin the shield.' to match extension/welcome.html.
- **Signup/Checkout**: Upsell to annual (216, 228) before install (evidence: download.html:216, 228). Fix: Remove from install page.
- **Onboarding**: Phone visitors have no carry-over path (evidence: download.html:467-477). Fix: Email/copy-link fallback.

## Technical and SEO

- '[Just Updated]' in title and og:title (evidence: download.html:7, 24). Fix: Remove (registry SEO-download).
- extension_install_started fires twice per click (nav.js:520 global listener + download.html:684) and once on page load for ?install=1 (evidence: download.html:682-689, 786-788). Fix: Fire only from nav.js on click; delete the on-load call.
- Edge store URL differs from the Microsoft Store URL in home JSON-LD sameAs (evidence: download.html:423 vs index.html:42). Fix: Add the Edge Add-ons URL to sameAs/installUrl.
- JSON-LD operatingSystem lists 'Linux' but Linux falls back to a manual ZIP (evidence: download.html:33, 516). Fix: Keep only if the ZIP path is documented.

## What to delete / cut

- pulse-glow class on #addToBrowserBtn (download.html:184): decorative animation.
- 'Upgrade to Pro' and 'Get a Pro License' links (216, 228): upsell on an install page.
- Quick Links block (231-246): 11 links that pull people away from installing.
- 'Inside Sweepr DeepBlock v1.4.1' capture band (305-327): same images as home and pricing.
- Opera row 'Zero telemetry' note (291): false.
- Glue card above the install card (163-169): pushes the button down.

## Registry conflicts (to tribunal)

- **SEO-download**: Remove '[Just Updated]' from title/og:title. Why: Title is protected.
- **CRM-event-extension_install_started**: Stop firing on ?install=1 page load and on the page-level onclick; keep the nav.js click event. Why: Changes event counts used for install funnel.
- **CRM-install-param**: Keep ?install=1 but stop it triggering the banner automatically. Why: Install param behaviour changes.

## Actions

### P0

- **Replace iPhone /pricing dead end** [E / Flow; effort Med, impact High; website/download.html, website/nav.js]: Set iOS downloadHref to '#send-link' that reveals an email field (unticked consent box) or a copy-link button.
- **Stop offering .command for Safari** [E / Mental Model; effort Low, impact High; website/download.html]: In detectCurrentBrowser Safari branch (500-510) set downloadHref to Chrome store links list and label per AT11.
- **Make the permissions and telemetry claims true** [E / Provide Helpful Microcopy at Friction Points; effort Low, impact High; website/download.html]: Full permission table from manifest.json; AT6 and AT9.

### P1

- **Fix fake 'Opening store' status** [D / Visibility of System Status; effort Low, impact Med; website/download.html]: Delete handleAutoBrowserInstall() call at 788; keep focus() only.
- **De-duplicate install event** [E / Visibility of System Status; effort Low, impact Med; website/download.html, website/nav.js]: Remove onclick=handleAutoBrowserInstall tracking call at 683-689 (keep banner logic).

### P2

- **Collapse direct installers and quick links** [C / Choice Overload; effort Low, impact Med; website/download.html]: <details> for installers; 3 quick links.
- **Fix Android guide link** [B / Information Scent; effort Low, impact Low; website/download.html]: Point to /setup/mozilla-firefox-desktop-android.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### download-AT1 (#downloadSubtitle, `website/download.html:179`)
- **Before:** Click Add to Browser below to start your free 7-day Pro trial with no credit card required. You get 36,019 rules, YouTube shielding, cookie auto-reject, and Tab RAM Tamer on 5 devices.
- **Final:** Install from your browser's store and every Pro tool works for 7 days, no card. On day 8 blocking pauses until you add a key. One key covers 5 devices.
- **Iteration note:** R1 caught a swap-test fail and the unverified "no email"; R2 approved with 5 devices and the day-8 consequence.

### download-AT2 (glue card, `website/download.html:168`)
- **Before:** I test every build myself before shipping. Run the 8-point adblock test lab after you install.
- **Final:** I test every build myself before it ships. After you install, run my 8-point test to check it is working.
- **Iteration note:** R1 approved: clear sole-trader voice, specific 8-point test; keep the /tools/test-lab link.

### download-AT3 (setup heading, `website/download.html:221`)
- **Before:** How 1-Click Setup Works:
- **Final:** What happens next
- **Iteration note:** R1 approved: removed the "1-Click Setup" claim; heading now describes the 3 steps below.

### download-AT4 (step 3, `website/download.html:224`)
- **Before:** Browse ad-free for 7 days with no card. After 7 days, enter a key across up to 5 devices.
- **Final:** <strong>3. Free for 7 days, no card.</strong> On day 8 blocking pauses until you add a key. One key covers 5 devices.
- **Iteration note:** R1 fixed "5 browsers" and restored the step prefix; R2 approved.

### download-AT5 (matrix intro, `website/download.html:254`)
- **Before:** I build and sign each release for official stores and desktop setups. One key covers 5 browsers on Windows, Mac, Linux, and Android.
- **Final:** Store builds pass each store's review. One key covers 5 devices on Windows, Mac, Linux and Android.
- **Iteration note:** R1 caught the store-review claim covering the .command installer and the dropped OS list; R2 approved.

### download-AT6 (Opera row notes, `website/download.html:291`)
- **Before:** Zero telemetry, 18 miner rules, 10-minute idle tab sleep
- **Final:** Same rules and features as Chrome.
- **Iteration note:** R1 approved: removed the false "Zero telemetry" (extension posts install/trial events, background.js:679).

### download-AT7 ('What Runs Locally' intro, `website/download.html:333`)
- **Before:** Sweepr DeepBlock runs rules inside your browser engine so ads and trackers stop before a network connection opens.
- **Final:** Your browser applies my 36,019 rules itself, so an ad request is cancelled before it is sent. Your page content is never sent to me.
- **Iteration note:** R1 approved: names the DNR mechanism and the 36,019 count; true that page content is never sent.

### download-AT8 ('Minimal Permissions' intro, `website/download.html:346`)
- **Before:** I ask only for the permissions needed to block ads and sleep idle tabs. I never log or sell your visited links.
- **Final:** Here is what each permission does. Questions about any of them? Email support@sweeprdeepblock.com.
- **Iteration note:** R1 caught the false "every permission" (identity, identity.email, clipboardRead missing); R2 approved, conditional on adding those three rows to the list.

### download-AT9 (FAQ permissions answer, `website/download.html:366`)
- **Before:** Every ad blocker needs site access so rules can strip ads and close cookie pop-ups on pages you load. Nothing leaves your browser.
- **Final:** Site access lets the rules remove ads and click cookie banners on pages you open. The extension sends me anonymous install and trial events with a random device ID. It never sends the pages you visit.
- **Iteration note:** R1 approved: replaced the false "Nothing leaves your browser" with what is actually sent (events + random device ID, background.js:660-690).

### download-AT10 (iOS button label, `website/download.html:612 (JS)`)
- **Before:** Safari Web Extension (iOS App Store Review)
- **Final:** iPhone: see install options
- **Iteration note:** R1 caught a label promising an email feature that does not exist; R2 caught "See plans for iPhone" selling an install iOS cannot do yet; R3 approved "iPhone: see install options" with the CTA retargeted from /pricing to an iOS options panel (CTA target change: CRM-install-param, to tribunal).

### download-AT11 (macOS Safari button label, `website/download.html:623 (JS)`)
- **Before:** Safari Web Extension & macOS Setup (.command)
- **Final:** Download the Mac installer (.command)
- **Iteration note:** R1 caught a label that hid a .command download; R2 approved, with the Safari-review note moved to #downloadSubtitle.

### download-AT12 (install-started banner title, `website/download.html:700 (JS)`)
- **Before:** ✓ Opening Official Chrome Web Store for Google Chrome...
- **Final:** Opening the Chrome Web Store... / Opening Edge Add-ons... / Opening Opera Add-ons... / Opening Firefox Add-ons...
- **Iteration note:** R1 caught "Opens" on a status banner and missing per-store variants; R2 approved all four.

### download-AT13 (install banner body, `website/download.html:703 (JS)`)
- **Before:** Click Add to Chrome on the official Chrome Web Store page to install and activate SWEEPR Deepblock in 1 click.
- **Final:** On the store page, click Add to Chrome, then pin the Sweepr DeepBlock shield.
- **Iteration note:** R1 approved: cut "install and activate in 1 click" hype; adds the pin step. Mirror for Edge ("Get") and the other store variants.

### download-AT14 (matrix h2, `website/download.html:252`)
- **Before:** Official Browser Stores & OS Matrix (v1.4.1)
- **Final:** Store links for Chrome, Edge, Brave, Opera and Firefox
- **Iteration note:** R1 caught a vague "it" h2 with no browser names; R2 approved.

