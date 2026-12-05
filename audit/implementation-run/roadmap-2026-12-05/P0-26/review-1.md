# P0-26 review round 1

Verdict: APPROVED

Checked
- Diff: 5 files, 10 lines, matches plan.md exactly; no deviations.
- Finding fixed on every target: thorium, brave-macos, arc and the RAM Tamer FAQ (meta/og/twitter, body, FAQPage JSON-LD, Key Facts) no longer claim form/typed-text protection. Extra hit in the RAM guide FAQ now says unsaved forms are not protected.
- Code facts verified in extension/background.js: skip list is active, pinned, audible, neverSnoozeSites (Keep Site Awake label in popup.js); AUTO_RAM_IDLE_MS = 10 min; manifest shortcut Alt+Shift+Z / MacCtrl+Shift+Z.
- AT3 critic final used verbatim on the FAQ page; Arc uses AT6 final plus the action's save-your-form warning.
- Protected winners (thorium, brave-macos): one sentence trimmed each; no title/h1/canonical/og:url change (TR-109, TR-114).
- Repo-wide grep for form-dirty / without losing form text / typed forms outside audit files and .agents: 0 hits.
- JSON-LD parses on all 5 files; <li> balance unchanged; 0 em-dashes added; no Oxford comma in new copy.
- Tests: technical-seo-audit PASS; schema-pricing-parity 0 errors (13 pre-existing warnings); gsc guard --strict Healthy: true. No data/ side effects.

Non-blocking notes
1. FAQ "to sleep idle tabs now": the shortcut actually sleeps every background tab not on the skip list, not only idle ones. Critic-approved final, not false in a harmful way; leave for a later copy pass.
2. Arc bullet omits Keep Site Awake from the skip list; incomplete but not false.
3. Expected merge conflict with lane L6 on arc-browser-windows-mac.html line 189 (see plan.md for resolution).
