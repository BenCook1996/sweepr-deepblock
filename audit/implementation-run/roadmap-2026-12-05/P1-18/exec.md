# P1-18 exec: one brand spelling and one feature name

LANE /home/claude/wt/FINAL (base HEAD 4dab985). Not committed. No git stash used.
Apply scripts (idempotent, exact-match or masked regex; a second run changes 0 files): `apply-scripts/` in this folder
(apply_web.py + engine.py + cta.py for website HTML, apply_ext.py, apply_server.py, gen.py for generators/store text, checks.py / faqcheck.py / verify_same.py for verification).

## Files changed: 145
- website/**/*.html: 109 files, 891 replacements (R1 feature rename 415, R2 body brand recasing 476; plus the explicit head edits on terms.html og:site_name and login.html title/og/twitter/og:site_name/og:image:alt, order.html box-title and h2).
  - R1 by pattern: Total Tab & RAM Tamer 265, Tab RAM Tamer 39, Tab and RAM Tamer 31, Auto-Hibernate Idle Tabs 30, Tab Tamer 11, bare RAM Tamer 9, "with" title joiner 9, "and" joiners 19, Tab & RAM Saver 1, TradingView link label 1.
  - R2 by pattern: SWEEPR Deepblock/DeepBlock/DEEPBLOCK 358 (merchantName line skipped), bare SWEEPR 102, bare Deepblock/DeepBlock 13, wordmarks 3.
- website/nav.js: 1 label change + cta_text override (see deviation 1).
- extension: popup.html 7, popup.js 3, welcome.html 5, welcome.js 5, background.js 3 (exactly the plan's list).
- server.js: 22 plan replacements + 2 em-dash fixes on edited lines (see deviation 4).
- Generators/store text (R1 only, no brand recasing): 29 files, 139 replacements: 17 scripts/docs, 9 dist/store-listings/*.md, dist/organic-community-seeding-kit.md/.json, store-creatives/README.md. build-vs-og-images.mjs ROWS now 'Cookie Auto-Reject and Tab & RAM Tamer' and 'Tab & RAM Tamer and Support', matching the edited /vs pages.

## Deviations from the plan
1. GA4 cta_text kept stable (caller instruction: do not change cta_text). nav.js sends `cta_text = link.textContent.trim().slice(0,60)` for links to /pricing, /order, /download, /test-lab and store hosts. 99 such links had a renamed label: the site nav "Tab & RAM Tamer / Included in Pro" card (95 static pages), 1337x (2), investing-tradingview (1), browser-ram-calculator "Get Sweepr DeepBlock Pro" (1). Each now carries `data-cta-text="<exact old value>"` and nav.js:665 uses that attribute when present, else the old textContent rule. Verified with Python's HTML parser: 99/99 attributes equal the HEAD cta_text. The same attribute was added to the nav.js template and the scripts/lib/holographic-shell.mjs nav tile (values computed from their own templates). The old name survives only inside these invisible attributes.
2. scripts/daily-50-seo-pages.mjs:372 shortTitle 'Hibernate Idle Tabs & Save RAM' left as is: it is a verb phrase for a topic (slug hibernate-idle-background-tabs), not the toggle name, and the rename would read 'Tab & RAM Tamer and Save RAM'. Only the toggle name 'Auto-Hibernate Idle Tabs' was renamed (30 website hits, all instructions to enable the popup toggle that is now called Tab & RAM Tamer).
3. `RAM Tamer` in a PAD XML template (sync-geo-and-llms.mjs:244/254) uses `&amp;` because the template is XML.
4. server.js:568 and :4454: the em-dash on each edited line was replaced (': ' and ', ') so the edited lines carry no em-dash (house style). Brand casing in the 568 Stripe description stays 'SWEEPR Deepblock Pro' as planned.

## Not changed (as planned)
Brand casing in <title>, meta/og/twitter, h1 and JSON-LD on registry/held pages (except terms og:site_name and login head); protected winners' heads (byte-identical); manifest.json and _locales (extName); safari/** (its background.js still says 'Tab Hibernation' and 'SWEEPR Deepblock'); Stripe/plan name fields; purchase item_name (server.js:3894) and begin_checkout item_name; nav.js:39 title fallback; device_name values; merchantName (order.html:1684); OG images; licence-key formats; download filenames; brand casing in generators and dist store listings. Also not in scope: the ad CSV exports in dist/*.csv (paid-ad copy with character limits).

## Tests
- node --check: server.js, website/nav.js, extension/background.js, popup.js, welcome.js, all 17 changed scripts: pass. organic-community-seeding-kit.json parses.
- technical-seo-audit: PASS (100% compliance). gsc-consolidation-redirect-guard --check --strict: Healthy, 0 broken/loops/conflicts. schema-pricing-parity-audit: 0 errors, 1 pre-existing £89.97 warning.
- node --test extension-fixes, security-20-pentest, trial-and-cmp, fact-sheet, download-permissions-table, p1-4-no-second-subscription: 78/79 pass; only E20 (Windows-only) fails. p1-21-support-context: 5/5.
- e2e-seo-master tiers 1-4: 88 pass, 4 fail, 1 skip; the 4 fails are the known environmental baseline (T1-28, T2-32, T3-18, T4-09, :4173 dashboard).
- Targeted (checks.py): 5a protected winners title/meta/og/twitter/canonical/h1 byte-identical to HEAD: pass. 5b registry heads: brand casing unchanged on all 98; title/h1/meta differ only by the R1 rename (one false flag on guides/index.html meta, checked by eye: only 'Tab RAM Tamer' -> 'Tab &amp; RAM Tamer'). 5c leftovers: 0 outside masks (the only hits are the data-cta-text values). 5d bad joins / doubled brand: 0. 5e invariant tokens (SWEEPR-DB-, SWEEPR-TRIAL-, installer/apk names, ram-tamer, autoRamTamer, SWEEPR_, href=, src=, id=): counts unchanged. 5f every JSON-LD block parses; no new FAQ question/visible-text mismatches. 5g tag balance (a, span, strong, em, code, h1-h3, li, td, div, p, button) unchanged on every changed page. 5h em-dash count did not rise in any file. Internal links: the sorted href list of every changed file equals HEAD (no link lost or changed).
- Test side effects: none left (no data/ changes, no extension/_metadata).

## Owner steps (unchanged from plan section 5)
1. Paste the updated feature line from dist/store-listings/<locale>.md into the Chrome, Edge, Firefox and Opera listings; ship the popup/welcome/background strings in the next extension release.
2. Re-render store creative slide-5-ram-tamer-privacy.png (and any creative with 'Total Tab & RAM Tamer' or the 'SWEEPR Deepblock' wordmark).
3. Optional: Stripe Dashboard product display names, Google Pay merchant name, vs OG images for pie-adblock and ublock-origin-lite.
4. Tribunal ruling needed for brand casing in registry heads/h1/JSON-LD (~90 pages), extName/manifest, safari copies and generator templates.
5. Annotate GA4: none needed for cta_text (values preserved); page_title changes on pages whose <title> carried the old feature name (TR-65 rename).

## Iteration 1

Fixed both review-1 issues by hand-editing only the feature token (generator not run, brand casing untouched, no git stash):
1. `website/pad.xml:42` "Element Zapper, Total Tab &amp; RAM Tamer, and" -> "Element Zapper, Tab &amp; RAM Tamer, and"; `website/pad.xml:68` "5. Element Zapper &amp; Total Tab &amp; RAM Tamer:" -> "5. Element Zapper and Tab &amp; RAM Tamer:" (matches generator). `website/geo-benchmark-feed.json:5` "Total Tab & RAM Tamer capabilities" -> "Tab & RAM Tamer capabilities"; `:66` "Total Tab & RAM Tamer Pro" -> "Tab & RAM Tamer Pro" (matches generator).
2. `chocolatey/sweepr-deepblock.nuspec:26` "Element Zapper, and Total Tab &amp; RAM Tamer)" -> "Element Zapper, and Tab &amp; RAM Tamer)"; "SWEEPR Deepblock" casing on that line left as is (owner step 4).

Checks: `grep "Total Tab"` on the three files: 0 hits. nuspec and pad.xml parse with xml.dom.minidom (OK). geo-benchmark-feed.json parses with JSON.parse (OK). Diff: 3 files, 5 lines changed, feature token only. README.md:35 (optional note) left unchanged.
