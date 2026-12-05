# D1 review 1: Pricing and legal

Reviewer: independent critic (did not write the plan or code). Worktree /home/claude/wt/DEC, HEAD 5014e00, 37 files uncommitted.

## Verdict: CHANGES REQUESTED (4 issues)

Most of the package is correct. Issues 1 and 2 make a renewal or failed-payment statement less accurate than the terms and code. Issue 3 adds tests. Issue 4 is the registry logging that the rules require.

## What I checked and found sound

- **Terms, clause by clause against the base (471d209) and the held-clauses file.** Nothing from the base was lost: the reverse-engineering limit, the 12-month cap, the accidental-renewal refund and the governing law are all still there. Each of the six held clauses is added in plain English and is fairer than the draft:
  - §5: Monthly only, 30 days' notice, and no new price on a month already paid.
  - §6 "Me": notice before Pro stops, and a refund for the unused part.
  - §7: a closed list of reasons, notice before suspension (or straight after for fraud or an attack), and an appeal. It does not suggest the process is automatic.
  - §9: the statutory wording, and no "as is" disclaimer.
  - §10: 30 days' notice, a change never applies before the next renewal, and a legal-requirement exception.
  - §3: express consent that fits the 14-day refund.

  The address "87 Upper Brighton Road, BN14 9HZ, United Kingdom" appears exactly, in §1 and §11. Sections run 1 to 11 with no gaps. The added text has 0 em-dashes. FKGL (main): terms 4.83, refund 4.86, pricing 3.41.
- **Security.** `billing_home` goes through the same `resolveOtpSessionAccount` gate. That gate reads only the session cookie and requires `amr === 'otp'`, and the 401 comes before any Stripe call. Body key, lookup and email are never read. The customer is found the same way as before: stored id, then stored subscription, then the licence-key `subscriptions/search` with an email cross-check. It never does a bare `/v1/customers` email search. `flow_data` is left out only for `billing_home`. The new tests prove the portal-home parameters and that a key-only request gets 401.
- **Locked-In, "Prices may change" and competitor prices.** I ran greps across website, server.js, extension and scripts. They found 0 "Locked-In" or price-lock hits and 0 "Prices may change" hits. A scan of every currency figure on the site found no competitor price; all figures are our own GBP, AUD, CAD, NZD and EUR prices or their derived savings.
- **Refund button claim.** "The button shows for orders less than 14 days old" matches `refundEligible`: the latest paid invoice, within `PORTAL_REFUND_WINDOW_SEC`.
- **Consent bar.** Only the copy changed. The storage key, the gtag consent calls, the GPC early return, the reset handler and the Yes/No buttons are unchanged, so the two buttons still have equal weight. Both tools are named in en, de, fr and es, and the translations are accurate ("messen", "mesurer", "medir", plus the plural "sie", "les" and "los"). The Clarity snippet really is gated on `sweepr_consent==='granted'`, and on GPC when HONOR_GPC is on, so the bar copy and the GPC reset message are true.
- **Tests I ran myself.**
  - `node --check` on server.js and nav.js: OK.
  - p0-23, p1-3 and p1-1 suites: 28/28.
  - extension-fixes, security-20-pentest and trial-and-cmp: 46/47 (E20 is Windows-only).
  - technical-seo-audit: PASS.
  - schema-pricing-parity: 0 errors (1 warning that was already there).
  - redirect guard --strict: Healthy.
  - e2e tier 2: only the known :4173 dashboard failure.

  After the runs I discarded data/ and extension/_metadata.

## Issues

1. **The renewal card drops the 6-month plan (7 files).** The replacement "Yearly plans renew at the same price. Cancel in 1 click." is narrower than terms §3, /pricing ("Yearly and 6-month plans renew at the same price.") and refund §3. Files: `website/index.html`, `website/vs/pie-adblock.html`, `website/vs/adguard-extension.html`, `website/vs/windscribe-robert-adblock.html`, `website/vs/brave-shields.html`, `website/vs/adblock-plus.html`, `website/vs/ghostery-privacy-ad-blocker.html`.
   Replace with: `Yearly and 6-month plans renew at the same price. Cancel in 1 click.` (7 replacements). The nav and video snippet "flat yearly pricing" is a topic label for the Total Adblock comparison, so leave it.

2. **The failed-payment sequence does not match the code once Stripe's retries run past day 7.** The code (`PAYMENT_GRACE_MS` = 7 days, P1-1) stops Pro at day 7. Owner step 1 asks for a retry window of at least 1 week, and Stripe's default is longer. So a customer can be on day 8 to 14 with Pro already off and the plan not yet cancelled. Two parts of the current copy are wrong for that customer:
   - "If a later try works, Pro carries on" suggests Pro never stopped.
   - "If the last try fails, your plan is cancelled and Pro stops" says Pro stops at the last try.

   Change all three places so they are true for any retry window of 7 days or more:
   - **Terms §3 bullet:** `<strong>If a payment fails:</strong> Pro keeps working for 7 days after a renewal payment fails, and the payment is tried again a few times. To fix it, sign in at <a ...>/login</a> with the code I email you and click <strong>Update card</strong>. If a later try works, Pro carries on, or turns back on if the 7 days have passed. If the last try fails, your plan is cancelled.`
   - **refund.html Failed Payment bullet:** make the same change. The last sentence becomes "If a later try works, Pro carries on, or turns back on if the 7 days have passed. If the last try fails, your plan is cancelled."
   - **pricing.html "What happens if a payment fails?":** `Pro keeps working for 7 days and the payment is tried again a few times. Sign in at <a ...>/login</a> and click Update card to fix it. If a later try works, Pro turns back on. If the last try fails, your plan is cancelled.`

   Also make D1 owner step 1 (in exec.md and, later, the P1-1 ownerStep) say: "retry window of at least 7 days (so Pro's 7-day grace always ends before the plan is cancelled)".

3. **The D1 refusal test covers a key-only request with no session, but not the other two P0-23 refusal cases.** In `tests/p0-23-billing-session.test.mjs`, extend `D1: billing_home with a licence key only is refused` to cover them:
   - a POST of `{ flow: 'billing_home', lookup: ACTIVE_EMAIL, email: ACTIVE_EMAIL, key: ACTIVE_KEY }` with no cookie, expecting 401 `email_code_required`;
   - a key-minted session cookie (from `/api/verify-otp` with `code: ACTIVE_KEY`, asserting `amr` is undefined) posting `{ flow: 'billing_home' }`, expecting 401.

   Both cases must make no new Stripe call. This proves that body fields are ignored and that only `amr: 'otp'` works for the new flow.

4. **Registry logging for the held-route meta changes is missing.** The `protected-registry.json` `howToUse` rule says a change to a meta description or schema must be logged in `audit/content-ux-audit/tribunal.md` (Challenger / Defender / Judge). D1 changed meta, og and twitter descriptions plus the JSON-LD WebPage description on `website/en-au|en-ca|en-ie|en-nz/index.html`, and the meta, og and twitter descriptions on `website/faq/is-sweepr-deepblock-free.html`. None of these pages has an SEO baseline in the registry; all are pruneGateHeldRoutes and noindex. Do both of the following:
   - Append `## TR-162 — CL-P1-5 / CL-notes-SOT (en-au, en-ca, en-ie, en-nz, faq__is-sweepr-deepblock-free) — **Approve**` to tribunal.md, in the same format as the other entries.
     - **Proposed:** the exact old and new description strings, one line per pattern.
     - **Challenger:** "flat ... pricing" covered Monthly, which can change price under terms §5 (owner decision 1/2, 5 Dec 2026).
     - **Defender:** held, noindex routes with no ranking at stake; keep the slug, title, h1, canonical, robots and noindex.
     - **Judge:** Approve. The wording now matches terms §3 and §5, and these routes are not in the sitemap.
     - **Guardrails:** title, h1 and noindex unchanged; JSON-LD stays valid.
   - Add a `changelog` entry to `protected-registry.json`: `{"id":"CL-D1-2026-12-05","source":"D1 owner decisions 1-6 (TR-162)","summary":"Held-route descriptions (en-au/ca/ie/nz meta/og/twitter/JSON-LD, faq/is-sweepr-deepblock-free meta/og/twitter): 'flat' pricing scoped to the yearly renewal; renewal_transparency arm copy and order.html subheadline drop 'Locked-In' (overrides TR-85 hold)."}`.

   Do not add seo baselines for held routes.

## Notes (not blocking)

- Terms §7 bullet 1 ("shared with other people beyond your own 5 devices") is narrower than §2 ("you must not ... share ... your key"). That favours the customer and matches DECISIONS ("sharing beyond 5 devices"), so a narrower reading is safe. Listed for the owner's optional legal read.
- `renewal_transparency` ctaLabel "Start Risk-Free Pro" was left on purpose: the plan keeps ctaLabel, and the text is only served in API JSON.
- The `/privacy#site-analytics` item (the target of the bar's "How I use them" link) names Clarity, but the Clarity details sit in later rows. It is acceptable as it stands; a one-line pointer could be added later.
- The META-DIFF entries on benchmarks, privacy, refund and some vs pages against registry baselines were already there before D1 (D1 did not change those meta tags).
