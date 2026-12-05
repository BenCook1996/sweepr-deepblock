# P0-21 exec notes

## Files changed (1)
- `extension/popup.js`: 1 contiguous block in `renderState` (old lines 565-735, from `const reviewMilestoneBanner = ...` up to but not including `const upd = state.extensionUpdateStatus;`) replaced verbatim with the plan section 3 block. Diff: 151 insertions, 147 deletions.
  - Four separate `chrome.storage.local.get` callbacks (review, A3, A4, A5) merged into one priority chooser: expired trial > A4 step-up / win-back > A3 milestone > review ask > A5 cross-sell. Only one banner set to `flex`; each earlier branch `return`s.
  - Savings copy removed ("Save 25%", "Save 45%", "50% Savings", "Bundle & Save", "Intro Month Ending", "Win-Back"), replaced with critic finals (AT6, AT7, AT8). A4 button now "See price"; A5 button "See the Suite".
  - A3 and review-ask copy moved verbatim (unchanged, per plan section 4).
  - `mState`/`countVerb` removal: confirmed no later use of either after the block.

## Deviations
None. The block was inserted programmatically from plan.md to avoid retyping.
Optional test 6 (vm harness) skipped, as the plan allows; tests 4-5 are the gate.

## Tests
1. `node --check extension/popup.js`: pass.
2. Old savings strings grep: 0 lines (pass).
3. TR-16 href parity: `HREFS_IDENTICAL 13` (pass). `git diff -U0` shows each of the 12 promo/store URLs once removed and once added, identical text.
4. Single-promo: per-key `get(['...'])` calls: 0 lines (pass). A4, A3, review each followed by `return;`; A5 last.
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`: 45 pass / 1 fail. The only fail is E20 (build-store-packages, Windows-only, known); baseline at HEAD gives the same 45/1. No data/ or extension/_metadata side effects left (git status shows only popup.js).

Not committed.
