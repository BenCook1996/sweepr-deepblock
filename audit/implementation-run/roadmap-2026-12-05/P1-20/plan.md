# P1-20 plan: Give cancel, refund, support and legal pages a support ending without sales chrome

Lane worktree: `/home/claude/wt/L2` (branch HEAD d0f1b09). All paths below are relative to it.

## 1. Goal and findings closed

Someone who is cancelling, asking for a refund, reading the legal pages or asking for help should end on a support action, not a sales grid and an "Install Now" bar. The other 10 FAQ answers should get one clear next step that matches the question, not the same 7 buttons.

Findings this closes:
- `faq__how-to-cancel-sweepr-deepblock`: action "Replace sales ending with a support ending"; aiTells AT6 (next-step h2 + intro), AT7 (primary CTA "Start 7-Day Free Trial"), AT8 (mobile sticky "Install Now"). Peak-End Rule / Keep Voice Consistent, Adapt Tone to Context.
- `faq__14-day-refund-policy`: action "Support ending instead of upsell"; aiTells AT6, AT7; sticky install bar.
- `faq` (hub): action "Add a support ending"; aiTells AT7 (closing h2 "Ready to Test Sweepr DeepBlock?"), AT8 (closing buttons).
- The other 10 `faq__*` answers: TR-20 "Twelve answers share one identical 7-button block" (Information Scent, Choice Overload, Hick's Law).
- `support`: actions "Remove the sticky install bar from support and legal pages" and "Rewrite h1 and hero to front-load reply time"; aiTells AT1 (h1, tribunal version used), AT8 (GMT -> UK time, needed so hero and sidebar agree).
- `refund`: action "Cut repetition and fix vague clauses" (delete card trio, AT1-AT8); sticky install bar.
- `privacy`, `terms`: sticky install bar on legal pages (support action above).

## 2. Guardrails (binding, quoted)

- TR-18: "Only on /faq/how-to-cancel-sweepr-deepblock and /faq/14-day-refund-policy, make the primary CTA 'Email me' (support@sweeprdeepblock.com) or the Customer Portal (/login); the trial CTA may stay as a secondary text link. Keep the trial primary on /faq/how-many-devices-one-license (pre-purchase intent). On the /faq hub, add Email me and Customer Portal, and keep Test Lab and Benchmarks as text links so cta_click (nav.js:533) still fires."
- TR-20: "Each answer shows 1 primary and 1 secondary button, set from a per-page config (not hand-coded 12 times). The other existing links stay as plain-text internal links, keeping data-sweepr-related. Keep id=nextStepHeading. Verify by crawl diff that internal links from each FAQ to /pricing, /download and /benchmarks are not lost."
  - Note: none of the current FAQ next-step blocks carry `data-sweepr-related` (checked: `grep -c data-sweepr-related website/faq/*.html` = 0). Do NOT add it: `scripts/gsc-strike-zone-optimizer.mjs:180` and `scripts/consolidate-and-optimize-gsc.mjs:879` rewrite any section that has it. "Keeping" it means not adding/removing; there is nothing to keep.
- TR-27: "Hide #mobileStickyDownloadBtn with a body class only on /faq/how-to-cancel-sweepr-deepblock and /faq/14-day-refund-policy; keep it on how-many-devices. Do not edit the shared sticky template." (The action extends the same body class to support, refund, privacy, terms, which are not FAQ pages; no ruling forbids that. The sticky markup itself is NOT edited on any page.)
- TR-144: "Keep the H1 -> H2 -> H3 order fixed in CL-P0-6, ContactPage schema, the title and slug." (support.html)
- TR-104: "Keep the facts '14-day refund' and '1-click cancel at /login' word for word. Do not publish 'Refund sent in 1 working day' unless 30 days of Stripe refund records show it is met ... Keep FKGL <= 8.5 and 0 em-dashes." (refund.html)
- ROLES: no sitemap/IndexNow changes, no noindex removal (FAQ pages stay `noindex, follow`), keep analytics events and funnel params (`?install=1` on the sticky stays in the markup on every page), no em-dashes, UK English.

Do NOT change: any `<title>`, meta description, canonical, JSON-LD (incl. the FAQPage objects; removing them is P2-4), FAQ h1s, the FAQ answer copy above the next-step block (refund FAQ AT1-AT5 belong to another action), the sticky bar markup, nav/footer, `nav.js`, sitemap.xml. Do not touch the existing "I process approved refunds within 1 working day" line in refund.html section 4 (it is existing copy; see owner step). No protected ranking winner is touched by this action.

## 3. Exact changes

### 3.1 New script `scripts/faq-next-steps.mjs` (the TR-20 per-page config)

Create a small idempotent Node ESM script (no deps) that holds one config object for the 12 FAQ answers and rewrites each file's next-step block. Behaviour:
- For each slug in `CONFIG`, read `website/faq/<slug>.html`, replace the single match of `/<section aria-labelledby="nextStepHeading"[\s\S]*?<\/section>/` with the rendered block. Throw if the match count is not exactly 1.
- If `supportIntent: true`, change `<body class="text-gray-800 min-h-screen flex flex-col">` to `<body class="text-gray-800 min-h-screen flex flex-col support-intent">` (skip if already present) and change `/style.css?v=20261122` to `/style.css?v=20261205` (see 3.3).
- `--check` flag: write nothing, exit 1 and list files whose content would change. Without the flag: write files and print a count.
- Header comment: `// P1-20 / TR-20: per-page next-step config for /faq/* answers. Edit CONFIG and re-run: node scripts/faq-next-steps.mjs`.
- Escape nothing automatically; labels below already use HTML entities where needed (`&amp;`).

Rendered block for normal answers (indent 4 spaces like the current block; classes all exist in sweepr-tailwind.min.css, verified):
```html
    <section aria-labelledby="nextStepHeading" class="glass-card bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 space-y-4">
      <h2 id="nextStepHeading" class="text-xl font-extrabold text-gray-900">{heading}</h2>
      <p class="text-base text-gray-700 max-w-prose m-0">{intro}</p>
      <div class="flex flex-col sm:flex-row flex-wrap gap-3">
        <a href="{primary.href}"{rel} class="btn btn-go min-h-[48px] px-4 text-sm font-bold justify-center no-underline">{primary.label}</a>
        <a href="{secondary.href}"{rel} class="btn min-h-[48px] px-4 text-sm font-bold bg-white border border-gray-200 text-gray-900 justify-center no-underline">{secondary.label}</a>
      </div>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <span class="text-gray-600">{linksLabel}</span>
        <a href="{href}"{rel} class="inline-flex items-center min-h-[44px] text-emerald-700 font-semibold underline">{label}</a>
        ... one <a> per text link ...
      </div>
    </section>
```
- `{rel}` = ` rel="nofollow"` only when href starts with `/login` (matches every other /login link on the site); otherwise empty.
- If `secondary` is null, omit that `<a>`. If `supportLinks` is set, render an extra text-link row (same markup, label "Related help:") BEFORE the "Other pages:" row.
- `linksLabel` = "More:" for normal answers, "Other pages:" for supportIntent answers.

The 7 links in today's block (keep the exact labels): Start 7-Day Free Trial `/download`, Compare Pro Plans `/pricing`, Run 8/8 Test Lab `/tools/test-lab`, View v1.4.1 Benchmarks `/benchmarks`, vs Total Adblock `/vs/total-adblock`, Browser RAM Calculator `/tools/browser-ram-calculator`, vs uBlock Origin Lite `/vs/ublock-origin-lite`. For the 10 normal answers, every one of these 7 appears exactly once (as a button or a text link) so no crawl path is lost: text links = the 7 minus whichever are used as buttons, in the order above.

CONFIG (exact copy; FKGL of every intro checked with `computeFkglFromText`, all <= 7.2):

| slug | heading | intro | primary | secondary |
|---|---|---|---|---|
| is-sweepr-deepblock-free | Try Pro free for 7 days | Install it and every Pro tool is on for 7 days. I never ask for a card. | Start 7-Day Free Trial `/download` | Compare Pro Plans `/pricing` |
| does-sweepr-deepblock-work-on-youtube | See it block YouTube ads | Try Sweepr DeepBlock on YouTube for 7 days with no card. Or test your current blocker first in the free Test Lab. | Start 7-Day Free Trial `/download` | Run 8/8 Test Lab `/tools/test-lab` |
| how-many-devices-one-license | Cover all 5 browsers | One Pro key works in 5 browsers at once. Start the 7-day trial, then pick the plan that suits you. | Start 7-Day Free Trial `/download` (TR-18: trial stays primary here) | Compare Pro Plans `/pricing` |
| sweepr-deepblock-vs-ublock-origin-lite | Compare them side by side | Read the full comparison, or try Sweepr DeepBlock for 7 days with no card. | vs uBlock Origin Lite `/vs/ublock-origin-lite` (label: "Read the full comparison") | Start 7-Day Free Trial `/download` |
| how-auto-reject-cookie-popups-works | Stop clicking cookie pop-ups | Try auto-reject for 7 days with no card, then pick a plan if you want to keep it. | Start 7-Day Free Trial `/download` | Compare Pro Plans `/pricing` |
| what-is-total-tab-and-ram-tamer | Try Tab &amp; RAM Tamer | Try Tab &amp; RAM Tamer for 7 days with no card. Or check how much memory your tabs use in the free RAM calculator. | Start 7-Day Free Trial `/download` | Browser RAM Calculator `/tools/browser-ram-calculator` |
| does-sweepr-deepblock-work-on-firefox | Install it on Firefox | Get it from Mozilla Add-ons on desktop or Android. Pro is free for 7 days, with no card. | Start 7-Day Free Trial `/download` | Firefox setup guide `/setup/mozilla-firefox-desktop-android` (extra link; all 7 originals then go in the text row minus /download) |
| is-safari-supported-yet | Use it in another browser for now | Safari is still in App Store review. Until then, Sweepr DeepBlock works in Chrome, Edge, Brave, Opera and Firefox. | See supported browsers `/download` | Compare Pro Plans `/pricing` |
| does-sweepr-deepblock-track-browsing-history | Check it for yourself | Ad and tracker filtering runs on your device. Try Sweepr DeepBlock for 7 days with no card, or test your current blocker in the free Test Lab. | Start 7-Day Free Trial `/download` | Run 8/8 Test Lab `/tools/test-lab` |
| how-229-url-tracker-stripping-works | Strip tracking tags from your links | Try link cleaning for 7 days with no card. Or test your current blocker first in the free Test Lab. | Start 7-Day Free Trial `/download` | Run 8/8 Test Lab `/tools/test-lab` |

Note for vs-uBOL: the primary uses the `/vs/ublock-origin-lite` href with label "Read the full comparison"; that href is then not repeated in the text row.
Note for Firefox: text row = Compare Pro Plans, Run 8/8 Test Lab, View v1.4.1 Benchmarks, vs Total Adblock, Browser RAM Calculator, vs uBlock Origin Lite (6). This adds one /setup/ (info) link; the T1-18 ratio is then bofu 7 (download + 6) vs info 2 (breadcrumb /faq + setup) = 7 >= 6, passes.

Support-intent answers (TR-18, `supportIntent: true`, no trial link at all):

how-to-cancel-sweepr-deepblock (closes AT6, AT7; body class closes AT8):
- heading: `Still stuck?`
- intro: `Email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 font-semibold underline">support@sweeprdeepblock.com</a> and I will cancel it for you. I read every message myself.`
- primary: `Open the Customer Portal` -> `/login` (rel="nofollow")
- secondary: null
- supportLinks: `Refund Policy` -> `/refund`; `Support` -> `/support`
- Other pages row: `Compare Pro Plans` `/pricing`; `View v1.4.1 Benchmarks` `/benchmarks`; `Run 8/8 Test Lab` `/tools/test-lab`

14-day-refund-policy (closes AT6, AT7 within TR-18: primary must be Email me or the portal, so "Read the full Refund Policy" becomes the secondary):
- heading: `Need something else?`
- intro: `Email <a href="mailto:support@sweeprdeepblock.com" class="text-emerald-700 font-semibold underline">support@sweeprdeepblock.com</a> from your checkout email to ask for a refund. To stop the next charge, cancel renewal in 1 click in the Customer Portal.`
- primary: `Email me` -> `mailto:support@sweeprdeepblock.com`
- secondary: `Read the full Refund Policy` -> `/refund`
- supportLinks: `Cancel renewal in the portal` -> `/login` (rel="nofollow"); `Support` -> `/support`
- Other pages row: `Compare Pro Plans` `/pricing`; `View v1.4.1 Benchmarks` `/benchmarks`; `Run 8/8 Test Lab` `/tools/test-lab`

Why the "Other pages" row on cancel/refund: test T1-18 (`tests/e2e-seo-master/tier1-seo-master.test.mjs:890-899`) requires every FAQ answer's `<main>` to hold >= 3 BOFU links (pricing|download|order|benchmarks|deals|vs/|tools/) at >= 3:1 against info links (the breadcrumb /faq link counts as 1). Three quiet text links satisfy it and keep /pricing and /benchmarks in-content (TR-20 crawl diff). /download stays linked page-wide from the mobile drawer (`href="/download"`) and nav, so the page-level crawl set does not lose it. The trial link is dropped from these two pages on purpose (TR-18 allows, does not require, it).

Run: `node scripts/faq-next-steps.mjs` (expect 12 files written), then `node scripts/faq-next-steps.mjs --check` (expect exit 0, idempotent).

### 3.2 `website/faq/index.html` (hub, hand edit; not an answer page, so not in CONFIG)

Replace the closing section (locate by `<h2 class="text-xl font-extrabold text-gray-900">Ready to Test Sweepr DeepBlock?</h2>`; the whole `<section class="glass-card bg-emerald-50/70 ...">...</section>` after the cards grid) with:
```html
    <section aria-labelledby="faqHelpHeading" class="glass-card bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 space-y-4">
      <h2 id="faqHelpHeading" class="text-xl font-extrabold text-gray-900">Still have a question?</h2>
      <p class="text-base text-gray-700 max-w-prose m-0">Ask me by email. I reply to every message myself.</p>
      <div class="flex flex-wrap gap-3">
        <a href="/support" class="btn btn-go min-h-[48px] px-5 text-sm font-bold no-underline">Email me</a>
        <a href="/download" class="btn min-h-[48px] px-5 text-sm font-bold bg-white border border-gray-200 text-gray-900 no-underline">Start 7-Day Free Trial</a>
        <a rel="nofollow" href="/login" class="btn min-h-[48px] px-5 text-sm font-bold bg-white border border-gray-200 text-gray-900 no-underline">Customer Portal</a>
      </div>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <span class="text-gray-600">More:</span>
        <a href="/pricing" class="inline-flex items-center min-h-[44px] text-emerald-700 font-semibold underline">Compare Pro Plans</a>
        <a href="/tools/test-lab" class="inline-flex items-center min-h-[44px] text-emerald-700 font-semibold underline">Run 8/8 Test Lab</a>
        <a href="/benchmarks" class="inline-flex items-center min-h-[44px] text-emerald-700 font-semibold underline">View Benchmarks</a>
      </div>
    </section>
```
(AT8 final: Email me -> /support, Start 7-Day Free Trial, Customer Portal. Page action P1 heading "Still have a question?" used instead of AT7's two-sentence h2. The p avoids printing the address so FKGL stays low; the /support page carries the address and form.) No body class and no sticky change on the hub (TR-27 limits it to cancel/refund among FAQ pages). Leave the rest of the hub (cards, intro, date pill) alone: P2-10 / P2-12 own those.

### 3.3 Shared CSS: `website/style.css` (append at end)
```css
/* P1-20 (TR-27): support, cancel, refund and legal pages hide the mobile install bar.
   Applied by body.support-intent only; the sticky markup itself is unchanged. */
body.support-intent #mobileStickyDownloadBtn { display: none !important; }
body.support-intent div:has(> #mobileStickyDownloadBtn) { display: none !important; }
@media (max-width: 767px) {
  body.support-intent > footer { padding-bottom: 2rem; }
}
```
(First rule is the fallback for browsers without `:has`; the second hides the whole bar so no empty "14-Day Money-Back Guarantee" strip is left. The footer rule removes the `pb-24` gap reserved for the bar.)

Cache: `style.css?v=20261122` is served `max-age=31536000, immutable` (server.js:3210-3213), so returning visitors would never see the new rule. On the 6 support-intent pages ONLY, change `href="/style.css?v=20261122"` to `href="/style.css?v=20261205"`. Do not bump the other 125 pages or `scripts/lib/holographic-shell.mjs` ASSET_VERSION (no generator writes these 6 pages: checked).

### 3.4 Body class on 4 non-FAQ pages (hand edit)
In each of `website/support.html`, `website/refund.html`, `website/privacy.html`, `website/terms.html`:
- `<body class="text-gray-800">` -> `<body class="text-gray-800 support-intent">`
- `/style.css?v=20261122` -> `/style.css?v=20261205`
Total body-class pages: 6 (2 FAQ via script + these 4).

### 3.5 `website/support.html` (TR-144)
- h1 (locate `How Can I <span style="color: var(--accent);">Help You Today?</span>`) ->
  ```html
  <h1 class="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
        Get help with <span style="color: var(--accent);">Sweepr DeepBlock</span>
      </h1>
  ```
  (keep the h1 element and its classes; only the inner text changes)
- Hero p (locate `Manage your plan in 1 click, find your license key, or message me directly. I build and support Sweepr DeepBlock myself.`) -> `Cancel in 1 click, find your key, or message me. I reply within 24 hours, 08:00 to 20:00 UK time.`
- Sidebar hours (locate `Monday to Sunday, 08:00 to 20:00 GMT. Portal cancel works 24/7.`) -> `Every day, 08:00 to 20:00 UK time. You can cancel in the portal at any hour.` (support-AT8 final; needed so hero and sidebar state the same hours).
- Do not touch `<title>`, meta, ContactPage JSON-LD, the 3 cards, the form, or any h2/h3. P1-21 (same lane, later) owns the form.

### 3.6 `website/refund.html` (TR-104; AT1-AT8)
1. Delete the whole card trio `<div class="glass-card bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6"> ... </div>` (contains h2s "14-Day Refund Promise", "1-Click Cancel", "1-Day Handling"). This also removes AT2 and AT3; AT3's "Refund sent in 1 working day" is therefore NOT published (TR-104).
2. Section 1 first p (AT1): `I stand behind Sweepr DeepBlock. Every new plan has a full 14-day money-back promise. This covers the Monthly, 6-Month, Annual, and Complete Suite plans.` -> `Every new plan comes with a 14-day refund. This covers the Monthly, 6-Month, Annual and Complete Suite plans.` (keeps "14-day refund" word for word in body copy now that the card is gone)
3. Section 1 second p (AT4): replace the sentence `Your statutory UK and EU cooling-off rights stay intact.` with `This promise is on top of your legal rights. It does not replace them.` (rest of the p unchanged)
4. Section 2 intro (AT5): `You control your renewal settings at all times. You can turn off auto-renewal in two easy ways:` -> `Turn off auto-renewal in one of two ways:`
5. Section 2 first li label: `<strong>Online in 1 Click:</strong>` -> `<strong>1-click cancel online:</strong>` (keeps the "1-click cancel at /login" fact word for word after the "1-Click Cancel" card is deleted; the rest of the li with the /login link is unchanged)
6. Section 3 monthly li (AT6): text after `<strong>Monthly Intro Plan:</strong>` -> ` Your first month costs £1.99 ($1.99 / €1.99). After that it is £4.99 a month ($5.99 / €5.99) until you cancel.`
7. Section 3 accidental li (AT7): text after `<strong>Accidental Renewal:</strong>` -> ` Renewed by mistake? Email me within 14 days of the charge, before you use it, and I refund it in full.`
8. Bottom button (AT8): `>Manage Plan</a>` -> `>Cancel or manage my plan</a>`
Leave section 4 ("I process approved refunds within 1 working day. Banks settle funds in 3 to 5 working days.") unchanged (existing copy; see owner step). Leave h1, title, meta, JSON-LD unchanged.

### 3.7 privacy.html, terms.html
Body class + CSS version only (3.4). No copy changes (P0-5 and the terms actions own those).

### Files touched (expected 19)
- 12 `website/faq/<answer>.html` (via script; 2 of them also get body class + CSS version)
- `website/faq/index.html`
- `website/support.html`, `website/refund.html`, `website/privacy.html`, `website/terms.html`
- `website/style.css`
- new `scripts/faq-next-steps.mjs`

## 4. Tests

1. `node --check scripts/faq-next-steps.mjs` and `node scripts/faq-next-steps.mjs --check` (exit 0 after the write run).
2. Grep checks:
   - `grep -c 'id="nextStepHeading"' website/faq/*.html` -> 1 on each of the 12 answers.
   - `grep -l 'Try or Compare Sweepr DeepBlock Next' website/faq/*.html` -> none.
   - `grep -c 'Start 7-Day Free Trial\|href="/download"' ` inside `<main>` of the cancel and refund FAQs -> 0 (no trial CTA in content).
   - `grep -l 'support-intent' website/**/*.html` -> exactly the 6 pages; `grep -c 'id="mobileStickyDownloadBtn"'` still 1 on each of them (markup untouched); how-many-devices has no support-intent.
   - `grep -n 'data-sweepr-related' website/faq/*.html` -> none.
   - em-dash: `grep -c '—' ` on all changed files equals the baseline count (0 new).
3. Crawl diff (TR-20). For each of the 13 faq files, compare the set of internal hrefs (`href="/..."`, query stripped) in `git show HEAD:<file>` vs the working file; the new set must be a superset for the 10 normal answers, and for cancel/refund every removed href must still appear elsewhere on the page. Also assert in-`<main>` presence of `/pricing` and `/benchmarks` on all 12 answers and `/download` in `<main>` on the 10 normal answers. Write it as a throwaway `node -e` / temp script; do not commit it.
4. FKGL / em-dash on refund.html and support.html via `tests/e2e-seo-master/lib/master-harness.mjs` (`computeFkglFromHtml`, `countEmDashes`): refund FKGL <= 8.5, 0 em-dashes; support <= baseline (4.47).
5. support.html headings: `analyzeHeadings(html).skips.length === 0`, single h1, ContactPage still in JSON-LD, title unchanged.
6. `node scripts/technical-seo-audit.mjs` (money-page vs /privacy inlink rule must still pass; no new /privacy links are added).
7. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
8. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (extension-fixes reads #mobileStickyDownloadBtn hrefs; markup is unchanged so it must pass).
9. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template-wide change across FAQ pages; T1-18 BOFU ratio is the key check). Ignore E20/Safari packaging (Windows only). Compare against a baseline only if something fails: use `git -C /home/claude/wt/L2 worktree add /tmp/base-P1-20 HEAD` (NEVER git stash), then remove it.
10. Optional visual check at 390px: on /faq/how-to-cancel-sweepr-deepblock the bottom bar is gone and the footer has no large empty gap; on /faq/how-many-devices-one-license the bar still shows.
After tests: `git -C /home/claude/wt/L2 checkout -- data/` and `rm -rf /home/claude/wt/L2/extension/_metadata` before handing over.

## 5. Owner steps

- Optional, not blocking: confirm from 30 days of Stripe refund records that "I process approved refunds within 1 working day" (refund.html section 4, existing copy) is met. If not, change it to a timeline that is true or remove it (TR-104). This plan does not add any new timeline.
- None else; the action can be completed here.

## 6. Grade outlook (conservative)

- refund: C -> possibly B. The cited "templated 3-card trio", "vague 'without using it' clause" and "cooling-off rights" issues are all fixed; remaining items are line length (P2) and the 1-working-day claim check. Reviewer should judge against the full issue list; if any Fail remains, keep C.
- faq__how-to-cancel-sweepr-deepblock: stays C most likely (P0-30 fixed the copy, this fixes the ending and sticky; FAQPage schema, breadcrumb tap target and date format remain). Record resolved: "Replace sales ending with a support ending".
- faq__14-day-refund-policy: stays C (answer copy AT1-AT5 and "business day" wording are untouched by this action).
- faq hub: stays D (flat ungrouped grid and misleading cards remain; P2-10/P2-12/P0 card fixes own those).
- support: stays C (form error codes and missing device fields remain; P1-21).
- privacy, terms: stay D (copy problems untouched).
- Other 10 FAQ answers: no grade change; record TR-20 next-step fix as resolved where listed.
