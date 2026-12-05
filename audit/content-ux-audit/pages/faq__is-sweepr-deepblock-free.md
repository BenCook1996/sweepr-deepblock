# /faq/is-sweepr-deepblock-free (website/faq/is-sweepr-deepblock-free.html)

**Grade: C**  
Pillars: A B, B B, C C, D C, E C

**Rationale:** Strongest page in the batch: it answers "No" in the first word, states the day-8 gate truthfully (extension/background.js revokeProState turns adBlocking off), quotes canonical prices exactly, and has a real opinion by pointing free-seekers to uBlock Origin Lite. It still sits in the shared 7-button template with a redundant Key Facts list, and "on Chrome" undersells uBOL (it is also on Firefox and Edge), so it is C, not B.

**Summary:** Honest, front-loaded, fact-correct answer; strip the template and it is close to B.

## AI tells and copy rewrites
### faq__is-sweepr-deepblock-free-AT1 (Hedged/neutral) [status: final]
- Location: `website/faq/is-sweepr-deepblock-free.html:137` (lede)
- Before: "No, Sweepr DeepBlock is not free forever. Every fresh install starts a full 7-day Pro trial with no credit card and no account."
- Draft: "No. Sweepr DeepBlock is paid, but every new install gets 7 days of full Pro free, with no card and no account."
- Round 1: verdict approved. Critic: Pass: direct, true (ad blocking is Pro-locked after day 7).
- Final: "No. Sweepr DeepBlock is paid, but every new install gets 7 days of full Pro free, with no card and no account."
- Iteration note: R1 approved.

### faq__is-sweepr-deepblock-free-AT2 (Hedged/neutral) [status: final]
- Location: `website/faq/is-sweepr-deepblock-free.html:144` (body paragraph 3)
- Before: "If you want a 100% free tool forever and do not need cookie clicks or tab sleep, use uBlock Origin Lite on Chrome."
- Draft: "If you want a free blocker for good and do not need cookie pop-ups rejected or tabs put to sleep, use uBlock Origin Lite. It is free and open source."
- Round 1: verdict approved. Critic: Pass: fair, honest recommendation; strong POV.
- Final: "If you want a free blocker for good and do not need cookie pop-ups rejected or tabs put to sleep, use uBlock Origin Lite. It is free and open source."
- Iteration note: R1 approved.

### faq__is-sweepr-deepblock-free-AT3 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/is-sweepr-deepblock-free.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "What happens on day 8, and what it costs"
- Round 1: verdict approved. Critic: Pass.
- Final: "What happens on day 8, and what it costs"
- Iteration note: R1 approved.

### faq__is-sweepr-deepblock-free-AT4 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/is-sweepr-deepblock-free.html:145-149` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "7-day free Pro trial starts at install with zero card." "Pro tools pause on Day 8 with no surprise bills." "Flat £29.99/yr plan covers up to 5 devices.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete duplicate list.
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion.

### faq__is-sweepr-deepblock-free-AT5 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/is-sweepr-deepblock-free.html:154-155` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Try it, or see every price / Start the 7-day trial with no card, or compare monthly, 6-month and yearly plans."
- Round 1: verdict approved. Critic: Pass.
- Final: "Try it, or see every price / Start the 7-day trial with no card, or compare monthly, 6-month and yearly plans."
- Iteration note: R1 approved.

## Proof of work to add
- A 2-frame strip: the extension popup on day 7 and on day 8 showing the paused state and the "add a key" prompt, so people can see what "pause" looks like before they install.

## Content / UX writing issues
- **Eliminate Redundancy** (Needs Work): website/faq/is-sweepr-deepblock-free.html:145-149 'Key Facts at a Glance' bullets restate website/faq/is-sweepr-deepblock-free.html:137-143; JSON-LD at website/faq/is-sweepr-deepblock-free.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/is-sweepr-deepblock-free.html:145-149. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/is-sweepr-deepblock-free.html:157-163: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/is-sweepr-deepblock-free.html:157-163 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__is-sweepr-deepblock-free.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/is-sweepr-deepblock-free.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/is-sweepr-deepblock-free.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__is-sweepr-deepblock-free.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__is-sweepr-deepblock-free.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- Price line omits the Complete Suite and the 14-day refund that a price-checker needs (website/faq/is-sweepr-deepblock-free.html:143). Fix: Append: 'Every plan has a 14-day refund. The £89.99/yr Complete Suite adds Sweepr VPN and Sweepr Cleaner.'

## SaaS lifecycle
- **Signup/Checkout**: No link from the price sentence to the plan picker; reader must find the button grid (website/faq/is-sweepr-deepblock-free.html:143). Fix: Link '£29.99 per year' to /pricing and keep 'Start 7-Day Free Trial' as the one primary button.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/is-sweepr-deepblock-free.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/is-sweepr-deepblock-free.html:137-149; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/is-sweepr-deepblock-free.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'

## What to delete / cut
- website/faq/is-sweepr-deepblock-free.html:145-149 Key Facts list.
- website/faq/is-sweepr-deepblock-free.html:158-163 all secondary buttons except 'Compare Pro Plans'.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/is-sweepr-deepblock-free.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/is-sweepr-deepblock-free.html:153-163) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.

## Actions
- **P1** Trim template, keep the honest answer (files: website/faq/is-sweepr-deepblock-free.html; pillar D; Choice Overload; effort Low, impact Med): Apply AT1-AT2; next-step block = 'Start 7-Day Free Trial' + text link 'Compare Pro Plans'; add the refund + Suite sentence.
- **P2** Remove FAQPage JSON-LD (files: website/faq/is-sweepr-deepblock-free.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/is-sweepr-deepblock-free.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/is-sweepr-deepblock-free.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/is-sweepr-deepblock-free.html:145-149. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/is-sweepr-deepblock-free.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/is-sweepr-deepblock-free.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__is-sweepr-deepblock-free-AT1 (lede, `website/faq/is-sweepr-deepblock-free.html:137`)
- **Before:** No, Sweepr DeepBlock is not free forever. Every fresh install starts a full 7-day Pro trial with no credit card and no account.
- **Final:** No. Sweepr DeepBlock is paid, but every new install gets 7 days of full Pro free, with no card and no account.
- **Iteration note:** R1 approved.

### faq__is-sweepr-deepblock-free-AT2 (body paragraph 3, `website/faq/is-sweepr-deepblock-free.html:144`)
- **Before:** If you want a 100% free tool forever and do not need cookie clicks or tab sleep, use uBlock Origin Lite on Chrome.
- **Final:** If you want a free blocker for good and do not need cookie pop-ups rejected or tabs put to sleep, use uBlock Origin Lite. It is free and open source.
- **Iteration note:** R1 approved.

### faq__is-sweepr-deepblock-free-AT3 (answer card h2, `website/faq/is-sweepr-deepblock-free.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** What happens on day 8, and what it costs
- **Iteration note:** R1 approved.

### faq__is-sweepr-deepblock-free-AT4 (h3 + Key Facts list, `website/faq/is-sweepr-deepblock-free.html:145-149`)
- **Before:** Key Facts at a Glance: "7-day free Pro trial starts at install with zero card." "Pro tools pause on Day 8 with no surprise bills." "Flat £29.99/yr plan covers up to 5 devices."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion.

### faq__is-sweepr-deepblock-free-AT5 (next-step section h2 + intro, `website/faq/is-sweepr-deepblock-free.html:154-155`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Try it, or see every price / Start the 7-day trial with no card, or compare monthly, 6-month and yearly plans.
- **Iteration note:** R1 approved.
