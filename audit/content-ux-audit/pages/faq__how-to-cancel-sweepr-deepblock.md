# /faq/how-to-cancel-sweepr-deepblock (website/faq/how-to-cancel-sweepr-deepblock.html)

**Grade: C**  
Pillars: A C, B C, C C, D D, E D

**Rationale:** The first sentence answers the question and matches the canonical 1-click /login cancel, so the core is right. But it misnames the sign-in step (the portal uses a 6-digit email code, login.html:165-176), skips the three most common cancel traps (trial users, uninstall is not cancel, intro-month renewal), and ends a cancellation answer on a 7-button sales grid plus an "Install Now" sticky bar.

**Summary:** Correct, calm one-line answer wrapped in a sales template. Fix the sign-in detail, add the three traps, and replace upsells with a support ending.

## AI tells and copy rewrites
### faq__how-to-cancel-sweepr-deepblock-AT1 (Hedged/neutral) [status: final]
- Location: `website/faq/how-to-cancel-sweepr-deepblock.html:137` (lede (answer sentence))
- Before: "Open /login, sign in with your checkout email, and click Cancel Auto-Renewal. Your renewal stops in one click."
- Draft: "Sign in at sweeprdeepblock.com/login with your checkout email and the 6-digit code I send you, then click 1-Click Cancel Auto-Renewal. You will not be charged again, and Pro keeps working until your paid time ends."
- Round 1: verdict approved. Critic: Pass: button label and 6-digit code verified (login.html:232, 176); paid time continues (login.html:360).
- Final: "Sign in at sweeprdeepblock.com/login with your checkout email and the 6-digit code I send you, then click 1-Click Cancel Auto-Renewal. You will not be charged again, and Pro keeps working until your paid time ends."
- Iteration note: R1 approved after matching the portal's exact button label.

### faq__how-to-cancel-sweepr-deepblock-AT2 (Filler) [status: revise]
- Location: `website/faq/how-to-cancel-sweepr-deepblock.html:142` (body paragraph 1)
- Before: "I never hide cancel buttons behind chat bots, phone calls, or pop-ups. Your current paid time stays active until the end of your term."
- Draft: "The portal then shows "Auto-renew cancelled (active until term end)". When your paid time ends, Pro tools and ad blocking pause. You can restart any time from the pricing page."
- Round 1: verdict rejected. Critic: C11 upsell in cancel copy: cut 'You can restart any time from the pricing page.' Status text verified (login.html:360). Write: 'The portal then shows "Auto-renew cancelled (active until term end)". When your paid time ends, Pro tools and ad blocking switch off.'
  - Revised: "The portal then shows "Auto-renew cancelled (active until term end)". When your paid time ends, Pro tools and ad blocking switch off."

### faq__how-to-cancel-sweepr-deepblock-AT3 (Filler) [status: final]
- Location: `website/faq/how-to-cancel-sweepr-deepblock.html:143` (body paragraph 2)
- Before: "If you bought within the last 14 days, email me at support@sweeprdeepblock.com for a full refund."
- Draft: "Bought in the last 14 days? Email support@sweeprdeepblock.com from your checkout email and I will refund you in full as well."
- Round 1: verdict approved. Critic: Pass: calm, true.
- Final: "Bought in the last 14 days? Email support@sweeprdeepblock.com from your checkout email and I will refund you in full as well."
- Iteration note: R1 approved.

### faq__how-to-cancel-sweepr-deepblock-AT4 (Filler, Swap Test fail) [status: revise]
- Location: `website/faq/how-to-cancel-sweepr-deepblock.html:141` (answer card h2)
- Before: "Full Answer and Verified Details"
- Draft: "Before you cancel: 3 quick checks"
- Round 1: verdict rejected. Critic: C11: 'Before you cancel' reads as a retention gate on a cancel page. Write a neutral heading: '3 things to know about cancelling'.
  - Revised: "3 things to know about cancelling"

### faq__how-to-cancel-sweepr-deepblock-AT5 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-to-cancel-sweepr-deepblock.html:144-148` (h3 + Key Facts list)
- Before: "Key Facts at a Glance: "Log into /login and click Cancel once." "Zero phone calls, chat queues, or tricks." "Access stays active until your paid period ends.""
- Draft: "Replace with: "On the free trial? There is nothing to cancel. I never took a card, so you will not be billed." / "Removing the extension does not stop billing. Cancel in the portal first." / "On the £1.99 first month? Cancel before day 30 and you will never pay £4.99.""
- Round 1: verdict approved. Critic: Pass: all three are true and calm (no card on trial; uninstall does not cancel; £1.99 then £4.99).
- Final: "Replace with: "On the free trial? There is nothing to cancel. I never took a card, so you will not be billed." / "Removing the extension does not stop billing. Cancel in the portal first." / "On the £1.99 first month? Cancel before day 30 and you will never pay £4.99.""
- Iteration note: R1 approved: replaced repeated facts with three real edge cases.

### faq__how-to-cancel-sweepr-deepblock-AT6 (Swap Test fail, Swap Test fail) [status: final]
- Location: `website/faq/how-to-cancel-sweepr-deepblock.html:153-154` (next-step section h2 + intro)
- Before: "Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans."
- Draft: "Still stuck? / Email support@sweeprdeepblock.com and I will cancel it for you. I read every message myself."
- Round 1: verdict approved. Critic: Pass: calm, human fallback, matches canon (human support only).
- Final: "Still stuck? / Email support@sweeprdeepblock.com and I will cancel it for you. I read every message myself."
- Iteration note: R1 approved.

### faq__how-to-cancel-sweepr-deepblock-AT7 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-to-cancel-sweepr-deepblock.html:156` (primary CTA in next-step block)
- Before: "Start 7-Day Free Trial"
- Draft: "Open the Customer Portal"
- Round 1: verdict approved. Critic: Pass: CTA fits the task.
- Final: "Open the Customer Portal"
- Iteration note: R1 approved: removed a trial upsell from cancel help.

### faq__how-to-cancel-sweepr-deepblock-AT8 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/how-to-cancel-sweepr-deepblock.html:197-200` (mobile sticky bar)
- Before: "Sweepr DeepBlock / 14-Day Money-Back Guarantee / Install Now"
- Draft: "Cancel in 1 click / Open portal (link to /login)"
- Round 1: verdict approved. Critic: Pass: sticky bar now serves the page's task.
- Final: "Cancel in 1 click / Open portal (link to /login)"
- Iteration note: R1 approved: removed 'Install Now' from a cancel page.

## Proof of work to add
- Annotated screenshot of the /login portal showing the "1-Click Cancel Auto-Renewal" button (login.html:232) and the "AUTO-RENEW CANCELLED (ACTIVE UNTIL TERM END)" badge (login.html:360), placed directly under the lede.
- Link the existing 30-second clip /videos/total-adblock-cancel-comparison under the screenshot as "Watch me cancel in 1 click".

## Content / UX writing issues
- **Provide Helpful Microcopy at Friction Points** (Fail): website/faq/how-to-cancel-sweepr-deepblock.html:137-143 says nothing about trial users (no card, nothing to cancel), that uninstalling does not stop billing, the email fallback offered at website/refund.html:211, or the £1.99 intro month renewing at £4.99 unless cancelled before day 30 (website/refund.html:219). Fix: Add the 3-bullet 'Before you cancel' list drafted in AT5 and the email fallback in the closing block.
- **Front-Load Information** (Needs Work): website/faq/how-to-cancel-sweepr-deepblock.html:137 'sign in with your checkout email, and click Cancel Auto-Renewal' but the portal asks for a 6-digit emailed code (website/login.html:176) and the button reads '1-Click Cancel Auto-Renewal' (website/login.html:367). Fix: Use the exact button label and name the code step (AT1 draft).
- **Eliminate Redundancy** (Needs Work): website/faq/how-to-cancel-sweepr-deepblock.html:144-148 'Key Facts at a Glance' bullets restate website/faq/how-to-cancel-sweepr-deepblock.html:137-143; JSON-LD at website/faq/how-to-cancel-sweepr-deepblock.html:52 repeats the whole answer a third time. Fix: Delete the h3 and ul at website/faq/how-to-cancel-sweepr-deepblock.html:144-148. Keep the answer once in visible copy (JSON-LD may mirror it).
- **Practice Progressive Disclosure** (Needs Work): website/faq/how-to-cancel-sweepr-deepblock.html:156-162: 7 equal-weight next-step buttons (trial, pricing, Test Lab, benchmarks, vs Total Adblock, RAM calculator, vs uBOL) shown on every answer regardless of the question. Fix: Replace the 7-button grid with 1 primary action that fits the question plus 1 text link (see this page's actions).
- **Keep Voice Consistent, Adapt Tone to Context** (Fail): website/faq/how-to-cancel-sweepr-deepblock.html:153 'Try or Compare Sweepr DeepBlock Next', website/faq/how-to-cancel-sweepr-deepblock.html:156 'Start 7-Day Free Trial', mobile sticky bar website/faq/how-to-cancel-sweepr-deepblock.html:197-200 '14-Day Money-Back Guarantee' + 'Install Now', drawer badge website/faq/how-to-cancel-sweepr-deepblock.html:119 'Save 50%'. Fix: On billing and support answers the tone must be calm and done-for-you. Swap the sales block for a support block (portal, refund policy, email) and hide the sticky install bar (see actions).

## UX law issues
- **Choice Overload** (Needs Work): website/faq/how-to-cancel-sweepr-deepblock.html:156-162 7 CTAs in a 3-column grid after a ~100-word answer; render aboveFoldCtas desktop lists 8 controls. Fix: Cut to 1 primary + 1 secondary link chosen for this question.
- **Fitts's Law** (Needs Work): render/faq__how-to-cancel-sweepr-deepblock.json tapSamples ['FAQ 23x48'] at all 3 viewports (breadcrumb link website/faq/how-to-cancel-sweepr-deepblock.html:130) is under the WCAG 2.2 24px minimum width. Fix: nav[aria-label="Breadcrumb"] a { display:inline-flex; min-width:24px; min-height:24px; padding:0 4px; }
- **Information Scent** (Needs Work): website/faq/how-to-cancel-sweepr-deepblock.html:141 h2 'Full Answer and Verified Details' is identical on all 12 answer pages and nothing on the page is shown being verified. Fix: Use an h2 that names what the section answers (drafts in aiTells).
- **Peak-End Rule** (Fail): website/faq/how-to-cancel-sweepr-deepblock.html:152-162 the page ends on a sales grid; mobile ends on fixed 'Install Now' bar website/faq/how-to-cancel-sweepr-deepblock.html:199. Fix: End support pages on the support action (portal link, refund policy, email) and nothing else.
- **Error Prevention** (Fail): No warning anywhere on website/faq/how-to-cancel-sweepr-deepblock.html that removing the extension leaves the subscription running. Fix: Add the bullet 'Removing the extension does not stop billing. Cancel in the portal first.' and mirror it on /uninstall.
- **Visibility of System Status** (Needs Work): server.js:6850-6856 swallows any Stripe error (catch {}) then still sets cancelAtPeriodEnd and returns ok:true at server.js:6874, so the portal can show 'Auto-Renewal Cancelled' when Stripe was never updated; the FAQ promises the renewal 'stops in one click'. Fix: In server.js only return ok:true after Stripe confirms cancel_at_period_end=true; on failure return 502 and show 'Cancel did not go through. Email support@sweeprdeepblock.com and I will do it by hand.' Send a cancel confirmation email either way.

## Responsive
- **desktop**: One paragraph line exceeds 90 characters despite max-w-prose (render/faq__how-to-cancel-sweepr-deepblock.json desktop maxLineCh and longLinesOver90ch). Fix: main p.max-w-prose, main ul.max-w-prose { max-width: 34rem; } (about 70 characters at 16px)
- **mobile**: Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum (render/faq__how-to-cancel-sweepr-deepblock.json mobile tapUnder24=1, tapSamples ['FAQ 23x48']). Fix: nav[aria-label="Breadcrumb"] a { padding: 0 4px; min-width: 24px; display:inline-flex; align-items:center; }
- **mobile**: Fixed 'Install Now' bar covers the bottom of a support page and pushes a sales message at a cancelling customer (website/faq/how-to-cancel-sweepr-deepblock.html:194-202; render mobile aboveFoldCtas includes 'Install Now'). Fix: body.support-intent .fixed.bottom-0.md\:hidden { display:none; } and add class support-intent to <body> on cancel, refund and devices answers.

## Privacy and pricing
- Intro-month renewal not explained where people go to cancel (website/refund.html:219 '£1.99 ... then renewal is £4.99/mo ... unless cancelled before day 30'; absent from website/faq/how-to-cancel-sweepr-deepblock.html). Fix: Add bullet: 'On the £1.99 first month? Cancel before day 30 and you will never pay £4.99.'

## SaaS lifecycle
- **Retention/Renewal**: Cancel answer ends in upsell and install prompts instead of confirming the user is safe (website/faq/how-to-cancel-sweepr-deepblock.html:152-162, website/faq/how-to-cancel-sweepr-deepblock.html:199). Fix: Closing block: h2 'Still stuck?', primary 'Open the Customer Portal' (/login), text links 'Refund Policy' (/refund) and 'Email me' (/support).
- **Retention/Renewal**: Possible silent cancel failure (Stripe error swallowed) would turn a 1-click promise into a surprise renewal and a chargeback (server.js:6850-6856, server.js:6874). Fix: See Visibility of System Status fix; add a confirmation email with the end date.

## Technical SEO
- FAQPage JSON-LD re-added on a held page although the tech SEO log records FAQPage schema as removed site-wide; Google only shows FAQ rich results for a small set of authoritative government and health sites, so it earns nothing here (website/faq/how-to-cancel-sweepr-deepblock.html:52 "@type":"FAQPage"; registry CL-tech-seo-log). Fix: Remove the FAQPage node and keep only BreadcrumbList (log as registry conflict CL-tech-seo-log).
- Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent (website/faq/how-to-cancel-sweepr-deepblock.html:137-148; harness word count of main prose under 140). Fix: Before the Prune-Before-Launch Gate clears, either add the missing detail listed in contentIssues or fold the answer into the stronger existing page (see registryConflicts). Do not add to sitemap before the gate.
- Date pill uses US order on an en-GB page and differs from the site's 'Last verified 4 Dec 2026' card (website/faq/how-to-cancel-sweepr-deepblock.html:134 'Last Updated: Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- Meta description uses odd claims ('no quizzes') and raw path '(/login)' (website/faq/how-to-cancel-sweepr-deepblock.html:15). Fix: 'Cancel Sweepr DeepBlock in 1 click at sweeprdeepblock.com/login. Pro keeps working until your paid time ends. Trial users have nothing to cancel.'

## What to delete / cut
- website/faq/how-to-cancel-sweepr-deepblock.html:157-162 six secondary buttons (Test Lab, Benchmarks, vs Total Adblock, RAM Calculator, vs uBOL, Compare Pro Plans): none help someone cancelling.
- website/faq/how-to-cancel-sweepr-deepblock.html:144-148 'Key Facts at a Glance' list: repeats the lede.
- website/faq/how-to-cancel-sweepr-deepblock.html:194-202 mobile sticky install bar on this page only.
- website/faq/how-to-cancel-sweepr-deepblock.html:119 'Save 50%' badge in the mobile drawer on this page: a discount nudge to a cancelling customer.

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove the FAQPage node from JSON-LD at website/faq/how-to-cancel-sweepr-deepblock.html:52, keep BreadcrumbList. Why: Changelog says FAQPage schema was removed site-wide; this held page re-adds it and earns no rich result.
- **CL-P1-3**: Replace the generic nextStepHeading block (website/faq/how-to-cancel-sweepr-deepblock.html:152-162) with a question-specific block of 1 primary + 1 secondary action. Why: Same 7 buttons on all 12 answers fails Choice Overload and Information Scent; keep id=nextStepHeading so any tracking selector still matches.
- **CL-2026-12-04**: Swap the 'Start 7-Day Free Trial' primary CTA at website/faq/how-to-cancel-sweepr-deepblock.html:156 for a support action on this billing/support page. Why: Sales CTA on a cancel/refund/billing answer is the wrong tone at the Retention stage.
- **CRM-install-param**: Hide #mobileStickyDownloadBtn (/download?install=1, website/faq/how-to-cancel-sweepr-deepblock.html:199) on this page via a body class, or swap it for a /login link. Why: Install prompt on a support-intent page; the param stays intact on every other page.
- **CL-P2**: Rewrite meta description at website/faq/how-to-cancel-sweepr-deepblock.html:15. Why: Remove '(/login)' raw path and 'no quizzes'; add trial-user clarification.

## Actions
- **P0** Stop reporting a cancel as done when Stripe failed (files: server.js; pillar E; Visibility of System Status; effort Med, impact High): server.js:6850-6856: capture the Stripe response; if it throws or cancel_at_period_end is not true, return sendJson(res,502,{ok:false,error:'stripe_cancel_failed'}) and have login.html show 'Cancel did not go through. Email support@sweeprdeepblock.com and I will do it by hand.' Email a confirmation with the end date on success.
- **P0** Correct the sign-in step and add the 3 cancel traps (files: website/faq/how-to-cancel-sweepr-deepblock.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low, impact High): Replace lede, paragraphs and Key Facts with drafts AT1-AT5 (6-digit code, exact button label, trial users, uninstall is not cancel, intro month).
- **P1** Replace sales ending with a support ending (files: website/faq/how-to-cancel-sweepr-deepblock.html; pillar D; Peak-End Rule; effort Low, impact Med): Next-step block: h2 'Still stuck?', p 'Email support@sweeprdeepblock.com and I will cancel it for you. I read every message myself.', primary button 'Open the Customer Portal' -> /login, text links Refund Policy and Support. Hide the sticky install bar via body.support-intent. Tribunal: CL-P1-3, CL-2026-12-04, CRM-install-param.
- **P2** Remove FAQPage JSON-LD (files: website/faq/how-to-cancel-sweepr-deepblock.html; pillar E; Occam's Razor; effort Low, impact Low): Delete the FAQPage object from the @graph at website/faq/how-to-cancel-sweepr-deepblock.html:52; keep BreadcrumbList. Tribunal: CL-tech-seo-log.
- **P2** Delete the Key Facts list and fix the breadcrumb tap target (files: website/faq/how-to-cancel-sweepr-deepblock.html, website/style.css; pillar B; Eliminate Redundancy; effort Low, impact Low): Remove website/faq/how-to-cancel-sweepr-deepblock.html:144-148. Add to style.css: nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-width:24px; min-height:24px; padding:0 4px; }
- **P2** Cap prose width and fix date format (files: website/faq/how-to-cancel-sweepr-deepblock.html, website/style.css; pillar C; Aesthetic-Usability Effect; effort Low, impact Low): style.css: main p.max-w-prose { max-width: 34rem; }. Pill at website/faq/how-to-cancel-sweepr-deepblock.html:134: 'Last checked 3 Dec 2026 by Benjamin Cook'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq__how-to-cancel-sweepr-deepblock-AT1 (lede (answer sentence), `website/faq/how-to-cancel-sweepr-deepblock.html:137`)
- **Before:** Open /login, sign in with your checkout email, and click Cancel Auto-Renewal. Your renewal stops in one click.
- **Final:** Sign in at sweeprdeepblock.com/login with your checkout email and the 6-digit code I send you, then click 1-Click Cancel Auto-Renewal. You will not be charged again, and Pro keeps working until your paid time ends.
- **Iteration note:** R1 approved after matching the portal's exact button label.

### faq__how-to-cancel-sweepr-deepblock-AT2 (body paragraph 1, `website/faq/how-to-cancel-sweepr-deepblock.html:142`)
- **Before:** I never hide cancel buttons behind chat bots, phone calls, or pop-ups. Your current paid time stays active until the end of your term.
- **Final:** The portal then shows "Auto-renew cancelled (active until term end)". When your paid time ends, Pro tools and ad blocking switch off.
- **Iteration note:** R1 cut a restart upsell from cancel copy; R2 approved.

### faq__how-to-cancel-sweepr-deepblock-AT3 (body paragraph 2, `website/faq/how-to-cancel-sweepr-deepblock.html:143`)
- **Before:** If you bought within the last 14 days, email me at support@sweeprdeepblock.com for a full refund.
- **Final:** Bought in the last 14 days? Email support@sweeprdeepblock.com from your checkout email and I will refund you in full as well.
- **Iteration note:** R1 approved.

### faq__how-to-cancel-sweepr-deepblock-AT4 (answer card h2, `website/faq/how-to-cancel-sweepr-deepblock.html:141`)
- **Before:** Full Answer and Verified Details
- **Final:** 3 things to know about cancelling
- **Iteration note:** R1 replaced a retention-style 'Before you cancel'; R2 approved.

### faq__how-to-cancel-sweepr-deepblock-AT5 (h3 + Key Facts list, `website/faq/how-to-cancel-sweepr-deepblock.html:144-148`)
- **Before:** Key Facts at a Glance: "Log into /login and click Cancel once." "Zero phone calls, chat queues, or tricks." "Access stays active until your paid period ends."
- **Final:** Replace with: "On the free trial? There is nothing to cancel. I never took a card, so you will not be billed." / "Removing the extension does not stop billing. Cancel in the portal first." / "On the £1.99 first month? Cancel before day 30 and you will never pay £4.99."
- **Iteration note:** R1 approved: replaced repeated facts with three real edge cases.

### faq__how-to-cancel-sweepr-deepblock-AT6 (next-step section h2 + intro, `website/faq/how-to-cancel-sweepr-deepblock.html:153-154`)
- **Before:** Try or Compare Sweepr DeepBlock Next / Start a 7-day no-card trial, check live test scores, or compare flat annual plans.
- **Final:** Still stuck? / Email support@sweeprdeepblock.com and I will cancel it for you. I read every message myself.
- **Iteration note:** R1 approved.

### faq__how-to-cancel-sweepr-deepblock-AT7 (primary CTA in next-step block, `website/faq/how-to-cancel-sweepr-deepblock.html:156`)
- **Before:** Start 7-Day Free Trial
- **Final:** Open the Customer Portal
- **Iteration note:** R1 approved: removed a trial upsell from cancel help.

### faq__how-to-cancel-sweepr-deepblock-AT8 (mobile sticky bar, `website/faq/how-to-cancel-sweepr-deepblock.html:197-200`)
- **Before:** Sweepr DeepBlock / 14-Day Money-Back Guarantee / Install Now
- **Final:** Cancel in 1 click / Open portal (link to /login)
- **Iteration note:** R1 approved: removed 'Install Now' from a cancel page.
