# Owner decisions — 5 Dec 2026 (Ben Cook)

Worktree: /home/claude/wt/DEC (branch `owner-decisions`, from roadmap-impl c08c6f0).
Same role protocol as ROLES.md (PLANNER → EXECUTOR → REVIEWER → ITERATOR), same hard rules (no git stash, no push/deploy, discard data/ + extension/_metadata before commit, commit attribution, never fabricate). These decisions are the owner's and OVERRIDE earlier tribunal holds where they conflict (record this in exec.md). Work packages run one at a time in the same worktree. Notes go in `.audit-cache/impl/<PKG>/` (plan.md, exec.md, review-N.md).

On approval the REVIEWER also updates the `result.json` of every underlying roadmap action the package completes (status → "done" where nothing is left for the owner, otherwise keep "partial" with the remaining ownerStep only), then runs `python3 .audit-cache/impl/apply.py <ID>` for each.

## Owner answers (verbatim intent)
1. P0-31 Price Lock → REMOVE "Locked-In" rate claims (do not add a price-lock clause).
2. P1-31 held clauses → REWORD them (fair, plain English, no more than the code/service does) and ADD them to the live terms. Postal address: 87 Upper Brighton Road, BN14 9HZ, United Kingdom.
3. P0-2 → drop "Prices may change with notice" unless legally required; everything must be factually true.
4. P1-19 → show NO competitor price.
5. P1-1 → when all retries fail, the subscription is CANCELLED.
6. P0-23 / P1-3 → the Stripe portal shows invoice history and customer details; refund requests allowed from the portal.
7. P1-5 → Suite VPN/Cleaner download buttons must detect the customer's device/OS and point at the right download (see D3).
8. P0-5 Microsoft Clarity → KEEP.
9. P0-5 GA4 retention → 14 MONTHS.
10. P0-6 GPC → orchestrator decision: follow TR-26 — count for 14 days, then turn HONOR_GPC on (owner step stays).
11. P1-26 → DROP "Verified" from /ai-info meta/og/twitter/schema descriptions.
12. P0-28 Arc date → source found: TechCrunch, 22 Oct 2026, "Arc browser sunsets December 22 as The Browser Company doubles down on Dia" https://techcrunch.com/2026/10/22/arc-browser-sunsets-december-22-as-the-browser-company-doubles-down-on-dia/ (corroborated by 9to5Mac, The Register, Android Authority). Link it beside the first body date. Re-verify the URL with WebFetch; if it fails, remove the date instead.
13. P2-8 → do NOT shrink the 6-month plan (drop the TR-94 owner step).
14. P2-13 → REDIRECT the 2 duplicate FAQ pages now (apply the prepared gate patch).
15. Protected pages → APPROVED: fix leftover "Verified", "Free Extension", "8/8", "SWEEPR Deepblock" wording and remove decorative pills on 1337x, Fandom, GeeksforGeeks, Investing-TradingView, Thorium, Brave-macOS.

## Work packages
- **D1 Pricing & legal** (1, 2, 3, 4, 5, 6 copy): remove every "Locked-In"/price-lock claim site-wide (order.html static + A/B JS subheadline, pricing, anywhere else) — owner decision overrides the TR-85 hold on that subheadline; make sure every renewal statement still matches terms §3. Reword the clauses in audit/implementation-run/terms-new-clauses-for-owner.md and add them to terms.html (price changes on Monthly with advance email notice and the right to cancel; ending Pro with pro-rata refund; key suspension only for abuse/fraud/sharing beyond 5 devices with notice and appeal; changes to terms with notice; consumer-rights liability wording; immediate-supply consent consistent with the 14-day refund). Add the postal address in §1/§9. Confirm "Prices may change with notice" is gone everywhere (UK law doesn't require that line on checkout; the terms clause covers Monthly changes). Update refund/FAQ/terms copy so failed payments say: after the retry period the subscription is cancelled (consistent with P1-1 grace logic), and portal copy may mention invoices and refund requests. Confirm no competitor price remains anywhere (P1-19). Update terms dates/changelog.
- **D2 Privacy & content** (8, 9, 11, 12): privacy page — Clarity row stated as in use (not conditional), owner still sets CLARITY_PROJECT_ID; GA4 retention "14 months" exact. /ai-info — drop "Verified" in meta/og/twitter/JSON-LD descriptions and fact-sheet source (keep build --check passing). Arc setup page — add the TechCrunch source link (verified) next to the first body date, or remove the date if unverifiable.
- **D3 Suite download links** (7): on /checkout/success Suite block, show "Download Sweepr VPN" and "Download Sweepr Cleaner" buttons whose hrefs are picked by a small inline script from the visitor's OS (same detection approach as nav.js), with no-JS fallback to the hub pages. Verified targets (5 Dec 2026, from the live sites):
  - VPN hub https://sweeprvpn.com/download ; Windows https://sweeprvpn.com/download/SWEEPRVPN.exe ; macOS https://sweeprvpn.com/download/SWEEPRVPN.dmg ; Android https://play.google.com/store/apps/details?id=com.sweepr.vpn ; iOS/iPadOS https://sweeprvpn.com/download/SWEEPRVPN.mobileconfig ; Linux → hub (several package formats).
  - Cleaner hub https://sweeprcleaner.com/download ; Windows ?platform=windows ; macOS ?platform=mac ; Linux ?platform=linux ; Android https://play.google.com/store/apps/details?id=com.sweepr.app ; iOS ?platform=ios.
  Keep SUITE_VPN_DOWNLOAD_URL / SUITE_CLEANER_DOWNLOAD_URL as optional hub overrides (default to the hubs above). Add utm params only if the existing site convention does. Tests for each OS branch.
- **D4 FAQ redirects** (14): apply audit/implementation-run/gate-P2-13-faq-duplicates.patch (`git apply --3way`), resolve against current tree, run faq-next-steps --check and the strict redirect guard; update OPERATOR_CHECKLIST to say it was applied.
- **D5 Protected pages** (15): on the 6 protected winners, remove/reword leftover "Verified" captions/h2s (P0-10), "Free Extension"/"Install Free Extension" labels (P0-13), "8/8"/"Run 8/8 Adblock Test Lab" copy and cards (P0-8), 1337x:141 Test Lab line (P1-24), iOS/Safari in 1337x JSON-LD operatingSystem (P0-12), investing meta/og/twitter/JSON-LD "AI slop" description (P0-7), "SWEEPR Deepblock" body/meta casing (P1-18), decorative pills (P2-2), the 1337x 360px overflow (P1-22). Keep each page's slug, <title>, <h1> and primary keyword unchanged (ranking protection) — except brand casing is allowed in meta/og/JSON-LD; leave <title>/<h1> text byte-identical. Update protected-registry.json baselines for any changed meta and log each as a registry change. Owner decisions supersede TR-58/TR-118/TR-119/TR-120/TR-122/TR-127/128/131/133 holds for these items.
- **D6 Records** (10, 13 + all): after D1–D5, update OWNER-STEPS.md (remove decided items, keep only real remaining steps), notes.md decision rows, and rebuild the report (counts, statusNotes, ownerSteps).

## Reviewer note (added after D2)
When updating an existing action's result.json, set every regrade `to` to the page's CURRENT grade (or a deliberate new grade), never the old value: apply.py replays regrades in completedAt order, so stale targets would undo later grade changes. Check the grade distribution before/after apply.py.
