# P1-13 review 3 (REVIEWER, lane L6)

Verdict: APPROVED.

## Round-2 issue: verified
1. Windows installer also ships the Chrome build: FIXED. The `identity` and `identity.email` row notes in website/download.html now read "Only in the Chrome Web Store version, my Windows installer and my ZIP download". `#permissionNote` and all 15 setup-page notes now read "The Chrome Web Store version, my Windows installer and my ZIP download also ask to see your email address." I counted 17 occurrences (1 download note + 15 setup notes + the test). There are 0 leftovers of "version and my ZIP" or "Some browsers also list your email" in website/ or tests/. The test expectations (STORE_NOTE_TEXT['chrome-only'] and the email-notes regex) match the new copy.

## Other checks
- No em-dashes in added lines. The sentence is short, plain English and in the first person.
- The kiwi page still says "Firefox may warn you". That line was already there before this action and is outside its scope.

## Tests I ran
- `node --check tests/download-permissions-table.test.mjs`: OK. `node --test tests/download-permissions-table.test.mjs`: 7/7 pass.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46. The only failure is E20 (Windows packaging), which ROLES says to ignore.
- `node scripts/technical-seo-audit.mjs`: PASS. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy, 0 conflicts, 0 broken.

No issues remain.
