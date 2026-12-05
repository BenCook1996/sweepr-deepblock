# P1-31 exec (lane /home/claude/wt/FINAL, base HEAD 22efd11, not committed)

## Files changed (4)
1. `website/terms.html` (76 insertions, 35 deletions in the 3 original files combined)
   - Head, casing only (TR-146): `<title>`, meta description, og:title, og:description, twitter:title, twitter:description, JSON-LD WebPage `name` and `description` ("SWEEPR Deepblock" -> "Sweepr DeepBlock"). 8 strings on lines 7, 15, 28, 29, 35, 36, 40. h1, slug, canonical, robots, hreflang, other JSON-LD nodes untouched. Expected leftovers: 3 "SWEEPR" in og:site_name, SoftwareApplication name, Person alternateName (P1-18).
   - `<main>` replaced with the plan's `terms-main.html`, adapted to the orchestrator's legal-text constraint (see below). Final file of the block used: `/tmp/p131/main.html` (built by `/tmp/p131/edit.py` from the plan draft).
2. `website/order.html`: 1 line, `<span id="accessConsentNote">You get access straight away. You can still cancel within 14 days for a full refund.</span>` between `#renewalNote` and the "Cancel in 1 click" span. Exactly as planned.
3. `audit/content-ux-audit/protected-registry.json`: REGISTRY CHANGE (TR-146). Entry SEO-terms `title` and `metaDescription` casing only. JSON parses.
4. NEW `audit/implementation-run/terms-new-clauses-for-owner.md`: clauses held back for owner and lawyer sign-off, with a note on each (orchestrator instruction).

## Deviations from the plan, and why
Orchestrator constraint: the live terms may only hold (a) plain restatements of commitments already in the current terms and (b) descriptions of what the code/service already does. Anything that creates a new legal commitment or right goes to the owner file instead.

Clauses kept in terms.html (restatement or describes the code):
- Summary box (5 bullets): trial/day 8 (code: background.js trial expiry turns off rulesets), 5 devices, prices and renewal (P0-31 yardstick, current §3), 14-day refund (current §3), 1-click cancel at /login (current §3 + portal). Section-5 link renumbered from "section 6".
- §1 Who these terms are with: restates current §1 (P1-18 sole-trader wording, P0-12 browser list verbatim). "Android companion app" checked (website/ios-app.html describes it).
- §2 Licence: restates current §2 (personal, non-transferable, conditional; restrictions same scope). Day-8 pause describes code.
- §3 Plans, payment and renewal: restates current §3. "Other currencies" describes checkout (8 currencies). "Access starts straight away" describes code (server.js renderCheckoutSuccessPage shows the key right after checkout) + existing 14-day refund. "Cancel renewal" kept.
- §4 Refunds: restates current §3 refund bullet.
- §5 Cancelling your plan (id `ending`): describes the service (login.html emailed 6-digit code, Cancel renewal button, Pro to end of term; uninstall.html "Removing the extension does not cancel a paid plan").
- §6 Using Sweepr DeepBlock safely: restates current §4; Mac shortcut from extension/manifest.json (MacCtrl+Shift+S).
- §7 Your rights and my liability: NEW WORDING vs plan. A plain restatement of the current §5: consumer rights (UK/EU) still apply; otherwise "as it is" as far as the law allows; no promise to block every ad; 12-month cap; no cap where the law does not allow it. The plan's version (drops "as is", names CRA quality/fit/as-described and death/injury/fraud) changes liability terms, so it went to the owner file.
- §8 Change log: dated log line only, reworded to "rewritten in plain English. Prices, the 14-day refund and the 5-device limit did not change." (the plan's line mentioned sections that are no longer added).
- §9 The law and how to contact me: restates current §6 (England and Wales was already there; home-country rights; email/support).

Clauses moved to `audit/implementation-run/terms-new-clauses-for-owner.md` (not on the live page):
1. Plan §5 Price changes: 30 days' email notice before a Monthly price change (whole section removed; its first sentence only repeated §3).
2. Plan §6 "Me" bullet: email before Pro stops plus pro-rata refund if I stop selling Pro. Heading shortened to "Cancelling your plan".
3. Plan §7 When I can suspend a key: new suspension power plus explain/reinstate promises (whole section removed).
4. Plan §10 Changes to these terms: right to change the terms plus email-before-change promise (section reduced to the change log).
5. Plan §9 liability wording (see above).
6. Plan §3 consent sentence "By paying, you ask me to start Pro straight away." (CCR reg. 37 consent clause; legal effect). The descriptive rest of the bullet stays.

Result: 9 sections, not 11. Ids present once each: short-version, agreement, licence, billing, refunds, ending, compatibility, liability, changes, law. Removed ids: price-changes, suspension. Every in-page href resolves.

Effect on audit findings: "Provide Helpful Microcopy at Friction Points" and lifecycle "No price-change or renewal-notice clause" stay OPEN until the owner signs off clauses 1-4. Plain language, scannability, voice, cognitive load/chunking, TR-146 casing, heading anchors, deleteList items and the consent wording at checkout are done.

## Test results
- Targeted greps: SWEEPR 3 (head only, expected); 391: 0; "Safari on macOS": 0; App Store line: 1; em-dash 0 (order.html 0, same as HEAD); "Cancel renewal" 2; "renew at the same price" 2 (plan said 3; §5 removed); Monthly £1.99/£4.99 string 2; price lock / "for as long as" 0; "ad blocking and Pro features pause" 2; `/download?install=1` 2; support-intent 1; consent line on order.html 1; no we/us/our in `<main>`. git diff on terms.html touches only lines 7, 15, 28-29, 35-36, 40 and the `<main>` block.
- FKGL (computeFkglFromHtml): 4.48 (748 words, 64 sentences); countEmDashes 0.
- JSON-LD parses; @types unchanged (BreadcrumbList, ListItem, SoftwareApplication, Person, AggregateOffer, WebPage). Registry JSON parses.
- technical-seo-audit: PASS (100%).
- gsc-consolidation-redirect-guard --check --strict: Healthy true.
- schema-pricing-parity-audit: 0 errors, 1 warning (pre-existing /pricing £89.97).
- node --test extension-fixes + security-20-pentest + trial-and-cmp: 46/47 pass; only E20 fails (Windows-only, ignore).
- e2e-seo-master tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 fail). Only failures are the known localhost:4173 dashboard ones (T1-28, T2-32, T3-18, T4-09). T2-20 passes.
- Extra guardrail suites (e2e-p0 tier1+tier4, e2e-seo tier1-download-and-core + tier2): 86/123 pass, 37 fail; baseline at HEAD in a throwaway worktree (/tmp/base-P1-31, removed) gives the identical failure list, so 0 regressions.
- Side effects discarded (`git checkout -- data/`, `rm -rf extension/_metadata`). No git stash used.

## Owner steps (for result.json)
Sign off, reword or drop clauses 1-6 in `audit/implementation-run/terms-new-clauses-for-owner.md` (with a lawyer), add the postal address to terms §9, and update the date if deploying after 5 December 2026.

## Iteration 1 (fixing review-1, 3 issues)

1. terms.html s1 scope restored to the base terms: now "They cover the Sweepr DeepBlock browser extension, its installers, the Android companion app, this website (sweeprdeepblock.com) and related services."
2. order.html `#accessConsentNote` now reads "You get access straight away. You can still ask for a full refund within 14 days." Deliberate deviation from the action's quoted text ("cancel within 14 days"), for accuracy: on this site "cancel" means Cancel renewal, which does not refund; refunds are a request (refund.html, server.js refund-request). P1-4 "Cancel in 1 click" span untouched (only diff line in order.html is the consent span); `id="accessConsentNote"` occurs once.
3. terms.html s6: added the base terms' customer-responsibility sentence as a plain restatement: "You are responsible for checking that important pages, such as payment or banking forms, still work." placed before "If a payment or banking page acts oddly...".
- `audit/implementation-run/terms-new-clauses-for-owner.md` item 6 quote updated to the new checkout wording.

Tests: FKGL (computeFkglFromHtml) 4.61 (768 words, 65 sentences); em-dashes 0 in terms.html <main>, order.html and the owner file; `node scripts/technical-seo-audit.mjs` PASS. No data/ side effects in git status.
