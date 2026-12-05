# /faq/how-229-url-tracker-stripping-works (website/faq/how-229-url-tracker-stripping-works.html)

**Grade: D**  
Pillars: A C, B C, C C, D C, E D

**Rationale:** Mechanism and numbers check out against extension/rules/tracker_params.json (229 removeParams, main_frame/sub_frame), which is real proof of work. But "without breaking carts or login links" is asserted, not explained; the list is not published; and the rule silently exempts the maker's own sites (excludedRequestDomains sweeprdeepblock.com, sweeprcleaner.com, sweeprvpn.com), which a privacy page must disclose. [Verifier: lowered from C because it omits the same undisclosed self-exemption (excludedRequestDomains sweeprdeepblock.com, sweeprcleaner.com, sweeprvpn.com in extension/rules/tracker_params.json) that holds /guides/strip-utm-fbclid-gclid-tracking-links at D; on a privacy explainer that omission is trust-eroding]

**Summary:** Specific and true, but hides a self-exemption and does not show the list it counts.

## AI tells and copy rewrites
### faq__how-229-url-tracker-stripping-works-AT1 (Filler) [status: revise]
- Location: `website/faq/how-229-url-tracker-stripping-works.html:136` (h1)
- Before: "How Does 229-Parameter URL Tracker Stripping Work?"
- Draft: "How Does Sweepr DeepBlock Strip Tracking Tags From Links?"
- Round 1: verdict rejected. Critic: C12/C2: the rewrite drops '229', the number in the slug and the main search term, and the only thing a competitor cannot copy. Keep it: 'How Does Sweepr DeepBlock Strip 229 Tracking Tags From Links?' (61 chars).
  - Revised: "How Does Sweepr DeepBlock Strip 229 Tracking Tags From Links?"

### faq__how-229-url-tracker-stripping-works-AT2 (Hedged/neutral, Swap Test fail) [status: final]
- Location: `website/faq/how-229-url-tracker-stripping-works.html:142` (body paragraph 1)
- Before: "When you click a link from search, email, or social feeds, sites add tracking tags to follow you across stores."
- Draft: "Ad networks add tags like fbclid or gclid to links so they can tie your click to your profile. Strip the tag and the shop still loads, but the ad network loses that link."
- Round 1: verdict approved. Critic: Pass: names real tags and the outcome.
- Final: "Ad networks add tags like fbclid or gclid to links so they can tie your click to your profile. Strip the tag and the shop still loads, but the ad network loses that link."
- Iteration note: R1 approved: added fbclid/gclid and what stripping changes.

### faq__how-229-url-tracker-stripping-works-AT3 (Hedged/neutral) [status: final]
- Location: `website/faq/how-229-url-tracker-stripping-works.html:143` (body paragraph 2)
- Before: "I built my 229-tag browser rule to strip these trackers right away without breaking carts or login links."
- Draft: "It is one browser rule with a list of 229 tag names. Your browser removes them from the address before the page loads. Other parts of the link, like a basket ID or login code, are left alone because they are not on the list."
- Round 1: verdict approved. Critic: Pass: mechanism exact (1 param-stripping rule, 229 names, canon); explains why carts survive.
- Final: "It is one browser rule with a list of 229 tag names. Your browser removes them from the address before the page loads. Other parts of the link, like a basket ID or login code, are left alone because they are not on the list."
- Iteration note: R1 approved: 'without breaking carts' now has its reason.

### faq__how-229-url-tracker-stripping-works-AT4 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-229-url-tracker-stripping-works.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "Which tags go, and which stay"
- Round 1: verdict approved. Critic: Pass.
- Final: "Which tags go, and which stay"
- Iteration note: R1 approved: specific heading.

### faq__how-229-url-tracker-stripping-works-AT5 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-229-url-tracker-stripping-works.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "Strips fbclid, gclid, ttclid, msclkid, and utm tags." "Runs at the network layer before the page opens." "Works during your 7-day trial and every Pro plan.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete duplicate list.
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion.

### faq__how-229-url-tracker-stripping-works-AT6 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/how-229-url-tracker-stripping-works.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "See the full list / Read my guide to stripping utm, fbclid and gclid tags, with the full list of 229."
- Round 1: verdict approved. Critic: Pass: guide exists (website/guides/strip-utm-fbclid-gclid-tracking-links.html).
- Final: "See the full list / Read my guide to stripping utm, fbclid and gclid tags, with the full list of 229."
- Iteration note: R1 approved after checking the guide exists.

## Proof of work to add
- Publish the 229 tag names from extension/rules/tracker_params.json as a collapsible list (details/summary) on this page or link /guides/strip-utm-fbclid-gclid-tracking-links#list.
- A before/after address-bar pair: a real link with fbclid and utm_source, and the same link after the rule fires.

## Content / UX writing issues
- **Write Conversationally** (Needs Work): website/faq/how-229-url-tracker-stripping-works.html:136 '229-Parameter URL Tracker Stripping' is jargon in a question. Fix: AT1 draft.
- **Eliminate Redundancy** (Needs Work): website/faq/how-229-url-tracker-stripping-works.html:144-148 'Key Facts at a Glance' bullets restate website/faq/how-229-url-tracker-stripping-works.html:137-143; JSON-LD at website/faq/how-229-url-tracker-stripping-works.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/how-229-url-tracker-stripping-works.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/how-229-url-tracker-stripping-works.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/how-229-url-tracker-stripping-works.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__how-229-url-tracker-stripping-works.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/how-229-url-tracker-stripping-works.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/how-229-url-tracker-stripping-works.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__how-229-url-tracker-stripping-works.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__how-229-url-tracker-stripping-works.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- Undisclosed exemption: tags are not stripped on the maker's own domains (extension/rules/tracker_params.json rule id 6 condition.excludedRequestDomains [sweeprdeepblock.com, sweeprcleaner.com, sweeprvpn.com]). Fix: Either remove the exemption or add: 'I do not strip tags on my own sites (sweeprdeepblock.com, sweeprcleaner.com, sweeprvpn.com) so I can see which page sent you. No ad network gets that data.' Verify the last clause against nav.js first.

## SaaS lifecycle
- None flagged.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/how-229-url-tracker-stripping-works.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/how-229-url-tracker-stripping-works.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/how-229-url-tracker-stripping-works.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- og:image is the scam-shop search slide, unrelated to link tags (website/faq/how-229-url-tracker-stripping-works.html:26 slide-4-scam-shop-search.png). Fix: Use the before/after address-bar image once made.
- Overlaps /guides/strip-utm-fbclid-gclid-tracking-links (registry SEO-guides__strip-utm-fbclid-gclid-tracking-links) (website/guides/strip-utm-fbclid-gclid-tracking-links.html h1). Fix: Link the guide as the only secondary link.

## What to delete / cut
- website/faq/how-229-url-tracker-stripping-works.html:144-148 Key Facts list.
- website/faq/how-229-url-tracker-stripping-works.html:157-162 buttons except the tracking-tags guide link.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/how-229-url-tracker-stripping-works.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/how-229-url-tracker-stripping-works.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CL-P2**: Change h1 at website/faq/how-229-url-tracker-stripping-works.html:136 and og:image at website/faq/how-229-url-tracker-stripping-works.html:26. Why: Plain-language question; matching share image.

## Actions
- **P1** Disclose or drop the own-domain exemption (files: website/faq/how-229-url-tracker-stripping-works.html, extension/rules/tracker_params.json; pillar E; Cognitive Bias; effort Low, impact Med): Add the disclosure sentence or remove excludedRequestDomains.
- **P1** Show the list and a before/after link (files: website/faq/how-229-url-tracker-stripping-works.html; pillar A; Practice Progressive Disclosure; effort Low, impact Med): <details><summary>See all 229 tags</summary>...</details> generated from tracker_params.json.
- **P2** Remove FAQPage JSON-LD (files: website/faq/how-229-url-tracker-stripping-works.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/how-229-url-tracker-stripping-works.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/how-229-url-tracker-stripping-works.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/how-229-url-tracker-stripping-works.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/how-229-url-tracker-stripping-works.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/how-229-url-tracker-stripping-works.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__how-229-url-tracker-stripping-works-AT1 (h1, `website/faq/how-229-url-tracker-stripping-works.html:136`)
- **Before:** How Does 229-Parameter URL Tracker Stripping Work?
- **Final:** How Does Sweepr DeepBlock Strip 229 Tracking Tags From Links?
- **Iteration note:** R1 restored the '229' keyword; R2 approved.

### faq__how-229-url-tracker-stripping-works-AT2 (body paragraph 1, `website/faq/how-229-url-tracker-stripping-works.html:142`)
- **Before:** When you click a link from search, email, or social feeds, sites add tracking tags to follow you across stores.
- **Final:** Ad networks add tags like fbclid or gclid to links so they can tie your click to your profile. Strip the tag and the shop still loads, but the ad network loses that link.
- **Iteration note:** R1 approved: added fbclid/gclid and what stripping changes.

### faq__how-229-url-tracker-stripping-works-AT3 (body paragraph 2, `website/faq/how-229-url-tracker-stripping-works.html:143`)
- **Before:** I built my 229-tag browser rule to strip these trackers right away without breaking carts or login links.
- **Final:** It is one browser rule with a list of 229 tag names. Your browser removes them from the address before the page loads. Other parts of the link, like a basket ID or login code, are left alone because they are not on the list.
- **Iteration note:** R1 approved: 'without breaking carts' now has its reason.

### faq__how-229-url-tracker-stripping-works-AT4 (answer card h2, `website/faq/how-229-url-tracker-stripping-works.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** Which tags go, and which stay
- **Iteration note:** R1 approved: specific heading.

### faq__how-229-url-tracker-stripping-works-AT5 (h3 + Key Facts list, `website/faq/how-229-url-tracker-stripping-works.html:144-148`)
- **Before:** Key Facts at a Glance: "Strips fbclid, gclid, ttclid, msclkid, and utm tags." "Runs at the network layer before the page opens." "Works during your 7-day trial and every Pro plan."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion.

### faq__how-229-url-tracker-stripping-works-AT6 (next-step section h2 + intro, `website/faq/how-229-url-tracker-stripping-works.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** See the full list / Read my guide to stripping utm, fbclid and gclid tags, with the full list of 229.
- **Iteration note:** R1 approved after checking the guide exists.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- **Grade C -> D.** lowered from C because it omits the same undisclosed self-exemption (excludedRequestDomains sweeprdeepblock.com, sweeprcleaner.com, sweeprvpn.com in extension/rules/tracker_params.json) that holds /guides/strip-utm-fbclid-gclid-tracking-links at D; on a privacy explainer that omission is trust-eroding
