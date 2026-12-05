# P1-34 review 1 (REVIEWER)

Verdict: APPROVED (2 non-blocking nits, recorded for follow-up, no changes required).

Verified
- Mac shortcuts against extension/manifest.json commands: toggle-site-protection Alt+Shift+S / MacCtrl+Shift+S; snooze-inactive-tabs Alt+Shift+Z / MacCtrl+Shift+Z. MacCtrl = Control key, so "Control+Shift+S/Z on Mac" is correct on all 22 edits (8 files). S vs Z pairings match the action described in each sentence (pause site = S, snooze tabs = Z). No Option/Cmd/⌥ anywhere in guides.
- 229 count: extension/rules/tracker_params.json has 1 rule (id 6), 229 unique removeParams, includes fbclid and igshid. Old "18 other parameters" was wrong; new copy is right. Rule #48 = ||connect.facebook.net/*/fbevents.js script block: matches.
- Meta Pixel copy matches the critic-approved finals verbatim (meta-AT1..AT7, AT3 R2 final). 0 em-dashes left in file. Head description updated in all 4 copies (TR-38). No FAQPage JSON-LD on any changed page, so no schema/visible-text drift.
- Twitch CTA h2/p match twitch-AT4 and twitch-AT6 finals; buttons and hrefs untouched. 7-day/no-card matches BRIEF pricing.
- CAPTCHA hero: ClickFix copy is accurate (ClickFix lures tell the user to paste a clipboard command into Win+R Run, PowerShell, or macOS Terminal; "paste nothing" is the right advice). Deviation from the captcha-AT1 final is justified: the action requires the ClickFix warning first, and the critic's R1 objections are met (the ClickFix advice is self-contained, "step 1 below" is tied only to Allow, and step 1 is indeed "Revoke existing spam permissions"). The notification half keeps the approved wording.
- YouTube MV3 install step: exact href /download?install=1 and label "Add Sweepr DeepBlock to Chrome" (TR-35), .btn-go, no onclick/id/data attrs; nav.js selector a[href="/download?install=1"] already tracks/rewrites it.
- No title/h1/slug/canonical change; no sitemap/IndexNow/noindex change; tag balance OK on all 11 files.

Tests (run by reviewer)
- technical-seo-audit PASS; schema-pricing-parity 0 errors / 13 pre-existing warnings; gsc guard --strict Healthy.
- node --test extension-fixes/security-20/trial-and-cmp: 45 pass / 1 fail (E20, Windows-only powershell, known).
- e2e-seo-master tiers 1-4: 88 pass / 4 fail / 1 skip; the 4 are the :4173 dashboard tests (connection refused), identical to executor baseline. No regressions.
- No JS files changed (node --check not applicable).

Nits (non-blocking, follow-up)
1. reduce-ram FAQ h3 "...Tab & RAM Tamer (Alt+Shift+Z)?" has no Mac key, while the matching tab-freeze h3 got one. Its answer carries Control+Shift+Z, so Mac users are told; consistency only.
2. CAPTCHA hero "paste a command into Run" could read "the Windows Run box" for less technical readers. Accurate as written.

Owner step carried forward: ship with or after P1-25 (TR-12, commit 5554424 on lane L3) per TR-35. Follow-ups: head descriptions on tab-freeze/reduce-RAM guides and non-guide pages (benchmarks, support, terms, uninstall, setup/brave-browser-deepstealth) still lack the Mac key.
