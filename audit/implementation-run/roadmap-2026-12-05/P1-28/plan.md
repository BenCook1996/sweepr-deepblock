# P1-28 plan: Remove adult-network names and add real dates on /releases

Lane worktree: `/home/claude/wt/L6`. One file changes: `website/releases.html` (1 file).

## 1. Goal and audit findings closed

Page `releases` (grade D). This action closes:
- `releases-AT5` / contentIssue "Keep Voice Consistent, Adapt Tone to Context" (Fail): adult-video network names on a public page (`releases.html:174`). Also deleteList item 1.
- uxLawIssue "Visibility of System Status" (Fail) and contentIssue "Front-Load Information" (Fail): no dates on any version (h2s at 171, 180, 190).
- technicalSeo "No dates in the HTML or schema" (WebPage has no dateModified) and "Clickbait title on a page that has no dates at all" (`releases-AT1`).
- `releases-AT3` (latest h2 filler) and `releases-AT6` / contentIssue "Eliminate Redundancy" (Fail) for the 1.4.1 vs 1.4.0 repeated totals, by writing before -> after rule-count diffs per version (action fix).
- Partly: uxLawIssue "Information Scent" ("v1.3.0 & Earlier" merges an unknown number of releases): each older version gets its own dated line.

## 2. Where the facts come from (verified by the planner, do not invent others)

Dates: the only release records in the repo are the winget manifests (`winget-manifests/s/SWEEPR/Deepblock/<ver>/SWEEPR.Deepblock.installer.yaml`, field `ReleaseDate`). These are store release records (Windows Package Manager), not build dates:

| Version | ReleaseDate |
|---|---|
| 1.4.1 | 2026-12-03 |
| 1.4.0 | 2026-12-01 |
| 1.3.1 | 2026-11-24 |
| 1.3.0 | 2026-11-19 |
| 1.2.9 | 2026-11-15 |

No dated record exists for 1.3.2 or 1.2.8 or earlier. Git history is one import commit (4 Dec), so it cannot date versions. Do NOT use zip entry timestamps or file mtimes (those are build dates, forbidden by TR-106). GitHub release dates could not be read from this session.

Rule counts: counted from the shipped store packages in `dist/sweepr-deepblock-v<ver>-chrome-webstore.zip` (manifest `declarative_net_request.rule_resources`, length of each ruleset JSON). Same counts in the firefox-amo and opera zips. Older sets ship `enabled:false` but background/popup/welcome enable them with `updateEnabledRulesets`, so "built-in rules" is fair.

| Version | Static total | Sets | OTA delta version |
|---|---|---|---|
| 1.2.7 / 1.2.8 | 245 | ads_and_trackers 245 | v1.1.70967 |
| 1.2.9 / 1.3.0 | 253 | ads_and_trackers 253 | v1.1.99129 |
| 1.3.1 / 1.3.2 | 283 | ads_and_trackers 264, tracker_param_stripping 1, cryptominers_and_heavy_scripts 18 | v1.1.15933 |
| 1.4.0 | 36,019 | ads 20,000, easyprivacy 12,000, regional_eu 4,000, param 1, crypto 18 | v1.1.37622 |
| 1.4.1 | 36,019 | same as 1.4.0 | v1.1.44640 |

Reproduce with a short python `zipfile` script over `dist/sweepr-deepblock-v*-chrome-webstore.zip` if you want to double-check (read-only; do not write into dist/).

## 3. Exact changes in `website/releases.html`

### 3a. Title (AT1 final, TR-106) in 5 places
Replace every `Sweepr DeepBlock Changelog &amp; Release Notes [Just Updated]` with `Sweepr DeepBlock Changelog: v1.4.1 and Earlier`. Occurrences (5): `<title>` (line 7), `og:title` (24), `twitter:title` (29), JSON-LD BreadcrumbList item 2 `name` (32), JSON-LD WebPage `name` (32). Use a replace-all on that exact string. After the edit, `grep -c "Just Updated" website/releases.html` must be 0.

### 3b. Schema dateModified (TR-106)
In the JSON-LD WebPage object (line 32), locate
`"description":"Read version history and Manifest V3 updates for Sweepr DeepBlock v1.4.1 and earlier builds.","author":`
and insert `"dateModified":"2026-12-03",` immediately before `"author":`, giving
`..."earlier builds.","dateModified":"2026-12-03","author":{...}`.
Do not add datePublished (no record of when the page was first published). Validate the JSON-LD still parses (see tests).

### 3c. Source note under the lede
Do NOT touch the lede `<p>` at line 167 (its sentence is `UNIFIED_SVO_120`, asserted by test T3-04). Directly after that `</p>` and before `</header>`, add:
```html
      <p class="text-sm text-gray-600 leading-relaxed">I date each version by the day its Windows installer went out, from its winget listing. A browser store can take a few more days to approve the same version. Rule counts come from each version's store package.</p>
```

### 3d. v1.4.1 card
Current h2 (line 171):
`<h2 class="text-xl font-extrabold text-gray-900">v1.4.1 (Latest Stable Release)</h2>`
New (AT3 final plus the real date):
`<h2 id="v1-4-1" class="text-xl font-extrabold text-gray-900">v1.4.1 (latest) <span class="text-base font-semibold text-gray-600">&middot; <time datetime="2026-12-03">3 Dec 2026</time></span></h2>`

Leave line 172 (`Built and maintained by ... Safari is in App Store review.`) unchanged: test T1 asserts `/Safari\s+is\s+in\s+App\s+Store\s+review/` and the AT4 final ("is still in") would break it; AT4 is out of scope here.

Line 174, current:
`<li>Fixed Aylo and MGP stiefmutter video ads so streams play cleanly with no ad overlays.</li>`
New (AT5 final, exact):
`<li>Fixed video ads on two adult video networks that got past the old rules.</li>`

Line 175, current:
`<li>Updated live OTA filter rules (delta v1.1.44640) plus 36,019 static MV3 rules and 160 cookie Reject All tools.</li>`
New (AT6 final plus the before version, from the packages):
`<li>Pushed over-the-air rule update v1.1.44640 (1.4.0 had v1.1.37622). Built-in rules unchanged at 36,019.</li>`

Line 176: leave unchanged (AT7 not in scope).

### 3e. v1.4.0 card
Current h2 (line 180): `<h2 class="text-xl font-extrabold text-gray-900">v1.4.0</h2>`
New:
`<h2 id="v1-4-0" class="text-xl font-extrabold text-gray-900">v1.4.0 <span class="text-base font-semibold text-gray-600">&middot; <time datetime="2026-12-01">1 Dec 2026</time></span></h2>`

Line 183, current:
`<li>Expanded to 36,019 static Manifest V3 rules and 100 live OTA rules.</li>`
New (two bullets; based on the AT8 final with the before count added):
```html
          <li>Built-in rules went from 283 in 3 sets to 36,019 in 5 sets, plus up to 100 over-the-air rules.</li>
          <li>New rule sets: EasyPrivacy trackers (12,000 rules) and EU regional filters (4,000). The ads and trackers set grew from 264 to 20,000 rules.</li>
```
Lines 181, 184, 185, 186: leave unchanged (not this action; feature first-ship versions are not verified).

### 3f. Older versions card
Current h2 (line 190): `<h2 class="text-xl font-extrabold text-gray-900">v1.3.0 &amp; Earlier</h2>`
New: `<h2 id="v1-3-1" class="text-xl font-extrabold text-gray-900">v1.3.1 and earlier</h2>`
(1.3.1 exists with a winget date and was missing from the page; it sat between "1.3.0 & Earlier" and 1.4.0.)

Insert these three bullets as the FIRST items of that card's `<ul>` (before the existing trial bullet at line 192):
```html
          <li>v1.3.1, <time datetime="2026-11-24">24 Nov 2026</time>: built-in rules went from 253 to 283. New sets: link tracker cleaning (1 rule) and cryptominers and heavy scripts (18 rules).</li>
          <li>v1.3.0, <time datetime="2026-11-19">19 Nov 2026</time>: built-in rules stayed at 253.</li>
          <li>v1.2.9, <time datetime="2026-11-15">15 Nov 2026</time>: built-in rules went from 245 to 253.</li>
```
Keep lines 192 and 193 as they are (AT9 and the Test Lab relocation are separate work).

Nothing else in the file changes. Do not change robots meta (`index, follow` is asserted by T1-13 http mode; the page stays out of the sitemap instead), canonical, slug, meta description, nav, footer, analytics.

## 4. Guardrails to honour

- TR-106 (Approve with Guardrails): "Remove '[Just Updated]' from the title; keep slug /releases and canonical. Every <time> and dateModified must come from the real CRM 265 / store release dates, never the build date. Remove adult-network names from release notes. Stays out of sitemap.xml and IndexNow until the gate clears (~24 Dec); settle the title before the planned post-gate announcement."
- ROLES rule 3: do not add /releases to sitemap.xml or IndexNow.
- House style: no em-dashes, UK English, FKGL <= 8 (test limit 8.5), brand "Sweepr DeepBlock".
- Not a protected winner. P2-5 also lists releases.html for the "[Just Updated]" removal; doing it here satisfies TR-106 and P2-5 will find it already done.
- Do not edit `extension/rules/*` or content scripts: the network names there are functional blocking rules, not public copy. The only public occurrence is releases.html:174 (verified with a word-boundary grep over website/ and extension UI files).

## 5. Tests

1. `grep -nwiE "aylo|stiefmutter|MGP" website/releases.html` -> no output.
2. `grep -c "Just Updated" website/releases.html` -> 0.
3. `grep -o '<time datetime="[0-9-]*"' website/releases.html` -> exactly 5: 2026-12-03, 2026-12-01, 2026-11-24, 2026-11-19, 2026-11-15.
4. JSON-LD parses and has dateModified:
   `node -e "const h=require('fs').readFileSync('website/releases.html','utf8');const m=h.match(/<script type=\"application\/ld\+json\">([\s\S]*?)<\/script>/);const j=JSON.parse(m[1]);const w=j['@graph'].find(x=>x['@type']==='WebPage');if(w.dateModified!=='2026-12-03'||/Just Updated/.test(w.name))process.exit(1);console.log('ok',w.name)"`
5. FKGL and em-dashes: `node -e "import('./tests/e2e-seo-master/lib/master-harness.mjs').then(m=>{const h=require('fs').readFileSync('website/releases.html','utf8');const f=m.computeFkglFromHtml(h);console.log(f.fkgl,m.countEmDashes(h));if(!(f.fkgl<=8.5)||m.countEmDashes(h))process.exit(1)})"` (baseline 6.57, 0).
6. `grep -c "Safari is in App Store review" website/releases.html` -> 1, and `grep -c "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs." website/releases.html` -> 1.
7. `grep -c releases website/sitemap.xml` -> 0.
8. `node scripts/technical-seo-audit.mjs` (no new errors on releases).
9. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (covers T1 Safari check, T1-13 FKGL/em-dash, T3-04 SVO). Compare against baseline using a throwaway worktree if anything fails (`git -C /home/claude/wt/L6 worktree add /tmp/base-P1-28 HEAD`; never git stash).
10. Afterwards discard test side effects (`git checkout -- data/`, `rm -rf extension/_metadata`) before review.

## 6. Owner steps (not blocking)

- Check each date against the Chrome Web Store and AMO developer dashboards (and the GitHub release pages for v1.2.9 to v1.4.1). If a browser store date differs, decide whether the page should show the store date instead; then update the `<time>` values, the source note in 3c and the schema dateModified to match.
- Say whether v1.3.2 (a package exists in dist/ with the same rule counts as 1.3.1, but no winget record) was published to any store. If it was, add a dated line for it.
- Optional later (other actions): store listing links per version, timeline layout, Atom feed, AT2/AT4/AT7/AT9 copy, moving the Test Lab bullet out.

## 7. Grade outlook (conservative)

`releases` is D. Its rationale names four faults: no dates, adult-network names, repeated counts across 1.4.0/1.4.1, website launches listed as releases. This action fixes the first three. Still open: AT2 swappable lede (locked by a test), AT4/AT7/AT9 copy, Test Lab bullet, duplicate byline, card layout, 20px tap targets, no store links. A move to C is possible but the reviewer should judge it; if in doubt keep D and list resolved: releases-AT1, releases-AT3, releases-AT5, releases-AT6, "Visibility of System Status", "Front-Load Information", "Keep Voice Consistent, Adapt Tone to Context", "No dates in the HTML or schema", "Clickbait title". No other page changes.
