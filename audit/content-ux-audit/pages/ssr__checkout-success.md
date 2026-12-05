# ssr__checkout-success (/checkout/success)

**File:** `server.js`  
**Grade:** D  
**Pillar grades:** A: C, B: C, C: D, D: D, E: D

**Rationale:** Server-verified success page with key and copy button, but the key slot can show a sentence that the Copy button then copies (server.js:3090, 3190), there is no amount charged, renewal date, receipt or refund line, it says 'Up to 5 Devices — Desktop or Mobile' while iOS is not live, it switches to a dark theme unlike the rest of the site, and GA4 purchase value for monthly is always the intro price (3111). No screenshot or render data exists because the route requires a verified Stripe session.

**Summary:** The peak moment of the funnel is a generic dark 'You're Activated!' card with no receipt facts and a copy bug.

## AI tells and Swap Test failures

### ssr__checkout-success-AT1 (Hype adjective)
- Location: `server.js:3123` (<title>)
- Before: "You're Activated 🎉 — SWEEPR Deepblock Pro"
- Draft (round 1): "Payment received | Sweepr DeepBlock Pro"
- Status: draft

### ssr__checkout-success-AT2 (Hype adjective, Swap Test FAIL)
- Location: `server.js:3178` (h1)
- Before: "You're Activated!"
- Draft (round 1): "Thanks. Your key is ready"
- Status: draft

### ssr__checkout-success-AT3 (Filler)
- Location: `server.js:3180` (intro)
- Before: "Thank you for purchasing SWEEPR Deepblock Pro (email). Your instant activation key is ready below."
- Draft (round 1): "I have emailed your key and receipt to (email). You paid £X today. Your plan renews on [date] at £X."
- Status: draft

### ssr__checkout-success-AT4 (Hedged/neutral)
- Location: `server.js:3090` (key fallback)
- Before: "Check your confirmation email for your SWEEPR-DB key"
- Draft (round 1): "(Do not put text in the key slot.) Show: 'Your key is on its way by email. It can take 2 minutes.'"
- Status: draft

### ssr__checkout-success-AT5 (Hype adjective)
- Location: `server.js:3195` (unlocked list heading)
- Before: "Unlocked on your account (Up to 5 Devices — Desktop or Mobile):"
- Draft (round 1): "Works on 5 browsers: Chrome, Edge, Brave, Opera, Firefox (desktop and Android)."
- Status: draft

### ssr__checkout-success-AT6 (Hedged/neutral)
- Location: `server.js:3204` (primary CTA)
- Before: "Install Browser Extension"
- Draft (round 1): "Already installed? Your key is added automatically. Not yet? Install now"
- Status: draft

### ssr__checkout-success-AT7 (Filler)
- Location: `server.js:3213` (verify card copy)
- Before: "Pin the Sweepr DeepBlock shield in your toolbar and run the 8-check live benchmark in your browser."
- Draft (round 1): "Pin the shield icon, then run my 30-second test to see it working."
- Status: draft

## Proof of work to add

- Show the actual Stripe invoice number, amount and renewal date returned by the subscription (sub.latest_invoice, sub.current_period_end) already fetched at server.js:5690.
- Show whether auto-activation reached the extension (listen for an ack to the SWEEPR_AUTO_ACTIVATE postMessage) and print 'Pro is now on in this browser'.

## Content issues (UX writing)

- **Provide Helpful Microcopy at Friction Points** (Fail): No amount, renewal date, refund window or support email (server.js:3165-3220). Fix: Add a 3-line receipt block and 'Questions? support@sweeprdeepblock.com'.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Emoji title, dark theme, 'SWEEPR Deepblock' brand. Fix: Light theme with site stylesheet; 'Sweepr DeepBlock'.
- **Front-Load Information** (Needs Work): Key is second; install CTA ignores that most buyers already have the extension. Fix: Lead with activation status.

## UX law issues

- **Peak-End Rule** (Fail): Generic celebration with no receipt facts. Fix: Receipt facts + clear next step.
- **Visibility of System Status** (Fail): Copy button sets 'Copied ✓' even if clipboard write fails, and copies the fallback sentence (3190). Fix: await clipboard promise; hide button when no key.
- **Mental Model** (Needs Work): 'Desktop or Mobile' while Safari/iOS not live. Fix: AT5.
- **Zeigarnik Effect** (Needs Work): No check that activation reached the extension. Fix: Activation ack (proof of work).

## Responsive

- **mobile**: License key in text-xl mono may overflow 390px for long keys (evidence: server.js:3189 font-mono text-xl tracking-wider; no render data (route not crawlable)). Fix: break-all on #licenseKeyText.

## Privacy and pricing trust

- GA4 purchase value for monthly is always introMonthlyAmount even when £4.99 was charged (evidence: server.js:3106-3111 vs order.html:1050). Fix: Use invoice amount_paid.
- Fallback account email 'customer@sweeprdeepblock.com' written to the account when metadata lacks email (evidence: server.js:5697). Fix: Never invent an email; flag for manual follow-up.

## SaaS lifecycle

- **Onboarding**: No mention of the welcome email or how to add the key on another browser (evidence: server.js:3165-3220). Fix: Add 'On another browser? Sign in at /login and add it'.
- **Retention/Renewal**: No renewal date or cancel link at purchase time (evidence: server.js:3165-3220). Fix: Add.

## Technical and SEO

- lang='en' and no shared stylesheet/nav (evidence: server.js:3118-3125). Fix: lang='en-GB', include /style.css and a minimal header with logo.
- No screenshot or render data; page unreachable to the audit crawler (evidence: manifest ssr__checkout-success; render file missing). Fix: Add a dev-only fixture route to snapshot this template.

## What to delete / cut

- 🎉 emoji tile and emoji in <title> (server.js:3123, 3172-3174): generic celebration.
- Fallback sentence inside the license key slot (3090) and its Copy button when no key.
- 'Total Tab & RAM Tamer Included' highlighted line (3199): there is no non-RAM-Tamer plan.

## Registry conflicts (to tribunal)

- **CRM-event-purchase**: Change purchase value to the real invoice amount. Why: Purchase event value feeds revenue reports.
- **CRM-ga4-firstparty**: Consider removing GA4 from the success page (keep first-party beacon). Why: Analytics transport.

## Actions

### P0

- **Fix key fallback and copy bug** [D / Visibility of System Status; effort Low, impact High; server.js]: Render the fallback as a separate paragraph; hide Copy when rawKey is empty; await clipboard.
- **Correct purchase value** [E / Cognitive Bias; effort Low, impact Med; server.js]: Use latest_invoice.amount_paid.

### P1

- **Add receipt facts and support line** [B / Peak-End Rule; effort Med, impact High; server.js]: Amount, renewal date, 14-day refund, support email.

### P2

- **Match site theme and brand** [C / Aesthetic-Usability Effect; effort Low, impact Low; server.js]: Light theme, /style.css, 'Sweepr DeepBlock'.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### ssr__checkout-success-AT1 (<title>, `server.js:3123`)
- **Before:** You're Activated 🎉 — SWEEPR Deepblock Pro
- **Final:** Payment received | Sweepr DeepBlock Pro
- **Iteration note:** R1 approved: cut the emoji, em-dash and "Activated" claim; correct brand casing.

### ssr__checkout-success-AT2 (h1, `server.js:3178`)
- **Before:** You're Activated!
- **Final:** Payment received. Here is your key.
- **Iteration note:** R1 caught "Your key is ready" being false in the no-key branch; R2 approved, with "Payment received." when no key exists.

### ssr__checkout-success-AT3 (intro, `server.js:3180`)
- **Before:** Thank you for purchasing SWEEPR Deepblock Pro (email). Your instant activation key is ready below.
- **Final:** Your key is below. I have also sent it to (email). Renewal line per plan: Annual 'Renews at £29.99 a year.' / 6-month 'Renews at £19.99 every 6 months.' / Monthly 'Renews at £4.99 a month from month 2.' / Suite 'Renews at £89.99 a year.'
- **Iteration note:** R1 caught an unavailable renewal date and a wrong Monthly renewal price; R2 approved per-plan lines (build from localizedPurchasePricing for non-GBP buyers).

### ssr__checkout-success-AT4 (key fallback, `server.js:3090`)
- **Before:** Check your confirmation email for your SWEEPR-DB key
- **Final:** Your key is on its way to your email. If it is not there in a few minutes, email support@sweeprdeepblock.com.
- **Iteration note:** R1 cut the invented "2 minutes"; R2 approved with a support fallback.

### ssr__checkout-success-AT5 (unlocked list heading, `server.js:3195`)
- **Before:** Unlocked on your account (Up to 5 Devices — Desktop or Mobile):
- **Final:** Your plan covers 5 devices and includes:
- **Iteration note:** R1 caught 5 devices confused with 5 browsers; R2 approved.

### ssr__checkout-success-AT6 (primary CTA, `server.js:3204`)
- **Before:** Install Browser Extension
- **Final:** Install the extension
- **Iteration note:** R1 cut a three-sentence button and an unverified auto-activation claim; R2 approved.

### ssr__checkout-success-AT7 (verify card copy, `server.js:3213`)
- **Before:** Pin the Sweepr DeepBlock shield in your toolbar and run the 8-check live benchmark in your browser.
- **Final:** Pin the shield icon, then run my 30-second test to see it working.
- **Iteration note:** R1 approved: plain steps; "30-second" matches the test-lab claim used site-wide.

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected lifecycle[1] -> fix: "In the success template (server.js:3165-3220) add under the key: 'Your plan renews on {date} at {price}. Cancel any time in 1 click at /login.' with /login linked."
