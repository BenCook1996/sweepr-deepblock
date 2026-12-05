# refund (/refund)

**File:** `website/refund.html`  
**Grade:** C  
**Pillars:** A: C, B: B, C: C, D: C, E: C

**Rationale:** The clearest page in this batch: real prices, exact timings (1 working day, 3 to 5 bank days) and FKGL 5.73. It is held at C by a templated 3-card trio that repeats the sections below it, a vague 'without using it' clause, and a promise of 'cooling-off rights' that checkout never sets up.

**Summary:** Honest and specific, but it repeats the 14-day promise four times, and refunds still need an email because the portal has no refund button.

## AI tells and copy rewrites (draft round)

### refund-AT1: section 1 opener (Filler)
- Location: `website/refund.html:199`
- Before: "I stand behind Sweepr DeepBlock."
- Draft: "(delete)"
- Status: draft (final pending Editorial Critic)

### refund-AT2: card 1 body (Filler)
- Location: `website/refund.html:186`
- Before: "Ask within 14 days of purchase for a full 100% refund."
- Draft: "Ask within 14 days of buying for a full refund."
- Status: draft (final pending Editorial Critic)

### refund-AT3: card 3 title (Filler)
- Location: `website/refund.html:190`
- Before: "1-Day Handling"
- Draft: "Refund sent in 1 working day"
- Status: draft (final pending Editorial Critic)

### refund-AT4: statutory rights line (Hedged/neutral)
- Location: `website/refund.html:203`
- Before: "Your statutory UK and EU cooling-off rights stay intact."
- Draft: "This promise is on top of your legal rights. It does not replace them."
- Status: draft (final pending Editorial Critic)

### refund-AT5: section 2 intro (Filler)
- Location: `website/refund.html:208`
- Before: "You control your renewal settings at all times. You can turn off auto-renewal in two easy ways:"
- Draft: "Turn off auto-renewal in one of two ways:"
- Status: draft (final pending Editorial Critic)

### refund-AT6: monthly intro bullet (Filler)
- Location: `website/refund.html:219`
- Before: "The first 30 days cost £1.99 ($1.99 / €1.99), then renewal is £4.99/mo ($5.99/mo or €5.99/mo) unless cancelled before day 30."
- Draft: "Your first month costs £1.99 ($1.99 / €1.99). After that it is £4.99 a month ($5.99 / €5.99) until you cancel."
- Status: draft (final pending Editorial Critic)

### refund-AT7: accidental renewal bullet (Hedged/neutral)
- Location: `website/refund.html:221`
- Before: "If a renewal charge bills by mistake and you write to me within 14 days without using it, I refund it in full."
- Draft: "Renewed by mistake? Email me within 14 days of the renewal charge and I refund it in full."
- Status: draft (final pending Editorial Critic)

### refund-AT8: bottom CTA (Filler)
- Location: `website/refund.html:241`
- Before: "Manage Plan"
- Draft: "Cancel or manage my plan"
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Add a cropped screenshot of the portal's Cancel Auto-Renewal button and the confirmation state (showing the 'active until' date) under section 2 (refund.html:207-213).
- Add a sample refund confirmation email (real template, personal data blurred) under section 4 so users know what they will receive.

## Content / UX writing issues

- **Eliminate Redundancy** (Needs Work): The 14-day promise is stated at refund.html:186 (card), :199, :202 and in the h1; the 3 cards (:180-193) repeat sections 1, 2 and 4. Fix: Delete the 3-card trio and keep the numbered sections, or keep the cards and cut sections 1 and 2 to one line each.
- **Provide Helpful Microcopy at Friction Points** (Needs Work): No line says what happens to a Complete Suite refund (VPN and Cleaner) or that cancelling shows an end date; section 4 (:226-232) only asks for the checkout email. Fix: Add: 'A Complete Suite refund also ends Sweepr VPN and Sweepr Cleaner Pro.' and 'After you cancel, the portal shows the date your Pro access ends.' (only if the portal shows it; otherwise build it).
- **Use Plain, Everyday Language** (Needs Work): 'without using it' (:221) is not measurable by the user or by you. Fix: Use the AT7 rewrite, or name the exact test (for example, no new device activated since the charge) if you need one.

## UX law issues

- **Tesler's Law** (Needs Work): Cancel is self-serve but refunds need an email (refund.html:226-232); website/login.html has no refund control. Fix: Add a 'Request refund' button in the portal for orders under 14 days that opens a pre-filled billing ticket with the order ID.
- **Information Scent** (Needs Work): Bottom CTA 'Manage Plan' (refund.html:241) does not say cancel. Fix: Relabel 'Cancel or manage my plan'.
- **Fitts's Law** (Needs Work): render/refund.json mobile tapUnder24: 5 (samples 'sweeprdeepblock.com/login 221x20', 'Support page 105x20'). Fix: Inline links in sentences are exempt; make the standalone 'Customer Portal' (:184) and section 2 list links min-height 44px with inline-flex.

## Responsive

- **desktop**: 5 lines exceed 90 characters (max 91ch) in the policy body (evidence: render/refund.json desktop maxLineCh 91, longLinesOver90ch 5). Fix: Add 'max-w-[72ch]' to section p and li in the policy column (refund.html:196 onwards), matching CL-P1-2's <=72ch rule.
- **mobile**: Sales sticky bar ('Install Now') on a refund page (evidence: refund.html:282; render/refund.json mobile aboveFoldCtas 'Install Now'). Fix: Remove the sticky bar on /refund.

## Privacy and pricing

- The page promises 'statutory UK and EU cooling-off rights stay intact', but checkout has no digital-content consent step, so the legal position is unclear (evidence: refund.html:203; website/order.html has no 'cooling'/'waive'/'digital content' text (grep 0)). Fix: Add to checkout above Pay: 'Pro starts as soon as you pay. You still get my 14-day refund.' and record the tick; then use the AT4 rewrite here.
- No renewal reminder exists for £29.99 annual or £89.99 Suite renewals (evidence: server.js: grep for renewal reminder / invoice.upcoming returns 0). Fix: Send an email 7 days before any 6-month, annual or Suite renewal with the amount, date and a 1-click cancel link; then state it on this page.
- No failed-payment (dunning) handling or copy exists (evidence: server.js: grep for invoice.payment_failed returns 0). Fix: Handle Stripe invoice.payment_failed: email 'Your payment for Sweepr DeepBlock Pro did not go through. Update your card here' with a portal link; add one line about it on this page.

## SaaS lifecycle

- **Retention/Renewal**: Silent renewals with no reminder raise refund and chargeback risk (evidence: server.js (no reminder code)). Fix: Add the 7-day pre-renewal email; link it from section 3.
- **Retention/Renewal**: Involuntary churn: no dunning copy or card-update path (evidence: server.js (no payment_failed handler)). Fix: Add the failed-payment email and a portal 'Update card' button.

## Technical / SEO

- Title says 'Cancellation Policy', h1 says 'Cancel Policy' (evidence: refund.html title vs :174-176). Fix: Optional: align h1 to 'Refund & Cancellation Policy' (registry SEO-refund; tribunal before change).

## What to delete / cut

- 'I stand behind Sweepr DeepBlock.' (refund.html:199): filler.
- 3-card trio (refund.html:180-193): repeats sections 1, 2 and 4.
- Mobile sticky install bar (refund.html:282 block).

## Registry conflicts (to tribunal)

- `CL-P1-4`: Edit refund body copy (AT1-AT8) that was rewritten in CRM changelog 259. Why: Removes repetition and a vague clause without touching price facts
- `SEO-refund`: Optional h1 change 'Cancel Policy' to 'Cancellation Policy' to match title. Why: Consistency only; low priority

## Actions

- **P0** Add pre-renewal reminder and failed-payment emails [server.js, website/refund.html] Pillar E, Error Prevention, effort Med, impact High. Stripe webhooks invoice.upcoming (7 days) and invoice.payment_failed; templates with amount, date, portal link.
- **P1** Add a portal refund button for orders under 14 days [website/login.html, server.js] Pillar E, Tesler's Law, effort Med, impact High. Button creates a billing ticket with order ID; confirm 'Refund requested. I process it within 1 working day.'
- **P1** Cut repetition and fix vague clauses [website/refund.html] Pillar B, Eliminate Redundancy, effort Low, impact Med. Delete card trio or sections; apply AT1-AT8.
- **P2** Cap line length at 72ch [website/refund.html] Pillar C, Cognitive Load, effort Low, impact Low. max-w-[72ch] on policy p/li.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### refund-AT1 (section 1 opener, `website/refund.html:199`)
- **Before:** I stand behind Sweepr DeepBlock.
- **Final:** (delete)
- **Iteration note:** R1 approved deletion of the filler opener.

### refund-AT2 (card 1 body, `website/refund.html:186`)
- **Before:** Ask within 14 days of purchase for a full 100% refund.
- **Final:** Ask within 14 days of buying for a full refund.
- **Iteration note:** R1 approved: cut the doubled '100% full'.

### refund-AT3 (card 3 title, `website/refund.html:190`)
- **Before:** 1-Day Handling
- **Final:** Refund sent in 1 working day
- **Iteration note:** R1 approved: '1-Day Handling' became an outcome label.

### refund-AT4 (statutory rights line, `website/refund.html:203`)
- **Before:** Your statutory UK and EU cooling-off rights stay intact.
- **Final:** This promise is on top of your legal rights. It does not replace them.
- **Iteration note:** R1 approved: replaced 'stay intact' with a plain statement of how the promise relates to the law.

### refund-AT5 (section 2 intro, `website/refund.html:208`)
- **Before:** You control your renewal settings at all times. You can turn off auto-renewal in two easy ways:
- **Final:** Turn off auto-renewal in one of two ways:
- **Iteration note:** R1 approved: removed throat-clearing and 'easy'.

### refund-AT6 (monthly intro bullet, `website/refund.html:219`)
- **Before:** The first 30 days cost £1.99 ($1.99 / €1.99), then renewal is £4.99/mo ($5.99/mo or €5.99/mo) unless cancelled before day 30.
- **Final:** Your first month costs £1.99 ($1.99 / €1.99). After that it is £4.99 a month ($5.99 / €5.99) until you cancel.
- **Iteration note:** R1 approved: split one 30-word sentence into two and cut passive voice.

### refund-AT7 (accidental renewal bullet, `website/refund.html:221`)
- **Before:** If a renewal charge bills by mistake and you write to me within 14 days without using it, I refund it in full.
- **Final:** Renewed by mistake? Email me within 14 days of the charge, before you use it, and I refund it in full.
- **Iteration note:** R1 caught a dropped 'unused' condition that widened the refund promise; R2 approved with it restored.

### refund-AT8 (bottom CTA, `website/refund.html:241`)
- **Before:** Manage Plan
- **Final:** Cancel or manage my plan
- **Iteration note:** R1 approved: 'Manage Plan' now names the cancel path.
