# P1-27 plan: Fix the locale pages (translate /de, /es, /fr chrome; hold en-* drafts for Gate 3)

Lane: L3, worktree `/home/claude/wt/L3` (branch `lane/L3`, HEAD 352104c). Edit only there. Do not commit (reviewer commits).
Line numbers below are from the L3 worktree on 5 Dec; always locate by the quoted text.

## 1. Goal and findings closed

Action fix (actions.json P1-27): "Add per-locale string tables for the nav, mobile drawer, footer and sticky bar; format prices with Intl.NumberFormat('de-DE'|'es-ES'|'fr-FR',{style:'currency',currency:'EUR'}) from PRICING_BY_CURRENCY values; cut the locale hero to 2 CTAs and collapse the technical sections into <details>. en-au/ca/ie/nz: delete the 'Staged Geo Guide' label, fix the h2 grammar, keep noindex and out of the sitemap."

Findings this closes (page slug: issue label):
- de, es, fr: contentIssues "Keep Voice Consistent, Adapt Tone to Context" (half-English nav, drawer, footer, sticky bar) via de/es/fr-AT1 (nav), AT2 (sticky bar), AT3 (footer).
- de, es, fr: uxLawIssues "Jakob's Law" (English number format '36,019', '20,000' ... in a de/es/fr page) and the de price format '€34,99' (German puts the symbol after the amount).
- de, es, fr: uxLawIssues "Choice Overload" (4 hero CTAs) and responsive "The page is very long on mobile, and 7 CTAs compete for the first screens" (partly: hero cut to 2, technical sections collapsed).
- de, es, fr: responsive "Text under 12px (badges and sticky bar subtitle)" (the 11px '36,019 Static Rules' badge is deleted per deleteList; sticky subtitle raised to text-xs).
- de, es, fr deleteList: "'36,019 Static Rules' English badge" and "suite and Test Lab hero buttons".
- de-AT9 (price label), es-AT7 (price microcopy calque), es-AT8 (English 'Ejecutar Test Lab' hero button, removed with the hero cut), fr-AT8 (German 'Pur Abo' in a French heading), fr-AT9 (English link label 'Auto-Reject Cookie Banners Guide').
- en-au, en-ca, en-ie, en-nz: deleteList "'Staged Geo Guide': an internal planning label shown to users" (AT1), AT4 (h2 grammar "Built for Australia Browsers and Local Pricing"), AT5 (unproven 'local sites' paragraph: approved final is [DELETE]).

Approach note ("string tables"): /de, /es, /fr are static HTML whose nav, drawer, footer and sticky bar are already in the raw HTML (nav.js only injects chrome when it is missing, nav.js:299 and :389-409), so translating in the HTML is the right "string table": crawlers and no-JS readers see German/French/Spanish. A runtime swap would leave English in the served HTML. The one piece of chrome nav.js injects on these pages is the Google Analytics consent bar (English, nav.js:197-271); it gets a small per-locale string table keyed on `<html lang>`.

Do NOT run `scripts/build-localized-eu-hubs.mjs` (`npm run seo:build-eu` / `cmo:sync-all`): I ran it in a throwaway worktree and it is stale. It rewrites /de /fr /es with `robots index, follow` (breaks the held-noindex rule), brand "SWEEPR Deepblock" titles and `og-image.png`, and would wipe these edits. Leave the generator untouched in this action (see section 6).

## 2. Guardrails (binding; quoted)

- TR-43: "Keep the reciprocal 5-tag hreflang set and canonicals byte-identical. Translated nav and footer keep the same hrefs as the CL-P0-6 footer. Number formatting must not change price values from PRICING_BY_CURRENCY (server.js:242). Translate nav and footer first; change title and h1 in separate releases at least 14 days apart, each after a 14-day GSC CTR baseline."
  -> Do NOT change `<title>`, `<h1>`, meta description, og/twitter tags, canonical, hreflang, robots or JSON-LD on any of the 7 pages. de-AT5 (h1), de-AT6 / es-AT6 (lede rewrites), es-AT5 (badge) are NOT in this action.
- TR-44 (Reject): "Add &currency=eur to the /order?plan= links" was rejected. Do NOT add `&currency=` anywhere; do not add currency-pinned buy buttons (including on en-* cards).
- TR-41 / TR-42: "No en-au/ca/ie/nz launch at the ~24 Dec 85% gate. Lift noindex and add hreflang only at OPERATOR_CHECKLIST Gate 3 (>= 90% indexation) with tribunal sign-off." "Keep the drafts noindex and out of the sitemap; decide rewrite vs merge at Gate 3. Any rewrite uses only real regional facts (prices from PRICING_BY_CURRENCY; no Suite offer for CAD/AUD/NZD)." -> keep `noindex, follow`, add no hreflang, no sitemap/IndexNow edits, no en-* h1/title change, no Suite on en-*.
- TR-45: "Href stays /download?install=1. Annotate the label change date, because these clicks are reported as extension_install_started grouped by cta_text (nav.js:514-520)." -> sticky bar and nav CTA hrefs unchanged; add a PENDING annotation row to notes.md (step 3.6).
- ROLES rule 3: do not remove noindex from /en-* (and /de /fr /es stay `noindex, follow` too: tests T1-03, T2-11, T4 assert it).
- ROLES rule 5: keep `?install=1`, `?plan=` on every link that stays. Element IDs used by nav.js/tests must stay: `navDropdownContainer`, `navDropdownBtn`, `navDropdownMenu`, `navDropdownChevron`, `langDropdownContainer`, `langDropdownBtn`, `langDropdownMenu`, `currentLangFlag`, `currentLangCode`, `mobileMenuBtn`, `mobileMenuIconOpen/Close`, `mobileNavDrawer`, `mobileStickyDownloadBtn`, `eu-browser-matrix`.
- P0-8 (lane L4) renamed the Test Lab nav/footer label to "Adblock Test" and dropped "8/8" site-wide. So the approved AT3 label "8/8-Adblock-Test" must be used WITHOUT "8/8" (see 3.2). This is the one deviation from the critic-approved finals.
- House style: no em-dashes, no hype words, brand "Sweepr DeepBlock". German uses "Sie" (matches the page), French "vous", Spanish "tú" (matches the page).
- Not protected winners (none of the 7 pages is in the 6 protected winners).

## 3. Exact changes

### 3.0 Cross-lane overlap (read before editing)

Other lanes changed the same files (not yet in L3):
- L5 P0-13 (b86f533): hero CTA line in de/es/fr (`Kostenlos installieren` etc.).
- L5 P0-27 (909d4a7): fr hero lede (fr :164), fr first-section h2 (fr :175) and its first `<p>` (fr :179), and the generator.
- L4 P0-8 (e63607d): drawer and footer Test Lab labels in de/es/fr/en-*; en-* dropdown card and hero "Run 8/8 Test Lab".
Rules for this lane:
1. Hero install CTA (de/es/fr :166): set it byte-identical to P0-13's text (given in 3.1.F), so the merge either applies cleanly or the resolution is "take L3".
2. fr :164, :175 and :179: do not touch (P0-27 owns them; the '36,019' in fr :164 becomes '36&#8239;019' when L5 merges).
3. Drawer/footer Test Lab lines: we translate them (expected conflict with L4; resolution: take L3's localised line).
Record these in exec.md under "Merge notes".

### 3.1 website/de/index.html, website/fr/index.html, website/es/index.html (3 files)

Edits A to L apply to all three files; the chrome (nav, drawer, footer, sticky) is identical across the three except the flag/code and copyright line, so each quoted "before" exists once per file.

A. Head: add one `<style>` block (translated labels are longer; measured with Playwright: at 768-1279px the German/French/Spanish desktop nav overlaps the language and login buttons, and at 360-390px the Spanish/French/German login label squeezes the brand to 80-100px). Insert directly AFTER the line `  <link rel="stylesheet" href="/style.css?v=20261122">` (nothing else in `<head>` changes):
```html
  <style>
    /* Translated nav labels are longer: full desktop nav from 1280px, menu button below that. */
    @media (max-width: 1279.98px) {
      #localeNavLinks, #localeNavCta { display: none !important; }
      #mobileMenuBtn { display: inline-flex !important; }
      #mobileNavDrawer:not(.hidden) { display: block !important; }
    }
    @media (max-width: 479.98px) {
      #localeNavLogin { display: none !important; }
    }
  </style>
```
(Login stays reachable in the drawer on narrow screens. I prototyped this: no horizontal overflow and the brand is not clipped at 320/360/390/480/600/768/1024/1279/1280/1440; the drawer opens at 768 and 1024. The Tailwind build has no `lg:inline-flex`/`xl:*` classes, hence the small style block.)

B. Top nav (de/fr/es-AT1 finals). Replace in each file:

| before (exact) | de | fr | es |
|---|---|---|---|
| `<div class="hidden md:flex items-center gap-2">` | `<div id="localeNavLinks" class="hidden md:flex items-center gap-2">` | same | same |
| `<a href="/#features" class="btn btn-ghost text-sm">Features</a>` | `...>Funktionen</a>` | `...>Fonctionnalités</a>` | `...>Funciones</a>` |
| `<a href="/pricing" class="btn btn-ghost text-sm">Pricing</a>` | `...>Preise</a>` | `...>Tarifs</a>` | `...>Precios</a>` |
| `<span>Compare &amp; Guides</span>` | `<span>Vergleiche &amp; Ratgeber</span>` | `<span>Comparatifs et guides</span>` | `<span>Comparativas y guías</span>` |
| `aria-label="Select Language"` | `aria-label="Sprache wählen"` | `aria-label="Choisir la langue"` | `aria-label="Elegir idioma"` |
| `<a rel="nofollow" href="/login" class="btn btn-ghost text-xs sm:text-sm !px-2.5 sm:!px-4 min-h-[48px] min-w-[48px]">Login</a>` | add `id="localeNavLogin"` after `href="/login"`; text `Anmelden` | text `Connexion` | text `Iniciar sesión` |
| `<a href="/download?install=1" class="hidden md:inline-flex btn btn-go gap-2">` | `<a href="/download?install=1" id="localeNavCta" class="hidden md:inline-flex btn btn-go gap-2">` | same | same |
| `<span>Add to Browser</span>` | `<span>Zum Browser hinzufügen</span>` | `<span>Ajouter au navigateur</span>` | `<span>Añadir al navegador</span>` |
| `aria-label="Toggle navigation menu"` | `aria-label="Menü öffnen oder schließen"` | `aria-label="Ouvrir ou fermer le menu"` | `aria-label="Abrir o cerrar el menú"` |

Compare dropdown (inside `#navDropdownMenu`, hrefs unchanged):

| before | de | fr | es |
|---|---|---|---|
| `>Sweepr DeepBlock vs Total Adblock</span>` | `>Sweepr DeepBlock vs. Total Adblock</span>` | `>Sweepr DeepBlock face à Total Adblock</span>` | `>Sweepr DeepBlock frente a Total Adblock</span>` |
| `>Comparison</span>` | `>Vergleich</span>` | `>Comparatif</span>` | `>Comparativa</span>` |
| `See how Sweepr DeepBlock compares on YouTube ads, automatic cookie pop-up closing, URL tracker stripping, and honest pricing.` | `So schneidet Sweepr DeepBlock bei YouTube-Werbung, Cookie-Bannern, Tracking-Links und Preisen ab.` | `Comparez Sweepr DeepBlock sur les pubs YouTube, les bandeaux cookies, les liens pistés et les tarifs.` | `Compara Sweepr DeepBlock en anuncios de YouTube, avisos de cookies, enlaces con rastreo y precios.` |
| `>Included in Pro</span>` | `>In Pro enthalten</span>` | `>Inclus dans Pro</span>` | `>Incluido en Pro</span>` |
| `Automatically hibernates inactive background tabs to reduce browser memory usage.` | `Legt Tabs, die Sie 10 Minuten nicht nutzen, schlafen und spart so Speicher.` | `Met en veille les onglets inutilisés depuis 10 minutes pour libérer de la mémoire.` | `Pone en reposo las pestañas que llevas 10 minutos sin usar y libera memoria.` |

Keep "Total Tab &amp; RAM Tamer" (product name). (10-minute tab sleep is a canonical fact, BRIEF.md.)

C. Mobile drawer `#mobileNavDrawer` (7 links, hrefs unchanged). Replace the `<span>` texts:

| before | de | fr | es |
|---|---|---|---|
| `<span>Pricing &amp; Plans</span><span class="text-xs text-emerald-700">Save 50%</span>` | `<span>Preise</span><span class="text-xs text-emerald-700">Rund 50 % sparen</span>` | `<span>Tarifs</span><span class="text-xs text-emerald-700">Environ 50 % d’économie</span>` | `<span>Precios</span><span class="text-xs text-emerald-700">Ahorra cerca del 50 %</span>` |
| `<span>Download Extension</span>` | `<span>Erweiterung herunterladen</span>` | `<span>Télécharger l’extension</span>` | `<span>Descargar la extensión</span>` |
| `<span>Vs Total Adblock</span>` | `<span>vs. Total Adblock</span>` | `<span>Face à Total Adblock</span>` | `<span>Frente a Total Adblock</span>` |
| `<span>Live Adblock Test Lab</span>` | `<span>Adblock-Test</span>` | `<span>Test anti-pub</span>` | `<span>Test de bloqueo</span>` |
| `<span>Benchmarks</span>` (drawer) | `<span>Benchmarks</span>` (keep) | keep | keep |
| `<span>Support</span>` (drawer) | `<span>Support</span>` (keep; German loanword) | `<span>Assistance</span>` | `<span>Soporte</span>` |
| `<span>Customer Login</span>` | `<span>Anmelden</span>` | `<span>Connexion</span>` | `<span>Iniciar sesión</span>` |

"Rund 50 %" check: EUR yearly 34,99 vs 12 x 5,99 = 71,88 is a 51% saving (PRICING_BY_CURRENCY.eur annualAmount 3499, monthlyAmount 599), so "about 50%" is true and matches the English "Save 50%".

D. Footer (de/fr/es-AT3 finals, all 18 hrefs unchanged and in the same order):
- Heading `>Popular Ad Blocker Guides &amp; Comparisons</div>` -> de `>Ratgeber &amp; Vergleiche</div>`, fr `>Guides et comparatifs</div>`, es `>Guías y comparativas</div>`.
- Link labels, in order (href -> de / fr / es):
  1. `/vs` Comparisons -> `Vergleiche (Englisch)` / `Comparatifs (en anglais)` / `Comparativas (en inglés)`
  2. `/vs/total-adblock` vs Total Adblock -> `vs. Total Adblock (Englisch)` / `Face à Total Adblock (en anglais)` / `Frente a Total Adblock (en inglés)`
  3. `/vs/ublock-origin-lite` -> `vs. uBlock Origin Lite (Englisch)` / `Face à uBlock Origin Lite (en anglais)` / `Frente a uBlock Origin Lite (en inglés)`
  4. `/vs/adguard-extension` -> `vs. AdGuard (Englisch)` / `Face à AdGuard (en anglais)` / `Frente a AdGuard (en inglés)`
  5. `/vs/adblock-plus` -> `vs. AdBlock Plus (Englisch)` / `Face à AdBlock Plus (en anglais)` / `Frente a AdBlock Plus (en inglés)`
  6. `/setup/thorium-chromium-browser` -> `Thorium einrichten (Englisch)` / `Installer sur Thorium (en anglais)` / `Instalar en Thorium (en inglés)`
  7. `/setup/google-chrome-manifest-v3` -> `Chrome (MV3) einrichten (Englisch)` / `Installer sur Chrome (MV3) (en anglais)` / `Instalar en Chrome (MV3) (en inglés)`
  8. `/setup/mozilla-firefox-desktop-android` -> `Firefox einrichten (Englisch)` / `Installer sur Firefox (en anglais)` / `Instalar en Firefox (en inglés)`
  9. `/setup/brave-macos-apple-silicon` -> `Brave auf dem Mac einrichten (Englisch)` / `Installer sur Brave (Mac) (en anglais)` / `Instalar en Brave (Mac) (en inglés)`
  10. `/guides/how-to-block-youtube-ads-chrome-manifest-v3-2026` -> `YouTube-Werbung blockieren (Englisch)` / `Bloquer les pubs YouTube (en anglais)` / `Bloquear anuncios de YouTube (en inglés)`
  11. `/guides/how-to-automatically-reject-cookie-banners-uk` -> `Cookie-Banner automatisch ablehnen (Englisch)` / `Refuser les cookies automatiquement (en anglais)` / `Rechazar cookies automáticamente (en inglés)`
  12. `/tools/test-lab` (currently `8/8 Adblock Test Lab`) -> `Adblock-Test (Englisch)` / `Test anti-pub (en anglais)` / `Test de bloqueo (en inglés)` (approved finals minus "8/8", per P0-8)
  13. `/tools/browser-ram-calculator` -> `RAM-Rechner (Englisch)` / `Calculateur de RAM (en anglais)` / `Calculadora de RAM (en inglés)`
  14. `/benchmarks` -> `MV3-Benchmarks (Englisch)` / `Benchmarks MV3 (en anglais)` / `Benchmarks MV3 (en inglés)`
  15. `/ai-info` (Product Facts &amp; AI Info) -> `Fakten und Preise (Englisch)` / `Faits et tarifs (en anglais)` / `Datos y precios (en inglés)`
  16. `/terms` -> `AGB (Englisch)` / `Conditions d’utilisation (en anglais)` / `Condiciones de uso (en inglés)`
  17. `/refund` -> `Rückerstattung (Englisch)` / `Remboursement (en anglais)` / `Política de reembolso (en inglés)`
  18. `/support` -> `Support (Englisch)` / `Assistance (en anglais)` / `Soporte (en inglés)`
- Copyright line:
  - de: `&copy; 2026 Benjamin Cook (trading as Sweepr DeepBlock). UK Sole Trader. Alle Rechte vorbehalten.` -> `&copy; 2026 Benjamin Cook (handelnd als Sweepr DeepBlock), Einzelunternehmer in Großbritannien. Alle Rechte vorbehalten.`
  - fr: `... UK Sole Trader. Tous droits réservés.` -> `&copy; 2026 Benjamin Cook (sous le nom Sweepr DeepBlock), entrepreneur individuel au Royaume-Uni. Tous droits réservés.`
  - es: `... UK Sole Trader. Todos los derechos reservados.` -> `&copy; 2026 Benjamin Cook (con el nombre comercial Sweepr DeepBlock), autónomo en el Reino Unido. Todos los derechos reservados.`

E. Sticky bar (de/fr/es-AT2 finals; href and id unchanged):
- `<div class="text-[11px] font-semibold text-emerald-700 truncate">14-Day Money-Back Guarantee</div>` -> `<div class="text-xs font-semibold text-emerald-700 truncate">` + de `14 Tage Geld zurück` / fr `Satisfait ou remboursé 14 jours` / es `Garantía de reembolso de 14 días` + `</div>`.
- `<span>Install Now</span>` -> de `<span>7 Tage gratis testen</span>` / fr `<span>Essayer 7 jours gratuits</span>` / es `<span>Probar gratis 7 días</span>`.
- es only: if the render check (section 4.6) shows the subtitle truncated at 390px (scrollWidth > clientWidth), use the critic's fallback `14 días para pedir reembolso`.

F. Hero: cut to 2 CTAs (Choice Overload). Replace the 4 lines inside `<div class="flex flex-wrap gap-3 pt-1">` with exactly 2:
- Line 1 (install CTA): make it byte-identical to lane L5's P0-13 text (approved de/es/fr-AT4; href unchanged):
  - de: `        <a href="/download?install=1" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm no-underline">7 Tage kostenlos testen &rarr;</a>`
  - fr: `        <a href="/download?install=1" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm no-underline">Essai gratuit de 7 jours &rarr;</a>`
  - es: `        <a href="/download?install=1" class="btn btn-go px-5 py-3 rounded-xl font-bold text-sm no-underline">Prueba gratis 7 días &rarr;</a>`
- Line 2: replace the `/order?plan=annual` hero button with an in-page link to the prices (same classes as the old annual button, no rel):
  - de: `        <a href="#preise" class="btn px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-900 font-bold text-sm no-underline">Preise ansehen</a>`
  - fr: `        <a href="#tarifs" class="...same classes...">Voir les tarifs</a>`
  - es: `        <a href="#precios" class="...same classes...">Ver precios</a>`
- Delete the `/order?plan=suite_annual` hero button and the `/tools/test-lab` hero button (de "Komplett-Paket (€99,99/Jahr) →", "Live Test Lab starten →"; fr "Suite Complète (99,99 €/an) →", "Lancer le Test Lab →"; es "Suite Completa (99,99 €/año) →", "Ejecutar Test Lab →"). The Suite stays in the price grid (`/order?plan=suite_annual` card button) and the Test Lab stays in the related-tools grid and footer.
- Add the anchor id to the price section: `<section class="glass-card bg-white border border-emerald-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">` -> `<section id="preise" class="...">` (fr `id="tarifs"`, es `id="precios"`).

G. Delete the English badge in the first section header (deleteList; it is also the 11px text): delete the whole line `        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 shrink-0">v1.4.1 · 36,019 Static Rules</span>` (de/fr/es :176). Leave its `<h2>` (fr :175 belongs to P0-27; do not touch it).

H. Collapse the technical sections into one `<details>` and keep the honest-limit note visible:
1. Move the amber note block (the `<div class="bg-amber-50 border border-amber-200 border-l-4 ...">` ... `</div>`, de/fr/es :216-219) up so it sits directly after the first section's closing `</section>` (:203), i.e. before the second section.
2. Wrap the second section (`<section class="glass-card p-6 sm:p-8 ...">` whose h2 is de "Technische Analyse: Usercentrics Shadow-DOM &amp; Sourcepoint Scroll-Entsperrung" / fr "Ingénierie Didomi (#didomi-host) &amp; Quantcast (.qc-cmp2-container)" / es "Compatibilidad AEPD &amp; TCF v2.2 en España") AND the browser-matrix block (`<div class="space-y-3">` ... `</div>` that contains `<section id="eu-browser-matrix">`) in:
```html
    <details class="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-sm">
      <summary class="cursor-pointer select-none py-2 text-lg font-extrabold text-gray-900">Technische Details</summary>
      <div class="space-y-6 pt-4">
        ...second section, unchanged...
        ...browser-matrix div, unchanged...
      </div>
    </details>
```
   Summary text: de `Technische Details`, fr `Détails techniques`, es `Detalles técnicos`. Do not re-indent the wrapped lines (keeps the diff reviewable). Order after the edit: hero, first section (cards), amber note, `<details>`, prices, FAQ, related tools.

I. Number formatting (Jakob's Law; Intl output checked with Node 22 ICU). In the `<body>` only (never `<head>`, JSON-LD, or attributes), replace the English thousands format:
- de (Intl de-DE): `36,019`->`36.019`, `20,000`->`20.000`, `12,000`->`12.000`, `4,000`->`4.000`. Occurs at de :164 lede, :183 h3, :184 card text, :232 table row, :294 FAQ (:176 is deleted in G).
- es (Intl es-ES; note es-ES writes 4-digit numbers without a separator): `36,019`->`36.019`, `20,000`->`20.000`, `12,000`->`12.000`, `4,000`->`4000`. es :164, :183, :184, :232, :294.
- fr (Intl fr-FR, narrow no-break space U+202F, written as `&#8239;` like P0-27): `36,019`->`36&#8239;019`, `20,000`->`20&#8239;000`, `12,000`->`12&#8239;000`, `4,000`->`4&#8239;000`, and the existing plain-space forms in fr :184 (`20 000`, `12 000`, `4 000`) -> `20&#8239;000`, `12&#8239;000`, `4&#8239;000`. fr :183, :184, :232, :294. EXCEPTION: leave fr :164 (hero lede) untouched; P0-27 on L5 rewrites that line with `36&#8239;019`.
Other numbers (229, 100, 18, 10, 5, 14, 7) need no change.

J. Price formatting from PRICING_BY_CURRENCY.eur (annualAmount 3499, sixMonthAmount 2299, introMonthlyAmount 199, monthlyAmount 599, suiteAnnualAmount 9999, suiteStandaloneAnchorAmount 18497; derived 3499/12=2,92, 2299/6=3,83, 9999/12=8,33). `new Intl.NumberFormat('de-DE'|'fr-FR'|'es-ES',{style:'currency',currency:'EUR'})` gives `34,99 €` with U+00A0 before € for all three locales. Write it as `&nbsp;€`. Values do not change.
- de price grid (and nowhere else in body):
  - `Jahrestarif (-51% vs. Monat)` -> `1 Jahr (rund halb so teuer wie monatlich)` (de-AT9 final; 34,99 is 49% of 71,88, so "about half" holds)
  - `€34,99/Jahr` -> `34,99&nbsp;€/Jahr`
  - `€2,92/Monat äquiv. · Flache Verlängerung` -> `2,92&nbsp;€/Monat äquiv. · Verlängert sich zum gleichen Preis` (de-AT9 final; terms section 3 "Automatic & Flat Renewal" backs same-price renewal for the yearly plan, see P0-31)
  - `€22,99 / 6 Mon.` -> `22,99&nbsp;€ / 6 Mon.`; `€3,83/Monat äquiv.` -> `3,83&nbsp;€/Monat äquiv.`
  - `Monatstarif (€1,99 Start)` -> `Monatstarif (1,99&nbsp;€ im 1. Monat)`; `€1,99 1. Mon.` -> `1,99&nbsp;€ im 1. Monat`; `Danach €5,99/Monat` -> `Danach 5,99&nbsp;€/Monat`
  - `€99,99/Jahr` (price grid) -> `99,99&nbsp;€/Jahr`; `€8,33/Mo. äquiv. (Einzeln €184,97)` -> `8,33&nbsp;€/Monat äquiv. (einzeln 184,97&nbsp;€)`
- fr price grid: every `N,NN €` (plain space) -> `N,NN&nbsp;€` (`34,99 €/an`, `2,92 €/mois`, `22,99 € / 6 mois`, `3,83 €/mois`, `1,99 € 1er mois` x2, `5,99 €/mois`, `99,99 €/an`, `8,33 €/mois`, `184,97 €`). Wording unchanged.
- es price grid: same `N,NN €` -> `N,NN&nbsp;€` normalisation, plus es-AT7: `2,92 €/mes equiv. · Renovación plana` -> `Equivale a 2,92&nbsp;€ al mes · Se renueva al mismo precio`.
- The hero's old price buttons are gone (F), so no prices remain in the hero. Do not touch JSON-LD `lowPrice`/`highPrice`.

K. fr only, approved finals on lines inside blocks this action moves/wraps:
- fr-AT8: `<h2 class="text-base font-extrabold text-gray-900 mb-1.5">Précision sur les murs stricts Pay-or-Consent (« Pur Abo »)</h2>` -> `...>Limite : les murs « accepter ou payer »</h2>`
- fr-AT9: `<p class="m-0">Consultez également notre guide complet sur les bannières TCF v2.2 : <a href="/guides/how-to-automatically-reject-cookie-banners-uk" class="text-emerald-700 font-semibold underline">Auto-Reject Cookie Banners Guide</a>.</p>` -> `<p class="m-0">Pour aller plus loin : <a href="/guides/how-to-automatically-reject-cookie-banners-uk" class="text-emerald-700 font-semibold underline">refuser automatiquement les cookies</a> (en anglais).</p>` (href unchanged; also removes the "notre guide" voice break).

L. Leave unchanged: `<head>` apart from A, the breadcrumb (text and `aria-label="Breadcrumb"`, which tests select on), the h1, the hero badge and lede (except number format in de/es), the language-switcher entries (hreflang attributes stay byte-identical), the related-tools grid, FAQ wording, JSON-LD, the "SWEEPR Deepblock" brand spellings in body copy (separate issue).

### 3.2 website/en-au, en-ca, en-ie, en-nz /index.html (4 files)

1. Badge (AT1 final; deletes "Staged Geo Guide"): `<span>Australia (AUD) · Staged Geo Guide &middot; By Benjamin Cook</span>` -> `<span>Made by Benjamin Cook, UK sole trader</span>`; same for `Canada (CAD) ·...`, `Ireland (EUR) ·...`, `New Zealand (NZD) ·...`.
2. h2 grammar (AT4 final): `Built for Australia Browsers and Local Pricing` -> `Prices in AUD`; `Built for Canada Browsers and Local Pricing` -> `Prices in CAD`; `Built for Ireland Browsers and Local Pricing` -> `Prices in EUR`; `Built for New Zealand Browsers and Local Pricing` -> `Prices in NZD`.
3. Delete the `<p class="text-base text-gray-700 leading-relaxed max-w-prose m-0">...</p>` line directly under that h2 (AT5 final "[DELETE]": no local test data backs "Australian news sites and retail stores stack heavy header ads...", "Canadian sites increasingly load Quebec Law 25...", "Irish and EU news portals load strict GDPR consent overlays...", "New Zealand shoppers and readers see slow pages..."). Leave the price grid that follows.
4. Keep `<meta name="robots" content="noindex, follow">`, title, h1, all other copy, and add no hreflang, `&currency=` or Suite card. Do not touch the hero buttons (L4 P0-8 changed "Run 8/8 Test Lab" there).

### 3.3 website/nav.js (1 file): per-locale strings for the injected consent bar

In `initSweeprConsentBar` (nav.js:197-271), locate `bar.setAttribute('aria-label', 'Google Analytics choice');` and replace it with:
```js
      const consentCopy = {
        en: { region: 'Google Analytics choice', ask: 'Can I count your visit with Google Analytics? ', how: 'How I use it', yes: 'Yes', no: 'No' },
        de: { region: 'Auswahl zu Google Analytics', ask: 'Darf ich Ihren Besuch mit Google Analytics zählen? ', how: 'So nutze ich es (Englisch)', yes: 'Ja', no: 'Nein' },
        fr: { region: 'Choix pour Google Analytics', ask: 'Puis-je compter votre visite avec Google Analytics ? ', how: 'Comment je l’utilise (en anglais)', yes: 'Oui', no: 'Non' },
        es: { region: 'Elección sobre Google Analytics', ask: '¿Puedo contar tu visita con Google Analytics? ', how: 'Cómo lo uso (en inglés)', yes: 'Sí', no: 'No' }
      };
      let pageLang = 'en';
      try { pageLang = String((document.documentElement && document.documentElement.lang) || 'en').slice(0, 2).toLowerCase(); } catch (e) {}
      const copy = consentCopy[pageLang] || consentCopy.en;
      bar.setAttribute('aria-label', copy.region);
```
Then:
- `text.appendChild(document.createTextNode('Can I count your visit with Google Analytics? '));` -> `text.appendChild(document.createTextNode(copy.ask));`
- `link.textContent = 'How I use it';` -> `link.textContent = copy.how;`
- `[['Yes', 'granted'], ['No', 'denied']].forEach(` -> `[[copy.yes, 'granted'], [copy.no, 'denied']].forEach(`
Nothing else in nav.js changes (consent logic, GPC handling, `data-consent` values, styles, link href `/privacy#site-analytics`, event names). Pages with `lang="en-*"` keep English. Do not touch the fallback nav/drawer template (nav.js:306-425; L4 edits it, and locale pages never use it).

### 3.4 notes.md (TR-45 annotation; 1 row appended to the section 5 table, after its last row)

```
| `PENDING` (owner: set to the deploy date) | `P1-27 / CRM-install-param` | /de, /fr, /es chrome translated; hrefs unchanged. `cta_text` changes: sticky bar "Install Now" to "7 Tage gratis testen" / "Essayer 7 jours gratuits" / "Probar gratis 7 días" and nav "Add to Browser" to "Zum Browser hinzufügen" / "Ajouter au navigateur" / "Añadir al navegador" (`extension_install_started`); drawer and footer labels (`cta_click` for /tools/test-lab, /pricing). Hero `/order?plan=annual`, `/order?plan=suite_annual` and Test Lab buttons removed (2-CTA hero; `select_item` from these hubs now only comes from the price grid). | GA4 annotation on deploy day (TR-45) | Deploy + 14 days | Pending deploy |
```
(Expected both-sides append conflict with L5's P0-13 row: keep both rows.)

### 3.5 Files affected (8 + notes.md = 9)
website/de/index.html, website/fr/index.html, website/es/index.html, website/en-au/index.html, website/en-ca/index.html, website/en-ie/index.html, website/en-nz/index.html, website/nav.js, notes.md. No other file. Not sitemap.xml, not IndexNow, not the generator.

## 4. Tests

Take the baseline first WITHOUT git stash: `git -C /home/claude/wt/L3 worktree add /tmp/base-P1-27 HEAD`, run the same commands there, then `git -C /home/claude/wt/L3 worktree remove --force /tmp/base-P1-27`. Afterwards discard test side effects in the lane: `git -C /home/claude/wt/L3 checkout -- data/` and `rm -rf /home/claude/wt/L3/extension/_metadata`.

1. `node --check website/nav.js`
2. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (same pass count as baseline; ignore E20/Safari Windows-only).
3. `node scripts/technical-seo-audit.mjs` (no new issue vs baseline; locale hubs must still have all 5 reciprocal hreflang tags).
4. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict` (unchanged).
5. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (template change; T1-03 / T2-11 / T4 assert /de /fr /es are `noindex, follow`). Same result as baseline.
6. Verification script (write to /tmp/p127-verify.mjs, do not commit). For each of de/fr/es compare to `git show HEAD:<file>`:
   a. `<head>` with the added `<style>...</style>` block removed is byte-identical to HEAD's `<head>` (so canonical, 5 hreflang, title, robots, meta, JSON-LD unchanged).
   b. The ordered list of `href` values inside `nav.glass-nav`, `#mobileNavDrawer`, `<footer>` and the sticky bar (`#mobileStickyDownloadBtn`) equals HEAD's list.
   c. None of these strings remain in the file: `>Features<`, `>Pricing<`, `Compare &amp; Guides`, `>Login<`, `Add to Browser`, `Install Now`, `14-Day Money-Back Guarantee`, `Popular Ad Blocker Guides`, `Customer Login`, `Download Extension`, `Pricing &amp; Plans`, `Select Language`, `Toggle navigation menu`, `Included in Pro`, `UK Sole Trader`, `Static Rules`, `Live Adblock Test Lab`, `8/8 Adblock Test Lab`.
   d. Body outside `<script>`: no `\d,\d{3}` match (fr: allow exactly the HEAD fr :164 lede, owned by L5); no `€\d` (prefix euro); no `\d,\d{2} €` with a plain space. Every `(\d+,\d{2})&nbsp;€` amount is in the set formatted from PRICING_BY_CURRENCY.eur (load the literal from server.js like scripts/schema-pricing-parity-audit.mjs does): {34,99, 22,99, 1,99, 5,99, 99,99, 184,97} plus the derived {2,92, 3,83, 8,33}.
   e. The hero `<div class="flex flex-wrap gap-3 pt-1">` holds exactly 2 links: `/download?install=1` and `#preise`/`#tarifs`/`#precios`, and that id exists once on the page. No `&currency=` anywhere in the 7 pages.
   f. Exactly one `<details>` with a `<summary>`; `id="eu-browser-matrix"` still present once.
   For en-*: `noindex, follow` present; no `Staged Geo Guide`; h2 `Prices in AUD|CAD|EUR|NZD`; `git diff HEAD -- website/en-*/index.html` touches only the badge, h2 and deleted paragraph.
   Global: `git -C /home/claude/wt/L3 diff --quiet HEAD -- website/sitemap.xml website/sitemap-index.xml website/sitemap-sites.xml website/sitemap-consolidations.xml website/indexing-queue.json` (no change); `git diff HEAD | grep '^+' | grep -c '—'` is 0.
7. Render check with Python Playwright and `/usr/bin/google-chrome` (serve the worktree: `python3 -m http.server 4571 -d /home/claude/wt/L3/website`, open `/de/index.html`, `/fr/index.html`, `/es/index.html`): at 320, 360, 390, 768, 1024, 1279, 1280, 1440 wide, `document.documentElement.scrollWidth == innerWidth`, the brand anchor `nav.glass-nav a[href="/"]` is at least 116px wide, no two visible nav controls overlap; at 768 and 1024 clicking `#mobileMenuBtn` makes `#mobileNavDrawer` display block; at 1280+ `#localeNavLinks` and `#localeNavCta` are visible. At 390 check the sticky subtitle and button are not truncated (see 3.1.E fallback for es). The consent bar shows German/French/Spanish text on each hub (clear localStorage first). Kill the server afterwards.
8. `node --check` is not needed for HTML; validate that each edited HTML still parses with balanced `<details>`/`<section>`/`<div>` (e.g. a quick count of open vs close tags for those three elements, equal before and after for section/div, +1/+1 for details).

## 5. Owner steps (not blocking this action's code)
1. Deploy day: replace `PENDING` in the new notes.md P1-27 row with the deploy date and add the GA4 annotation (TR-45).
2. Before lifting noindex on /de, /fr, /es: native-speaker review of the translated copy, signed with name and date (page proofOfWork). Keep noindex until then.
3. TR-43 staging: h1/title changes (de-AT5 etc.) only in a later release, each after a 14-day GSC CTR baseline, 14+ days apart.
4. en-*: rewrite-vs-merge decision at Gate 3 (>= 90% indexation) with tribunal sign-off (TR-41/42); en-* stay noindex and out of the sitemap.
5. Follow-up (separate action): `scripts/build-localized-eu-hubs.mjs` is stale (would set robots to index, revert brand/og and wipe these strings). Do not run `npm run seo:build-eu` or `cmo:sync-all` until its string tables are brought in line.

## 6. Merge notes for whoever merges lane L3 with L4/L5
- de/es/fr hero block: L5 (P0-13) changed the install CTA line; L3 sets the same text and changes the adjacent lines. Resolve by taking L3's 2-link hero.
- fr :175 h2 and :179 paragraph and :164 lede: take L5 (P0-27). L3 deletes the adjacent :176 badge only; keep that deletion.
- de/es/fr drawer and footer Test Lab lines: L4 (P0-8) set "Adblock Test"; take L3's localised labels.
- en-*: L4 edits lines away from L3's (badge/h2/paragraph); should merge cleanly.
- notes.md: both lanes append a row; keep both.
- nav.js: L1 and L4 hunks are far from the consent-bar hunk; should merge cleanly.

## 7. Pages likely to change grade (conservative)
- de, es, fr: stay D. Resolved: AT1 nav labels, AT2 sticky bar, AT3 footer, de-AT9 / es-AT7 price labels, es-AT8 (button removed), fr-AT8, fr-AT9, "Jakob's Law" (number format), "Choice Overload" (hero), "Text under 12px" (badge deleted, sticky raised), deleteList badge and hero buttons; "Keep Voice Consistent" is fixed for the chrome. Still open and grade-holding: technical jargon and C++/DNR claims in body copy, brand written 3 ways, misleading badges ('DACH' with CHF, 'LATAM' with GBP fallback), English-only checkout with no warning, no day-8 line under the CTA, unchanged h1/title (TR-43 staging), breadcrumb 'Hub' label, fr legal reference until L5 merges.
- en-au, en-ca, en-ie, en-nz: stay D. Resolved: AT1 'Staged Geo Guide' badge, AT4 h2 grammar, AT5 unproven local paragraph. Still open: near-duplicate drafts (Eliminate Redundancy), shared tagline lede, store-promo image, 'Compare Plans' to a GBP page, flag in switcher, small tap targets.
