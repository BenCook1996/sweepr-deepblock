# welcome (/welcome)

**File:** `website/welcome.html`  
**Grade:** D  
**Pillars:** A: C, B: C, C: D, D: D, E: D

**Rationale:** Nothing links here: the extension opens its own welcome.html (extension/background.js:2207) and no file links to /welcome, so this onboarding page is orphaned. It also states '7-Day Free Pro Trial Active' as static text it cannot verify, overflows by 20px at 390px with a clipped CTA row, pushes 'See Pricing' on day 0, and tells users the survey 'goes straight to me' when it only fires a GA4 event.

**Summary:** Short and plain (FKGL 4.48), but it is a dead lifecycle touchpoint with a broken mobile layout and a survey that misdescribes where the answer goes.

## AI tells and copy rewrites (draft round)

### welcome-AT1: trial badge (Hedged/neutral)
- Location: `website/welcome.html:146`
- Before: "7-Day Free Pro Trial Active"
- Draft: "7-day Pro trial: no card needed"
- Status: draft (final pending Editorial Critic)

### welcome-AT2: hero subhead (Filler)
- Location: `website/welcome.html:148`
- Before: "Your 7-day free trial is now active with no card needed. Follow three fast steps below to finish setup."
- Draft: "Sweepr DeepBlock is installed. Do these three things to finish setting it up."
- Status: draft (final pending Editorial Critic)

### welcome-AT3: step 1 body (Filler)
- Location: `website/welcome.html:152`
- Before: "Click the puzzle icon in your browser bar and pin Sweepr DeepBlock so controls stay visible."
- Draft: "Click the puzzle-piece icon next to the address bar, then the pin next to Sweepr DeepBlock. Now you can pause it on any site in one click."
- Status: draft (final pending Editorial Critic)

### welcome-AT4: step 2 body (Feature-not-outcome)
- Location: `website/welcome.html:156`
- Before: "Open the 8-point adblock test lab to confirm ads and trackers stop right away."
- Draft: "Open the test page and watch all 8 checks turn green. It takes about 10 seconds."
- Status: draft (final pending Editorial Critic)

### welcome-AT5: step 3 body (Feature-not-outcome)
- Location: `website/welcome.html:160`
- Before: "Idle background tabs sleep after 10 minutes so your browser stays fast on every site."
- Draft: "Tabs you have not used for 10 minutes go to sleep to free memory. Pinned tabs, tabs playing sound and tabs with half-filled forms stay awake."
- Status: draft (final pending Editorial Critic)

### welcome-AT6: Pro key box (Filler)
- Location: `website/welcome.html:164`
- Before: "Have a Pro key already? Sign in at the portal or compare plans below."
- Draft: "Already paid? Click the Sweepr DeepBlock icon, open Have a Pro License Key?, and press Paste & Unlock."
- Status: draft (final pending Editorial Critic)

### welcome-AT7: Preferred Source button (Filler)
- Location: `website/welcome.html:168`
- Before: "Add Sweepr DeepBlock as Google Preferred Source"
- Draft: "(delete)"
- Status: draft (final pending Editorial Critic)

### welcome-AT8: survey intro (Hedged/neutral)
- Location: `website/welcome.html:173`
- Before: "Your one-click reply goes straight to me (Benjamin Cook) so I can fix setup friction."
- Draft: "Your answer is counted anonymously in my site stats. I use the totals to decide what to fix first."
- Status: draft (final pending Editorial Critic)

### welcome-AT9: survey ack (Filler)
- Location: `website/welcome.html:182`
- Before: "Thank you. Your answer was saved."
- Draft: "Thanks. That helps me fix the right thing first."
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Replace step 2 text with a 3-frame screenshot strip of the test lab going from red to 8/8 green (real capture from /tools/test-lab).
- Show an animated GIF (under 400 KB) of pinning the icon in Chrome, with a Firefox variant selected by UA.

## Content / UX writing issues

- **Focus on User Outcomes, Not Features** (Needs Work): Step 3 (welcome.html:160) describes a mechanism; no step shows the user an ad being blocked on a site they use. Fix: Add step 0: 'Open YouTube or a news site you use. Ads and cookie banners should be gone.'
- **Provide Helpful Microcopy at Friction Points** (Needs Work): Trial end date and what happens on day 8 are not stated; 'Sign in at the portal' has no portal link (welcome.html:164). Fix: Add: 'Your trial ends on day 8. Ad and cookie blocking pause until you choose a plan. I will not charge you; there is no card on file.' Link /login.
- **Write Conversationally** (Needs Work): Survey says the reply 'goes straight to me' (welcome.html:173) while welcome.html:193 only calls sweeprTrackEvent. Fix: Use AT8 or post the answer to /api/support with category 'onboarding'.

## UX law issues

- **Flow** (Fail): No inbound link: background.js:2207 opens chrome-extension welcome.html; grep for '/welcome' links finds only welcome.html itself. Fix: Either link it from extension/welcome.html ('Open the setup guide') or merge its steps into the extension welcome and 301 /welcome to /download.
- **Fogg Behavior Model** (Needs Work): Day-0 'See Pricing' button (welcome.html:167) and header 'Add to Browser' (render/welcome.json aboveFoldCtas) prompt actions the user cannot or should not take yet. Fix: Remove both on /welcome; the only prompt should be the first-value step.
- **Goal-Gradient Effect** (Needs Work): Three numbered cards with no completion state (welcome.html:150-161). Fix: Make them checkboxes that tick on click and show '2 of 3 done'.
- **Peak-End Rule** (Needs Work): Page ends on a survey and an 18-link SEO footer. Fix: End on a single success line: 'You are set. Sweepr DeepBlock is working in the background.'

## Responsive

- **mobile**: Horizontal overflow of 20px; CTA row and 'Preferred Source' button clipped off both edges (evidence: render/welcome.json mobile overflowX 20, wideEls DIV.flex.flex-wrap, A.btn.min-h-[48px]; screenshots/welcome.mobile.full.jpg). Fix: Delete the Preferred Source button; add '.btn{white-space:normal;max-width:100%}' and 'min-w-0' on the flex row at welcome.html:165.
- **desktop**: Trial badge contrast 3.77:1 at 12px (evidence: render/welcome.json contrastSamples '7-Day Free Pro Trial Active 3.77:1 @12px'). Fix: Use background #047857 with white text (CL-P1-2) or text #065f46 on #d1fae5.
- **mobile**: Radio inputs render at 13x13px (evidence: render/welcome.json tapSamples 'INPUT 13x13'). Fix: Labels are 48px tall so the target passes; still set input[type=radio]{width:20px;height:20px} for visibility.

## Privacy and pricing

- Footer has no Privacy Policy link on the first page new users see (evidence: grep href="/privacy" welcome.html returns 0). Fix: Add Privacy to the footer link list.
- GA4 loads without consent on a page reached right after installing a privacy tool (evidence: welcome.html:37-60). Fix: Apply the site-wide consent gate.

## SaaS lifecycle

- **Onboarding**: Time to Value: the extension welcome opens in a background tab and this page is never reached; first value (seeing an ad blocked) is not part of either flow (evidence: background.js:2207 active:false; welcome.html has no first-value step). Fix: Pick one welcome surface, open it active:true, and make step 1 'visit a site you use'.
- **Expansion/Advocacy**: Pricing pushed before any value is seen (evidence: welcome.html:167). Fix: Move plan prompts to day 5 of the trial (popup or email).

## Technical / SEO

- noindex is correct and must stay (CL-P1-5); breadcrumb JSON-LD on a noindex page is harmless (evidence: welcome.html:32). Fix: No change.

## What to delete / cut

- 'Add Sweepr DeepBlock as Google Preferred Source' button (welcome.html:168): off-task and causes the mobile overflow.
- 'See Pricing' button (welcome.html:167): day-0 upsell.
- Header 'Add to Browser' CTA on /welcome (welcome.html:124): the user already installed.
- 18-link SEO footer block: replace with Privacy, Terms, Support.

## Registry conflicts (to tribunal)

- `CRM-event-welcome_friction_survey`: Keep the event name; change the visible survey copy and optionally also POST the answer to /api/support. Why: Copy currently misdescribes where the answer goes
- `CRM-welcome`: Link /welcome from the extension welcome, or retire it with a 301. Why: The page is orphaned from the install hook
- `CL-P1-5`: No change to noindex. Why: Guardrail only

## Actions

- **P0** Fix the 390px overflow [website/welcome.html] Pillar C, Aesthetic-Usability Effect, effort Low, impact Med. Delete the Preferred Source button; allow button text to wrap.
- **P0** Decide /welcome's role: link it from the extension or retire it [website/welcome.html, extension/welcome.html, extension/background.js] Pillar E, Flow, effort Low, impact High. Recommended: merge steps into extension welcome, open it active:true, 301 /welcome to /download.
- **P1** Make the survey copy honest [website/welcome.html] Pillar B, Write Conversationally, effort Low, impact Med. AT8, AT9.
- **P1** Remove day-0 upsells [website/welcome.html] Pillar D, Fogg Behavior Model, effort Low, impact Med. Delete See Pricing and header CTA on this route.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### welcome-AT1 (trial badge, `website/welcome.html:146`)
- **Before:** 7-Day Free Pro Trial Active
- **Final:** 7-day Pro trial: no card needed
- **Iteration note:** R1 approved: badge trimmed and 'Free ... Active' doubling cut.

### welcome-AT2 (hero subhead, `website/welcome.html:148`)
- **Before:** Your 7-day free trial is now active with no card needed. Follow three fast steps below to finish setup.
- **Final:** Ad blocking is already on, with 36,019 rules. These three steps finish setup.
- **Iteration note:** R1 caught a Swap Test fail; R2 approved with the 36,019-rule fact.

### welcome-AT3 (step 1 body, `website/welcome.html:152`)
- **Before:** Click the puzzle icon in your browser bar and pin Sweepr DeepBlock so controls stay visible.
- **Final:** Click the puzzle-piece icon next to the address bar, then the pin next to Sweepr DeepBlock. Now its pause switch is always one click away. Or press Alt+Shift+S (Control+Shift+S on a Mac) to pause the site you are on.
- **Iteration note:** R1 caught a false 'one click to pause'; R2 approved with the shortcut and Mac key.

### welcome-AT4 (step 2 body, `website/welcome.html:156`)
- **Before:** Open the 8-point adblock test lab to confirm ads and trackers stop right away.
- **Final:** Open the Test Lab to check that video ads, trackers and cookie banners are stopped. You get a score out of 100.
- **Iteration note:** R1 removed invented '8 checks' and '10 seconds'; R2 approved the real 0-100 score.

### welcome-AT5 (step 3 body, `website/welcome.html:160`)
- **Before:** Idle background tabs sleep after 10 minutes so your browser stays fast on every site.
- **Final:** Tabs you have not used for 10 minutes go to sleep to free memory. Pinned tabs, tabs playing sound and sites you mark Keep Site Awake stay on.
- **Iteration note:** R1 caught the false 'forms stay awake'; R2 approved the real exemptions.

### welcome-AT6 (Pro key box, `website/welcome.html:164`)
- **Before:** Have a Pro key already? Sign in at the portal or compare plans below.
- **Final:** Already paid? Copy your key from your receipt email, click the Sweepr DeepBlock icon, open Have a Pro License Key? and press Paste & Unlock.
- **Iteration note:** R1 added the copy-key step; R2 approved.

### welcome-AT7 (Preferred Source button, `website/welcome.html:168`)
- **Before:** Add Sweepr DeepBlock as Google Preferred Source
- **Final:** (delete)
- **Iteration note:** R1 approved deletion of an off-task button.

### welcome-AT8 (survey intro, `website/welcome.html:173`)
- **Before:** Your one-click reply goes straight to me (Benjamin Cook) so I can fix setup friction.
- **Final:** Your answer goes to my Google Analytics. I read the totals to decide what to fix first.
- **Iteration note:** R1 caught a false 'anonymous' claim; R2 approved naming Google Analytics.

### welcome-AT9 (survey ack, `website/welcome.html:182`)
- **Before:** Thank you. Your answer was saved.
- **Final:** Thanks. That helps me fix the right thing first.
- **Iteration note:** R1 approved: 'Your answer was saved' became a reason the answer helps.
