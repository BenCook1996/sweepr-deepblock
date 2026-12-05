# ssr__checkout-cancel (/checkout/cancel)

**File:** `server.js`  
**Grade:** C  
**Pillar grades:** A: C, B: C, C: C, D: C, E: C

**Rationale:** Short, honest copy ('No charge was made') but the route is orphaned: Stripe cancel_url points to /order and /order?error=payment_cancelled (server.js:5083, 5131), nothing links to /checkout/cancel, and the page uses a dark theme, lang='en', 'SWEEPR Deepblock', no support link and a return link that drops the chosen plan.

**Summary:** Harmless but dead: either delete it or make it the real cancel_url with plan-preserving recovery.

## AI tells and Swap Test failures

### ssr__checkout-cancel-AT1 (Hedged/neutral)
- Location: `server.js:3082` (body copy)
- Before: "No charge was made to your account. You can return to the order page anytime."
- Draft (round 1): "You have not been charged. Your plan choice is saved if you want to try again."
- Status: draft

### ssr__checkout-cancel-AT2 (Filler)
- Location: `server.js:3083` (CTA)
- Before: "Return to Order Page"
- Draft (round 1): "Back to checkout"
- Status: draft

### ssr__checkout-cancel-AT3 (Hedged/neutral)
- Location: `server.js:3081` (h1)
- Before: "Checkout Cancelled"
- Draft (round 1): "Payment cancelled"
- Status: draft

## Proof of work to add

- Nothing to prove here; add a support line 'Payment problem? Email support@sweeprdeepblock.com and I will help' (human support is the proof).

## Content issues (UX writing)

- **Provide Helpful Microcopy at Friction Points** (Needs Work): No reason or help offered (server.js:3079-3085). Fix: Add support line and 'Or start the free 7-day trial instead' link to /download.
- **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): Brand 'SWEEPR Deepblock' in title (3075); dark theme. Fix: 'Sweepr DeepBlock'; site theme.

## UX law issues

- **Flow** (Needs Work): Return link '/order' loses ?plan (3083). Fix: Link /order?plan=<plan> or rely on stored draft.
- **Occam's Razor** (Needs Work): Route is never reached (cancel_url at server.js:5083, 5131 goes to /order). Fix: Delete the route and the isCancelled branch, or point cancel_url here.
- **Jakob's Law** (Needs Work): No header or logo, no way home except the order button. Fix: Add logo linking to /.

## Responsive

- **mobile**: No layout issues; single card (evidence: render/ssr__checkout-cancel.json mobile overflowX=0, tapUnder24=0). Fix: None needed.

## Privacy and pricing trust

- No issues; page loads no analytics (evidence: render/ssr__checkout-cancel.json jsBytes=0). Fix: Keep it tracker-free if retained.

## SaaS lifecycle

- **Signup/Checkout**: Dead end with one action and no alternative (trial, support) (evidence: server.js:3079-3085). Fix: Add trial and support links.

## Technical and SEO

- lang='en'; no /style.css (evidence: server.js:3071-3077). Fix: lang='en-GB'; include /style.css.

## What to delete / cut

- The whole /checkout/cancel route and isCancelled branch (server.js:3069-3087, 5736-5738) if cancel_url keeps pointing to /order: dead code.

## Registry conflicts (to tribunal)

- **CRM-checkout-plan-param**: Return link would carry ?plan=. Why: Funnel URL param.

## Actions

### P2

- **Delete or wire the cancel route** [D / Occam's Razor; effort Low, impact Low; server.js]: Remove route, or set cancel_url to /checkout/cancel?plan=<plan> and add trial/support links.

## Copy iteration

_Editorial Critic, rounds 1-2 (Phase 3B)._

### ssr__checkout-cancel-AT1 (body copy, `server.js:3082`)
- **Before:** No charge was made to your account. You can return to the order page anytime.
- **Final:** You have not been charged. Pick a plan again whenever you are ready.
- **Iteration note:** R1 caught the false "plan choice is saved" (draft cleared before redirect); R2 approved.

### ssr__checkout-cancel-AT2 (CTA, `server.js:3083`)
- **Before:** Return to Order Page
- **Final:** Back to checkout
- **Iteration note:** R1 approved: says where the button goes.

### ssr__checkout-cancel-AT3 (h1, `server.js:3081`)
- **Before:** Checkout Cancelled
- **Final:** Payment cancelled
- **Iteration note:** R1 approved: calm, plain h1; the <title> at server.js:3075 still has an em-dash, log separately.

