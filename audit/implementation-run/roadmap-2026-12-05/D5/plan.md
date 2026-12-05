# D5 Protected pages: plan

Package: D5 (owner decision 15, DECISIONS.md, 5 Dec 2026). Worktree: `/home/claude/wt/DEC` (branch `owner-decisions`).
Owner decision 15 (verbatim intent): "Protected pages → APPROVED: fix leftover 'Verified', 'Free Extension', '8/8', 'SWEEPR Deepblock' wording and remove decorative pills on 1337x, Fandom, GeeksforGeeks, Investing-TradingView, Thorium, Brave-macOS." D5 scope in DECISIONS.md also names: 1337x:141 Test Lab line (P1-24), iOS/Safari in 1337x JSON-LD operatingSystem (P0-12), investing meta/og/twitter/JSON-LD "AI slop" description (P0-7), the 1337x 360px overflow (P1-22). This overrides the TR-58/118/119/120/122/127/128/131/133 holds for these items only (record this in exec.md).

Hard limits (unchanged): `<title>` and `<h1>` text byte-identical, slug, canonical, robots (`index, follow`), hreflang and primary keyword unchanged on all 6 pages. No sitemap/IndexNow change. No `git stash`.

## 0. Precondition

`git -C /home/claude/wt/DEC status --short` must be clean before you start. When this plan was written (12:4x UTC) the tree held uncommitted D4 work (faq deletions, server.js, scripts/faq-next-steps.mjs, OPERATOR_CHECKLIST, data/). Packages run one at a time: if those are still uncommitted, stop and report `EXEC_BLOCKED D5 D4 not committed` rather than mixing them into D5 or discarding them.

## 1. Leftovers gathered (source -> what is still open on the 6 pages)

| Source | Open item | Page(s) |
|---|---|---|
| P0-10 result + conflict-CL-notes-winners.md (C1, C2) | "Verified" gallery h2, store-slide captions without "Store mock-up: ", "verifying" Task Manager caption | fandom, investing; geeksforgeeks captions (TR-128 only allowed the h2) |
| P0-10 plan (left for P2-2) / aiTells AT19, AT18 | "Related Verified Guides &amp; Solutions" h2 | fandom, geeksforgeeks |
| aiTells 1337x AT21 | "Explore verified 2026 ... configurations" intro sentence | 1337x |
| P0-13 result + conflict file (C1, C2) | "Install Free Extension" CTA (fandom :303), "Free Extension" nav link (1337x :95) | fandom, 1337x |
| P0-12 result / OWNER-STEPS §7 | JSON-LD `operatingSystem` lists iOS and Safari | 1337x |
| P0-7 result / OWNER-STEPS §7 | meta, og, twitter and TechArticle description "Hide sponsored clutter, AI slop, ... Passes 8/8 ..." | investing |
| P0-8 result / OWNER-STEPS §7 | "8/8" copy: hero p, bullet label, table cell, step 3 link, FAQ answer, Next Steps card | investing; Next Steps card on brave-macos and thorium |
| P1-24 result / OWNER-STEPS §7 | 1337x:141 (now :159) "run the 8-check Test Lab to confirm full DeepStealth protection" (false: the lab no longer checks for this extension, and Sweepr DeepBlock currently shows "Detected" on check 6) | 1337x |
| P1-18 result / OWNER-STEPS §7 | "SWEEPR Deepblock" in meta description, og:site_name, og/twitter description, author meta, JSON-LD name/alternateName/description/breadcrumb | all 6 |
| P2-2 result | 5 decorative pills per page (eyebrow, "v1.4.1 Architecture", browser list, "Verified Research", CTA "Sweepr DeepBlock v1.4.1"); add "Works in Chrome, Edge, Brave, Opera and Firefox." where the setup section does not name all five | fandom, geeksforgeeks, investing |
| Owner decision 15 (Thorium, Brave-macOS pills) | eyebrow div, "ARM64 Native" / "Chromium 116+ MV3", "4 Steps" / "3 Steps", CTA "Sweepr DeepBlock v1.4.1" | brave-macos, thorium |
| aiTells 1337x AT1 | "Sweepr DeepBlock v1.4.1 • 2026 Verified Guide" eyebrow pill | 1337x |
| P1-22 result | `<main>` 18px wider than a 360px screen | 1337x |

Root cause of the 1337x overflow (measured with headless Chrome, 5 Dec): `style.css` makes `body` a flex column; `<main style="max-width:960px;margin:0 auto;...">` has auto side margins, so in the flex cross axis it shrinks to its min-content width (378px) instead of stretching. At 320 every child sticks out; at 360 `<main>` is 0..378. Fix: `main { width: calc(100% - 48px); }` in the page's existing head `<style>` block. Measured on a copy: 0 overflow at 320/360/390/768/1440; desktop box unchanged (216..1224 at 1440). CSS only, no markup change.

## 2. How to apply

A helper with every before/after string below is at `.audit-cache/impl/D5/apply_d5.py`. It checks each "before" occurs exactly the expected number of times and writes nothing if any check fails.

```
cd /tmp && python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/D5/apply_d5.py /home/claude/wt/DEC          # dry run: every line must say OK
cd /tmp && python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/D5/apply_d5.py /home/claude/wt/DEC --apply
```
Dry run on the current tree (planner, 5 Dec): 45 OK lines (43 HTML edit checks, the notes.md row, registry 6/6). The edits are listed below so the reviewer can check them without the script. 8 files change: the 6 pages, `notes.md`, `audit/content-ux-audit/protected-registry.json`.

### Brand recasing rule (all 6 pages)
Replace `SWEEPR Deepblock` with `Sweepr DeepBlock` everywhere in the file EXCEPT inside:
- `<title>...</title>`, `<meta property="og:title" ...>`, `<meta name="twitter:title" ...>` (keep identical to the title; brave-macos's title ends `| SWEEPR Deepblock`, thorium's ends `| SWEEPR`: both stay byte-identical),
- any `data-cta-text="..."` value (P1-18 pinned these so GA4 `cta_text` grouping does not break).

Expected replacements: 1337x 6 (meta description, og:site_name, og:description, twitter:description, BreadcrumbList item 3 name, SoftwareApplication name), fandom 7, geeksforgeeks 7, investing 7 (author, og:site_name, SoftwareApplication name, 4 alternateName), brave-macos 11, thorium 11. Left afterwards: 1337x 2 (data-cta-text), investing 1 (data-cta-text), brave-macos 3 (title, og:title, twitter:title), others 0.

Note: the shared `@id ".../#software"` entity is still named "SWEEPR Deepblock" on ~87 non-protected pages. That is the P1-18 owner step for registry/held heads and is out of D5 scope; a per-page name difference does not break the markup.

### 2.1 website/solutions/1337x-torrent-indexer-block-video-ads.html
1. Head `<style>` (P1-22 follow-up). Before:
   ```
       main footer > div:not([style]) { color: #94a3b8; }
     </style>
   ```
   After:
   ```
       main footer > div:not([style]) { color: #94a3b8; }
       /* D5 (P1-22 follow-up, owner-approved): body is a flex column in style.css, so the auto side margins
          shrink the main element to its content (378px) on 320-360px screens. Fill the width minus the 48px side padding;
          the inline max-width:960px still caps it on wider screens. */
       main { width: calc(100% - 48px); }
     </style>
   ```
   (Do not write the literal string `<main>` in the comment: the e2e harness `extractMainHtml` and word-count tools look for `<main`.)
2. Recasing as above (6).
3. JSON-LD: `"operatingSystem":"Windows, macOS, iOS, Android, Chrome, Edge, Firefox, Safari, Brave, Opera"` -> `"operatingSystem":"Windows, macOS, Android, Chrome, Edge, Firefox, Brave, Opera"` (Android stays: Firefox for Android is live).
4. Header nav: `text-decoration:none;font-weight:600;">Free Extension</a>` -> `text-decoration:none;font-weight:600;">Download</a>` (aiTells AT20 critic final "Download"; it matches the `/download` target, which is not `?install=1`. This page loads no nav.js, so no GA4 `cta_text` changes.)
5. Delete the whole line `    <span style="display:inline-block;background:rgba(16,185,129,0.15);color:#10b981;padding:4px 12px;border-radius:999px;font-size:0.8rem;font-weight:700;margin-bottom:12px;">Sweepr DeepBlock v1.4.1 • 2026 Verified Guide</span>` (AT1 final: delete the pill).
6. Setup step 3: `Open 1337x Torrent & P2P Indexer or run the <a href="/tools/test-lab">8-check Test Lab</a> to confirm full DeepStealth protection.</li>` -> `Open 1337x Torrent & P2P Indexer, or run the <a href="/tools/test-lab">8-check Test Lab</a> to test your ad blocker in this browser.</li>` (closes the P1-24 :141 item; matches the audit fix "run the adblock test in your browser"; no claim that it confirms protection).
7. Delete the whole line `      <p style="color:#94a3b8;font-size:0.92rem;margin:0 0 16px;">Explore verified 2026 Sweepr DeepBlock configurations across popular platforms, browsers, and privacy benchmarks:</p>` (AT21 final: delete the sentence only; the 23-card grid stays).

Not changed on 1337x: `<title>`, `<h1>`, meta description apart from the brand casing, the "Anti-Detection Check: ... 8-Point Adblock &amp; Anti-Detection Test Lab" bullet (no 8/8; TR-122 already applied), the benchmark table, "62%", the CTA paragraph, "Install Browser Extension", data-cta-text values, the related grid. TR-120 checks (measured on a copy): main-text words 1032 -> 1015 (-1.6%, inside +/-5%); "1337x ads" 3 -> 3; "1337x" 14 -> 14.

### 2.2 website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html
1. Recasing (7).
2. Delete the 5 pill lines matching the P2-2 regex `^[ \t]*<span class="inline-flex items-center px-2\.5 py-0\.5 rounded-full text-\[11px\] font-bold bg-emerald-100 text-emerald-800(?: shrink-0)?">[^<]*</span>[ \t]*\n`: "v1.4.1 • Fandom Bloat &amp; Indie Wiki Guide", "v1.4.1 Architecture", "Chrome • Edge • Brave • Opera • Firefox", "Verified Research", "Sweepr DeepBlock v1.4.1". Leave the wrapper divs.
3. After
   ```
           <h2 class="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">Step-by-Step Setup on Supported Desktop &amp; Firefox Android Browsers</h2>
         </div>
   ```
   insert `      <p class="text-sm text-gray-700 mb-3">Works in Chrome, Edge, Brave, Opera and Firefox.</p>` (same line P2-2 added on 25 pages; step 1 here names no browsers, so the pill was the only place they were named).
4. `>Verified Product &amp; Network Captures</h2>` -> `>Mock-ups and captures (none taken on Fandom)</h2>` (AT14 final; keep `id="verifiedCapturesHeading"`).
5. `>Chrome Task Manager (Shift+Esc) verifying low extension memory while background tabs hibernate.</figcaption>` -> `...showing low extension memory...` (same wording P0-10 used on the other pages).
6. `>Tab & RAM Tamer snoozing idle tabs alongside 229-parameter URL tracker stripping.</figcaption>` -> `>Store mock-up: Tab & RAM Tamer snoozing idle tabs alongside 229-parameter URL tracker stripping.</figcaption>` (slide-5 is a store slide).
7. `>Before and after view showing clean web pages with ad slots and consent overlays removed.</figcaption>` -> `>Store mock-up: Before and after view showing clean web pages with ad slots and consent overlays removed.</figcaption>` (slide-1).
8. Closing CTA: `no-underline">Install Free Extension</a>` -> `no-underline">Start 7-Day Free Trial</a>` (AT7; same label TR-131 put on geeksforgeeks; href `/download?install=1` unchanged).
9. `>Related Verified Guides &amp; Solutions</h2>` -> `>More game wiki and tab memory guides</h2>` (AT19 final; the 4 cards are Fextralife, CurseForge, the RAM guide and the RAM calculator).

### 2.3 website/solutions/geeksforgeeks-dev-portals-block-video-ads.html
1. Recasing (7).
2. Delete the 5 pill lines (same regex): "v1.4.1 • GeeksforGeeks Distraction Shield", "v1.4.1 Architecture", "Chrome • Edge • Brave • Opera • Firefox", "Verified Research", "Sweepr DeepBlock v1.4.1".
3. Insert the same "Works in Chrome, Edge, Brave, Opera and Firefox." line after the same setup h2 wrapper (step 1 names no browsers).
4. `>Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.</figcaption>` -> `>Store mock-up: Pre-roll and mid-roll video ad scripts intercepted cleanly in desktop web browsers.</figcaption>` (slide-2).
5. `>Before and after view showing clean web pages with ad slots and consent overlays removed.</figcaption>` -> `>Store mock-up: Before and after ...` (slide-1).
6. `>Related Verified Guides &amp; Solutions</h2>` -> `>More coding and study site guides</h2>` (AT18 final; cards: developer portals, student study hubs, Quora, anti-adblock guide).
(The gallery h2 already reads "Mock-ups and captures (none taken on GeeksforGeeks)"; the CTA already reads "Start 7-Day Free Trial".)

### 2.4 website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html
1. Description, 4 occurrences (meta description, og:description, twitter:description, TechArticle JSON-LD `description`):
   Before: `Hide sponsored clutter, AI slop, and malvertising redirects on Investing.com and TradingView charts. Passes 8/8 MV3 anti-detection checks and auto-rejects cookie banners across 160 CMPs.`
   After: `Hide sponsored clutter and malvertising redirects on Investing.com and TradingView charts. Blocks ad hosts before they load and auto-rejects cookie banners across 160 CMPs.` (172 chars, was 186; keeps the opening phrase and title keywords "sponsored clutter" and "malvertising redirects"; drops the unshipped AI-slop claim and the 8/8 claim. "AI slop" stays only in the slug, which is protected.)
2. Recasing (7). The step 1 `data-cta-text="SWEEPR Deepblock v1.4.1"` stays.
3. Delete the 5 pill lines: "v1.4.1 • Investing &amp; TradingView Clean Charts Guide", "v1.4.1 Architecture", "Chrome • Edge • Brave • Opera • Firefox", "Verified Research", "Sweepr DeepBlock v1.4.1". No browser line needed: step 1 already names Chrome, Microsoft Edge, Brave, Opera and Firefox. Do NOT touch the glueStatusCard "v1.4.1 Live" pill (`rounded-full bg-emerald-700`, site-wide card, P0-9/TR-132).
4. Hero p: `36,019 static Manifest V3 declarativeNetRequest rules, auto-rejects cookie consent banners across 160 CMP frameworks, and passes 8/8 anti-detection checks.</p>` -> `36,019 static Manifest V3 declarativeNetRequest rules and auto-rejects cookie consent banners across 160 CMP frameworks.</p>`
5. Bullet: `<li><strong>Live 8/8 Anti-Detection Verification:</strong> Audit your browser setup` -> `<li><strong>Anti-Detection Check:</strong> Audit your browser setup` (same label as the 1337x bullet).
6. Table: `>Clean Verified Chart View (36,019 Static DNR Rules)</td>` -> `>Clean Chart View (36,019 Static DNR Rules)</td>`; `>Pre-DOM DNR + DeepStealth (8/8 Test Lab Pass)</td>` -> `>Pre-DOM DNR + DeepStealth</td>`. (Do not write "Passes the 8-check Test Lab" as AT9 drafted: P1-24 found Sweepr DeepBlock currently shows "Detected" on check 6, so that would be false.)
7. Step 3: `Reload Investing Charts &amp; Verify:</strong> Open Investing.com or TradingView, hide any first-party promo banner with Element Zapper, and confirm protection in the <a href="/tools/test-lab" class="text-emerald-700 font-semibold hover:underline">8/8 Live Test Lab</a>.</li>` -> `Reload Investing Charts &amp; Test:</strong> Open Investing.com or TradingView, hide any first-party promo banner with Element Zapper, and test your ad blocker in the <a href="/tools/test-lab" class="text-emerald-700 font-semibold hover:underline">8-check Test Lab</a>.</li>`
8. `>Verified Screenshots on Financial &amp; Chart Tabs</h2>` -> `>Mock-ups and captures (none taken on Investing.com)</h2>` (AT17 final; conflict C2).
9. `>Chrome Task Manager (Shift+Esc) verifying low extension memory while idle symbol tabs hibernate.</figcaption>` -> `...showing low extension memory while idle symbol tabs hibernate.</figcaption>`
10. `>Automatic Reject All cookie consent handling across 160 CMPs without breaking chart scroll.</figcaption>` -> `>Store mock-up: Automatic Reject All cookie consent handling across 160 CMPs without breaking chart scroll.</figcaption>` (slide-3). The slide-4 caption already says "Store slide, not taken on Investing.com"; leave it.
11. FAQ: `(desktop and Firefox Android), passing all 8/8 anti-detection checks without blocking live chart data WebSockets.</p>` -> `(desktop and Firefox Android), without blocking live chart data WebSockets.</p>`
12. Next Steps card 1 (exact two lines):
    Before:
    ```
              <div class="text-base font-bold text-gray-900">Run 8/8 Adblock Test Lab &rarr;</div>
              <p class="text-gray-600 m-0 leading-relaxed">Test if ads and trackers leak in your browser right now.</p>
    ```
    After (the wording P0-8/P1-24 put on the other 9 cards of this layout):
    ```
              <div class="text-base font-bold text-gray-900">Run the 8-check Test Lab &rarr;</div>
              <p class="text-gray-600 m-0 leading-relaxed">4 blocking and 4 stealth checks. None look for Sweepr DeepBlock itself. For a second opinion, try d3ward toolz.</p>
    ```
    Keep the "1. Verify Now" kicker, href and classes.

### 2.5 website/setup/brave-macos-apple-silicon.html
1. Recasing (11: meta description, author, og:site_name, og:description, twitter:description, SoftwareApplication name, 4 alternateName, TechArticle description). `<title>`, og:title, twitter:title keep `| SWEEPR Deepblock`.
2. Delete the eyebrow line `      <div class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">macOS Apple Silicon (M1–M4) • Unified Memory</div>` (repeats the h1 and subhead).
3. Delete 3 pill lines (same regex): "ARM64 Native" (the h2 says "Native ARM64 Chromium Execution"), "4 Steps" (the list shows 4 steps), "Sweepr DeepBlock v1.4.1" (CTA).
4. Next Steps card 1: same two-line before/after as 2.4 item 12.
Do NOT touch the glueStatusCard ("Last verified 4 Dec 2026 (v1.4.1 release tests)", "v1.4.1 Live", "8-point adblock test lab": site-wide CL-2026-12-04/TR-132 card), the hero button "Verify in Live Test Lab" or step 4 "Live Anti-Detection Test Lab" (no Verified/8/8/Free claim; label unification is a P0-8 follow-up, not owner decision 15).

### 2.6 website/setup/thorium-chromium-browser.html
1. Recasing (11; same set as brave-macos). `<title>`, og:title and twitter:title end `| SWEEPR` and contain no "SWEEPR Deepblock", so they are untouched.
2. Delete the eyebrow line `      <div class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">Chromium Fork • MV2 vs MV3 &amp; Security Advisory</div>`.
3. Delete 3 pill lines: "Chromium 116+ MV3" (step 1 already says "116 or newer" with the manifest minimum), "3 Steps", "Sweepr DeepBlock v1.4.1".
4. Next Steps card 1: same as 2.4 item 12.
Same do-not-touch list as brave-macos.

### 2.7 notes.md (TR-45 annotation row for P0-13)
Before: ``/solutions/geeksforgeeks-dev-portals-block-video-ads` "Install Free Extension" to "Start 7-Day Free Trial" (TR-45, TR-131).``
After: ``/solutions/geeksforgeeks-dev-portals-block-video-ads` and `/solutions/fandom-game-wikis-reduce-browser-ram-usage` "Install Free Extension" to "Start 7-Day Free Trial" (TR-45, TR-131; Fandom by owner decision 15, D5).``
(Fandom's CTA fires `extension_install_started` with `cta_text`, so it joins the existing split. The Next Steps test-lab card text on investing/brave/thorium changes `cta_click.cta_text`; P0-8's ship-day GA4 annotation already covers Test Lab link labels.)

### 2.8 audit/content-ux-audit/protected-registry.json (registry change log)
- For the 6 `seo` entries `SEO-solutions__1337x-...`, `SEO-solutions__fandom-...`, `SEO-solutions__geeksforgeeks-...`, `SEO-solutions__investing-tradingview-...`, `SEO-setup__brave-macos-apple-silicon`, `SEO-setup__thorium-chromium-browser`: set `metaDescription` to the file's meta description after the edit. 5 of 6 baselines were already stale (v1.4.0, "in native C++ DNR"); geeksforgeeks is unchanged. `title`, `h1`, `slug`, `canonical`, `robots`, `hreflang`, `schemaTypes`, `rule` unchanged.
- Append changelog entry `CL-D5-2026-12-05` (source "Owner decision 15 (impl/DECISIONS.md, 5 Dec 2026); impl/D5/plan.md"; summary in the script).
- Serialisation: `json.dumps(reg, indent=1, ensure_ascii=False)`, no trailing newline (matches the file byte-for-byte when unchanged).

## 3. Guardrails and what NOT to change

- Owner decision 15 + D5 scope supersede the TR-58/TR-118/TR-119/TR-120/TR-122/TR-127/TR-128/TR-131/TR-133 holds for exactly these items. Write that in exec.md. Everything else those rulings froze stays frozen.
- ROLES rule 2 / DECISIONS D5: `<title>` and `<h1>` byte-identical; slug, canonical, robots, hreflang and primary keyword unchanged. TR-120 ("Keep '1337x ads' keyword count and total word count within +/-5%") still met.
- TR-118: 1337x keeps its own template; the overflow fix is CSS in the existing head `<style>` block only. No template port.
- TR-132 / CL-2026-12-04: do not touch the glueStatusCard on investing, brave-macos, thorium (its "Last verified 4 Dec 2026", "v1.4.1 Live" and "8-point adblock test lab" are the approved static card).
- P0-10: keep `id="verifiedCapturesHeading"` and `aria-labelledby` (insert-proof-captures.mjs targets it). Keep image src/srcset/alt.
- ROLES rule 5: hrefs, `?install=1`, `?plan=`, `data-cta-text` values and event names unchanged.
- Rule 3: no sitemap, IndexNow, robots or noindex change.
- House style for new copy: no em-dashes, no hype; "Store mock-up: " prefix and "Mock-ups and captures (none taken on X)" reuse P0-10's approved wording.
- Not in D5 (leave, do not fix): 1337x benchmark table numbers and "62%", "VPN overlay banners" in the 1337x meta, the investing "250ms-800ms DOM delay" cell, CTA paragraphs, FKGL rewrites, "Verify in Live Test Lab"/"Live Anti-Detection Test Lab" labels, Next Steps order, geeksforgeeks long code tokens overflowing the answer box at 320/360 (pre-existing, `sc` only, no page scroll), generator templates (`scripts/build-category-hubs.mjs` "Download Free Extension", `scripts/faq-next-steps.mjs` "Run 8/8 Test Lab", `scripts/sync-geo-and-llms.mjs` testLabScore), the ~87 non-protected heads that still say "SWEEPR Deepblock".

## 4. Tests

1. Dry run then `--apply` (section 2). Every line must say OK.
2. Title/h1/robots/canonical identical vs HEAD for the 6 pages:
   ```
   cd /home/claude/wt/DEC && for f in website/solutions/1337x-torrent-indexer-block-video-ads.html website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html website/solutions/geeksforgeeks-dev-portals-block-video-ads.html website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html website/setup/brave-macos-apple-silicon.html website/setup/thorium-chromium-browser.html; do for re in '<title>[^<]*</title>' '<link rel="canonical"[^>]*>' '<meta name="robots"[^>]*>' '<meta property="og:title"[^>]*>' '<meta name="twitter:title"[^>]*>'; do diff <(git show HEAD:$f | grep -oE "$re") <(grep -oE "$re" $f) >/dev/null || echo "CHANGED $f $re"; done; diff <(git show HEAD:$f | tr -d '\n' | grep -oE '<h1[^>]*>.*</h1>') <(tr -d '\n' < $f | grep -oE '<h1[^>]*>.*</h1>') >/dev/null || echo "H1 CHANGED $f"; done
   ```
   Expect no output.
3. Leftover greps (from `/home/claude/wt/DEC/website`, on the 6 files): `8/8`, `Free Extension`, `AI slop`, `Verified Research`, `Related Verified`, `Verified Guide`, `Explore verified`, `verifying`, `rounded-full text-\[11px\]`, `iOS`, `Safari","`, `confirm full DeepStealth` -> 0 each. `grep -o 'SWEEPR Deepblock'` counts: 1337x 2, investing 1, brave-macos 3, others 0. `grep -i verified` may only show `verifiedCapturesHeading` and `glueVerifiedText`/"Last verified 4 Dec 2026".
4. JSON-LD parses and tags balance on the 6 files (`json.loads` every `application/ld+json` block; `<div`/`</div>`, `<span`/`</span>`, `<p`/`</p>`, `<section`/`</section>` counts equal and the same deltas as the removed/added lines).
5. 1337x render: `cd /tmp && python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/D5/probe_overflow.py /home/claude/wt/DEC/website solutions/1337x-torrent-indexer-block-video-ads.html -` -> `wide` empty and `main` = [0,w] at 320/360/390/768, `[216, 1224]` at 1440. Run the same probe on the other 5 pages: `wide` empty at every width (geeksforgeeks `sc` entries at 320/360 are pre-existing).
6. 1337x TR-120 counts: main text words within +/-5% of HEAD (planner measured 1032 -> 1015), "1337x ads" 3, "1337x" 14 (strip `<script>`/`<style>`, take `<main ...>...</main>`).
7. `node scripts/technical-seo-audit.mjs` (PASS), `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`, `node scripts/schema-pricing-parity-audit.mjs` (0 errors, 1 known £89.97 warning).
8. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 Windows-only fails).
9. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4`. Planner ran tiers 1 and 3 on a throwaway worktree with these edits: only the known :4173 failures (T1-28, T3-18). Other known: T2-32, T4-09. T1 protected-winner title checks and the 1337x body-link check passed.
10. `python3 -c "import json;json.load(open('/home/claude/wt/DEC/audit/content-ux-audit/protected-registry.json'))"` and confirm 6 metaDescription values equal the files' meta descriptions.
11. Before commit: `git -C /home/claude/wt/DEC checkout -- data/ && rm -rf /home/claude/wt/DEC/extension/_metadata`; `git status` shows only the 8 files.

## 5. Owner steps left after D5

None for these items on the 6 pages. Still open elsewhere (not D5): GA4 ship-day annotations (P0-8, P0-13 row now incl. Fandom), P1-18 recasing of non-protected/held heads, store extName and generator templates, P1-24 real-browser score run, P1-17 proof captures (`protected` flag), the held walkthrough title (P0-8).

Proposed result.json updates for the reviewer (DECISIONS: "status → done where nothing is left for the owner, otherwise keep partial with the remaining ownerStep only"):
- P0-10: partial -> done, ownerStep null.
- P0-12: stays partial; ownerStep -> "Check the new browser list wording in terms.html." (drop the 1337x JSON-LD part; if D1 already covered terms, done).
- P0-13: stays partial; ownerStep -> "On deploy day replace PENDING in the notes.md P0-13 row with the live date and add a GA4 annotation so extension_install_started by cta_text is split (TR-45); the row now includes the Fandom CTA." (drop the conflict ruling).
- P0-7: stays done; ownerStep drops the investing meta/og/twitter/JSON-LD tribunal clause; keep GA4/CRM annotation and the Roblox/MangaDex slug decision.
- P0-8: stays done; ownerStep drops the investing/brave-macos/thorium tribunal clause; keep the held walkthrough title, testLabScore with P1-23/P1-24, and the GA4 annotation.
- P1-18: stays partial; ownerStep narrows to "...get a tribunal ruling before recasing 'SWEEPR Deepblock' in non-protected registry/held page heads, store extName and generator templates" (protected winners done in D5).
- P1-22: partial-in-note/done -> done, ownerStep null (1337x overflow fixed).
- P1-24: stays blocked (real-browser run, Cloudflare purge, dated table, GA4); drop "ask the tribunal to rule on 1337x:141".
- P2-2: partial -> done, ownerStep null.
- OWNER-STEPS.md §7 (for D6): remove the P0-10, P0-13, P0-12 and P1-24 lines; trim the P1-18, P0-8 (keep the held walkthrough title) and P0-7 lines; keep P1-17.

## 6. Grades (conservative)

No letter grade changes: each page keeps larger content and proof issues (unsourced benchmark numbers and "62%" on 1337x, FKGL 12-15, rule-ID heavy copy, no real on-site captures, investing "250ms-800ms" row, brave/thorium Choice Overload and Next Steps order).
- 1337x (F -> F): resolved "eyebrow pill" (AT1), "header nav link 'Free Extension'" (AT20), "related intro" (AT21), "Cognitive Bias: Test Lab presented as proof at :141", "Safari and iOS presented as available" (JSON-LD part), "'SWEEPR Deepblock' ... throughout" (casing part of the voice issue; first-person voice still open, so do not list the whole contentIssue).
- fandom (D -> D): resolved AT7 "Install Free Extension", AT8 eyebrow pill, AT13 "Verified Research", AT14 screenshot h2, AT19 related h2, conflict C1 captions.
- geeksforgeeks (D -> D): resolved AT7 eyebrow pill, AT12 "Verified Research", AT18 related h2, store-slide captions.
- investing (F -> F): resolved AT12 eyebrow pill, AT16 "Verified Research", AT17 screenshot h2, the "8/8" meta/body/card items (P0-8 follow-up), TR-58 meta "AI slop", deleteList "'v1.4.x Architecture' pill" and "'Verified Research' pill"; "Aesthetic-Usability Effect" only partly (bordered cards remain).
- brave-macos (F -> F), thorium (D -> D): resolved the "Run 8/8 Adblock Test Lab" naming part of "Information Scent" only partly (two other labels remain), and the 11px badge items in "responsive: 3 text elements under 12px" (the 10px nav labels remain, so list it only if the reviewer re-measures 0).
