# /faq/is-safari-supported-yet (website/faq/is-safari-supported-yet.html)

**Grade: C**  
Pillars: A C, B C, C C, D D, E D

**Rationale:** The answer is honest and matches the canonical Safari status. Its own promise, "I never list Safari as live before Apple approves the build" (line 143), is broken by website/ios-app.html:411, which lists Safari under "Desktop Extension ... Available Now". The page then gives iPhone visitors an "Install Now" sticky bar and a trial CTA that cannot work for them.

**Summary:** Truthful page undermined by a contradiction elsewhere and a dead-end CTA for the exact audience it serves.

## AI tells and copy rewrites
### faq__is-safari-supported-yet-AT1 (Hedged/neutral) [status: final]
- Location: `website/faq/is-safari-supported-yet.html:137` (lede)
- Before: "Not yet in public release. Apple Safari builds for Mac and iPhone are currently in App Store review."
- Draft: "No, not yet. The Safari version for Mac and iPhone is waiting for Apple to finish its App Store review."
- Round 1: verdict approved. Critic: Pass: direct answer first, canon status.
- Final: "No, not yet. The Safari version for Mac and iPhone is waiting for Apple to finish its App Store review."
- Iteration note: R1 approved.

### faq__is-safari-supported-yet-AT2 (Feature-not-outcome) [status: final]
- Location: `website/faq/is-safari-supported-yet.html:142` (body paragraph 1)
- Before: "Right now, Sweepr DeepBlock is live on Chrome, Edge, Brave, Opera, and Firefox on desktop and Android."
- Draft: "On a Mac today, use Sweepr DeepBlock in Chrome, Firefox, Edge, Brave or Opera. On iPhone there is no version yet."
- Round 1: verdict approved. Critic: Pass: tells Mac and iPhone users what to do today.
- Final: "On a Mac today, use Sweepr DeepBlock in Chrome, Firefox, Edge, Brave or Opera. On iPhone there is no version yet."
- Iteration note: R1 approved.

### faq__is-safari-supported-yet-AT3 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/is-safari-supported-yet.html:156` (primary CTA)
- Before: "Start 7-Day Free Trial"
- Draft: "Use it on Mac in Chrome or Firefox"
- Round 1: verdict approved. Critic: Pass: CTA names the browsers.
- Final: "Use it on Mac in Chrome or Firefox"
- Iteration note: R1 approved.

### faq__is-safari-supported-yet-AT4 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/is-safari-supported-yet.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "What to use until Safari is live"
- Round 1: verdict approved. Critic: Pass.
- Final: "What to use until Safari is live"
- Iteration note: R1 approved.

### faq__is-safari-supported-yet-AT5 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/is-safari-supported-yet.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "Safari for Mac and iPhone is in App Store review." "Chrome, Edge, Brave, Opera, and Firefox are live today." "No extra fee for Safari once Apple review clears.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete; 'no extra fee' moves into AT6.
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion.

### faq__is-safari-supported-yet-AT6 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/is-safari-supported-yet.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Use it on your Mac today / Install in Chrome or Firefox now. Your Pro key will cover Safari too once Apple approves it."
- Round 1: verdict approved. Critic: Pass: honest, 5-device licence covers Safari later.
- Final: "Use it on your Mac today / Install in Chrome or Firefox now. Your Pro key will cover Safari too once Apple approves it."
- Iteration note: R1 approved.

## Proof of work to add
- Screenshot of the App Store Connect status line for the Safari build (crop out account details), dated, under the lede. Update or remove it when status changes.

## Content / UX writing issues
- **Provide Helpful Microcopy at Friction Points** (Fail): website/faq/is-safari-supported-yet.html:137-143 gives Safari users no next step on iPhone and no 'tell me when it ships' route. Fix: AT2 draft; add a notify option (see actions, needs registry review CRM-forms).
- **Eliminate Redundancy** (Needs Work): website/faq/is-safari-supported-yet.html:144-148 'Key Facts at a Glance' bullets restate website/faq/is-safari-supported-yet.html:137-143; JSON-LD at website/faq/is-safari-supported-yet.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/is-safari-supported-yet.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/is-safari-supported-yet.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/is-safari-supported-yet.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__is-safari-supported-yet.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/is-safari-supported-yet.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/is-safari-supported-yet.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).
- **Flow** (Fail): Mobile sticky website/faq/is-safari-supported-yet.html:200 'Install Now' -> /download?install=1 on a page read by iPhone Safari users; server.js:8524 already redirects iOS config requests to /download?ios=coming-soon. Fix: For iOS Safari user agents on this page, swap the sticky bar for 'Send this to my computer' or hide it.
- **Mental Model** (Needs Work): website/ios-app.html:411 'Desktop Extension (Chrome / Edge / Firefox / Safari / Brave) Available Now'. Fix: ios-app.html:411 remove 'Safari' from the Available Now row.

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__is-safari-supported-yet.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__is-safari-supported-yet.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- None flagged.

## SaaS lifecycle
- **Discovery**: Mobile Visitor -> Desktop Install journey has no hand-off from iPhone (website/faq/is-safari-supported-yet.html:199). Fix: Add a 'Email me the link for my Mac' action (new form field: tribunal CRM-forms) or a copy-link button with no data capture.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/is-safari-supported-yet.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/is-safari-supported-yet.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/is-safari-supported-yet.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'

## What to delete / cut
- website/faq/is-safari-supported-yet.html:157-162 buttons (Test Lab, Benchmarks, vs pages, RAM calculator) irrelevant to a Safari user.
- website/faq/is-safari-supported-yet.html:144-148 Key Facts list.
- website/ios-app.html:411 'Safari' in the Available Now row (contradiction).

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/is-safari-supported-yet.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/is-safari-supported-yet.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CRM-forms**: Optional 'notify me when Safari ships' email field. Why: New form field; needs CRM consent wording and DLQ handling.
- **CL-notes-SOT**: Correct website/ios-app.html:411 to match 'Safari = App Store review'. Why: Restores the canonical fact; no change to the fact itself.

## Actions
- **P0** Remove the 'Safari Available Now' contradiction (files: website/ios-app.html; pillar A; Mental Model; effort Low, impact High): ios-app.html:411 -> 'Desktop Extension (Chrome / Edge / Firefox / Brave / Opera) Available Now'.
- **P1** Give Safari readers a working next step (files: website/faq/is-safari-supported-yet.html; pillar D; Flow; effort Low, impact Med): AT1-AT3; hide #mobileStickyDownloadBtn on this page for iOS UAs; optional notify form after tribunal.
- **P2** Remove FAQPage JSON-LD (files: website/faq/is-safari-supported-yet.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/is-safari-supported-yet.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/is-safari-supported-yet.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/is-safari-supported-yet.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/is-safari-supported-yet.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/is-safari-supported-yet.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__is-safari-supported-yet-AT1 (lede, `website/faq/is-safari-supported-yet.html:137`)
- **Before:** Not yet in public release. Apple Safari builds for Mac and iPhone are currently in App Store review.
- **Final:** No, not yet. The Safari version for Mac and iPhone is waiting for Apple to finish its App Store review.
- **Iteration note:** R1 approved.

### faq__is-safari-supported-yet-AT2 (body paragraph 1, `website/faq/is-safari-supported-yet.html:142`)
- **Before:** Right now, Sweepr DeepBlock is live on Chrome, Edge, Brave, Opera, and Firefox on desktop and Android.
- **Final:** On a Mac today, use Sweepr DeepBlock in Chrome, Firefox, Edge, Brave or Opera. On iPhone there is no version yet.
- **Iteration note:** R1 approved.

### faq__is-safari-supported-yet-AT3 (primary CTA, `website/faq/is-safari-supported-yet.html:156`)
- **Before:** Start 7-Day Free Trial
- **Final:** Use it on Mac in Chrome or Firefox
- **Iteration note:** R1 approved.

### faq__is-safari-supported-yet-AT4 (answer card h2, `website/faq/is-safari-supported-yet.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** What to use until Safari is live
- **Iteration note:** R1 approved.

### faq__is-safari-supported-yet-AT5 (h3 + Key Facts list, `website/faq/is-safari-supported-yet.html:144-148`)
- **Before:** Key Facts at a Glance: "Safari for Mac and iPhone is in App Store review." "Chrome, Edge, Brave, Opera, and Firefox are live today." "No extra fee for Safari once Apple review clears."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion.

### faq__is-safari-supported-yet-AT6 (next-step section h2 + intro, `website/faq/is-safari-supported-yet.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Use it on your Mac today / Install in Chrome or Firefox now. Your Pro key will cover Safari too once Apple approves it.
- **Iteration note:** R1 approved.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected uxLawIssues[3] -> evidence: "Mobile sticky website/faq/is-safari-supported-yet.html:200 'Install Now' -> /download?install=1 on a page read by iPhone Safari users; server.js:8524 already redirects iOS config requests to /download?ios=coming-soon"
