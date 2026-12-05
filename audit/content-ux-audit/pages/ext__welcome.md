# ext__welcome (chrome-extension://…/welcome.html)

**File:** `extension/welcome.html`  
**Grade:** D  
**Pillars:** A: D, B: D, C: C, D: D, E: D

**Rationale:** The first screen after install opens in a background tab (background.js:2207 active:false), leads with a Swap-Test-failing h1 ('Complete Browser Privacy & Speed') and metric tiles that say 'Auto' and 'MV3', and defaults to the 'Get Pro License' tab during an active trial (welcome.js:401). There is no first-value step. The built-in support form hardcodes os:'browser_extension' (welcome.js:853) despite knowing the browser, OS, version and trial state. No render data; audited from source.

**Summary:** Onboarding that sells before it shows. Swap the buy panel for a 3-step checklist that ends with the user seeing an ad blocked.

> Audited from extension/welcome.html, welcome.js and CSS only; no render data exists for extension UI.

## AI tells and copy rewrites (draft round)

### ext__welcome-AT1: h1 (Swap Test fail, Swap Test fail)
- Location: `extension/welcome.html:755`
- Before: "Complete Browser Privacy & Speed"
- Draft: "Sweepr DeepBlock is on. Your 7-day Pro trial has started."
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT2: metric tiles (Feature-not-outcome, Swap Test fail)
- Location: `extension/welcome.html:762-778`
- Before: "Auto / Cookie banner reject · MV3 / YouTube & pre-roll ads · 5 Devices / Desktop & mobile QR · 14-Day / Money-back guarantee"
- Draft: "36,019 / blocking rules · 160 / cookie banner types rejected · 229 / tracking tags stripped from links · 5 / devices per licence"
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT3: trial banner (Em-dash)
- Location: `extension/welcome.js:384-388`
- Before: "7-Day Full Pro Trial Active — 6d 23h / No card required. YouTube Shield, 160+ CMP Cookie Auto-Reject + Scroll Unlock, OTA Delta, RAM Tamer, and 5-device sync are active now."
- Draft: "Pro trial: 6 days 23 hours left / No card needed. For the next 7 days, Sweepr DeepBlock blocks YouTube ads, rejects cookie banners from 160 consent tools, and puts idle tabs to sleep."
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT4: status badge (no trial) (Em-dash)
- Location: `extension/welcome.js:447`
- Before: "Extension installed — activate Pro"
- Draft: "Installed. Add your licence key to turn on Pro."
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT5: default tab (Filler)
- Location: `extension/welcome.html:813; welcome.js:401`
- Before: "Get Pro License (active by default during trial)"
- Draft: "(default to a 'Set up' tab: 1. Allow site access 2. Pin the icon 3. Open a site you use)"
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT6: host permission banner (Feature-not-outcome)
- Location: `extension/welcome.html:799-800`
- Before: "Site access permission is required to block ads & cookie pop-ups automatically on websites. / Grant Site Access"
- Draft: "Sweepr DeepBlock needs access to websites to block ads and cookie banners. The pages you visit are never sent anywhere. / Allow on all sites"
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT7: Chrome identity button (Filler)
- Location: `extension/welcome.html:849`
- Before: "Verify Pro with Chrome Google account"
- Draft: "Find my paid plan with my Google email"
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT8: support message label + placeholder (Filler)
- Location: `extension/welcome.html:937-938`
- Before: "Diagnostic details / Include website URL or steps to reproduce..."
- Draft: "What happened? / Which site, and what did you see?"
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT9: support success / error (Em-dash)
- Location: `extension/welcome.js:890-894`
- Before: "✓ Sent to SWEEPR Support (Ticket #123) — we'll reply by email. / Could not reach support server — please check your internet connection."
- Draft: "Sent. Ticket 123. I will reply by email within 24 hours. / Your message did not send. Check your connection and press Send again, or email support@sweeprdeepblock.com."
- Status: draft (final pending Editorial Critic)

### ext__welcome-AT10: QR pairing card (Filler)
- Location: `extension/welcome.html:898-899`
- Before: "Mobile Device Pairing QR / Scan in the Customer Portal to link your mobile devices"
- Draft: "Using Firefox on Android? Add it as one of your 5 devices at sweeprdeepblock.com/login"
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Add a live 'Blocked so far' counter that updates while the tab is open (read stats from chrome.storage), with the first blocked domain named. That is the activation moment.
- Embed a 'Test it now' button that opens /tools/test-lab and returns a pass count to this page.

## Content / UX writing issues

- **Front-Load Information** (Fail): h1 (welcome.html:755) is a generic claim; trial state and next step sit in the right column. Fix: Use AT1 and put the 3-step checklist directly under it.
- **Focus on User Outcomes, Not Features** (Fail): Metric tiles show 'Auto' and 'MV3' (welcome.html:763, 767). Fix: Use AT2 numbers from the canonical facts, or delete the tiles.
- **Use Plain, Everyday Language** (Needs Work): 'OTA Delta', 'CMP', 'Scroll Unlock', 'ptk_' (welcome.js:388; welcome.html:830). Fix: AT3; explain pairing codes as 'a code from your account page'.
- **Write Conversationally** (Needs Work): 'we'll reply' (welcome.js:890) vs 'directly to me' (welcome.html:914). Fix: Use 'I'.

## UX law issues

- **Fogg Behavior Model** (Fail): Buy tab active by default in trial and no-trial states (welcome.js:401, 433, 461). Fix: Default to the setup checklist; show Buy only after day 5 or when the trial has ended.
- **Goal-Gradient Effect** (Fail): No checklist or progress; setup steps are absent from the extension welcome. Fix: Checklist with ticks: site access granted (from checkHostPermissionsAndProtection), icon pinned (chrome.action.getUserSettings().isOnToolbar), first block seen (stats > 0).
- **Tesler's Law** (Needs Work): Support payload hardcodes os:'browser_extension' and sends no version or plan (welcome.js:847-854). Fix: Add browser, os_platform from detectExtensionEnvironment, app_version from the manifest, and plan/trial state from storage.
- **Zeigarnik Effect** (Needs Work): Incomplete setup (no site access) only shows a banner that is easy to miss. Fix: Keep the checklist item open with 'Not done yet' until access is granted.

## Responsive

- **desktop**: Two-column 'obsidian' dark/light split stage; minimum text 11.5-12px (evidence: welcome.html CSS font-size counts (12px x8, 11.5px x2)). Fix: Raise the smallest labels to 13px; no render data to check breakpoints, so test at 1280 and 800 widths.

## Privacy and pricing

- Support form falls back to posting straight to sweepr-crm-production.up.railway.app (evidence: extension/welcome.js:855-858). Fix: Name Railway as a processor in the privacy policy, or drop the direct fallback and queue locally.
- Google identity check wording gives no data statement (evidence: welcome.html:849). Fix: AT7 plus sub-line 'Sends your Google email to my licence server once.'

## SaaS lifecycle

- **Onboarding**: Welcome tab opens in the background, so many users never see onboarding (evidence: extension/background.js:2207 chrome.tabs.create({..., active:false})). Fix: Open with active:true on install only.
- **Onboarding**: No first-value moment before the upsell (evidence: welcome.html:813, welcome.js:401). Fix: Checklist ends with 'Open a site you use' and a live blocked counter.
- **Retention/Renewal**: Support tickets from the extension arrive without context (evidence: welcome.js:847-854). Fix: Attach environment fields automatically.

## Technical / SEO

None flagged.

## What to delete / cut

- Metric tile grid (welcome.html:762-778): 'Auto' and 'MV3' are not values.
- 'Get Pro protection →' inline link (welcome.html:855-862) when the Buy tab is also present.
- QR pairing card on day 0 (welcome.html:885-905): Safari and iOS are not live.

## Registry conflicts (to tribunal)

- `CRM-welcome`: Change default tab and open the tab active:true; trial start POST /api/trial/start untouched. Why: Improves activation without touching the trial hook

## Actions

- **P0** Open the welcome tab in the foreground [extension/background.js] Pillar E, Visibility of System Status, effort Low, impact High. active:true at background.js:2207.
- **P0** Default to a setup checklist instead of the Buy tab [extension/welcome.html, extension/welcome.js] Pillar D, Fogg Behavior Model, effort Med, impact High. New 'Set up' panel with 3 tickable steps; Buy after day 5.
- **P1** Rewrite h1, tiles and trial copy [extension/welcome.html, extension/welcome.js] Pillar A, Focus on User Outcomes, Not Features, effort Low, impact Med. AT1-AT4.
- **P1** Attach context to extension support tickets [extension/welcome.js] Pillar E, Tesler's Law, effort Low, impact Med. browser, os, version, plan_state in payload.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### ext__welcome-AT1 (h1, `extension/welcome.html:755`)
- **Before:** Complete Browser Privacy & Speed
- **Final:** Sweepr DeepBlock is on and blocking with 36,019 rules
- **Iteration note:** R1 cut a trial line that duplicated the banner; R2 approved the 36,019-rule h1.

### ext__welcome-AT2 (metric tiles, `extension/welcome.html:762-778`)
- **Before:** Auto / Cookie banner reject · MV3 / YouTube & pre-roll ads · 5 Devices / Desktop & mobile QR · 14-Day / Money-back guarantee
- **Final:** 36,019 / blocking rules · 160 / cookie banner types rejected · 229 / tracking tags stripped from links · 5 / devices per licence
- **Iteration note:** R1 approved: vague tiles ('Auto', 'MV3') became four canonical numbers.

### ext__welcome-AT3 (trial banner, `extension/welcome.js:384-388`)
- **Before:** 7-Day Full Pro Trial Active — 6d 23h / No card required. YouTube Shield, 160+ CMP Cookie Auto-Reject + Scroll Unlock, OTA Delta, RAM Tamer, and 5-device sync are active now.
- **Final:** Pro trial: 6 days 23 hours left / No card needed. Sweepr DeepBlock blocks YouTube ads, rejects cookie banners from 160 consent tools and puts idle tabs to sleep. It also saves your recent tabs to Chrome Sync. Turn that off in the popup under Sync Saved Tab Sessions.
- **Iteration note:** R1 added the missing default-on Chrome Sync disclosure; R2 fixed the vague 'Settings' pointer; R3 approved.

### ext__welcome-AT4 (status badge (no trial), `extension/welcome.js:447`)
- **Before:** Extension installed — activate Pro
- **Final:** Installed. Add your licence key to turn on Pro.
- **Iteration note:** R1 approved: em-dash removed and the next step stated.

### ext__welcome-AT5 (default tab, `extension/welcome.html:813; welcome.js:401`)
- **Before:** Get Pro License (active by default during trial)
- **Final:** (default to a 'Set up' tab: 1. Allow site access 2. Pin the icon 3. Open a site you use)
- **Iteration note:** R1 approved defaulting to setup instead of a licence tab during the trial.

### ext__welcome-AT6 (host permission banner, `extension/welcome.html:799-800`)
- **Before:** Site access permission is required to block ads & cookie pop-ups automatically on websites. / Grant Site Access
- **Final:** Sweepr DeepBlock needs access to websites to block ads and cookie banners. It never sends me the pages you visit. / Allow on all sites
- **Iteration note:** R1 caught a false 'never sent anywhere'; R2 approved.

### ext__welcome-AT7 (Chrome identity button, `extension/welcome.html:849`)
- **Before:** Verify Pro with Chrome Google account
- **Final:** Find my paid plan with my Google email
- **Iteration note:** R1 approved: matched the popup label.

### ext__welcome-AT8 (support message label + placeholder, `extension/welcome.html:937-938`)
- **Before:** Diagnostic details / Include website URL or steps to reproduce...
- **Final:** What happened? / Which site, and what did you see?
- **Iteration note:** R1 approved: replaced jargon with two plain questions.

### ext__welcome-AT9 (support success / error, `extension/welcome.js:890-894`)
- **Before:** ✓ Sent to SWEEPR Support (Ticket #123) — we'll reply by email. / Could not reach support server — please check your internet connection.
- **Final:** Sent. Ticket 123. I will reply by email within 24 hours. / Your message did not send. Check your connection and press Send again, or email support@sweeprdeepblock.com.
- **Iteration note:** R1 approved: em-dashes and 'we' removed; error now has a recovery path.

### ext__welcome-AT10 (QR pairing card, `extension/welcome.html:898-899`)
- **Before:** Mobile Device Pairing QR / Scan in the Customer Portal to link your mobile devices
- **Final:** Using Firefox on Android? Add it as one of your 5 devices at sweeprdeepblock.com/login
- **Iteration note:** R1 approved: replaced an unexplained QR label with who it is for.
