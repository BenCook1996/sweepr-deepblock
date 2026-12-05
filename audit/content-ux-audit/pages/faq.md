# /faq (website/faq/index.html)

**Grade: D**  
Pillars: A C, B C, C C, D D, E D

**Rationale:** Clean, fast and readable (LCP 68-136ms, 0 overflow, 0 contrast fails in render/faq.json), but it is a flat grid of 12 identical cards with no grouping, no visible link affordance, and ledes copied word for word from the answer pages. Two cards repeat false or misleading claims from their pages (index.html:183 "stores zero web history"; index.html:163 uBOL as Chrome-only), and the intro promises proof the answer pages do not contain.

**Summary:** A tidy but templated index that republishes two credibility problems. Group it, add a support route, and fix the two cards.

## AI tells and copy rewrites
### faq-AT1 (Filler) [status: final]
- Location: `website/faq/index.html:137` (intro paragraph)
- Before: "I answer every common question below in plain English. Click any topic to read the full answer and check the proof."
- Draft: "Short answers on price, cancelling, refunds, browsers and privacy. Tap a question for the full answer."
- Round 1: verdict approved. Critic: Pass: lists the topics; short.
- Final: "Short answers on price, cancelling, refunds, browsers and privacy. Tap a question for the full answer."
- Iteration note: R1 approved.

### faq-AT2 (Hedged/neutral) [status: final]
- Location: `website/faq/index.html:183` (card: browsing history)
- Before: "No. Sweepr DeepBlock stores zero web history, and I run zero Meta, Reddit, or Bing ad pixels on this site."
- Draft: "No. I never see the pages you visit, and no web address is sent to my server. Here is exactly what does leave your browser."
- Round 1: verdict approved. Critic: Pass: true (see track-browsing-history AT1) and points to the full list.
- Final: "No. I never see the pages you visit, and no web address is sent to my server. Here is exactly what does leave your browser."
- Iteration note: R1 approved.

### faq-AT3 (Hedged/neutral) [status: revise]
- Location: `website/faq/index.html:163` (card: vs uBOL)
- Before: "Pick free uBlock Origin Lite if you only want Chrome ad blocking. Pick Sweepr DeepBlock if you want cookie clicks, idle tab sleep, and live updates."
- Draft: "Pick uBlock Origin Lite for a free ad blocker and nothing more. Pick Sweepr DeepBlock if you also want cookie pop-ups rejected and idle tabs put to sleep."
- Round 1: verdict rejected. Critic: C6 fairness: 'nothing more' undersells uBOL, which also blocks trackers. And the reader should know DeepBlock is paid after 7 days. Write: 'Pick uBlock Origin Lite for a free ad and tracker blocker. Pick Sweepr DeepBlock (paid after a 7-day trial) if you also want cookie pop-ups rejected and idle tabs put to sleep.' Match vs-ublock AT1.
  - Revised: "Pick uBlock Origin Lite for a free ad and tracker blocker. Pick Sweepr DeepBlock (paid after a 7-day trial) if you also want cookie pop-ups rejected and idle tabs put to sleep."

### faq-AT4 (Hedged/neutral) [status: final]
- Location: `website/faq/index.html:151` (card: devices)
- Before: "One Sweepr DeepBlock Pro key covers up to 5 browsers or devices at the same time with zero extra fees."
- Draft: "One Pro key covers 5 browsers at once. Each browser you install it in uses one slot."
- Round 1: verdict approved. Critic: Pass: slot rule true.
- Final: "One Pro key covers 5 browsers at once. Each browser you install it in uses one slot."
- Iteration note: R1 approved.

### faq-AT5 (Feature-not-outcome) [status: final]
- Location: `website/faq/index.html:171` (card: RAM Tamer)
- Before: "Total Tab and RAM Tamer puts idle tabs to sleep after 10 minutes using native browser discard to free laptop RAM."
- Draft: "Tab & RAM Tamer puts a tab to sleep after 10 idle minutes so it stops using memory. It reloads when you click it."
- Round 1: verdict approved. Critic: Pass: outcome plus behaviour; 'native browser discard' jargon gone.
- Final: "Tab & RAM Tamer puts a tab to sleep after 10 idle minutes so it stops using memory. It reloads when you click it."
- Iteration note: R1 approved.

### faq-AT6 (Hedged/neutral) [status: final]
- Location: `website/faq/index.html:155` (card: cancel)
- Before: "Open /login, sign in with your checkout email, and click Cancel Auto-Renewal. Your renewal stops in one click."
- Draft: "Sign in at sweeprdeepblock.com/login with your email code and click 1-Click Cancel Auto-Renewal. On the trial? There is nothing to cancel."
- Round 1: verdict approved. Critic: Pass: label verified (login.html:232).
- Final: "Sign in at sweeprdeepblock.com/login with your email code and click 1-Click Cancel Auto-Renewal. On the trial? There is nothing to cancel."
- Iteration note: R1 approved.

### faq-AT7 (Swap Test fail, Swap Test fail) [status: revise]
- Location: `website/faq/index.html:192` (closing section h2)
- Before: "Ready to Test Sweepr DeepBlock?"
- Draft: "Still have a question?"
- Round 1: verdict rejected. Critic: C2 Swap Test fail: 'Still have a question?' fits any FAQ. Use the sole-trader fact: 'Ask me directly. I read every email myself.'
  - Revised: "Ask me directly. I read every email myself."

### faq-AT8 (Filler, Swap Test fail) [status: final]
- Location: `website/faq/index.html:193-198` (closing section buttons)
- Before: "Start 7-Day Free Trial / Compare Pro Plans / Run 8/8 Test Lab / View Benchmarks"
- Draft: "Email me (/support) / Start 7-Day Free Trial (/download) / Customer Portal (/login)"
- Round 1: verdict approved. Critic: Pass: three clear next steps, support first.
- Final: "Email me (/support) / Start 7-Day Free Trial (/download) / Customer Portal (/login)"
- Iteration note: R1 approved.

## Proof of work to add
- Add one line under the intro linking the outbound-data table from the history answer ("What leaves your browser") once it exists; that is the proof most FAQ readers want.

## Content / UX writing issues
- **Write for Scannability** (Fail): index.html:140-189 12 ungrouped cards; render/faq.json mobile docHeightPx 3727 (about 5 screens). Fix: Group under 4 h2s: Price and trial (free, devices), Billing (cancel, refund), Browsers (Firefox, Safari, YouTube), Privacy and features (history, 229 tags, cookies, RAM Tamer, vs uBOL). Demote question titles to h3.
- **Eliminate Redundancy** (Needs Work): index.html:143,147,155,159,163,167,175,179,183,187 are verbatim copies of each answer page's lede (e.g. faq/is-sweepr-deepblock-free.html:137). Fix: On the hub show only the question as a link plus a one-line answer of 12 words or fewer; keep the full lede on the answer page.
- **Provide Helpful Microcopy at Friction Points** (Needs Work): No support, email or /login link in main (index.html:128-200); only footer. Fix: Closing block AT7-AT8: 'Still have a question?' with Email me, Start trial, Customer Portal.
- **Front-Load Information** (Needs Work): index.html:137 'check the proof' promises evidence no answer page shows. Fix: AT1 draft.

## UX law issues
- **Hick's Law** (Needs Work): 12 equal-weight choices in one grid (index.html:140-189). Fix: 4 labelled groups as above.
- **Information Scent** (Needs Work): Cards are whole-block <a> links with only a hover border (hover:border-emerald-400); no arrow or underline, so touch users get no cue (screenshot faq.mobile.fold.jpg). Fix: .faq-card h2::after { content: ' \2192'; color:#047857; } or a visible 'Read answer' text link.
- **Serial Position Effect** (Needs Work): Cancel and refund are cards 4 and 5 (index.html:153-160), mid-grid, where scanning is weakest. Fix: Put the Billing group first or last.
- **Jakob's Law** (Needs Work): FAQ hubs conventionally use grouped question lists or accordions; this uses marketing cards with h2 inside anchors. Fix: Grouped list of question links (or <details>) per group.

## Responsive
- **mobile**: Page is 3,727px tall for 12 short answers (render/faq.json mobile docHeightPx 3727). Fix: @media (max-width:767px){ .faq-card p { display:none; } } or grouped <details>.
- **mobile**: Sticky 'Install Now' bar shows to customers who came to cancel or ask for a refund (index.html:228-237 #mobileStickyDownloadBtn). Fix: Keep on the hub (mixed intent) but not on billing answers (see those pages).

## Privacy and pricing
- Hub republishes the false 'stores zero web history' claim (index.html:183; contradicted by extension/background.js:2576-2611 and :993). Fix: AT2 draft.
- Hub repeats Chrome-only framing of uBOL (index.html:163). Fix: AT3 draft.

## SaaS lifecycle
- **Retention/Renewal**: Existing customers have no direct route to the portal from the FAQ body (index.html:191-199 closing CTAs are all acquisition (trial, pricing, Test Lab, benchmarks)). Fix: Add 'Customer Portal' (/login) to the closing block.

## Technical SEO
- FAQPage JSON-LD with 12 questions contradicts the changelog removal of FAQPage schema and duplicates every answer page's own FAQPage (index.html:52; registry CL-tech-seo-log). Fix: Keep BreadcrumbList; remove FAQPage (or keep it only here and remove it from the 12 answer pages; do not keep both).
- Title is redundant ('Frequently Asked Questions (FAQ)') (index.html:7). Fix: 'Sweepr DeepBlock FAQ: Price, Cancelling, Browsers and Privacy'
- Date pill in US order on an en-GB page (index.html:134 'Updated Dec 3, 2026'). Fix: 'Last checked 3 Dec 2026 by Benjamin Cook'
- Hub links two answers that should be folded into stronger pages at the gate (refund, vs uBOL) (index.html:157,161). Fix: Point those cards to /refund and /vs/ublock-origin-lite if the 301s are approved.

## What to delete / cut
- index.html:137 'and check the proof' (unmet promise).
- index.html:196-197 'Run 8/8 Test Lab' and 'View Benchmarks' from the closing block (replace with support and portal).
- Card paragraphs at index.html:143-187 on mobile (duplicate ledes; question link is enough).
- FAQPage node in index.html:52 if the answer pages keep theirs (never both).

## Registry conflicts (to tribunal)
- **CL-tech-seo-log**: Remove FAQPage JSON-LD at index.html:52. Why: Changelog records FAQPage removed site-wide.
- **CL-P2**: Retitle (index.html:7), regroup and rewrite card copy of the staged /faq hub. Why: Hub was staged under P2-4; copy and structure change before launch.
- **CL-2026-12-04**: Closing block keeps 'Start 7-Day Free Trial' but adds Email me and Customer Portal; removes Test Lab and Benchmarks buttons. Why: Support route for a support-intent hub.

## Actions
- **P0** Fix the two misleading cards (files: website/faq/index.html; pillar E; Cognitive Bias; effort Low, impact High): AT2 (index.html:183) and AT3 (index.html:163).
- **P1** Group the 12 questions into 4 labelled sections, billing first (files: website/faq/index.html; pillar D; Hick's Law; effort Med, impact Med): 4 h2 groups, questions as h3 links with arrow affordance, one-line answers; hide card paragraphs under 768px.
- **P1** Add a support ending (files: website/faq/index.html; pillar B; Provide Helpful Microcopy at Friction Points; effort Low, impact Med): AT7-AT8: h2 'Still have a question?', p 'Email support@sweeprdeepblock.com. I reply to every message myself.', buttons Email me / Start 7-Day Free Trial / Customer Portal.
- **P2** Schema, title and date (files: website/faq/index.html; pillar E; Occam's Razor; effort Low, impact Low): Remove FAQPage (tribunal CL-tech-seo-log); new title; 'Last checked 3 Dec 2026'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### faq-AT1 (intro paragraph, `website/faq/index.html:137`)
- **Before:** I answer every common question below in plain English. Click any topic to read the full answer and check the proof.
- **Final:** Short answers on price, cancelling, refunds, browsers and privacy. Tap a question for the full answer.
- **Iteration note:** R1 approved.

### faq-AT2 (card: browsing history, `website/faq/index.html:183`)
- **Before:** No. Sweepr DeepBlock stores zero web history, and I run zero Meta, Reddit, or Bing ad pixels on this site.
- **Final:** No. I never see the pages you visit, and no web address is sent to my server. Here is exactly what does leave your browser.
- **Iteration note:** R1 approved.

### faq-AT3 (card: vs uBOL, `website/faq/index.html:163`)
- **Before:** Pick free uBlock Origin Lite if you only want Chrome ad blocking. Pick Sweepr DeepBlock if you want cookie clicks, idle tab sleep, and live updates.
- **Final:** Pick uBlock Origin Lite for a free ad and tracker blocker. Pick Sweepr DeepBlock (paid after a 7-day trial) if you also want cookie pop-ups rejected and idle tabs put to sleep.
- **Iteration note:** R1 fixed an unfair uBOL jab and added the price fact; R2 approved.

### faq-AT4 (card: devices, `website/faq/index.html:151`)
- **Before:** One Sweepr DeepBlock Pro key covers up to 5 browsers or devices at the same time with zero extra fees.
- **Final:** One Pro key covers 5 browsers at once. Each browser you install it in uses one slot.
- **Iteration note:** R1 approved.

### faq-AT5 (card: RAM Tamer, `website/faq/index.html:171`)
- **Before:** Total Tab and RAM Tamer puts idle tabs to sleep after 10 minutes using native browser discard to free laptop RAM.
- **Final:** Tab & RAM Tamer puts a tab to sleep after 10 idle minutes so it stops using memory. It reloads when you click it.
- **Iteration note:** R1 approved.

### faq-AT6 (card: cancel, `website/faq/index.html:155`)
- **Before:** Open /login, sign in with your checkout email, and click Cancel Auto-Renewal. Your renewal stops in one click.
- **Final:** Sign in at sweeprdeepblock.com/login with your email code and click 1-Click Cancel Auto-Renewal. On the trial? There is nothing to cancel.
- **Iteration note:** R1 approved.

### faq-AT7 (closing section h2, `website/faq/index.html:192`)
- **Before:** Ready to Test Sweepr DeepBlock?
- **Final:** Ask me directly. I read every email myself.
- **Iteration note:** R1 caught a Swap Test fail; R2 approved the sole-trader line.

### faq-AT8 (closing section buttons, `website/faq/index.html:193-198`)
- **Before:** Start 7-Day Free Trial / Compare Pro Plans / Run 8/8 Test Lab / View Benchmarks
- **Final:** Email me (/support) / Start 7-Day Free Trial (/download) / Customer Portal (/login)
- **Iteration note:** R1 approved.
