# P0-28 plan: Remove unbacked mechanism and scope claims on guides, solutions and videos

Lane: L6, worktree `/home/claude/wt/L6` (branch `lane/L6`). Planner did not edit code.

## Goal and findings closed

Stop 13 pages claiming mechanisms or scope that v1.4.1 does not have. Verified in code (worktree):
- `extension/rules/abp_filter_list.txt` is not listed in `extension/manifest.json` `rule_resources`, is not read by any extension JS, and `scripts/build-store-packages.mjs:83` skips it when packaging. Its Reddit, Crunchyroll, ESPN and Fandom selectors never run.
- No file in `extension/rules/` contains "playwire" (grep count 0). Venatus has one rule (`id 2879, ||adinplay-venatus.workers.dev^`), so "Venatus" stays.
- Element Zapper saves selectors per hostname with only `www.` stripped (`extension/content/deepblock-content.js` `currentHost`, `applySavedCustomHiddenSelectors`), and `buildUniqueSelector` builds a selector for the one element clicked. So `eldenring.fandom.com`, `eldenring.wiki.fextralife.com` and `old.reddit.com` each keep their own zaps, and one zap does not hide every promoted post.
- There is no built-in cosmetic rule for `shreddit-ad-post` or `.promotedlink` (not in `UNIVERSAL_AD_COSMETIC_CSS`). `.OUTBRAIN`, `[id^="div-gpt-ad"]` and Yahoo `[id^="sda-"]` are in it.
- Rule 47 blocks `||ads-twitter.com^`. Rule 6 (`tracker_params.json`) strips 229 params incl. twclid, fbclid, ttclid, gclid on main_frame/sub_frame. DoubleClick, Criteo, `connect.facebook.net/*/fbevents.js` and `bat.bing.com` are blocked.
- Test Lab (`website/tools/test-lab.html` lines ~427-620): the checks test whether the page *sees* ads as loaded (stand-ins), not whether trackers are blocked. Check 4 passes when a bait box keeps its 300x250 size. Check 5 passes when fetch/XHR probes get a "deepstealth ok" reply. Check 7 only checks that Sweepr DeepBlock is active with its IMA stand-in. The video script lines are rewritten to match this.
- Arc: the 22 December 2026 date is real. TechCrunch (22 Oct 2026, "arc-browser-sunsets-december-22-as-the-browser-company-doubles-down-on-dia") and 9to5Mac (22 Oct 2026) both report it, and both link the company's post `https://x.com/arcinternet/status/2113301454597640570`. Neither source gives a 15 December export cut-off, so that date is removed.

Audit findings closed (page slug: issue label):
- guides__how-to-block-reddit-sponsored-promoted-posts-in-feed: "Focus on User Outcomes, Not Features" (Fail, :182 and :208-209 automatic hiding); "Mental Model" (Fail, :209 table); aiTells reddit-AT2, reddit-AT3; P0 action "Stop claiming automatic Reddit ad hiding".
- guides: "Information Scent" (Fail, Twitch card :205); hub-AT5; P0 action "Fix the Twitch card promise".
- guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter: "Front-Load Information" (Fail, honest limit buried at :218-220); x-AT2; P0 action "Move the honest limit into the answer box". The "Information Scent" Fail is partly addressed (answer box now sets expectations).
- guides__how-to-stop-temu-shein-scam-popups-and-tracking: "Front-Load Information" (Fail, "No scam-store detector" buried at :217-219); temu-AT1 wording ("It does not judge whether a shop is a scam") placed in the answer box at :181-182. "Information Scent" Fail partly addressed.
- solutions__crunchyroll-anime-streams-block-video-ads: AT5 (delete ABP bullet :194), ABP clause in answer :182, AT1 / TR-54 status card.
- solutions__curseforge-gaming-mods-stop-malvertising-popunders: TR-58 (Playwire in meta / SERP snippet), Playwire at :169, :175, :200.
- solutions__espn-sports-streaming-block-video-ads: ABP sentence in answer :175, and AT2 (the ABP bullet at :188, same false claim).
- solutions__fandom-game-wikis-reduce-browser-ram-usage (protected winner): "Error Prevention" (Fail, :222 "across all Fandom wikis"); ABP clauses :187, :212 (TR-127). AT6 intent.
- solutions__fextralife-game-wikis-stop-malvertising-popunders: AT3 (:187 "domain-wide selector on fextralife.com"), AT4 (:212), AT5/AT6 (FAQ :234-235).
- setup__arc-browser-windows-mac: unsourced shutdown dates (TR-53 "source the dates or remove them").
- setup__brave-browser-deepstealth: AT5 (:189 "unified Pro sync" and feature list), keeps "no shopping-review scanner".
- videos__auto-reject-cookie-banners: AT9 (:162 "no leftover tracking cookies").
- videos__test-lab-8-of-8-walkthrough: AT7/AT8 (:160-161), AT10 (meta :15/:25/:30, plus the identical VideoObject description at :52).

## Exact changes

The full list of replacements is in `CACHE/impl/P0-28/edits.py` (36 exact `(file, old, new)` substring replacements) and one line deletion. `CACHE/impl/P0-28/apply_edits.py` applies them all or nothing:

```
python3 /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P0-28/apply_edits.py /home/claude/wt/L6
```
Expected output: `OK: 36 replacements + 1 line deletion across 13 files`. The planner dry-ran it on a copy: every `old` matched the expected count and exactly 13 files changed. If it aborts, a line has moved or changed. Re-locate by content and apply the same text by hand.

Summary per file (13 files). Old text is quoted by content. New text is exact.

### 1. website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html (7 edits)
- Intro :176: "Here is how cosmetic selectors, Element Zapper, and URL stripping keep your feed clean." -> "Here is how Element Zapper and URL stripping keep your feed clean."
- Answer box :182, the whole `<p>` ("Because Reddit injects promoted cards ... newly rotated comment-ad slots.") -> reddit-AT2 final:
  "Right-click a Promoted post, choose <strong>Hide distracting element on this page</strong>, then click the post. Sweepr DeepBlock saves a rule for that post on reddit.com. Other promoted posts may need their own click. Links you open from Reddit also lose their tracking tags."
- :193 New Reddit bullet, the tail " Our filter definitions in <code>extension/rules/abp_filter_list.txt</code> explicitly target <code>reddit.com##shreddit-ad-post</code>." -> " Sweepr DeepBlock v1.4.1 has no built-in rule for these, so you hide them with Element Zapper (see the steps below)." (reddit-AT3)
- :194 Old Reddit bullet: "Marks sponsored links with the <code>.promotedlink</code> class, targeted by <code>reddit.com##.promotedlink</code> in <code>abp_filter_list.txt</code>." -> "Marks sponsored links with the <code>.promotedlink</code> class. v1.4.1 has no built-in rule for these either. Zap them on <code>old.reddit.com</code>, which saves its rules apart from <code>www.reddit.com</code>."
- Table row :208 cells 2-3 -> "Element Zapper (right-click, then Hide distracting element on this page)" | "Hides the post you click, saved for old.reddit.com. Other promoted posts may need their own click"
- Table row :209 cells 2-3 -> "Element Zapper (right-click, then Hide distracting element on this page)" | "Hides the post you click, saved for reddit.com. Other promoted posts may need their own click"
- FAQ answer :243: "Cosmetic CSS rules and Element Zapper cleanly hide wrapper elements with recognizable ad tags (such as <code>shreddit-ad-post</code>, <code>.promotedlink</code>, or Yahoo <code>[id^="sda-"]</code>). They cannot remove" -> "Element Zapper hides an ad box you click, such as a Reddit Promoted post. Built-in rules also hide Yahoo Finance ad slots (<code>[id^="sda-"]</code>). Neither can remove" (the rest of the sentence stays).

### 2. website/guides/index.html (1 edit)
- Twitch card blurb :205: "Why generic MV3 adblockers show purple screens on Twitch SSAI mid-rolls, what SWEEPR v1.4.1 blocks vs VAFT / TTV LOL PRO workarounds." -> hub-AT5 final: "Sweepr DeepBlock can't remove Twitch's own mid-roll ads. This guide shows what can, and what each option costs you." The card title stays.

### 3. website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html (1 edit)
- Answer box :182, the whole `<p>` -> x-AT2 final: "Sweepr DeepBlock cannot remove promoted posts or bot replies from your timeline. On x.com it blocks ads-twitter.com tracking, strips twclid from links you open, and hides side boxes like &quot;Who to follow&quot; from the right-click menu. For bot replies, use X's own mute and reply filters."

### 4. website/guides/how-to-stop-temu-shein-scam-popups-and-tracking.html (1 edit)
- Answer box :182, the whole `<p>` ("SWEEPR Deepblock v1.4.1 stops cross-site Temu and Shein retargeting ...") -> temu-AT1 adapted to answer the box's question (pixels, tags, pop-ups, honest limit):
  "Temu and Shein ads follow you because tracking pixels on other sites report what you viewed. Sweepr DeepBlock v1.4.1 blocks those pixels and ad networks, such as DoubleClick, Criteo, the Meta Pixel and Bing&rsquo;s tracker. It strips tags like <code>fbclid</code> and <code>ttclid</code> from shop links. To hide a spin-the-wheel or sign-up pop-up, right-click it and choose <strong>Hide distracting element on this page</strong>. It does not judge whether a shop is a scam; you still check that yourself."
  The intro at :176 stays. It is not part of this action, and putting AT1 there as well would repeat the answer box.

### 5. website/solutions/crunchyroll-anime-streams-block-video-ads.html (2 edits + 1 line deletion)
- Status card :164 (TR-54): `Last verified 4 Dec 2026 (v1.4.1 release tests)` -> `Last verified 4 Dec 2026 (v1.4.1 release tests, not run on crunchyroll.com)`. Keep `id="glueVerifiedText"`, the card, its date and its position.
- Answer :182: drop ", alongside Crunchyroll rules in <code>abp_filter_list.txt</code>" (the sentence now ends "...so episodes start and resume without hanging.").
- Delete the whole line :194 that starts `        <li><strong>Crunchyroll ABP Filter Definitions:</strong>` (AT5 final: delete the bullet).

### 6. website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html (4 patterns, 7 occurrences)
- Meta description :15, og:description :25, twitter:description :30 and the TechArticle JSON-LD `description` :36 (all the same string, replace all 4): "Block Venatus, Playwire, sticky video ads, and popunders on CurseForge.com web pages ..." -> "Block Venatus, sticky video ads, and popunders on CurseForge.com web pages ..." (117 chars). TR-58 approves this meta change. The JSON-LD copy is the same SERP text and is kept in step with it.
- Intro :169: "weighed down by Venatus/Playwire auctions" -> "weighed down by Venatus ad auctions".
- Answer :175: "covering Venatus/Playwire/SSPs (<code>" -> "covering Venatus and other ad exchanges (<code>".
- Table :200 first cell: "Venatus / Playwire / Kargo SSPs" -> "Venatus / Kargo SSPs".

### 7. website/solutions/espn-sports-streaming-block-video-ads.html (2 edits)
- Answer :175: delete the sentence " Our <code>abp_filter_list.txt</code> also tracks <code>espn.com##.OutbrainWrapper</code> and <code>espn.com##.ad-slot</code> cosmetic definitions."
- Bullet :188 "ABP filter definitions vs MV3 rulesets: ..." -> AT2 final: `<li><strong>Empty boxes:</strong> Sweepr DeepBlock hides the blank Outbrain and banner boxes, so the article closes up.</li>` (backed by `.OUTBRAIN` and `[id^="div-gpt-ad"]` in UNIVERSAL_AD_COSMETIC_CSS). This bullet repeats the :175 ABP claim, so it is in scope.

### 8. website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html: PROTECTED WINNER (4 token-level edits)
- :187: delete the clause ", while our maintained <code>extension/rules/abp_filter_list.txt</code> defines Fandom rules (<code>||services.fandom.com/icbm/api/*</code>, ... <code>.rail-module.ad-slot</code>)" so it reads "...block third-party video ad calls. Use <strong>Hide Element</strong> ..." (TR-127 ABP clause).
- Table :201 cell: "DNR #40 + Element Zapper (and ABP definitions)" -> "DNR #40 + Element Zapper". This is the same ABP-protection clause TR-127 approves removing. The ruling cites :187/:212 as evidence. If the reviewer reads TR-127 as limited to those two lines, revert this one cell and leave a note.
- :212: delete the sentence " Note also that <code>abp_filter_list.txt</code> rules are maintained filter definitions, whereas MV3 runtime execution relies on our <code>36,019</code> static DNR rules, OTA dynamic rules, Element Zapper, and <code>chrome.tabs.discard()</code>." (TR-127 ABP clause). The rest of the paragraph stays word for word.
- Step 2 :222 (TR-124: this sentence only): label "Zap any sticky Fandom featured video frame once:" -> "Zap any sticky Fandom featured video frame once per wiki:", and "to hide it across all Fandom wikis." -> "to hide it. Zaps apply to the wiki you zapped on, so repeat this on each Fandom wiki you use."

### 9. website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html (4 edits)
- :187 bullet -> `<li><strong>Element Zapper for the embedded Twitch box (a Pro feature):</strong> Right-click the edge of the Twitch box, choose <strong>Hide distracting element on this page</strong>, then click the edge again. A click on the video itself hides the wrong thing. Zaps apply to the wiki you zapped on, so repeat this on each game&rsquo;s wiki.</li>` (AT3)
- :212 paragraph -> AT4 final: "Sweepr DeepBlock blocks Google&rsquo;s and pub.network&rsquo;s ad servers before they load. Fextralife embeds the Twitch box itself, so you hide it once on each game&rsquo;s wiki. <em>Indie Wiki Buddy</em> can send you to independent wikis where they exist."
- FAQ :234 h3 -> AT5 final "Do I need to hide the stream on every Fextralife wiki?"
- FAQ :235 answer -> AT6 final "Yes, once per wiki. Each game has its own address, such as <code>eldenring.wiki.fextralife.com</code>, and hidden items are saved per address."

### 10. website/setup/arc-browser-windows-mac.html (5 edits; TR-53: no body or hero swap)
- Intro :174, after the first body date: "has scheduled Arc’s permanent shutdown for December 22, 2026. Here" -> "has scheduled Arc’s permanent shutdown for December 22, 2026 (<a href="https://x.com/arcinternet/status/2113301454597640570" target="_blank" rel="noopener noreferrer" class="text-emerald-700 underline font-semibold">The Browser Company&rsquo;s announcement</a>). Here". Fallback if the reviewer cannot accept the X post ID: link the TechCrunch report instead, `https://techcrunch.com/2026/10/22/arc-browser-sunsets-december-22-as-the-browser-company-doubles-down-on-dia/`, with link text "TechCrunch report". Two independent press reports give the same X post ID.
- Answer :184: delete " (with account data export cutoffs on December 15, 2026)".
- :189 first bullet: "Because Arc desktop apps depend on server authentication, they will stop launching after December 22, 2026. Export pinned tabs and Spaces before December 15, 2026." -> "The Browser Company says Arc stops working on Mac and Windows on December 22, 2026. Export pinned tabs and Spaces before then." (This removes the unsourced server-auth mechanism and the unsourced date.)
- Step :225: "Before December 15, 2026, export" -> "Before December 22, 2026, export".
- FAQ :238: "The Browser Company is shutting down Arc servers and desktop authentication on December 22, 2026 (with data exports closing December 15, 2026)." -> "The Browser Company says Arc stops working on Mac and Windows on December 22, 2026, and Arc accounts close."
- Do NOT touch the pill :172, h1 :173, title, meta or the rest of :174 ("today—and transfer your license seamlessly" stays for a later action, because TR-53 rules out a hero rewrite before the gate).

### 11. website/setup/brave-browser-deepstealth.html (1 edit)
- :189 second bullet text after `<strong>Focused v1.4.1 scope:</strong> `: "SWEEPR Deepblock v1.4.1 does not bundle shopping-review scanners or search-rewrite clutter; its value on Brave is active CMP Reject-All automation, Element Zapper, URL param stripping, and unified Pro sync." -> "On Brave, the part I built is what Shields does not do: click Reject on 160 cookie consent tools, cut 229 tracking tags from links, and zap page elements you pick. There is no shopping-review scanner." (This is the AT5 final plus the honest "no shopping-review scanner" limit that the action asks to keep.)

### 12. website/videos/auto-reject-cookie-banners.html (1 edit)
- :162: "00:50: You can read the article straight away with no pop-up and no leftover tracking cookies." -> "00:50: Here's this site's cookie list after Reject All. You can check your own in DevTools, under Application, then Cookies." (AT9)

### 13. website/videos/test-lab-8-of-8-walkthrough.html (3 patterns, 6 occurrences)
- Meta :15, og :25, twitter :30 and VideoObject `description` :52 (same string, replace all 4): "Watch a live 0 to 100 adblock test run in Chrome checking video ads, tracker beacons, bait boxes, and anti-adblock walls." -> AT10 final "Script: the 8 Test Lab checks run in Chrome with no blocker, then with Sweepr DeepBlock v1.4.1. Video ads, bait boxes and anti-adblock walls." (141 chars). The video is not recorded, so "Watch a live" is unbacked. The JSON-LD copy is kept in step.
- :160 -> "00:15: Checks one to four ask: does the page think its test ad script loaded, does a test Google ad slot say it was filled, does an ad-blocker detector stay quiet, and does a bait ad box keep its normal size."
- :161 -> "00:32: Checks five to eight ask: do the page&rsquo;s own requests for ad files get a harmless reply, does a test video ad finish at once, is Sweepr DeepBlock&rsquo;s video ad stand-in switched on, and is a test &quot;turn off your ad blocker&quot; wall removed."
- Deliberate deviation from the AT7/AT8 finals: those say check 4 tests "do empty ad boxes collapse", check 5 tests "hidden tracker requests" and check 7 tests "a YouTube ad break". The Test Lab code does none of these (see Goal). The new lines describe what the code checks. That is house-rule 1 (never state unbacked facts), which comes before the "prefer finals" rule.

## Guardrails to honour (quoted)
- TR-58: "Now: remove 'Playwire' from the CurseForge meta (no rule file contains it) ... The protected investing-tradingview page is untouched."
- TR-124: "Change only the step 2 sentence at :222 so it says zaps apply to the wiki you zapped on. Title, h1, slug and the 301 targets stay. Ship now."
- TR-127: "Approve the v1.4.1 tokens, the zap-scope sentence and removal of the ABP-protection clauses (:187, :212). Remove 'notorious' as a single-word cut. Reject the AT1-AT2 intro and answer rewrites until after the gate with a 14-day GSC CTR baseline. Keep title, h1, slug."
- TR-53: "Arc: no body or hero swap before the ~24 Dec gate; after it, keep slug and title, and swap the body only once Arc updates actually stop."
- TR-54: "Change the static 'Last verified 4 Dec 2026 (v1.4.1 release tests)' card to say the release tests were not run on crunchyroll.com ... Keep the card, date and position."
- Protected winner (Fandom): title, h1, slug, intro (:169), answer (:175), 301 targets unchanged. No other body copy.
- Keep `id="glueVerifiedText"` and `id="glueStatusCard"` (tier1 T1-11 checks these ids exist on some routes; the strict format regex is only applied to `/`).

## Explicitly NOT to change (other actions or lanes own these; avoids merge conflicts)
- Fandom `v1.4.0` tokens and "notorious" (P0-27, lane L5), and the Fandom intro/answer (TR-127 rejects them before the gate).
- X guide :194 "14 other click IDs" (P0-27, L5). Arc :189 second bullet "form-dirty" (P0-26, L5). Note: Arc :189 is one physical line holding both bullets, and Fandom :221/:222 are next to each other. Expect a trivial git merge conflict with L5 on those lines. The owner or the merge step keeps both edits.
- Test Lab page and nav "8/8" (P0-8, L4). Test Lab video 00:46 "100 out of 100" line, "Verbatim Transcript" heading, and VideoObject existence (not in this action's fix list).
- Any titles, h1s, slugs, canonicals, sitemap, IndexNow, noindex on /videos/* (held route stays noindex).
- `abp_filter_list.txt` mentions on pages outside the 13 targets (benchmarks, tiktok, soundcloud, x-twitter-feed solution, roblox, uk-news), and Playwire on `solutions/nexus-mods-...` and the `solutions/index.html` cards :240/:244. These are out of scope. The reviewer's leftover grep should be limited to the 13 target files.
- Analytics events, funnel params, Stripe/checkout code.

## Tests to run
1. Apply check: the apply script prints OK. Then `git -C /home/claude/wt/L6 diff --stat` shows exactly 13 files.
2. Leftovers (all must print 0 or nothing):
   - `grep -c "abp_filter\|ABP" website/guides/how-to-block-reddit-sponsored-promoted-posts-in-feed.html website/solutions/{crunchyroll-anime-streams-block-video-ads,espn-sports-streaming-block-video-ads,fandom-game-wikis-reduce-browser-ram-usage}.html`
   - `grep -ci playwire website/solutions/curseforge-gaming-mods-stop-malvertising-popunders.html`
   - `grep -c "December 15\|server authentication" website/setup/arc-browser-windows-mac.html`
   - `grep -c "across all Fandom\|domain-wide selector" website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html website/solutions/fextralife-game-wikis-stop-malvertising-popunders.html`
   - `grep -c "live 0 to 100\|no leftover tracking cookies\|unified Pro sync" website/videos/*.html website/setup/brave-browser-deepstealth.html`
   - `git -C /home/claude/wt/L6 diff -U0 | grep '^+' | grep -c '—'` must be 0 (no new em-dashes).
3. Protected winner check: `git -C /home/claude/wt/L6 diff website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html` touches only lines 187, 201, 212, 222. `<title>`, `<h1>` and canonical are unchanged.
4. JSON-LD still parses on the CurseForge and Test Lab video pages: run a small node script that extracts every `<script type="application/ld+json">` block from those two files and runs `JSON.parse` on it.
5. `node scripts/technical-seo-audit.mjs` (no new errors versus a baseline run on a clean stash; meta lengths 117 and 141 are in the 50-170 range).
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (regression only; no JS changed. Ignore E20 and Safari packaging).
8. Optional (HTML-only change, no template/server change): `node tests/e2e-seo-master/run-all.mjs --tier=1` to confirm T1-11 and T1-16 (VideoObject on /videos/*) still pass.

## Owner steps
- None needed for the code. Optional: open the Arc link once in a browser to confirm the X post is The Browser Company's sunset announcement. The planner confirmed the ID only from two press articles because the sandbox cannot reach x.com. If it is wrong, use the TechCrunch fallback URL above.
- After merge, resolve the expected small conflicts with lane L5 (P0-26/P0-27) on Arc :189 and Fandom :221-222 by keeping both edits.

## Pages likely to change grade (conservative)
None is expected to change letter grade. Each page keeps many other Fail items: FKGL 11-14, buried answer boxes, "Verified" badges and mock-up captions, CTA copy and Hick's Law. Resolved labels to record (grade stays):
- guides__how-to-block-reddit-sponsored-promoted-posts-in-feed (D): "Focus on User Outcomes, Not Features", "Mental Model".
- guides (C): "Information Scent".
- guides__how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter (C): "Front-Load Information" (honest-limit item).
- guides__how-to-stop-temu-shein-scam-popups-and-tracking (C): "Front-Load Information" (no scam-store detector item).
- solutions__fandom-game-wikis-reduce-browser-ram-usage (D): "Error Prevention".
- solutions__curseforge-gaming-mods-stop-malvertising-popunders (D): TR-58 Playwire SERP claim (technical SEO).
- solutions__crunchyroll, espn, fextralife (D), setup__arc (D), setup__brave (C), videos__auto-reject-cookie-banners (F), videos__test-lab-8-of-8-walkthrough (F): the specific aiTells listed above. No grade change; the F video pages are F because they have no recording.
