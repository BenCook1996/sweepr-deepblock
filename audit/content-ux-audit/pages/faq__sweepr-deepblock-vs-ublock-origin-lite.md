# /faq/sweepr-deepblock-vs-ublock-origin-lite (website/faq/sweepr-deepblock-vs-ublock-origin-lite.html)

**Grade: D**  
Pillars: A C, B C, C C, D D, E D

**Rationale:** Two claims misstate the comparison: it frames uBOL as Chrome-only (lines 137, 147) although uBOL also ships for Firefox and Edge, and it sells "5-device support" (line 148) against a free tool with no install limit. "100 live daily rule fixes" (line 143) overstates a capacity of 100 dynamic rules polled every 720 minutes (extension/background.js:2225). It also duplicates the protected /vs/ublock-origin-lite page.

**Summary:** The "pick uBOL if" opening is a good, honest stance, but the supporting facts tilt the comparison. Fix the facts or fold into /vs/ublock-origin-lite.

## AI tells and copy rewrites
### faq__sweepr-deepblock-vs-ublock-origin-lite-AT1 (Hedged/neutral) [status: revise]
- Location: `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:137` (lede)
- Before: "Pick free uBlock Origin Lite if you only want Chrome ad blocking. Pick Sweepr DeepBlock if you want cookie clicks, idle tab sleep, and live updates."
- Draft: "Pick uBlock Origin Lite if you want a free, open-source ad blocker and nothing more. Pick Sweepr DeepBlock if you also want cookie pop-ups rejected for you, idle tabs put to sleep, and rule fixes that arrive without a store update."
- Round 1: verdict rejected. Critic: C6 fairness: 'and nothing more' is unfair; uBOL blocks trackers too. Also C10: the sentence is 37 words. Write: 'Pick uBlock Origin Lite for a free, open-source ad and tracker blocker. Pick Sweepr DeepBlock if you also want cookie pop-ups rejected, idle tabs put to sleep and rule fixes without a store update.'
  - Revised: "Pick uBlock Origin Lite for a free, open-source ad and tracker blocker. Pick Sweepr DeepBlock if you also want cookie pop-ups rejected, idle tabs put to sleep and rule fixes without a store update."

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT2 (Hedged/neutral) [status: final]
- Location: `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:142` (body paragraph 1)
- Before: "uBlock Origin Lite by Raymond Hill is free, open source, and fast on Chrome. Its filter rules update when a new store build ships."
- Draft: "uBlock Origin Lite, by Raymond Hill, is free and open source. Its filter lists change only when a new version ships through the store."
- Round 1: verdict approved. Critic: Pass: fair and accurate.
- Final: "uBlock Origin Lite, by Raymond Hill, is free and open source. Its filter lists change only when a new version ships through the store."
- Iteration note: R1 approved.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT3 (Hedged/neutral) [status: revise]
- Location: `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:143` (body paragraph 2)
- Before: "Sweepr DeepBlock costs £29.99/yr after a 7-day trial. My Pro plan adds 100 live daily rule fixes, 160-tool cookie clicks with scroll fix, and Tab RAM Tamer."
- Draft: "Sweepr DeepBlock costs £29.99 a year, or £1.99 for the first month then £4.99 a month, after a free 7-day trial. For that you get up to 100 extra rules checked for every 12 hours, Reject All clicks on 160 cookie pop-up tools with the scroll lock removed, and Tab & RAM Tamer."
- Round 1: verdict rejected. Critic: C8 grammar: 'up to 100 extra rules checked for every 12 hours' does not parse. Write: 'up to 100 extra rules, fetched every 12 hours'. Prices verified against canon.
  - Revised: "Sweepr DeepBlock costs £29.99 a year, or £1.99 for the first month then £4.99 a month, after a free 7-day trial. For that you get up to 100 extra rules, fetched every 12 hours, Reject All clicks on 160 cookie pop-up tools with the scroll lock removed, and Tab & RAM Tamer."

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT4 (Swap Test fail) [status: final]
- Location: `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:148` (Key Facts bullet 3)
- Before: "Sweepr adds cookie scroll fix, RAM Tamer, and 5-device support."
- Draft: "Delete. "5-device support" is not an advantage over a free tool you can install on any number of browsers, and the brand is "Sweepr DeepBlock"."
- Round 1: verdict approved. Critic: Pass: delete.
- Final: "Delete. "5-device support" is not an advantage over a free tool you can install on any number of browsers, and the brand is "Sweepr DeepBlock"."
- Iteration note: R1 approved deletion.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT5 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "What you pay for, line by line"
- Round 1: verdict approved. Critic: Pass: specific heading.
- Final: "What you pay for, line by line"
- Iteration note: R1 approved.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT6 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "Neither tool takes money to allow paid ads." "uBOL is 100% free and open source on Chrome." "Sweepr adds cookie scroll fix, RAM Tamer, and 5-device support.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete duplicate list.
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT7 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Compare them in detail / Read my full side-by-side, or run both through the 8/8 Test Lab yourself."
- Round 1: verdict approved. Critic: Pass: walkthrough exists (videos/test-lab-8-of-8-walkthrough.html); self-test.
- Final: "Compare them in detail / Read my full side-by-side, or run both through the 8/8 Test Lab yourself."
- Iteration note: R1 approved.

## Proof of work to add
- Run both extensions through /tools/test-lab on the same day and browser and publish the two real scores with date and versions. Do not state a result until it has been run.
- A screenshot of the dynamic_delta.json updatedAt timestamps from the last 30 days to show how often rule fixes actually ship.

## Content / UX writing issues
- **Front-Load Information** (Needs Work): website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:137 'if you only want Chrome ad blocking' implies uBOL is Chrome-only. Fix: AT1 draft.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:148 bare 'Sweepr'; website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:143 'Tab RAM Tamer' vs canonical 'Tab & RAM Tamer'. Fix: Use 'Sweepr DeepBlock' and 'Tab & RAM Tamer'.
- **Eliminate Redundancy** (Needs Work): website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:144-148 'Key Facts at a Glance' bullets restate website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:137-143; JSON-LD at website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__sweepr-deepblock-vs-ublock-origin-lite.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).
- **Cognitive Bias** (Fail): website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:148 frames a 5-device cap as a feature against an unlimited free tool. Fix: Delete the bullet (AT4).

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__sweepr-deepblock-vs-ublock-origin-lite.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__sweepr-deepblock-vs-ublock-origin-lite.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- Price shown only as £29.99/yr; monthly route omitted on a page where price is the main trade-off (website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:143). Fix: AT3 draft includes £1.99 then £4.99/mo.
- '100 live daily rule fixes' overstates update cadence (extension/background.js:2225 periodInMinutes: 720; canonical facts: 100 OTA dynamic rules). Fix: 'up to 100 extra rules checked for every 12 hours'.

## SaaS lifecycle
- **Discovery**: Reader who knows uBOL runs on Firefox will discount everything else on the page (website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:137, website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:147). Fix: AT1-AT2 drafts.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- Cannibalises the protected /vs/ublock-origin-lite comparison (website/vs/ublock-origin-lite.html h1 'Sweepr DeepBlock vs uBlock Origin Lite'; registry SEO-vs__ublock-origin-lite). Fix: Do not launch this URL; 301 it to /vs/ublock-origin-lite when the gate is reviewed and point the hub card there.

## What to delete / cut
- website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:148 '5-device support' bullet (misleading vs a free tool).
- Whole page at gate review: 301 to /vs/ublock-origin-lite (duplicate intent).
- website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:157-162 all secondary buttons except 'vs uBlock Origin Lite'.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **SEO-vs__ublock-origin-lite**: 301 /faq/sweepr-deepblock-vs-ublock-origin-lite -> /vs/ublock-origin-lite at gate. Why: Same query, weaker page; avoids splitting a protected comparison's signals.
- **CL-P0-3**: Remove this route from the held /faq/* launch set. Why: Prune-before-launch applies to duplicates.

## Actions
- **P0** Correct competitor and cadence facts (files: website/faq/sweepr-deepblock-vs-ublock-origin-lite.html, website/faq/index.html; pillar A; Cognitive Bias; effort Low, impact High): AT1-AT4 here and hub card website/faq/index.html:163.
- **P1** Fold into /vs/ublock-origin-lite at gate (files: website/faq/sweepr-deepblock-vs-ublock-origin-lite.html, server.js; pillar E; Occam's Razor; effort Low, impact Med): Add 301 in server.js redirect map; tribunal SEO-vs__ublock-origin-lite.
- **P2** Remove FAQPage JSON-LD (files: website/faq/sweepr-deepblock-vs-ublock-origin-lite.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/sweepr-deepblock-vs-ublock-origin-lite.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/sweepr-deepblock-vs-ublock-origin-lite.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT1 (lede, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:137`)
- **Before:** Pick free uBlock Origin Lite if you only want Chrome ad blocking. Pick Sweepr DeepBlock if you want cookie clicks, idle tab sleep, and live updates.
- **Final:** Pick uBlock Origin Lite for a free, open-source ad and tracker blocker. Pick Sweepr DeepBlock if you also want cookie pop-ups rejected, idle tabs put to sleep and rule fixes without a store update.
- **Iteration note:** R1 fixed an unfair 'nothing more' and length; R2 approved.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT2 (body paragraph 1, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:142`)
- **Before:** uBlock Origin Lite by Raymond Hill is free, open source, and fast on Chrome. Its filter rules update when a new store build ships.
- **Final:** uBlock Origin Lite, by Raymond Hill, is free and open source. Its filter lists change only when a new version ships through the store.
- **Iteration note:** R1 approved.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT3 (body paragraph 2, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:143`)
- **Before:** Sweepr DeepBlock costs £29.99/yr after a 7-day trial. My Pro plan adds 100 live daily rule fixes, 160-tool cookie clicks with scroll fix, and Tab RAM Tamer.
- **Final:** Sweepr DeepBlock costs £29.99 a year, or £1.99 for the first month then £4.99 a month, after a free 7-day trial. For that you get up to 100 extra rules, fetched every 12 hours, Reject All clicks on 160 cookie pop-up tools with the scroll lock removed, and Tab & RAM Tamer.
- **Iteration note:** R1 fixed broken grammar on the 12-hour fetch; R2 approved.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT4 (Key Facts bullet 3, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:148`)
- **Before:** Sweepr adds cookie scroll fix, RAM Tamer, and 5-device support.
- **Final:** Delete. "5-device support" is not an advantage over a free tool you can install on any number of browsers, and the brand is "Sweepr DeepBlock".
- **Iteration note:** R1 approved deletion.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT5 (answer card h2, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** What you pay for, line by line
- **Iteration note:** R1 approved.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT6 (h3 + Key Facts list, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:144-148`)
- **Before:** Key Facts at a Glance: "Neither tool takes money to allow paid ads." "uBOL is 100% free and open source on Chrome." "Sweepr adds cookie scroll fix, RAM Tamer, and 5-device support."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion.

### faq__sweepr-deepblock-vs-ublock-origin-lite-AT7 (next-step section h2 + intro, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Compare them in detail / Read my full side-by-side, or run both through the 8/8 Test Lab yourself.
- **Iteration note:** R1 approved.
