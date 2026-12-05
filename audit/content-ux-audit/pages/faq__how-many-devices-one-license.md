# /faq/how-many-devices-one-license (website/faq/how-many-devices-one-license.html)

**Grade: C**  
Pillars: A C, B C, C C, D C, E C

**Rationale:** Matches the canonical 5-device fact and the portal really has a Remove button (website/login.html:410-416) and a 7-day offline grace (extension/background.js:33). But the lede says "browser or device slots" while each browser install takes a slot (device_id is per extension install), so a reader with Chrome and Edge on one laptop gets the wrong answer; the hub card repeats the ambiguity.

**Summary:** Right number, ambiguous unit. Say "5 browsers" and show what counts as one.

## AI tells and copy rewrites
### faq__how-many-devices-one-license-AT1 (Hedged/neutral) [status: final]
- Location: `website/faq/how-many-devices-one-license.html:137` (lede)
- Before: "I include up to 5 browser or device slots on every Sweepr DeepBlock Pro key with zero extra fees."
- Draft: "One Pro key covers 5 browsers at once. Each browser you install it in uses one slot, so Chrome and Edge on the same laptop count as 2."
- Round 1: verdict approved. Critic: Pass: the slot rule is true (each install gets its own ext_db_ ID, background.js:533-544).
- Final: "One Pro key covers 5 browsers at once. Each browser you install it in uses one slot, so Chrome and Edge on the same laptop count as 2."
- Iteration note: R1 approved: added the per-browser slot rule people get wrong.

### faq__how-many-devices-one-license-AT2 (Filler) [status: final]
- Location: `website/faq/how-many-devices-one-license.html:143` (body paragraph 2)
- Before: "If you buy a new laptop, sign into my /login portal and drop an old slot in one click. Your key also works offline for 7 days."
- Draft: "New laptop? Sign in at sweeprdeepblock.com/login and click Remove next to the old one. Your key keeps working for 7 days without internet."
- Round 1: verdict approved. Critic: Pass: 'Remove' button verified (login.html:411); 7-day offline grace verified (OFFLINE_GRACE_MS, background.js:33).
- Final: "New laptop? Sign in at sweeprdeepblock.com/login and click Remove next to the old one. Your key keeps working for 7 days without internet."
- Iteration note: R1 approved after checking the portal label and offline window.

### faq__how-many-devices-one-license-AT3 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-many-devices-one-license.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "Which browsers count, and how to swap one"
- Round 1: verdict approved. Critic: Pass.
- Final: "Which browsers count, and how to swap one"
- Iteration note: R1 approved.

### faq__how-many-devices-one-license-AT4 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-many-devices-one-license.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "5 active browser installs per Pro license key." "Works on Windows, Mac, Linux, and Firefox Android." "Swap or drop old devices anytime inside /login.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete duplicate list.
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion.

### faq__how-many-devices-one-license-AT5 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/how-many-devices-one-license.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Manage your 5 slots / Sign in to the Customer Portal to see and remove devices."
- Round 1: verdict approved. Critic: Pass: task-specific next step.
- Final: "Manage your 5 slots / Sign in to the Customer Portal to see and remove devices."
- Iteration note: R1 approved.

## Proof of work to add
- Annotated screenshot of the portal Linked Devices list (website/login.html:207, 395-404) showing 3 of 5 used with one Remove button highlighted.

## Content / UX writing issues
- **Front-Load Information** (Needs Work): website/faq/how-many-devices-one-license.html:137 'browser or device slots'; hub website/faq/index.html:151 'browsers or devices'; website/pricing.html:464 'up to 5 browsers'. Fix: AT1 draft: one unit (browsers) with an example.
- **Eliminate Redundancy** (Needs Work): website/faq/how-many-devices-one-license.html:144-148 'Key Facts at a Glance' bullets restate website/faq/how-many-devices-one-license.html:137-143; JSON-LD at website/faq/how-many-devices-one-license.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/how-many-devices-one-license.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/how-many-devices-one-license.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): website/faq/how-many-devices-one-license.html:153 'Try or Compare Sweepr DeepBlock Next', website/faq/how-many-devices-one-license.html:156 'Start 7-Day Free Trial', mobile sticky bar website/faq/how-many-devices-one-license.html:197-200 '14-Day Money-Back Guarantee' + 'Install Now', drawer badge website/faq/how-many-devices-one-license.html:119 'Save 50%'. Fix: On billing and support answers the tone must be calm and done-for-you. Swap the sales block for a support block (portal, refund policy, email) and hide the sticky install bar (see actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/how-many-devices-one-license.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__how-many-devices-one-license.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/how-many-devices-one-license.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/how-many-devices-one-license.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).
- **Mental Model** (Needs Work): website/faq/how-many-devices-one-license.html:137 'device' vs per-browser device_id (extension/background.js getOrCreateDeviceId). Fix: Define a slot as one browser install.

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__how-many-devices-one-license.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__how-many-devices-one-license.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- Does not say whether the Complete Suite's VPN and Cleaner share the same 5 slots (website/faq/how-many-devices-one-license.html:137-148; website/pricing.html:292 'for 5 devices'). Fix: Confirm in server.js licensing and add one sentence; do not guess.

## SaaS lifecycle
- **Adoption**: Portal Remove button is 11px text with py-1 padding, a small tap target for the exact task this page sends people to do (website/login.html:410 class 'px-2.5 py-1 ... text-[11px]'). Fix: login.html:410 use 'min-h-[44px] px-4 text-sm'.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/how-many-devices-one-license.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/how-many-devices-one-license.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/how-many-devices-one-license.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'

## What to delete / cut
- website/faq/how-many-devices-one-license.html:144-148 Key Facts list.
- website/faq/how-many-devices-one-license.html:157-162 buttons (Test Lab, Benchmarks, vs pages, RAM calculator) unrelated to licences.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/how-many-devices-one-license.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/how-many-devices-one-license.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CL-2026-12-04**: Swap the 'Start 7-Day Free Trial' primary CTA at website/faq/how-many-devices-one-license.html:156 for a support action on this billing/support page. Why: Sales CTA on a cancel/refund/billing answer is the wrong tone at the Retention stage.
- **CRM-install-param**: Hide #mobileStickyDownloadBtn (/download?install=1, website/faq/how-many-devices-one-license.html:199) on this page via a body class, or swap it for a /login link. Why: Install prompt on a support-intent page; the param stays intact on every other page.

## Actions
- **P1** Define a slot as one browser (files: website/faq/how-many-devices-one-license.html, website/faq/index.html; pillar B; Front-Load Information; effort Low, impact Med): AT1-AT2 drafts; hub card index.html:151 'One Pro key covers 5 browsers at once.'
- **P1** Enlarge portal Remove button (files: website/login.html; pillar D; Fitts's Law; effort Low, impact Med): login.html:410 className 'min-h-[44px] px-4 rounded-lg bg-red-50 ... text-sm font-bold'.
- **P1** Support-style ending (files: website/faq/how-many-devices-one-license.html; pillar D; Peak-End Rule; effort Low, impact Low): Primary 'Open the Customer Portal' -> /login, text link 'Compare Pro Plans'.
- **P2** Remove FAQPage JSON-LD (files: website/faq/how-many-devices-one-license.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/how-many-devices-one-license.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/how-many-devices-one-license.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/how-many-devices-one-license.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/how-many-devices-one-license.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/how-many-devices-one-license.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__how-many-devices-one-license-AT1 (lede, `website/faq/how-many-devices-one-license.html:137`)
- **Before:** I include up to 5 browser or device slots on every Sweepr DeepBlock Pro key with zero extra fees.
- **Final:** One Pro key covers 5 browsers at once. Each browser you install it in uses one slot, so Chrome and Edge on the same laptop count as 2.
- **Iteration note:** R1 approved: added the per-browser slot rule people get wrong.

### faq__how-many-devices-one-license-AT2 (body paragraph 2, `website/faq/how-many-devices-one-license.html:143`)
- **Before:** If you buy a new laptop, sign into my /login portal and drop an old slot in one click. Your key also works offline for 7 days.
- **Final:** New laptop? Sign in at sweeprdeepblock.com/login and click Remove next to the old one. Your key keeps working for 7 days without internet.
- **Iteration note:** R1 approved after checking the portal label and offline window.

### faq__how-many-devices-one-license-AT3 (answer card h2, `website/faq/how-many-devices-one-license.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** Which browsers count, and how to swap one
- **Iteration note:** R1 approved.

### faq__how-many-devices-one-license-AT4 (h3 + Key Facts list, `website/faq/how-many-devices-one-license.html:144-148`)
- **Before:** Key Facts at a Glance: "5 active browser installs per Pro license key." "Works on Windows, Mac, Linux, and Firefox Android." "Swap or drop old devices anytime inside /login."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion.

### faq__how-many-devices-one-license-AT5 (next-step section h2 + intro, `website/faq/how-many-devices-one-license.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Manage your 5 slots / Sign in to the Customer Portal to see and remove devices.
- **Iteration note:** R1 approved.
