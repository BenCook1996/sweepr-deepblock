# P1-28 review 1

Verdict: APPROVED

Scope: `git -C /home/claude/wt/L6 diff` (1 file, `website/releases.html`), plan.md, exec.md.

## Fact checks (re-done independently)
- Dates: `winget-manifests/s/SWEEPR/Deepblock/<ver>/SWEEPR.Deepblock.installer.yaml` `ReleaseDate`: 1.4.1 2026-12-03, 1.4.0 2026-12-01, 1.3.1 2026-11-24, 1.3.0 2026-11-19, 1.2.9 2026-11-15. All four `<time>` values and the schema `dateModified` (2026-12-03) match. None come from zip or file mtimes (TR-106 build-date ban honoured).
- Rule counts: read the manifest `rule_resources` and each ruleset length in every `dist/sweepr-deepblock-v*-{chrome-webstore,firefox-amo,opera-addons}.zip` (read-only script in /tmp). 1.2.7/1.2.8 245; 1.2.9/1.3.0 253 (1 set); 1.3.1/1.3.2 283 = 264 + 1 + 18 (3 sets); 1.4.0/1.4.1 36,019 = 20,000 + 12,000 + 4,000 + 1 + 18 (5 sets). Every number on the page matches, in all three store packages.
- OTA versions: `rules/dynamic_delta.json` `version` in the packages: 1.4.0 1.1.37622, 1.4.1 1.1.44640. Matches the AT6 line. `extension/rules/dynamic_delta.json` holds 100 dynamic rules, so "up to 100 over-the-air rules" stands.
- "EasyPrivacy trackers": `scripts/compile-dnr-rulesets.mjs` builds `easyprivacy_trackers.json` from easylist.to `easyprivacy.txt`. True.
- Copy finals: AT1, AT3, AT5 used exactly. AT6 used with the true "(1.4.0 had v1.1.37622)" added. AT8 first line extended with the true before count.

## Dropped v1.2.9 line: agree with the executor
`/releases` has `robots: index, follow`, so it is an indexable record for `tests/e2e-seo/tier2-boundaries.test.mjs` F5.B5 (`/\bv?1\.2\.\d+\b/i`) and the `stale_v12_version` check in `scripts/technical-seo-audit.mjs`. Adding "v1.2.9" would break both, and changing a test guard is outside this action. Dropping it loses no claim: the page never listed 1.2.9, so no version heading is left undated, and the "v1.3.1 and earlier" heading still holds. The v1.2.9 date and 245 -> 253 diff are kept in exec.md as an owner decision. Correct call.

## Tests (run by reviewer)
- Plan tests 1-7: pass (0 adult-network names, 0 "Just Updated", 4 `<time>` as expected after the drop, JSON-LD parses with new name and dateModified, FKGL 5.81 (baseline 6.57), 0 em-dashes, Safari line and SVO lede each 1, 0 sitemap hits).
- HTML tag balance check: no errors. No JS changed (no `node --check` needed).
- `node scripts/technical-seo-audit.mjs`: PASS, 0 errors; only releases finding is the pre-existing orphan_page.
- F5.B5: 1/1 pass.
- `tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`: T1 27/28, T2 31/32, T3 17/18, T4 13/15 (1 skipped). All 4 failures are the :4173 dashboard tests (ERR_CONNECTION_REFUSED / fetch failed, no dashboard server here). Same as exec.md.
- Guardrails: slug, canonical, robots meta unchanged; not in sitemap; no IndexNow change. Not a protected winner. Analytics untouched.

## Non-blocking notes (no change needed for approval)
1. The v1.3.0 bullet "253 built-in rules in 1 set." gives no before -> after. "Built-in rules unchanged at 253." would match the 1.4.1 style without naming v1.2.x. Optional polish.
2. The source note says the date is "the day its Windows installer went out, from its winget listing". The repo holds the manifests, but nothing in it proves they were merged into winget-pkgs. Covered by the owner date check.
3. `handover/handover.md` lists the v1.4.1 browser-store uploads as a Gate 0 owner task, so the store date for 1.4.1 may be later than 3 Dec. The source note already says a store can lag; owner should confirm.
4. Still open on this page (other actions): AT2 lede, AT4/AT7/AT9, Test Lab bullet, duplicate byline, 172/181 browser-list repeat, timeline layout, 20px tap targets, store links, v1.3.2 status.

Grade: keep D (conservative). Three of the four rationale faults are fixed, but pillar A still has the swappable lede, website launches listed as releases, and the duplicate byline.
