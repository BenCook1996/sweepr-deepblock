# P2-12 plan: Trim hub heroes and fix misleading hub cards and deals percentages

Lane worktree: `/home/claude/wt/L6` (branch `lane/L6`, HEAD 732e447 P2-10). Worktree was clean when planned.
Guardrails cited by the action: TR-8, TR-9, TR-10.

## 1. Goal and findings closed

| Page slug | Audit issue label | Status after this plan |
|---|---|---|
| guides | uxLawIssues "Hick's Law" (6 equal hero buttons); action "Cut hero to one primary and one secondary action"; deleteList item 1 (4 of 6 hero buttons) | Fixed here |
| solutions | uxLawIssues "Hick's Law" (6 equal hero buttons); action "Cut hero to one primary action"; deleteList item 1 | Fixed here |
| faq | privacyPricing "Hub republishes the false 'stores zero web history' claim" (faq-AT2); privacyPricing "Hub repeats Chrome-only framing of uBOL" (faq-AT3); action "Fix the two misleading cards" | Fixed here, using the SAME strings other lanes already committed (see 2.3) |
| deals | uxLawIssues "Cognitive Bias" (Save 50% / Save 45% have no visible base); action "Show the base for each % saving, or remove the %"; deals-AT6, AT7, AT13; deleteList item 2 | Fixed here (body cards only) |
| solutions__linkedin-feed-ads-block-video-ads | action "Remove the quoted search string from the answer h2" (AT2) | ALREADY DONE in lane L5 by P1-16 (commit c1326c2, identical text "Can an extension hide LinkedIn ads?"). Do NOT edit here (see 2.5). |

## 2. Exact changes

### Cross-lane merge context (read first)
Other lanes have already edited these files. To keep the later merge clean:
- deals.html: lane L1 (P0-17, d163eda) changed lines 15, 25, 30, 32 (meta/og/twitter/JSON-LD; "Save 50%" and "4 apps" are already gone from the meta there). Lane L3 changed lines 35, 55-62; lane L4 changed 113, 154, 208. **Do not touch deals.html head (lines 1-60), line 151, 154, 208.** Edit only lines 171-172 and 186-187.
- solutions/index.html: lane L5 (P0-27) changed lines 15, 25, 30, 36, 168, 169 (h1 count + intro). **Do not touch lines 167-170 or 171** (the trial button). Edit only lines 172-176 so line 170/171 stays an unchanged separator.
- faq/index.html: lane L3 (P0-5, bea4db0) rewrote the history card; lane L5 (P0-27, 909d4a7) rewrote the uBOL card and its JSON-LD answer. Lane L6's own P2-10 moved these cards, so a merge conflict on this region is unavoidable; using byte-identical strings makes resolution trivial.
- linkedin page: lane L5 (P1-16) already changed lines 169-176 and 285. Any L6 edit at 174 would overlap and conflict.

### 2.1 website/guides/index.html (1 file)
Locate (currently lines 171-175, inside `<div class="flex flex-wrap gap-3 pt-2">` after the `Start 7-Day Free Trial` button):
```
      <a href="/tools/test-lab" class="btn px-4 py-3 rounded-xl font-semibold text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 no-underline">Free Adblock Test Lab</a>
      <a href="/tools/browser-ram-calculator" class="btn px-4 py-3 rounded-xl font-semibold text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 no-underline">Browser RAM Calculator</a>
      <a href="/benchmarks" class="btn px-4 py-3 rounded-xl font-semibold text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 no-underline">v1.4.1 Benchmarks</a>
      <a href="/vs/total-adblock" class="btn px-4 py-3 rounded-xl font-semibold text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 no-underline">vs Total Adblock</a>
      <a href="/pricing" class="btn px-4 py-3 rounded-xl font-semibold text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 no-underline">Pricing</a>
```
Replace those 5 lines with ONE line:
```
      <a href="/tools/test-lab" class="inline-flex items-center min-h-[44px] text-sm font-semibold text-emerald-700 underline hover:text-emerald-800">Test your browser first</a>
```
Leave the trial button line (`<a href="/download?install=1" class="btn btn-go ...">Start 7-Day Free Trial</a>`) and the wrapping div unchanged. Copy source: guides audit uxLawIssues Hick's Law fix ("one text link 'Test your browser first'").

### 2.2 website/solutions/index.html (1 file)
Locate (currently lines 172-176, after the `Start 7-Day Free Trial` button at line 171): the same 5 `btn ... bg-gray-100` anchors as in 2.1 (Free Adblock Test Lab, Browser RAM Calculator, v1.4.1 Benchmarks, vs Total Adblock, Pricing; identical markup).
Replace those 5 lines with ONE line:
```
      <a href="/tools/test-lab" class="inline-flex items-center min-h-[44px] text-sm font-semibold text-emerald-700 underline hover:text-emerald-800">Test your current blocker</a>
```
Do not touch the badge (167), h1 (168), intro (169), the div (170) or the trial button (171). Copy source: action fix text.

### 2.3 website/faq/index.html (1 file, 3 edits)
a) History card paragraph (currently line 167, under h3 "Does Sweepr DeepBlock Track Browsing History?"):
- Before: `<p class="text-sm text-gray-700 m-0 max-w-prose">No. Sweepr DeepBlock stores zero web history, and I run zero Meta, Reddit, or Bing ad pixels on this site.</p>`
- After: `<p class="text-sm text-gray-700 m-0 max-w-prose">No. I never see the pages you visit. Filtering runs inside your browser, and the extension never sends a web address to my server.</p>`
  (Byte-identical to lane L3 P0-5. Same meaning as critic final faq-AT2 minus its "Here is exactly what does leave your browser" tail. Verified against code: extension/background.js:672-676 strips url/domain/hostname/path/title keys from telemetry; no other extension fetch sends page URLs.)

b) uBOL card paragraph (currently line 207, under h3 "Sweepr DeepBlock vs uBlock Origin Lite: Which Should I Pick?"):
- Before: `<p class="text-sm text-gray-700 m-0 max-w-prose">Pick free uBlock Origin Lite if you only want Chrome ad blocking. Pick Sweepr DeepBlock if you want cookie clicks, idle tab sleep, and live updates.</p>`
- After: `<p class="text-sm text-gray-700 m-0 max-w-prose">Pick uBlock Origin Lite for a free, open-source ad and tracker blocker. Pick Sweepr DeepBlock if you also want cookie pop-ups rejected, idle tabs put to sleep and rule fixes without a store update.</p>`
  (Byte-identical to lane L5 P0-27. Meets faq-AT3's intent: no "Chrome only" framing, fair to uBOL. "Rule fixes without a store update" = the 100 OTA dynamic rules, a canonical fact.)

c) JSON-LD parity (line 52, FAQPage): inside the single `<script type="application/ld+json">` line, replace ONLY the substring
`"text":"Pick free uBlock Origin Lite if you only want Chrome ad blocking. Pick Sweepr DeepBlock if you want cookie clicks, idle tab sleep, and live updates."`
with
`"text":"Pick uBlock Origin Lite for a free, open-source ad and tracker blocker. Pick Sweepr DeepBlock if you also want cookie pop-ups rejected, idle tabs put to sleep and rule fixes without a store update."`
Use a targeted string replace (python or sed on that exact substring), not a retype of the line. Leave every other answer (including the cancel answer, which lane L2 P1-3 edits) unchanged. The history question is not in this JSON-LD, so nothing else to sync. This is text parity with the visible card, not a new schema change (same precedent as P1-3).

### 2.4 website/deals.html (1 file, 4 lines; TR-8 targeted edits only)
a) Line 171, annual card h2:
- Before: `<h2 class="text-xl font-extrabold text-gray-900">Annual Pro Plan (Save 50%)</h2>`
- After: `<h2 class="text-xl font-extrabold text-gray-900">1 year: £29.99 (about half the cost of paying monthly)</h2>`
  (deals-AT6 final plus "about": 12 x £4.99 = £59.88; £29.99 is 50.1% of that, and year one on monthly is £56.88 with the £1.99 intro, so "about" keeps it exact.)
b) Line 172, annual card body:
- Before: `<p class="text-gray-700 leading-relaxed">Pay £29.99/yr (£2.50/mo equivalent) across 5 devices. Your renewal stays £29.99 flat in Year 2.</p>`
- After: `<p class="text-gray-700 leading-relaxed">£29.99 a year covers 5 devices. That is about £2.50 a month, against £59.88 if you paid £4.99 for 12 months. It renews at £29.99, not more.</p>`
  (deals-AT7 critic final, verbatim. This is the visible base for the old 50%.)
c) Line 186, suite card h2:
- Before: `<h2 class="text-xl font-extrabold text-gray-900">Complete Suite Bundle (Save 45%)</h2>`
- After: `<h2 class="text-xl font-extrabold text-gray-900">Complete Suite: £89.99 a year</h2>`
  (deals-AT13 final h2. The % is deleted rather than given a base: the base would be the £164.97 standalone anchor, whose VPN and Cleaner prices appear nowhere on the site; P0-17 and the home critic already dropped that unbroken-down anchor. So do NOT add the AT13 "Bought separately they cost £164.97 a year" sentence.)
d) Line 187, suite card body:
- Before: `<p class="text-gray-700 leading-relaxed">Get DeepBlock Pro, Sweepr VPN Pro, and Cleaner Pro across 5 devices for £89.99/yr flat.</p>`
- After: `<p class="text-gray-700 leading-relaxed">Sweepr DeepBlock Pro, Sweepr VPN and Sweepr Cleaner on 5 devices.</p>`
  (deals-AT13 final body, first sentence; product names match P0-17's canonical 3-app Suite wording.)

Keep all four card CTAs, hrefs (`/order?plan=annual`, `/download`, `/order?plan=monthly`, `/order?plan=suite_annual`), card order and classes unchanged.

### 2.5 website/solutions/linkedin-feed-ads-block-video-ads.html: NO EDIT
The h2 at line 174 is already "Can an extension hide LinkedIn ads?" on lane/L5 (P1-16, c1326c2), byte-identical to the action's target. Editing line 174 here would overlap L5's hunk (169-176) and conflict at merge. Record it as "done in P1-16 (lane L5)".

Files changed: 4 (guides/index.html, solutions/index.html, faq/index.html, deals.html). Lines: guides -5/+1, solutions -5/+1, faq 3 lines, deals 4 lines.

## 3. Guardrails and things NOT to change
- TR-8 (quoted): "Targeted edits only: fix facts in deals.html:165-188 that differ from CL-notes-SOT (£1.99 first month then £4.99, £19.99 / 6 months, £29.99 / year, £89.99 Suite, 14-day refund, 7-day no-card trial). Keep the CRM 259 structure, 'I' voice and FKGL <= 8.5. No full rewrite. Ship before the ~24 Dec gate." -> Only 4 lines in two cards change; badge, h1, lede (incl. "flat Year-2 renewals"), trial and monthly cards, CTA labels and card order stay.
- TR-9 (quoted): "Title, h1 and meta must keep the 'deals' keyword and state '£1.99 first month, then £4.99' exactly as in CL-notes-SOT. Keep the slug /deals." -> Do not touch deals title, h1, meta, og, twitter or JSON-LD here (meta already fixed by P0-17 in lane L1; title/h1 belong to a later action).
- TR-10 (quoted): "Add /order?plan=six_month ... as a secondary link labelled with its price ('£19.99 for 6 months'). The monthly £1.99 intro offer stays the primary CTA. Ship with the /deals launch at the gate, not before." -> Do NOT add the six_month card/link in this action.
- Do not change sitemap.xml, IndexNow, or the noindex on /deals and /faq/*.
- Do not touch the "Save 50%" pill in the mobile drawer (deals.html:151). It is a sitewide template item (nav.js:289 plus the static copy in 131 HTML files); changing it on one page would split the template. Logged as a follow-up below.
- Do not edit scripts/build-category-hubs.mjs (stale generator that only writes hubs with --force; known from P0-13).
- No protected winner is touched. Keep analytics events and funnel params (`?install=1`, `?plan=`); the test-lab href stays `/tools/test-lab` (cta_click in nav.js:506 binds to any `a`, so tracking continues).
- No em-dashes; brand "Sweepr DeepBlock".

## 4. Tests
1. `node scripts/technical-seo-audit.mjs` (expect same result as baseline; /deals is listed at line 574).
2. `node scripts/schema-pricing-parity-audit.mjs`.
3. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`.
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari).
5. JSON-LD parse: `node -e "const h=require('fs').readFileSync('website/faq/index.html','utf8');for(const m of h.matchAll(/<script type=\"application\/ld\+json\">([\s\S]*?)<\/script>/g))JSON.parse(m[1]);console.log('ok')"`.
6. Leftover greps (all expect 0 in the named file):
   - `grep -c 'Browser RAM Calculator</a>\|v1.4.1 Benchmarks</a>\|vs Total Adblock</a>' website/guides/index.html website/solutions/index.html` -> check none are left in the hero (footer links use different markup; confirm by line number that any hit is outside lines 165-180).
   - `grep -c 'Save 50%)\|Save 45%' website/deals.html` -> 0 (the drawer pill `>Save 50%<` at line 151 is expected to remain).
   - `grep -c 'stores zero web history\|only want Chrome ad blocking' website/faq/index.html` -> 0.
   - `grep -c '—' ` on the 4 changed lines/files' new text -> no new em-dashes.
7. Baseline comparison: if a test fails, compare against a throwaway worktree (`git -C /home/claude/wt/L6 worktree add /tmp/base-P2-12 HEAD`, then `git worktree remove --force /tmp/base-P2-12`). NEVER use git stash.
8. After tests: `git -C /home/claude/wt/L6 status` must show only the 4 files above plus test side-effects in data/ (reviewer discards those).
Tier e2e run not needed: no nav, template, server or JS change.

## 5. Owner / follow-up steps (not blocking this action)
- Sitewide "Save 50%" pill in the mobile drawer (nav.js:289 and the static copies in ~131 HTML files, incl. deals.html:151) has no visible base. Needs its own template-wide action: change to "£29.99 a year" or remove.
- Merge note for whoever integrates lanes: faq/index.html will conflict between L6 (P2-10 regrouping + this action), L2 (P1-3 cancel text + JSON-LD), L3 (P0-5 history card) and L5 (P0-27 uBOL card + JSON-LD). Take L6's structure; the history and uBOL strings are byte-identical across lanes; on JSON-LD line 52 combine L2's cancel answer with the uBOL answer used here.
- TR-10 six_month card and TR-9 title/h1 are for the /deals launch at the ~24 Dec gate, not this action.

## 6. Pages likely to change grade (conservative)
- guides (C): Hick's Law hero fixed. Card-group issues were fixed in P2-10, CTA in P0-13/L5, but other open issues remain (count pills, Serial Position order, mobile sticky bar in this lane). Stay C; resolved: "Hick's Law", "Cut hero to one primary and one secondary action".
- solutions (D): Hick's Law fixed here; the "38 vs 40" count is fixed only in lane L5. Jargon blurbs (AT3-AT13 em-dashes), Working Memory and Serial Position remain. Stay D; resolved: "Hick's Law", "Cut hero to one primary action".
- faq (D): both misleading cards fixed; P2-10 grouping and P1-20 support ending already landed. Remaining: duplicated ledes (Eliminate Redundancy), FAQPage schema on the hub, intro. Plausible C once all lanes merge, but this lane alone: stay D, resolved: "Hub republishes the false 'stores zero web history' claim", "Hub repeats Chrome-only framing of uBOL", "Fix the two misleading cards".
- deals (D): % bases fixed; title/h1 "Offers" mental model, missing 6-month card (gated by TR-10), [Just Updated], CTA labels remain. Stay D; resolved: "Cognitive Bias" (Save 50%/45% without base), "Show the base for each % saving, or remove the %".
- solutions__linkedin-feed-ads-block-video-ads (D): no change in this lane (done by P1-16). Stay D.
