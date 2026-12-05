# D2 Privacy & content: review 1 (REVIEWER, 5 Dec 2026)

Verdict: APPROVED. Commit 7df867f on owner-decisions (8 files, 18+/17-, only D2 files; no data/ or extension/_metadata side effects).

## Checks
- Diff matches plan sections 1a-1e, 2a-2c, 3, 3b and 4a. 4b deviation (keep 15 Dec, reworded as the account-data request deadline, Unite.ai linked) accepted: it is accurate and better than the plan's 15->22 change.
- Sources re-fetched 5 Dec 2026:
  - TechCrunch (22 Oct 2026, Aditya Mehta), "Arc browser sunsets December 22 as The Browser Company doubles down on Dia": "On December 22, Arc will stop working entirely on Mac and Windows." Supports the hero date. It does not mention 15 Dec (not cited for it).
  - Unite.ai, "The Browser Company Will Sunset Arc and Shift Focus to Dia" (22 Oct 2026): "December 15, 2026 is the last day members can request a copy of personal data related to an Arc account" (also the delete-request cut-off). Supports step 4 exactly ("copy of your Arc account data before 15 December 2026, the last day for those requests"). Local tabs/Spaces export stays covered by the 22 Dec caveat bullet; no contradiction.
- Clarity copy vs code (server.js:3331-3333, 3569-3587; P0-6): snippet is injected only when CLARITY_PROJECT_ID is valid, never on sensitive auth/checkout files or ios-app.html, and at runtime only loads if localStorage sweepr_consent === 'granted' (set by the Yes button in nav.js:237/277), path not /order|/login|/checkout, and (when HONOR_GPC) no GPC signal. Privacy row, section 4, section 7, fact sheet, reddit and tools copy ("only after you press Yes on the analytics bar; never on the order, checkout or login pages") match. Stating Clarity as in use is per owner decision 8; it only actually loads once the owner sets CLARITY_PROJECT_ID (owner step kept).
- GA4 row: "Event-level data in Google Analytics: 14 months." Exact per decision 9; owner must confirm the GA4 Admin setting.
- /ai-info: 0 "Verified" left; new description identical in meta/og/twitter/JSON-LD; title, h1, canonical, robots, dateModified untouched (TR-1). build-ai-info --check passes; HTML <main> and markdown share FACT_SHEET.
- Tests run by reviewer: node --check (fact-sheet.cjs, build-interactive-tools.mjs, fact-sheet.test.mjs) OK; build-ai-info --check rc 0; node --test tests/fact-sheet.test.mjs 6/6 pass; technical-seo-audit PASS; schema-pricing-parity 0 errors (1 pre-existing /pricing warning, D1 area); JSON-LD parses on all 5 changed pages; plan greps clean; 0 em-dashes on added lines.
- Leftover grep: only website/faq/does-sweepr-deepblock-track-browsing-history.html:155 still says "If I switch on Microsoft Clarity" (FAQ reserved for D4; handed to D6). solutions/* Clarity mentions are about third-party sites, out of scope.

## Non-blocking notes
1. D6: fix the FAQ line above after D4 commits.
2. Arc page still has em-dashes (~214) and "kill-switch" caveat wording and "SWEEPR Deepblock" schema casing; grade stays D.
3. Result records: completedAt moved to this review for P0-5, P1-26, P0-28, so each existing regrade "to" was set to the page's current grade to keep apply.py's chronological replay from reverting later regrades (ai-info stays C, videos__auto-reject-cookie-banners stays D).
