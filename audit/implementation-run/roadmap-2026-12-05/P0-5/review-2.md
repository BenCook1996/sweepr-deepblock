# P0-5 review 2

Verdict: APPROVED (0 issues).

## Round-1 issues, verified in the files
1. Clarity (BLOCKING): fixed. privacy.html has a conditional "How you use a page (only if switched on)" row (never on order, checkout or login, matches server.js:2847 and the snippet's /order|login|checkout guard), a section 4 bullet, Microsoft in the US companies sentence, and Clarity in the section 7 legitimate-interests line. No masking claims. Conditional sentence also on the FAQ page, reddit, ai-info and /tools FAQ. Owner step recorded.
2. Sync copy (BLOCKING): fixed. Summary card discloses the last 2 lists copied to the user's own sync account when on; "Stays on your device only" adds the synced caveat; privacy row 7 and FAQ table row 4 add the v1.4.1 sentence; FAQ JSON-LD now says "while Sync Saved Tab Sessions is on. Version 1.4.1 turns it on during the trial and after you buy Pro". True for both shipped and new builds. Owner step recorded.
3. Missing flows (MAJOR): fixed. Purchases row covers the /api/lead capture on email blur; new Account sign-in and Referral codes rows; /tools FAQ mentions the share code tied to a random browser ID.
4. Google check and licence rows: fixed (OS and extension version; CRM with IP) on privacy and FAQ tables.
5. Ping timing: fixed (after each update, onboarding choices; 1A extension_installed wording; "such as" on reddit/ai-info).
6. GA retention cell: fixed with the suggested wording.
7. Generator drift: fixed in code. `aHtml` trusted field in scripts/build-interactive-tools.mjs; escaped path unchanged for other answers. tools/index.html has no FAQPage JSON-LD, so no schema/visible mismatch.
8. Test coverage: fixed. trial-and-cmp test 2 asserts sync empty after install and after a sync-off hibernate (1 discarded, 1 local session), then turns sync on via TOGGLE_SETTING; original sync/expiry assertions unchanged.

## Generator run side effects
`git status --porcelain` shows only the 19 tracked modified files, no untracked or ignored files (the 4 generated tool pages, including is-this-shop-a-scam, are gone). The only generated-file diffs are the intended copy changes in tools/index.html and tools/browser-ram-calculator.html (matching the generator source). No data/ or extension/_metadata changes.

## Tests re-run by me
node --check OK on background.js, popup.js, welcome.js, build-interactive-tools.mjs, both test files. Unit trio 46 tests, 45 pass, 1 fail (E20 Windows-only, baseline). technical-seo-audit PASS. GSC guard Healthy, 0 conflicts. Schema parity 0 errors / 13 warnings (baseline). JSON-LD parses on privacy, FAQ, tools, reddit, ai-info. 0 em-dashes added. No "zero", "Cookieless", "London" or retargeting text left on privacy or the FAQ page.

## Grades
- privacy F -> D: every cause in the F rationale (false cookieless/no-ID claims, compliance badge, no lawful basis/ICO/transfers/retention) is resolved; GA4 before consent (P0-6), the install-time Google check without a click and jargon remain, so not higher.
- faq__does-sweepr-deepblock-track-browsing-history F -> D: false absolutes, "zero ad pixels" framing and London claim gone, table added; thin content, FAQPage schema and the 7-CTA grid remain.
- home C, glossary D, reddit C, ai-info D, tools D, download D: unchanged, resolved labels listed.
