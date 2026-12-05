# /reddit audit

- URL: `/reddit`
- File: `website/reddit.html`
- Grade: **C**
- Pillars: A C | B B | C C | D C | E C

**Grade rationale:** The best answer on the site is here: 'Is it free forever? No.' followed by a pointer to uBlock Origin Lite (reddit.html:172). But the page labels itself honest three times (165-167) without showing anything. The 'Lessons from Reddit' section (188-200) cites no Reddit thread, and the privacy answer (180) leaves out the site's GA4.

**Summary:** It reads as calm rather than defensive in the Q&A, but the frame ('Honest', 'zero marketing spin', 'Tier 1-3') is marketing. Let the answers carry it, link real threads, and add the questions Reddit actually asks about permissions and telemetry.

## AI tells and Swap Test failures
### reddit-AT1 (Hedged/neutral)
- Location: `website/reddit.html:165` (badge)
- Before: "Straight Answers from Benjamin Cook · Updated 3 Dec 2026"
- Draft (round 1): "Answers by Benjamin Cook, who builds Sweepr DeepBlock. Last edited 3 Dec 2026."
- Status: draft

### reddit-AT2 (Filler)
- Location: `website/reddit.html:166` (h1)
- Before: "Honest Q&A for Reddit & Power Users"
- Draft (round 1): "Sweepr DeepBlock questions from Reddit, answered by the developer"
- Status: draft

### reddit-AT3 (Filler)
- Location: `website/reddit.html:167` (lede)
- Before: "Power users ask sharp questions about Manifest V3 blockers. Here are direct answers with zero marketing spin."
- Draft (round 1): "These are the questions people ask me on Reddit about Sweepr DeepBlock. If yours is missing, email support@sweeprdeepblock.com and I will add it."
- Status: draft

### reddit-AT4 (Feature-not-outcome)
- Location: `website/reddit.html:176` (uBO Lite answer)
- Before: "Sweepr DeepBlock Pro adds 100 daily live rules, automatic cookie Reject All clicking with scroll unlock, idle tab RAM sleeping, and direct email support from me."
- Draft (round 1): "Pay if you want these 4 things uBO Lite does not do: it clicks Reject All on 160 cookie pop-up tools and unlocks the page, it puts tabs to sleep after 10 idle minutes, I can push up to 100 rule fixes without a store update, and you email me, not a ticket bot."
- Status: draft

### reddit-AT5 (Hedged/neutral)
- Location: `website/reddit.html:180` (privacy answer)
- Before: "No. The extension blocks ads inside your browser without sending visited URLs. My site runs zero Meta, Reddit, or Bing ad pixels."
- Draft (round 1): "No browsing logs. Filtering runs on your device and the extension never sends me the pages you visit. It does send a few setup events (install, trial start) with a random device ID. My website uses Google Analytics 4 through my own domain. There are no Meta, Reddit or Bing ad pixels."
- Status: draft

### reddit-AT6 (Hedged/neutral)
- Location: `website/reddit.html:184` (Year 2 answer)
- Before: "Your £29.99/yr plan renews at £29.99/yr flat. You can cancel in 1 click inside /login anytime."
- Draft (round 1): "The yearly plan renews at £29.99. The 6-month plan renews at £19.99. The monthly plan is £1.99 for month one, then £4.99 every month. Cancel any of them in 1 click at /login."
- Status: draft

### reddit-AT7 (Swap Test fail, Swap Test fail)
- Location: `website/reddit.html:188` (section h2)
- Before: "Lessons from Reddit: 3 Things Users Wanted Fixed"
- Draft (round 1): "3 Reddit complaints I changed the product for"
- Status: draft

### reddit-AT8 (Filler)
- Location: `website/reddit.html:191` (h3)
- Before: "Tier 1: Stop Surprise Year-2 Renewal Hikes"
- Draft (round 1): "Renewals that jump in year 2"
- Status: draft

### reddit-AT9 (Hedged/neutral)
- Location: `website/reddit.html:194` (renewal body)
- Before: "Reddit users hate £1.99 blockers that renew near $100 in Year 2. I keep annual renewal flat at £29.99/yr with 1-click cancel in /login."
- Draft (round 1): "A common complaint is a blocker that costs little in year 1 and much more in year 2. [Link the thread.] My yearly plan renews at the same £29.99."
- Status: draft

### reddit-AT10 (Filler)
- Location: `website/reddit.html:195-196` (cookie lesson)
- Before: "Tier 2: Fix Frozen Pages After Hiding Cookie Pop-Ups / ... shows how Sweepr clicks Reject All across 160 CMPs and frees scroll."
- Draft (round 1): "Pages that freeze after a cookie pop-up is hidden / Hiding a banner with CSS often leaves the page unable to scroll. Sweepr DeepBlock clicks Reject All on 160 named consent tools, then turns scrolling back on. [Link the thread.]"
- Status: draft

### reddit-AT11 (Filler)
- Location: `website/reddit.html:199` (h3)
- Before: "Tier 3: Prove It Works With Real Numbers"
- Draft (round 1): "Show it working, not just claims"
- Status: draft

## Proof of work to add
- Link every 'Lesson' (reddit.html:190-200) to the actual Reddit thread or comment it came from. If no thread exists, delete that lesson.
- Add a Q&A on permissions: show the Chrome install prompt text ('Read and change all your data on all websites') and explain, line by line, why each permission in extension/manifest.json is needed.
- Add a Q&A on telemetry that lists the exact event names in ALLOWED_TELEMETRY_EVENTS (extension/background.js) and the fields sent.
- Add a link to the developer's own Reddit profile, if one exists, so readers can check the answers against his public history.

## Content and UX writing issues
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Needs Work | **evidence:** website/reddit.html:166-167 'Honest', 'zero marketing spin' sit next to the plain, calm tone of 172 | **fix:** Remove the self-labels (AT1-AT3). The tone of 172 already does the job.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/reddit.html:191, 195, 199 'Tier 1/2/3' are not tiers of anything; 196 '160 CMPs' is jargon | **fix:** Use plain complaint headings (AT8, AT10, AT11) and say 'consent tools (CMPs)' once.
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Needs Work | **evidence:** website/reddit.html:184 covers only the annual renewal | **fix:** Use the AT6 draft.
- **principle:** Focus on User Outcomes, Not Features | **status:** Needs Work | **evidence:** website/reddit.html:176 lists features with no reason to pay | **fix:** Use the AT4 draft.

## UX law issues
- **law:** Cognitive Bias | **status:** Needs Work | **evidence:** website/reddit.html:194 compares '£1.99' to an unsourced 'near $100', mixing currencies | **fix:** Link the source and use one currency (AT9).
- **law:** Information Scent | **status:** Needs Work | **evidence:** website/reddit.html:188 'Lessons from Reddit' promises Reddit evidence and links none | **fix:** Link the threads, or retitle it as 'Complaints I designed around'.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/reddit.json desktop tapUnder24=6: inline links 20px tall ('cookie guide 97x20', '/login 42x20') | **fix:** main p a { padding-block:10px; display:inline-block } or move each link onto its own line as a 48px row.

## Responsive
- **viewport:** desktop | **issue:** 5 lines over 90 characters | **evidence:** render/reddit.json desktop longLinesOver90ch=5, maxLineCh=91 | **fix:** main .glass-card p { max-width:68ch }
- **viewport:** mobile | **issue:** 6 stacked cards make a 2,861px page with no install or support action | **evidence:** render/reddit.json mobile docHeightPx=2861, aboveFoldCtas ['🇬🇧 EN','Login'] | **fix:** End the page with one row: 'Try it free for 7 days' (/download?install=1) and 'Ask me a question' (mailto).

## Privacy and pricing
- **issue:** The privacy answer leaves out GA4 on the site | **evidence:** website/reddit.html:180 vs nav.js:50-60 (GA4 via /metrics) | **fix:** Use the AT5 draft.
- **issue:** '100 daily live rules' is not a canonical fact | **evidence:** website/reddit.html:176; canonical: 100 OTA dynamic rules | **fix:** Remove 'daily' unless the delta job really ships every day (AT4).
- **issue:** Day-8 behaviour conflicts with locale hubs | **evidence:** website/reddit.html:172 says 'blocking and Pro tools pause'; de/index.html:159 says 'Kostenlos installieren' | **fix:** Confirm what happens on day 8 in extension/background.js revokeProState and use the same sentence everywhere.

## SaaS lifecycle
- **stage:** Discovery | **issue:** There is no way to ask a follow-up, which is the point of a Reddit-facing page | **evidence:** website/reddit.html:167 | **fix:** AT3 draft adds the support email.

## Technical SEO
- **issue:** Orphan held page | **evidence:** grep: 0 files link href="/reddit" | **fix:** Keep it held. After the gate, link it from /vs/ublock-origin-lite and the support page.
- **issue:** Clickbait title tag | **evidence:** website/reddit.html:7 '[Just Updated]' | **fix:** 'Sweepr DeepBlock on Reddit: Developer Answers'
- **issue:** Q&A has no question markup | **evidence:** reddit.html:170-185 uses div cards with h2 questions | **fix:** Use <details><summary> or keep the h2s but add id anchors (#free-forever) so Reddit replies can deep-link.

## What to delete / cut
- reddit.html:165 badge 'Straight Answers': self-praise. Keep the name and the date.
- 'with zero marketing spin' (reddit.html:167): saying it is spin-free reads as spin.
- 'Tier 1/2/3' prefixes in reddit.html:191, 195 and 199.

## Registry conflicts (to tribunal)
- **registryId:** CL-P1-4 | **proposedChange:** Rewrite the reddit body copy (165-200) | **why:** The reddit copy was rewritten under CL-P1-4.
- **registryId:** CL-P1-5 | **proposedChange:** Change the title and h1 of the held page /reddit | **why:** Built and held under CL-P1-5.

## Actions
- **P0** Disclose GA4 and the funnel telemetry in the privacy answer (Pillar E, Cognitive Bias, effort Low, impact High). Files: website/reddit.html. Fix: Replace reddit.html:180 with the AT5 draft.
- **P1** Link each Reddit 'lesson' to its source thread, or delete it (Pillar A, Information Scent, effort Low, impact High). Files: website/reddit.html. Fix: Add hrefs in 194, 196 and 200. Delete any lesson without a source.
- **P1** Add permissions and telemetry Q&As (Pillar A, Provide Helpful Microcopy at Friction Points, effort Med, impact High). Files: website/reddit.html. Fix: Two new cards after 185, sourced from extension/manifest.json and background.js.
- **P2** Strip the self-labels and the Tier prefixes (Pillar B, Keep Voice Consistent, Adapt Tone to Context, effort Low, impact Med). Files: website/reddit.html. Fix: Apply AT1-AT3, AT8 and AT11.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **reddit-AT1**: "Straight Answers from Benjamin Cook · Updated 3 Dec 2026" -> "By Benjamin Cook, the developer · Edited 3 Dec 2026". _R1 cut a two-sentence badge; R2 fits the badge with byline and date._
- **reddit-AT2**: "Honest Q&A for Reddit & Power Users" -> "Sweepr DeepBlock questions from Reddit, answered by the developer". _R1 approved: dropped the self-label 'Honest' and named the source (Reddit) and the answerer (the developer)._
- **reddit-AT3**: "Power users ask sharp questions about Manifest V3 blockers. Here are direct answers with zero marketing spin." -> "These are the questions people ask me on Reddit about Sweepr DeepBlock. If yours is missing, email support@sweeprdeepblock.com and I will add it.". _R1 approved: cut the 'zero marketing spin' claim and added a way to get a missing question answered._
- **reddit-AT4**: "Sweepr DeepBlock Pro adds 100 daily live rules, automatic cookie Reject All clicking with scroll unlock, idle tab RAM sleeping, and direct email support from me." -> "What Pro adds that uBO Lite does not: / Clicks Reject All on 160 cookie tools and unlocks the page / Sleeps tabs after 10 idle minutes / I can push up to 100 rule fixes without a store update / You can email me directly". _R1 caught a false 'ticket bot' contrast and a 50-word sentence; R2 is a 4-item list of verified differences._
- **reddit-AT5**: "No. The extension blocks ads inside your browser without sending visited URLs. My site runs zero Meta, Reddit, or Bing ad pixels." -> "No browsing logs. Filtering runs on your device, and the extension never sends me the pages you visit. It does send a few usage events (install, first block, block milestones and a weekly check-in) with a random device ID and no page addresses. My website uses Google Analytics 4 through my own domain. GA4 also sorts visitors into groups, such as people who left the order page. There are no Meta, Reddit or Bing ad pixels.". _R1 caught the invented 'trial start' event and GA4 audiences; R2 lists real events and discloses the grouping._
- **reddit-AT6**: "Your £29.99/yr plan renews at £29.99/yr flat. You can cancel in 1 click inside /login anytime." -> "The yearly plan renews at £29.99. The 6-month plan renews at £19.99. The monthly plan is £1.99 for month one, then £4.99 every month. Cancel any of them in 1 click at /login.". _R1 approved: covered all three plans instead of only the yearly one, so monthly buyers see the £4.99._
- **reddit-AT7**: "Lessons from Reddit: 3 Things Users Wanted Fixed" -> "3 Reddit complaints and what I do about them". _R1 removed an unproven 'I changed the product' causal claim; R2 is factual._
- **reddit-AT8**: "Tier 1: Stop Surprise Year-2 Renewal Hikes" -> "Renewals that jump in year 2". _R1 approved: removed the 'Tier 1' label and the hype verb 'Stop'._
- **reddit-AT9**: "Reddit users hate £1.99 blockers that renew near $100 in Year 2. I keep annual renewal flat at £29.99/yr with 1-click cancel in /login." -> "Some blockers cost little in year 1 and much more in year 2. My yearly plan renews at the same £29.99.". _R1 removed a placeholder and a hedge; R2 front-loads the complaint and the £29.99 renewal._
- **reddit-AT10**: "Tier 2: Fix Frozen Pages After Hiding Cookie Pop-Ups / ... shows how Sweepr clicks Reject All across 160 CMPs and frees scroll." -> "Pages that freeze after a cookie pop-up is hidden / Hiding a banner with CSS often leaves the page unable to scroll. Sweepr DeepBlock clicks Reject All on 160 named consent tools, then turns scrolling back on.". _R1 removed the thread placeholder; R2 ships the mechanism (Reject All on 160 tools, scroll back on)._
- **reddit-AT11**: "Tier 3: Prove It Works With Real Numbers" -> "Check it yourself with numbers". _R1 caught a 'not just X' construction; R2 is a plain imperative._
