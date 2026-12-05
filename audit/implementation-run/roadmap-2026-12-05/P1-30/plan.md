# P1-30 plan: Make the 410 page usable

Lane worktree: `/home/claude/wt/L2` (branch head f88e4f0 at planning time). One file changes: `server.js`.

## Goal and findings closed

The 410 body served for all 1,645 retired URLs (`sendGonePage` in `server.js`, called from 3 places: the static-file selfPath check, the canonical/consolidation check and the late `isGone410Route(pathname)` check) is a bare unstyled HTML string with no viewport meta, h1 "410 Gone" and one link home. Give it the site look, a mobile viewport, plain copy and three exits (Home, Download, Support). Body only.

Audit page `ssr__410` (grade D) issues this closes:
- Responsive / mobile: "No viewport meta, so phones render a 980px-wide page with tiny text".
- UX law, Jakob's Law (Fail): "No header, nav, logo or CSS".
- UX law, Aesthetic-Usability Effect (Fail): "Default browser serif text on white".
- Content, Use Plain, Everyday Language (Fail): "'410 Gone' as the h1".
- Content, Provide Helpful Microcopy at Friction Points (Fail): "One link to '/' only" (partly: 3 fixed exits, see guardrail below; prefix-aware links are NOT allowed by TR-137).
- UX law, Flow (Fail): "Dead end for 1,645 retired URLs" (partly, same reason).
- AI tells ssr__410-AT1, AT2, AT3 (critic-approved finals used).
- Lifecycle / Discovery: "Inbound visitors from old search snippets are lost" (partly: Download exit added).
- Audit action P0 "Add a viewport meta to the 410 body" (done here).

## Guardrails (binding, TR-137, verdict "Approve with Guardrails")

> "Status 410, X-Robots-Tag and the 1,645-path list unchanged. New body: viewport meta, links to / , /download and /support only; no canonical, no meta robots index, no JSON-LD, no links to held routes. Verify with gsc-consolidation-redirect-guard.mjs --check --strict and a curl -I on 3 retired paths."

> Proposed change: "Change the 410 body HTML only; status code, X-Robots-Tag and the retired path list stay".

So:
- Do NOT touch `res.writeHead(410, {...})` or any header in `sendGonePage` (do not add CSP, do not change Cache-Control). Header object stays byte-identical.
- Do NOT touch `GONE_410_PATHS`, `isGone410Route`, `isNoIndexPruneRoute`, or any caller of `sendGonePage`.
- Keep the HEAD behaviour (`req?.method === 'HEAD' ? undefined : ...`).
- The only `<a href>` values allowed in the body: `/`, `/download`, `/support`. No `/pricing` (the 404 template's nav has a Pricing link and `/download?install=1`; do NOT copy those). No `/test-lab`, no `/guides`, no held routes (/ai-info, /deals, /reddit, /releases, /videos/*, /faq/*, /en-*).
- No `<link rel="canonical">`, no `application/ld+json`, no hreflang. Keep `<meta name="robots" content="noindex, nofollow">`.
- Asset links (`<link rel="icon">`, `<link rel="stylesheet">`) are not navigation links and are allowed (the action fix explicitly asks for "the site stylesheet").
- Do NOT implement the audit's "prefix-aware/topic-aware links" idea: TR-137 restricts links to the three above. Note this in exec.md.
- No changes to sitemap.xml, IndexNow, robots.txt, or the 404 page.

## Copy decision

ROLES rule 4 says prefer critic-approved finals. The action fix suggests h1 "This page has been removed", but `pages/ssr__410.json` has critic-approved finals for the same elements, so use those:
- `<title>`: AT3 final `Page removed | Sweepr DeepBlock`
- `<h1>`: AT1 final `I removed this page`
- body `<p>`: AT2 final `It was cut while I cleaned up the site. What you wanted is probably here:`
- Link labels (from the action fix): `Home`, `Download`, `Support`.
Brand in the nav must be "Sweepr DeepBlock" (house style), not the 404's "SWEEPR Deepblock". No em-dashes anywhere (the 404 title uses one; do not copy it).

## Exact change: `server.js`

Locate `function sendGonePage(req, res) {` (currently around line 3070, right after `sendNotFoundPage`).

1. Immediately ABOVE `function sendGonePage(req, res) {`, add a module-level constant (the body is static, so build it once):

```js
// P1-30 / TR-137: 410 body only. Headers, status and the retired path list are unchanged.
// Links allowed by TR-137: /, /download and /support only. No canonical, no JSON-LD, no index robots.
const GONE_410_HTML = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta name="color-scheme" content="light">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page removed | Sweepr DeepBlock</title>
  <meta name="robots" content="noindex, nofollow">
  <link rel="icon" type="image/svg+xml" href="/logo.svg">
  <link rel="stylesheet" href="/sweepr-tailwind.min.css?v=20261122">
  <link rel="stylesheet" href="/style.css?v=20261122">
</head>
<body class="text-gray-800 min-h-screen flex flex-col">
  <nav class="glass-nav px-3 sm:px-4 md:px-6 py-3 sm:py-3.5 md:py-4 flex items-center justify-between" aria-label="Main">
    <a href="/" class="flex items-center gap-2 sm:gap-3 text-inherit no-underline min-w-0">
      <div class="logo-box !w-8 !h-8 sm:!w-10 sm:!h-10" aria-hidden="true"></div>
      <span class="font-extrabold text-sm sm:text-xl tracking-tight text-gray-900 truncate">Sweepr <span class="text-emerald-600">DeepBlock</span></span>
    </a>
  </nav>
  <main class="flex-1 w-full min-w-0 pt-24 sm:pt-32 pb-16 px-4 sm:px-6 max-w-2xl mx-auto flex items-center justify-center">
    <div class="glass-card bg-white border border-gray-200 rounded-2xl p-8 sm:p-10 text-center space-y-5 shadow-lg w-full">
      <h1 class="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">I removed this page</h1>
      <p class="text-sm sm:text-base text-gray-600 leading-relaxed">It was cut while I cleaned up the site. What you wanted is probably here:</p>
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a href="/" class="btn btn-go px-5 py-2.5 rounded-xl font-bold text-sm no-underline">Home</a>
        <a href="/download" class="btn px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm border border-emerald-200 no-underline">Download</a>
        <a href="/support" class="btn px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm border border-emerald-200 no-underline">Support</a>
      </div>
    </div>
  </main>
</body>
</html>`;
```

2. In `sendGonePage`, replace ONLY the body string. Current text:

```js
      : '<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>410 Gone | Sweepr DeepBlock</title></head><body><h1>410 Gone</h1><p>This page has been permanently removed. Visit <a href="/">Sweepr DeepBlock</a>.</p></body></html>'
```

New text:

```js
      : GONE_410_HTML
```

Leave the `res.writeHead(410, { ... })` block and the `req?.method === 'HEAD' ? undefined` ternary exactly as they are. Note: no CSP header is sent on 410, and the page has no inline script or inline style, so nothing else is needed.

Files affected: 1 (`server.js`). No other file contains the old 410 body (checked: tests only assert status 410 and `X-Robots-Tag: noindex`, never the body text).

## Tests

1. `node --check server.js`
2. Old text gone, guardrails held:
   - `grep -c '410 Gone</h1>' server.js` must be 0.
   - `git -C /home/claude/wt/L2 diff -U0 server.js` must show only the new constant and the one replaced body line (no change inside `writeHead(410`, `GONE_410_PATHS`, `isGone410Route`, or any caller).
   - Targeted node check (run from the worktree): extract `GONE_410_HTML` and assert: contains `name="viewport"`; contains `noindex, nofollow`; does NOT match `/rel=["']canonical/`, `/ld\+json/`, `/content="index/`; the set of `href="..."` values on `<a>` tags is exactly {`/`, `/download`, `/support`}; no `—` or `–` characters; contains `Sweepr DeepBlock` and not `SWEEPR`.
3. Live local check (replaces the tribunal's post-deploy `curl -I`; do not hit production): start `PORT=3999 node server.js` in the background (use whatever env the e2e harness uses if it fails to boot), then for 3 retired paths taken from `GONE_410_PATHS` (e.g. `/site/forbes-com`, `/glossary/acceptable-ads-program`, `/Sweepr-Vpn-Concepts`): `curl -sI` shows `410` and `X-Robots-Tag: noindex, nofollow` and `Cache-Control: public, max-age=86400`; `curl -s` body contains `I removed this page`; `curl -sI http://localhost:3999/style.css?v=20261122` is 200. Kill the server afterwards.
4. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` (must pass; same counts as baseline).
5. `node scripts/technical-seo-audit.mjs` (no new failures vs baseline).
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2` (covers T1-03, T2-06, T2-07, T2-08 on 410 routes). Tier 3,4 optional (server change is body-only).
7. After tests: `git -C /home/claude/wt/L2 checkout -- data/ && rm -rf /home/claude/wt/L2/extension/_metadata` if the tests touched them. Baseline comparisons: use `git -C /home/claude/wt/L2 worktree add /tmp/base-P1-30 HEAD`, never `git stash`.

## Owner steps

- After deploy: `curl -I` 3 retired paths on production to confirm 410 + `X-Robots-Tag: noindex, nofollow` (TR-137 asks for this post-deploy; not done here because rule 8 forbids production calls), and look at one on a phone.
- Nothing else blocks this action.

## Pages likely to change grade

- `ssr__410` (now D): fixes the viewport, Jakob's Law, Aesthetic-Usability, plain-language h1 and all 3 AI tells, and adds 2 extra exits. Still open by design: the audit's prefix-aware/topic-aware links (TR-137 limits links to 3), and no "Add to Browser" with `?install=`. A move to C is reasonable; B would be generous since Flow/Helpful Microcopy are only partly met. Reviewer decides; record resolved: "Responsive mobile (viewport)", "Jakob's Law", "Aesthetic-Usability Effect", "Use Plain, Everyday Language", "ssr__410-AT1", "ssr__410-AT2", "ssr__410-AT3".
- No other page changes.
