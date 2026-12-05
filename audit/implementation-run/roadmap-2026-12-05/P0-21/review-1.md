# P0-21 review 1

Verdict: APPROVED

Checked
- Diff: extension/popup.js only, one block in renderState (151+/147-). Matches plan section 3 exactly.
- Finding fixed: "Save 25%", "Save 45%", "50% Savings", "Bundle & Save", "Intro Month Ending", "Win-Back" gone from extension/ (grep 0). Four separate storage reads merged into one priority chooser; only one banner can be set to flex.
- Copy: A4 step-up = AT7 final, D30/D60/D90 = AT6 final, A5 = AT8 final, buttons "See price" / "See the Suite" as in finals. VPN-trigger A5 line is the second sentence of the AT8 final (canon: Suite = Pro + Sweepr VPN + Sweepr Cleaner, yearly). No invented prices; currency-neutral comparisons are true (3.33 and 2.50 a month vs 4.99).
- TR-16: href parity script prints HREFS_IDENTICAL 13; plan/winback/utm values byte-identical and wired to the same branches.
- TR-15: paywall variant subtitle, variant ids, background.js and server.js untouched.
- Storage keys and dismissal windows (7/7/bool/14 days) and eligibility thresholds unchanged.
- node --check extension/popup.js: OK. node --test extension-fixes + security-20-pentest + trial-and-cmp: 45 pass / 1 fail (E20, Windows-only, same as baseline).
- Throwaway vm harness (/tmp, not committed) with the four banner ids: step-up beats review and A5; A4 dismissed -> review; review dismissed -> A5; D30/D60/D90/default copy correct; free user at 2,000 -> A3 only; expired trial -> no banner. Exactly one or zero banners in every case.

Notes (not blocking, out of scope for this action)
1. The 2 em-dashes and emoji in the added lines are the A3 milestone copy moved verbatim (AT5/AT9 belong to other actions, per plan section 4).
2. "Save 45%" Suite claims remain on the website (index.html, pricing.html, order.html, deals.html) and server.js:4799. Target of this action is popup.js only; flag for the website pricing actions.
3. Existing test harness has no banner ids, so no committed test covers the priority chooser.
4. Owner: rebuild store packages (Safari Resources copy, dist/, zip) and submit the extension update.
