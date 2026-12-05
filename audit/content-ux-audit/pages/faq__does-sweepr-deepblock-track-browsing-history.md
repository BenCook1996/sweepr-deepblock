# /faq/does-sweepr-deepblock-track-browsing-history (website/faq/does-sweepr-deepblock-track-browsing-history.html)

**Grade: F**  
Pillars: A D, B D, C C, D D, E F

**Rationale:** On a privacy product, the privacy answer is contradicted by the code: "stores zero web history" is false (background.js:2576-2611 keeps up to 5 snapshots of 30 tab titles and URLs in chrome.storage.local, and trial installs default cloudTabSyncEnabled:true at background.js:993, copying them to chrome.storage.sync at background.js:2500-2517), and "only checks your key status" is false (persistent device_id telemetry at background.js:660-690, paywall A/B call at background.js:2827). It also answers about the website's ad pixels while omitting the GA4 tag nav.js:51-60 routes through /metrics specifically to get past tracker blockers.

**Summary:** The headline "No" is broadly right (no URLs reach the Sweepr server) but the supporting claims are false or incomplete. Replace absolutes with a precise list of what leaves the browser.

## AI tells and copy rewrites
### faq__does-sweepr-deepblock-track-browsing-history-AT1 (Hedged/neutral) [status: final]
- Location: `website/faq/does-sweepr-deepblock-track-browsing-history.html:137` (lede (answer sentence))
- Before: "No. Sweepr DeepBlock stores zero web history, and I run zero Meta, Reddit, or Bing ad pixels on this site."
- Draft: "No. I never see the pages you visit. Ad, tracker and cookie filtering runs inside your browser, and the extension never sends a web address to my server."
- Round 1: verdict approved. Critic: Pass: literally true: telemetry strips url/domain/hostname keys (background.js:671, server.js:7883), and no other extension fetch sends a URL. 'to my server' is the right scope; AT2 covers Chrome Sync.
- Final: "No. I never see the pages you visit. Ad, tracker and cookie filtering runs inside your browser, and the extension never sends a web address to my server."
- Iteration note: R1 approved after checking every extension fetch for URL fields.

### faq__does-sweepr-deepblock-track-browsing-history-AT2 (Hedged/neutral) [status: revise]
- Location: `website/faq/does-sweepr-deepblock-track-browsing-history.html:143` (body paragraph 2)
- Before: "When you enter a Pro key, the app only checks your key status and saves it offline for 7 days. It never sends visited links."
- Draft: "Three things do leave your browser. Your key and a random device ID go to my server to check your plan. Six install-health pings send your browser, OS and language, never a web address. If Chrome Sync is on, Tab & RAM Tamer copies your last 15 tab titles and links to your Google account so you can restore them. Turn that off in the popup under Sync Saved Tab Sessions."
- Round 1: verdict rejected. Critic: C6 accuracy, three fixes. 1) It is four things, not three: the Chrome identity check sends a Google sign-in token and your install ID to my licence server on install and at browser start when Pro is off (background.js:2172, 2240, 1460-1472). 2) 'last 15 tab titles and links' is wrong: it is up to 2 saved sessions, 15 tabs each (background.js:2509-2514). 3) 'If Chrome Sync is on' hides that the trial switches this on by default (background.js:993). Also call the ID 'an install ID that stays the same until you uninstall' and say the pings include a country guess from your time zone.
  - Revised: "Four things leave your browser. First, your key and an install ID that stays the same until you uninstall go to my server to check your plan. Second, when Pro is off, a Google sign-in token and that install ID go to my licence server on install and when your browser starts. Third, six install-health pings send your browser, OS, language, a country guess from your time zone and the install ID. They do not include the pages you visit. Fourth, the trial turns on Sync Saved Tab Sessions, which copies up to 2 saved sessions of 15 tab titles and links each to your Google account through Chrome Sync. Turn it off in the popup under Sync Saved Tab Sessions."

### faq__does-sweepr-deepblock-track-browsing-history-AT3 (Hedged/neutral) [status: revise]
- Location: `website/faq/does-sweepr-deepblock-track-browsing-history.html:146-147` (Key Facts bullets 1-2)
- Before: "100% local filtering inside your browser. / Zero Meta, Reddit, Bing, or OpenAI ad pixels on site."
- Draft: "This website counts visits with Google Analytics 4, sent through my own domain. It sets no ad cookies and runs no Meta, Reddit, Bing or OpenAI pixels. Full list in my privacy policy."
- Round 1: verdict rejected. Critic: C6 literal truth: 'It sets no ad cookies' must go. GA4 sets first-party _ga cookies and my server forwards your IP to Google as _uip (server.js:8319, 8389); nav.js:496 tags visits with a retargeting_audience_hit event. Write: 'This website counts visits with Google Analytics 4, sent through my own domain. It sets first-party _ga cookies and passes your IP address to Google. It runs no Meta, Reddit, Bing or OpenAI pixels. Full list in my privacy policy.'
  - Revised: "This website counts visits with Google Analytics 4, sent through my own domain. It sets first-party _ga cookies and passes your IP address to Google. It runs no Meta, Reddit, Bing or OpenAI pixels. Full list in my privacy policy."

### faq__does-sweepr-deepblock-track-browsing-history-AT4 (Filler) [status: final]
- Location: `website/faq/does-sweepr-deepblock-track-browsing-history.html:148` (Key Facts bullet 3)
- Before: "Built and supported by Benjamin Cook in London."
- Draft: "Delete. "London" appears nowhere else on the site or in the terms, and it does not answer the question."
- Round 1: verdict approved. Critic: Pass: delete. Verified 'London' appears only on this page in website/.
- Final: "Delete. "London" appears nowhere else on the site or in the terms, and it does not answer the question."
- Iteration note: R1 approved deletion after confirming the claim appears nowhere else.

### faq__does-sweepr-deepblock-track-browsing-history-AT5 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-track-browsing-history.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "What leaves your browser, exactly"
- Round 1: verdict approved. Critic: Pass: specific heading.
- Final: "What leaves your browser, exactly"
- Iteration note: R1 approved: generic heading replaced.

### faq__does-sweepr-deepblock-track-browsing-history-AT6 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-track-browsing-history.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance (heading) + list"
- Draft: "Delete the heading; replace the list with the "What leaves your browser" table in proofOfWork."
- Round 1: verdict approved. Critic: Pass: structural; a table of what leaves the browser is the right proof artifact.
- Final: "Delete the heading; replace the list with the "What leaves your browser" table in proofOfWork."
- Iteration note: R1 approved replacing a vague list with the data table.

### faq__does-sweepr-deepblock-track-browsing-history-AT7 (Swap Test fail, Swap Test fail) [status: revise]
- Location: `website/faq/does-sweepr-deepblock-track-browsing-history.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Check it yourself / Open DevTools on any page with Sweepr DeepBlock on and watch the Network tab. Or read the full privacy policy."
- Round 1: verdict rejected. Critic: C6 misleading: a page's DevTools Network tab does not show extension traffic. Extension requests come from the service worker, so the reader would see nothing either way. Write: 'Check it yourself / Open chrome://extensions, turn on Developer mode, click service worker under Sweepr DeepBlock and watch the Network tab. Or read the full privacy policy.'
  - Revised: "Check it yourself / Open chrome://extensions, turn on Developer mode, click service worker under Sweepr DeepBlock and watch the Network tab. Or read the full privacy policy."

## Proof of work to add
- A 4-row "What leaves your browser" table: /api/telemetry (6 events, fields event_name, browser, os, locale, country_hint, device_id, app_version; background.js:585-592, 660-690), licence check (key + device_id; background.js:1600), /api/ab/paywall (device_id; background.js:2827), OTA rules download every 12 hours (no user data; background.js:203, 2225). Each row: what, when, why, how to turn off.
- A real DevTools Network screenshot from a 5-minute browsing session filtered to sweeprdeepblock.com, showing the only requests made (the og:image devtools-network-blocked-real.png is a different capture and should not be reused as proof).

## Content / UX writing issues
- **Front-Load Information** (Fail): website/faq/does-sweepr-deepblock-track-browsing-history.html:137 first sentence makes an absolute claim ('stores zero web history') that background.js:2576-2611 contradicts, then switches subject to the website's pixels. Fix: AT1 draft: answer only the extension question in sentence 1, precisely.
- **Provide Helpful Microcopy at Friction Points** (Fail): website/faq/does-sweepr-deepblock-track-browsing-history.html:143 'only checks your key status' omits telemetry with a persistent device_id (background.js:668,686) and default-on tab sync (background.js:993). Fix: AT2 draft listing the 3 outbound flows and the off switch (popup.html:1088 'Sync Saved Tab Sessions').
- **Eliminate Redundancy** (Needs Work): website/faq/does-sweepr-deepblock-track-browsing-history.html:144-148 'Key Facts at a Glance' bullets restate website/faq/does-sweepr-deepblock-track-browsing-history.html:137-143; JSON-LD at website/faq/does-sweepr-deepblock-track-browsing-history.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/does-sweepr-deepblock-track-browsing-history.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/does-sweepr-deepblock-track-browsing-history.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/does-sweepr-deepblock-track-browsing-history.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__does-sweepr-deepblock-track-browsing-history.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/does-sweepr-deepblock-track-browsing-history.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/does-sweepr-deepblock-track-browsing-history.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).
- **Cognitive Bias** (Fail): website/faq/does-sweepr-deepblock-track-browsing-history.html:147 'Zero ... ad pixels on site' frames the site as tracker-free while nav.js:51 comments that GA4 is proxied to work 'even in Brave ... strict tracker-blocking browsers' and nav.js:496 fires 'retargeting_audience_hit'. Fix: Disclose GA4 by name (AT3) and stop routing analytics around the visitor's blocker, or honour Global Privacy Control before loading /metrics/js.

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__does-sweepr-deepblock-track-browsing-history.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__does-sweepr-deepblock-track-browsing-history.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- 'Stores zero web history' is false for the extension (extension/background.js:2576-2611 (cloudTabSessions, 5 x 30 titles+URLs, local), :993 (trial default cloudTabSyncEnabled:true), :2500-2517 (2 x 15 copied to chrome.storage.sync)). Fix: Make tab sync opt-in (set cloudTabSyncEnabled:false at background.js:993 and welcome.js:63,115,631) and disclose local tab snapshots on this page and in website/privacy.html:183.
- Privacy policy says pings contain no 'personal IDs' while each ping carries a persistent random device_id (website/privacy.html:203 vs extension/background.js:668,686). Fix: privacy.html:203: 'Each ping carries a random device ID made on install. It is not linked to your email unless you activate a Pro key.' (Verify the linkage claim against server.js before publishing.)
- Site analytics are built to bypass visitors' tracker blockers, and an event is named for retargeting audiences, on a site that sells tracker blocking (website/nav.js:51-60 comment and /metrics transport_url; website/nav.js:486-499 retargeting_audience_hit). Fix: Respect navigator.globalPrivacyControl and an explicit opt-out before loading /metrics/js; rename the event to a neutral segment label (registry CRM-event-retargeting_audience_hit, CRM-ga4-firstparty).
- 'Built ... in London' is an unverified location claim (website/faq/does-sweepr-deepblock-track-browsing-history.html:148; 'London' appears in 1 HTML file site-wide). Fix: Delete the bullet.

## SaaS lifecycle
- **Discovery**: A privacy-minded evaluator who checks DevTools will see telemetry the page says does not exist, which ends the evaluation (extension/background.js:679 POST /api/telemetry). Fix: Publish the outbound-data table (proofOfWork) and link it from /privacy and this answer.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/does-sweepr-deepblock-track-browsing-history.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/does-sweepr-deepblock-track-browsing-history.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/does-sweepr-deepblock-track-browsing-history.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'

## What to delete / cut
- website/faq/does-sweepr-deepblock-track-browsing-history.html:148 'Built and supported by Benjamin Cook in London.' (unverified, off-topic).
- website/faq/does-sweepr-deepblock-track-browsing-history.html:157-162 six secondary buttons (Test Lab, Benchmarks, vs pages, RAM calculator) unrelated to privacy.
- website/faq/does-sweepr-deepblock-track-browsing-history.html:137 clause 'and I run zero Meta, Reddit, or Bing ad pixels on this site' (answers a different question; move to the list with GA4 disclosed).

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/does-sweepr-deepblock-track-browsing-history.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/does-sweepr-deepblock-track-browsing-history.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **SEO-privacy**: Edit website/privacy.html:183 and :203 to disclose local tab snapshots, opt-in sync and the device_id in pings. Why: Current body copy is contradicted by the extension code.
- **CRM-ga4-firstparty**: Honour Global Privacy Control / opt-out before loading the first-party GA4 tag. Why: Routing analytics around blockers contradicts the product's privacy claim.
- **CRM-event-retargeting_audience_hit**: Rename event to a neutral name (e.g. audience_segment_seen) or drop it. Why: A 'retargeting' event on a site claiming zero ad tracking is an irony risk if a reviewer reads nav.js.
- **CL-P2**: Rewrite meta description at website/faq/does-sweepr-deepblock-track-browsing-history.html:15. Why: Current meta repeats the absolute claim; new: 'No. Filtering runs in your browser and no web address reaches my server. Here is the full list of what does leave it.'

## Actions
- **P0** Remove the false absolutes and list what leaves the browser (files: website/faq/does-sweepr-deepblock-track-browsing-history.html, website/faq/index.html; pillar E; Front-Load Information; effort Low, impact High): Apply AT1-AT4 here and to the hub card at website/faq/index.html:183.
- **P0** Make tab-session sync opt-in (files: extension/background.js, extension/welcome.js; pillar E; Error Prevention; effort Low, impact High): Set cloudTabSyncEnabled:false in trial defaults (background.js:993) and welcome.js:63,115,631; keep the popup toggle (popup.html:1088).
- **P1** Fix privacy policy contradictions (files: website/privacy.html; pillar E; Cognitive Bias; effort Low, impact High): privacy.html:183 and :203 as in privacyPricing. Tribunal: SEO-privacy.
- **P1** Publish the outbound-data table (files: website/faq/does-sweepr-deepblock-track-browsing-history.html, website/privacy.html; pillar A; Chunking; effort Med, impact High): 4-row table built from background.js:585-690, 1600, 2827, 203 as described in proofOfWork.
- **P1** Respect GPC before loading analytics (files: website/nav.js; pillar E; Cognitive Bias; effort Med, impact Med): Wrap the gtag config and /metrics/js loader at nav.js:51-70 in if (!navigator.globalPrivacyControl). Tribunal: CRM-ga4-firstparty.
- **P2** Remove FAQPage JSON-LD (files: website/faq/does-sweepr-deepblock-track-browsing-history.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/does-sweepr-deepblock-track-browsing-history.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/does-sweepr-deepblock-track-browsing-history.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/does-sweepr-deepblock-track-browsing-history.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/does-sweepr-deepblock-track-browsing-history.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/does-sweepr-deepblock-track-browsing-history.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__does-sweepr-deepblock-track-browsing-history-AT1 (lede (answer sentence), `website/faq/does-sweepr-deepblock-track-browsing-history.html:137`)
- **Before:** No. Sweepr DeepBlock stores zero web history, and I run zero Meta, Reddit, or Bing ad pixels on this site.
- **Final:** No. I never see the pages you visit. Ad, tracker and cookie filtering runs inside your browser, and the extension never sends a web address to my server.
- **Iteration note:** R1 approved after checking every extension fetch for URL fields.

### faq__does-sweepr-deepblock-track-browsing-history-AT2 (body paragraph 2, `website/faq/does-sweepr-deepblock-track-browsing-history.html:143`)
- **Before:** When you enter a Pro key, the app only checks your key status and saves it offline for 7 days. It never sends visited links.
- **Final:** Four things leave your browser. First, your key and an install ID that stays the same until you uninstall go to my server to check your plan. Second, when Pro is off, a Google sign-in token and that install ID go to my licence server on install and when your browser starts. Third, six install-health pings send your browser, OS, language, a country guess from your time zone and the install ID. They do not include the pages you visit. Fourth, the trial turns on Sync Saved Tab Sessions, which copies up to 2 saved sessions of 15 tab titles and links each to your Google account through Chrome Sync. Turn it off in the popup under Sync Saved Tab Sessions.
- **Iteration note:** R1 caught a missing identity check, wrong tab counts and the hidden default-on sync; R2 approved.

### faq__does-sweepr-deepblock-track-browsing-history-AT3 (Key Facts bullets 1-2, `website/faq/does-sweepr-deepblock-track-browsing-history.html:146-147`)
- **Before:** 100% local filtering inside your browser. / Zero Meta, Reddit, Bing, or OpenAI ad pixels on site.
- **Final:** This website counts visits with Google Analytics 4, sent through my own domain. It sets first-party _ga cookies and passes your IP address to Google. It runs no Meta, Reddit, Bing or OpenAI pixels. Full list in my privacy policy.
- **Iteration note:** R1 removed 'no ad cookies' and disclosed _ga and the IP forward; R2 approved.

### faq__does-sweepr-deepblock-track-browsing-history-AT4 (Key Facts bullet 3, `website/faq/does-sweepr-deepblock-track-browsing-history.html:148`)
- **Before:** Built and supported by Benjamin Cook in London.
- **Final:** Delete. "London" appears nowhere else on the site or in the terms, and it does not answer the question.
- **Iteration note:** R1 approved deletion after confirming the claim appears nowhere else.

### faq__does-sweepr-deepblock-track-browsing-history-AT5 (answer card h2, `website/faq/does-sweepr-deepblock-track-browsing-history.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** What leaves your browser, exactly
- **Iteration note:** R1 approved: generic heading replaced.

### faq__does-sweepr-deepblock-track-browsing-history-AT6 (h3 + Key Facts list, `website/faq/does-sweepr-deepblock-track-browsing-history.html:144-148`)
- **Before:** Key Facts at a Glance (heading) + list
- **Final:** Delete the heading; replace the list with the "What leaves your browser" table in proofOfWork.
- **Iteration note:** R1 approved replacing a vague list with the data table.

### faq__does-sweepr-deepblock-track-browsing-history-AT7 (next-step section h2 + intro, `website/faq/does-sweepr-deepblock-track-browsing-history.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Check it yourself / Open chrome://extensions, turn on Developer mode, click service worker under Sweepr DeepBlock and watch the Network tab. Or read the full privacy policy.
- **Iteration note:** R1 caught that page DevTools cannot show extension traffic; R2 approved the service-worker route.
