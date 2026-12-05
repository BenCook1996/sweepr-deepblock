# P1-21 review 1

Verdict: CHANGES REQUESTED (4 issues). The core work is sound. These problems are in the privacy promise and in the defence-in-depth sanitiser.

## What I checked and found OK

- TR-143: `ticketPayload` keys are still exactly `project_id,email,name,subject,message,category,os`. The new fields reach the CRM only as the "--- Sent with this message ---" block at the end of `message`. The extension's direct CRM fallback (`crmFallbackPayload`) keeps the same keys. Test 1 asserts the key set. Field names `email/subject/message/name/category` are unchanged.
- Every new field goes through `cleanSupportContextValue` on the server: `browser`, `os`, `extension_version`, `plan_state` and `site_access`. Top-level `os` is now cleaned too. The sanitiser keeps each value to one line, caps it at 80 chars and strips `<>"'`. The total `message` stays at 4000 chars or less, and the block cannot be pushed out.
- No legitimate client code path reads a licence key. The website only checks `localStorage` for whether a key exists and sends the fixed string "Licence key saved in this browser (key not sent)". The extension reads only `plan`, `subscriptionStatus`, `trialExpiresAt` and `proActive`, plus `chrome.permissions.contains` and the manifest version. `plan` values are things like `trial_7d` and `annual`.
- Show-before-send: both forms render the exact values into a read-only `<dl>` inside a `<details>` beside the button. They render with `textContent`, so there is no XSS. The summary line lists every category. The extension re-collects the values at click time, so what it sends matches what it showed.
- Error mapping: all 5 codes `/api/support` can return are mapped, and raw `err.message` (for example "Failed to fetch") is never shown. `queued` shows "Message saved.". The live regions (`role="status" aria-live="polite"`) are fine.
- Tests (run by me): `node --check` passes on server.js, welcome.js and the new test. The support.html inline scripts parse (2). p1-21: 5/5. p1-3: 12/12. extension-fixes, security-20 and trial-and-cmp: 45/46, and the 1 failure is E20 (Windows-only, ignored). Technical SEO audit: PASS. No em-dashes in added lines. No data/ side effects.
- Not counted against this action: the Safari `Shared (Extension)/Resources` copies are synced by `scripts/build-store-packages.mjs`, so they are not edited by hand.

## Issues

1. **Privacy page promise is untrue as written** (`website/privacy.html` Support item). The page says "They never send your licence key or the pages you visit." But the extension's own "License Key Activation" topic (`extension/welcome.js` `SUPPORT_TOPIC_CONFIG`) has the placeholder `'Include your checkout email or SWEEPR-DB-... license key...'`, which asks people to paste the key into the message. The "Ad Blocking Report" and "General Question" placeholders also ask for the site. Fix both parts:
   (a) Change the Activation placeholder to something like `'Add your checkout email. Please do not paste your licence key.'`. This also fixes the US spelling.
   (b) Reword the privacy sentence so it is about the added details only and true whatever the user types. For example: "These added details never include your licence key or the pages you visit. Only what you type in your message is sent with them."
   Add a static assertion to test 5 that the `SWEEPR-DB-... license key` placeholder is gone.

2. **The server's key redaction can be bypassed by separator variants, and pairing tokens are not covered** (`server.js` `cleanSupportContextValue`, mirrored in `welcome.js`). Redaction runs BEFORE unsafe characters are stripped, so the stripping step can turn a variant into a near-key. I checked with the exact function:
   - `"SWEEPR–DB-AB12-CD34-EF56"` gives `"SWEEPR DB-AB12-CD34-EF56"`
   - `"SWEEPR DB AB12 CD34 EF56"` passes through unchanged
   - `"ptk_abcdef0123456789"` (a pairing token, which is also a credential) passes through unchanged

   Legitimate clients never send these, but the stated aim is that the server cleans whatever arrives.
   Fix: strip unsafe characters first, then redact with a separator-tolerant pattern, for example `/SWEEPR[\s_-]*[A-Z0-9]{2,8}(?:[\s_-]*[A-Z0-9]{4}){3}/gi`. Also redact `/ptk_[A-Za-z0-9_-]{6,}/gi` to `[key removed]`. Keep the welcome.js copy identical, and add these 3 inputs to test 3.

3. **Privacy page detail and date** (`website/privacy.html`).
   (a) The extension sentence ("The form in the extension also sends the extension version, your plan and whether site access is on") does not say that the extension also sends browser, version and OS. It also hides that "plan" includes the trial end date. On the other side, the reader could think the extension sends "whether a key is saved". State each form's list plainly. For example: "The form on this site sends your browser and version, your operating system, and whether a key is saved in this browser. The form in the extension sends your browser and version, your operating system, the extension version, your plan and trial end date, and whether site access is on."
   (b) The policy text changed, but "Last updated: 3 December 2026" did not. Bump it to the commit date (5 December 2026).

4. **Minor: label mismatch on the website list** (`website/support.html`). The `<dl>` row is labelled "Plan", but its value is "Licence key saved in this browser (key not sent)", and the summary calls it "whether a key is saved here". Label the row "Licence key" so the visible list matches the summary and the privacy page. The value and the `plan_state` field can stay as they are (the CRM block will still read "Plan: Licence key saved ...", which is fine for the owner).
