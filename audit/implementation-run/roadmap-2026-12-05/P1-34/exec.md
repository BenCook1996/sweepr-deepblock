# P1-34 exec notes (EXECUTOR)

Lane: /home/claude/wt/L6 (HEAD 436fe6d). Not committed. No git stash used (baseline ran in throwaway worktree /tmp/base-P1-34, now removed).
Edits applied by an exact-match script (each match count asserted). P1-10 status card (commit fde24a9) untouched: only the quoted strings below changed.

## Files changed (11 files, 38 replacements; git diff: 38 insertions, 37 deletions)
- Mac shortcut, 22 edits in 8 files: reddit 1, tab-freeze 4, twitch 2, youtube-anti-adblock CPU 1, vivaldi 5, reduce-ram 5 (h3 left as planned), strip-utm 1, guides/index.html 3.
- how-to-block-youtube-ads-chrome-manifest-v3-2026.html: new first step li with `<a href="/download?install=1" class="btn btn-go ...">Add Sweepr DeepBlock to Chrome</a>` (no onclick/id/data attr). No "step N" text existed to renumber.
- how-to-stop-fake-robot-captcha-verification-popups.html: hero p replaced with the plan's ClickFix-first copy (removes captcha-AT1 em-dash).
- how-to-stop-facebook-meta-pixel-tracking.html: 8 body edits (meta-AT1..AT6 + AT3 rule-count fix 18 -> 229) and the head description in all 4 copies (meta, og, twitter, JSON-LD; raw apostrophe). Em-dash count in file now 0.
- how-to-block-twitch-midroll-commercials-without-black-screen.html: also CTA h2 (twitch-AT4) and CTA p (twitch-AT6); "in SWEEPR press" -> "in Sweepr DeepBlock press".

## Deviations
- reduce-ram ~196: used the plan's fallback wording "Press Alt+Shift+Z (Control+Shift+Z on Mac) or click Boost Browser Speed Now to snooze idle tabs at once." (no nested brackets).
- None other.

## Test results
- Mac-key check script: 2 lines printed, both allowed leftovers: reduce-ram label "Protect key workspaces & use Alt+Shift+Z:" (same li carries Control+Shift+Z) and reduce-ram FAQ h3 (its answer carries Control+Shift+Z). Tab-freeze and Vivaldi labels pass within 120 chars.
- Option/⌥ grep: 0 in all guides. Meta Pixel em-dash grep: 0. install=1 button grep: 1 line.
- Tag balance (li/p/strong/code/a/div open vs close) on all guides: balanced in every file; deltas match edits (youtube +1 li/strong/a/div; code counts change by the added/removed code tags).
- technical-seo-audit: PASS. schema-pricing-parity-audit: 0 errors, 13 warnings (pre-existing, not guides).
- e2e-seo-master tiers 1-4: lane 88 pass / 4 fail / 1 skip; baseline identical 88/4/1. The same 4 fail in both (T1-28, T2-32, T3-18, T4-09: :4173 audit dashboard), so no regressions.
- data/ restored and extension/_metadata removed after tests.

## Owner steps
- Apply P1-25 (TR-12, commit 5554424 from lane L3) with or before this patch (TR-35 "Ship with or after TR-12"), so the new /download?install=1 button does not add zero-click install events.
- Follow-ups (not in this action): head meta/og/twitter/JSON-LD descriptions on tab-freeze and reduce-RAM guides still say Alt+Shift+Z without the Mac key (needs its own tribunal item). Same missing Mac key outside /guides: benchmarks.html, support.html, terms.html, uninstall.html, setup/brave-browser-deepstealth.html.
