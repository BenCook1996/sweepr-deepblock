# /faq/how-auto-reject-cookie-popups-works (website/faq/how-auto-reject-cookie-popups-works.html)

**Grade: C**  
Pillars: A B, B C, C C, D C, E C

**Rationale:** Has a clear engineering opinion (rejecting beats CSS hiding because hiding leaves the scroll lock, line 142) backed by code (extension/content/deepblock-content.js:648-670 scroll-unlock, all_frames:true in manifest). It omits the 5 generic matchers and 9 locales from the canonical facts, says nothing about banners with no Reject All button, uses "mouse wheel" (excludes touch), and duplicates a protected guide.

**Summary:** One of the better answers: a real mechanism and a stance. Add the missing facts and the edge case.

## AI tells and copy rewrites
### faq__how-auto-reject-cookie-popups-works-AT1 (Filler) [status: revise]
- Location: `website/faq/how-auto-reject-cookie-popups-works.html:136` (h1)
- Before: "How Does Auto-Reject Cookie Pop-Ups Work?"
- Draft: "How Does Sweepr DeepBlock Reject Cookie Pop-Ups for You?"
- Round 1: verdict rejected. Critic: C12: drops 'auto-reject', the slug's main term. Write: 'How Does Sweepr DeepBlock Auto-Reject Cookie Pop-Ups?' (51 chars).
  - Revised: "How Does Sweepr DeepBlock Auto-Reject Cookie Pop-Ups?"

### faq__how-auto-reject-cookie-popups-works-AT2 (Hedged/neutral) [status: revise]
- Location: `website/faq/how-auto-reject-cookie-popups-works.html:143` (body paragraph 2)
- Before: "My script opens nested page frames, picks Reject All, and resets page scroll so you can read right away."
- Draft: "My script runs inside every frame on the page, including the hidden ones many banners load from. It clicks Reject All, then removes the scroll lock the banner left behind."
- Round 1: verdict rejected. Critic: C6: 'the hidden ones' is wrong; consent frames are embedded, not hidden. all_frames:true verified (manifest.json:121). Write: 'My script runs inside every frame on the page, including the embedded frames many banners load from. It clicks Reject All, then removes the scroll lock the banner left behind.'
  - Revised: "My script runs inside every frame on the page, including the embedded frames many banners load from. It clicks Reject All, then removes the scroll lock the banner left behind."

### faq__how-auto-reject-cookie-popups-works-AT3 (Feature-not-outcome) [status: final]
- Location: `website/faq/how-auto-reject-cookie-popups-works.html:146` (Key Facts bullet 1)
- Before: "Covers 160 cookie banner tools across UK and EU sites."
- Draft: "Knows 160 named cookie tools plus 5 general patterns, in 9 languages."
- Round 1: verdict approved. Critic: Pass: 160 + 5 + 9 locales all canon.
- Final: "Knows 160 named cookie tools plus 5 general patterns, in 9 languages."
- Iteration note: R1 approved: added the 5 generic matchers and 9 languages.

### faq__how-auto-reject-cookie-popups-works-AT4 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-auto-reject-cookie-popups-works.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "Why rejecting beats hiding"
- Round 1: verdict approved. Critic: Pass: opinionated heading with a stance.
- Final: "Why rejecting beats hiding"
- Iteration note: R1 approved.

### faq__how-auto-reject-cookie-popups-works-AT5 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-auto-reject-cookie-popups-works.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "Covers 160 cookie banner tools across UK and EU sites." "Clicks Reject All instead of just hiding the box." "Fixes page scroll if a banner locks the screen.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete duplicate list.
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion.

### faq__how-auto-reject-cookie-popups-works-AT6 (Swap Test fail, Swap Test fail) [status: revise]
- Location: `website/faq/how-auto-reject-cookie-popups-works.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Watch it reject a banner / See a 30-second clip, then try it free for 7 days."
- Round 1: verdict rejected. Critic: C6 invented: the video at /videos/auto-reject-cookie-banners runs 1:04 (VideoObject duration PT1M04S), not 30 seconds. Write: 'Watch it reject a banner / See it in a 1-minute clip, then try it free for 7 days.'
  - Revised: "Watch it reject a banner / See it in a 1-minute clip, then try it free for 7 days."

## Proof of work to add
- Embed /videos/auto-reject-cookie-banners with date and version.
- Publish the 160 CMP names (from the content script list) behind a details/summary toggle.

## Content / UX writing issues
- **Provide Helpful Microcopy at Friction Points** (Needs Work): website/faq/how-auto-reject-cookie-popups-works.html:137-148 no answer for banners without a Reject All button or sites that break. Fix: Add: 'If a site breaks, press Alt+Shift+S to pause Sweepr DeepBlock on that site.' (manifest.json:55-59). State the no-button behaviour once confirmed in code.
- **Write Conversationally** (Needs Work): website/faq/how-auto-reject-cookie-popups-works.html:142 'your mouse wheel stops scrolling'. Fix: 'the page will not scroll'.
- **Eliminate Redundancy** (Needs Work): website/faq/how-auto-reject-cookie-popups-works.html:144-148 'Key Facts at a Glance' bullets restate website/faq/how-auto-reject-cookie-popups-works.html:137-143; JSON-LD at website/faq/how-auto-reject-cookie-popups-works.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/how-auto-reject-cookie-popups-works.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/how-auto-reject-cookie-popups-works.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/how-auto-reject-cookie-popups-works.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__how-auto-reject-cookie-popups-works.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/how-auto-reject-cookie-popups-works.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/how-auto-reject-cookie-popups-works.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__how-auto-reject-cookie-popups-works.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__how-auto-reject-cookie-popups-works.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- None flagged.

## SaaS lifecycle
- **Adoption**: No recovery step for a broken site (website/faq/how-auto-reject-cookie-popups-works.html:137-148). Fix: Alt+Shift+S sentence above.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/how-auto-reject-cookie-popups-works.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/how-auto-reject-cookie-popups-works.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/how-auto-reject-cookie-popups-works.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- Overlaps /guides/how-to-automatically-reject-cookie-banners-uk (registry SEO-guides__how-to-automatically-reject-cookie-banners-uk) (guide h1 'How to Automatically Reject Cookie Banners Without Breaking Page Scroll'). Fix: Link the guide as the only secondary link; keep this as the short answer.

## What to delete / cut
- website/faq/how-auto-reject-cookie-popups-works.html:144-148 Key Facts list (fold the 160 + 5 + 9 fact into the lede).
- website/faq/how-auto-reject-cookie-popups-works.html:157-162 buttons except the cookie guide link.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/how-auto-reject-cookie-popups-works.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/how-auto-reject-cookie-popups-works.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CL-P2**: Change h1 at website/faq/how-auto-reject-cookie-popups-works.html:136. Why: Grammar ('Auto-Reject Cookie Pop-Ups Work') and plain language.

## Actions
- **P1** Add canonical 160+5+9 fact, edge case and video (files: website/faq/how-auto-reject-cookie-popups-works.html; pillar A; Provide Helpful Microcopy at Friction Points; effort Low, impact Med): AT1-AT3 and the Alt+Shift+S line; embed /videos/auto-reject-cookie-banners.
- **P2** Remove FAQPage JSON-LD (files: website/faq/how-auto-reject-cookie-popups-works.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/how-auto-reject-cookie-popups-works.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/how-auto-reject-cookie-popups-works.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/how-auto-reject-cookie-popups-works.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/how-auto-reject-cookie-popups-works.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/how-auto-reject-cookie-popups-works.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__how-auto-reject-cookie-popups-works-AT1 (h1, `website/faq/how-auto-reject-cookie-popups-works.html:136`)
- **Before:** How Does Auto-Reject Cookie Pop-Ups Work?
- **Final:** How Does Sweepr DeepBlock Auto-Reject Cookie Pop-Ups?
- **Iteration note:** R1 restored 'auto-reject'; R2 approved.

### faq__how-auto-reject-cookie-popups-works-AT2 (body paragraph 2, `website/faq/how-auto-reject-cookie-popups-works.html:143`)
- **Before:** My script opens nested page frames, picks Reject All, and resets page scroll so you can read right away.
- **Final:** My script runs inside every frame on the page, including the embedded frames many banners load from. It clicks Reject All, then removes the scroll lock the banner left behind.
- **Iteration note:** R1 fixed 'hidden' to 'embedded' frames; R2 approved.

### faq__how-auto-reject-cookie-popups-works-AT3 (Key Facts bullet 1, `website/faq/how-auto-reject-cookie-popups-works.html:146`)
- **Before:** Covers 160 cookie banner tools across UK and EU sites.
- **Final:** Knows 160 named cookie tools plus 5 general patterns, in 9 languages.
- **Iteration note:** R1 approved: added the 5 generic matchers and 9 languages.

### faq__how-auto-reject-cookie-popups-works-AT4 (answer card h2, `website/faq/how-auto-reject-cookie-popups-works.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** Why rejecting beats hiding
- **Iteration note:** R1 approved.

### faq__how-auto-reject-cookie-popups-works-AT5 (h3 + Key Facts list, `website/faq/how-auto-reject-cookie-popups-works.html:144-148`)
- **Before:** Key Facts at a Glance: "Covers 160 cookie banner tools across UK and EU sites." "Clicks Reject All instead of just hiding the box." "Fixes page scroll if a banner locks the screen."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion.

### faq__how-auto-reject-cookie-popups-works-AT6 (next-step section h2 + intro, `website/faq/how-auto-reject-cookie-popups-works.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Watch it reject a banner / See it in a 1-minute clip, then try it free for 7 days.
- **Iteration note:** R1 corrected an invented 30-second clip to the real 1-minute video; R2 approved.
