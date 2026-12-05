# terms (/terms)

**File:** `website/terms.html`  
**Grade:** D  
**Pillars:** A: D, B: D, C: C, D: D, E: D

**Rationale:** FKGL 18.74 (harness: 699 words, 20 sentences) with 90-word bullets, generic EULA boilerplate, an em-dash, 'we/us' voice that clashes with the site's 'I', a false claim that Safari on macOS and iOS is covered, and a '391 ABP cosmetic/video filters' figure that is not in the canonical facts. Missing standard consumer clauses (trader address, price changes, ending the contract, changes to terms).

**Summary:** Jurisdiction (England and Wales) and the liability carve-out are right, but the page reads like generated legalese with marketing copy pasted into the licence grant.

## AI tells and copy rewrites (draft round)

### terms-AT1: clause 1 opening (Filler)
- Location: `website/terms.html:196`
- Before: "These Terms of Service and End-User License Agreement ("Terms") constitute a legally binding agreement between you ("User" or "Customer") and Benjamin Cook (trading as SWEEPR Deepblock, "SWEEPR", "we", "us", or "our") governing your download, installation, activation, and use of..."
- Draft: "These terms are a contract between you and me, Benjamin Cook, a UK sole trader trading as Sweepr DeepBlock. They cover the Sweepr DeepBlock browser extension, the Android companion app and this website. By installing or using Sweepr DeepBlock, you agree to them."
- Status: draft (final pending Editorial Critic)

### terms-AT2: covered browsers list (Filler)
- Location: `website/terms.html:196`
- Before: "Apple Safari on macOS & iOS, Brave, and Opera across Windows, macOS, Linux, iOS, and Android"
- Draft: "Chrome, Edge, Brave, Opera and Firefox (desktop and Android). Safari is waiting for App Store approval and will be covered when it goes live."
- Status: draft (final pending Editorial Critic)

### terms-AT3: trial bullet (Em-dash)
- Location: `website/terms.html:206`
- Before: "Every fresh install automatically begins a 7-day full Pro trial with zero credit card or account required—providing full network/video ad & tracker blocking, YouTube Shield..."
- Draft: "Free 7-day trial: every new install gets all Pro features for 7 days. You do not need a card or an account. On day 8, Pro features switch off until you add a paid licence key."
- Status: draft (final pending Editorial Critic)

### terms-AT4: Pro licence bullet (Feature-not-outcome)
- Location: `website/terms.html:207`
- Before: "36,019 static MV3 rules + 100 OTA dynamic rules + 391 ABP cosmetic/video filters"
- Draft: "Pro unlocks all features on up to 5 of your own browsers or devices at the same time. The Complete Suite (£89.99 a year) adds Sweepr VPN and Sweepr Cleaner on the same 5 devices."
- Status: draft (final pending Editorial Critic)

### terms-AT5: clause 3 intro (Hype adjective)
- Location: `website/terms.html:213`
- Before: "SWEEPR Deepblock Pro is offered on transparent recurring subscription plans ... All payments are processed securely via Stripe"
- Draft: "Pro is a subscription. You pay through Stripe (card, Apple Pay, Google Pay, Link, Revolut Pay, Amazon Pay) or PayPal."
- Status: draft (final pending Editorial Critic)

### terms-AT6: renewal bullet (Hype adjective)
- Location: `website/terms.html:218`
- Before: "...renew at the same flat rate with zero Year-2 renewal-shock markups; Monthly (£1.99 1st month intro) renews at the standard monthly rate..."
- Draft: "6-month (£19.99), annual (£29.99) and Complete Suite (£89.99) plans renew at the same price. Monthly costs £1.99 for the first month, then £4.99 a month. Cancel any time in the Customer Portal and Pro stays on until the paid period ends."
- Status: draft (final pending Editorial Critic)

### terms-AT7: refund bullet (Hedged/neutral)
- Location: `website/terms.html:219`
- Before: "Initial subscription purchases and eligible unused accidental renewals are covered within 14 calendar days"
- Draft: "You can get a full refund within 14 days of buying, and within 14 days of a renewal you did not mean to keep. See the Refund Policy."
- Status: draft (final pending Editorial Critic)

### terms-AT8: clause 4 (Hype adjective)
- Location: `website/terms.html:225`
- Before: "SWEEPR Deepblock is engineered to block intrusive advertisements ... may pause SWEEPR Deepblock on any trusted site with a single click (Alt+Shift+S)."
- Draft: "Sites change often, so Sweepr DeepBlock may sometimes break part of a page. Check important pages such as banking and checkout. To pause Sweepr DeepBlock on one site, press Alt+Shift+S or use the switch in the popup."
- Status: draft (final pending Editorial Critic)

### terms-AT9: last updated line (Filler)
- Location: `website/terms.html:187`
- Before: "Last Updated: November 2026 • Benjamin Cook (trading as SWEEPR Deepblock)"
- Draft: "Last updated: [exact edit date, e.g. 3 December 2026]. Benjamin Cook, UK sole trader, trading as Sweepr DeepBlock."
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Add a 6-line plain-English summary box at the top ('The short version'), with each line linking to its clause, the way Basecamp and Proton do.
- Keep a public change log of terms versions (date + one-line change) at the bottom.

## Content / UX writing issues

- **Use Plain, Everyday Language** (Fail): FKGL 18.74 via computeFkglFromHtml (699 words / 20 sentences); clause 1 is one 100+ word sentence (terms.html:196). Fix: Rewrite to one idea per sentence, target FKGL <= 10 for legal text; apply AT1-AT8.
- **Write for Scannability** (Fail): Renewal bullet at terms.html:218 is one ~90-word sentence. Fix: Split into one bullet per plan and one bullet for how to cancel.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): 'we/us/our' (terms.html:196) vs 'I' on refund and privacy pages; brand cased 'SWEEPR Deepblock' throughout. Fix: Use 'I' and 'Sweepr DeepBlock'.
- **Provide Helpful Microcopy at Friction Points** (Fail): No clauses for: trader geographic address, price changes and notice, ending the contract by either side, suspension for abuse, changes to these terms, complaints contact (terms.html:191-246). Fix: Add clauses 7-11: 'How I tell you about price changes (30 days email notice)', 'Ending your plan', 'When I can suspend a key', 'Changes to these terms', 'My postal address' (a sole trader must give a geographic address under the Consumer Contracts Regulations 2013).

## UX law issues

- **Cognitive Load** (Fail): FKGL 18.74; 6 sections averaging 116 words each. Fix: Add the summary box; shorten clauses.
- **Jakob's Law** (Needs Work): Users expect standard headings (Changes, Ending your subscription, Contact); only 6 sections exist. Fix: Add the missing clauses as numbered sections.
- **Chunking** (Needs Work): Licence grant (terms.html:207) mixes feature list, rule counts and Suite pricing. Fix: Move features to /pricing; keep the grant to licence scope and device limit.

## Responsive

- **desktop**: 12 lines over 90 characters (evidence: render/terms.json desktop longLinesOver90ch 12, maxLineCh 91). Fix: Add 'max-w-[72ch]' to section p and li.
- **mobile**: Sales sticky bar on terms page (evidence: terms.html:284). Fix: Do not render the mobile sticky sales bar on /terms: remove its markup from website/terms.html:284 (or add hidden to it on this page).

## Privacy and pricing

- Terms say Safari on macOS and iOS is covered; Safari is in App Store review, not live (evidence: terms.html:196; canonical facts (notes.md section 1)). Fix: Use AT2.
- '391 ABP cosmetic/video filters' is not in the canonical facts and appears nowhere in the SOT (evidence: terms.html:207; registry CL-notes-SOT). Fix: Delete the number, or add it to notes.md with its source first.
- No digital-content consent wording, though the trial starts and paid Pro unlocks immediately (evidence: terms.html clause 3; website/order.html (no consent text)). Fix: Add: 'Pro starts as soon as you pay. You agree to this, and you still have my 14-day refund.' to terms and to checkout.

## SaaS lifecycle

- **Retention/Renewal**: No price-change or renewal-notice clause (evidence: terms.html:214-220). Fix: Add a clause promising 30 days email notice of any price change, and the pre-renewal reminder.

## Technical / SEO

- Title and meta description use 'SWEEPR Deepblock' while the site brand is 'Sweepr DeepBlock' (evidence: terms.html <title>, meta description (registry SEO-terms)). Fix: Change to 'Terms of Service & Licence | Sweepr DeepBlock' (tribunal).
- Section headings have no id anchors, so the refund page cannot deep-link to clause 3 (evidence: terms.html:200-241). Fix: Add id='subscriptions', id='refunds' etc. to each section.

## What to delete / cut

- Feature and rule-count list inside the licence grant (terms.html:206-207): marketing copy that will drift from the pricing page.
- '391 ABP cosmetic/video filters' (terms.html:207): unsourced number.
- 'zero Year-2 renewal-shock markups' and 'engineered' (terms.html:218, 225): sales language in a contract.
- Mobile sticky install bar (terms.html:284 block).

## Registry conflicts (to tribunal)

- `SEO-terms`: Title/meta casing 'SWEEPR Deepblock' to 'Sweepr DeepBlock'. Why: Brand consistency (house style rule 7)
- `CL-notes-SOT`: Remove '391 ABP cosmetic/video filters' figure. Why: Not part of the source-of-truth facts

## Actions

- **P0** Remove the false Safari coverage and unsourced 391 figure [website/terms.html] Pillar A, Cognitive Bias, effort Low, impact High. Apply AT2 and AT4.
- **P1** Rewrite terms in plain English with missing consumer clauses [website/terms.html] Pillar B, Use Plain, Everyday Language, effort Med, impact High. AT1-AT9; add clauses 7-11 incl. geographic address and price-change notice.
- **P1** Add digital-content consent at checkout [website/order.html, website/terms.html] Pillar E, Error Prevention, effort Low, impact Med. One line above Pay plus terms clause.
- **P2** Add summary box and anchors [website/terms.html] Pillar B, Write for Scannability, effort Low, impact Med. 'The short version' box; section ids.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### terms-AT1 (clause 1 opening, `website/terms.html:196`)
- **Before:** These Terms of Service and End-User License Agreement ("Terms") constitute a legally binding agreement between you ("User" or "Customer") and Benjamin Cook (trading as SWEEPR Deepblock, "SWEEPR", "we", "us", or "our") governing your download, installation, activation, and use of...
- **Final:** These terms are a contract between you and me, Benjamin Cook, a UK sole trader trading as Sweepr DeepBlock. They cover the Sweepr DeepBlock browser extension, the Android companion app and this website. By installing or using Sweepr DeepBlock, you agree to them.
- **Iteration note:** R1 approved: cut the legalese definitions list to three plain sentences.

### terms-AT2 (covered browsers list, `website/terms.html:196`)
- **Before:** Apple Safari on macOS & iOS, Brave, and Opera across Windows, macOS, Linux, iOS, and Android
- **Final:** Chrome, Edge, Brave and Opera on desktop, and Firefox on desktop and Android. Safari is waiting for App Store approval and will be covered when it goes live.
- **Iteration note:** R1 fixed the 'all five on Android' ambiguity; R2 approved.

### terms-AT3 (trial bullet, `website/terms.html:206`)
- **Before:** Every fresh install automatically begins a 7-day full Pro trial with zero credit card or account required—providing full network/video ad & tracker blocking, YouTube Shield...
- **Final:** Free 7-day trial: every new install gets all Pro features for 7 days. You do not need a card or an account. On day 8, Pro features switch off until you add a paid licence key.
- **Iteration note:** R1 approved: removed the em-dash and the feature dump; kept the day-8 rule.

### terms-AT4 (Pro licence bullet, `website/terms.html:207`)
- **Before:** 36,019 static MV3 rules + 100 OTA dynamic rules + 391 ABP cosmetic/video filters
- **Final:** Pro unlocks all features on up to 5 of your own browsers or devices at the same time. The Complete Suite (£89.99 a year) adds Sweepr VPN and Sweepr Cleaner on the same 5 devices.
- **Iteration note:** R1 approved: swapped a rule-count spec list for what the licence actually grants.

### terms-AT5 (clause 3 intro, `website/terms.html:213`)
- **Before:** SWEEPR Deepblock Pro is offered on transparent recurring subscription plans ... All payments are processed securely via Stripe
- **Final:** Pro is a subscription. You pay through Stripe (card, Apple Pay, Google Pay, Link, Revolut Pay, Amazon Pay) or PayPal.
- **Iteration note:** R1 approved: removed the hype adjectives from the billing clause.

### terms-AT6 (renewal bullet, `website/terms.html:218`)
- **Before:** ...renew at the same flat rate with zero Year-2 renewal-shock markups; Monthly (£1.99 1st month intro) renews at the standard monthly rate...
- **Final:** 6-month (£19.99), annual (£29.99) and Complete Suite (£89.99) plans renew at the same price. Monthly costs £1.99 for the first month, then £4.99 a month. Cancel any time in the Customer Portal and Pro stays on until the paid period ends.
- **Iteration note:** R1 approved: replaced 'zero Year-2 renewal-shock markups' with plain renewal prices.

### terms-AT7 (refund bullet, `website/terms.html:219`)
- **Before:** Initial subscription purchases and eligible unused accidental renewals are covered within 14 calendar days
- **Final:** You can get a full refund within 14 days of buying, or within 14 days of a renewal you did not mean to buy and have not used. See the Refund Policy.
- **Iteration note:** R1 restored the 'not used' condition; R2 approved, matching refund-AT7.

### terms-AT8 (clause 4, `website/terms.html:225`)
- **Before:** SWEEPR Deepblock is engineered to block intrusive advertisements ... may pause SWEEPR Deepblock on any trusted site with a single click (Alt+Shift+S).
- **Final:** Sites change often, so Sweepr DeepBlock may sometimes break part of a page. If a payment or banking page acts oddly, pause Sweepr DeepBlock on that site and try again. To pause it, press Alt+Shift+S (Control+Shift+S on a Mac) or use the switch in the popup.
- **Iteration note:** R1 replaced a vague 'check important pages' and added the Mac shortcut; R2 approved.

### terms-AT9 (last updated line, `website/terms.html:187`)
- **Before:** Last Updated: November 2026 • Benjamin Cook (trading as SWEEPR Deepblock)
- **Final:** Last updated: 3 December 2026. Benjamin Cook, UK sole trader, trading as Sweepr DeepBlock.
- **Iteration note:** R1 removed a placeholder date; R2 approved.

## Verifier corrections (Phase 4A, 4 Dec 2026)

