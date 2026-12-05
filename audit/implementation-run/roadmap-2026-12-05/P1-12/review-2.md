# P1-12 review round 2

Verdict: APPROVED.

## Round-1 issue 1 (Mac shortcut on Arc and Zen): fixed
- `extension/manifest.json` `commands.snooze-inactive-tabs.suggested_key`: `default` "Alt+Shift+Z", `mac` "MacCtrl+Shift+Z". MacCtrl is the Control key on a Mac, so "Control+Shift+Z on a Mac" is correct.
- `website/setup/arc-browser-windows-mac.html` step 3 now reads "Press `<code>Alt+Shift+Z</code>` (Control+Shift+Z on a Mac) to sleep background tabs now, ...".
- `website/setup/zen-browser-privacy-tabs.html` step 3 now reads "... or press `<code>Alt+Shift+Z</code>` (Control+Shift+Z on a Mac) to sleep tabs yourself."
- The wording is the same as Floorp step 3. `copy.json` has the same strings and still parses.
- The architecture and table copy still give only `Alt+Shift+Z`. Other actions own those sections, so that is out of scope here, as round 1 said.

## Re-checks
- The diff is still the same 15 `website/setup/*.html` files. The thorium, brave-macos and index pages are untouched (TR-46, TR-109, TR-114).
- `check.mjs`: 15/15 rows pass (h1 1, 0 heading skips, no `<details>`, card and verified ids present, Next Steps present, title/h1 unchanged). Em-dash counts never rise. Arc FKGL is 7.3 and Zen is 7.9.
- The one `+` line with an em-dash in the Arc/Zen diff is the Zen FAQ answer "Yes—especially ahead of Arc's...". It moved below the steps, but its text is unchanged, so this action adds no new em-dash.
- `technical-seo-audit`: PASS. `gsc-consolidation-redirect-guard --check --strict`: Healthy, 0 broken.
- `node --test` on extension-fixes, security-20-pentest and trial-and-cmp: 45 pass, 1 fail. The fail is E20, which needs Windows, as in round 1.
- This round changed only words inside an existing `<li>`, so I did not re-run the layout and e2e checks. Round 1 passed them.

## Note (does not block)
- `build_copy.py` still has the old Arc and Zen step 3 strings, without the Mac shortcut. `copy.json` is right. If anyone re-runs `build_copy.py` and then `apply_edits.py`, the fix would be lost. This is a cache-only helper and is not committed.
