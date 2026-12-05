# P0-26 plan: Remove false 'form-dirty' tab protection claims

LANE: /home/claude/wt/L5 (branch lane/L5). Planner only; no code edited.

## Goal and findings closed

The extension never checks for unsaved form input before it sleeps a tab. `hibernateInactiveTabs` in `extension/background.js` (re-located by content: `if (!tab.active && !tab.pinned && !tab.audible && !tab.discarded && tab.id)` plus the `neverSnoozeSites` check) skips only: the active tab, pinned tabs, audible tabs and Keep Site Awake sites (`neverSnoozeSites`, popup label "Keep Site Awake" in `extension/popup.js`). Idle timer is 10 min (`AUTO_RAM_IDLE_MS = 10 * 60 * 1000`). Shortcut is `Alt+Shift+Z`, Mac `MacCtrl+Shift+Z` (= Control+Shift+Z) in `extension/manifest.json` command `snooze-inactive-tabs`.

Findings closed:
- `faq__what-is-total-tab-and-ram-tamer` (F): contentIssues "Provide Helpful Microcopy at Friction Points" (Fail: 'sites with typed forms stay open' line 142, 'without losing form text' meta line 15); uxLaw "Error Prevention" (Fail, copy half: "until built, change the copy"); registryConflict TR-21 "drop 'without losing form text'"; aiTells AT3 (critic final used).
- `setup__thorium-chromium-browser` (F, protected winner): privacyPricing "False \"form-dirty\" sleep exemption: users could lose unsaved form input."; action "Remove \"form-dirty\" and \"guaranteed long-term MV2\" claims" (the 'guaranteed' half is already gone in this lane).
- `setup__brave-macos-apple-silicon` (F, protected winner): privacyPricing "Claims tabs with unsaved forms are protected from sleep; the code skips only active, pinned and audible tabs"; action "Remove the false \"form-dirty tabs\" protection claim".
- `setup__arc-browser-windows-mac` (D): privacyPricing "False \"form-dirty\" tab protection claim."; action "Remove \"seamlessly\" and \"form-dirty\"" (form-dirty half only; "seamlessly" is not this action); aiTells AT6 (critic final used).
- Extra (same false claim, found by site-wide sweep, not in the action's target list): `website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html` FAQ "Will Auto-Hibernate Idle Tabs close my pinned tabs, YouTube Music, or unsaved forms?" answers "No." The action fix says "Delete every sentence that says the Tab & RAM Tamer skips tabs with unsaved form input", so it is in scope. Page is not protected and not held.

Site-wide sweep done (python over website/**/*.html for `form-dirty|typed form|form text|unsaved|active forms|half-typed|never lose|lose (your )?work|text you typed`): exactly the occurrences below, nothing else. No generator script (scripts/*.mjs) emits this copy; extension/_locales clean; website/faq/index.html card is clean.

## Exact changes (5 files, 10 string replacements)

Use exact string replacement (each old string occurs exactly the number of times stated; verify counts before and after).

### 1. website/setup/thorium-chromium-browser.html (PROTECTED, 1 replacement)
Inside the architecture paragraph (currently line ~197).
- Old: `(exempting active, pinned, audio, and form-dirty tabs)`
- New: `(exempting active, pinned and audio tabs)`
Nothing else on this page. Smallest sentence-level edit per TR-114.

### 2. website/setup/brave-macos-apple-silicon.html (PROTECTED, 1 replacement)
FAQ 3 answer "How does Total Tab &amp; RAM Tamer help 8 GB or 16 GB Apple Silicon Macs?" (currently line ~242).
- Old: `(protecting pinned, active, audio, and form-dirty tabs)`
- New: `(protecting pinned, active and audio tabs)`
Nothing else on this page. Smallest sentence-level edit per TR-109. (Check: this text is not duplicated in JSON-LD; grep count of `form-dirty` in file must go 1 -> 0.)

### 3. website/setup/arc-browser-windows-mac.html (1 replacement, inside the long line ~189, second `<li>` "Space RAM growth:")
- Old: `SWEEPR&rsquo;s Total Tab &amp; RAM Tamer (<code>Alt+Shift+Z</code>) calls <code>chrome.tabs.discard</code> on tabs idle for 10+ minutes while protecting pinned, active, audio, and form-dirty tabs.`
- New: `With Sweepr DeepBlock, tabs you have not used for 10 minutes go to sleep, except pinned tabs, the tab you are on and tabs playing sound. To sleep them all now, press Alt+Shift+Z (Control+Shift+Z on a Mac). Save any open form before you leave a tab idle for 10 minutes.`
Keep `<li><strong>Space RAM growth:</strong> Open Spaces keep Chromium tabs alive in memory. ` before it and `</li></ul></div>` after it. This is the AT6 critic final plus the action's form warning; "With Sweepr DeepBlock," is added only so the sentence says whose feature it is (the AT6 final drops the product name). Do NOT touch the first `<li>` (Dec 22 kill-switch, owned by P0-28 / TR-53).

### 4. website/faq/what-is-total-tab-and-ram-tamer.html (held /faq/* route, noindex stays; 6 replacements)
a. Meta description, og:description, twitter:description (lines ~15, ~25, ~30; 3 occurrences, use replace-all):
- Old: `It sleeps idle tabs after 10 minutes to free browser memory without losing form text.`
- New: `It sleeps idle tabs after 10 minutes to free browser memory.`
(TR-21: "Drop 'without losing form text' unless a test shows discarded tabs keep form input." Nothing else in title/h1/meta changes; the TR-65 rename is not this action.)

b. Body paragraph (line ~142) AND the FAQPage JSON-LD answer text (line ~52) (2 occurrences, replace-all):
- Old: `Press Alt+Shift+Z anytime to trigger my tab-sleep tool right away. Active tabs, pinned tabs, sound tabs, and sites with typed forms stay open.`
- New: `Press Alt+Shift+Z (Control+Shift+Z on a Mac) to sleep idle tabs now. It skips the tab you are on, pinned tabs, tabs playing sound and any site you set to Keep Site Awake. Sleeping a tab can clear text you typed but did not send, so use Keep Site Awake on webmail and forms.`
(AT3 critic-approved final, verbatim. Plain text, no HTML, so it is valid in both the `<p>` and the JSON string. Do not remove the FAQPage node here; that is TR-23's sweep.)

c. Key Facts bullet (line ~147, 1 occurrence):
- Old: `<li>Skips pinned tabs, sound tabs, and active forms.</li>`
- New: `<li>Skips the tab you are on, pinned tabs, tabs playing sound and Keep Site Awake sites.</li>`
(Do not delete the Key Facts block (AT7) or swap bullets (AT5); those belong to other actions.)

### 5. website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html (1 replacement, FAQ answer at line ~248)
Keep the h3 question unchanged.
- Old: `<p class="text-sm text-gray-700 leading-relaxed">No. <code>background.js</code> explicitly skips the active tab, pinned tabs, any tab currently playing audio (<code>audible</code>), and domains on your <code>neverSnoozeSites</code> list. Discarded tabs remain visible in your tab strip and reload cleanly when clicked.</p>`
- New: `<p class="text-sm text-gray-700 leading-relaxed">Pinned tabs stay open, and so does YouTube Music while it plays. Unsaved forms are not protected. <code>background.js</code> skips the active tab, pinned tabs, any tab playing audio (<code>audible</code>) and sites you set to Keep Site Awake. It does not check forms, so save any open form before you leave a tab idle for 10 minutes. Sleeping tabs stay in your tab strip and reload when you click them.</p>`
(Check the guide's JSON-LD does not repeat this Q&A; currently it does not: `grep -c unsaved` = 1, the h3.)

### Explicitly NOT changed
- extension code (no form guard is built here; that is the separate P1 "Build the unsaved-input guard").
- `.agents/skills/tab-and-ram-tamer/SKILL.md` line 23 ("Whitelisted domains or tabs with unsaved form input"): internal design spec, not public copy; left as the target spec for the P1 guard. README.md line 45 "form inputs" is a privacy statement, not this claim.
- Audit report HTML/JSON files under the repo root and audit/ (they quote the old text as evidence).
- On thorium and brave-macos: slug, `<title>`, h1, canonical, meta, JSON-LD, every other sentence (no aiTells rewrites, no Memory Saver sentence, no added warning sentence).
- sitemap.xml, IndexNow, robots/noindex on /faq/* (stays noindex).

## Guardrails honoured (quoted)
- Action: "TR-109, TR-114: on the protected thorium and brave-macos pages only the smallest sentence-level edit; slug, title, h1, canonical unchanged."
- TR-109 (brave-macos): "Approve now: ... removal of the 'form-dirty tabs' claim ... each as the smallest sentence-level edit. Reject now: aiTells rewrites of subhead, Direct Answer, architecture paragraph, step 1 and FAQ 3 ... Keep slug, <title>, h1, canonical." -> FAQ 3 is only trimmed by two words; the AT8 rewrite is NOT applied.
- TR-114 (thorium): "remove the 'form-dirty' and 'guaranteed long-term MV2' claims with the smallest sentence-level edits. Reject aiTells rewrites and template moves ... Keep slug, <title>, h1, canonical." -> AT6 rewrite NOT applied.
- TR-21 (FAQ meta): "Drop 'without losing form text' unless a test shows discarded tabs keep form input."
- TR-53 (Arc): "Arc gets no body or hero swap before the gate" -> only one bullet sentence edited, no swap.
- Action fix: "Only state a form guard after one ships in extension code." -> no copy anywhere says forms are protected.
- House style: UK English, no em-dashes, no Oxford comma in new copy, brand "Sweepr DeepBlock".
Note on the action's prescribed sentence ("It skips tabs that are playing audio or pinned. Save any open form ..."): on non-protected pages the plan uses the critic-approved finals (AT3, AT6), which state the full real skip list (adds the active tab and Keep Site Awake, both true in code) and include an equivalent save-your-form warning; on the protected pages the tribunal's "smallest edit" wins, so no new sentence is added there.

## Merge-conflict warning (for the reviewer / owner)
Lane L6 commit 8988446 (P0-28) rewrote the first `<li>` on the SAME physical line 189 of arc-browser-windows-mac.html. Git will report a conflict on that line when L5 and L6 are combined. Resolve by taking L6's first `<li>` (kill-switch text) and L5's second `<li>` (Space RAM growth text). L6 (P1-10) also edited the RAM guide (status card move), on different lines; a conflict there is unlikely.

## Tests
1. Leftover grep (must print nothing):
   `cd /home/claude/wt/L5 && grep -rn -i -E "form-dirty|typed forms|without losing form text|active forms" website --include=*.html`
   and `grep -n "No. <code>background.js" website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html` (nothing).
2. Count check: `grep -c "Control+Shift+Z on a Mac" website/faq/what-is-total-tab-and-ram-tamer.html` = 2 (one line each for JSON-LD and body); `grep -c "free browser memory.\"" website/faq/what-is-total-tab-and-ram-tamer.html` = 3.
3. Protected winners intact: `git -C /home/claude/wt/L5 diff -U0 -- website/setup/thorium-chromium-browser.html website/setup/brave-macos-apple-silicon.html` shows exactly one changed line per file, and no change to `<title>`, `<h1`, `rel="canonical"`, `og:url` lines.
4. JSON-LD still parses on the FAQ page: small node script that extracts every `<script type="application/ld+json">` block from the 5 changed files and `JSON.parse`s it.
5. No em-dashes added: `git -C /home/claude/wt/L5 diff | grep '^+' | grep -c '—'` = 0.
6. `node scripts/technical-seo-audit.mjs` (no new failures versus the pre-change baseline).
7. `node scripts/schema-pricing-parity-audit.mjs`.
8. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
Copy-only change to 5 pages; the slow e2e tier suite is not needed. Discard any data/*.json side effects of the scripts before review (`git checkout -- data/`).

## Owner steps
None for this action. Follow-up (separate P1 action, not here): build the unsaved-input guard (content script reports dirty input/textarea, background sets `autoDiscardable=false` or skips the tab), then the copy may mention it. Resolve the L5/L6 line-189 merge conflict on the Arc page as described above.

## Likely grade changes (conservative)
- setup__thorium-chromium-browser F -> D candidate: the verifier lowered it from D for the date script, v1.4.0 x11, 'guaranteed' and 'form-dirty'. In this lane the date script, v1.4.0 and 'guaranteed' are already gone (grep counts 0) and this removes the last F driver. Remaining issues (FKGL 12.96, unsourced security-lag stance, jargon, steps buried) fit D. Reviewer to confirm.
- setup__brave-macos-apple-silicon F -> D candidate: same reasoning (date script and v1.4.0 already resolved; 'form-dirty' removed now); the contradictory Shields advice remains, which is D-level, not F.
- faq__what-is-total-tab-and-ram-tamer F -> D candidate: the F rationale is the false form-safety claim; AT3 also adds the Mac shortcut. Remaining: unbacked "cool and fast", FAQPage schema, generic next-step block, Error Prevention still Needs Work until the guard ships. If the reviewer reads pillar E as still failing, keep F and list resolved only.
- setup__arc-browser-windows-mac stays D (unsourced dates and "seamlessly" remain); resolved: "False form-dirty tab protection claim".
- guides__how-to-reduce-browser-ram-speed-up-slow-tabs: no audit issue was logged for this; no regrade.
