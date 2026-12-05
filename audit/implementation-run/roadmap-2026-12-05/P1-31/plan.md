# P1-31 plan (refreshed for FINAL): Write the terms in plain English and add the missing consumer clauses

LANE: /home/claude/wt/FINAL (all lanes merged; HEAD 22efd11 at planning time). Targets: `website/terms.html`, `website/order.html`, plus the SEO-terms baseline in `audit/content-ux-audit/protected-registry.json`. Only HTML content edits and one registry JSON edit. No JS, server, sitemap or analytics changes.

This replaces the earlier plan written against lane L1 before the merge. What changed since then, and how this plan handles it:
- P0-12 (Safari wording) and P0-27 (391 figure removed) are now in merged terms.html. The new `<main>` keeps the P0-12 wording word for word (AT2 final) and has no 391 figure.
- P1-3 renamed the portal button to **"Cancel renewal"** and put that label in terms §3. The old draft lost it. The new draft keeps it in §3 ("Cancelling" bullet) and adds it to §6.
- P1-20 added `support-intent` to `<body class>` (this hides the sticky Install bar). Do not touch `<body>` or the sticky bar markup.
- P0-31 left terms §3's renewal scope as the yardstick: 6-month, annual and Suite renew at the same price; Monthly is £1.99 then £4.99. The new §3 says exactly that (AT6 final). No Price Lock clause is added, and nothing says Monthly can never change.
- P1-4 (order.html) moved "Cancel in 1 click at /login" into its own `<span class="block">` with a 48px tap target (this fixed e2e T2-20). The consent line goes before that span and must not change it.
- Code check (new since the old draft): on trial expiry the extension turns off ad and tracker rulesets too, not only Pro features (`extension/background.js` ~1996-2008 `isLocalTrialExpired` -> `syncExtensionProtectionRules(false, false)`; ad blocking needs `auth.proActive && auth.licenseKey`, ~450). The rest of the site says "On day 8, ad blocking and Pro tools pause until you add a key". So the AT3 final ("Pro features switch off") is adjusted to "ad blocking and Pro features pause". This is a fact fix, not a style change; the reviewer should accept it as a deliberate deviation from AT3.

## Goal and audit findings closed
Action fix (actions.json P1-31): "Apply the terms aiTells finals; add a 5-bullet summary box with anchors; add the digital-content consent line at checkout ('You get access straight away. You can still cancel within 14 days for a full refund.') consistent with the 14-day refund; trading name per the brand action."

Page `terms` (grade D; already resolved: Safari claim, 391 figure, sticky bar). This action closes:
- aiTells terms-AT1 .. terms-AT9 (finals applied; AT3 adjusted for the day-8 fact above; AT9 date set to the real edit date 5 December 2026).
- contentIssues: **Use Plain, Everyday Language** (Fail, FKGL 18.74). Draft measured with `computeFkglFromHtml` on a spliced copy: **FKGL 4.5** (950 words / 77 sentences), **0 em-dashes**. Current merged file: 18.46, 1 em-dash.
- contentIssues: **Write for Scannability** (Fail, ~90-word renewal bullet) -> one fact per bullet.
- contentIssues: **Keep Voice Consistent, Adapt Tone to Context** (Needs Work) -> "I/me" and "Sweepr DeepBlock" in all visible copy.
- contentIssues: **Provide Helpful Microcopy at Friction Points** (Fail) -> new §5 Price changes, §6 Cancelling and ending your plan, §7 When I can suspend a key, §10 Changes to these terms, §11 law + complaints contact. Postal address NOT added (owner input). So this issue is only partly closed.
- uxLawIssues: **Cognitive Load** (Fail), **Jakob's Law** (Needs Work), **Chunking** (Needs Work) -> summary box, standard numbered headings, licence grant cut to scope and device limit.
- privacyPricing: "No digital-content consent wording, though the trial starts and paid Pro unlocks immediately" -> terms §3 bullet + checkout line on order.html.
- lifecycle Retention/Renewal: "No price-change or renewal-notice clause" -> §5 (price-change notice for Monthly only). NO pre-renewal reminder promise: no reminder email exists in this repo (sweepr_crm is outside it). So this is partly closed.
- technicalSeo: "Title and meta description use 'SWEEPR Deepblock'" (TR-146, casing only) and "Section headings have no id anchors" -> ids on every section.
- deleteList: feature/rule-count list in the licence grant, 'zero Year-2 renewal-shock markups' and 'engineered' removed (391 and the sticky bar are already done).
- responsive desktop "12 lines over 90 characters": already capped by style.css `main p, main li { max-width: 72ch }`. Not claimed here.

Page `order` (grade F): adds the digital-content consent line (the terms audit privacyPricing item names `website/order.html (no consent text)`).

## Guardrails to honour
- TR-145 (Approve): "Remove '391 ABP cosmetic/video filters' figure" -> stays removed (`grep -c 391` = 0).
- TR-146 (Approve): "Title/meta casing 'SWEEPR Deepblock' to 'Sweepr DeepBlock'". **Casing only** in title, meta description, og/twitter title and description, and the JSON-LD WebPage name/description. Do not reword the meta description (the earlier plan did; TR-146 does not cover that). Registry SEO-terms rule: "Keep slug; keep the primary keyword in <title>/<h1>; keep schema types and canonical." Do NOT change the `<h1>` ("Terms of Service & License Agreement"), slug, canonical, robots or hreflang. Keep all 6 JSON-LD types.
- P0-31 yardstick: §3 must say 6-month (£19.99), annual (£29.99) and Complete Suite (£89.99) "renew at the same price", and Monthly "£1.99 for the first month, then £4.99 a month". No Price Lock clause, no "for as long as your subscription stays active", nothing saying the Monthly rate never changes.
- P1-3: keep the button label **Cancel renewal** in terms (it is in §3 now; the draft has it in §3 and §6).
- TR-104 (P1-20): keep "14-day refund" and "1-click cancel at /login" word for word where used. The draft uses "14-day refund" (summary, §3, §10) and "cancel in 1 click at /login" (summary, §6). The refund rule matches /refund ("within 14 days of the charge, before you use it").
- P1-18 (brand action, not run yet): its terms target text is 'Benjamin Cook, a UK sole trader trading as Sweepr DeepBlock ("I", "me", "my")'. The §1 draft uses exactly that. TR-65: do NOT rename "Total Tab & RAM Tamer" in the shared nav dropdown or JSON-LD featureList here.
- tests/e2e-seo/tier1-download-and-core.test.mjs: terms.html stays indexable and keeps a `/download?install=1` link (nav "Add to Browser" and the sticky bar are untouched).
- tests/e2e-p0 tier1/tier4: visible text must contain "Benjamin Cook" (it does, 3 times); no "Ltd/Inc/LLC/Limited" (none in draft); JSON-LD must keep the Person node.
- tests/e2e-seo tier2 F3.B2: no h2 containing "(terms)" (none).
- No sitemap/IndexNow changes; analytics (gtag block, speculationrules) untouched; no funnel params touched.
- Do NOT touch: shared nav markup, footer, mobile sticky bar (`#mobileStickyDownloadBtn`), `<body class="text-gray-800 support-intent">`, JSON-LD SoftwareApplication `name`/`featureList`/`publisher.alternateName`, `og:site_name`. These head-level "SWEEPR Deepblock" strings belong to P1-18 (the shared `#software` entity must change on every page at once). They are expected leftovers: 3 occurrences on 2 lines.
- House style: no em-dashes, no hype words, "I" voice, UK English ("licence" for the noun in new copy; h1 keeps "License" as registered).
- NEVER `git stash` (ROLES hard rule). For a baseline use a throwaway worktree.

## Exact changes

### File 1: website/terms.html

1a. `<title>` (line 7)
- Before: `<title>Terms of Service &amp; License Agreement | SWEEPR Deepblock</title>`
- After: `<title>Terms of Service &amp; License Agreement | Sweepr DeepBlock</title>`

1b. meta description (line 15), casing only
- Before: `content="SWEEPR Deepblock Terms of Service, End-User License Agreement (EULA), 5-Device License Terms, and Subscription Billing Terms."`
- After: `content="Sweepr DeepBlock Terms of Service, End-User License Agreement (EULA), 5-Device License Terms, and Subscription Billing Terms."`

1c. og:title (line 28) and twitter:title (line 35): `| SWEEPR Deepblock` -> `| Sweepr DeepBlock`.

1d. og:description (line 29) and twitter:description (line 36), casing only:
- Before: `content="Terms of Service and End-User License Agreement for SWEEPR Deepblock browser extensions."`
- After: `content="Terms of Service and End-User License Agreement for Sweepr DeepBlock browser extensions."`

1e. JSON-LD (line 40), WebPage node ONLY:
- `"name":"Terms of Service & License Agreement | SWEEPR Deepblock"` -> `"name":"Terms of Service & License Agreement | Sweepr DeepBlock"`
- `"description":"SWEEPR Deepblock Terms of Service, End-User License Agreement (EULA), ..."` -> same text with `Sweepr DeepBlock` (must equal 1b).
- Leave BreadcrumbList, SoftwareApplication, Person and AggregateOffer byte-identical.

1f. Replace the whole `<main ...> ... </main>` block: from the line `  <main class="flex-1 w-full min-w-0 pt-24 sm:pt-32 pb-16 px-4 sm:px-6 max-w-4xl mx-auto space-y-8">` (currently line 180) through `  </main>` (currently line 255). Use the exact contents of
`/home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P1-31/terms-main.html` (refreshed for this plan; copy it verbatim; it already uses the file's 2-space indentation). A safe way: a small python splice on `index('  <main class="flex-1')` and `index('</main>') + len('</main>\n')`. Everything before `<main>` (head, body tag, nav, drawer) and after `</main>` (footer, sticky bar) must stay byte-identical.

What the block contains (for the reviewer):
- Breadcrumb, badge and h1 unchanged. Date line: `Last Updated: November 2026 • Benjamin Cook (trading as SWEEPR Deepblock)` -> `Last updated: 5 December 2026. Benjamin Cook, UK sole trader, trading as Sweepr DeepBlock.`
- `<section id="short-version" aria-labelledby="shortVersionHeading">` (bg-emerald-50, border-emerald-200), h2 "The short version", 5 bullets, each ending with an in-page link: trial and day 8 (#licence), 5 devices (#licence), prices and renewal (#billing), 14-day refund (#refunds), 1-click cancel at /login (#ending).
- 11 sections, each with an `id` and `class="scroll-mt-24"`:
  1. `agreement` "Who these terms are with": AT1 final + "I", "me", "my" definition (P1-18 wording) + AT2 final (P0-12 browser list, verbatim).
  2. `licence` "Your licence and the 5-device limit": personal licence sentence; AT3 (day 8 adjusted: "On day 8, ad blocking and Pro features pause until you add a paid licence key."); AT4 final labelled "Paid plans:"; plain restrictions bullet (sell/share/rent/sublicense, licence check, take apart only where the law allows it; same scope as the current Restrictions bullet).
  3. `billing` "Plans, payment and renewal": AT5 final; Renewal bullet = AT6 first two sentences (P0-31 yardstick); "Other currencies" bullet (checkout shows your prices; same renewal rules); "Access starts straight away" consent bullet ("your licence key is ready as soon as you pay. By paying, you ask me to start Pro straight away. You still keep the 14-day refund in section 4."); Cancelling bullet keeps **Cancel renewal** in the Customer Portal (/login, rel=nofollow).
  4. `refunds`: AT7 final.
  5. `price-changes`: restates §3 for 6-month/annual/Suite (no wider promise); 30 days' email notice before a Monthly price change; you can cancel before it applies.
  6. `ending`: You (1 click at /login, emailed code, **Cancel renewal**, Pro stays on to the end of the paid time, removing the extension does not cancel; matches the cancel FAQ "Removing the extension does not stop billing"). Me (if I stop selling Pro, I email you before Pro stops and refund the unused part).
  7. `suspension`: reasons (sold or shared, licence-check bypass, attacks on my servers); "If your key stops working, email me. I will tell you why. If I suspended it by mistake, I will turn it back on." (No promise of an automatic email: nothing in this repo sends one. See owner steps.)
  8. `compatibility`: AT8 final. Mac shortcut checked in extension/manifest.json:55-59 (`toggle-site-protection`, Alt+Shift+S / MacCtrl+Shift+S).
  9. `liability`: consumer rights (satisfactory quality, fit for purpose, as described), no promise to block every ad, 12-month cap kept from the current §5, with the legal carve-out (same scope as current "where it would be unlawful").
  10. `changes`: date at top; email before a change that affects what you pay or get; one-line dated change log.
  11. `law`: England and Wales (already in current §6, not new), home-country consumer rights kept (same scope as current "without prejudice to mandatory consumer protection provisions"), complaints by email or /support.
- Links kept: `/login` (rel="nofollow", 3 times), `/refund`, `/support`, `mailto:support@sweeprdeepblock.com`, `https://sweeprdeepblock.com`.
- Removed from the page: the Monthly USD/EUR figures ("$5.99/mo USD, or €5.99/mo EUR"). They only covered 2 of the 8 checkout currencies (server.js PRICING_BY_CURRENCY has gbp, usd, eur, cad, aud, nzd, chf, jpy). The new bullet says checkout shows the price for every currency. No price changed.
- Classes used all exist in sweepr-tailwind.min.css (checked: scroll-mt-24, bg-emerald-50, border-emerald-200, sm:p-6, plus the classes the page already uses).

### File 2: website/order.html
In `<p id="orderTermsNote" class="leading-snug">` (line ~666-670), insert one span after the `#renewalNote` span and before the `<span class="block">Cancel in 1 click ...` span:
- Before:
```
              <span id="renewalNote">You pay £29.99 today. Your plan renews at £29.99 each year until you cancel.</span>
              <span class="block">Cancel in 1 click at <a href="/login" class="inline-flex items-center min-h-[48px] text-blue-600 underline font-medium">/login</a>.</span>
```
- After:
```
              <span id="renewalNote">You pay £29.99 today. Your plan renews at £29.99 each year until you cancel.</span>
              <span id="accessConsentNote">You get access straight away. You can still cancel within 14 days for a full refund.</span>
              <span class="block">Cancel in 1 click at <a href="/login" class="inline-flex items-center min-h-[48px] text-blue-600 underline font-medium">/login</a>.</span>
```
This is the action's exact wording. Do not change `#renewalNote` (JS `setRenewalNote` ~1042 rewrites only that span's textContent), `#walletTermsNote` (it says wallet payers "agree to the terms at the bottom of this form", so the line covers wallets too), `#introPriceNote`, `#marketingOptIn`, `#submitBtn` or any script.

### File 3: audit/content-ux-audit/protected-registry.json (registry baseline, same as P0-31 did for /pricing)
Entry `"id": "SEO-terms"`: change `title` to `Terms of Service &amp; License Agreement | Sweepr DeepBlock` and `metaDescription` to `Sweepr DeepBlock Terms of Service, End-User License Agreement (EULA), 5-Device License Terms, and Subscription Billing Terms.` Nothing else. Reason: TR-146. Check the JSON still parses. Log it in exec.md as "REGISTRY CHANGE (TR-146)".

Total files changed: 3.

## Tests
1. Targeted greps (in /home/claude/wt/FINAL):
   - `grep -o "SWEEPR" website/terms.html | wc -l` -> 3, all in the head: og:site_name, JSON-LD SoftwareApplication `name` and Person `alternateName` (P1-18 leftovers, expected). In the `<main>` block: no "SWEEPR", no " we ", " us ", " our ".
   - `grep -c "391" website/terms.html` -> 0; `grep -c "Safari on macOS" website/terms.html` -> 0; `grep -c "waiting for App Store approval" website/terms.html` -> 1; `grep -c "—" website/terms.html` -> 0; order.html em-dash count unchanged vs HEAD.
   - `grep -c "Cancel renewal" website/terms.html` -> 2 (§3 and §6).
   - `grep -c "renew at the same price" website/terms.html` -> 3 (summary, §3, §5); `grep -c "£1.99 for the first month, then £4.99 a month" website/terms.html` -> 2; `grep -ci "price lock\|for as long as" website/terms.html` -> 0.
   - `grep -c "ad blocking and Pro features pause" website/terms.html` -> 2.
   - ids: short-version, agreement, licence, billing, refunds, price-changes, ending, suspension, compatibility, liability, changes, law are each present once; every `href="#..."` in the page resolves to one of them.
   - `grep -c 'id="accessConsentNote"' website/order.html` -> 1; `grep -c "You get access straight away. You can still cancel within 14 days for a full refund." website/order.html` -> 1; the `<span class="block">Cancel in 1 click` line is unchanged.
   - `grep -c 'href="/download?install=1"' website/terms.html` -> 2 (nav + sticky); `grep -c 'support-intent' website/terms.html` -> 1.
   - `git diff website/terms.html` shows no change outside lines 7, 15, 28, 29, 35, 36, 40 and the `<main>` block.
2. FKGL: node script importing `computeFkglFromHtml` and `countEmDashes` from tests/e2e-seo-master/lib/master-harness.mjs on website/terms.html: expect FKGL <= 8 (planner measured 4.5) and 0 em-dashes.
3. JSON-LD parses (extract the `application/ld+json` block, `JSON.parse`); @types unchanged (BreadcrumbList, ListItem, SoftwareApplication, Person, AggregateOffer, WebPage). `python3 -c "import json; json.load(open('audit/content-ux-audit/protected-registry.json'))"`.
4. `node scripts/technical-seo-audit.mjs` (PASS).
5. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` (healthy; registry edited).
6. `node scripts/schema-pricing-parity-audit.mjs` (0 errors; warnings not above HEAD's count, 1 pre-existing £89.97).
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 is Windows-only; ignore).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (order.html is checkout). Known environmental failures on base too: T1-28, T2-32, T3-18, T4-09 (localhost:4173 dashboard). T2-20 should now pass (P1-4); it must not regress.
9. Afterwards discard side effects: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata`. Never `git stash`.

## Owner steps (cannot be done here; record in result.json ownerStep)
1. **Postal address.** Add your geographic address to §11. A UK sole trader selling online must give one (Consumer Contracts Regulations 2013; E-Commerce Regulations 2002). Suggested sentence: "My postal address is: <address>." Nothing was invented.
2. **Legal sign-off on new commitments** (each is new; none is in the current terms or backed by code in this repo). Sign off, reword or remove before deploy:
   a. §5: "at least 30 days" email notice before a Monthly price change (audit's figure). If you will not commit to a number, change it to "I will email you before your first payment at the new price."
   b. §6: if you stop selling Pro, you email customers before it stops and refund the unused part. No notice period is stated on purpose; add one (the audit suggested 30 days) only if you can keep it.
   c. §7: your right to suspend a key for sharing, resale, licence bypass or attacks; and the promise to explain and to reinstate a key suspended by mistake. Confirm sweepr_crm can disable one key. The page does not promise an automatic email.
   d. §10: email before a terms change that affects price or service.
   e. §9 wording: the plain-English liability text (consumer rights + 12-month cap + carve-out) replaces "AS IS" wording. Same scope as the current clause, but it is legal text, so check it.
   f. §3 consent bullet and the checkout line: confirm Pro (the key) is available straight after payment for card, wallet and PayPal, and that you are happy to keep the 14-day refund even though access starts at once.
   Not added (so not to sign off here): a broader Price Lock (P0-31 decision stays open), a pre-renewal reminder email, any change to governing law (England and Wales was already in the terms).
3. **Emails.** The notices in 2a, 2b and 2d are manual or via sweepr_crm (outside this repo). Make sure you can send them.
4. **Date.** If deploy is after 5 December 2026, change the "Last updated" date and the change-log date to the deploy date.

Expected status: partial (owner steps 1-2).

## Pages likely to change grade (conservative)
- `terms` (D): the drivers of the D (FKGL 18.74, legalese, em-dash, "we/us" voice, brand casing, missing clauses) are fixed except the postal address, which is still a real legal gap; the Safari claim, 391 figure and sticky bar were already resolved. Left: no trader address, new clauses waiting for sign-off, head-level "SWEEPR Deepblock" in og:site_name/JSON-LD (P1-18), template nav/footer. Suggest D -> C. B is not justified while the address is missing.
- `order` (F): one microcopy line added. The F comes from other issues (ticker, 'Locked-In' wording, contrast, clipped h1, exit-intent modal). No grade change; list "No digital-content consent wording" as resolved only.
