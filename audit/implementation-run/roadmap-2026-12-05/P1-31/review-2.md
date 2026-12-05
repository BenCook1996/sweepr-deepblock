# P1-31 review 2

Verdict: APPROVED.

## Round-1 issues (read in the files)
1. s1 scope: fixed. terms.html now says "They cover the Sweepr DeepBlock browser extension, its installers, the Android companion app, this website (sweeprdeepblock.com) and related services." This matches the scope of the base s1 (installers + related services).
2. order.html consent line: fixed. `<span id="accessConsentNote">You get access straight away. You can still ask for a full refund within 14 days.</span>`. `id` occurs once. The P1-4 "Cancel in 1 click" span is byte-identical. The only order.html diff is this one line. exec.md logs the deviation from the action's quoted wording. The owner file item 6 quotes the new line.
3. s6 customer responsibility: fixed. "You are responsible for checking that important pages, such as payment or banking forms, still work." is a plain restatement of base s4.

## Parity with the base terms (471d209), read clause by clause
- No new commitments: no 30-day notice, no suspension power, no terms-change clause, no "stop selling Pro" promise, no Price Lock and no express-consent clause. All of these stay in audit/implementation-run/terms-new-clauses-for-owner.md.
- Nothing lost: licence conditions and restrictions, payment methods, flat renewal (P0-31 yardstick), Monthly £1.99 then £4.99, 14-day refund + unused accidental renewal (matches refund.html s1/s3), liability (consumer rights, "as it is", 12-month cap, carve-out), England and Wales + home-country rights, contact, and now scope and customer responsibility.
- Code descriptions: the day-8 pause, "key ready as soon as you pay", the emailed code + Cancel renewal, and "removing the extension does not cancel" were accepted in round 1.

## Checks run
- FKGL 4.61 (768 words / 65 sentences), 0 em-dashes in terms.html and order.html, no we/us/our in `<main>`, every `href="#..."` resolves (billing, ending, licence, refunds; once each).
- technical-seo-audit PASS. gsc guard Healthy. schema parity: 0 errors, 1 pre-existing warning. extension-fixes + security-20 + trial-and-cmp: 46/47 (E20 is Windows-only). The registry JSON parses.
- e2e-seo-master was not re-run. Round 2 changed only copy inside existing elements, and round 1 ran it with only the known localhost:4173 failures.

No issues.
