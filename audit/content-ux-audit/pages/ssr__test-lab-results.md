# /test-lab/results/:slug: audit

**File:** `server.js`  
**Grade:** F  
**Pillars:** A F, B D, C D, D D, E F

**Why this grade:** The 'verified' scorecard is built entirely from the URL: any slug without 'grade-x' or 'score-n' renders 'Grade A, 100/100', and ?ads=&dns=&fp= set the bars (server.js:3313-3321). It states 'This browser was audited against ... GDPR cookie consent locks, and URL tracker beacons', tests the Test Lab never runs. Nothing in the site links here (the Test Lab shares /test-lab?ref=).

**Summary:** A fabricated certificate generator: delete it or make it render stored results only.

## AI tells and Swap Test failures (round-1 drafts)

### ssr__test-lab-results-AT1 (Em-dash)
- Location: `server.js:3328` (<title>)
- Before: "Browser Protection Score: ${score}/100 (Grade ${grade}) — SWEEPR Deepblock Test Lab"
- Draft: "My adblock test result: ${passed} of 8 checks | Sweepr DeepBlock"
- Status: draft

### ssr__test-lab-results-AT2 (Hedged/neutral)
- Location: `server.js:3329` (meta description)
- Before: "Verified browser protection diagnostic score: ${score}/100 (Grade ${grade}). Test your own browser against ad scripts, cookie walls, and tracking beacons in 10 seconds."
- Draft: "Someone ran the Sweepr DeepBlock adblock test and passed ${passed} of 8 checks. Run it on your browser."
- Status: draft

### ssr__test-lab-results-AT3 (Hedged/neutral)
- Location: `server.js:3334` (og:description)
- Before: "Can your browser pass the 8-vector MV3 ad, tracker, cookie wall, and fingerprint diagnostic? Run the free 10-second test."
- Draft: "Run the same 8 checks on your browser. It takes a few seconds."
- Status: draft

### ssr__test-lab-results-AT4 (Hedged/neutral)
- Location: `server.js:3351` (body)
- Before: "This browser was audited against live MV3 ad-injection vectors, GDPR cookie consent locks, and URL tracker beacons."
- Draft: "Result from the Sweepr DeepBlock adblock test on ${date}. Checks: ad detection, bait boxes, anti-adblock walls."
- Status: draft

### ssr__test-lab-results-AT5 (Swap Test fail, Swap Test fail)
- Location: `server.js:3359` (bar labels)
- Before: "Cookie Banner Auto-Rejector / URL Tracker Parameter Stripper (driven by ?dns= and ?fp=)"
- Draft: "(Delete bars for checks the test does not run.)"
- Status: draft

### ssr__test-lab-results-AT6 (Filler)
- Location: `server.js:3343` (eyebrow)
- Before: "SWEEPR Deepblock 2026 MV3 Scorecard"
- Draft: "Adblock test result"
- Status: draft


## Proof of work to add

- Store each run server-side (score, per-check pass/fail, browser UA family, timestamp) under a random id when the user clicks Share, and render /test-lab/results/<id> from that record only; 404 for unknown ids. That turns the page from a claim into a record.

- Show the per-check list (8 rows with pass/fail) and the date, not three invented percentage bars.


## Content and UX writing issues

- **Front-Load Information** (Needs Work): server.js:3344-3350. **Fix:** Lead with "6 of 8 checks passed on 4 Dec 2026", not a letter grade with no defined scale.

- **Keep Voice Consistent, Adapt Tone to Context** (Fail): server.js:3340 body class bg-slate-950 dark page. **Fix:** Use the site's light layout, nav and footer so it reads as the same product.


## UX law issues

- **Cognitive Bias** (Fail): server.js:3314-3321: grade defaults to A and score to 100 when the slug has no grade/score; vectors default to score. **Fix:** Render only stored results; unknown id -> 404.

- **Jakob's Law** (Needs Work): server.js:3340-3377: no site nav, no footer, no way home except two buttons. **Fix:** Wrap in the standard site shell.

- **Information Scent** (Fail): Bars named "Cookie Banner Auto-Rejector" and "URL Tracker Parameter Stripper" have no matching Test Lab check (website/tools/test-lab.html checks 1-8). **Fix:** Bars mirror the real checks.


## Responsive

- **mobile**: Card renders fine (no overflow) but 7 text nodes under 14px (bar labels text-xs) (evidence: render/ssr__test-lab-results.json mobile.fontUnder14 = 7). **Fix:** Bar labels `text-sm`.


## Privacy and pricing trust

- "Verified" and "audited" language on a page any visitor can mint with any score (evidence: server.js:3329, 3351; screenshot ssr__test-lab-results.desktop.fold.jpg shows 75/100 B from URL only). **Fix:** Remove "verified"/"audited" or back with stored records.


## SaaS lifecycle

- **Expansion/Advocacy**: Orphan route: Test Lab shares /test-lab?ref= (website/tools/test-lab.html challengeUrl), so this scorecard is reachable only by hand-built URLs (evidence: grep: no website/ link to /test-lab/results/). **Fix:** Either wire Share to a stored-result URL here, or delete the route.


## Technical and SEO

- lang="en" not en-GB; og:image is the generic /og-image.png (evidence: server.js:3324, 3336). **Fix:** en-GB; render a per-result PNG or reuse /api/test-lab/share-card.svg converted to PNG.

- noindex + canonical to /tools/test-lab is correct; keep (evidence: server.js:3330-3331). **Fix:** No change.


## What to delete / cut

- The default branch that renders "Grade A, 100/100" for any unrecognised slug (server.js:3314-3318): fabricates a perfect result.

- The ?ads, ?dns, ?fp query overrides (server.js:3319-3321): let anyone set the bars.

- If stored results are not built within a sprint, delete the whole /test-lab/results/:slug handler (server.js:3312-3379).


## Registry conflicts (to tribunal)

- **CRM-event-test_lab_referral_shared**: Share action would point to /test-lab/results/<id> (stored) instead of /test-lab?ref=; keep ?ref= on the CTA. Why: Funnel URL and referral attribution touch.

- **CRM-referral-ref**: Carry ?ref=<code> on the "Run your own free test" button. Why: Keep attribution when results pages are shared.


## Actions

- **P0** Kill the fabricated defaults [server.js] (Pillar A, Cognitive Bias; effort Low, impact High): Return 404 when slug lacks a stored record (or at minimum lacks score-n); remove ?ads/?dns/?fp; remove "verified"/"audited" copy.

- **P1** Stored, shareable results [server.js, website/tools/test-lab.html] (Pillar E, Peak-End Rule; effort Med, impact Med): Persist run on Share; render per-check list with date; site shell.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### ssr__test-lab-results-AT1 (<title>, `server.js:3328`)
- **Before:** Browser Protection Score: ${score}/100 (Grade ${grade}) — SWEEPR Deepblock Test Lab
- **Final:** My adblock test result: ${passed} of 8 checks | Sweepr DeepBlock
- **Iteration note:** R1 caught an undefined ${passed}; R2 approved once the builder adds the derived variable (noted in rounds).

### ssr__test-lab-results-AT2 (meta description, `server.js:3329`)
- **Before:** Verified browser protection diagnostic score: ${score}/100 (Grade ${grade}). Test your own browser against ad scripts, cookie walls, and tracking beacons in 10 seconds.
- **Final:** A shared Sweepr DeepBlock adblock test result: ${passed} of 8 checks. Run the test on your own browser.
- **Iteration note:** R1 reframed an unverifiable URL score as 'shared', not proven; R2 approved.

### ssr__test-lab-results-AT3 (og:description, `server.js:3334`)
- **Before:** Can your browser pass the 8-vector MV3 ad, tracker, cookie wall, and fingerprint diagnostic? Run the free 10-second test.
- **Final:** Run the same 8 checks on your browser. It takes a few seconds.
- **Iteration note:** R1 approved: cut '8-vector MV3' jargon and the unchecked 'fingerprint' claim.

### ssr__test-lab-results-AT4 (body, `server.js:3351`)
- **Before:** This browser was audited against live MV3 ad-injection vectors, GDPR cookie consent locks, and URL tracker beacons.
- **Final:** Shared result from the Sweepr DeepBlock adblock test. Its 8 checks cover ad-script detection, bait ad boxes and anti-adblock walls. Two of them need Sweepr DeepBlock installed.
- **Iteration note:** R1 removed an undefined ${date} and added the two-checks disclosure; R2 approved.

### ssr__test-lab-results-AT5 (bar labels, `server.js:3359`)
- **Before:** Cookie Banner Auto-Rejector / URL Tracker Parameter Stripper (driven by ?dns= and ?fp=)
- **Final:** (Delete bars for checks the test does not run.)
- **Iteration note:** R1 approved: bars for checks the test never runs deleted.

### ssr__test-lab-results-AT6 (eyebrow, `server.js:3343`)
- **Before:** SWEEPR Deepblock 2026 MV3 Scorecard
- **Final:** Adblock test result
- **Iteration note:** R1 approved: cut jargon eyebrow to three plain words.
