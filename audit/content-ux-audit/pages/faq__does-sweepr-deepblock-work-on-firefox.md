# /faq/does-sweepr-deepblock-work-on-firefox (website/faq/does-sweepr-deepblock-work-on-firefox.html)

**Grade: C**  
Pillars: A C, B C, C C, D C, E C

**Rationale:** Front-loaded "Yes" with a falsifiable version floor that matches the manifest (extension/manifest.json:79 strict_min_version 128.0). It says Android gets "full" tools although Tab & RAM Tamer is disabled where tabs.discard is missing (extension/background.js:2527-2532), opens with a generic "Unlike some Chrome-only blockers" swap line, and its main CTA goes to /download rather than the Firefox store.

**Summary:** Accurate core; add the Android exception and send Firefox readers straight to the Firefox install route.

## AI tells and copy rewrites
### faq__does-sweepr-deepblock-work-on-firefox-AT1 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-firefox.html:142` (body paragraph 1)
- Before: "Unlike some Chrome-only blockers, I ship a signed Firefox add-on with full ad, tracker, cookie, and link cleaning tools."
- Draft: "The Firefox version has the same ad, tracker, cookie and link cleaning as Chrome. On Firefox for Android, Tab & RAM Tamer does not work, because Android Firefox does not let add-ons put tabs to sleep."
- Round 1: verdict approved. Critic: Pass: honest limit with the reason; tabsDiscardSupported guard exists in background.js:993.
- Final: "The Firefox version has the same ad, tracker, cookie and link cleaning as Chrome. On Firefox for Android, Tab & RAM Tamer does not work, because Android Firefox does not let add-ons put tabs to sleep."
- Iteration note: R1 approved: replaced a competitor jab with a real limit.

### faq__does-sweepr-deepblock-work-on-firefox-AT2 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-firefox.html:156` (primary CTA)
- Before: "Start 7-Day Free Trial"
- Draft: "Add to Firefox (free 7-day trial)"
- Round 1: verdict approved. Critic: Pass: label names the destination. Dev note: link must go to the Mozilla Add-ons listing.
- Final: "Add to Firefox (free 7-day trial)"
- Iteration note: R1 approved: CTA names the store.

### faq__does-sweepr-deepblock-work-on-firefox-AT3 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-firefox.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "What works on desktop and Android"
- Round 1: verdict approved. Critic: Pass.
- Final: "What works on desktop and Android"
- Iteration note: R1 approved: specific heading.

### faq__does-sweepr-deepblock-work-on-firefox-AT4 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-firefox.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "Live on Mozilla Add-ons for desktop and Android." "Needs Firefox 128.0 or newer." "Included in the same 5-device Pro license.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete; 128.0+ is already in the lede (line 137).
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion after checking no unique fact is lost.

### faq__does-sweepr-deepblock-work-on-firefox-AT5 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/does-sweepr-deepblock-work-on-firefox.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Install on Firefox / Get it from Mozilla Add-ons. Your 7-day trial starts on install, no card."
- Round 1: verdict approved. Critic: Pass: matches canon (7-day, no card).
- Final: "Install on Firefox / Get it from Mozilla Add-ons. Your 7-day trial starts on install, no card."
- Iteration note: R1 approved: task-specific next step.

## Proof of work to add
- Screenshot of the live Mozilla Add-ons listing (version 1.4.1, compatibility line) and one of the popup running on Firefox for Android.

## Content / UX writing issues
- **Provide Helpful Microcopy at Friction Points** (Needs Work): website/faq/does-sweepr-deepblock-work-on-firefox.html:142 'full ... tools' vs extension/background.js:2527-2532 'Tab hibernation is not supported on this mobile browser'. Fix: AT1 draft.
- **Prioritize Action-Oriented Labels** (Needs Work): website/faq/does-sweepr-deepblock-work-on-firefox.html:156 'Start 7-Day Free Trial' -> /download, a generic chooser. Fix: 'Add to Firefox (free 7-day trial)' -> /download?install=1&store=firefox (store param handled at server.js:8548).
- **Eliminate Redundancy** (Needs Work): website/faq/does-sweepr-deepblock-work-on-firefox.html:144-148 'Key Facts at a Glance' bullets restate website/faq/does-sweepr-deepblock-work-on-firefox.html:137-143; JSON-LD at website/faq/does-sweepr-deepblock-work-on-firefox.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/does-sweepr-deepblock-work-on-firefox.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/does-sweepr-deepblock-work-on-firefox.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/does-sweepr-deepblock-work-on-firefox.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__does-sweepr-deepblock-work-on-firefox.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/does-sweepr-deepblock-work-on-firefox.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/does-sweepr-deepblock-work-on-firefox.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).
- **Fogg Behavior Model** (Needs Work): website/faq/does-sweepr-deepblock-work-on-firefox.html:156 prompt does not match the motivated reader's browser. Fix: Browser-specific prompt as above.

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__does-sweepr-deepblock-work-on-firefox.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__does-sweepr-deepblock-work-on-firefox.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- None flagged.

## SaaS lifecycle
- **Discovery**: Extra hop from a Firefox answer to a multi-browser download page (website/faq/does-sweepr-deepblock-work-on-firefox.html:156 href=/download). Fix: Use /download?install=1&store=firefox so attribution (CRM-install-param) is kept.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/does-sweepr-deepblock-work-on-firefox.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/does-sweepr-deepblock-work-on-firefox.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/does-sweepr-deepblock-work-on-firefox.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- Overlaps /setup/mozilla-firefox-desktop-android (registry SEO-setup__mozilla-firefox-desktop-android) (website/setup/mozilla-firefox-desktop-android.html h1). Fix: Keep this as the 3-sentence answer and link the setup guide as the only secondary link.

## What to delete / cut
- website/faq/does-sweepr-deepblock-work-on-firefox.html:142 phrase 'Unlike some Chrome-only blockers' (generic swap line).
- website/faq/does-sweepr-deepblock-work-on-firefox.html:144-148 Key Facts list.
- website/faq/does-sweepr-deepblock-work-on-firefox.html:157-162 all buttons except a link to /setup/mozilla-firefox-desktop-android.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/does-sweepr-deepblock-work-on-firefox.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/does-sweepr-deepblock-work-on-firefox.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CRM-install-param**: Change CTA href at website/faq/does-sweepr-deepblock-work-on-firefox.html:156 from /download to /download?install=1&store=firefox. Why: Adds the install param rather than removing it; logged because it touches the funnel param.

## Actions
- **P1** Browser-specific CTA and Android exception (files: website/faq/does-sweepr-deepblock-work-on-firefox.html; pillar D; Fogg Behavior Model; effort Low, impact Med): AT1-AT2; next-step: 'Add to Firefox (free 7-day trial)' + link 'Firefox setup guide'.
- **P2** Remove FAQPage JSON-LD (files: website/faq/does-sweepr-deepblock-work-on-firefox.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/does-sweepr-deepblock-work-on-firefox.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/does-sweepr-deepblock-work-on-firefox.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/does-sweepr-deepblock-work-on-firefox.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/does-sweepr-deepblock-work-on-firefox.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/does-sweepr-deepblock-work-on-firefox.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__does-sweepr-deepblock-work-on-firefox-AT1 (body paragraph 1, `website/faq/does-sweepr-deepblock-work-on-firefox.html:142`)
- **Before:** Unlike some Chrome-only blockers, I ship a signed Firefox add-on with full ad, tracker, cookie, and link cleaning tools.
- **Final:** The Firefox version has the same ad, tracker, cookie and link cleaning as Chrome. On Firefox for Android, Tab & RAM Tamer does not work, because Android Firefox does not let add-ons put tabs to sleep.
- **Iteration note:** R1 approved: replaced a competitor jab with a real limit.

### faq__does-sweepr-deepblock-work-on-firefox-AT2 (primary CTA, `website/faq/does-sweepr-deepblock-work-on-firefox.html:156`)
- **Before:** Start 7-Day Free Trial
- **Final:** Add to Firefox (free 7-day trial)
- **Iteration note:** R1 approved: CTA names the store.

### faq__does-sweepr-deepblock-work-on-firefox-AT3 (answer card h2, `website/faq/does-sweepr-deepblock-work-on-firefox.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** What works on desktop and Android
- **Iteration note:** R1 approved: specific heading.

### faq__does-sweepr-deepblock-work-on-firefox-AT4 (h3 + Key Facts list, `website/faq/does-sweepr-deepblock-work-on-firefox.html:144-148`)
- **Before:** Key Facts at a Glance: "Live on Mozilla Add-ons for desktop and Android." "Needs Firefox 128.0 or newer." "Included in the same 5-device Pro license."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion after checking no unique fact is lost.

### faq__does-sweepr-deepblock-work-on-firefox-AT5 (next-step section h2 + intro, `website/faq/does-sweepr-deepblock-work-on-firefox.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Install on Firefox / Get it from Mozilla Add-ons. Your 7-day trial starts on install, no card.
- **Iteration note:** R1 approved: task-specific next step.
