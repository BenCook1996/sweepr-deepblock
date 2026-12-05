# /faq/14-day-refund-policy (website/faq/14-day-refund-policy.html)

**Grade: C**  
Pillars: A C, B C, C C, D C, E C

**Rationale:** The answer is front-loaded and matches the canonical 14-day refund, and the sole-trader handling detail passes the Swap Test. It drops two facts from /refund that matter most to someone asking (accidental-renewal refunds, website/refund.html:221; key deactivation, website/refund.html:236), uses US "business day" against the policy's "working day", and ends on a trial upsell.

**Summary:** Accurate but thinner than /refund, which it duplicates; either enrich it with the renewal and key rules or fold it into /refund at the gate.

## AI tells and copy rewrites
### faq__14-day-refund-policy-AT1 (Hedged/neutral) [status: final]
- Location: `website/faq/14-day-refund-policy.html:137` (lede)
- Before: "Every paid plan comes with a 14-day full refund promise. Email support@sweeprdeepblock.com within 14 days of purchase."
- Draft: "Email support@sweeprdeepblock.com within 14 days of buying and I will refund 100% of what you paid. You do not need to give a reason."
- Round 1: verdict approved. Critic: Pass: front-loaded action, 'no reason needed' matches refund.html:202 ('for any reason').
- Final: "Email support@sweeprdeepblock.com within 14 days of buying and I will refund 100% of what you paid. You do not need to give a reason."
- Iteration note: R1 approved: action-first lede, added the no-reason fact.

### faq__14-day-refund-policy-AT2 (Filler) [status: final]
- Location: `website/faq/14-day-refund-policy.html:142` (body paragraph 1)
- Before: "I read and process every refund email myself within 1 business day. I never ask for screenshots or force long support chats."
- Draft: "I read every refund email myself and send the money back within 1 working day. Write from your checkout email so I can find your receipt fast."
- Round 1: verdict approved. Critic: Pass: 1 working day matches refund policy; helpful microcopy about the checkout email.
- Final: "I read every refund email myself and send the money back within 1 working day. Write from your checkout email so I can find your receipt fast."
- Iteration note: R1 approved: dropped the defensive 'never ask for screenshots' line for a useful tip.

### faq__14-day-refund-policy-AT3 (Hedged/neutral) [status: revise]
- Location: `website/faq/14-day-refund-policy.html:143` (body paragraph 2)
- Before: "Once I send the refund via Stripe or PayPal, funds normally reach your bank card within 3 to 5 business days."
- Draft: "Your bank or PayPal then takes 3 to 5 working days to show it. When the refund clears, your Pro key stops working on all 5 devices."
- Round 1: verdict rejected. Critic: C6 timing: the key stops when I send a full refund, not when it clears. server.js:5581-5600 deletes the licence on Stripe's charge.refunded event, and only for a full refund. Write: 'Your bank or PayPal then takes 3 to 5 working days to show it. Your Pro key stops working when I send the refund.'
  - Revised: "Your bank or PayPal then takes 3 to 5 working days to show it. Your Pro key stops working when I send the refund."

### faq__14-day-refund-policy-AT4 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/14-day-refund-policy.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "Renewals, timing and your key"
- Round 1: verdict approved. Critic: Pass: specific heading that says what follows.
- Final: "Renewals, timing and your key"
- Iteration note: R1 approved: generic 'Full Answer and Verified Details' replaced.

### faq__14-day-refund-policy-AT5 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/14-day-refund-policy.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "100% full refund within 14 calendar days." "Processed by Benjamin Cook in 1 business day." "Applies to monthly, 6-month, annual, and Suite plans.""
- Draft: "Replace with one useful bullet the page lacks: "Renewed by mistake? Write to me within 14 days, before you use it, and I refund the renewal in full.""
- Round 1: verdict approved. Critic: Pass: keeps the 'before you use it' condition from refund.html:221.
- Final: "Replace with one useful bullet the page lacks: "Renewed by mistake? Write to me within 14 days, before you use it, and I refund the renewal in full.""
- Iteration note: R1 approved: three repeated facts replaced with the one missing rule.

### faq__14-day-refund-policy-AT6 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/14-day-refund-policy.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Need something else? / Cancel renewal in 1 click in the Customer Portal, or read the full Refund Policy."
- Round 1: verdict approved. Critic: Pass: calm, no trial upsell on a refund page.
- Final: "Need something else? / Cancel renewal in 1 click in the Customer Portal, or read the full Refund Policy."
- Iteration note: R1 approved: removed the sales block from a refund answer.

### faq__14-day-refund-policy-AT7 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/14-day-refund-policy.html:156` (primary CTA)
- Before: "Start 7-Day Free Trial"
- Draft: "Read the full Refund Policy"
- Round 1: verdict approved. Critic: Pass: CTA fits the reader's task.
- Final: "Read the full Refund Policy"
- Iteration note: R1 approved: 'Start 7-Day Free Trial' swapped for the policy link.

## Proof of work to add
- A redacted real refund timeline (request time, refund sent time, Stripe refund ID masked) from your own records, shown as a 3-row table under the lede. Do not mock one up; use a real case or leave it out.

## Content / UX writing issues
- **Provide Helpful Microcopy at Friction Points** (Fail): website/faq/14-day-refund-policy.html:137-143 omits accidental renewals (website/refund.html:221) and that the key stops on refund (website/refund.html:236). Fix: Add AT3 and AT5 drafts.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): website/faq/14-day-refund-policy.html:142 'business day' and website/faq/14-day-refund-policy.html:143 'bank card' vs website/refund.html:230 'working day' and PayPal refunds going to a PayPal balance. Fix: Use 'working day' and 'Your bank or PayPal' (AT2, AT3).
- **Eliminate Redundancy** (Needs Work): website/faq/14-day-refund-policy.html:144-148 'Key Facts at a Glance' bullets restate website/faq/14-day-refund-policy.html:137-143; JSON-LD at website/faq/14-day-refund-policy.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/14-day-refund-policy.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/14-day-refund-policy.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): website/faq/14-day-refund-policy.html:153 'Try or Compare Sweepr DeepBlock Next', website/faq/14-day-refund-policy.html:156 'Start 7-Day Free Trial', mobile sticky bar website/faq/14-day-refund-policy.html:197-200 '14-Day Money-Back Guarantee' + 'Install Now', drawer badge website/faq/14-day-refund-policy.html:119 'Save 50%'. Fix: On billing and support answers the tone must be calm and done-for-you. Swap the sales block for a support block (portal, refund policy, email) and hide the sticky install bar (see actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/14-day-refund-policy.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__14-day-refund-policy.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/14-day-refund-policy.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/14-day-refund-policy.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).
- **Peak-End Rule** (Fail): website/faq/14-day-refund-policy.html:152-162 the page ends on a sales grid; mobile ends on fixed 'Install Now' bar website/faq/14-day-refund-policy.html:199. Fix: End support pages on the support action (portal link, refund policy, email) and nothing else.

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__14-day-refund-policy.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__14-day-refund-policy.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }

## Privacy and pricing
- FAQ says '100% full refund' unconditionally; the policy says 'approved refunds' (website/faq/14-day-refund-policy.html:146 vs website/refund.html:191,230). Fix: Align both: if every request inside 14 days is approved, change refund.html to 'I refund every request made within 14 days'; otherwise state the condition here.

## SaaS lifecycle
- **Retention/Renewal**: Refund answer does not link the 1-click cancel, so a user may refund but leave renewal on, or the reverse (no /login link in website/faq/14-day-refund-policy.html:137-148). Fix: Closing block primary 'Read the full Refund Policy' (/refund), secondary 'Cancel renewal in the portal' (/login).

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/14-day-refund-policy.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/14-day-refund-policy.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/14-day-refund-policy.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- Duplicates the indexed /refund page on the same query (website/refund.html:173 h1 '14-Day Refund & Cancel Policy'; registry SEO-refund). Fix: At gate review, prefer 301 /faq/14-day-refund-policy -> /refund and link the hub card to /refund#refund.

## What to delete / cut
- website/faq/14-day-refund-policy.html:157-162 six secondary buttons unrelated to refunds.
- website/faq/14-day-refund-policy.html:144-148 Key Facts list (repeats lede).
- website/faq/14-day-refund-policy.html:194-202 mobile 'Install Now' sticky bar on this page.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/14-day-refund-policy.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/14-day-refund-policy.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CL-2026-12-04**: Swap the 'Start 7-Day Free Trial' primary CTA at website/faq/14-day-refund-policy.html:156 for a support action on this billing/support page. Why: Sales CTA on a cancel/refund/billing answer is the wrong tone at the Retention stage.
- **CRM-install-param**: Hide #mobileStickyDownloadBtn (/download?install=1, website/faq/14-day-refund-policy.html:199) on this page via a body class, or swap it for a /login link. Why: Install prompt on a support-intent page; the param stays intact on every other page.
- **SEO-refund**: Fold this FAQ into /refund with a 301 when the Prune-Before-Launch Gate is reviewed. Why: Two pages answering the same refund query split signals; /refund is the stronger, protected page.
- **CL-P0-3**: Drop /faq/14-day-refund-policy from the held set instead of launching it. Why: Prune-before-launch: thin duplicate.

## Actions
- **P1** Add renewal and key-deactivation rules, fix wording (files: website/faq/14-day-refund-policy.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low, impact Med): Apply AT1-AT5 drafts; 'working day'; 'Your bank or PayPal'.
- **P1** Support ending instead of upsell (files: website/faq/14-day-refund-policy.html; pillar D; Peak-End Rule; effort Low, impact Med): Next-step block: h2 'Need something else?', primary 'Read the full Refund Policy' -> /refund, text link 'Cancel renewal in the portal' -> /login; hide sticky install bar via body.support-intent.
- **P2** Decide merge into /refund at gate (files: website/faq/14-day-refund-policy.html, website/refund.html; pillar E; Occam's Razor; effort Low, impact Med): Tribunal SEO-refund / CL-P0-3: 301 to /refund if kept thin.
- **P2** Remove FAQPage JSON-LD (files: website/faq/14-day-refund-policy.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/14-day-refund-policy.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/14-day-refund-policy.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/14-day-refund-policy.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/14-day-refund-policy.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/14-day-refund-policy.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__14-day-refund-policy-AT1 (lede, `website/faq/14-day-refund-policy.html:137`)
- **Before:** Every paid plan comes with a 14-day full refund promise. Email support@sweeprdeepblock.com within 14 days of purchase.
- **Final:** Email support@sweeprdeepblock.com within 14 days of buying and I will refund 100% of what you paid. You do not need to give a reason.
- **Iteration note:** R1 approved: action-first lede, added the no-reason fact.

### faq__14-day-refund-policy-AT2 (body paragraph 1, `website/faq/14-day-refund-policy.html:142`)
- **Before:** I read and process every refund email myself within 1 business day. I never ask for screenshots or force long support chats.
- **Final:** I read every refund email myself and send the money back within 1 working day. Write from your checkout email so I can find your receipt fast.
- **Iteration note:** R1 approved: dropped the defensive 'never ask for screenshots' line for a useful tip.

### faq__14-day-refund-policy-AT3 (body paragraph 2, `website/faq/14-day-refund-policy.html:143`)
- **Before:** Once I send the refund via Stripe or PayPal, funds normally reach your bank card within 3 to 5 business days.
- **Final:** Your bank or PayPal then takes 3 to 5 working days to show it. Your Pro key stops working when I send the refund.
- **Iteration note:** R1 fixed when the key stops (on refund, not clearance); R2 approved.

### faq__14-day-refund-policy-AT4 (answer card h2, `website/faq/14-day-refund-policy.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** Renewals, timing and your key
- **Iteration note:** R1 approved: generic 'Full Answer and Verified Details' replaced.

### faq__14-day-refund-policy-AT5 (h3 + Key Facts list, `website/faq/14-day-refund-policy.html:144-148`)
- **Before:** Key Facts at a Glance: "100% full refund within 14 calendar days." "Processed by Benjamin Cook in 1 business day." "Applies to monthly, 6-month, annual, and Suite plans."
- **Final:** Replace with one useful bullet the page lacks: "Renewed by mistake? Write to me within 14 days, before you use it, and I refund the renewal in full."
- **Iteration note:** R1 approved: three repeated facts replaced with the one missing rule.

### faq__14-day-refund-policy-AT6 (next-step section h2 + intro, `website/faq/14-day-refund-policy.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Need something else? / Cancel renewal in 1 click in the Customer Portal, or read the full Refund Policy.
- **Iteration note:** R1 approved: removed the sales block from a refund answer.

### faq__14-day-refund-policy-AT7 (primary CTA, `website/faq/14-day-refund-policy.html:156`)
- **Before:** Start 7-Day Free Trial
- **Final:** Read the full Refund Policy
- **Iteration note:** R1 approved: 'Start 7-Day Free Trial' swapped for the policy link.
