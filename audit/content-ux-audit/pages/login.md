# login (/login)

**File:** `website/login.html`  
**Grade:** D  
**Pillar grades:** A: C, B: D, C: C, D: D, E: D

**Rationale:** OTP sign-in works and is simple, but the portal promises 'update payment methods' (156) and meta 'update billing in 1 click' (12) with no billing UI; server-side switch-plan exists (server.js:6880) but has no button; cancel shows success even if the Stripe call fails because server.js:6851-6856 swallows the error and returns ok; failures of cancel and device removal are silent in the UI (664-669, 428-435); no renewal date, price or refund route is shown.

**Summary:** A tidy OTP form in front of a thin portal that cannot update billing, switch plans or show a renewal date, and can report a cancel that never reached Stripe.

## AI tells and Swap Test failures

### login-AT1 (Hedged/neutral)
- Location: `website/login.html:155` (h1)
- Before: "Login"
- Draft (round 1): "Your Sweepr DeepBlock account"
- Status: draft

### login-AT2 (Feature-not-outcome)
- Location: `website/login.html:156` (#headerSubtitle)
- Before: "Manage your subscription, update payment methods, and download the app."
- Draft (round 1): "See your key, your devices and your renewal date. Cancel in 1 click."
- Status: draft

### login-AT3 (Filler)
- Location: `website/login.html:165` (#haveCodeBtn)
- Before: "Already have a 6-digit code? Enter it here"
- Draft (round 1): "I already have a code"
- Status: draft

### login-AT4 (Hedged/neutral)
- Location: `website/login.html:540 / server.js:6494` (no-account error)
- Before: "No account found for this email address. Please sign up first or check your email."
- Draft (round 1): "I could not find a paid plan for that email. Use the email from your receipt. On a free trial? You do not need an account yet."
- Status: draft

### login-AT5 (Filler)
- Location: `website/login.html:588` (resend success)
- Before: "A fresh 6-digit login code has been sent! Please check your inbox and spam folder."
- Draft (round 1): "New code sent. Check your inbox and spam folder."
- Status: draft

### login-AT6 (Hedged/neutral)
- Location: `website/login.html:630` (verify success)
- Before: "Signed in! Your active subscription details are shown below."
- Draft (round 1): "You are signed in."
- Status: draft

### login-AT7 (AI cliche, Swap Test FAIL)
- Location: `website/login.html:201` (Active Modules line)
- Before: "Ad & Video Shield, Auto-Reject Cookie Cleanser, URL Tracker Stripper, Total Tab & RAM Tamer"
- Draft (round 1): "Ads blocked · Cookie banners rejected · Link trackers stripped · Idle tabs sleep"
- Status: draft

### login-AT8 (Filler)
- Location: `website/login.html:210` (devices help text)
- Before: "Purchased on desktop and downloaded the app separately on another device? Generate a one-time QR code below to activate your account on your separate device."
- Draft (round 1): "Installed on another browser? Show a QR code and scan it there, or copy the pairing code."
- Status: draft

### login-AT9 (Filler)
- Location: `website/login.html:213` (QR button)
- Before: "📱 Activate Separate Device via QR Code"
- Draft (round 1): "Add another browser"
- Status: draft

### login-AT10 (Hedged/neutral)
- Location: `website/login.html:232` (cancel button)
- Before: "1-Click Cancel Auto-Renewal"
- Draft (round 1): "Turn off renewal"
- Status: draft

### login-AT11 (Hedged/neutral)
- Location: `website/login.html:360` (cancelled badge)
- Before: "AUTO-RENEW CANCELLED (ACTIVE UNTIL TERM END)"
- Draft (round 1): "Renewal off. Pro stays on until [date]."
- Status: draft

### login-AT12 (Filler)
- Location: `website/login.html:238` (upsell footer)
- Before: "Don't have SWEEPR Deepblock Pro yet?"
- Draft (round 1): "New here? See plans"
- Status: draft

### login-AT13 (Filler)
- Location: `website/login.html:517` (QR network error)
- Before: "Network error"
- Draft (round 1): "Could not reach my server. Check your connection and try again."
- Status: draft

## Proof of work to add

- Show the next renewal date and amount pulled from the Stripe subscription (current_period_end) above the cancel button, plus a link to the Stripe receipt list.
- Add a Stripe Billing Portal session link ('Update card') so the 'update payment methods' promise is real.

## Content issues (UX writing)

- **Provide Helpful Microcopy at Friction Points** (Fail): Cancel/remove failures show nothing (664-669, 428-435); server sends message strings (server.js:6827-6837) that the client discards. Fix: Show data.message in #message with role=alert.
- **Focus on User Outcomes, Not Features** (Needs Work): Portal shows no renewal date or price. Fix: Under the plan name in the subscription card add: 'Renews on {current_period_end as 4 Jan 2027} at {price}. Cancel before then and you will not be charged again.' Use the subscription data the portal already loads.
- **Use Plain, Everyday Language** (Needs Work): Badge prints raw plan ids 'ACTIVE PRO (SIX_MONTH)' (365). Fix: Map ids to 'Annual', '6-month', 'Monthly', 'Complete Suite'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Title/meta 'SWEEPR Deepblock' (6, 12); uppercase badges. Fix: Sentence case and 'Sweepr DeepBlock'.
- **Prioritize Action-Oriented Labels** (Needs Work): h1 'Login' while title says 'Customer Portal & License Key Manager'. Fix: AT1.

## UX law issues

- **Visibility of System Status** (Fail): Cancel reports success even if Stripe update failed (server.js:6851-6856 catch {}). Fix: Return ok:false when the Stripe call fails; show renewal date after success.
- **Error Prevention** (Needs Work): Device 'Remove' acts on one tap with no confirm and no undo (412-436). Fix: Inline confirm: 'Remove Chrome on Windows? It will stop blocking until re-added.'
- **Information Scent** (Fail): Subtitle promises 'update payment methods' (156) and meta 'update billing in 1 click' (12); no such control. Fix: Add Stripe Billing Portal link or remove the promise.
- **Jakob's Law** (Needs Work): No plan switch or upgrade in portal although /api/portal/switch-plan exists (server.js:6880). Fix: Add 'Switch to annual (£29.99/yr)' for monthly users.
- **Tesler's Law** (Needs Work): QR pairing explained with 'app' and 'separate device' (210); 120 s expiry. Fix: Say 'browser'; extend expiry or auto-refresh.
- **Postel's Law** (Needs Work): Email input lacks autocomplete=email; OTP lacks autocomplete=one-time-code (162, 178). Fix: Add both attributes; accept pasted codes with spaces (already stripped) and auto-submit at 6 digits.
- **Mental Model** (Needs Work): 'Already have a code' actually requests a new one (553-561 calls /api/portal-login). Fix: Show the code field without sending; send only on explicit 'Resend'.

## Responsive

- **mobile**: Card leaves 40% of screen empty and 'Already have a code' link is 16px tall (evidence: screenshots/login.mobile.fold.jpg; render/login.json mobile.tapUnder24=1). Fix: min-h-[44px] on #haveCodeBtn; reduce pt-24.
- **tablet**: Same nav collision as pricing at 768px (evidence: nav.js:184 md:flex). Fix: lg:flex.

## Privacy and pricing trust

- Cancel may silently fail at Stripe and still show 'Auto-Renewal Cancelled', leading to surprise renewal charges (evidence: server.js:6851-6856). Fix: Fail loudly; email a cancel confirmation.
- License key stored in localStorage on sign-in (evidence: login.html:341). Fix: Acceptable for activation hand-off but state it on /privacy.
- Error text reveals whether an email has a paid account (evidence: server.js:6491-6498). Fix: Always reply 'If that email has a plan, a code is on its way.'

## SaaS lifecycle

- **Retention/Renewal**: No renewal date, no receipt link, no card update: involuntary churn risk when cards expire (evidence: login.html:194-235). Fix: Stripe Billing Portal link + renewal date.
- **Retention/Renewal**: No refund request path from the portal although refunds are by email (evidence: login.html:229-234). Fix: Add 'Ask for a refund (within 14 days)' mailto with the key prefilled.
- **Expansion/Advocacy**: No monthly-to-annual switch despite API (evidence: server.js:6880). Fix: Add button.
- **Adoption**: Trial users with no purchase hit 'sign up first' with no sign-up page (evidence: server.js:6494). Fix: AT4.

## Technical and SEO

- lang='en' not en-GB (evidence: login.html:2). Fix: lang='en-GB'.
- og tags and JSON-LD on a noindex page (evidence: login.html:20-37). Fix: Delete.

## What to delete / cut

- 'Active Modules' line (201) and duplicate RAM Tamer line (202): the user already owns it.
- Upsell footer 'Get Pro Protection' (237-243) once the user is signed in (hide when #portalResult visible).
- OG/Twitter/JSON-LD blocks (20-37) on a noindex page.

## Registry conflicts (to tribunal)

- **CRM-forms**: Add autocomplete attributes; change 'have a code' behaviour; generic no-account response. Why: Portal login OTP fields are protected.

## Actions

### P0

- **Make cancel fail loudly** [E / Visibility of System Status; effort Low, impact High; server.js, website/login.html]: server.js:6851: on Stripe error return 502 {ok:false,message}; login.html:664: show message.
- **Remove or deliver the billing promise** [B / Information Scent; effort Med, impact High; website/login.html]: Create Stripe billing portal session endpoint and 'Update card' button, or change subtitle to AT2.

### P1

- **Show renewal date, price and plan name** [E / Visibility of System Status; effort Med, impact High; website/login.html, server.js]: Return current_period_end and amount from verify-otp; render above cancel.
- **Add plan switch UI** [E / Jakob's Law; effort Med, impact Med; website/login.html]: Button calling /api/portal/switch-plan for monthly users.

### P2

- **Autocomplete and auto-submit OTP** [D / Postel's Law; effort Low, impact Low; website/login.html]: autocomplete attrs; submit on 6th digit.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### login-AT1 (h1, `website/login.html:155`)
- **Before:** Login
- **Final:** Your Sweepr DeepBlock account
- **Iteration note:** R1 approved: says whose page this is rather than the verb-noun "Login".

### login-AT2 (#headerSubtitle, `website/login.html:156`)
- **Before:** Manage your subscription, update payment methods, and download the app.
- **Final:** See your key and your devices. Cancel renewal in 1 click.
- **Iteration note:** R1 caught a promised renewal date the portal does not show; R2 approved.

### login-AT3 (#haveCodeBtn, `website/login.html:165`)
- **Before:** Already have a 6-digit code? Enter it here
- **Final:** I already have a code
- **Iteration note:** R1 approved: shorter, first-person action label.

### login-AT4 (no-account error, `website/login.html:540 / server.js:6494`)
- **Before:** No account found for this email address. Please sign up first or check your email.
- **Final:** I could not find a paid plan for that email. Use the email from your receipt. On a free trial? You do not need an account yet.
- **Iteration note:** R1 approved: calm, gives the fix (receipt email) and answers the trial case; change both login.html:540 and server.js:6494.

### login-AT5 (resend success, `website/login.html:588`)
- **Before:** A fresh 6-digit login code has been sent! Please check your inbox and spam folder.
- **Final:** New code sent. Check your inbox and spam folder.
- **Iteration note:** R1 approved: cut the exclamation and "fresh"; kept the spam-folder tip.

### login-AT6 (verify success, `website/login.html:630`)
- **Before:** Signed in! Your active subscription details are shown below.
- **Final:** You are signed in.
- **Iteration note:** R1 approved: the portal appears directly below, so the pointer was filler.

### login-AT7 (Active Modules line, `website/login.html:201`)
- **Before:** Ad & Video Shield, Auto-Reject Cookie Cleanser, URL Tracker Stripper, Total Tab & RAM Tamer
- **Final:** Ads blocked · Cookie banners rejected · Link trackers stripped · Idle tabs sleep
- **Iteration note:** R1 approved: invented module names ("Cookie Cleanser", "Shield") replaced with what each does.

### login-AT8 (devices help text, `website/login.html:210`)
- **Before:** Purchased on desktop and downloaded the app separately on another device? Generate a one-time QR code below to activate your account on your separate device.
- **Final:** Installed on another device? Show a QR code and scan it there, or copy the pairing code.
- **Iteration note:** R1 caught "browser" where only a separate device can scan the QR; R2 approved.

### login-AT9 (QR button, `website/login.html:213`)
- **Before:** 📱 Activate Separate Device via QR Code
- **Final:** Show QR code for another device
- **Iteration note:** R1 fixed browser vs the 5-device licence and made the label say what happens; R2 approved.

### login-AT10 (cancel button, `website/login.html:232`)
- **Before:** 1-Click Cancel Auto-Renewal
- **Final:** Cancel renewal
- **Iteration note:** R1 put the word "cancel" back (Jakob's Law, canonical 1-click cancel); R2 approved with paired states at login.html:362, 662-668.

### login-AT11 (cancelled badge, `website/login.html:360`)
- **Before:** AUTO-RENEW CANCELLED (ACTIVE UNTIL TERM END)
- **Final:** Renewal off. Pro stays on until your paid period ends.
- **Iteration note:** R1 caught a [date] the API cannot supply; R2 approved the dateless version.

### login-AT12 (upsell footer, `website/login.html:238`)
- **Before:** Don't have SWEEPR Deepblock Pro yet?
- **Final:** p: No paid plan yet? / button: See plans
- **Iteration note:** R1 caught "See plans" duplicating the button; R2 approved splitting question and button.

### login-AT13 (QR network error, `website/login.html:517`)
- **Before:** Network error
- **Final:** Could not reach my server. Check your connection and try again.
- **Iteration note:** R1 approved: says what failed and how to recover; fits the 160px QR box at small size.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected contentIssues[1] -> fix: "Under the plan name in the subscription card add: 'Renews on {current_period_end as 4 Jan 2027} at {price}. Cancel before then and you will not be charged again.' Use the subscription data the portal already loads."
- Corrected lifecycle[2] -> fix: "In the subscription card in website/login.html, for monthly plans add a secondary button 'Switch to yearly (£29.99 a year)' that calls the existing plan-change endpoint at server.js:6880; confirm in a dialog with the date the new price starts."
- Corrected technicalSeo[1] -> fix: "Delete the og:* and twitter:* meta tags and the JSON-LD <script> at website/login.html:20-37; keep <meta name="robots" content="noindex">."
