# D2 Privacy & content: exec notes (EXECUTOR, 5 Dec 2026)

Worktree /home/claude/wt/DEC (branch owner-decisions). Not committed. Owner decisions 8, 9, 11, 12 (DECISIONS.md, 5 Dec 2026) override earlier holds where they conflict (e.g. earlier "Clarity only while switched on" conditional wording, P1-26 'Verified' decision left to owner, P0-28 source owner step).

## Files changed (git diff --stat: 8 files, 18+/17-)
- website/privacy.html (5 lines): 1a intro sentence about Clarity removed; 1b GA4 row "Event-level data in Google Analytics: 14 months."; 1c Clarity row unconditional (cells 3/4 unchanged, no Clarity retention invented); 1d section 4 li; 1e section 7 lawful basis.
- scripts/lib/fact-sheet.cjs (1): "Microsoft Clarity once you press Yes on the analytics bar."
- website/ai-info.html (5): 4x description "Fact sheet for Sweepr DeepBlock v1.4.1: rule counts, prices, browser support and what data leaves your browser." (meta, og, twitter, JSON-LD WebPage) + <main> rebuilt by `node scripts/build-ai-info.mjs` (only the Clarity sentence changed). dateModified/UPDATED stay 2026-12-05 (real edit date).
- website/reddit.html (1), website/tools/index.html (1), scripts/build-interactive-tools.mjs (2: a + aHtml): Clarity sentence -> "If you press Yes on the analytics bar, Microsoft Clarity also records how you scroll and click on ...". build-interactive-tools.mjs NOT run; generator and HTML strings confirmed identical by grep.
- website/setup/arc-browser-windows-mac.html (2): hero TechCrunch link (4a, exactly as plan); install step 4 (4b, DEVIATION below).
- tests/fact-sheet.test.mjs (+1): assert ai-info.html has no "Verified".

## Deviation from plan
- 4b: plan said change step 4 "Export your Arc data before 15 December 2026" to 22 December. Per orchestrator instruction, checked what the 15 Dec date means: Unite.ai (https://unite.ai/the-browser-company-will-sunset-arc-and-shift-focus-to-dia, WebFetch 5 Dec 2026) says "December 15, 2026 is the last day members can request a copy of personal data or ask the company to delete it." So 15 Dec is a real, reported deadline for account-data copy/deletion requests, not for Arc stopping. Kept 15 Dec and reworded step 4 to say exactly that, with the source linked:
  `<li>Ask The Browser Company for a copy of your Arc account data before 15 December 2026, the last day for those requests (<a href="https://unite.ai/the-browser-company-will-sunset-arc-and-shift-focus-to-dia" ...>Unite.ai</a>). Then follow the ...`
  Consequently the plan grep `grep -n "15 December" website/setup/arc-browser-windows-mac.html` intentionally returns this one line. P0-28 statusNote's earlier claim that the 15 Dec cut-off was removed is superseded: it is now sourced and correctly described. Local export of tabs/Spaces stays covered by line ~219 ("Export pinned tabs and Spaces before then" = 22 Dec).
- TechCrunch URL re-verified via search results 5 Dec 2026 (planner WebFetch also verified it); linked in the hero.

## Tests
- node --check fact-sheet.cjs, build-interactive-tools.mjs: OK
- node scripts/build-ai-info.mjs --check: matches FACT_SHEET (rc 0)
- node --test tests/fact-sheet.test.mjs: 6 pass, 0 fail
- technical-seo-audit.mjs: PASS (rc 0; lists a pre-existing robots.txt note for /sweepr-vpn-concepts, not D2)
- schema-pricing-parity-audit.mjs: 0 errors, 1 pre-existing warning (/pricing £89.97, D1 area)
- JSON-LD parse: ai-info, privacy, arc page each 1 block OK
- Greps: no "Verified" in ai-info.html; no "switched on|2 or 14|I will put the exact period" in privacy; no "switch on Microsoft Clarity|Clarity when I switch" outside website/faq/; TechCrunch URL count 1; "14 months" present in privacy (GA4 row); 0 em-dashes on added lines.
- No data/ or untracked side effects.

## Leftovers / handoffs
- D6: website/faq/does-sweepr-deepblock-track-browsing-history.html:155 still has "If I switch on Microsoft Clarity..." (FAQ reserved for D4).
- Arc page: pre-existing em-dashes at ~214 and "SWEEPR Deepblock" schema casing, outside D2 decisions.
- Owner: set CLARITY_PROJECT_ID in production; confirm GA4 data retention = 14 months; deploy before ~24 Dec.
