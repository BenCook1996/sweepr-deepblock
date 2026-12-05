# P0-30 plan: Correct the cancel FAQ steps and name the 3 cancel traps

Lane worktree: `/home/claude/wt/L2` (already has P0-3, P0-23, P0-24 committed; P0-3 makes the portal cancel fail loudly, so "You will not be charged again" is now backed by the code).

## Goal and findings closed

Target: `website/faq/how-to-cancel-sweepr-deepblock.html` (slug `faq__how-to-cancel-sweepr-deepblock`, grade C, held /faq/* route, noindex, not a protected winner).

Closes these audit findings on `faq__how-to-cancel-sweepr-deepblock`:
- Content/UX "Provide Helpful Microcopy at Friction Points" (Fail): no word on trial users, uninstall-is-not-cancel, or the £1.99 intro month renewing at £4.99.
- Content/UX "Front-Load Information" (Needs Work): lede says "sign in with your checkout email, and click Cancel Auto-Renewal" but the portal asks for a 6-digit emailed code (login.html:176) and the button reads "1-Click Cancel Auto-Renewal" (login.html:233, 374, 690).
- Content/UX "Eliminate Redundancy" (Needs Work): "Key Facts at a Glance" restates the lede.
- UX law "Error Prevention" (Fail): no warning that removing the extension leaves the subscription running.
- UX law "Information Scent" (Needs Work), this page only: generic h2 "Full Answer and Verified Details".
- Privacy and pricing: "Intro-month renewal not explained where people go to cancel".
- Technical SEO: meta description "odd claims ('no quizzes') and raw path '(/login)'" (TR-21 approves this meta fix).
- aiTells AT1, AT2, AT3, AT4, AT5 (all critic-approved finals, used verbatim below).

Also fixes the same wrong sign-in step on the /faq hub card (slug `faq`, aiTell `faq-AT6`, status final; TR-21 approves hub card copy rewrites).

Facts verified in the lane:
- 6-digit email code: `website/login.html:165,176`.
- Button label "1-Click Cancel Auto-Renewal": `website/login.html:233,374,690`.
- Status badge "AUTO-RENEW CANCELLED (ACTIVE UNTIL TERM END)": `website/login.html:367,702` (AT2 quotes it in sentence case; that is fine).
- Ad blocking switches off when Pro is revoked: `extension/background.js` revokeProState sets `adBlocking: false` (~line 1744).
- Intro month: `website/refund.html:219` "first 30 days cost £1.99 ... then renewal is £4.99/mo ... unless cancelled before day 30".
- Trial: 7-day, no card (BRIEF canonical facts).

## Exact changes

### File 1: `website/faq/how-to-cancel-sweepr-deepblock.html`

1a. Meta description (3 tags). Replace every occurrence (3: `meta name="description"`, `og:description`, `twitter:description`) of:
`Cancel Sweepr DeepBlock anytime in 1 click inside the Customer Portal (/login). No phone calls, no quizzes, and no email delays.`
with:
`Cancel Sweepr DeepBlock in 1 click at sweeprdeepblock.com/login. Pro keeps working until your paid time ends. Trial users have nothing to cancel.`
(Use Edit with replace_all. Do NOT touch `<title>`, og:title, twitter:title, og:image, canonical or robots.)

1b. JSON-LD (line ~52): keep the whole @graph structure, the BreadcrumbList and the FAQPage node exactly as they are (FAQPage removal is a separate P2 action under CL-tech-seo-log). Only replace the FAQPage `acceptedAnswer.text` value so the schema mirrors the new visible copy. Old value:
`Open /login, sign in with your checkout email, and click Cancel Auto-Renewal. Your renewal stops in one click. I never hide cancel buttons behind chat bots, phone calls, or pop-ups. Your current paid time stays active until the end of your term. If you bought within the last 14 days, email me at support@sweeprdeepblock.com for a full refund.`
New value (no double quotes inside, so no JSON escaping needed):
`Sign in at sweeprdeepblock.com/login with your checkout email and the 6-digit code I send you, then click 1-Click Cancel Auto-Renewal. You will not be charged again, and Pro keeps working until your paid time ends. When your paid time ends, Pro tools and ad blocking switch off. Bought in the last 14 days? Email support@sweeprdeepblock.com from your checkout email and I will refund you in full as well. On the free trial? There is nothing to cancel. I never took a card, so you will not be billed. Removing the extension does not stop billing. Cancel in the portal first. On the £1.99 first month? Cancel before day 30 and you will never pay £4.99.`

1c. Date pill (line ~134). Content changes today, so the "Last Updated" date must not stay at 3 Dec. Replace:
`<span>Last Updated: Dec 3, 2026 &middot; Answered by Benjamin Cook</span>`
with:
`<span>Last updated: 5 Dec 2026 &middot; Answered by Benjamin Cook</span>`

1d. Header lede (line ~137). Replace the whole line:
```html
      <p class="text-base text-gray-800 leading-relaxed max-w-prose font-medium">Open /login, sign in with your checkout email, and click Cancel Auto-Renewal. Your renewal stops in one click.</p>
```
with (AT1, then AT2 and AT3 moved up into the header so the answer card holds only the 3 things its new h2 promises):
```html
      <p class="text-base text-gray-800 leading-relaxed max-w-prose font-medium">Sign in at <a rel="nofollow" href="/login" class="text-emerald-700 font-semibold underline">sweeprdeepblock.com/login</a> with your checkout email and the 6-digit code I send you, then click <strong>1-Click Cancel Auto-Renewal</strong>. You will not be charged again, and Pro keeps working until your paid time ends.</p>
      <p class="text-base text-gray-700 leading-relaxed max-w-prose">The portal then shows "Auto-renew cancelled (active until term end)". When your paid time ends, Pro tools and ad blocking switch off.</p>
      <p class="text-base text-gray-700 leading-relaxed max-w-prose">Bought in the last 14 days? Email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 font-semibold underline">support@sweeprdeepblock.com</a> from your checkout email and I will refund you in full as well.</p>
```
(`rel="nofollow"` on /login matches the site's existing /login links, e.g. line ~125 and refund.html:210.)

1e. Answer card (lines ~140-150). Replace the whole section:
```html
    <section class="glass-card bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-sm">
      <h2 class="text-xl font-extrabold text-gray-900">Full Answer and Verified Details</h2>
      <p ...>I never hide cancel buttons behind chat bots, phone calls, or pop-ups. ...</p>
      <p ...>If you bought within the last 14 days, email me at support@sweeprdeepblock.com for a full refund.</p>
      <h3 class="text-base font-bold text-gray-900 pt-2">Key Facts at a Glance</h3>
      <ul ...> (3 li) </ul>
    </section>
```
with (AT4 heading, AT5 bullets; the h3 "Key Facts at a Glance" is deleted):
```html
    <section class="glass-card bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-sm">
      <h2 class="text-xl font-extrabold text-gray-900">3 things to know about cancelling</h2>
      <ul class="list-disc pl-5 space-y-1.5 text-base text-gray-800 max-w-prose">
        <li><strong>On the free trial?</strong> There is nothing to cancel. I never took a card, so you will not be billed.</li>
        <li><strong>Removing the extension does not stop billing.</strong> Cancel in the portal first.</li>
        <li><strong>On the £1.99 first month?</strong> Cancel before day 30 and you will never pay £4.99.</li>
      </ul>
    </section>
```
Use literal £ (file is UTF-8; refund.html uses literal £).

### File 2: `website/faq/index.html` (/faq hub, held)

2a. Cancel card text (line ~155). Replace:
`<p class="text-sm text-gray-700 m-0 max-w-prose">Open /login, sign in with your checkout email, and click Cancel Auto-Renewal. Your renewal stops in one click.</p>`
with (faq-AT6 final, verbatim):
`<p class="text-sm text-gray-700 m-0 max-w-prose">Sign in at sweeprdeepblock.com/login with your email code and click 1-Click Cancel Auto-Renewal. On the trial? There is nothing to cancel.</p>`
(No link inside: the whole card is already an `<a>`; nested links are invalid.)

2b. Hub JSON-LD (line ~52): in the FAQPage Question "How Do I Cancel Sweepr DeepBlock?", replace only its acceptedAnswer text
`Open /login, sign in with your checkout email, and click Cancel Auto-Renewal. Your renewal stops in one click.`
with
`Sign in at sweeprdeepblock.com/login with your email code and click 1-Click Cancel Auto-Renewal. On the trial? There is nothing to cancel.`
Nothing else in the hub changes (title, h1, card order, other cards, other Q&A untouched).

Files affected: 2 (`website/faq/how-to-cancel-sweepr-deepblock.html`, `website/faq/index.html`).

## Guardrails to honour

- TR-21 (Approve with Guardrails): "Approve the meta fixes for browsing-history, YouTube (mid-roll) and cancel. h1/title edits must keep question phrasing and the core terms ... All before the gate." We change only the cancel meta description; the `<title>` "How to Cancel Sweepr DeepBlock in 1 Click | Sweepr DeepBlock" and the h1 "How Do I Cancel Sweepr DeepBlock?" stay byte-identical. og:image unchanged.
- Action guardrail: "TR-21: meta fix for the cancel FAQ approved; h1/title keep question phrasing."
- Held route: keep `<meta name="robots" content="noindex, follow">`; do not add to sitemap.xml or IndexNow; do not touch server.js route list.
- Not a protected winner; no slug/canonical change.
- Copy: critic-approved finals used verbatim (AT1-AT5, faq-AT6); no em-dashes, no hype; first-person maker voice. Do not add "You can restart any time" or any upsell (critic C11 rejection).
- BRIEF correction: no AI-slop/fake-shop claims (none involved).

## Explicitly NOT to change (other actions own these)

- Next-step block `#nextStepHeading` (7-button grid, "Start 7-Day Free Trial") and the mobile sticky bar `#mobileStickyDownloadBtn` / `?install=1`, mobile drawer "Save 50%" badge: owned by P1-20 (TR-18, CL-P1-3, CL-2026-12-04, CRM-install-param). Leave as is.
- FAQPage JSON-LD node removal (P2, CL-tech-seo-log): keep the node, only sync its text.
- Breadcrumb tap target / prose width CSS in style.css (P2 actions).
- `website/refund.html:210` ("with your email code and click Cancel Auto-Renewal"): not in this action's targets; note for refund-page actions only.
- The "Full Answer and Verified Details" h2 on the other 11 FAQ answer pages.
- Analytics events and funnel params: none touched.

## Tests

1. Targeted node check (run from `/home/claude/wt/L2`):
```
node -e '
const fs=require("fs");
const p=fs.readFileSync("website/faq/how-to-cancel-sweepr-deepblock.html","utf8");
const h=fs.readFileSync("website/faq/index.html","utf8");
const must=(s,t)=>{if(!s.includes(t)){console.error("MISSING",t);process.exitCode=1}};
const mustNot=(s,t)=>{if(s.includes(t)){console.error("LEFTOVER",t);process.exitCode=1}};
must(p,"<title>How to Cancel Sweepr DeepBlock in 1 Click | Sweepr DeepBlock</title>");
must(p,">How Do I Cancel Sweepr DeepBlock?</h1>");
must(p,"noindex, follow");
must(p,"6-digit code I send you");
must(p,"1-Click Cancel Auto-Renewal");
must(p,"3 things to know about cancelling");
must(p,"Removing the extension does not stop billing.");
must(p,"Cancel before day 30 and you will never pay £4.99.");
must(p,"id=\"nextStepHeading\"");
must(p,"id=\"mobileStickyDownloadBtn\"");
if((p.match(/Trial users have nothing to cancel\./g)||[]).length!==3){console.error("meta count");process.exitCode=1}
for(const s of ["no quizzes","Key Facts at a Glance","Full Answer and Verified Details","sign in with your checkout email, and click","Last Updated: Dec 3"]) mustNot(p,s);
mustNot(h,"sign in with your checkout email, and click");
must(h,"with your email code and click 1-Click Cancel Auto-Renewal. On the trial? There is nothing to cancel.");
for(const f of [p,h]) for(const m of f.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
if(/—/.test(p)||/—/.test(h)){console.error("em-dash");process.exitCode=1}
console.log(process.exitCode?"FAIL":"OK");'
```
2. `node scripts/technical-seo-audit.mjs` (compare against a pre-change run: no new errors on /faq or /faq/how-to-cancel-sweepr-deepblock).
3. `node scripts/schema-pricing-parity-audit.mjs` (page now names £1.99 and £4.99 in copy and JSON-LD text; must stay clean).
4. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
5. `git -C /home/claude/wt/L2 diff --stat` shows exactly 2 files. Before committing (reviewer), restore any `data/` rewrites.
No JS changed, so no `node --check` needed; the e2e tier run is not needed (no nav/template/server change).

## Owner steps

None required for this action. Optional, already listed under other actions: the portal screenshot and "Watch me cancel" clip (P1-35, real recording needed).

## Pages likely to change grade (conservative)

- `faq__how-to-cancel-sweepr-deepblock` (C): resolves Provide Helpful Microcopy (Fail), Front-Load Information, Eliminate Redundancy, Error Prevention (Fail), Information Scent, intro-month pricing gap, meta description. Still open: sales ending (Peak-End Rule Fail, Keep Voice Consistent Fail, Choice Overload; P1-20), sticky install bar, FAQPage node, thin page, breadcrumb tap target, prose width. Pillar B likely improves, but with two Fails left in D/E the overall grade should stay C until P1-20 lands. Expected: stays C, list resolved issues.
- `faq` (hub): one card copy fix (faq-AT6); its scannability/grouping/title issues remain. Stays at its current grade.
