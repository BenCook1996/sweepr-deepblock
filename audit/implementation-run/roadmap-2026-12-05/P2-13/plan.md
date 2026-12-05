# P2-13 plan: Settle held FAQ duplicates at the gate review

Lane: L2 (`/home/claude/wt/L2`). Targets: `website/faq/14-day-refund-policy.html`, `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html`.
Expected end status: **blocked** (time-gated owner step). TR-19 is binding: "Make the decision at the gate review (~24 Dec), not before." Today is 5 Dec 2026, so the 301s must NOT go live in this action. This plan does every part that can be done now:
1. Build the default gate change in a throwaway worktree, test it fully (server 301s, guards, e2e), and save it as a ready-to-apply patch inside the repo.
2. Fix the owner's gate checklist, which today tells them to submit "the 12 Wave 1 /faq/* pages" to the sitemap. That contradicts TR-19's default (leave both duplicates out). The checklist gets an explicit TR-19 decision step that points at the patch.

No live route, page, sitemap or server behaviour changes in the lane commit.

## 1. Goal and the findings it closes (once the owner applies the patch at the gate)

Action fix: "At the gate review apply the default 301s in the server redirect map and remove both URLs from the held set."

Findings this prepares to close:
- `faq__14-day-refund-policy` (grade C): summary "Accurate but thinner than /refund, which it duplicates; either enrich it with the renewal and key rules or fold it into /refund at the gate." technicalSeo "Thin page: about 95 to 140 words of unique answer inside a shared 7-button template; competes with an existing indexed page on the same intent". Page action P2 "Decide merge into /refund at gate".
- `faq__sweepr-deepblock-vs-ublock-origin-lite` (grade D): gradeRationale "It also duplicates the protected /vs/ublock-origin-lite page." deleteList "Whole page at gate review: 301 to /vs/ublock-origin-lite (duplicate intent)." Same "Thin page" technicalSeo issue. Page action P1 "Fold into /vs/ublock-origin-lite at gate" ("Add 301 in server.js redirect map").
- Registry conflict TR-19 (CL-P0-3): "Drop /faq/14-day-refund-policy from the held set instead of launching it | Remove this route from the held /faq/* launch set".

None of these is resolved by the lane commit itself (the pages stay live-held until the gate).

## 2. Guardrails to honour

- TR-19 (binding, quoted): "Make the decision at the gate review (~24 Dec), not before. Default: leave both URLs out of the gate sitemap submission and 301 /faq/14-day-refund-policy -> /refund and /faq/sweepr-deepblock-vs-ublock-origin-lite -> /vs/ublock-origin-lite. Never 410. Override the default only if GSC/PAA data at the gate shows a query neither target page answers."
- ROLES hard rule 3: do not add anything to sitemap.xml or IndexNow; do not remove noindex from held routes (/faq/*).
- ROLES hard rule 1: do not invent GSC/PAA data. The override check is the owner's.
- Protected winners: /refund and /vs/ublock-origin-lite are the redirect targets. Do NOT touch their files, slug, `<title>`, `<h1>` or copy.
- HARD RULE: never `git stash`. Use the throwaway worktree below.
- House style (rule 4) for all new prose: plain UK English, no em-dashes, no hype.

Explicitly NOT to change (in the lane or the patch):
- `website/sitemap.xml`, IndexNow anything, robots meta of any held page.
- `website/refund.html`, `website/vs/ublock-origin-lite.html`.
- `scripts/lib/m1-decisions.mjs` (authoritative M1 counts "63 CONSOLIDATE_301" are used by ~10 scripts; the guard only checks that its entries exist in server.js, not the reverse, so the two new server.js entries do not need mirroring there).
- `tests/e2e-seo-master/lib/master-harness.mjs` (its KEPT/EXPLICIT mirrors contain no /faq routes).
- The other 10 FAQ pages and their FAQ-level fixes (FAQPage removal TR-23, copy fixes P0/P1 on these pages): other actions.

## 3. Exact changes

### Part A: lane worktree edits (these get committed)

A1. `OPERATOR_CHECKLIST.md` (repo root) AND `audit/implementation-run/OPERATOR_CHECKLIST.md` (identical copy; make the same edit in both, then `diff -q` them: must be identical).

Locate the Gate 1 bullet by content:
```
  - Once Gate 0 clears (`>= 85%` indexation & verified `410` recrawl), add `/ai-info`, `/deals`, `/reddit`, `/releases`, `/videos` + 5 Watch Pages, and `/faq` + the 12 Wave 1 `/faq/*` pages to `website/sitemap.xml` and submit via IndexNow.
```
Replace `the 12 Wave 1 `/faq/*` pages` with `the 10 Wave 1 `/faq/*` pages left after the `P2-13` decision below` (rest of the line unchanged).

Then insert this new checklist item directly after that bullet (before the line starting `- [ ] **Record 5+ Human Walkthrough Videos`):
```
- [ ] **Decide the 2 duplicate FAQ pages at the gate review (`P2-13`, tribunal `TR-19`):**
  - Default: keep `/faq/14-day-refund-policy` and `/faq/sweepr-deepblock-vs-ublock-origin-lite` out of the gate sitemap and IndexNow, and 301 them to `/refund` and `/vs/ublock-origin-lite`. Never 410.
  - Keep a page only if GSC or People Also Ask data at the gate shows a real query that neither `/refund` nor `/vs/ublock-origin-lite` answers. Write the query and its numbers in `notes.md` if you keep one.
  - To apply the default: `git apply --3way audit/implementation-run/gate-P2-13-faq-duplicates.patch`, then run `node scripts/faq-next-steps.mjs --check` and `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
  - If the patch does not apply cleanly, make the same 5 edits by hand: (1) add `['/faq/14-day-refund-policy', '/refund']` and `['/faq/sweepr-deepblock-vs-ublock-origin-lite', '/vs/ublock-origin-lite']` to `EXPLICIT_CONSOLIDATION_REDIRECTS` in `server.js`; (2) remove both paths from `KEPT_HTML_ROUTES` in `server.js`; (3) delete both pages from `website/faq/`; (4) delete their 2 entries from `CONFIG` in `scripts/faq-next-steps.mjs`; (5) remove their 2 cards and any of their questions left in the `FAQPage` JSON-LD from `website/faq/index.html`.
  - Check after deploy: both old URLs return `301` with the right `Location`, and `/refund` and `/vs/ublock-origin-lite` return `200`.
```
(No em-dashes. Keep the file's existing em-dashes elsewhere untouched.)

A2. New file `audit/implementation-run/gate-P2-13-faq-duplicates.patch`: the output of Part B (copied in, not hand-written). Also copy it to `CACHE/impl/P2-13/gate-P2-13-faq-duplicates.patch`.

That is all for the lane: 2 edited files + 1 new file. No `.js`, `.html` or `.xml` change in the lane.

### Part B: build and test the gate patch in a throwaway worktree

```
git -C /home/claude/wt/L2 worktree add --detach /tmp/gate-P2-13 HEAD
```
Make these edits in `/tmp/gate-P2-13` only (do the Part A edits in the lane, not here, so the patch never touches the checklist files).

B1. `server.js`, map `EXPLICIT_CONSOLIDATION_REDIRECTS`. Current last entry:
```
  ['/tools/is-my-adblocker-working', '/tools/test-lab']
]);
```
New:
```
  ['/tools/is-my-adblocker-working', '/tools/test-lab'],
  // P2-13 / TR-19 gate default: fold the 2 held FAQ duplicates into their stronger pages (301, never 410)
  ['/faq/14-day-refund-policy', '/refund'],
  ['/faq/sweepr-deepblock-vs-ublock-origin-lite', '/vs/ublock-origin-lite']
]);
```
(The comment must contain no `[` or `]`: the guard parses this block with a regex.)

B2. `server.js`, set `KEPT_HTML_ROUTES`: delete exactly these 2 lines (the held-set entries):
```
  '/faq/14-day-refund-policy',
  '/faq/sweepr-deepblock-vs-ublock-origin-lite',
```
Leave the other 10 `/faq/*` lines and `/faq` in place.

B3. Delete `website/faq/14-day-refund-policy.html` and `website/faq/sweepr-deepblock-vs-ublock-origin-lite.html` (`git rm` in the throwaway worktree). Reason: the early canonical normalizer in server.js (block starting `// Single-pass canonical URL & consolidation normalizer`) calls `resolveConsolidationRedirect(canon)` for every GET before static serving, so the explicit map 301s even with no file on disk, and keeping the file would only leave an unreachable copy for `scripts/faq-next-steps.mjs` and the FAQ tests to maintain. Git history keeps the content if the owner overrides. VERIFY this with the curl checks in B7; if a deleted file stops the 301 (404 or 410 instead), restore both files, keep B1/B2/B4/B5, and record the deviation.

B4. `scripts/faq-next-steps.mjs`: delete the whole `'sweepr-deepblock-vs-ublock-origin-lite': { ... },` entry (6 lines, starts `  'sweepr-deepblock-vs-ublock-origin-lite': {`, ends `  },`) and the whole `'14-day-refund-policy': { ... },` entry (starts `  '14-day-refund-policy': {`, `supportIntent: true`, ends `  },` before `};`). Keep `LINKS.vsUbol` and `LINK_ORDER` (still used by default links). In the header comment, change `// Support-intent answers (cancel, refund: TR-18)` to `// Support-intent answers (cancel: TR-18)`. Without B4 the script throws on the missing files.

B5. `website/faq/index.html`:
- Delete the 4-line card `<a href="/faq/14-day-refund-policy" ...>` through its `</a>` (h2 "How Does the 14-Day Refund Policy Work?").
- Delete the 4-line card `<a href="/faq/sweepr-deepblock-vs-ublock-origin-lite" ...>` through its `</a>` (h2 "Sweepr DeepBlock vs uBlock Origin Lite: Which Should I Pick?").
- In the JSON-LD on the `<script type="application/ld+json">` line, remove the two `Question` objects in the `FAQPage` `mainEntity` whose `name` is "How Does the 14-Day Refund Policy Work?" and "Sweepr DeepBlock vs uBlock Origin Lite: Which Should I Pick?". Do it with a small node script (parse, filter by name, `JSON.stringify` compact) and confirm with `git diff` that ONLY those two objects (and their separating commas) disappeared and the rest of the line is byte-identical. If another action has already removed the FAQPage node (TR-23), there is nothing to do here.
- Keep the footer links `href="/vs/ublock-origin-lite"` and `href="/refund"` (they keep a path from the hub to both targets).

B6. Produce the patch:
```
git -C /tmp/gate-P2-13 add -A
git -C /tmp/gate-P2-13 diff --cached --full-index HEAD > /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P2-13/gate-P2-13-faq-duplicates.patch
```
Exclude any `data/` changes from the patch (run `git -C /tmp/gate-P2-13 checkout -- data/` before `add -A` if tests touched data, or build the patch before running the tests that write data). The patch must touch exactly 5 paths: `server.js`, `scripts/faq-next-steps.mjs`, `website/faq/index.html`, and the 2 deleted pages. Copy it to `/home/claude/wt/L2/audit/implementation-run/gate-P2-13-faq-duplicates.patch` (Part A2).

Then prove it applies to the lane: `git -C /home/claude/wt/L2 apply --check audit/implementation-run/gate-P2-13-faq-duplicates.patch` must pass (do NOT apply it to the lane).

B7. Tests (in `/tmp/gate-P2-13`, after the edits):
- `node --check server.js && node --check scripts/faq-next-steps.mjs`
- `node scripts/faq-next-steps.mjs --check` (expect "all 10 FAQ answers up to date")
- `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` (expect pass; the 2 new explicit 301s must not show as loops, chains or missing targets)
- `node scripts/technical-seo-audit.mjs` (no new issue vs the lane baseline; in particular no broken internal link and no `staged_route_in_sitemap_pre_gate`)
- Server smoke test: `PORT=3913 node server.js &` (wait for listen), then `curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n'` on:
  - `/faq/14-day-refund-policy` -> `301` to `/refund`
  - `/faq/sweepr-deepblock-vs-ublock-origin-lite` -> `301` to `/vs/ublock-origin-lite`
  - `/faq/14-day-refund-policy/`, `/faq/14-day-refund-policy.html`, `/FAQ/14-Day-Refund-Policy`, `/faq/14-day-refund-policy?ref=x` -> each a single 301 straight to `/refund` (query kept is fine), never 404/410, no second hop
  - `/refund`, `/vs/ublock-origin-lite`, `/faq`, `/faq/how-to-cancel-sweepr-deepblock` -> `200`
  - `curl -s localhost:3913/faq | grep -c 'faq/14-day-refund-policy\|faq/sweepr-deepblock-vs-ublock-origin-lite'` -> `0`
  Kill the server afterwards.
- `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (slow). Compare with a baseline run of the same command in the lane at HEAD (run the baseline FIRST in the lane before Part A edits or in a second throwaway worktree `git -C /home/claude/wt/L2 worktree add --detach /tmp/base-P2-13 HEAD`). Required: no test that passes on baseline fails with the patch. In particular T1-18 (FAQ count 10..20 and BOFU ratio per FAQ file) must still pass with 10 files.
- Then remove the worktrees: `git -C /home/claude/wt/L2 worktree remove --force /tmp/gate-P2-13` (and `/tmp/base-P2-13` if made).

B8. Lane regression (after Part A): `git -C /home/claude/wt/L2 status --short` shows only the 2 checklist files and the new patch file (plus any data/ churn from tests, which the reviewer discards). `grep -c "—" ` is not required on the checklist, but the inserted block must contain no em-dash: check with `git -C /home/claude/wt/L2 diff OPERATOR_CHECKLIST.md | grep '^+' | grep -c '—'` -> `0`.

## 4. Owner steps (remaining after this action)

At the gate review (~24 Dec 2026, once Gate 0 clears):
1. Check GSC queries and People Also Ask for refund and uBlock Origin Lite questions. Keep a FAQ page only if a real query is answered by neither `/refund` nor `/vs/ublock-origin-lite` (TR-19 override); record the evidence in `notes.md`.
2. Otherwise (default): `git apply --3way audit/implementation-run/gate-P2-13-faq-duplicates.patch`, run `node scripts/faq-next-steps.mjs --check` and `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`, commit, deploy.
3. Submit only the 10 remaining Wave 1 FAQ pages (plus `/faq`) in the gate sitemap / IndexNow.
4. After deploy, confirm both old URLs return 301 to their targets.

Merge note: other lanes edit `website/faq/index.html` (P2-12 changed the hub uBOL card text and its FAQPage answer; TR-23 removes FAQPage JSON-LD). After those merge, the patch may not apply cleanly to the hub; `--3way` or the hand-edit list in the checklist covers that.

## 5. Pages likely to change grade

None now. The lane commit changes no page. Regrades: none; `resolved`: none (the duplicates are still live-held until the owner applies the patch at the gate). After the gate, the two FAQ pages would leave the audit set (redirected) rather than change grade, and the `faq` hub loses two cards: not enough on its own to move its letter.
