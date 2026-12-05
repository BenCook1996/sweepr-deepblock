# D3 exec: Suite download links that match the visitor's device

Worktree `/home/claude/wt/DEC` (branch `owner-decisions`, HEAD 4ac99d3, after D2/D4/D1). Tree was clean at start. Not committed.

Owner decision 7 (DECISIONS.md) overrides the earlier P1-5 rule "links show only when env is set": the hubs are now built-in defaults.

## Files changed (2)
- `server.js` (+56 / -13), 3 edits, located by quoted text (lines had shifted after D1/D4):
  1. P1-5 URL constants (now ~line 3714): comment updated; `httpsUrlOrNull` byte-identical; `SUITE_VPN_URL` / `SUITE_CLEANER_URL` default to `https://sweeprvpn.com/download` / `https://sweeprcleaner.com/download`; new `SUITE_APP_OS_DOWNLOADS` map (9 URLs, exactly the DECISIONS.md list).
  2. `renderCheckoutSuccessPage` Suite block: `suiteLinks` removed; buttons "Download Sweepr VPN" / "Download Sweepr Cleaner" with `data-suite-app`, hub hrefs (no-JS fallback); new line "Setting up another device? See every download for Sweepr VPN and Sweepr Cleaner." (hub links, never rewritten); inline `<script id="suiteDownloadPicker">` that maps OS (nav.js `detectedOs` order, without bot regex) to the per-OS URL. Copy exactly as in plan.md 4b.
  3. Test hook at end of file: `module.exports.renderCheckoutSuccessPage = renderCheckoutSuccessPage;` (plan 4c, the export-property option was used, not the temp-copy alternative).
- `tests/d3-suite-downloads.test.mjs` (new, 18 tests).

No other file touched. No utm params added (plan section 3). CSP unchanged (already allows inline script).

## Deviations from plan
- None in code. Test file uses `spawnSync` instead of `spawn` (same isolation: child process, temp `DATA_DIR` deleted in `after()`, `NODE_ENV=test`, `DISABLE_CMO_AUTOPILOT=1`, `DISABLE_CMO_SCHEDULER=true`). The child gets `SUITE_*_DOWNLOAD_URL=''` by default so a developer's shell env cannot skew the hub assertions.
- Test renders use `billing = null` (receipt fallback path); the byte-identity script below covers the billing path.
- The plan's leftover grep (`Get Sweepr\|...`) has one hit: server.js `Get Sweepr DeepBlock` (~line 4177), an unrelated existing CTA, not a Suite label. "Get Sweepr VPN"/"Get Sweepr Cleaner" are gone.

## Byte-identity check (GA4 purchase block, P0-22, P1-5, P2-9)
Throwaway baseline: `git worktree add /tmp/base-D3 HEAD` (4ac99d3) with the same test-hook line appended to its server.js; removed afterwards with `git worktree remove --force` (no git stash used). Both copies rendered in child processes (temp DATA_DIR) with fixed inputs, valid licence key `SWEEPR-DB-A1B2-C3D4-E5F6` so the P0-22 key slot is rendered:
1. monthly + key + paidInvoice 199 GBP + billing month (renewal 499, 1799107200): **byte-identical**
2. annual, no key: **byte-identical**
3. six_month + key: **byte-identical**
4. suite_annual + key + paidInvoice 8999 + billing year: everything before `<body` **byte-identical** (GA4 consent, config, /metrics/js loader, purchase event, localStorage clean-up, auto-activate). Cutting the Suite region (`<div class="bg-emerald-50` to end of block: `</div>` in baseline, `</script>` in new) from both, the rest is **byte-identical**. Inside the region the h2 and the "Your Suite includes ... same email (a@b.com)." sentence are unchanged; only the button row, the hub line and the script were added.

## Tests
- `node --check server.js`: OK
- `node --test tests/d3-suite-downloads.test.mjs`: **18/18 pass** (9 OS cases: Windows Chrome, Windows Edge, macOS Safari, iPhone, iPadOS desktop UA, Android Chrome, Linux Firefox, ChromeOS, empty UA; plus no-JS fallback, env override, invalid overrides x3 values, non-Suite plans x3, old labels gone, GA4 head guard, OS-map host/https check (9 URLs)).
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 47 tests, 46 pass, 1 fail = E20 (Windows-only, expected). (Plan expected 46/45; the suite has one more test since P2-9, still only E20 fails.)
- `node --test tests/p1-4-no-second-subscription.test.mjs tests/p0-23-billing-session.test.mjs tests/p1-3-portal-billing.test.mjs`: **36/36 pass** (server.js spawned; export hook changes nothing).
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (+1 skip). The 4 failures are T1-28, T2-32, T3-18, T4-09, all the `:4173` audit dashboard ("fetch failed", no local dashboard server). Baseline worktree gives the **identical** 4 failures. T2-20 passes in both.
- Cleanup done: `git checkout -- data/`, `rm -rf extension/_metadata`; `git status` shows only `M server.js` and `?? tests/d3-suite-downloads.test.mjs`.

## For the reviewer / owner (from plan section 7)
- P1-5 owner step 2 (set SUITE_*_DOWNLOAD_URL on Railway) is no longer needed; reviewer updates `impl/P1-5/result.json` and runs `apply.py P1-5`. OWNER-STEPS.md env-var lines are removed in D6.
- Remaining owner checks: confirm Suite buyers sign in to VPN/Cleaner with the same email (VPN hub mentions QR activation); after deploy, test a Suite purchase on Windows, macOS, iPhone and Android.

## Iteration 1 (review-1 issue 1: overrides not limited to allowed hosts)
- `server.js`: new helper `suiteHubOverride(value, host)` right after `httpsUrlOrNull` (which is unchanged, byte-identical). It returns `httpsUrlOrNull(value)` only when `new URL(v).hostname` is exactly `host` or ends with `'.' + host`, else null (try/catch, so a bad URL is null too). `SUITE_VPN_URL` uses host `sweeprvpn.com`, `SUITE_CLEANER_URL` uses `sweeprcleaner.com`; defaults unchanged. Comment now says "https on sweeprvpn.com / sweeprcleaner.com only".
- `tests/d3-suite-downloads.test.mjs`: header comment updated the same way; new test "overrides on other hosts fall back to the default hubs": `https://evil.example/download` and `https://sweeprvpn.com.evil.example/download` (both apps) fall back to their hubs and `evil.example` never appears; the VPN hub used as the Cleaner override (and the Cleaner hub as the VPN override) falls back to the right hub, including both "every download" links. The existing valid-override test (`.../download/all`) still passes.
- Tests: `node --check server.js` OK; d3 suite **19/19**; p1-4/p0-23/p1-3 **36/36**; extension/security/trial 47 tests, 46 pass, only E20 (Windows-only) fails, as before.
- Cleanup: `git checkout -- data/`, `rm -rf extension/_metadata`; `git status`: only `M server.js`, `?? tests/d3-suite-downloads.test.mjs`. Not committed; no git stash used.
