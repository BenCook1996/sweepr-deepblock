# P0-25 review 2

Verdict: APPROVED (0 issues).

## Round-1 issue 1 (false "Copied" and Safari/iOS clipboard regression): FIXED

Read website/tools/test-lab.html (`copyTextFrom`, `copyBtn.onclick`, `copyEmbedBtn.onclick`):
- Both handlers are plain (non-async) functions. `ensureRefCode()` returns a promise without awaiting, and `copyTextFrom(textPromise)` is called synchronously in the same click task. Inside it, `new ClipboardItem({'text/plain': Promise<Blob>})` and `navigator.clipboard.write([item])` run before any await, so WebKit keeps the user gesture while the referral code is fetched. Where ClipboardItem is missing, or `write` rejects, it falls back to `writeText` after the promise; if no clipboard API exists it rejects.
- "✓ Copied your link (...)" / "✓ Copied the test link" / "✓ Copied badge (N of 8 checks)" are set only when the write resolves. On failure: "Copy failed. Select the link below." with the link in `#referralStatusHint` (which sits directly under the buttons), and "Copy failed. Select the badge code below." with the Markdown snippet in the hint.
- `ensureRefCode()` never rejects (both inner and outer catches return ''), so `Promise.all` always settles and the events fire in both cases: `test_lab_referral_shared` and `test_lab_embed_badge_copied`, keys `code`, `score` unchanged (TR-141). Code still made only on click; failure still shares `/test-lab` without `?ref=` (TR-154). `ref` param name kept (TR-142).
- Simulated `copyTextFrom` in node with mocked clipboard: write called synchronously while "in gesture" and the delayed text was written (ok=true); writeText-only rejecting clipboard gives ok=false; no clipboard gives ok=false. So the success label cannot appear on failure.
- No em-dashes in added lines (0).

## Tests re-run

- `node --check` server.js and both edited test files: OK. Executable inline scripts in test-lab.html compile 2/2.
- 5A.3: 1/1 pass. Tier 2: 31/32 (T2-25 passes; only T2-32 :4173 dashboard, connection refused, unrelated).
- extension-fixes + security-20 + trial-and-cmp: 45/46 (only E20, Windows only).
- technical-seo-audit: PASS.

Round-1 checks of server.js routes, share card, guardrails and facts still stand (no server.js change in iteration 1).

## Regrade notes

- ssr__test-lab-results F -> D: every point in the F rationale except the orphan route is fixed (no fabricated A/100, no URL-set bars, no "verified/audited", no claims about tests the lab never runs, plain "N of 8 checks passed"). Remaining: dark off-brand layout (Voice Fail), no site shell, URL-supplied score still unverifiable (no stored results), orphan route.
- tools__test-lab stays F (rigged checks 1 and 7, timing-based fails, choice overload remain; P1-24).
