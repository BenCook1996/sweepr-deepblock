# P2-6 plan: Stack comparison tables into cards under 640px

Lane: /home/claude/wt/L4 (branch lane/L4). Planner: no code edited.

## 1. Goal and findings closed

Action P2-6 (P2, pillar C, "Law of Prägnanz; Fitts's Law"): "Under 640px render each comparison row as a card (feature name as h3, Sweepr DeepBlock value, competitor value) with CSS grid; keep the table markup for desktop." Targets `website/vs/*.html`. No TR-ids cited (`guardrails: null`).

Audit findings it closes (pages/<slug>.json, `mobile` viewport issues):
- `vs`: "4-column matrix scrolls sideways inside its card at 390px" (fix: "Stacked-card media query on #comparison-matrix").
- `vs__adblock-plus`, `vs__adguard-extension`, `vs__brave-shields`, `vs__ghostery-privacy-ad-blocker`, `vs__pie-adblock`, `vs__windscribe-robert-adblock`: "Three- or four-column comparison table scrolls sideways inside its card; column headers wrap to 3 lines (\"SWEEPR DEEPBLOCK V1.4.1\")".
- `vs__total-adblock`: "Comparison table header \"SWEEPR DEEPBLOCK V1.4.1\" wraps to 3 lines; cells cramped at 390px" (fix: "Use the stacked-card media query (see vs pages) on `#compare-table`"). Its sibling item "44px jump links" (Fitts) is NOT part of this action; leave it.
- `vs__ublock-origin-lite` has no logged table issue but uses the identical table template (`#compare-ubol`); include it so all 9 /vs tables behave the same. Do not claim a resolved issue for it.

Partial help (do not claim as resolved): the "Small text: badges and card labels at 11px" issue on the 6 /vs/<rival> pages. Card cells go to 15px, but the `text-[11px]` badges are untouched.

## 2. Approach (and why it differs from the audit snippet)

The audit snippet adds `data-label` to every `td`. Do NOT do that. Use a per-page inline `<style>` block in `<head>` whose `::before` labels come from `td:nth-child(n)`. Reasons, checked in the repo:
1. Cache: `/style.css?v=20261122` is served `public, max-age=31536000, immutable` (server.js "Cache-Control strategy", `hasVersionQuery`). A rule added to style.css without a `?v=` bump would not reach returning visitors or Cloudflare for a year. Bumping `?v=` in the vs `<head>` would collide with lane L3 commit e2c0079 (P0-6), which rewrites the adjacent `nav.js?v=` line on all 9 vs pages.
2. Merge safety: lane L3 commit bea4db0 (P0-5) edits rows inside the pie-adblock and ghostery tables, and lane L1 4d8566a edits vs/index.html. Touching every `<td>` would conflict. The `</script>\n</head>` lines (end of the speculation-rules script, line ~87-88 in all 9 files) are untouched by every other lane, so a block inserted there merges cleanly.
3. "Feature name as h3": not done. Putting `<h3>` in table cells adds 5-8 extra headings per page to the desktop outline too, and needs row edits (point 2). The first cell is styled as the card title (16px, bold) instead. The table keeps its `<caption>`, `<thead>` and `scope="col"` for desktop and screen readers. Record this as a deliberate deviation in exec.md.
4. CSS grid: each `tbody tr` becomes `display:grid` with a gap, as the action asks.

`style-src 'self' 'unsafe-inline'` is in every CSP in server.js, and order.html / ios-app.html already use inline `<style>`, so an inline block is allowed.

## 3. Exact changes (9 files, HTML only; no CSS file, no JS, no server)

In each file below, locate the unique anchor (the end of the `speculationrules` script, the only place where `  </script>` is directly followed by `</head>`):

```
  </script>
</head>
```

and replace with

```
  </script>
  <style>
    /* P2-6: under 640px each comparison row becomes a card. Desktop keeps the table. */
    @media (max-width: 639px) {
      SEL table, SEL tbody, SEL tbody tr { display: block; width: 100%; }
      SEL thead { display: none; }
      SEL tbody tr { display: grid; gap: 10px; padding: 16px; }
      SEL td { display: block; padding: 0; font-size: 15px; line-height: 1.5; }
      SEL td:first-child { font-size: 16px; font-weight: 700; color: #111827; }
      SEL td:not(:first-child)::before { display: block; margin-bottom: 2px; font-size: 13px; font-weight: 700; color: #4b5563; }
      SEL td:nth-child(2)::before { content: "LABEL2"; }
      SEL td:nth-child(3)::before { content: "LABEL3"; }
      (only for 4-column tables) SEL td:nth-child(4)::before { content: "LABEL4"; }
    }
  </style>
</head>
```

(write the selector out in full on every line; no placeholders left behind; 2-space indent inside `<head>` like the file. Specificity `#id td` (1,0,1) beats Tailwind `.px-4`/`.py-3.5`/`.text-sm` so no `!important` is needed.)

On the rival pages also colour our label green so the two values are easy to tell apart (Prägnanz): add `SEL td:nth-child(2)::before { color: #047857; }` (emerald-700, 5.4:1 on white, already the site's AA brand green). Do NOT add this on vs/index.html (column 2 there is "Model & Price", not ours).

Per file values (labels follow the desktop `<th>` text, but with the house brand "Sweepr DeepBlock"; `&` is written literally inside CSS strings):

| # | File | SEL | Cols | LABEL2 | LABEL3 | LABEL4 | green rule |
|---|------|-----|------|--------|--------|--------|-----|
| 1 | website/vs/index.html | `#comparison-matrix` | 4 | Model & Price | Primary Trade-off | Best Reason to Pick Them Instead | no |
| 2 | website/vs/adblock-plus.html | `#comparison-table` | 3 | Sweepr DeepBlock v1.4.1 | AdBlock Plus (ABP) | - | yes |
| 3 | website/vs/adguard-extension.html | `#comparison-table` | 4 | Sweepr DeepBlock v1.4.1 | AdGuard MV3 Extension (Free) | AdGuard Desktop App (Paid) | yes |
| 4 | website/vs/brave-shields.html | `#comparison-table` | 3 | Sweepr DeepBlock v1.4.1 | Brave Built-in Shields | - | yes |
| 5 | website/vs/ghostery-privacy-ad-blocker.html | `#comparison-table` | 3 | Sweepr DeepBlock v1.4.1 | Ghostery Tracker & Ad Blocker | - | yes |
| 6 | website/vs/pie-adblock.html | `#comparison-table` | 3 | Sweepr DeepBlock v1.4.1 | Pie Adblock | - | yes |
| 7 | website/vs/windscribe-robert-adblock.html | `#comparison-table` | 3 | Sweepr DeepBlock v1.4.1 (browser layer) | Windscribe R.O.B.E.R.T. (DNS layer) | - | yes |
| 8 | website/vs/total-adblock.html | `#compare-table` | 3 | Sweepr DeepBlock v1.4.1 | Total Adblock | - | yes |
| 9 | website/vs/ublock-origin-lite.html | `#compare-ubol` | 3 | Sweepr DeepBlock v1.4.1 | uBlock Origin Lite | - | yes |

Before writing, re-read each file's `<thead>` and confirm the column count matches the table above (re-locate by content; line numbers may drift). If a row has a different number of `<td>` than the header, stop and note it.

Files changed: 9. Nothing else.

## 4. Guardrails and do-not-touch

- No TR-ids are cited. None of the 9 pages is a protected winner (`protected-registry.json` protectedWinners are /setup/* and /solutions/* only).
- Do NOT change `<title>`, `<h1>`, meta, canonical, JSON-LD, slugs, `<thead>`/`<th>` text, any `<td>` text, any `?v=` asset query, `style.css`, `nav.js`, sitemap.xml, IndexNow, robots/noindex, analytics event names or funnel params (`?plan=`, `?install=`, `?ref=`, `&src=`).
- Do NOT rename "SWEEPR Deepblock" in the desktop `<th>` cells: that is action P1-18 (FINAL lane, brand spelling). The new mobile labels already use "Sweepr DeepBlock", so for now mobile and desktop spell the header differently; P1-18 will align the `<th>` text. Note this in exec.md.
- Keep `overflow-x-auto` wrappers, `<caption class="sr-only">`, `scope="col"` and hover classes as they are (desktop unchanged).
- No em-dashes in the new CSS comment or labels. Labels are plain UK English.
- Never `git stash` (ROLES hard rule). Do not commit (reviewer commits).

## 5. Tests

1. Targeted static check (write to /tmp, not the repo), e.g. `node /tmp/p2-6-check.mjs`:
   - for each of the 9 files: exactly one `/* P2-6:` block; it sits inside `<head>`; the selector id exists once in the body as `<section id="...">` containing a `<table`; the count of `td:nth-child(n)::before { content:` rules equals (number of `<th scope="col">` in that table) - 1; every `<tbody>` row in that table has the same `<td>` count as the header; no `—` in the block; no leftover `SEL`/`LABEL` placeholders.
   - `git -C /home/claude/wt/L4 diff --stat` shows only the 9 vs files, and `git diff` has no `-` lines (pure insertion).
2. Visual check at 390px (headless Chrome is at /usr/bin/google-chrome): start the site `PORT=3917 node server.js &` from the lane, then for each of the 9 routes (`/vs`, `/vs/adblock-plus`, ...) take `google-chrome --headless=new --disable-gpu --hide-scrollbars --window-size=390,2600 --screenshot=/tmp/p2-6-<slug>.png http://localhost:3917/vs/<slug>` and look at the table area: no sideways scroll, no header row, each row a card with bold title then labelled values. Also one desktop shot at 1280px for /vs/adblock-plus to confirm the table is unchanged. Kill the server afterwards. If a measured check is wanted, use the e2e harness's CDP browser and assert `section.scrollWidth <= section.clientWidth` at 390px.
3. `node scripts/technical-seo-audit.mjs` (expect no new issues vs baseline).
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (regression; E20/Safari packaging need Windows: ignore).
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` is optional (no nav/template/server change); run it only if time allows. For a baseline use a throwaway worktree (`git -C /home/claude/wt/L4 worktree add /tmp/base-P2-6 HEAD`, then `git worktree remove --force /tmp/base-P2-6`), never `git stash`.
6. After tests: `git -C /home/claude/wt/L4 checkout -- data/ && rm -rf /home/claude/wt/L4/extension/_metadata` if they changed.

## 6. Owner steps

None required. Optional: after deploy, purge Cloudflare HTML cache for /vs and /vs/* so the new head block is served (HTML is `max-age=300`, so it self-heals within minutes anyway).

## 7. Grade outlook (conservative)

No letter-grade change expected. Each page keeps heavier issues (vs, vs/pie-adblock, vs/total-adblock are held at D by content/claim issues; the C pages keep unsourced prices, 11px badges, em-dashes, etc.). Record as resolved with grade unchanged:
- vs (D): "4-column matrix scrolls sideways inside its card at 390px".
- vs__adblock-plus, vs__adguard-extension, vs__brave-shields, vs__ghostery-privacy-ad-blocker, vs__windscribe-robert-adblock (C) and vs__pie-adblock (D): "Three- or four-column comparison table scrolls sideways inside its card; column headers wrap to 3 lines".
- vs__total-adblock (D): "Comparison table header \"SWEEPR DEEPBLOCK V1.4.1\" wraps to 3 lines; cells cramped at 390px" (the 44px jump links half of its roadmap item stays open).
- vs__ublock-origin-lite: nothing to claim.
