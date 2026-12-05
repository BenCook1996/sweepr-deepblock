# D3 review 2 (reviewer, independent)

Verdict: **APPROVED**. Commit `faf545c` on branch `owner-decisions` (/home/claude/wt/DEC).

## Round-1 issue 1 (overrides not limited to allowed hosts): FIXED
- `server.js`: `httpsUrlOrNull` is unchanged. New `suiteHubOverride(value, host)` accepts an override only when `new URL(v).hostname` equals the host or ends with `'.' + host` (try/catch, null on error). VPN uses `sweeprvpn.com`, Cleaner uses `sweeprcleaner.com`; defaults are still the two hubs. The comment says "https on sweeprvpn.com / sweeprcleaner.com only".
- Look-alike hosts such as `sweeprvpn.com.evil.example` fail the suffix check. Userinfo tricks such as `https://sweeprvpn.com@evil.example` already fail the `httpsUrlOrNull` host regex. The hostname is lower-cased, so upper-case input still matches.
- The test file has a new case for `evil.example`, `sweeprvpn.com.evil.example` and swapped hubs. Each one falls back to the right hub, and `evil.example` never appears in the page.

## Tests (run by reviewer)
- `node --check server.js`: OK
- `node --test tests/d3-suite-downloads.test.mjs`: 19/19 pass
- `node --test tests/p1-4-no-second-subscription.test.mjs tests/p0-23-billing-session.test.mjs tests/p1-3-portal-billing.test.mjs`: 36/36 pass
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 46/47. The only failure is E20, which needs Windows and is expected to fail here.

## Approval steps
- Ran `git checkout -- data/` and `rm -rf extension/_metadata`. Committed only `server.js` and `tests/d3-suite-downloads.test.mjs`, with attribution.
- `P1-5/result.json`:
  - Removed the env-var owner step.
  - Kept the same-email sign-in and licence-email check and the Stripe test-mode plan check.
  - Added a post-deploy Suite purchase test on Windows, macOS, iPhone and Android.
  - Status stays partial. `ssr__checkout-success` regrade `to` = C, its current grade (set by P2-9).
  - Added commit faf545c.
- Ran `apply.py P1-5`.
