# P0-13 plan: Replace 'free extension' labels with 7-day trial wording

Lane worktree: `/home/claude/wt/L5` (HEAD 516ee59). Planner did not edit code.

## 1. Goal and findings closed
Every install starts a 7-day full Pro trial; on day 8 the Pro features (blocking included) stop unless the user subscribes (BRIEF canonical facts). Labels that say "free extension" / "install free" promise something the product does not give. This action swaps them for the trial wording.

Findings closed (page slug: issue label):
- `de`: aiTell de-AT4 "Kostenlos installieren →" (final "7 Tage kostenlos testen"); P0 action "Replace the 'free' install CTA with '7-day free trial' wording" (label part only).
- `fr`: aiTell fr-AT4 "Installer gratuitement →" (final "Essai gratuit de 7 jours"); same P0 action (label part).
- `es`: aiTell es-AT4 "Instalar gratis →" (final "Prueba gratis 7 días"); same P0 action (label part).
- `guides`: aiTell hub-AT12 (closing CTA paragraph :300); privacyPricing "CTA says "install SWEEPR Deepblock free" while every guide relies on Pro features that stop on day 8."
- `solutions`: aiTell solutions-AT15 (closing CTA paragraph :385); privacyPricing "Closing CTA says 'install free' with no mention of day-8 gating".
- `privacy`: :191 "Installing the free extension needs no account..." (action fix text).
- `solutions__geeksforgeeks-dev-portals-block-video-ads` (protected winner): aiTell AT6 "Install Free Extension"; uxLawIssues "Law of Similarity" (:288 vs siblings).
- NOT shipped (conflict logged, section 4): `solutions__fandom-game-wikis-reduce-browser-ram-usage` AT7 / Law of Similarity (:295); `solutions__1337x-torrent-indexer-block-video-ads` AT20 / Law of Similarity (:76).

Search done for the whole action pattern (`free extension|install[^"<]{0,40}free|Kostenlos installieren|Installer gratuitement|Instalar gratis`) over `website/**/*.html` except held `en-*`: the only label hits in scope are the 9 above. Other hits are out of scope and correct as they are: `download.html:361-362` (FAQ answer already says 7-day trial), `download.html:614`, `pricing.html:360`, `faq/is-sweepr-deepblock-free.html` meta (all already say "7-day free trial"), `vs/pie-adblock.html:204` (describes Pie, not us), `setup/thorium-chromium-browser.html:197` (protected winner, not in target list; do not touch). `website/solutions/*.html` has only the three protected-page hits; no other solutions page carries the label.

## 2. Exact changes (7 files edited now + 1 generator + notes.md = 9 files)

### 2.1 `website/de/index.html` (hero CTA, ~line 159)
Find: `>Kostenlos installieren &rarr;</a>`
Replace: `>7 Tage kostenlos testen &rarr;</a>`
Href `/download?install=1` and classes unchanged. (The arrow stays because the generator template appends `&rarr;` to every ctaInstall.)

### 2.2 `website/fr/index.html` (~line 159)
Find: `>Installer gratuitement &rarr;</a>`
Replace: `>Essai gratuit de 7 jours &rarr;</a>`

### 2.3 `website/es/index.html` (~line 159)
Find: `>Instalar gratis &rarr;</a>`
Replace: `>Prueba gratis 7 días &rarr;</a>`
(Write a literal `í`; the file is UTF-8 and already contains `ñ`/`ó`.)

### 2.4 `scripts/build-localized-eu-hubs.mjs` (generator for 2.1-2.3, so a rebuild does not revert them)
- `ctaInstall: 'Kostenlos installieren',` (~:386) -> `ctaInstall: '7 Tage kostenlos testen',`
- `ctaInstall: 'Installer gratuitement',` (~:499) -> `ctaInstall: 'Essai gratuit de 7 jours',`
- `ctaInstall: 'Instalar gratis',` (~:612) -> `ctaInstall: 'Prueba gratis 7 días',`
Do NOT touch `ctaInstall: 'Erweiterung installieren'` (:453) or `'Installer l’extension'` (:566): they are other entries and do not say "free". Do NOT run the generator (it may rewrite unrelated lines); edit the HTML by hand.

### 2.5 `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html` (protected winner, closing CTA ~line 288)
Find: `>Install Free Extension</a>`
Replace: `>Start 7-Day Free Trial</a>`
Exactly that string (TR-131 text, matches the site-wide CTA `Start 7-Day Free Trial` used on solutions/guides hubs). Href `/download?install=1` unchanged. Change NOTHING else on this page (not the `v1.4.0` badge 4 lines up, not the answer box, FAQ, title, h1, slug).

### 2.6 `website/solutions/index.html` (closing CTA paragraph ~line 385)
Find: `Run our Free Adblock Test Lab or install SWEEPR Deepblock free with 36,019 static DNR rules and automatic GDPR cookie rejection.`
Replace (critic final solutions-AT15, verbatim):
`No card needed. On day 8 the Pro features, blocking included, stop unless you pick a plan: £1.99 for the first month, then £4.99 a month, or £29.99 a year. One plan covers 5 devices, and you can cancel in one click.`
Write `£` literally (file is UTF-8; check `grep -c "£" website/solutions/index.html` already > 0, else use `&pound;`). The button beside it already reads "Start 7-Day Free Trial", so the trial length sits next to this line.

### 2.7 `website/guides/index.html` (closing CTA paragraph ~line 300)
Find: `Run our Free Adblock Test Lab or install SWEEPR Deepblock free on Chrome, Edge, Brave, Opera, and Firefox.`
Replace:
`The 8-point test lab shows which ads and trackers get through your current setup. Sweepr DeepBlock is free for 7 days with no card, then £1.99 for the first month and £4.99 a month after, or £29.99 a year.`
Deviation from critic final hub-AT12: dropped "in under 30 seconds". No timing claim exists on `website/tools/test-lab.html` (grep for "30 seconds|30-second|under 30" returns nothing), so it would be an unsourced number (hard rule 1). "8-point" matches the test lab's own "8-Point Adblock Test". Same `£` note as 2.6.

### 2.8 `website/privacy.html` (~line 191)
Find: `Installing the free extension needs no account, email, or card.`
Replace: `Installing the extension and starting the trial needs no account, email, or card.`
Rest of the sentence ("I collect minimal data on ... only when you buy Pro, sign in, or ask for help:") unchanged.

### 2.9 `notes.md` (TR-45 label-change annotation)
Append one row at the end of the table in `## 5. Active Experiments & Gary Illyes Checkpoints`:
```
| `PENDING` (owner: set to the deploy date) | `P0-13 / CRM-install-param` | Install CTA labels changed, hrefs unchanged (`/download?install=1`). `extension_install_started.cta_text` changes: `/de` "Kostenlos installieren →" to "7 Tage kostenlos testen →", `/fr` "Installer gratuitement →" to "Essai gratuit de 7 jours →", `/es` "Instalar gratis →" to "Prueba gratis 7 días →", `/solutions/geeksforgeeks-dev-portals-block-video-ads` "Install Free Extension" to "Start 7-Day Free Trial" (TR-45, TR-131). Split reports grouped by cta_text at this date. | Clicks `14d` | Ship date + `14d` | Prepared `2026-12-05`, not yet shipped |
```
No em-dashes, no corporate voice (notes.md is scanned by CORPORATE_VOICE_RE).

### Files affected (count: 9)
`website/de/index.html`, `website/fr/index.html`, `website/es/index.html`, `scripts/build-localized-eu-hubs.mjs`, `website/solutions/geeksforgeeks-dev-portals-block-video-ads.html`, `website/solutions/index.html`, `website/guides/index.html`, `website/privacy.html`, `notes.md`.
Not edited: `website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html`, `website/solutions/1337x-torrent-indexer-block-video-ads.html` (section 4).

## 3. Guardrails to honour (quoted)
- TR-45: "Href stays /download?install=1. Annotate the label change date, because these clicks are reported as extension_install_started grouped by cta_text (nav.js:514-520)." -> hrefs untouched; notes.md row 2.9.
- TR-131: "Ship now only the CTA label change to 'Start 7-Day Free Trial' with href /download?install=1 unchanged. Answer box and FAQ rewrites wait until after the gate with a 14-day GSC CTR baseline. Keep 'GeeksforGeeks Ad Blocker', title, h1, slug."
- Action guardrail: "On the protected Fandom (:295) and 1337x (:76) pages log a CL-notes-winners conflict before changing the label: TR-124 and TR-120 cover only their closed lists." -> logged, not shipped.
- TR-124: "Change only the step 2 sentence at :222 ..." (closed list; label not in it). TR-120: "Closed list only: '150+' to '160', Safari, v1.4.1, '8/8', 'native C++ DNR', the unsourced benchmark table numbers and '62%' RAM claim" (label not in it).
- Hard rules: no sitemap/IndexNow change, no noindex removal, keep analytics event names and `?install=1`. No em-dashes. Brand "Sweepr DeepBlock" in new English copy.
- Do NOT change: any title/h1/meta/slug/canonical/schema; the `cta_click`/`extension_install_started` code in `website/nav.js`; the day-8 line under the de/fr/es CTAs (separate part of those pages' P0 action, not in this action's fix); thorium page :197; download/pricing/faq/vs hits listed in section 1.

## 4. Conflict to log (not shipped)
Written to `CACHE/impl/P0-13/conflict-CL-notes-winners.md` by the planner:
- Fandom :295 `Install Free Extension` -> `Start 7-Day Free Trial` (href `/download?install=1` unchanged).
- 1337x :76 nav `Free Extension` (href `/download`) -> `Start 7-Day Free Trial` per this action (aiTell AT20 final was `Download`; tribunal to pick one).

## 5. Tests
1. `node --check scripts/build-localized-eu-hubs.mjs`
2. Leftover grep (expect 0 lines, apart from fandom :295 and 1337x :76):
   `grep -rnE "Free Extension|Kostenlos installieren|Installer gratuitement|Instalar gratis|install SWEEPR Deepblock free|Installing the free extension" website scripts --include=*.html --include=*.mjs | grep -v "website/en-"`
3. Positive greps: each new string appears once in its file; `grep -c 'href="/download?install=1"'` per edited HTML file is the same before and after; `ctaInstall:` count in the generator still 5.
4. `git -C /home/claude/wt/L5 diff | grep '^+' | grep -P '\x{2014}'` -> nothing (no em-dashes added).
5. `node scripts/technical-seo-audit.mjs` and `node scripts/schema-pricing-parity-audit.mjs` (pricing text added to two hubs; must not trip parity). Compare to a baseline run on the clean tree; report only new failures.
6. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20/Safari packaging).
7. Optional: `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` is not required (no nav/template/server change); run tier T3-5 sandbox build of EU hubs only if quick, since the generator string changed.
8. Revert test side effects before handing over: `git -C /home/claude/wt/L5 checkout -- data/`.

## 6. Owner steps
1. On deploy day: replace `PENDING` in the notes.md row with the live date and add a GA4 annotation "P0-13 install CTA labels changed" so `extension_install_started` by `cta_text` is split (TR-45).
2. Tribunal/owner: rule on `impl/P0-13/conflict-CL-notes-winners.md` (Fandom :295, 1337x :76), then apply the label there.
Status if all else lands: **partial** (two protected pages wait on the ruling).

## 7. Pages likely to change grade (conservative)
None change letter grade. Record resolved items with `to` = current grade:
- `de` D, `fr` D, `es` D: resolve AT4 (CTA label). Half-English template, number formats, LATAM GBP and missing day-8 line remain.
- `guides` C: resolves hub-AT12 and the "install SWEEPR Deepblock free" privacyPricing item. Hick's Law hero, sticky bar remain.
- `solutions` D: resolves solutions-AT15 and "Closing CTA says 'install free'".
- `privacy` D: resolves the "free extension" wording at :191 only; GA4/cookieless and lawful-basis issues keep D.
- `solutions__geeksforgeeks-dev-portals-block-video-ads` D: resolves AT6 and Law of Similarity (:288). v1.4.0 badge, FAQ and Fogg items remain.
- Fandom, 1337x: unchanged.
