# P0-13 review 1: APPROVED

Verdict: APPROVED (commit b86f533, status partial).

Checked
- Diff matches plan 2.1-2.9 exactly; 9 files, hrefs (/download?install=1) unchanged everywhere (TR-45). notes.md annotation row added with PENDING date.
- Protected winner geeksforgeeks: only the CTA label changed to "Start 7-Day Free Trial" (TR-131). Fandom :295 and 1337x :76 untouched; conflict logged in conflict-CL-notes-winners.md as the action guardrail requires.
- Canonical facts: £1.99 / £4.99 / £29.99, 5 devices, no card, 1-click cancel, day-8 gating all match BRIEF. "8-point" matches tools/test-lab.html ("Live 8-Point Adblock Test"). Planner rightly dropped the unsourced "under 30 seconds".
- House style: no em-dashes added (0), brand "Sweepr DeepBlock" in new English copy, plain short sentences.
- No title/h1/meta/slug/schema/sitemap/noindex changes.
- Tests (run by reviewer): node --check build-localized-eu-hubs.mjs OK; technical-seo-audit PASS (exit 0); schema-pricing-parity 0 errors / 13 warnings (baseline); node --test 45/46 (only E20, Windows-only, ignored).
- Leftover grep: only fandom :295 and 1337x :76 (expected), plus download/pricing/faq/vs/thorium hits that already say 7-day trial or are out of scope.

Non-blocking notes (no change required)
1. scripts/build-category-hubs.mjs:282 still has "Download Free Extension &rarr;" with href /download. The generator only writes hubs with --force and is already far out of step with the live hubs (live hubs use /download?install=1 and different hero copy), so a forced rebuild would revert much more than this label. Worth a separate generator sync task.
2. privacy.html next bullet still says "Free installs never save your email or profile." Accurate in meaning (no account during trial), outside this action's fix text.
