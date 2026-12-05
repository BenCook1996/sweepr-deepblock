# /faq/does-sweepr-deepblock-work-on-youtube (website/faq/does-sweepr-deepblock-work-on-youtube.html)

**Grade: C**  
Pillars: A C, B C, C C, D C, E C

**Rationale:** Answers "Yes" first and gives useful, specific advice (do not stack blockers). The speed claim "blocked fast" has no number, though the code polls every 720 minutes (extension/background.js:2225); the meta says pre-roll and mid-roll while the page says pre-roll and side banners; and there is no proof on the one question where users most need it. Duplicates /guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.

**Summary:** Plausible but unproven; add a dated proof clip and a real cadence number.

## AI tells and copy rewrites
### faq__does-sweepr-deepblock-work-on-youtube-AT1 (Hedged/neutral) [status: revise]
- Location: `website/faq/does-sweepr-deepblock-work-on-youtube.html:137` (lede)
- Before: "Yes. Sweepr DeepBlock v1.4.1 blocks YouTube video ads, side banners, and warning pop-ups when you run it on its own."
- Draft: "Yes. Sweepr DeepBlock v1.4.1 blocks YouTube video ads, banner ads and the "ad blockers are not allowed" warning in Chrome, Edge, Brave, Opera and Firefox. Run it as your only ad blocker."
- Round 1: verdict rejected. Critic: C6 missing condition: YouTube blocking is Pro-only after the trial. Ad rulesets switch off when adBlocking is off (background.js:471-482; Pro-locked at popup.html:1058). Add it: 'Yes, with Pro or during the 7-day trial. Sweepr DeepBlock v1.4.1 blocks YouTube video ads, banner ads and the "ad blockers are not allowed" warning in Chrome, Edge, Brave, Opera and Firefox. Run it as your only ad blocker.'
  - Revised: "Yes, with Pro or during the 7-day trial. Sweepr DeepBlock v1.4.1 blocks YouTube video ads, banner ads and the "ad blockers are not allowed" warning in Chrome, Edge, Brave, Opera and Firefox. Run it as your only ad blocker."

### faq__does-sweepr-deepblock-work-on-youtube-AT2 (Hype adjective, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-youtube.html:142` (body paragraph 1)
- Before: "I ship 36,019 local rules plus 100 live rules so new YouTube ad scripts get blocked fast without store update waits."
- Draft: "When YouTube changes its ad code, I push new rules to you directly. The extension checks for them every 12 hours, so you do not wait days for a store update."
- Round 1: verdict approved. Critic: Pass: 12-hour check verified (filterDeltaSync, 720 min, background.js:2232). Mechanism, not adjective.
- Final: "When YouTube changes its ad code, I push new rules to you directly. The extension checks for them every 12 hours, so you do not wait days for a store update."
- Iteration note: R1 approved: 'blocked fast' replaced with the 12-hour mechanism.

### faq__does-sweepr-deepblock-work-on-youtube-AT3 (Hedged/neutral) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-youtube.html:146` (Key Facts bullet 1)
- Before: "Blocks YouTube pre-roll ads and side banners."
- Draft: "(delete: conflicts with the meta description, which also claims mid-roll)"
- Round 1: verdict approved. Critic: Pass: delete. Dev note: also align the meta description's mid-roll claim.
- Final: "(delete: conflicts with the meta description, which also claims mid-roll)"
- Iteration note: R1 approved deletion of a conflicting bullet.

### faq__does-sweepr-deepblock-work-on-youtube-AT4 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-youtube.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "Why it keeps working when YouTube changes"
- Round 1: verdict approved. Critic: Pass: opinionated, specific heading.
- Final: "Why it keeps working when YouTube changes"
- Iteration note: R1 approved.

### faq__does-sweepr-deepblock-work-on-youtube-AT5 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-youtube.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "Blocks YouTube pre-roll ads and side banners." "100 live rules update fast when YouTube changes scripts." "Keep only one ad blocker active in your browser.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete duplicate list.
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion.

### faq__does-sweepr-deepblock-work-on-youtube-AT6 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-youtube.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Test it on your own browser / Start the free 7-day trial, then open any YouTube video."
- Round 1: verdict approved. Critic: Pass: a test the reader can run.
- Final: "Test it on your own browser / Start the free 7-day trial, then open any YouTube video."
- Iteration note: R1 approved: generic sales block replaced with a self-test.

## Proof of work to add
- Embed or link /videos/block-youtube-ads-chrome-mv3 with a visible recording date and extension version under the lede.
- A dated log line of the last OTA rule push that targeted YouTube (from dynamic_delta.json history), shown as "Last YouTube fix: <date>". Only show it if the history exists.

## Content / UX writing issues
- **Focus on User Outcomes, Not Features** (Needs Work): website/faq/does-sweepr-deepblock-work-on-youtube.html:142 rule counts instead of what the user sees. Fix: AT2 draft.
- **Eliminate Redundancy** (Needs Work): website/faq/does-sweepr-deepblock-work-on-youtube.html:144-148 'Key Facts at a Glance' bullets restate website/faq/does-sweepr-deepblock-work-on-youtube.html:137-143; JSON-LD at website/faq/does-sweepr-deepblock-work-on-youtube.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/does-sweepr-deepblock-work-on-youtube.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/does-sweepr-deepblock-work-on-youtube.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/does-sweepr-deepblock-work-on-youtube.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__does-sweepr-deepblock-work-on-youtube.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/does-sweepr-deepblock-work-on-youtube.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/does-sweepr-deepblock-work-on-youtube.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__does-sweepr-deepblock-work-on-youtube.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__does-sweepr-deepblock-work-on-youtube.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- None flagged.

## SaaS lifecycle
- **Adoption**: No fix-it step if ads still appear (pause other blockers, reload, check version) (website/faq/does-sweepr-deepblock-work-on-youtube.html:143). Fix: Add: 'Still seeing ads? Turn off any other ad blocker, reload the video, and check the popup says v1.4.1. Then email me.'

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/does-sweepr-deepblock-work-on-youtube.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/does-sweepr-deepblock-work-on-youtube.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/does-sweepr-deepblock-work-on-youtube.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- Meta claims mid-roll; body does not (website/faq/does-sweepr-deepblock-work-on-youtube.html:15 vs website/faq/does-sweepr-deepblock-work-on-youtube.html:146). Fix: Make both say 'video ads (before and during), banner ads and the ad-blocker warning'.
- Overlaps /guides/how-to-block-youtube-ads-chrome-manifest-v3-2026 (registry SEO-guides__how-to-block-youtube-ads-chrome-manifest-v3-2026) (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html h1). Fix: Link the guide as the only secondary link.

## What to delete / cut
- website/faq/does-sweepr-deepblock-work-on-youtube.html:144-148 Key Facts list.
- website/faq/does-sweepr-deepblock-work-on-youtube.html:157-162 buttons except one link to the YouTube guide.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/does-sweepr-deepblock-work-on-youtube.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/does-sweepr-deepblock-work-on-youtube.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CL-P2**: Align meta description website/faq/does-sweepr-deepblock-work-on-youtube.html:15 with body. Why: Internal contradiction (mid-roll).

## Actions
- **P1** Add proof clip and real cadence (files: website/faq/does-sweepr-deepblock-work-on-youtube.html; pillar A; Focus on User Outcomes, Not Features; effort Low, impact Med): AT1-AT3; embed /videos/block-youtube-ads-chrome-mv3; 'checks every 12 hours'.
- **P2** Remove FAQPage JSON-LD (files: website/faq/does-sweepr-deepblock-work-on-youtube.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/does-sweepr-deepblock-work-on-youtube.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/does-sweepr-deepblock-work-on-youtube.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/does-sweepr-deepblock-work-on-youtube.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/does-sweepr-deepblock-work-on-youtube.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/does-sweepr-deepblock-work-on-youtube.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__does-sweepr-deepblock-work-on-youtube-AT1 (lede, `website/faq/does-sweepr-deepblock-work-on-youtube.html:137`)
- **Before:** Yes. Sweepr DeepBlock v1.4.1 blocks YouTube video ads, side banners, and warning pop-ups when you run it on its own.
- **Final:** Yes, with Pro or during the 7-day trial. Sweepr DeepBlock v1.4.1 blocks YouTube video ads, banner ads and the "ad blockers are not allowed" warning in Chrome, Edge, Brave, Opera and Firefox. Run it as your only ad blocker.
- **Iteration note:** R1 added the Pro/trial condition; R2 approved.

### faq__does-sweepr-deepblock-work-on-youtube-AT2 (body paragraph 1, `website/faq/does-sweepr-deepblock-work-on-youtube.html:142`)
- **Before:** I ship 36,019 local rules plus 100 live rules so new YouTube ad scripts get blocked fast without store update waits.
- **Final:** When YouTube changes its ad code, I push new rules to you directly. The extension checks for them every 12 hours, so you do not wait days for a store update.
- **Iteration note:** R1 approved: 'blocked fast' replaced with the 12-hour mechanism.

### faq__does-sweepr-deepblock-work-on-youtube-AT3 (Key Facts bullet 1, `website/faq/does-sweepr-deepblock-work-on-youtube.html:146`)
- **Before:** Blocks YouTube pre-roll ads and side banners.
- **Final:** (delete: conflicts with the meta description, which also claims mid-roll)
- **Iteration note:** R1 approved deletion of a conflicting bullet.

### faq__does-sweepr-deepblock-work-on-youtube-AT4 (answer card h2, `website/faq/does-sweepr-deepblock-work-on-youtube.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** Why it keeps working when YouTube changes
- **Iteration note:** R1 approved.

### faq__does-sweepr-deepblock-work-on-youtube-AT5 (h3 + Key Facts list, `website/faq/does-sweepr-deepblock-work-on-youtube.html:144-148`)
- **Before:** Key Facts at a Glance: "Blocks YouTube pre-roll ads and side banners." "100 live rules update fast when YouTube changes scripts." "Keep only one ad blocker active in your browser."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion.

### faq__does-sweepr-deepblock-work-on-youtube-AT6 (next-step section h2 + intro, `website/faq/does-sweepr-deepblock-work-on-youtube.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Test it on your own browser / Start the free 7-day trial, then open any YouTube video.
- **Iteration note:** R1 approved: generic sales block replaced with a self-test.
