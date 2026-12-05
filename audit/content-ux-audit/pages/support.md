# support (/support)

**File:** `website/support.html`  
**Grade:** C  
**Pillars:** A: C, B: C, C: C, D: C, E: D

**Rationale:** Short, first-person copy at FKGL 4.47 with real facts (24-hour reply, 1-day refunds, Alt+Shift+S). But the form makes users type their browser and device while the page already knows them, server error codes such as 'email_subject_and_message_required' are shown to users as-is, and the page uses the same generic 3-card grid and question-style h1 as every SaaS help centre.

**Summary:** A usable help page with honest sole-trader tone. It falls down on the support handoff: it captures no context, shows raw error codes, and runs a sales sticky bar on a support page.

## AI tells and copy rewrites (draft round)

### support-AT1: h1 (Swap Test fail, Swap Test fail)
- Location: `website/support.html:172-174`
- Before: "How Can I Help You Today?"
- Draft: "Get help with Sweepr DeepBlock"
- Status: draft (final pending Editorial Critic)

### support-AT2: hero badge (Filler)
- Location: `website/support.html:171`
- Before: "Direct Help from Benjamin Cook · Updated 3 Dec 2026"
- Draft: "Answered by Benjamin Cook, every day 08:00 to 20:00 UK time"
- Status: draft (final pending Editorial Critic)

### support-AT3: self-help intro (Hedged/neutral)
- Location: `website/support.html:299`
- Before: "Fix common setup, key, and ad rule issues in two minutes."
- Draft: "Most problems below take one click or one shortcut to fix."
- Status: draft (final pending Editorial Critic)

### support-AT4: self-help card 3 body (Filler)
- Location: `website/support.html:312`
- Before: "If a new video ad or cookie banner slips past, send me the link above. I ship a live rule update without waiting for store review."
- Draft: "Paste the page address into the form above. I push rule fixes over the air, so you get them without waiting for a store update."
- Status: draft (final pending Editorial Critic)

### support-AT5: form error state (Filler)
- Location: `website/support.html:403, 418 (shows server.js:7721/7726 codes)`
- Before: "email_subject_and_message_required / rate_limit_exceeded (raw data.error shown to the user)"
- Draft: "Add your email, a subject and a message, then press Send again. | You have sent several messages in a minute. Wait 60 seconds, or email support@sweeprdeepblock.com."
- Status: draft (final pending Editorial Critic)

### support-AT6: form success state (Filler)
- Location: `website/support.html:405`
- Before: "✓ Ticket #DB-123456 created! I will reply to you@example.com within 24 hours."
- Draft: "Got it. Your ticket is DB-123456. I will reply to you@example.com within 24 hours."
- Status: draft (final pending Editorial Critic)

### support-AT7: message placeholder (Feature-not-outcome)
- Location: `website/support.html:246`
- Before: "Share your browser, device, or checkout email..."
- Draft: "What happened, and on which site?"
- Status: draft (final pending Editorial Critic)

### support-AT8: support hours (Filler)
- Location: `website/support.html:271`
- Before: "Monday to Sunday, 08:00 to 20:00 GMT. Portal cancel works 24/7."
- Draft: "Every day, 08:00 to 20:00 UK time. You can cancel in the portal at any hour."
- Status: draft (final pending Editorial Critic)

### support-AT9: quick answer: activate Pro (Filler)
- Location: `website/support.html:281`
- Before: "Click the shield icon and paste your key, or sign in at the Customer Portal."
- Draft: "Click the Sweepr DeepBlock icon, open Have a Pro License Key?, then press Paste & Unlock."
- Status: draft (final pending Editorial Critic)

### support-AT10: submit button + loading label (Filler)
- Location: `website/support.html:252, 386`
- Before: "Send Message to Support → / Submitting Request..."
- Draft: "Send my message / Sending..."
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Add a 6-second screen recording (WebM, under 300 KB) of the popup's 'Pause 5m' and Alt+Shift+S flow inside the '2. Pause a Broken Site' card (support.html:307), so users see the exact control.
- Add an annotated popup screenshot showing where 'Have a Pro License Key?' sits, next to Quick Answers > How do I activate Pro? (support.html:280).
- Show a real median first-reply time from the CRM ticket log (e.g. 'Median reply last 30 days: Xh') under 'I reply within 24 hours' (support.html:213), only once the number is pulled from real tickets.

## Content / UX writing issues

- **Provide Helpful Microcopy at Friction Points** (Fail): support.html:403 and :418 print data.error, which is a machine code from server.js:7721 ('rate_limit_exceeded'), :7726 ('email_subject_and_message_required') and :7790 ('support_unavailable'). Fix: Add a map in the submit handler: const MSG={email_subject_and_message_required:'Add your email, a subject and a message, then press Send again.',rate_limit_exceeded:'You have sent several messages in a minute. Wait 60 seconds, or email support@sweeprdeepblock.com.',support_unavailable:'My ticket system is down. Email support@sweeprdeepblock.com and I will reply the same way.',cross_origin_forbidden:'Reload this page and try again.'}; show MSG[data.error] || the email fallback.
- **Front-Load Information** (Needs Work): h1 at support.html:172 is a question; the reply promise ('I reply within 24 hours') sits at :213 below three cards. Fix: Use the h1 rewrite and move 'I reply within 24 hours, 08:00 to 20:00 UK time' into the hero paragraph at :176.
- **Eliminate Redundancy** (Needs Work): /login is linked 6 times in main (support.html:186, 195, 267, 281, 285, 304); the Customer Portal appears in the top card, Direct Contact and Quick Answers. Fix: Keep the two top-card buttons and the Quick Answers inline links; delete the 'Customer Portal' row in Direct Contact (:265-268).
- **Prioritize Action-Oriented Labels** (Needs Work): support.html:196 'Refund Policy' button sits beside 'Cancel Online' but opens a policy page, not a refund request. Fix: Relabel to 'Ask for a refund' and point it at #supportForm with the Billing chip preselected (add ?topic=billing and read it in the chip script).

## UX law issues

- **Tesler's Law** (Fail): Form fields at support.html:216-254 send only name, email, category, subject, message (:399); server.js:7735 already accepts 'os' but the page never sends it, and the placeholder at :246 asks the user to type browser and device. Fix: Add hidden fields filled on load: browser + version and OS from navigator.userAgentData (fallback UA parse already in nav.js detectedPlatform), extension installed yes/no (data attribute the extension content script sets), and plan state from the portal session if present. Send them as os, browser, plan_state in the JSON body.
- **Visibility of System Status** (Needs Work): server.js:7760-7771 returns 202 queued:true when the CRM is down, but support.html:405 shows the same 'created!' message. Fix: If data.queued, say: 'Got it. My ticket system is slow right now, so your message is queued. I will still reply within 24 hours.'
- **Choice Overload** (Needs Work): Mobile aboveFoldCtas: 'Open Customer Portal', 'Cancel Online', 'Refund Policy', 'Install Now' (render/support.json mobile); plus 18 footer links and a sales sticky bar. Fix: Remove the sticky install bar on /support (support.html:350-359) and cut the footer to Privacy, Terms, Refund, Support on this page.
- **Fitts's Law** (Needs Work): render/support.json desktop tapUnder24: 9 (samples 'support@sweeprdeepblock.com 253x20', '/login 44x20'). Fix: For the standalone contact links at support.html:263 and :267 add class 'inline-flex items-center min-h-[44px]'. Inline links inside sentences are exempt from WCAG 2.5.8 and can stay.
- **Error Prevention** (Needs Work): support.html:220 placeholder 'Hannah Carter' looks like a pre-filled name; no inline email validation before submit. Fix: Change the placeholder to 'Your first name (optional)'; add type=email validation message on blur: 'Check this email. It should look like name@example.com.'

## Responsive

- **mobile**: A sales bar ('14-Day Money-Back Guarantee / Install Now') is fixed to the bottom of a support page and covers the form submit area while scrolling (evidence: render/support.json mobile aboveFoldCtas includes 'Install Now'; support.html:350). Fix: Delete the sticky bar block on support.html, or add class 'hidden' when location.pathname is /support, /refund, /privacy or /terms.
- **desktop**: Hero h1 at 48px plus a 3-card grid pushes the form below the fold at 1440x900 (evidence: screenshots/support.desktop.fold.jpg (form label row at the very bottom)). Fix: Reduce the h1 to text-4xl at md and move the form above the 3 cards, or put the cards in a single row of 3 links (no body text).

## Privacy and pricing

- GA4 (via /metrics, gtag config at support.html:55-75) loads on the support page with no consent step, so people writing in about privacy are measured before they agree (evidence: support.html:55-75; server.js:8311-8330 forwards the visitor IP to Google as _uip). Fix: Default GA4 to consent 'denied' (gtag('consent','default',{analytics_storage:'denied'})) and only grant after an explicit choice, or stop sending _uip. See the privacy page actions.
- Support tickets go to a CRM hosted on Railway (server.js:7737 requestSweeprCrm), but the privacy policy only says 'I read your name, email, and note' (evidence: privacy.html:197). Fix: Add to the privacy page: 'Support messages are stored in my support system, hosted by Railway.'

## SaaS lifecycle

- **Retention/Renewal**: Self-serve to support handoff loses context: plan, browser, OS and extension version are not captured, so the first reply is usually a question (evidence: support.html:399 body; server.js:7735 os field unused). Fix: Send browser, os, extension_version and plan_state with each ticket (see Tesler's Law fix).
- **Retention/Renewal**: Refund requests need a free-text email; there is no 'Ask for a refund' path with the order pre-identified (evidence: support.html:196; website/login.html has no refund control (grep 'refund' returns 0)). Fix: Add a 'Request refund' button in the portal for purchases under 14 days old that creates a billing ticket with the order ID attached.

## Technical / SEO

- og:image is the cookie auto-reject store slide, unrelated to support (evidence: support.html:28 og:image slide-3-cookie-autoreject.png). Fix: Use a support-specific og image (e.g. /og/support.png showing the portal and reply time).
- og:description names 4 browsers; page body names 5 (adds Opera) (evidence: support.html:27 vs :203). Fix: Change og:description to 'Cancel in 1 click, find your licence key, or message Benjamin Cook. Replies within 24 hours.'

## What to delete / cut

- Mobile sticky install bar (support.html:350-359): sales CTA on a support page.
- Direct Contact > 'Customer Portal' row (support.html:265-268): third copy of the same link.
- Self-help card '4. Tab & RAM Tamer' (support.html:314-317): a feature blurb, not a support task.
- Placeholder 'Hannah Carter' (support.html:220): reads as pre-filled data.

## Registry conflicts (to tribunal)

- `CRM-forms`: Add browser, os, extension_version and plan_state fields to the support form payload; keep email, subject, message names unchanged. Why: Context capture removes a back-and-forth on most tickets; server already accepts os
- `SEO-support`: Change h1 'How Can I Help You Today?' to 'Get help with Sweepr DeepBlock'. Why: Front-loads the task and the brand; current h1 is a generic help-centre phrase

## Actions

- **P0** Show human error messages on the support form [website/support.html] Pillar B, Provide Helpful Microcopy at Friction Points, effort Low, impact High. Map data.error codes to plain sentences (see contentIssues) in support.html:402-419; handle data.queued.
- **P0** Capture browser, OS, extension version and plan with each ticket [website/support.html, server.js] Pillar E, Tesler's Law, effort Med, impact High. Add hidden fields populated from navigator.userAgentData / nav.js detectedPlatform; send os, browser, extension_version, plan_state; server.js:7728-7736 copy them into ticketPayload.
- **P1** Remove the sticky install bar from support and legal pages [website/support.html, website/refund.html, website/privacy.html, website/terms.html] Pillar D, Choice Overload, effort Low, impact Med. Delete the fixed bottom bar block or hide it on these paths.
- **P1** Rewrite h1 and hero to front-load reply time (tribunal: SEO-support) [website/support.html] Pillar A, Front-Load Information, effort Low, impact Med. h1 'Get help with Sweepr DeepBlock'; hero: 'Cancel in 1 click, find your key, or message me. I reply within 24 hours, 08:00 to 20:00 UK time.'
- **P2** Fix 'GMT' to 'UK time' and tidy labels [website/support.html] Pillar B, Keep Voice Consistent, Adapt Tone to Context, effort Low, impact Low. Apply AT8 and AT10 rewrites; 44px min-height on standalone contact links.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### support-AT1 (h1, `website/support.html:172-174`)
- **Before:** How Can I Help You Today?
- **Final:** Ask the person who builds Sweepr DeepBlock
- **Iteration note:** R1 caught a Swap Test fail on the h1; R2 approved a builder-led h1 (registry SEO-support flagged).

### support-AT2 (hero badge, `website/support.html:171`)
- **Before:** Direct Help from Benjamin Cook · Updated 3 Dec 2026
- **Final:** Answered by Benjamin Cook, who builds Sweepr DeepBlock
- **Iteration note:** R1 cut hours that repeated the Support Hours block; R2 approved.

### support-AT3 (self-help intro, `website/support.html:299`)
- **Before:** Fix common setup, key, and ad rule issues in two minutes.
- **Final:** Try these four fixes before you write to me.
- **Iteration note:** R1 caught a false 'one click' claim and the 'Most' hedge; R2 approved a plain lead.

### support-AT4 (self-help card 3 body, `website/support.html:312`)
- **Before:** If a new video ad or cookie banner slips past, send me the link above. I ship a live rule update without waiting for store review.
- **Final:** Paste the page address into the message box above. I add fixes to my live rules. The extension checks for new rules every 12 hours, so you do not wait for a store update.
- **Iteration note:** R1 cut 'over the air' jargon and added the 12-hour mechanism; R2 approved.

### support-AT5 (form error state, `website/support.html:403, 418 (shows server.js:7721/7726 codes)`)
- **Before:** email_subject_and_message_required / rate_limit_exceeded (raw data.error shown to the user)
- **Final:** Add a valid email, a subject and a message, then press Send again. | The limit is 10 messages a minute. Wait 60 seconds, or email support@sweeprdeepblock.com.
- **Iteration note:** R1 added 'valid email' and the real 10-a-minute limit; R2 approved.

### support-AT6 (form success state, `website/support.html:405`)
- **Before:** ✓ Ticket #DB-123456 created! I will reply to you@example.com within 24 hours.
- **Final:** Got it. Your ticket is DB-123456. I will reply to you@example.com within 24 hours.
- **Iteration note:** R1 approved: cut the tick emoji and exclamation; flagged the 'RECEIVED' fallback for dev.

### support-AT7 (message placeholder, `website/support.html:246`)
- **Before:** Share your browser, device, or checkout email...
- **Final:** What happened? Add the site, or your checkout email for billing.
- **Iteration note:** R1 restored the checkout-email ask for billing tickets; R2 approved.

### support-AT8 (support hours, `website/support.html:271`)
- **Before:** Monday to Sunday, 08:00 to 20:00 GMT. Portal cancel works 24/7.
- **Final:** Every day, 08:00 to 20:00 UK time. You can cancel in the portal at any hour.
- **Iteration note:** R1 approved: replaced 'GMT' with UK time and 'Portal cancel works 24/7' with a plain sentence.

### support-AT9 (quick answer: activate Pro, `website/support.html:281`)
- **Before:** Click the shield icon and paste your key, or sign in at the Customer Portal.
- **Final:** Copy your key from your receipt email. Click the Sweepr DeepBlock icon, open Have a Pro License Key?, then press Paste & Unlock. Or sign in at the Customer Portal.
- **Iteration note:** R1 added the copy-key step and kept the portal route; R2 approved.

### support-AT10 (submit button + loading label, `website/support.html:252, 386`)
- **Before:** Send Message to Support → / Submitting Request...
- **Final:** Send my message / Sending...
- **Iteration note:** R1 approved: 'Send Message to Support →' cut to 'Send my message'; 'Submitting Request...' to 'Sending...'.
