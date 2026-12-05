# /faq/what-is-total-tab-and-ram-tamer (website/faq/what-is-total-tab-and-ram-tamer.html)

**Grade: F**  
Pillars: A D, B C, C C, D D, E F

**Rationale:** The page promises a safety behaviour the code does not have: "sites with typed forms stay open" (line 142) and "without losing form text" (meta, line 15) are not implemented; hibernateInactiveTabs only skips active, pinned, audible and Keep-Site-Awake tabs (extension/background.js:2549-2556), and auto-sleep is on by default in the trial (background.js:992). A user who trusts this answer can lose typed text. It also gives the Windows shortcut only and ends on an unbacked "cool and fast" outcome.

**Summary:** Mechanism is real and specific (10 min, chrome.tabs.discard, Alt+Shift+Z), but the form-safety claim is false and could cost users their work. Correct it or build the feature before launch.

## AI tells and copy rewrites
### faq__what-is-total-tab-and-ram-tamer-AT1 (Filler) [status: final]
- Location: `website/faq/what-is-total-tab-and-ram-tamer.html:136` (h1)
- Before: "What Is Total Tab and RAM Tamer?"
- Draft: "What Is Tab & RAM Tamer in Sweepr DeepBlock?"
- Round 1: verdict approved. Critic: Pass: 'Tab & RAM Tamer' is the canonical name; page is prune-gated, not registry-protected.
- Final: "What Is Tab & RAM Tamer in Sweepr DeepBlock?"
- Iteration note: R1 approved.

### faq__what-is-total-tab-and-ram-tamer-AT2 (Feature-not-outcome) [status: final]
- Location: `website/faq/what-is-total-tab-and-ram-tamer.html:137` (lede)
- Before: "I built Total Tab and RAM Tamer to sleep idle tabs after 10 minutes using native browser discard to free laptop RAM."
- Draft: "Tab & RAM Tamer puts a tab to sleep after 10 minutes without use, so it stops using memory. The tab stays in your tab bar and reloads when you click it."
- Round 1: verdict approved. Critic: Pass: outcome first, true behaviour of chrome.tabs.discard.
- Final: "Tab & RAM Tamer puts a tab to sleep after 10 minutes without use, so it stops using memory. The tab stays in your tab bar and reloads when you click it."
- Iteration note: R1 approved.

### faq__what-is-total-tab-and-ram-tamer-AT3 (Hedged/neutral) [status: final]
- Location: `website/faq/what-is-total-tab-and-ram-tamer.html:142` (body paragraph 1)
- Before: "Press Alt+Shift+Z anytime to trigger my tab-sleep tool right away. Active tabs, pinned tabs, sound tabs, and sites with typed forms stay open."
- Draft: "Press Alt+Shift+Z (Control+Shift+Z on a Mac) to sleep idle tabs now. It skips the tab you are on, pinned tabs, tabs playing sound and any site you set to Keep Site Awake. Sleeping a tab can clear text you typed but did not send, so use Keep Site Awake on webmail and forms."
- Round 1: verdict approved. Critic: Pass: exemptions match background.js:2549-2556; Mac shortcut verified (manifest.json MacCtrl+Shift+Z); honest about lost form text.
- Final: "Press Alt+Shift+Z (Control+Shift+Z on a Mac) to sleep idle tabs now. It skips the tab you are on, pinned tabs, tabs playing sound and any site you set to Keep Site Awake. Sleeping a tab can clear text you typed but did not send, so use Keep Site Awake on webmail and forms."
- Iteration note: R1 approved: replaced the false 'typed forms stay open' with the real exemptions and a warning.

### faq__what-is-total-tab-and-ram-tamer-AT4 (Hype adjective, Swap Test fail) [status: final]
- Location: `website/faq/what-is-total-tab-and-ram-tamer.html:143` (body paragraph 2)
- Before: "Extension RAM itself stays light at around 41,924K in Chrome Task Manager, so your laptop stays cool and fast."
- Draft: "In my test, the extension itself used 41,924K in Chrome Task Manager. How much memory you get back depends on how many tabs you leave open. My RAM calculator gives you an estimate."
- Round 1: verdict approved. Critic: Pass: the 41,924K figure is existing, owned evidence (videos/tab-ram-tamer-demo); hype removed and framed as 'my test'.
- Final: "In my test, the extension itself used 41,924K in Chrome Task Manager. How much memory you get back depends on how many tabs you leave open. My RAM calculator gives you an estimate."
- Iteration note: R1 approved: 'stays cool and fast' replaced with a sourced number.

### faq__what-is-total-tab-and-ram-tamer-AT5 (Hedged/neutral) [status: final]
- Location: `website/faq/what-is-total-tab-and-ram-tamer.html:146-147` (Key Facts bullets)
- Before: "Sleeps idle tabs automatically after 10 minutes. / Skips pinned tabs, sound tabs, and active forms."
- Draft: "Works on Chrome, Edge, Brave, Opera and Firefox desktop. Not on Firefox for Android, which does not let add-ons sleep tabs."
- Round 1: verdict approved. Critic: Pass: honest platform limit.
- Final: "Works on Chrome, Edge, Brave, Opera and Firefox desktop. Not on Firefox for Android, which does not let add-ons sleep tabs."
- Iteration note: R1 approved.

### faq__what-is-total-tab-and-ram-tamer-AT6 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/what-is-total-tab-and-ram-tamer.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "What it skips, and what it cannot do"
- Round 1: verdict approved. Critic: Pass.
- Final: "What it skips, and what it cannot do"
- Iteration note: R1 approved.

### faq__what-is-total-tab-and-ram-tamer-AT7 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/what-is-total-tab-and-ram-tamer.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "Sleeps idle tabs automatically after 10 minutes." "Skips pinned tabs, sound tabs, and active forms." "Instant manual snooze with Alt+Shift+Z.""
- Draft: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Round 1: verdict approved. Critic: Pass: delete duplicate list.
- Final: "Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning."
- Iteration note: R1 approved deletion.

### faq__what-is-total-tab-and-ram-tamer-AT8 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/what-is-total-tab-and-ram-tamer.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "See how much RAM you could free / Enter your tab count in my RAM calculator, or watch the 10-minute sleep in the demo video."
- Round 1: verdict approved. Critic: Pass: calculator and demo video both exist.
- Final: "See how much RAM you could free / Enter your tab count in my RAM calculator, or watch the 10-minute sleep in the demo video."
- Iteration note: R1 approved.

## Proof of work to add
- A real before/after Chrome Task Manager screenshot pair on one stated test (e.g. 30 named tabs, 10 minutes idle), with total browser memory before and after; place under the lede. Existing /videos/tab-ram-tamer-demo shows the 41,924K footprint but not the savings.
- If you want to keep the form promise, build it: a content-script check for dirty inputs/textarea that sets tab.autoDiscardable=false, then show a 10-second clip of a half-typed form surviving.

## Content / UX writing issues
- **Provide Helpful Microcopy at Friction Points** (Fail): website/faq/what-is-total-tab-and-ram-tamer.html:142 'sites with typed forms stay open' and website/faq/what-is-total-tab-and-ram-tamer.html:15 'without losing form text' vs extension/background.js:2549-2556 (no form check). Fix: AT3 draft: state the real skip list and tell users to use Keep Site Awake (extension/popup.js:383 label).
- **Focus on User Outcomes, Not Features** (Needs Work): website/faq/what-is-total-tab-and-ram-tamer.html:143 quotes the extension's own memory, not the memory the user gets back. Fix: AT4 draft plus the before/after proof.
- **Use Plain, Everyday Language** (Needs Work): website/faq/what-is-total-tab-and-ram-tamer.html:137 'native browser discard'. Fix: 'puts a tab to sleep ... reloads when you click it' (AT2).
- **Eliminate Redundancy** (Needs Work): website/faq/what-is-total-tab-and-ram-tamer.html:144-148 'Key Facts at a Glance' bullets restate website/faq/what-is-total-tab-and-ram-tamer.html:137-143; JSON-LD at website/faq/what-is-total-tab-and-ram-tamer.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/what-is-total-tab-and-ram-tamer.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/what-is-total-tab-and-ram-tamer.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/what-is-total-tab-and-ram-tamer.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__what-is-total-tab-and-ram-tamer.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/what-is-total-tab-and-ram-tamer.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/what-is-total-tab-and-ram-tamer.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).
- **Error Prevention** (Fail): Auto-sleep defaults on in trial (extension/background.js:992 autoRamTamer) with no unsaved-input check (background.js:2549-2570). Fix: Before discarding, skip tabs where the content script reports a non-empty, unsent input; until built, change the copy.
- **Mental Model** (Needs Work): extension/manifest.json:63-65 Mac shortcut is MacCtrl+Shift+Z; page says only Alt+Shift+Z. Fix: Give both shortcuts.

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__what-is-total-tab-and-ram-tamer.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__what-is-total-tab-and-ram-tamer.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- Page does not say the feature is Pro-only after the trial or that it is unavailable on Firefox for Android (extension/background.js:2523-2532 (requiresPro; 'not supported on this mobile browser')). Fix: Add AT5 bullet and 'Included in Pro and the 7-day trial.'

## SaaS lifecycle
- **Adoption**: Users are not told how to protect a site from sleeping, so the first lost draft becomes an uninstall (no mention of Keep Site Awake in website/faq/what-is-total-tab-and-ram-tamer.html:137-148). Fix: AT3 draft names the Keep Site Awake button.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/what-is-total-tab-and-ram-tamer.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/what-is-total-tab-and-ram-tamer.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/what-is-total-tab-and-ram-tamer.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- Feature name differs from the canonical 'Tab & RAM Tamer' and from the site majority 'Total Tab & RAM Tamer' (website/faq/what-is-total-tab-and-ram-tamer.html:136; 'Total Tab and RAM Tamer' in 10 files vs 'Total Tab &amp; RAM Tamer' in 100 (grep website/)). Fix: Pick one name site-wide ('Tab & RAM Tamer'); keep the slug.

## What to delete / cut
- website/faq/what-is-total-tab-and-ram-tamer.html:143 clause 'so your laptop stays cool and fast' (unbacked).
- website/faq/what-is-total-tab-and-ram-tamer.html:157-162 buttons except RAM Calculator (keep that one as the secondary action).
- website/faq/what-is-total-tab-and-ram-tamer.html:144-148 Key Facts list (repeats paragraphs; replaced by AT5).

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/what-is-total-tab-and-ram-tamer.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/what-is-total-tab-and-ram-tamer.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CL-P2**: Change h1 (website/faq/what-is-total-tab-and-ram-tamer.html:136), title and meta description (website/faq/what-is-total-tab-and-ram-tamer.html:15) to the canonical feature name and drop 'without losing form text'. Why: Meta makes a false safety claim; naming drifts from canonical facts (CL-notes-SOT).

## Actions
- **P0** Remove the false form-safety claim (files: website/faq/what-is-total-tab-and-ram-tamer.html, website/faq/index.html; pillar E; Error Prevention; effort Low, impact High): Replace website/faq/what-is-total-tab-and-ram-tamer.html:142 with AT3, meta at website/faq/what-is-total-tab-and-ram-tamer.html:15 with 'Tab & RAM Tamer puts tabs to sleep after 10 idle minutes to free memory. Pinned, playing and Keep Site Awake tabs are skipped.' Tribunal CL-P2.
- **P1** Build the unsaved-input guard (files: extension/background.js, extension/content/deepblock-content.js; pillar E; Error Prevention; effort Med, impact High): Content script tracks input/textarea/contenteditable edits and messages the background; hibernateInactiveTabs (background.js:2549) skips flagged tab IDs. Then the original claim becomes true.
- **P1** Add before/after memory proof and Mac shortcut (files: website/faq/what-is-total-tab-and-ram-tamer.html; pillar A; Focus on User Outcomes, Not Features; effort Med, impact Med): Task Manager before/after pair; AT3 and AT4 drafts.
- **P2** Remove FAQPage JSON-LD (files: website/faq/what-is-total-tab-and-ram-tamer.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/what-is-total-tab-and-ram-tamer.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/what-is-total-tab-and-ram-tamer.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/what-is-total-tab-and-ram-tamer.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/what-is-total-tab-and-ram-tamer.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/what-is-total-tab-and-ram-tamer.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__what-is-total-tab-and-ram-tamer-AT1 (h1, `website/faq/what-is-total-tab-and-ram-tamer.html:136`)
- **Before:** What Is Total Tab and RAM Tamer?
- **Final:** What Is Tab & RAM Tamer in Sweepr DeepBlock?
- **Iteration note:** R1 approved.

### faq__what-is-total-tab-and-ram-tamer-AT2 (lede, `website/faq/what-is-total-tab-and-ram-tamer.html:137`)
- **Before:** I built Total Tab and RAM Tamer to sleep idle tabs after 10 minutes using native browser discard to free laptop RAM.
- **Final:** Tab & RAM Tamer puts a tab to sleep after 10 minutes without use, so it stops using memory. The tab stays in your tab bar and reloads when you click it.
- **Iteration note:** R1 approved.

### faq__what-is-total-tab-and-ram-tamer-AT3 (body paragraph 1, `website/faq/what-is-total-tab-and-ram-tamer.html:142`)
- **Before:** Press Alt+Shift+Z anytime to trigger my tab-sleep tool right away. Active tabs, pinned tabs, sound tabs, and sites with typed forms stay open.
- **Final:** Press Alt+Shift+Z (Control+Shift+Z on a Mac) to sleep idle tabs now. It skips the tab you are on, pinned tabs, tabs playing sound and any site you set to Keep Site Awake. Sleeping a tab can clear text you typed but did not send, so use Keep Site Awake on webmail and forms.
- **Iteration note:** R1 approved: replaced the false 'typed forms stay open' with the real exemptions and a warning.

### faq__what-is-total-tab-and-ram-tamer-AT4 (body paragraph 2, `website/faq/what-is-total-tab-and-ram-tamer.html:143`)
- **Before:** Extension RAM itself stays light at around 41,924K in Chrome Task Manager, so your laptop stays cool and fast.
- **Final:** In my test, the extension itself used 41,924K in Chrome Task Manager. How much memory you get back depends on how many tabs you leave open. My RAM calculator gives you an estimate.
- **Iteration note:** R1 approved: 'stays cool and fast' replaced with a sourced number.

### faq__what-is-total-tab-and-ram-tamer-AT5 (Key Facts bullets, `website/faq/what-is-total-tab-and-ram-tamer.html:146-147`)
- **Before:** Sleeps idle tabs automatically after 10 minutes. / Skips pinned tabs, sound tabs, and active forms.
- **Final:** Works on Chrome, Edge, Brave, Opera and Firefox desktop. Not on Firefox for Android, which does not let add-ons sleep tabs.
- **Iteration note:** R1 approved.

### faq__what-is-total-tab-and-ram-tamer-AT6 (answer card h2, `website/faq/what-is-total-tab-and-ram-tamer.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** What it skips, and what it cannot do
- **Iteration note:** R1 approved.

### faq__what-is-total-tab-and-ram-tamer-AT7 (h3 + Key Facts list, `website/faq/what-is-total-tab-and-ram-tamer.html:144-148`)
- **Before:** Key Facts at a Glance: "Sleeps idle tabs automatically after 10 minutes." "Skips pinned tabs, sound tabs, and active forms." "Instant manual snooze with Alt+Shift+Z."
- **Final:** Delete the heading and list. The three bullets repeat the two paragraphs above them word for word in meaning.
- **Iteration note:** R1 approved deletion.

### faq__what-is-total-tab-and-ram-tamer-AT8 (next-step section h2 + intro, `website/faq/what-is-total-tab-and-ram-tamer.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** See how much RAM you could free / Enter your tab count in my RAM calculator, or watch the 10-minute sleep in the demo video.
- **Iteration note:** R1 approved.
