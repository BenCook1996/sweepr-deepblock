# P1-34 plan: Fix guide-level copy defects (Mac shortcut, install step, ClickFix warning, em-dashes)

LANE: /home/claude/wt/L6 (branch lane/L6). All paths below are relative to the lane root.
Line numbers are as of lane HEAD 436fe6d; re-locate by the quoted text.

## 1. Goal and findings closed

| Page slug | Issue label(s) closed |
|---|---|
| guides__how-to-block-reddit-sponsored-promoted-posts-in-feed | contentIssue "Provide Helpful Microcopy at Friction Points" (Mac shortcut); action "Fix the Mac shortcut" |
| guides__how-to-block-tab-freeze-crypto-miner-scripts | same two |
| guides__how-to-block-twitch-midroll-commercials-without-black-screen | same two (Alt+Shift+S); action "Tailor the Twitch CTA"; uxLawIssue "Fogg Behavior Model"; aiTells twitch-AT4, twitch-AT6 |
| guides__how-to-fix-high-cpu-usage-from-youtube-anti-adblock | Mac shortcut (2 labels above) |
| guides__how-to-fix-high-ram-usage-on-vivaldi-browser | Mac shortcut (2 labels above) |
| guides__how-to-reduce-browser-ram-speed-up-slow-tabs | Mac shortcut (2 labels above) |
| guides__strip-utm-fbclid-gclid-tracking-links | Mac shortcut (Alt+Shift+S) (2 labels above) |
| guides (hub, website/guides/index.html) | 3 card texts cite Alt+Shift+Z with no Mac key (same defect; 8th file) |
| guides__how-to-block-youtube-ads-chrome-manifest-v3-2026 | action "Add an install step"; contentIssue "Prioritize Action-Oriented Labels"; lifecycle Discovery "no step tells them to install"; registry CRM-install-param (TR-35) |
| guides__how-to-stop-fake-robot-captcha-verification-popups | action "Front-load the ClickFix warning"; contentIssue "Front-Load Information" (ClickFix only in last FAQ); aiTell captcha-AT1 (em-dash) |
| guides__how-to-stop-facebook-meta-pixel-tracking | aiTells meta-AT1, meta-AT2, meta-AT4, meta-AT5, meta-AT6, meta-AT7 (+ the em-dash in the meta-AT3 label line, see 4.3) |

Verified facts used (do not change them):
- extension/manifest.json:48-66: `toggle-site-protection` = Alt+Shift+S / MacCtrl+Shift+S; `snooze-inactive-tabs` = Alt+Shift+Z / MacCtrl+Shift+Z. MacCtrl = the Control key on Mac. So the Mac text is "Control+Shift+S" / "Control+Shift+Z".
- extension/rules/static_ads_and_trackers.json id 48 = block `||connect.facebook.net/*/fbevents.js` (script).
- extension/rules/tracker_params.json has ONE rule (id 6) with 229 removeParams, including fbclid and igshid. The current page text "fbclid, igshid, and 18 other parameters" is wrong (227 others).

## 2. Guardrails to honour (quoted)

- TR-35 (CRM-install-param): "Exact href /download?install=1, label 'Add Sweepr DeepBlock to Chrome'. Ship with or after TR-12."
  - TR-12 is implemented by P1-25 (commit 5554424 on lane L3: load-time and onclick events removed, one nav.js click event). It is NOT in lane L6. The owner must apply the P1-25 patch with or before this one. Record that in exec.md and result.json ownerStep. The new button is a plain `<a href="/download?install=1">`; nav.js (website/nav.js:402-424, 505-525) already tracks it on click and rewrites it to the store on Chrome/Firefox/mobile. Do not add any onclick or new event.
- TR-38: "Meta description: remove the em-dash (AT7)." Verdict Approve, no guardrails. Keywords "Meta Pixel", "fbclid", "Conversions API" stay.
- Hard rules: no title, h1, slug or canonical change on any guide. No sitemap/IndexNow change. Keep event names and `?install=` params. House style: UK English, no em-dashes, brand "Sweepr DeepBlock".
- None of the 6 protected winners is a guide; none is touched.

Explicitly NOT to change:
- `<head>` meta/og/twitter descriptions and JSON-LD on every guide EXCEPT the Meta Pixel guide (TR-38 only covers that one). So the `Alt+Shift+Z` in the head of how-to-block-tab-freeze-crypto-miner-scripts.html (lines 15, 25, 30, 36) and how-to-reduce-browser-ram-speed-up-slow-tabs.html (15, 25, 30, 36) stays. Note it as a follow-up registry item, not a fix here.
- Any `<title>`, `<h1>`, `<h2>` other than the Twitch CTA h2 (twitch-AT4 is in scope).
- Other em-dashes on these pages that are outside the listed aiTells (for example the captcha answer box "—though" at ~line 175, the Twitch CTA badge etc.). Other actions own them.
- The Meta Pixel CTA h2 (meta-AT8) and the YouTube day-8 microcopy: not in this action.
- Files outside website/guides/ that also cite the shortcut without the Mac key (benchmarks.html:327, support.html:308, terms.html:226, uninstall.html:169, setup/brave-browser-deepstealth.html:205): out of scope, list as a follow-up in exec.md.

## 3. Mac shortcut (8 files, 24 body edits)

Rule: every visible body mention tells Mac users the right key. Pattern:
- inside markup: `<strong><code>Alt+Shift+Z</code></strong>` -> `<strong><code>Alt+Shift+Z</code></strong> (<code>Control+Shift+Z</code> on Mac)`; `<code>Alt+Shift+Z</code>` -> `<code>Alt+Shift+Z</code> (<code>Control+Shift+Z</code> on Mac)`; same for S.
- plain text (table cells, headings, card text): `Alt+Shift+Z` -> `Alt+Shift+Z (Control+Shift+Z on Mac)`.
- Exception: a `<strong>` lead-in label is left alone when the same `<li>` repeats the shortcut right after it and that repeat gets the Mac key (avoids saying it twice in one line).

### 3.1 website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html (1 edit)
~231: `(or press <strong><code>Alt+Shift+Z</code></strong> on idle tabs)` -> `(or press <strong><code>Alt+Shift+Z</code></strong>, or <code>Control+Shift+Z</code> on Mac, on idle tabs)`
(The approved reddit aiTell final for this bullet is owned by another action; only add the Mac key here.)

### 3.2 website/guides/how-to-block-tab-freeze-crypto-miner-scripts.html (4 edits)
- ~175 answer box: `freeze idle tabs with <strong><code>Alt+Shift+Z</code></strong>.` -> `freeze idle tabs with <strong><code>Alt+Shift+Z</code></strong> (<code>Control+Shift+Z</code> on Mac).`
- ~209 table cell: `Alt+Shift+Z / autoRamTamer (chrome.tabs.discard)` -> `Alt+Shift+Z (Control+Shift+Z on Mac) / autoRamTamer (chrome.tabs.discard)`
- ~229 step: leave the label `Discard background tabs with Alt+Shift+Z:`; change `Press <strong><code>Alt+Shift+Z</code></strong> (or enable` -> `Press <strong><code>Alt+Shift+Z</code></strong> (<code>Control+Shift+Z</code> on Mac), or enable` and then remove the matching close bracket after `<em>Auto-Hibernate Idle Tabs</em>` so the sentence reads "Press Alt+Shift+Z (Control+Shift+Z on Mac), or enable Auto-Hibernate Idle Tabs, so inactive tabs ..." (re-read the full li and keep it grammatical; no nested brackets).
- ~244 FAQ h3: `discarded with Alt+Shift+Z?` -> `discarded with Alt+Shift+Z (Control+Shift+Z on Mac)?` (the answer below does not repeat the key).

### 3.3 website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html (2 edits)
- ~219: `(in SWEEPR press <code>Alt+Shift+S</code>)` -> `(in Sweepr DeepBlock press <code>Alt+Shift+S</code>, or <code>Control+Shift+S</code> on Mac)`
- ~228: `using <strong><code>Alt+Shift+S</code></strong> so two tools` -> `using <strong><code>Alt+Shift+S</code></strong> (<code>Control+Shift+S</code> on Mac) so two tools`

### 3.4 website/guides/how-to-fix-high-cpu-usage-from-youtube-anti-adblock.html (1 edit)
- ~229: `then use <strong><code>Alt+Shift+Z</code></strong> to hibernate` -> `then use <strong><code>Alt+Shift+Z</code></strong> (<code>Control+Shift+Z</code> on Mac) to hibernate`

### 3.5 website/guides/how-to-fix-high-ram-usage-on-vivaldi-browser.html (5 edits)
- ~175 answer box: `<code>Alt+Shift+Z</code> Tab Snooze)` -> `<code>Alt+Shift+Z</code> Tab Snooze, <code>Control+Shift+Z</code> on Mac)`
- ~195: `<code>Alt+Shift+Z</code> instant snooze)` -> `<code>Alt+Shift+Z</code> instant snooze, <code>Control+Shift+Z</code> on Mac)`
- ~207 table cell: `Alt+Shift+Z / autoRamTamer discards idle tabs` -> `Alt+Shift+Z (Control+Shift+Z on Mac) / autoRamTamer discards idle tabs`
- ~230 step: leave label `Use Alt+Shift+Z between Workspaces:`; `Press <strong><code>Alt+Shift+Z</code></strong> before switching` -> `Press <strong><code>Alt+Shift+Z</code></strong> (<code>Control+Shift+Z</code> on Mac) before switching`
- ~242 FAQ: `a keyboard shortcut (<code>Alt+Shift+Z</code>)` -> `a keyboard shortcut (<code>Alt+Shift+Z</code>, or <code>Control+Shift+Z</code> on Mac)`

### 3.6 website/guides/how-to-reduce-browser-ram-speed-up-slow-tabs.html (6 edits)
- ~175 answer box: `manual trigger <code>Alt+Shift+Z</code>)` -> `manual trigger <code>Alt+Shift+Z</code>, or <code>Control+Shift+Z</code> on Mac)`
- ~196: `Press <strong><code>Alt+Shift+Z</code></strong> (or click` -> `Press <strong><code>Alt+Shift+Z</code></strong> (<code>Control+Shift+Z</code> on Mac), or click` and drop the matching `)` after `<em>Boost Browser Speed Now</em>` so it reads "... or click Boost Browser Speed Now, to snooze idle tabs immediately." Re-read; if that reads badly, use: "Press Alt+Shift+Z (Control+Shift+Z on Mac) or click Boost Browser Speed Now to snooze idle tabs at once." (same markup tags kept).
- ~209 table cell: `plus Alt+Shift+Z</td>` -> `plus Alt+Shift+Z (Control+Shift+Z on Mac)</td>`
- ~232 step: leave label `Protect key workspaces &amp; use Alt+Shift+Z:`; `then press <strong><code>Alt+Shift+Z</code></strong> anytime` -> `then press <strong><code>Alt+Shift+Z</code></strong> (<code>Control+Shift+Z</code> on Mac) anytime`
- ~243 FAQ h3: leave as is (its answer at ~244 gets the Mac key).
- ~244 FAQ answer: `one-click <code>Alt+Shift+Z</code> manual snooze` -> `one-key <code>Alt+Shift+Z</code> manual snooze (<code>Control+Shift+Z</code> on Mac)` ("one-click" is wrong for a key press).

### 3.7 website/guides/strip-utm-fbclid-gclid-tracking-links.html (1 edit)
- ~246: `Yes. Press <strong><code>Alt+Shift+S</code></strong> or use` -> `Yes. Press <strong><code>Alt+Shift+S</code></strong> (<code>Control+Shift+S</code> on Mac) or use`

### 3.8 website/guides/index.html (3 edits, hub cards)
- ~271: `Tab &amp; RAM Tamer (Alt+Shift+Z),` -> `Tab &amp; RAM Tamer (Alt+Shift+Z, or Control+Shift+Z on Mac),`
- ~275: `auto-hibernate idle tabs using Alt+Shift+Z.` -> `auto-hibernate idle tabs using Alt+Shift+Z (Control+Shift+Z on Mac).`
- ~283: `Shift+Esc inspection, and Alt+Shift+Z.` -> `Shift+Esc inspection, and Alt+Shift+Z (Control+Shift+Z on Mac).`

Count: 1+4+2+1+5+5 (3.6 has 5 edits, h3 untouched)+1+3 = 22 edits in 8 files. Executor: report the actual count.

Check after edits (must print nothing):
```
cd /home/claude/wt/L6/website/guides && python3 - <<'E'
import re,glob
for f in glob.glob('*.html'):
    body=open(f,encoding='utf8').read().split('<body',1)[1]
    for m in re.finditer(r'Alt\+Shift\+([SZ])',body):
        win=body[m.end():m.end()+120]
        if 'Control+Shift+'+m.group(1) not in win:
            ctx=body[max(0,m.start()-60):m.end()+60].replace('\n',' ')
            print(f, ctx)
E
```
Allowed leftovers (expected output lines): the 3 untouched `<strong>` labels (tab-freeze 229, vivaldi 230, reduce-ram 232) and the reduce-ram h3 at ~243 ONLY if the Mac key follows within 120 chars; otherwise confirm by eye that the same li/answer carries it. Also `grep -c "Option+Shift\|⌥" website/guides/*.html` must stay 0.

## 4. Other copy fixes

### 4.1 YouTube MV3 guide: install step (website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html)
In the step list (`<ol class="list-decimal ...">` after the h2 "Step-by-Step Setup on Supported Desktop &amp; Firefox Android Browsers", ~230), insert a new first `<li>` before `<li><strong class="text-gray-900">Remove or disable competing adblockers:</strong>`:
```html
    <li><strong class="text-gray-900">Add Sweepr DeepBlock to Chrome:</strong> Install it first. It is free for 7 days, with no card.<div class="mt-2"><a href="/download?install=1" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm justify-center no-underline">Add Sweepr DeepBlock to Chrome</a></div></li>
```
- href exactly `/download?install=1`, visible label exactly `Add Sweepr DeepBlock to Chrome` (TR-35). Reuse the class string of the existing CTA button at ~261 so it is a real .btn-go with a 44px+ target.
- No onclick, no id, no data attribute. nav.js tracks the click and swaps the href per browser.
- The 7-day no-card fact is canonical (BRIEF pricing). Do not add price text here (that is a separate day-8 action).
- Existing steps renumber automatically (list-decimal). If any existing step text says "step 1/2/3" by number, update it (grep `step [0-9]` in the file).

### 4.2 CAPTCHA guide: ClickFix first + em-dash (website/guides/how-to-stop-fake-robot-captcha-verification-popups.html)
~169 hero `<p class="text-base sm:text-lg text-gray-600 leading-relaxed max-w-3xl">`:
before: `Fake "Click Allow to prove you are not a robot" overlays trick users into granting browser push-notification permissions—turning Chrome or Edge into a desktop ad billboard even when tabs are closed.`
after:
`A real CAPTCHA never asks you to paste a command into Run, PowerShell or Terminal. That is the ClickFix scam: close the tab and paste nothing. A real CAPTCHA also never asks you to click "Allow" on notifications. If one does, close the tab. If you already clicked Allow, step 1 below removes it.`

Why this deviates from the verbatim captcha-AT1 final: the action asks for "ClickFix warning first", and the critic rejected the earlier ClickFix clause only because (a) the guide had no section for it and (b) "step 1 below" only fixes notifications. This version gives the ClickFix reader a complete action in place (close the tab, paste nothing; nothing to undo via step 1), keeps "step 1 below" tied only to Allow, and keeps the critic's final wording verbatim for the notification half. The page already covers ClickFix in the FAQ (~246). Step 1 (~228) is "Revoke existing spam permissions", so "step 1 below" is true. Keep straight quotes as in the source (`"Allow"`). FKGL should be well under 8.

### 4.3 Meta Pixel guide: em-dashes (website/guides/how-to-stop-facebook-meta-pixel-tracking.html)
Body (8 em-dashes, lines ~169, 193, 194, 195, 207, 208, 209, 241):
1. ~169 hero p (meta-AT1): whole text -> `Shops add Meta's Pixel to tell Facebook what you look at and buy. Sweepr DeepBlock blocks the Pixel's script file before it loads. No extension can block what the shop's own server sends to Meta later.`
2. ~193 (meta-AT2): `<strong>Client-side Meta Pixel (<code>fbevents.js</code>) — Blocked:</strong>` -> `<strong>Meta Pixel in your browser: blocked.</strong>` Keep the rest of the li.
3. ~194 label (em-dash only; same style as AT2/AT4): `<strong>Outbound Click Identifiers (<code>fbclid</code> / <code>igshid</code>) — Stripped:</strong>` -> `<strong>Click IDs in links (<code>fbclid</code>, <code>igshid</code>): stripped.</strong>` and replace the li body (`Rule <code>#6</code> in ... ad click.`) with the meta-AT3 final, because it states a wrong number ("18 other parameters"; the rule strips 229): `One rule strips 229 tracking tags from links, including <code>fbclid</code> and <code>igshid</code>. The site you land on can't match your visit to the ad you clicked.`
4. ~195 (meta-AT4): `<strong>Server-Side Meta Conversions API (CAPI) — Server-to-Server:</strong>` -> `<strong>Meta Conversions API (from the shop's server): not blockable.</strong>` Keep the rest of the li.
5. ~207 table cell (meta-AT5): `Yes — Static DNR rule #48 blocks script load` -> `Yes. Rule #48 blocks the script.`
6. ~208 table cell (same AT5 pattern): `Yes — tracker_params.json (#6) strips on load` -> `Yes. Rule #6 strips them from the link.`
7. ~209 table cell (same pattern): `No — server-to-server outside browser sandbox` -> `No. It goes from the shop's server to Meta, outside your browser.`
8. ~241 FAQ answer (meta-AT6): replace the whole `<p>` text (both sentences) with `The Pixel runs in your browser, so blocking its script stops it. Meta's Conversions API runs on the shop's server, so no extension can see it.`

Head (meta-AT7, TR-38): replace `Block client-side connect.facebook.net/fbevents.js via MV3 DNR and strip fbclid links—plus an honest look at server-side Meta Conversions API (CAPI).` with `Block the Meta Pixel script and strip fbclid from links. Plus what no extension can block: Meta's server-side Conversions API.` in all 4 copies: `<meta name="description">` (~15), `og:description` (~25), `twitter:description` (~30) and the JSON-LD `"description"` (~36) so the copies stay in sync (the apostrophe in JSON-LD is fine as a raw `'`; in the meta attributes use `&#39;` or a raw `'` consistent with the file).
After: `grep -c "—\|&mdash;" website/guides/how-to-stop-facebook-meta-pixel-tracking.html` must be 0 (check whole file; if any remain outside these lines, report them, do not invent fixes).

### 4.4 Twitch guide CTA (website/guides/how-to-block-twitch-midroll-commercials-without-black-screen.html)
In the CTA `<section class="glass-card ... border-emerald-200 ...">` (~254):
- h2 (twitch-AT4): `Run Clean, Light Manifest V3 Filtering Across 5 Devices` -> `Block ads on game wikis and stream portals on up to 5 devices`
- the `<p class="text-sm text-gray-600 leading-relaxed">36,019 static declarativeNetRequest rules (...) ... Total Tab &amp; RAM Tamer.</p>` (twitch-AT6 final) -> `Sweepr DeepBlock can't remove Twitch's own mid-rolls. It does block video ads and pop-unders on Fandom, Fextralife and other wikis. Free for 7 days, no card.`
- Keep both buttons, hrefs and labels as they are. Only this file's CTA changes (the same h2 on 16 other guides is out of scope).

## 5. Tests
1. Grep/script checks in sections 3 and 4.3 above.
2. `grep -n 'href="/download?install=1"[^>]*>Add Sweepr DeepBlock to Chrome<' website/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026.html` returns 1 line.
3. HTML sanity: `python3 -c "import html.parser,sys"`-style tag balance check on the 11 changed files (count `<li`/`</li>`, `<p`/`</p>`, `<strong`/`</strong>`, `<code`/`</code>` before vs after: deltas must match the edits).
4. `node scripts/technical-seo-audit.mjs`
5. `node scripts/schema-pricing-parity-audit.mjs`
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (copy and em-dash checks run over guides; compare failures with a baseline from a throwaway worktree: `git -C /home/claude/wt/L6 worktree add /tmp/base-P1-34 HEAD`, run there, then `git worktree remove --force /tmp/base-P1-34`. NEVER git stash.)
7. Afterwards: `git -C /home/claude/wt/L6 checkout -- data/ && rm -rf /home/claude/wt/L6/extension/_metadata` before handing over.

## 6. Owner steps
- Apply the P1-25 patch (TR-12, commit 5554424 from lane L3) with or before this patch, so the new /download?install=1 button does not add zero-click install events (TR-35 "Ship with or after TR-12").
- Follow-up (not in this action): head meta/og/twitter/JSON-LD descriptions on the tab-freeze and reduce-RAM guides still say "Alt+Shift+Z" without the Mac key; changing them is a registry (SEO metaDescription) change that needs its own tribunal item. Same defect outside /guides: benchmarks.html, support.html, terms.html, uninstall.html, setup/brave-browser-deepstealth.html.

## 7. Grade changes (conservative)
No letter grade is expected to change: each page keeps many other open issues (FKGL, jargon, Next Steps duplication, CTA h2 on other guides, unverified "Verified" badges).
- YouTube MV3 (D): install step closes a P0, but day-8 microcopy, Hick's Law and jargon remain. Stay D; resolved: "Add an install step", "Prioritize Action-Oriented Labels".
- Captcha (C), Meta Pixel (C), Twitch (C): stay C; list the aiTells/actions above as resolved.
- The 7 Mac-shortcut guides and the hub: stay at current grade; resolved "Fix the Mac shortcut" / "Provide Helpful Microcopy at Friction Points".
