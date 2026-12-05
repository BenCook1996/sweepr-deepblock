# uninstall (/uninstall)

**File:** `website/uninstall.html`  
**Grade:** D  
**Pillars:** A: C, B: C, C: C, D: D, E: D

**Rationale:** The tone is human and the quick fixes are useful, but the free-text 'site URL or note' field is sent to Google Analytics as an event parameter (uninstall.html:184-186 to nav.js sweeprTrackEvent to server.js /api/analytics/event ep.site), the page never warns that removing the extension does not stop a subscription, and the reason list misses price, privacy and 'switched to another blocker'.

**Summary:** A good idea with a privacy leak and a billing trap: users who uninstall may think they have cancelled.

## AI tells and copy rewrites (draft round)

### uninstall-AT1: h1 (AI cliche)
- Location: `website/uninstall.html:146`
- Before: "Sorry to See You Go"
- Draft: "Sweepr DeepBlock is removed"
- Status: draft (final pending Editorial Critic)

### uninstall-AT2: intro (Hedged/neutral)
- Location: `website/uninstall.html:147`
- Before: "I am Benjamin Cook, the sole developer of Sweepr DeepBlock. If something broke or looked wrong, tell me below so I can fix it."
- Draft: "I'm Benjamin Cook, and I build Sweepr DeepBlock on my own. Pick the reason you removed it. I use the totals to decide what to fix first."
- Status: draft (final pending Editorial Critic)

### uninstall-AT3: form buttons (missing warning) (Filler)
- Location: `website/uninstall.html:157-159`
- Before: "Send Feedback / Cancel Subscription"
- Draft: "Removing the extension does not cancel a paid plan. To stop renewal, cancel in the Customer Portal. [Send reason] [Cancel my renewal]"
- Status: draft (final pending Editorial Critic)

### uninstall-AT4: reason options (Filler)
- Location: `website/uninstall.html:150-153`
- Before: "Ads still showed / A website layout or login broke / 7-day Pro trial ended / Background tabs slept too soon"
- Draft: "Ads still showed / A site broke / My trial ended / Too expensive / Worried about permissions or privacy / Switched to another blocker / Tabs slept too soon / Something else"
- Status: draft (final pending Editorial Critic)

### uninstall-AT5: ack message (Filler)
- Location: `website/uninstall.html:161`
- Before: "Saved. For a quick 14-day refund or fix, email support@sweeprdeepblock.com."
- Draft: "Thanks. If you paid in the last 14 days, email support@sweeprdeepblock.com with your checkout email for a full refund."
- Status: draft (final pending Editorial Critic)

### uninstall-AT6: quick fix: site broke (Filler)
- Location: `website/uninstall.html:166`
- Before: "Reinstall and press Alt+Shift+S to pause one host while keeping other sites clean."
- Draft: "Reinstall, open the site that broke, and press Alt+Shift+S. Sweepr DeepBlock pauses on that site only."
- Status: draft (final pending Editorial Critic)

### uninstall-AT7: free-text label (Filler)
- Location: `website/uninstall.html:155`
- Before: "Optional site URL or note"
- Draft: "Which site broke? (site name only, for example bbc.co.uk)"
- Status: draft (final pending Editorial Critic)

## Proof of work to add

- Publish a monthly 'Why people uninstalled' tally (top 3 reasons and what I changed) on /releases once the gate opens, built from this form's real counts.

## Content / UX writing issues

- **Provide Helpful Microcopy at Friction Points** (Fail): No statement that uninstalling leaves billing active; 'Cancel Subscription' button (uninstall.html:159) has no context. Fix: Add the AT3 sentence above the buttons.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): 'Sorry to See You Go' (uninstall.html:146) is a stock exit phrase. Fix: Use AT1: state what happened, calmly.
- **Eliminate Redundancy** (Needs Work): Customer Portal linked twice (uninstall.html:159, :167) and Support twice (:168, :172). Fix: Keep the form buttons; drop the second pair in Common Quick Fixes.

## UX law issues

- **Error Prevention** (Fail): Free text sent to GA4 can contain emails or full URLs (uninstall.html:184-186; server.js:8382-8392 copies params into ep.*). Fix: Restrict to a domain (strip path/query with new URL()), reject '@', and send to /api/support instead of GA4.
- **Peak-End Rule** (Needs Work): The last thing a leaving user sees is a big green 'Reinstall Sweepr DeepBlock' and an 18-link SEO footer (uninstall.html:171, footer). Fix: Make Reinstall secondary; end with the refund line and a plain footer.
- **Choice Overload** (Needs Work): Header 'Add to Browser' plus 'Reinstall' plus 'Cancel Subscription' plus 'Send Feedback' (render/uninstall.json tablet aboveFoldCtas). Fix: Remove the header CTA on /uninstall.
- **Hick's Law** (Needs Work): Four reasons force mis-categorisation; no 'Other'. Fix: Use the 8 reasons in AT4 with 'Something else'.

## Responsive

- **mobile**: Radio inputs 13x13px; inline 'Support page' link 105x20 (evidence: render/uninstall.json mobile tapSamples). Fix: Labels are 48px so targets pass; set radios to 20px; make standalone links min-height 44px.
- **desktop**: Line length reaches 90ch (evidence: render/uninstall.json desktop maxLineCh 90). Fix: max-w-[72ch] on main p and li.

## Privacy and pricing

- User-typed text goes to Google Analytics as event parameter 'site' (evidence: uninstall.html:185 sweeprTrackEvent('extension_uninstalled_feedback',{reason, site}); nav.js:20-46; server.js:8360-8392). Fix: Drop the 'site' param from the GA4 event; send reason + domain to /api/support (category 'uninstall').
- No Privacy link in the footer (evidence: grep href="/privacy" uninstall.html returns 0). Fix: Add Privacy to the footer.

## SaaS lifecycle

- **Retention/Renewal**: Uninstall does not cancel billing and the page does not say so, which invites chargebacks (evidence: uninstall.html:157-160). Fix: AT3 warning; if the visitor has a portal session, show the renewal date.
- **Retention/Renewal**: Feedback ends in analytics, not in a support queue, so 'site broke' reports never become rule fixes (evidence: uninstall.html:184-186). Fix: Route 'ads_missed' and 'site_broken' with the domain to /api/support so they land in the same queue as support.html tickets.

## Technical / SEO

- noindex correct (CL-P1-5) (evidence: uninstall.html head). Fix: No change.

## What to delete / cut

- Header 'Add to Browser' CTA on /uninstall (uninstall.html:124).
- Second Customer Portal and Support links in Common Quick Fixes (uninstall.html:167-168).
- 'site' free-text param in the GA4 event (uninstall.html:185).

## Registry conflicts (to tribunal)

- `CRM-event-extension_uninstalled_feedback`: Keep the event and reason param; drop the free-text 'site' param; add new reason values. Why: Stops personal data reaching GA4; new values widen the reason taxonomy
- `CRM-uninstall-url`: No URL change. Why: Guardrail only: chrome.runtime.setUninstallURL target stays /uninstall

## Actions

- **P0** Stop sending free text to GA4 [website/uninstall.html] Pillar E, Error Prevention, effort Low, impact High. Remove 'site' from the event; POST reason + domain to /api/support.
- **P0** Warn that uninstalling does not cancel billing [website/uninstall.html] Pillar B, Provide Helpful Microcopy at Friction Points, effort Low, impact High. AT3 above the buttons.
- **P1** Widen the reason list and fix the headline [website/uninstall.html] Pillar B, Hick's Law, effort Low, impact Med. AT1, AT4.
- **P2** Make Reinstall secondary and trim footer [website/uninstall.html] Pillar C, Peak-End Rule, effort Low, impact Low. Swap btn-go to outline style; Privacy/Terms/Support footer.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### uninstall-AT1 (h1, `website/uninstall.html:146`)
- **Before:** Sorry to See You Go
- **Final:** Sweepr DeepBlock is removed
- **Iteration note:** R1 approved: replaced 'Sorry to See You Go' cliche with a plain state.

### uninstall-AT2 (intro, `website/uninstall.html:147`)
- **Before:** I am Benjamin Cook, the sole developer of Sweepr DeepBlock. If something broke or looked wrong, tell me below so I can fix it.
- **Final:** I'm Benjamin Cook, and I build Sweepr DeepBlock on my own. Pick the reason you removed it. I use the totals to decide what to fix first.
- **Iteration note:** R1 approved: tightened and added what the answer is used for.

### uninstall-AT3 (form buttons (missing warning), `website/uninstall.html:157-159`)
- **Before:** Send Feedback / Cancel Subscription
- **Final:** Removing the extension does not cancel a paid plan. To stop renewal, cancel in the Customer Portal. [Send reason] [Cancel my renewal]
- **Iteration note:** R1 approved: added the uninstall-does-not-cancel warning and action labels.

### uninstall-AT4 (reason options, `website/uninstall.html:150-153`)
- **Before:** Ads still showed / A website layout or login broke / 7-day Pro trial ended / Background tabs slept too soon
- **Final:** Ads still showed / A site broke / My trial ended / Too expensive / Worried about permissions or privacy / Switched to another blocker / Tabs slept too soon / Something else
- **Iteration note:** R1 approved: added the missing price, privacy and switched-blocker reasons; flagged the CRM event change.

### uninstall-AT5 (ack message, `website/uninstall.html:161`)
- **Before:** Saved. For a quick 14-day refund or fix, email support@sweeprdeepblock.com.
- **Final:** Thanks. If you paid in the last 14 days, email support@sweeprdeepblock.com with your checkout email for a full refund.
- **Iteration note:** R1 approved: 'Saved. For a quick ... refund or fix' became one clear refund instruction.

### uninstall-AT6 (quick fix: site broke, `website/uninstall.html:166`)
- **Before:** Reinstall and press Alt+Shift+S to pause one host while keeping other sites clean.
- **Final:** Reinstall, open the site that broke, and press Alt+Shift+S (Control+Shift+S on a Mac). Sweepr DeepBlock pauses on that site only.
- **Iteration note:** R1 added the Mac shortcut; R2 approved.

### uninstall-AT7 (free-text label, `website/uninstall.html:155`)
- **Before:** Optional site URL or note
- **Final:** Which site broke? (optional, site name only, for example bbc.co.uk)
- **Iteration note:** R1 restored 'optional'; R2 approved.
