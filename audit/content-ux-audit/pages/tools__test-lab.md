# /tools/test-lab: audit

**File:** `website/tools/test-lab.html`  
**Grade:** F  
**Pillars:** A F, B C, C C, D D, E F

**Why this grade:** The 'adblock test' cannot be passed by a real ad blocker. Checks 1, 4, 5 pass only when DeepStealth spoofs the probe (script/fetch must succeed with 'deepstealth ok', bait box must stay 300x250 visible), and checks 1 and 7 require document.documentElement.dataset.sweeprExtensionActive === '1'. So check 5 'Hidden Website Tracker Blocker' passes when the tracker request is NOT blocked, and uBlock Origin Lite would score near 0/8. Every /vs page cites this '8/8' as proof, and the meta promises a cookie-banner check that does not exist.

**Summary:** A self-certifying test presented as a neutral benchmark: it harms credibility more than having no test.

## AI tells and Swap Test failures (round-1 drafts)

### tools__test-lab-AT1 (Hedged/neutral)
- Location: `website/tools/test-lab.html:182` (h1)
- Before: "Free Adblock Test & Tracker Leak Check (0 to 100 Score)"
- Draft: "Can websites tell you use an ad blocker? 8 checks"
- Status: draft

### tools__test-lab-AT2 (Hedged/neutral)
- Location: `website/tools/test-lab.html:185` (hero lede)
- Before: "Run 8 live checks on your browser now. Works on Chrome, Edge, Firefox, Safari, Brave, and Opera. See if video ads, trackers, and pop-ups stay blocked."
- Draft: "This test checks whether sites can detect your ad blocker, and whether their anti-adblock walls get through. It was built around Sweepr DeepBlock, so other blockers may block the test files and score low even when they block ads. To compare blockers fairly, also run d3ward toolz."
- Status: draft

### tools__test-lab-AT3 (Hedged/neutral)
- Location: `website/tools/test-lab.html:437` (check 1 name)
- Before: "1. Instant Ad Script Blocker"
- Draft: "1. Ad script loads without the page noticing"
- Status: draft

### tools__test-lab-AT4 (Hedged/neutral)
- Location: `website/tools/test-lab.html:539` (check 4 name)
- Before: "4. Clean Page Layout (No Blank Boxes)"
- Draft: "4. Bait ad box looks normal to the page"
- Status: draft

### tools__test-lab-AT5 (Hedged/neutral)
- Location: `website/tools/test-lab.html:566` (check 5 name)
- Before: "5. Hidden Website Tracker Blocker"
- Draft: "5. Anti-adblock fetch checks get a normal reply"
- Status: draft

### tools__test-lab-AT6 (Hedged/neutral)
- Location: `website/tools/test-lab.html:603` (check 7 name)
- Before: "7. YouTube Ad Skipper & Feed Cleaner"
- Draft: "7. Sweepr DeepBlock is active on this page"
- Status: draft

### tools__test-lab-AT7 (Hype adjective)
- Location: `website/tools/test-lab.html:633` (pass headline)
- Before: "100% Protected: All 8 Checks Passed!"
- Draft: "All 8 checks passed. Sites on this test cannot see your blocker."
- Status: draft

### tools__test-lab-AT8 (Hedged/neutral)
- Location: `website/tools/test-lab.html:639` (fail subtext)
- Before: "Install or activate SWEEPR Deepblock Pro to pass all 8 live protection checks."
- Draft: "[n] of 8 checks failed. Running two blockers at once is the most common cause. Sweepr DeepBlock passes all 8 because it hides itself from these checks."
- Status: draft

### tools__test-lab-AT9 (Hedged/neutral)
- Location: `website/tools/test-lab.html:479` (check 2 error detail)
- Before: "Banner ad blocker check did not complete."
- Draft: "The test ad slot did not load, so this check could not run. Reload and try again."
- Status: draft

### tools__test-lab-AT10 (Filler)
- Location: `website/tools/test-lab.html:303` (referral h2)
- Before: "Share Your Live Test Lab Scorecard: Give 14 Days Pro, Get +30 Days Pro"
- Draft: "Share your score. Your friend gets 14 days of Pro, you get 30 more days."
- Status: draft

### tools__test-lab-AT11 (Filler)
- Location: `website/tools/test-lab.html:300` (referral eyebrow)
- Before: "MV3 Challenge • Zero-Email Referral Rewards"
- Draft: "(delete)"
- Status: draft

### tools__test-lab-AT12 (Filler)
- Location: `website/tools/test-lab.html:338` (status microcopy)
- Before: "Generating your anonymous zero-email challenge link..."
- Draft: "Making your share link..."
- Status: draft

### tools__test-lab-AT13 (Filler)
- Location: `website/tools/test-lab.html:723` (button loading state)
- Before: "Minting 14-Day Trial Key..."
- Draft: "Getting your 14-day key..."
- Status: draft

### tools__test-lab-AT14 (Hedged/neutral)
- Location: `website/tools/test-lab.html:355` (SSAI note)
- Before: "Live streams like Twitch and Prime Video stitch ads inside the video stream itself. Filter rules update daily for those streams"
- Draft: "Twitch and Prime Video put ads inside the video stream. This test cannot check those. I push rule fixes between store releases; see the update log."
- Status: draft


## Proof of work to add

- Rebuild the checks so a real blocker can pass: (a) blocking checks that pass when a request to a known ad/tracker URL pattern FAILS (e.g. a same-origin path matching EasyList like /ads/banner.js and a tracker param link), (b) separate anti-detection checks that pass when bait is not detected. Score them as two sub-scores: 'Blocking' and 'Stealth'.

- Add the cookie-banner check the meta description promises: embed a minimal OneTrust-style banner and pass if it is dismissed with Reject and body scroll is restored.

- Publish a results table on the page: uBlock Origin Lite, AdGuard, ABP, Ghostery, Brave Shields, Sweepr DeepBlock run on the same date and Chrome version, with screenshots. Only then may /vs pages cite the score.

- Show the code: link to a public copy of the test script so reviewers can verify what each check does.


## Content and UX writing issues

- **Focus on User Outcomes, Not Features** (Fail): Check names promise outcomes the code does not test: website/tools/test-lab.html:529 passes when the bait box is visible 300x250; website/tools/test-lab.html:552 passes when the tracker probe loads. **Fix:** Rename checks to what they measure (AT3-AT6) and add real blocking checks.

- **Provide Helpful Microcopy at Friction Points** (Fail): Failure details: 'Banner ad blocker check did not complete.', 'Tracker check failed.', 'Detector check failed.' (website/tools/test-lab.html:571). **Fix:** Each fail says what it means and one step to fix (AT9 pattern).

- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): 'Sweepr DeepBlock' and 'SWEEPR Deepblock' mixed in result strings (website/tools/test-lab.html:607). **Fix:** Sweepr DeepBlock everywhere.

- **Eliminate Redundancy** (Needs Work): Score shown 4 times in the first screen: badge, headline, 'x / 100', 'x / 8' (website/tools/test-lab.html:208). **Fix:** Keep one: "6 of 8 checks passed".


## UX law issues

- **Cognitive Bias** (Fail): website/tools/test-lab.html:448: pass requires my extension's DOM flag; server.js:3982 probe returns '/* unblocked_live_probe */' unless DeepStealth swaps it for 'deepstealth ok' (extension/content/deepstealth-main.js:658). **Fix:** Remove extension-identity checks from scoring; see proofOfWork.

- **Visibility of System Status** (Needs Work): Initial state shows '0 / 100' and '0 / 8' in green boxes before any check runs (website/tools/test-lab.html:208); share badge shows score=100 before the test runs (website/tools/test-lab.html:341). **Fix:** Show "Running..." skeletons; set badge src only after results.

- **Error Prevention** (Fail): setTimeout 300ms for IMA (website/tools/test-lab.html:586) and 40ms for GPT (website/tools/test-lab.html:501): slow devices fail checks for timing, not protection. **Fix:** Use 3000ms timeouts and report "timed out" separately from "failed".

- **Choice Overload** (Fail): Referral block has 6 buttons/links (website/tools/test-lab.html:319 to website/tools/test-lab.html:334). **Fix:** Keep 2: "Copy share link" and "Start 7-day free trial".

- **Fogg Behavior Model** (Needs Work): Low-score visitors (highest motivation) get a grey "Start 7-Day Free Trial" link buried in the referral card. **Fix:** On fail, show a btn-go "Fix this: try Sweepr DeepBlock free for 7 days" directly under the score.


## Responsive

- **mobile**: 7 tap targets under 44px, inline links 20px tall (evidence: render/tools__test-lab.json mobile.tapUnder44 = 7; tapSamples "Anti-Adblock Guide 151x20"). **Fix:** Referral buttons and inline links min-height:44px.

- **mobile**: 8 text nodes under 12px (10px status pills) (evidence: render mobile.fontUnder12 = 8). **Fix:** `text-[10px]` pills -> `text-xs`.

- **desktop**: H1 at text-5xl wraps to 2 lines centred with a 3rd-line feel; score card pushed below fold at 768px (evidence: screenshots/tools__test-lab.desktop.fold.jpg). **Fix:** H1 `text-4xl` max; shorter H1 (AT1).


## Privacy and pricing trust

- Referral: friend gets a 14-day trial while every other page says 7 days; +30 days per referral is capped at 180 days (server.js:837) but the cap is not disclosed (evidence: website/tools/test-lab.html:306; server.js:837). **Fix:** Add "Up to 180 bonus days." and explain once that referral trials are 14 days, not the usual 7.

- Device ID stored in localStorage and POSTed to /api/referral/create on every test run, before the user chooses to share (evidence: website/tools/test-lab.html:672; website/tools/test-lab.html:677). **Fix:** Create the referral code only when the user clicks "Copy share link".

- Visitors tagged TestLab_Runners_NoPurchase for retargeting (evidence: website/nav.js:488-499 (retargeting_audience_hit with audience_segment "TestLab_Runners_NoPurchase" and page_path fires on /tools/* for visitors without a licence key)). **Fix:** See /tools fix.


## SaaS lifecycle

- **Expansion/Advocacy**: Share card advertises a score the test rigged, so every share spreads an unfalsifiable claim (evidence: website/tools/test-lab.html:341). **Fix:** Fix the test before promoting sharing.

- **Onboarding**: After install, a user re-running the test is told "Install or activate ... Pro" if one check times out (evidence: website/tools/test-lab.html:639). **Fix:** Fail copy should check the extension flag first: if active, say "Sweepr DeepBlock is on; this check timed out, run again".


## Technical and SEO

- Meta description promises cookie-banner checks; none exist (evidence: website/tools/test-lab.html:15 (SEO-tools__test-lab)). **Fix:** Add the check (proofOfWork) or edit meta (tribunal).

- og:image is the DevTools network screenshot, not a score card (evidence: website/tools/test-lab.html og:image). **Fix:** Use /api/test-lab/share-card.svg rendered to PNG.


## What to delete / cut

- Hidden fake YouTube player #movie_player with 'Skip Ad' button (website/tools/test-lab.html:226): no check reads it; dead DOM.

- 'MV3 Challenge • Zero-Email Referral Rewards' eyebrow (website/tools/test-lab.html:300): jargon.

- Benchmarks, Compare Pro Plans and vs uBlock Origin Lite buttons from the referral card (website/tools/test-lab.html:329): off-task.

- 'Ads & Trackers Stopped' counter (website/tools/test-lab.html:216): counts DeepStealth postMessages, not ads stopped.


## Registry conflicts (to tribunal)

- **CRM-event-test_lab_benchmark_completed**: Keep event name; add blocking_score and stealth_score fields when checks are split. Why: Payload meaning changes.

- **CRM-event-test_lab_referral_shared**: Create referral code on click, not on page load. Why: Event timing unchanged; API call moves.

- **CRM-referral-ref**: Disclose 180-day cap and 14-day referral trial. Why: Funnel copy change.

- **SEO-tools__test-lab**: H1 and meta: describe a detection test, drop "cookie banners" until a cookie check exists. Why: H1/meta promise checks that do not exist.

- **CRM-event-retargeting_audience_hit**: Remove TestLab_Runners_NoPurchase segment. Why: Privacy contradiction.


## Actions

- **P0** Stop citing "8/8" as proof anywhere until the test is fair [website/tools/test-lab.html, website/benchmarks.html, website/vs/*.html, website/tools/index.html] (Pillar A, Cognitive Bias; effort Low, impact High): Remove "8/8" from /benchmarks table and meta, /vs next-step cards, footer link label; add the disclosure lede (AT2) to the test page.

- **P1** Rebuild the checks as Blocking + Stealth sub-scores, add a cookie check [website/tools/test-lab.html, server.js] (Pillar A, Error Prevention; effort High, impact High): See proofOfWork; longer timeouts.

- **P1** Publish a dated multi-blocker results table [website/tools/test-lab.html] (Pillar A, Cognitive Bias; effort Med, impact High): Same Chrome version, same day, screenshots.

- **P2** Cut referral card to two actions; create code on click [website/tools/test-lab.html] (Pillar D, Choice Overload; effort Low, impact Med): As in uxLawIssues/privacyPricing.

## Copy iteration

_Editorial Critic, rounds 1-3 (Phase 3B)._

### tools__test-lab-AT1 (h1, `website/tools/test-lab.html:182`)
- **Before:** Free Adblock Test & Tracker Leak Check (0 to 100 Score)
- **Final:** Free Adblock Test: Can Sites Detect Your Blocker?
- **Iteration note:** R1 restored the protected keyword 'Free Adblock Test' and fixed the fragment h1; R2 approved.

### tools__test-lab-AT2 (hero lede, `website/tools/test-lab.html:185`)
- **Before:** Run 8 live checks on your browser now. Works on Chrome, Edge, Firefox, Safari, Brave, and Opera. See if video ads, trackers, and pop-ups stay blocked.
- **Final:** 8 checks on whether sites can detect your ad blocker. Checks 1 and 7 also look for Sweepr DeepBlock itself, so other blockers cannot score 8. For a neutral test, use d3ward toolz.
- **Iteration note:** R1 replaced the vague 'may block the test files' with the real reason (checks 1 and 7 need Sweepr DeepBlock); R2 approved.

### tools__test-lab-AT3 (check 1 name, `website/tools/test-lab.html:437`)
- **Before:** 1. Instant Ad Script Blocker
- **Final:** 1. Ad script faked, Sweepr DeepBlock on
- **Iteration note:** R1 caught a check name that hid the Sweepr DeepBlock flag requirement; R2 approved.

### tools__test-lab-AT4 (check 4 name, `website/tools/test-lab.html:539`)
- **Before:** 4. Clean Page Layout (No Blank Boxes)
- **Final:** 4. Bait ad box looks normal to the page
- **Iteration note:** R1 approved: replaced the hype name with what check 4 actually measures (bait box geometry).

### tools__test-lab-AT5 (check 5 name, `website/tools/test-lab.html:566`)
- **Before:** 5. Hidden Website Tracker Blocker
- **Final:** 5. Anti-adblock requests get a normal reply
- **Iteration note:** R1 cut 'fetch checks' developer jargon; R2 approved.

### tools__test-lab-AT6 (check 7 name, `website/tools/test-lab.html:603`)
- **Before:** 7. YouTube Ad Skipper & Feed Cleaner
- **Final:** 7. Sweepr DeepBlock is active on this page
- **Iteration note:** R1 approved: renamed check 7 to disclose it only passes with Sweepr DeepBlock active.

### tools__test-lab-AT7 (pass headline, `website/tools/test-lab.html:633`)
- **Before:** 100% Protected: All 8 Checks Passed!
- **Final:** All 8 checks passed. Sweepr DeepBlock is on, and this page could not detect it.
- **Iteration note:** R1 stopped a self-test pass being read as 'sites cannot see your blocker'; R2 approved.

### tools__test-lab-AT8 (fail subtext, `website/tools/test-lab.html:639`)
- **Before:** Install or activate SWEEPR Deepblock Pro to pass all 8 live protection checks.
- **Final:** ${passedTotal} of 8 checks passed. Checks 1 and 7 only pass with Sweepr DeepBlock installed. If other checks fail, run one blocker at a time.
- **Iteration note:** R1 removed 8/8 used as competitive proof and an unsourced statistic; R2 fixed the ambiguous 'others'; R3 approved.

### tools__test-lab-AT9 (check 2 error detail, `website/tools/test-lab.html:479`)
- **Before:** Banner ad blocker check did not complete.
- **Final:** This check could not run: Google's ad scripts did not report as loaded. Sweepr DeepBlock swaps in stand-in scripts; a blocker that just blocks them fails here.
- **Iteration note:** R1 replaced a wrong 'reload' recovery step with the real cause; R2 approved.

### tools__test-lab-AT10 (referral h2, `website/tools/test-lab.html:303`)
- **Before:** Share Your Live Test Lab Scorecard: Give 14 Days Pro, Get +30 Days Pro
- **Final:** Share your score. Your friend gets 14 days of Pro, you get 30 more days.
- **Iteration note:** R1 approved: cut 'Live Test Lab Scorecard' jargon and the Title Case, kept both referral rewards.

### tools__test-lab-AT11 (referral eyebrow, `website/tools/test-lab.html:300`)
- **Before:** MV3 Challenge • Zero-Email Referral Rewards
- **Final:** (delete)
- **Iteration note:** R1 approved: eyebrow deleted as jargon that repeats the h2.

### tools__test-lab-AT12 (status microcopy, `website/tools/test-lab.html:338`)
- **Before:** Generating your anonymous zero-email challenge link...
- **Final:** Making your share link...
- **Iteration note:** R1 approved: cut status text to four plain words.

### tools__test-lab-AT13 (button loading state, `website/tools/test-lab.html:723`)
- **Before:** Minting 14-Day Trial Key...
- **Final:** Getting your 14-day key...
- **Iteration note:** R1 approved: replaced 'Minting' with plain 'Getting'.

### tools__test-lab-AT14 (SSAI note, `website/tools/test-lab.html:355`)
- **Before:** Live streams like Twitch and Prime Video stitch ads inside the video stream itself. Filter rules update daily for those streams
- **Final:** Twitch and Prime Video stitch ads into the video stream, so no browser test, this one included, can check them.
- **Iteration note:** R1 removed the implied claim that rule updates fix Twitch/Prime stream ads; R2 approved.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected privacyPricing[2] -> fix: "Remove /tools/ from the retargeting branch at website/nav.js:488-499 (tribunal CRM-event-retargeting_audience_hit), or add under the test result: 'This site counts visits with first-party analytics. Your test result stays in your browser unless you share it.'"
