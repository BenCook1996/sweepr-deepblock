# P1-31 review 1

Verdict: CHANGES REQUESTED (3 issues, all small copy fixes). The rewrite is close: clause-by-clause the live page mostly restates the base terms (`git show 471d209:website/terms.html`) or describes the code, and the held clauses are correctly parked in `audit/implementation-run/terms-new-clauses-for-owner.md`. Three places still cover or promise less (or say something misleading) compared with the base terms and the code.

## What I checked (all OK)
- Clause-by-clause vs base terms:
  - Summary box: every bullet restates the base terms or the refund policy (refund.html section 1: "ask for a refund within 14 calendar days of buying. I will return 100%"). Day-8 pause is code-backed (`extension/background.js` ~1996 `isLocalTrialExpired` -> `revokeProState` / `syncExtensionProtectionRules(false, false)`; ad blocking needs `auth.proActive && auth.licenseKey` ~3039).
  - s2 licence: personal, non-transferable, conditional on terms and active plan = base "revocable, non-exclusive, non-transferable, limited". Restrictions bullet same scope as base (sell/rent/sublicense/redistribute, licence-check bypass, reverse-engineering only where law allows). 5 devices and Suite £89.99 unchanged.
  - s3: P0-31 yardstick intact (6-month/annual/Suite "renew at the same price"; Monthly £1.99 then £4.99). No Price Lock, no "for as long as". "Cancel renewal" kept (P1-3). Payment methods match base. "Other currencies" describes checkout. "Access starts straight away" describes the success page (`renderCheckoutSuccessPage`, PayPal goes through the same Stripe sub flow). The CCR consent sentence was correctly held back.
  - s4 refunds = base 14-day bullet + refund.html accidental-renewal rule ("before you use it" = "have not used"). Not wider.
  - s5 cancel describes login.html / portal; "Removing the extension does not cancel" matches the uninstall/FAQ copy. The "if I stop selling Pro" promise is held back.
  - s7 liability: consumer rights preserved, "as it is" as far as the law allows, 12-month cap, carve-out. Same scope as base s5.
  - s8 change log: only records the rewrite; statement "Prices, the 14-day refund and the 5-device limit did not change" is true.
  - s9: England and Wales + home-country rights + email/support = base s6.
  - No suspension power, no 30-day price notice, no terms-change clause on the live page. Good.
- order.html: P1-4's `<span class="block">Cancel in 1 click ... min-h-[48px]` line is byte-identical; the new span sits between `#renewalNote` and it; no JS rewrites `#orderTermsNote` (only `#renewalNote` at ~1043). Em-dash count 0 = HEAD.
- Head: TR-146 casing only; h1, slug, canonical, robots, hreflang and other JSON-LD nodes unchanged; registry SEO-terms updated to match; 3 expected SWEEPR leftovers (P1-18).
- FKGL 4.48, 0 em-dashes, no we/us/our in `<main>`, every `#` link resolves, no inbound `/terms#` links elsewhere.
- Tests (run myself): technical-seo-audit PASS; gsc guard Healthy; schema parity 0 errors / 1 pre-existing warning; extension-fixes + security-20 + trial-and-cmp 46/47 (E20 Windows-only); p1-4-no-second-subscription 0 fail; e2e-seo-master tiers 1-4 fail only the known localhost:4173 dashboard subtests. Side effects discarded.

## Issues

1. **s1 scope narrower than the base terms.** Base s1 covered "browser extensions ..., companion installers, website ..., and related services". New s1 covers only "the Sweepr DeepBlock browser extension, the Android companion app and this website". The installers (`installer/`, `winget-manifests/`, `chocolatey/`) and related services (licence server, Customer Portal, Suite add-ons) silently drop out of the contract. Fix (restatement, not new): "They cover the Sweepr DeepBlock browser extension, its installers, the Android companion app, this website (...) and related services."

2. **order.html consent line is misleading next to the 1-click cancel line.** "You can still cancel within 14 days for a full refund." sits directly above "Cancel in 1 click at /login". On this site "cancel" means Cancel renewal, which stops renewal and does not refund (refund.html s2 vs s4; refunds are a request: `server.js` ~7986 "/api/portal/refund-request ... The refund itself stays my decision, made by hand"; receipt line `server.js` ~3823 "Email ... within 14 days for a full refund"). A buyer who clicks Cancel renewal on day 3 will expect money back that never arrives. Fix: `<span id="accessConsentNote">You get access straight away. You can still ask for a full refund within 14 days.</span>` (keeps the action's meaning, matches terms s3/s4 and refund.html "ask for a refund within 14 calendar days"). Note this in exec.md as a deliberate deviation from the action's quoted text, for accuracy.

3. **s6 drops the customer-responsibility sentence from the base terms.** Base s4: "you remain responsible for verifying critical site interactions (such as banking or checkout forms)". New s6 turns this into advice only ("If a payment or banking page acts oddly, pause..."), so the page now allocates less to the customer than before. Fix (plain restatement): add "You are responsible for checking that important pages, such as payment or banking forms, still work." before "If a payment or banking page acts oddly...". Keep FKGL <= 8 and no em-dashes.

After fixes, re-run: FKGL/em-dash check on terms.html, the order.html greps (P1-4 span unchanged, `id="accessConsentNote"` once), and `node scripts/technical-seo-audit.mjs`. Update `terms-new-clauses-for-owner.md` item 6 so its quote of the checkout line matches the new wording.

Expected status once approved: partial (owner sign-off on the 6 held clauses; postal address; date if deployed after 5 December 2026).
