# P2-2 plan: Remove decorative pills, gradients and blur that carry no information

LANE: /home/claude/wt/FINAL (HEAD a001ebb, clean). Serial site-wide phase after P1-4, P1-31, P1-8, P1-9, P1-18, P1-22, P2-1.
No git stash. For a baseline use a throwaway worktree (`git -C /home/claude/wt/FINAL worktree add /tmp/base-P2-2 HEAD`, remove with `git worktree remove --force /tmp/base-P2-2`).

## 1. Goal and findings closed

Action fix (actions.json P2-2): "Delete decorative pills on /solutions (19 pages), the 'Verified' badge and glass card on /ai-info, the blur orbs and software-box mock on /order (773-774); cap gradients to the primary button only (mean 3.2 gradient and 3.8 blur elements per page today)." Targets: website/solutions/*.html, website/*.html, website/order.html. No tribunal guardrails cited (guardrails: null).

Findings this closes:
- 19 source /solutions pages (anilist, anime-streaming, automotive, bilibili, bing-copilot, coinmarketcap, crunchyroll, curseforge, dailymotion, dex-token, espn, f1, fandom, fextralife, geeksforgeeks, github-copilot, imdb, investing-tradingview, linkedin): action "Remove decorative pills and lift 11px text"; deleteList "eyebrow pill: decorative, repeats the version badge on every page", "'v1.4.x Architecture' pill: no reader value", "'Verified Research' pill: self-certifying label with no research shown"; uxLawIssues "Aesthetic-Usability Effect" (8 stacked cards each with an 11px pill). The 11px-text and 68ch parts were already done by P2-1 (style.css).
- The other 20 template /solutions pages (lyrics ... tumblr, uk-news, webtoon, x-twitter): deleteList "'v1.4.1 Architecture' pill ...: decoration with no information"; uxLawIssues "Aesthetic-Usability Effect" ("Drop the pills and the backdrop blur on content cards").
- solutions (hub): deleteList "'SWEEPR Deepblock v1.4.1' pill on CTA: decorative" (pill text is now "Sweepr DeepBlock v1.4.1" after P1-18).
- ai-info: responsive "Glass card and blurred nav on a plain data page"; action "Remove '[Just Updated]', the 'Verified' badge, the glass card ...". State now: P1-26/P2-5 already removed '[Just Updated]', the 'Verified' badge (now "Updated 5 Dec 2026 for v1.4.1") and the glass card (sections are `bg-white border`). Only the blurred nav is left; the site-wide CSS change below removes it. No ai-info HTML edit.
- order: deleteList "Fake software box (376-389) and laptop mock with 'Boost Browser Speed Now' (845-891): decoration posing as product." and "Blur orbs in modal (773-774)."; uxLawIssues "Aesthetic-Usability Effect" (decoration part; contrast was P1-22).
- Site-wide: render-digest "Mean gradient elements/page 3.2, blur/backdrop-filter elements/page 3.8".

Baseline measured now on HEAD (my probe, 1440px, 58 pages = website/*.html + website/solutions/*.html, hidden elements included): mean 3.88 gradient and 3.72 blur elements per page. Probe: `CACHE/impl/P2-2/probe.py`; baseline: `CACHE/impl/P2-2/baseline-probe.json`. What makes up the count:
- Gradients: `body` (style.css `--bg-gradient`, every page), `.btn-go` buttons (primary, KEEP), `.suite-obsidian-card` (index, pricing), `#compareCardAnnual` `bg-gradient-to-b` (pricing), order: `.box-face`, gradient text span and gradient button in the dark modal, laptop mock (radial-gradient div, gradient bar, `.laptop-base`), `.btn-purchase` (#submitBtn, primary, KEEP).
- Blur: `nav.glass-nav` (style.css backdrop-filter, every page), `#navDropdownMenu` and `#langDropdownMenu` (`backdrop-blur-xl`, every page + nav.js template), mobile sticky bar (`backdrop-blur-lg`), order `#discountModal` overlay (`backdrop-blur-md`) and its 2 `blur-3xl` orbs.

## 2. Exact changes

### 2a. website/style.css (site-wide; covers every page, nav.js-rendered menus and server.js SSR pages that load style.css)

1. In `:root`, delete these two declarations (locate by text):
```
  --bg-gradient: radial-gradient(circle at 10% 20%, rgba(220, 255, 230, 0.45) 0%, rgba(255, 255, 255, 1) 42%),
                 radial-gradient(circle at 90% 80%, rgba(236, 253, 245, 0.55) 0%, rgba(255, 255, 255, 1) 42%);
```
and
```
  --surface-dark-suite: linear-gradient(155deg, var(--obsidian-900) 0%, var(--obsidian-800) 55%, var(--obsidian-950) 100%);
```
(`--surface-dark-suite` is unused anywhere: verified by grep.)

2. In the `body { ... }` rule delete the two lines
```
  background-image: var(--bg-gradient);
  background-attachment: scroll;
```
and delete the now-empty-purpose block
```
@media (min-width: 768px) {
  body {
    background-attachment: fixed;
  }
}
```
(`background: var(--bg);` stays, so the page is plain white.)

3. `.glass-nav` rule: current
```
.glass-nav {
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border-bottom: 1px solid var(--border);
```
new
```
.glass-nav {
  background: #ffffff;
  border-bottom: 1px solid var(--border);
```
(keep position/top/width/z-index lines and the class name; tests select `nav.glass-nav`.)

4. `.suite-obsidian-card` rule: replace the `background:` declaration (radial-gradient + linear-gradient, `!important`) with
```
  background: #071712 !important;
```
Keep the border and box-shadow lines and the comment line above it. Also leave the class on the elements (tests/e2e-tier1-quality and tier4 exempt `.suite-obsidian-card`).

5. Delete the two dead P2-1 lines (the only `.laptop-screen` user is the order laptop mock deleted in 2c):
```
/* The /order laptop illustration is a scaled-down picture of the popup; keep its scale. */
.laptop-screen .text-\[9px\] { font-size: 9px; }
.laptop-screen .text-\[10px\] { font-size: 10px; }
```

6. Append at the end of the file:
```
/* P2-2 (Occam's Razor, Selective Attention): no decorative blur. The nav, its menus and the
   mobile sticky bar are plain white. The Tailwind blur utilities stay in the markup of ~280
   pages and the nav.js/holographic-shell templates, so switch them off here. */
.backdrop-blur,
.backdrop-blur-sm,
.backdrop-blur-md,
.backdrop-blur-lg,
.backdrop-blur-xl {
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}
```
(The elements using these classes are `bg-white/95`, so they stay readable without blur.)

Do NOT bump `style.css?v=`: P2-1 already moved every link to `?v=20261205` in this same unreleased patch, so returning visitors will fetch the new file once on deploy.

Do NOT change: `.btn-go` / `.btn-go:hover` gradients (primary button), `.btn-primary`, `.glass-card` (no blur or gradient in it), `.pulse-glow` (box-shadow only), the P2-1 rules.

### 2b. /solutions pills (37 files, 186 lines)

Pattern (each pill is alone on its own line; verified 186 of 186 match the line form, 0 inline):
```
^[ \t]*<span class="inline-flex items-center px-2\.5 py-0\.5 rounded-full text-\[11px\] font-bold bg-emerald-100 text-emerald-800(?: shrink-0)?">[^<]*</span>[ \t]*\n
```
Replacement: delete the whole line. Leave the surrounding `<div class="flex flex-wrap items-center justify-between gap-2 mb-4">` wrappers (they then hold just the h2; layout is unchanged).

Per detail page this removes exactly 5 pills: hero eyebrow ("v1.4.1 • <site> Ad Blocker"), "v1.4.1 Architecture", "Chrome • Edge • Brave • Opera • Firefox" (same list is in the section h2 and step 1, so no information is lost), "Verified Research", and the closing-CTA "Sweepr DeepBlock v1.4.1".

Files (36 detail pages x 5 = 180 lines):
anilist-myanimelist-tracker-block-video-ads, anime-streaming-portals-stop-malvertising-popunders, automotive-car-classifieds-block-video-ads, bilibili-anime-video-block-video-ads, bing-copilot-search-reduce-browser-ram-usage, coinmarketcap-crypto-prices-stop-malvertising-popunders, crunchyroll-anime-streams-block-video-ads, curseforge-gaming-mods-stop-malvertising-popunders, dailymotion-vimeo-embeds-block-video-ads, dex-token-screeners-block-video-ads, espn-sports-streaming-block-video-ads, f1-motorsport-news-block-video-ads, fextralife-game-wikis-stop-malvertising-popunders, github-copilot-dev-portals-block-video-ads, imdb-movie-database-block-video-ads, linkedin-feed-ads-block-video-ads, lyrics-and-chords-tabs-block-video-ads, manga-comic-readers-block-video-ads, mangadex-web-reader-block-video-ads, nexus-mods-community-stop-malvertising-popunders, online-chess-gaming-block-video-ads, quora-digest-answers-stop-malvertising-popunders, roblox-web-community-filter-ai-slop-and-scams, rumble-video-streams-block-video-ads, smart-tv-web-browsers-block-video-ads, soundcloud-audio-player-block-video-ads, student-study-hubs-block-video-ads, substack-newsletter-blogs-auto-reject-cookie-popups, tech-gadget-review-blogs-auto-reject-cookie-popups, threads-web-feed-stop-malvertising-popunders, tiktok-web-reels-reduce-browser-ram-usage, tradingview-charts-web-reduce-browser-ram-usage, tumblr-blog-feeds-block-video-ads, uk-news-websites-auto-reject-cookie-popups, webtoon-manhwa-readers-block-video-ads, x-twitter-feed-ads-block-video-ads (all `website/solutions/<slug>.html`).

Plus `website/solutions/index.html` (hub, 6 lines): hero "Sweepr DeepBlock v1.4.1 • 36,019 Static DNR Rules", the 4 count pills "7 Solutions", "10 Solutions", "13 Solutions", "10 Solutions" (the reader can see the cards; same call as the guides hub deleteList), and the CTA "Sweepr DeepBlock v1.4.1".

EXCLUDE (do not open): the 4 protected winners `1337x-torrent-indexer-block-video-ads.html` (has no pills; TR-118 CSS-only), `fandom-game-wikis-reduce-browser-ram-usage.html`, `geeksforgeeks-dev-portals-block-video-ads.html`, `investing-tradingview-charts-filter-ai-slop-and-scams.html`. Precedent P1-16/P1-11/P2-1 plans: "Protected winners take only the sentence-level edits already ruled" (TR-127, TR-128, TR-131, TR-133 rule only named sentences; none rules on the pills). They still get the CSS-only changes in 2a. Their 15 pills are an owner step after the gate (section 5).

Do NOT touch on /solutions: the glueStatusCard "v1.4.1 Live" status pill (crunchyroll; P0-9 domain), the related-card "Solution"/"Platform Solution"/"Guide" labels (not pills; they tell guide from solution), "Related Verified Guides & Solutions" h2, any h1/title/meta/JSON-LD, the hub "38" h1/meta.

### 2c. website/order.html

1. Inline `<style>`: delete the software-box CSS block from the comment `/* 3D Box Mockup (SweeprCleaner Style) */` through the end of the `.box-year { ... }` rule (covers `.software-box`, `.box-face`, `.box-face::before`, `.box-spine`, `.box-badge`, `.box-title`, `.box-year`). Stop before `/* Stripe custom element container styling */`.
2. Inline `<style>`: delete the laptop CSS: `.laptop-frame`, `.laptop-screen`, `.laptop-notch`, `.laptop-base`, `.laptop-base::after` rules (they sit after `#discountModal.visible-modal .modal-card { ... }` and end just before `</style>`).
3. Order summary markup: delete the whole software box, i.e. from `<div class="software-box shrink-0 mt-0.5 ml-1 sm:ml-0">` through its closing `</div>` (the box contains `.box-spine`, `.box-face` with logo img, "2026", "Sweepr DeepBlock", "PRO EDITION", "ALL-IN-ONE"). The parent `<div class="flex items-start gap-3.5">` then holds only `<div class="min-w-0 flex-1">`; leave it.
4. `#discountModal` (kept dark by P0-18 `ENABLE_INTRO_MODAL = false`; do not delete the modal itself, P0-18 owns that after one billing cycle, and tests/e2e-tier5-adversarial reads `#discountModal`):
   - overlay class: `hidden-modal fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md` -> drop ` backdrop-blur-md`.
   - delete the two orb lines `<div class="absolute -top-24 -left-24 w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>` and `<div class="absolute -bottom-24 -right-24 w-56 h-56 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>`.
   - `<span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">Sweepr DeepBlock</span>` -> `<span class="text-emerald-400">Sweepr DeepBlock</span>`.
   - "Apply Intro Offer" button classes: replace `bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400` with `bg-emerald-600 hover:bg-emerald-700` (both exist in sweepr-tailwind.min.css). Keep `onclick="activateDiscountOffer()"` and the rest.
   - delete the laptop column: from `<div class="hidden md:block md:col-span-5">` through its closing `</div>` (contains `.laptop-frame`, the popup picture with the radial-gradient inline style, the "Boost Browser Speed Now" gradient bar and `.laptop-base`; no ids inside, verified).
   - with that column gone: `<div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">` -> `<div class="grid grid-cols-1 gap-6 items-center relative z-10">`, and the remaining child `<div class="md:col-span-7 space-y-4 text-left">` -> `<div class="space-y-4 text-left">` (`md:col-span-12` does not exist in the static Tailwind build, so do not use it).
5. Do NOT change: `.btn-purchase` / `#submitBtn` gradient (primary button), its `greenPulse` animation (not a pill/gradient/blur item; note for later), `#productTagContent` "Save 50% vs monthly billing" and `#localMethodBadge` (they carry plan/payment information), any id, JS, event name, `?plan=` handling, the consent/pay copy.

### 2d. website/index.html and website/pricing.html (suite card gradient; pricing card gradient)

1. index.html and pricing.html: in the `suite-obsidian-card` element's inline style, current
```
style="background-color:#071712;background-image:radial-gradient(120% 90% at 15% 10%, rgba(16,185,129,0.20) 0%, transparent 70%), linear-gradient(155deg, #071712 0%, #0b241c 55%, #06130e 100%);border-color:rgba(52,211,153,0.32);color:#f8fafc;"
```
new
```
style="background-color:#071712;border-color:rgba(52,211,153,0.32);color:#f8fafc;"
```
(1 occurrence each, index.html ~465 and pricing.html ~295 `#compareCardSuiteAnnual`.) The card stays (its deletion from home is a separate content call in the home deleteList, not this action).
2. pricing.html `#compareCardAnnual`: `bg-gradient-to-b from-emerald-50/70 to-white` -> `bg-white` (the 2px emerald border already marks the recommended plan). Keep the id and every other class.

### 2e. Files and counts

- website/style.css (1)
- website/solutions/*.html: 36 detail pages + index.html = 37 files, 186 lines deleted
- website/order.html (1)
- website/index.html (1), website/pricing.html (1)
Total: 41 files. No JS, server.js, nav.js or script changes. website/ai-info.html: no edit (already fixed; nav blur goes via style.css).

## 3. Guardrails and do-not-change

- ROLES rule 2 and BRIEF: "6 protected ranking pages: do not change slug, title, h1 or body copy." -> the 4 protected /solutions pages and the 2 protected /setup pages get no HTML edit; only the shared CSS changes (as P2-1 did; TR-118 allows CSS-only on 1337x). After the edit: `git -C /home/claude/wt/FINAL diff --stat -- website/solutions/1337x-torrent-indexer-block-video-ads.html website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html website/solutions/geeksforgeeks-dev-portals-block-video-ads.html website/solutions/investing-tradingview-charts-filter-ai-slop-and-scams.html website/setup/brave-macos-apple-silicon.html website/setup/thorium-chromium-browser.html` must be empty.
- ROLES rule 3: no sitemap.xml/IndexNow change, no noindex removal on held routes (ai-info is held; not edited).
- ROLES rule 5: no analytics event name, id, href or funnel param (?plan=, ?install=, ?ref=, &src=) changes. Removed markup has no ids and no links.
- Registry: no title, h1, meta description, canonical, JSON-LD, hreflang changes. ai-info meta descriptions still say "Verified product specs ..."; that is a registry item (meta) with no tribunal ruling, so leave it (log as follow-up).
- P0-18: `#discountModal` and `ENABLE_INTRO_MODAL` stay; only decoration inside it goes.
- No new copy, so house-style risk is nil; do not add replacement labels.
- Generators (`scripts/lib/holographic-shell.mjs` badge pills at ~634/720, `scripts/build-glossary-hub.mjs`, `scripts/build-customer-stories.mjs`, `scripts/build-interactive-tools.mjs`) still emit pills; leave them (they are not run in this patch; same stance as P1-11's generator note).

Out of scope (not targets of this action; leave and list in exec.md): guides "v1.4.1 Architecture" pills (15 guides deleteList), guides hub "4/5 Guides" count pills, glossary category pills, pricing duplicate "Save 33%" pills, home status dots and suite card deletion, de/es/fr border-l accent cards, download `pulse-glow`, order `greenPulse` animation, glueStatusCard "v1.4.1 Live" pills on guides/setup.

## 4. Tests

1. Leftover greps (run from /home/claude/wt/FINAL):
   - `grep -l 'rounded-full text-\[11px\] font-bold bg-emerald-100 text-emerald-800' website/solutions/*.html` -> exactly the 3 protected files fandom, geeksforgeeks, investing-tradingview.
   - `grep -c 'blur-3xl\|backdrop-blur-md\|software-box\|box-face\|laptop-\|Boost Browser Speed Now\|bg-gradient' website/order.html` -> 0.
   - `grep -n 'gradient' website/index.html website/pricing.html` -> no matches.
   - `grep -n 'bg-gradient\|backdrop-filter: blur\|laptop-screen' website/style.css` -> none; `grep -c 'gradient' website/style.css` -> only the 2 `.btn-go` lines (`linear-gradient(135deg, #047857` and `#065f46`).
   - Tag balance: every deletion removes whole elements, so for each changed HTML file (`<div` count minus `</div>` count) and (`<span` count minus `</span>` count) must be the same in HEAD (`git show HEAD:<file>`) and in the working tree. Check with a short python script over `git diff --name-only`.
2. Rendered probe after the change: `python3 -I /home/claude/bencook1996/sweepr-deepblock/.audit-cache/impl/P2-2/probe.py /home/claude/wt/FINAL/website 8932 /tmp/p22-after.json` (~2 min). Expect: every page's `b` list empty (0 blur elements, hidden ones included); every entry in `g` is a primary button (`A...btn-go`, `BUTTON#submitBtn.btn-purchase`, `BUTTON#loginBtn.btn-go`, `BUTTON#supportSubmitBtn.btn-go` etc.), no `BODY`, `suite-obsidian-card`, `compareCardAnnual`, `box-face`, `laptop`, `bg-gradient` entries; `pills` empty on the 37 edited /solutions files. Report mean g and b before (3.88 / 3.72) and after. Ignore the 1337x row (probe sees 0 there both before and after).
3. Visual spot check at 390 and 1440 (Playwright screenshot or the P2-1 `heights.py` against a throwaway HEAD worktree): /solutions/anilist..., /solutions/index.html, /order (summary column), /pricing (#compareCardAnnual, suite card), / (suite card), /ai-info: no horizontal overflow, nav still opaque white over scrolled content, suite card text readable on #071712.
4. `node scripts/technical-seo-audit.mjs`; `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`; `node scripts/schema-pricing-parity-audit.mjs` (expect 0 errors, 1 pre-existing £89.97 warning).
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (E20 Windows-only).
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template CSS change). Known pre-existing failures to ignore: T1-28, T2-32, T3-18, T4-09 (:4173 dashboard, environmental) and T2-20 ("/order a:/login" inline link, logged in MERGE-LOG). Any other failure: compare against a throwaway HEAD worktree before blaming this change.
7. Afterwards: `git -C /home/claude/wt/FINAL checkout -- data/ && rm -rf /home/claude/wt/FINAL/extension/_metadata` (test side effects).

## 5. Owner steps

- After the Prune-Before-Launch Gate (~24 Dec) and a 14-day GSC CTR baseline (TR-127/128/131/133): delete the same 5 pill lines on fandom-game-wikis-reduce-browser-ram-usage.html, geeksforgeeks-dev-portals-block-video-ads.html and investing-tradingview-charts-filter-ai-slop-and-scams.html (same regex as 2b), or put that to the tribunal sooner since it is not copy Google matches.
- After one billing cycle (P0-18): delete `#discountModal` entirely (its decoration is already gone).
Nothing else needs the owner; the action can be "done" for its non-protected scope, so mark it "partial" only if the reviewer counts the 3 protected pages as part of the 19.

## 6. Grade outlook (conservative)

No letter grade should change: each page keeps its larger content and proof issues.
- 36 non-protected /solutions detail pages: resolve "'v1.4.1 Architecture' pill" / "'v1.4.x Architecture' pill", plus on the 16 source pages "eyebrow pill", "'Verified Research' pill" and the action "Remove decorative pills and lift 11px text"; the "Aesthetic-Usability Effect" issue is only partly met (stacked bordered cards remain), so do not list it as resolved. Grades stay.
- solutions (hub): resolves the CTA pill deleteList item; stays D (count/"38" h1 issue remains in the title/h1/meta).
- order: resolves "Fake software box ... and laptop mock" and "Blur orbs in modal (773-774)"; stays F (consent/checkout issues remain open per P0-1/P0-2/P0-18 partials).
- ai-info: resolves "Glass card and blurred nav on a plain data page"; stays C.
- index/pricing: suite gradient flattened, no listed issue fully resolved (home deleteList asks to delete the card). Grades stay.
- Protected fandom, geeksforgeeks, investing-tradingview: no change.
