# P0-25 exec notes

Lane: /home/claude/wt/L4. Not committed.

## Files changed (4, plus one test side effect)

- `server.js`: change 1 (results route replaced: 404 "This result link is incomplete" unless the slug has grade-x and a real score (0-100, a multiple of 12.5 rounded); complete links show "N of 8 checks passed"; ?ads/?dns/?fp bars, badgeColor, "Verified"/"audited" copy removed; ?ref= passed to the CTA only if it matches `^[A-Za-z0-9_-]{1,32}$`), change 2 (share-card.svg: no default score 100 / blocked 8 / ref "verified"; label "ADBLOCK TEST LAB"; no-param card reads "Free adblock test: 8 checks" and "-/8"), change 3 (referral create `svgBadgeUrl` drops `score=100&blocked=8`).
- `website/tools/test-lab.html`: changes 4 (neutral slate "-" boxes before the test, aria-label "Not run yet"), 5 (boxes coloured emerald/amber only after results), 6 (share card img without params, new alt), 7a (hint copy), 7b (referral code made on Copy click, honest fallback without ?ref=, events and payload keys unchanged).
- `tests/e2e-seo-master/tier2-boundaries.test.mjs`: T2-25 updated as planned.
- `tests/e2e-tier5-adversarial.test.mjs`: 5A.3 updated as planned.
- `data/deepblock-blocked-sites.json`: rewritten by tests/local server. NOT part of the change. I could not discard it (the `git checkout -- data/` cleanup was refused by the permission system), so the reviewer must run `git -C /home/claude/wt/L4 checkout -- data/ && rm -rf /home/claude/wt/L4/extension/_metadata` before committing, as ROLES.md already says.

## Deviations from the plan

1. Change 7b: the plan removed the top-level `deviceSeed` variable, but the unchanged incoming-?ref= claim code still sends `deviceId: deviceSeed` to `/api/referral/redeem`. That would throw a ReferenceError on Claim and break the redeem flow (TR-141/TR-142). Fix: added a `getDeviceSeed()` helper inside the new block (same localStorage key and seed format), used it in `ensureRefCode()`, and changed the one claim line to `deviceId: getDeviceSeed(),`. No other claim code changed. The device ID is still only written on a Copy or Claim click.
2. Change 7 URL: kept `/test-lab?ref=` as planned. Verified the 301 keeps the query: `/test-lab?ref=u_abcd1234` -> `Location: /tools/test-lab?ref=u_abcd1234`.

## Test results

- `node --check server.js`: OK. Inline script of test-lab.html compiles (wrapped in async fn): OK. `node --check` on both edited test files: OK.
- Targeted HTTP checks (local server, port 3499), all as expected:
  - `/test-lab/results/{demo-slug,grade-a,score-100,grade-a-score-99}` -> 404, "This result link is incomplete", no "Grade A"/"100/100", `X-Robots-Tag: noindex, nofollow`.
  - `/test-lab/results/grade-b-score-75` -> 200, "6 of 8 checks passed", canonical `/tools/test-lab`, noindex header; no "verified"/"audited"; the only "grade" hit is the slug in og:url.
  - Forged `?ads=100&dns=3&fp=7` -> no "%" and no "Cookie Banner".
  - `?ref=u_abcd1234` -> CTA `/tools/test-lab?ref=u_abcd1234`; `?ref=<script>` -> CTA `/tools/test-lab`.
  - share-card.svg (no params) -> 200, "5 ACTIVE", "/tools/test-lab", "-/8"; no "100/100", "VERIFIED", "ref=verified". With `score=75&blocked=6&ref=u_abcd1234` -> "6 of 8 checks passed", "75/100", "?ref=u_abcd1234". `ram=420` -> "RAM RECLAIMED", "420 MB".
  - No `test-lab/results` in any sitemap. Grep for `score=100&amp;blocked=8|ref=verified|'verified'` in test-lab.html/server.js: only unrelated `statusFilter === 'verified'` at server.js ~8042.
  - No em-dashes in added lines.
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass; the 1 fail is E20 (Windows only, ignored).
- `node scripts/technical-seo-audit.mjs`: PASS.
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). All 4 failures are the `:4173` audit dashboard tests (T1-28, T2-32, T3-18, T4-09) failing with connection refused because that dashboard server is not running here; unrelated. T1-05, T2-13, T2-25, T3-07, T4-05 pass.
- `node --test --test-name-pattern="5A.3" tests/e2e-tier5-adversarial.test.mjs`: 1/1 pass.

## Iteration 1

Fixed review-1 issue 1 (false "Copied" label and Safari/iOS clipboard regression) in `website/tools/test-lab.html`:
- New `copyTextFrom(textPromise)` helper starts `navigator.clipboard.write([new ClipboardItem({'text/plain': Promise<Blob>})])` synchronously inside the click, so WebKit keeps the user gesture while the referral code is fetched. Falls back to `writeText` (after the promise) where ClipboardItem is missing or the write rejects.
- `copyBtn.onclick` / `copyEmbedBtn.onclick` are no longer `async`; no `await` happens before the clipboard call. The referral code is still only made on click (TR-154).
- "✓ Copied ..." label is set only when the write resolves. On failure: "Copy failed. Select the link below." (link shown in `referralStatusHint`, as before) and, for the badge, "Copy failed. Select the badge code below." with the Markdown snippet placed in `referralStatusHint`.
- `test_lab_referral_shared` and `test_lab_embed_badge_copied` still fire in both cases with the same keys (`code`, `score`).
- No em-dashes added.

Tests: executable inline scripts in test-lab.html compile 2/2 (the other script blocks are ld+json / speculationrules JSON or src-only); tier 2 31/32 (T2-25 passes; only T2-32 :4173 dashboard fails, unrelated, same as before); 5A.3 1/1. Test side effects in data/ and extension/_metadata discarded.
