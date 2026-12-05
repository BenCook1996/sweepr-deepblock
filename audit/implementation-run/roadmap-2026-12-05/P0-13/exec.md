# P0-13 exec notes

Lane: `/home/claude/wt/L5`. Not committed.

## Files changed (9 files, 11 insertions, 10 deletions)
1. `website/de/index.html` (1 line): `Kostenlos installieren &rarr;` -> `7 Tage kostenlos testen &rarr;`
2. `website/fr/index.html` (1 line): `Installer gratuitement &rarr;` -> `Essai gratuit de 7 jours &rarr;`
3. `website/es/index.html` (1 line): `Instalar gratis &rarr;` -> `Prueba gratis 7 días &rarr;` (literal UTF-8 `í`)
4. `scripts/build-localized-eu-hubs.mjs` (3 lines): the three matching `ctaInstall` strings. Other two `ctaInstall` entries untouched; generator not run.
5. `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html` (1 line, protected winner): `Install Free Extension` -> `Start 7-Day Free Trial`. Nothing else on the page touched.
6. `website/solutions/index.html` (1 line): closing CTA paragraph replaced with critic final solutions-AT15 verbatim.
7. `website/guides/index.html` (1 line): closing CTA paragraph replaced with plan 2.7 text (no "under 30 seconds").
8. `website/privacy.html` (1 line): "Installing the extension and starting the trial needs no account, email, or card."
9. `notes.md` (1 row appended to section 5 table, TR-45 annotation, `PENDING` date).

All hrefs unchanged. `£` written literally (files are UTF-8; none previously had a literal `£`, but the files are UTF-8 with `<meta charset>` and other non-ASCII characters, so this is safe).

## Deviations from plan
None.

## Observation for reviewer (not changed, outside plan)
The leftover grep also hits `scripts/build-category-hubs.mjs:282` (`Download Free Extension &rarr;`). That generator writes `website/{vs,solutions,setup,guides}/index.html` only with `--force` (it preserves existing files otherwise), and the live hub files no longer contain that string, so it is a stale template, not live copy. Fixing it would be a sensible follow-up so a forced rebuild does not bring the label back; left untouched because the plan did not list it.

## Tests
- `node --check scripts/build-localized-eu-hubs.mjs`: PASS.
- Leftover grep: only `1337x...:76` and `fandom...:295` (expected, conflict logged) plus the stale generator line above.
- Positive greps: each new label appears once in its file; `href="/download?install=1"` counts unchanged (de 3, fr 3, es 3, geeksforgeeks 3, solutions 4, guides 4, privacy 2); `ctaInstall:` count still 5.
- Em-dash check on added lines: 0.
- `node scripts/technical-seo-audit.mjs`: PASS (exit 0), output identical to clean-tree baseline.
- `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings, identical to baseline (new £1.99/£4.99/£29.99 text did not add warnings).
- `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45/46 pass; only failure is E20 (Windows-only packaging, ignored per ROLES).
- Optional e2e tier run: skipped (not required by plan; no nav/template/server change).
- Test side effects reverted (`git checkout -- data/`, `extension/_metadata` removed).
