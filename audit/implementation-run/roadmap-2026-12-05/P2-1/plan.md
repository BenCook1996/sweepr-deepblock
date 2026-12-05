# P2-1 plan: Cap prose at 68ch and lift tap targets to 24-44px site-wide

Lane: /home/claude/wt/FINAL (HEAD c84534e, after all lane merges, ac8d251 merge review and P1-4, P1-31, P1-8, P1-9, P1-18, P1-22).
Action: targets `website/style.css`; pillar C; Fitts's Law, Write for Scannability. Guardrails: none cited (no TR-id). No tribunal ruling mentions this CSS.

## 1. Goal and findings closed

Render digest (2026-12-04): "Tap targets <24px: 326 across 117 pages", "Text <12px: 433 elements", "Pages with paragraph lines >90ch: 123". Page audits repeat these as `responsive` issues on 127 pages (full list with current grades: `CACHE/impl/P2-1/labels.txt`). Typical labels:
- faq__* (12 pages): "One paragraph line exceeds 90 characters despite max-w-prose" and "Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum"
- guides__* : "N prose lines exceed 90 characters (max 91ch)." and "5 text elements under 12px (11px pills such as the "v1.4.1 Architecture" badge and 10px nav labels)."
- solutions__* : "Two text links are under 24px tall.", "5 text elements under 12px (pill badges text-[11px], related-card labels).", "Extra in-copy link under 24px tall: ..."
- de / es / fr: "Lines over 90 characters in the cards", "Text under 12px (badges and sticky bar subtitle)"
- en-au/ca/ie/nz: "3 lines over 90ch"; benchmarks: "5 lines over 90ch", "Link row tap targets 20px tall"; glossary: "17 elements under 12px ...", "1 line over 90ch (max 91ch)."; guides: "3 lines over 90ch ..."; ai-info: "The body link '/login' is a 44x20 tap target"; uninstall / welcome: "Radio inputs render at 13x13px".

### What is already in place (do not redo)
`website/style.css` already has (from the pre-audit P1-2 block, still present at HEAD):
- `main p, main li ... { max-width: 72ch; }` -> 72ch measures 91 "crawler ch" in the audit, which is exactly why every page shows "max 91ch". Moving to 68ch fixes it.
- `.btn` already `min-height: 48px` (action asks 44px: already exceeded, leave it).
- `footer a, nav[aria-label="Breadcrumb"] a { display:inline-flex; align-items:center; min-height:48px }`. The action text suggests `min-height:24px` for breadcrumbs; do NOT lower it (would regress e2e T2-20, which requires >=47.5px). Only add the missing min-width.
- P1-4 already made the /order '/login' terms link a 48px target; P1-9/P1-20 `textLink` rows already use `inline-flex min-h-[44px]`.

### Baseline I measured on HEAD (all 133 website/*.html, local static server, `measure.py` in this folder)
| viewport | links/inputs < 24px | text < 12px | p/li > 90 "ch" |
|---|---|---|---|
| 1440 before | 473 | 376 | 970 (963 at 91ch, 5 at 93ch, 2 footers) |
| 390 before | 399 | 379 | 0 |
| 1440 after (prototype of this plan in a /tmp copy) | 14 (radios/checkbox, see 4) | 0 | 2 (footer copyright lines, outside main) |
| 390 after | 14 | 0 | 0 |
No horizontal overflow introduced (checked 13 key pages at 390 and 1440; page height grows 0-120px, mostly 10-70px).

## 2. Exact changes

### 2a. website/style.css (1 file)

1. In the existing block headed `/* P1-2 Ergonomics: Body copy sizing, line-height, line-width, and tap targets */`, change
   ```css
   main p, main li, main p[class], main li[class] {
     max-width: 72ch;
   }
   ```
   to
   ```css
   main p, main li, main p[class], main li[class] {
     max-width: 68ch;
   }
   ```
   (exactly one occurrence of `max-width: 72ch;` in the file.)

2. Replace
   ```css
   footer a, nav[aria-label="Breadcrumb"] a {
     display: inline-flex;
     align-items: center;
     min-height: 48px;
   }
   ```
   with
   ```css
   footer a, nav[aria-label="Breadcrumb"] a {
     display: inline-flex;
     align-items: center;
     justify-content: center;
     min-height: 48px;
     min-width: 24px;
   }
   ```

3. In `.kbd-tooltip` change `font-size: 11px;` to `font-size: 12px;` and in `.kbd-badge` change `font-size: 10px;` to `font-size: 12px;` (both classes are currently unused in HTML; this just keeps the stylesheet free of sub-12px text).

4. Append at the very end of the file (after the P1-20 block):
   ```css
   /* P2-1 (Fitts's Law, WCAG 2.2 SC 2.5.8): tap targets and small text.
      Vertical padding on an inline link grows its tap area to about 26px but does not
      change the line box, so running text does not move. :where() keeps specificity at 0,
      so any Tailwind padding, display or size class on the element still wins.
      Links that are flex, block or grid (cards, buttons, 44px rows) are left alone. */
   :where(main) :where(a[href]:not(.btn, [class*="flex"], [class*="block"], [class*="grid"])) {
     padding-block: max(2px, calc((26px - 1.25em) / 2));
   }
   :where(main) :where(summary) {
     padding-block: 0.25rem;
   }
   :where(main) :where(input[type="range"]) {
     min-height: 24px;
   }
   :where(main) :where(input[type="radio"], input[type="checkbox"]) {
     width: 20px;
     height: 20px;
   }

   /* P2-1: no text under 12px. These arbitrary Tailwind sizes are used on about 1,900
      badges, pills and labels across 140 pages and generators; style.css loads after
      sweepr-tailwind.min.css, so equal specificity wins. */
   .text-\[9px\],
   .text-\[10px\],
   .text-\[11px\],
   .text-\[11\.5px\],
   .sm\:text-\[11px\] {
     font-size: 12px;
   }
   /* The /order laptop illustration is a scaled-down picture of the popup; keep its scale. */
   .laptop-screen .text-\[9px\] { font-size: 9px; }
   .laptop-screen .text-\[10px\] { font-size: 10px; }
   ```
   Notes for the executor:
   - Write the backslashes literally as shown (`.text-\[10px\]`), matching how sweepr-tailwind.min.css escapes them.
   - Do NOT use `!important` anywhere in this block.
   - Do NOT edit the ~1,900 `text-[10px]` / `text-[11px]` class occurrences in HTML or generators: the CSS override covers every page that loads style.css (static pages, holographic-shell pages, server.js SSR pages, nav.js-injected markup).

### 2b. Cache-busting (required, or the change never reaches returning visitors)
server.js serves any `.css` with `?v=` as `public, max-age=31536000, immutable`. 120 pages still link `/style.css?v=20261122` (the deployed version); P1-20/P2-13 already moved 11 pages to `/style.css?v=20261205`. Nothing has been deployed since, so use the same `20261205` value for this release:
- Pattern: replace the literal `/style.css?v=20261122` with `/style.css?v=20261205`.
- Files: every `website/**/*.html` containing it (120 files; verify with `grep -rl 'style.css?v=20261122' website | wc -l` before and `0` after), plus `server.js` (3 occurrences, SSR templates near the `<link rel="stylesheet" href="/style.css?v=20261122">` lines; leave the `sweepr-tailwind.min.css?v=20261122` links and the preload `Link` header untouched).
- `scripts/lib/holographic-shell.mjs`: line `<link rel="stylesheet" href="/style.css?v=${escapeHtml(assetVersion)}">` -> add `export const STYLE_CSS_VERSION = '20261205';` next to `export const ASSET_VERSION = '20261122';` and change that one link to `href="/style.css?v=${STYLE_CSS_VERSION}"`. Do NOT change ASSET_VERSION (it also versions sweepr-tailwind.min.css and must match the server.js preload header). Run `node --check scripts/lib/holographic-shell.mjs`.
- Do not touch `website/solutions/1337x-torrent-indexer-block-video-ads.html` (protected winner, TR-118 allows CSS only; it links unversioned `/style.css`, which revalidates daily) or `website/ios-app.html` (does not load style.css; its smallest text is already 13px).
- Leave `scripts/faq-next-steps.mjs` CSS_OLD/CSS_NEW as is (becomes a harmless no-op) and leave doc files (`scripts/lib/HOLOGRAPHIC_SHELL_API.md`, audit copies) alone.
- The 5 other protected winners only get the `?v=` change in their `<head>`; slug, `<title>`, `<h1>`, meta and primary keyword stay byte-identical.

Total files expected: website/style.css + 120 HTML + server.js + scripts/lib/holographic-shell.mjs = 123 files.

## 3. Guardrails and do-not-change
- Hard rules 2/3: protected winners keep slug, `<title>`, `<h1>`, primary keyword; no sitemap/IndexNow changes; no noindex removal on held routes (/ai-info, /deals, /reddit, /releases, /videos/*, /faq/*, /en-*). This action only edits a CSS file and a `?v=` query string.
- TR-118 (1337x): CSS-only before the ~24 Dec gate. The style.css change is CSS-only; do not edit that HTML file.
- Hard rule 5: no analytics event names, ids, hrefs or funnel params change.
- Do not lower any existing 44/48px target (T2-20 asserts `.btn`, footer and breadcrumb links >=47.5px at 360px).
- Do not make in-copy links 44px tall (several page audits suggest "Raise in-copy link tap targets to 44px"): with 25.6px line height that makes hit areas of neighbouring lines overlap by ~18px, which causes mis-taps. WCAG 2.5.8 sets 24px and exempts inline links; ~26px with no layout shift is the safer form. Record this as the reason in exec.md.
- No copy changes.

## 4. Known leftovers (report, do not fix here)
- 13 radio inputs on /uninstall and /welcome measure 20x20 after the change (were 13x13). Each sits in a `min-h-[48px]` label, so the clickable target already passes; the audits' own fix was "set radios to 20px".
- /order consent checkbox stays 20x20 (`w-5 h-5`, inside a label; the P0 "remove pre-ticked consent" work owns that control).
- 2 footer copyright paragraphs (order.html, es/index.html) run past 90ch; they sit outside `<main>` and are legal lines, not prose. Left as is.
- order.html inline `.tooltip-box { font-size: 11px; }` (hidden tooltip, shown on hover): executor may change it to `12px` (1-line edit in order.html's inline `<style>`); include it, it is in scope ("raise all 9-11px text").
- order.html laptop mock still uses 7.5-10px text by design (illustration). The `text-[7.5px]`, `text-[8px]`, `text-[8.5px]` classes are not even in the compiled CSS.

## 5. Tests
1. `node --check server.js` and `node --check scripts/lib/holographic-shell.mjs`.
2. `grep -c 'max-width: 72ch' website/style.css` -> 0; `grep -c 'max-width: 68ch' website/style.css` -> 1.
3. `grep -rl 'style.css?v=20261122' website server.js scripts/lib/holographic-shell.mjs | wc -l` -> 0; `grep -rl 'style.css?v=20261205' website | wc -l` -> 131.
4. Protected winners: `git -C /home/claude/wt/FINAL diff -U0 -- website/setup/brave-macos-apple-silicon.html website/setup/thorium-chromium-browser.html website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html website/solutions/geeksforgeeks-dev-portals-block-video-ads.html website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html` shows only the `?v=` line; 1337x diff is empty.
5. Rendered check: `python3 /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P2-1/measure.py /home/claude/wt/FINAL/website 8851 1440 /tmp/p21-after-1440.json` and the same with `390` (each ~100s; run in the background or with a long timeout). Expected totals: links < 24px = 0 (only the 14 radio/checkbox inputs listed in section 4), text < 12px = 0, p/li > 90ch = at most 2 (the footers). Compare page heights with `heights.py` (edit its two roots: HEAD in a throwaway worktree vs the lane) and confirm no horizontal overflow.
6. `node scripts/technical-seo-audit.mjs`; `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`; `node scripts/schema-pricing-parity-audit.mjs` (expect 0 errors, 1 pre-existing £89.97 warning).
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 is Windows-only).
8. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (site-wide CSS change: run it). Known environmental failures on base: T1-28, T2-32, T3-18, T4-09 (:4173 dashboard). T2-20 must pass (footer/breadcrumb/btn >=48px, main li >=16px, no overflow at 360/1440).
9. Afterwards discard test side effects: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata`. Never use `git stash`; for a baseline use `git -C /home/claude/wt/FINAL worktree add /tmp/base-P2-1 HEAD` and remove it afterwards.

## 6. Owner steps
None required. Deploy note: the `?v=20261205` bump ships with the rest of this release; if the owner deploys P1-20/P2-13 pages separately, the new rules still apply because all pages now share one version.

## 7. Grade changes (conservative)
These are fixes to the `responsive` layer only; every affected page keeps content, proof or funnel issues that set its letter. Expect NO letter changes. Use `resolved` with the page's current grade for pages whose responsive issues were exactly these, e.g.:
- faq__* (12): "One paragraph line exceeds 90 characters despite max-w-prose", "Breadcrumb 'FAQ' link is 23px wide, under the 24px WCAG 2.5.8 minimum".
- guides__* / solutions__* / setup__* / vs__*: their "N prose lines exceed 90 characters", "N text elements under 12px ...", "Two text links are under 24px tall." style labels.
- de, es, fr, en-au, en-ca, en-ie, en-nz, glossary, guides, benchmarks ("5 lines over 90ch", "Link row tap targets 20px tall"), ai-info ("The body link '/login' is a 44x20 tap target"), uninstall and welcome (radio size).
- Do not mark "Two tap targets under 44px" (deals) or any 44px-specific label as resolved: links reach ~26px, not 44px.
- Not covered: app__android-companion "10px uppercase labels" (mobile/ app, not website/style.css).
Regenerate the per-page label list with:
`python3 - <<'EOF'` reading `CACHE/pages/*.json` `responsive[].issue` matching `under 12px|11px|10px|under 24px|23px wide|90ch|90 char|91 char|tap target|x20` (excluding overflow/contrast) - 127 pages matched on my run; check each label against the after-measurement before listing it.
