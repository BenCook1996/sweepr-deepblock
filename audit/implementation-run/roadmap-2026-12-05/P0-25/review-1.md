# P0-25 review 1

Verdict: CHANGES REQUESTED (1 issue). Everything else is approved as is.

## What I checked

- Diff of server.js, website/tools/test-lab.html and the two test files against plan.md and TR-141 / TR-142 / TR-154.
- Re-ran: `node --check` on server.js and both test files (OK); every executable inline script in test-lab.html compiles (4/4); targeted curl on a local server (port 3499); `node --test` extension-fixes + security-20 + trial-and-cmp (45/46, only E20 Windows fails); technical-seo-audit PASS; tier 2 (31/32, only T2-32 :4173 dashboard, unrelated; T2-25 passes); 5A.3 1/1.
- Curl results: demo-slug, grade-a, score-100, grade-a-score-99 all 404 + `X-Robots-Tag: noindex, nofollow`, no "Grade A"/"100/100". grade-b-score-75 200 "6 of 8 checks passed", canonical /tools/test-lab. Forged `?ads=100` and `?ref=<script>` give no "%" and a clean `/tools/test-lab` CTA. No "verified"/"audited" anywhere on either page. Share card with no params reads "Free adblock test: 8 checks", "-/8", no VERIFIED, no ref=verified; `score=abc` falls back to the no-result card. `/test-lab?ref=u_abcd1234` 301 keeps the query.
- Facts: "Checks 1 and 7 need Sweepr DeepBlock" matches test-lab.html (check 1 "Ad script faked, Sweepr DeepBlock on", check 7 "Sweepr DeepBlock is active on this page") and the existing JSON-LD description.
- Guardrails: event names `test_lab_referral_shared` / `test_lab_embed_badge_copied` and keys `code`, `score` kept; param `ref` kept; incoming ?ref= claim card logic unchanged apart from the seed call; nothing added to sitemap/IndexNow; results pages stay noindex; title/h1 of /tools/test-lab untouched. No em-dashes in added lines.

## getDeviceSeed() deviation: ACCEPTED

The plan deleted the top-level `deviceSeed` but the unchanged claim handler still read it, which would have thrown a ReferenceError inside `claimBtn.onclick` and broken /api/referral/redeem (TR-141/TR-142). The executor's `getDeviceSeed()` is declared with `const` in the same `try` block, before the claim handler that uses it, keeps the same localStorage key (`sweepr_db_device_id`) and seed format, and is lazy (only on Copy / Claim click), which also fits TR-154. Correct and necessary.

## Issues

1. **"Copied" is shown even when the copy fails, and the copy now fails on Safari / iOS** (website/tools/test-lab.html, `copyBtn.onclick` and `copyEmbedBtn.onclick`). Both handlers now `await ensureRefCode()` (a network POST) before `navigator.clipboard.writeText(...)`. WebKit only allows clipboard writes inside the user-gesture task, so after an awaited fetch `writeText` rejects with NotAllowedError on Safari and every iOS browser. The `.catch(() => {})` swallows it and the button still says "✓ Copied your link" / "✓ Copied badge", so the visitor shares an empty clipboard. Before this diff the copy was synchronous, so this is a regression, and a false status message is the kind of thing this action is removing.
   Fix (keep TR-154: code still made on click, event still fires on failure):
   - Write via a promise-backed ClipboardItem where supported, so the gesture is used synchronously:
     `const textPromise = ensureRefCode().then(build);`
     `const copied = (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) ? navigator.clipboard.write([new ClipboardItem({ 'text/plain': textPromise.then((t) => new Blob([t], { type: 'text/plain' })) })]) : textPromise.then((t) => navigator.clipboard.writeText(t));`
     (call `navigator.clipboard.write` synchronously in the click handler, before any `await`).
   - Only set the "✓ Copied ..." label when the write resolves. On rejection set a plain label such as "Copy failed. Select the link below." and still show the link in `referralStatusHint` (for the embed button, put the Markdown snippet in the hint too) so it can be copied by hand.
   - Fire `test_lab_referral_shared` / `test_lab_embed_badge_copied` in both cases, with the same keys.
   - Re-run the inline-script compile check and T2-25 / 5A.3.
