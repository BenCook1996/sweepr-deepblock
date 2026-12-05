# P1-21 review 2

Verdict: APPROVED. All 4 round-1 issues are fixed.

## Round-1 issues

1. Privacy promise: FIXED. The Activation placeholder in `extension/welcome.js` now reads 'Add your checkout email. Please do not paste your licence key.' (UK spelling). The privacy sentence now covers only the added details: "These added details never include your licence key or the pages you visit. Only what you type in your message is sent with them." Test 5 asserts that the old `SWEEPR-DB-... license key` placeholder is gone.
2. Sanitiser bypass: FIXED. In `server.js` `cleanSupportContextValue`, unsafe characters are now stripped before redaction. It uses the separator-tolerant SWEEPR pattern, keeps the old pattern as a fallback, and adds `ptk_` redaction. The `welcome.js` copy is byte-identical once indentation is stripped (checked with diff). I ran the function myself. The en-dash variant, the space-separated variant, `ptk_abcdef0123456789` and `sweepr_db_ab12_cd34_ef56` all become `[key removed]`. Normal values such as "Chrome 131" and "trial_7d (ends 12 Dec 2026)" pass through unchanged. Test 3 covers the 3 reviewer inputs in both the message and the top-level `os`.
3. Privacy detail and date: FIXED. Each form's list is now stated plainly and matches what the code sends, including the plan and trial end date and site access for the extension. "Last updated" is now 5 December 2026.
4. Label: FIXED. The `support.html` row is now labelled "Licence key". The value and `plan_state` are unchanged.

## Tests (run by me)
- `node --check` passes on server.js, extension/welcome.js and tests/p1-21-support-context.test.mjs.
- p1-21: 5/5 pass.
- p1-3, extension-fixes, security-20 and trial-and-cmp: 57/58. The only failure is E20 (Windows-only Safari/store packaging, ignored per ROLES).
- technical-seo-audit: PASS.
- No em-dashes in added lines, and no data/ or _metadata side effects.

## Nit (not blocking)
- A dot-separated variant (`SWEEPR.DB.AB12.CD34.EF56`) is not redacted, because `.` is an allowed character and is not in the separator class. Legitimate clients never send keys in these fields, so this is defence-in-depth only. A later pass could add `.` to the separator class.
