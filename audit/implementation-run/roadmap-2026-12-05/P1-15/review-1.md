# P1-15 review 1

Verdict: APPROVED (0 blocking issues).

Checked
1. Finding fixed on all 16 targets (15 guides + hub): old CTA card and 3-card Next Steps grid gone; one closing section per page (aria-labelledby="nextStepHeading" kept) with 1 install button + 1 /pricing text link. Leftover grep ("Compare Pro Plans", "Run 8/8 Adblock", "Keep renewals flat", ">Next Steps</h2>") hits only the two protected winners, which are excluded by design and show no diff.
2. Copy: every new h2 equals an aiTells final, every paragraph starts with the page's closing-paragraph final; the appended "Cancel in 1 click from your account." is the closing sentence of every page's approved card-3 final. Hub paragraph = setup-AT9 + setup-AT10 finals. No em-dashes, no new facts, prices match BRIEF (£1.99 / £4.99 / £29.99 / £89.99).
3. Install anchors are copies of each page's step-1 anchor (same href/target/rel/text); no new funnel params; event names untouched.
4. TR-48: hub Suite anchor moved byte-identical below the browser list, before FAQ, once in file, out of <header>. TR-51 correctly deferred to P2-4 (no JSON-LD edited).
5. Loss check for the 481 removed lines: every removed line (aggregated across the diff) belongs to the old CTA card, the old Next Steps grid or the moved Suite button. HEAD-vs-working comparison on all 18 setup files: JSON-LD blocks identical, all non-JSON-LD <script> blocks identical (P1-14 inline copy-link script intact), FAQ/Question counts, <title>, <h1>, canonical, hreflang, glueStatusCard, related block unchanged. Only diffs: h2 count -1 (two h2s merged into one) and /tools/test-lab -1 (test-lab card dropped; 3-5 links remain per page).
6. Earlier lanes survived: P1-12 install steps (list-decimal counts unchanged, step-1 anchors intact), P1-13 permission notes and /download#permissions links (counts unchanged), P1-14 mobile copy-link bar (desktopOnlyStickyCss, body.desktop-only, copyInstallLinkHint, desktop-only-copy/fallback counts unchanged, script identical).
7. Markup: <main> tag balance clean on all 16 files.

Tests (run by reviewer)
- technical-seo-audit: PASS. schema-pricing-parity: 0 errors, 13 warnings (none on /setup).
- e2e tiers 1-4: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skip). The 4 failures are :4173 dashboard tests (ERR_CONNECTION_REFUSED), identical to the executor's baseline; T1-11, T3-14, T4-10 (nextStepHeading) pass.
- No JS files changed (node --check not applicable).

Non-blocking notes
- The 6-month plan (£19.99) no longer appears in the closing block; it is still on /pricing and in JSON-LD (P2-4 will rework the Offer).
- Owner step: TR-48 14-day select_item before/after comparison.
