# /es audit

- URL: `/es`
- File: `website/es/index.html`
- Grade: **D**
- Pillars: A C | B D | C C | D D | E D

**Grade rationale:** Same half-English template (nav, footer, sticky 'Install Now'), '36,019' number format, and an 'Instalar gratis' CTA (159) for a 7-day trial. The badge targets 'España y LATAM' (155), but LATAM visitors are charged in GBP (server.js:293 fallback). Price microcopy uses the calque 'Renovación plana' (246).

**Summary:** Narrow it to Spain, fix the currency promise, and translate the template strings. The AEPD/TCF content is useful but too technical for a hub.

## AI tells and Swap Test failures
### es-AT1 (Filler)
- Location: `website/es/index.html:83-86,127-129` (top nav labels)
- Before: "Features / Pricing / Compare & Guides / Login / Add to Browser"
- Draft (round 1): "Funciones / Precios / Comparativas y guías / Iniciar sesión / Añadir al navegador"
- Status: draft

### es-AT2 (Filler)
- Location: `website/es/index.html:355,358` (mobile sticky bar)
- Before: "14-Day Money-Back Guarantee / Install Now"
- Draft (round 1): "Reembolso en 14 días / Probar 7 días"
- Status: draft

### es-AT3 (Filler)
- Location: `website/es/index.html:327` (footer heading and link labels)
- Before: "Popular Ad Blocker Guides & Comparisons (and 18 English link labels)"
- Draft (round 1): "Guías y comparativas (traducir los enlaces; marcar las páginas en inglés con «(en inglés)»)"
- Status: draft

### es-AT4 (Hedged/neutral)
- Location: `website/es/index.html:159` (primary hero CTA)
- Before: "Instalar gratis →"
- Draft (round 1): "Prueba gratis 7 días"
- Status: draft

### es-AT5 (Hedged/neutral)
- Location: `website/es/index.html:155` (badge)
- Before: "SWEEPR Deepblock v1.4.1 · Motor Manifest V3 para España y LATAM"
- Draft (round 1): "Sweepr DeepBlock v1.4.1 · Precios en euros (España)"
- Status: draft

### es-AT6 (Feature-not-outcome)
- Location: `website/es/index.html:157` (hero lede)
- Before: "Los portales de noticias y medios digitales cargan múltiples subastas publicitarias y avisos TCF v2.2 (Didomi, OneTrust, Sourcepoint y Quantcast). SWEEPR Deepblock v1.4.1 automatiza el rechazo no esencial conforme a los criterios de la AEPD, aplica 36,019 reglas estáticas C++ y protege hasta 5 dispositivos."
- Draft (round 1): "Sweepr DeepBlock pulsa «Rechazar todo» en los avisos de cookies de OneTrust, Didomi, Sourcepoint y Quantcast, y te devuelve el scroll. Bloquea anuncios con 36.019 reglas integradas. Una licencia sirve para 5 dispositivos."
- Status: draft

### es-AT7 (Filler)
- Location: `website/es/index.html:246` (price microcopy (calque))
- Before: "2,92 €/mes equiv. · Renovación plana"
- Draft (round 1): "2,92 € al mes · Se renueva al mismo precio"
- Status: draft

### es-AT8 (Filler)
- Location: `website/es/index.html:162` (hero CTA (English product name))
- Before: "Ejecutar Test Lab →"
- Draft (round 1): "Prueba tu bloqueador"
- Status: draft

## Proof of work to add
- A before/after screenshot of Sweepr DeepBlock rejecting a OneTrust or Didomi banner on a named Spanish news site, placed in the TCF card.
- A short table listing which national CMPs (by name) are in the 160 framework list, with the matcher file in extension/content/ that handles each.
- A note signed by the native-language reviewer who checked the translation (name and date). Until then, keep noindex.

## Content and UX writing issues
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Fail | **evidence:** Rendered page mixes languages: render/es.json desktop aboveFoldCtas 'Features','Pricing','Compare & Guides','Login','Add to Browser'; sticky bar website/es/index.html:355-358 in English; footer website/es/index.html:327 | **fix:** Translate the nav, drawer, footer and sticky bar strings (AT1-AT3). Better: drive them from i18n.js so every hub uses one string table.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/es/index.html:157, 173-177 'C++', 'DNR', 'OTA', CSS selectors and API names in body copy | **fix:** Keep one plain sentence per card. Move selectors and API names into a <details> block ('Technische Details' / 'Détails techniques' / 'Detalles técnicos').
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/es/index.html:159 'free' install CTA; /reddit:172 says blocking and Pro pause on day 8 | **fix:** Name the 7-day trial in the CTA (AT4), and add one line under the CTAs explaining what happens on day 8.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/es.json mobile docHeightPx=7315; 3 technical h2 sections come before pricing | **fix:** Order: hero, how cookie rejection works (1 card), prices, FAQ, then technical details collapsed.
- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** website/es/index.html:157, 176, 225 and 287 repeat '36,019 ... C++' | **fix:** Say it once.

## UX law issues
- **law:** Choice Overload | **status:** Fail | **evidence:** website/es/index.html:159-162: 4 hero CTAs (install, annual, suite, Test Lab); render/es.json mobile aboveFoldCtas lists 7 | **fix:** Keep 2: the trial install (primary) and 'Preise ansehen / Voir les tarifs / Ver precios' scrolling to the price section. Remove the suite and Test Lab buttons from the hero.
- **law:** Mental Model | **status:** Fail | **evidence:** The language switcher (on 130 pages, e.g. ai-info.html:132-134) always lands on this hub, not on a translation of the current page | **fix:** Label the switcher entries 'Deutsch (Übersicht)' etc., or hide the switcher on pages that have no translation.
- **law:** Jakob's Law | **status:** Needs Work | **evidence:** Numbers in English format inside a es page: '36,019', '20,000' (website/es/index.html:157, 173, 176, 225, 287) | **fix:** Write 36.019 / 20.000 (Spanish thousands separator).
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/es.json desktop tapUnder24 inline links 20px tall | **fix:** main p a { display:inline-block; padding-block:10px }

## Responsive
- **viewport:** mobile | **issue:** The page is very long on mobile, and 7 CTAs compete for the first screens | **evidence:** render/es.json mobile docHeightPx and aboveFoldCtas; screenshots/es.mobile.fold.jpg | **fix:** Cut the hero CTAs to 2, collapse the technical sections in <details>, and target under 4,500px.
- **viewport:** desktop | **issue:** Lines over 90 characters in the cards | **evidence:** render/es.json desktop longLinesOver90ch 5-6, maxLineCh 91 | **fix:** main p { max-width:68ch }
- **viewport:** mobile | **issue:** Text under 12px (badges and sticky bar subtitle) | **evidence:** render/es.json fontUnder12=2: website/es/index.html:169 text-[11px], website/es/index.html:355 text-[11px] | **fix:** Raise both to text-xs (12px) minimum, ideally 13px.
- **viewport:** desktop | **issue:** Gradient and blur decoration | **evidence:** render/es.json gradientEls=7, blurEls=4 | **fix:** Remove the border-l-4 accent cards (style="border-left-color:#059669") at 172-193 and use plain white cards with no left rule.

## Privacy and pricing
- **issue:** The checkout currency comes from the visitor's IP country, not this page, so the € prices shown can differ at checkout | **evidence:** server.js:263-268 COUNTRY_TO_CURRENCY; /es badge 'España y LATAM' (es/index.html:155) shows € but LATAM IPs fall back to GBP | **fix:** Pass the page currency into checkout: /order?plan=annual&currency=eur (server.js:368 already reads ?currency=). Or add a line: 'Shown in EUR. Checkout uses your local currency.'
- **issue:** 'Free' install wording conflicts with the paid model | **evidence:** website/es/index.html:159 vs reddit.html:172 | **fix:** Use AT4.
- **issue:** Badge promises LATAM, but Mexico and other LATAM countries are not in COUNTRY_TO_CURRENCY, so they are charged in GBP | **evidence:** website/es/index.html:155; server.js:263-268 (no MX/AR/CO/CL); server.js:293 falls back to 'gbp' | **fix:** Remove 'LATAM' (AT5) or add USD/MXN mapping. The AEPD framing is Spain-only anyway.

## SaaS lifecycle
- **stage:** Signup/Checkout | **issue:** The checkout (/order) is English-only, so a es visitor goes from a es hub into English payment screens with no warning | **evidence:** website/es/index.html:160, 248, 256, 264, 272 link /order; order.html is en-GB | **fix:** Add a line under the price cards: 'Die Kasse ist auf Englisch.' / 'Le paiement est en anglais.' / 'El pago está en inglés.' Or translate order.html.
- **stage:** Onboarding | **issue:** The post-install welcome language depends on the extension's _locales, not this page | **evidence:** extension/_locales (9 locales) | **fix:** Confirm de/fr/es exist in extension/_locales and say 'The extension is in German' in the FAQ.

## Technical SEO
- **issue:** hreflang cluster points to noindex pages and leaves out en-AU/CA/IE/NZ | **evidence:** website/es/index.html:20-24 hreflang en/de/fr/es/x-default; website/es/index.html:16 robots 'noindex, follow' | **fix:** Keep this as is while the hub is noindex. When a native review is done, flip robots to index and add matching return tags. Do not add en-* until those pages pass a Swap Test.
- **issue:** Brand written 3 ways | **evidence:** website/es/index.html:155 'SWEEPR Deepblock', 160 'Deepblock Pro', 7 'Sweepr DeepBlock' | **fix:** Use 'Sweepr DeepBlock' everywhere.
- **issue:** Breadcrumb label is internal jargon | **evidence:** website/es/index.html:152 'Español (ES) Hub' | **fix:** 'En español'

## What to delete / cut
- website/es/index.html:161-162 suite and Test Lab hero buttons: Choice Overload. The suite is already in the price grid at 268-272.
- website/es/index.html:169 '36,019 Static Rules' English badge: it repeats the h3 at 176 and is not translated.
- es/index.html:155 'y LATAM': a market promise checkout cannot keep.

## Registry conflicts (to tribunal)
- **registryId:** CL-tech-seo-log | **proposedChange:** Change the h1/title/meta of /es, translate nav/footer, change number formatting (no SEO-es registry entry exists; the hreflang 5-tag set on locale hubs is logged here) | **why:** Locale hub hreflang and metadata were set in TECHNICAL_SEO_AUDIT_LOG.md.
- **registryId:** CRM-install-param | **proposedChange:** Hero CTA text change at website/es/index.html:159 (href /download?install=1 unchanged) | **why:** The CTA is a funnel entry. The href and the cta_click event (nav.js:533) must stay.
- **registryId:** CRM-checkout-plan-param | **proposedChange:** Add &currency=eur to the /order?plan= links at website/es/index.html:160-161, 248, 256, 264, 272 | **why:** This changes funnel URLs read by checkout.

## Actions
- **P0** Replace the 'free' install CTA with '7-day free trial' wording (Pillar E, Provide Helpful Microcopy at Friction Points, effort Low, impact High). Files: website/es/index.html. Fix: Apply AT4 at line 159, and add the day-8 line under the CTAs.
- **P1** Translate the nav, drawer, footer and sticky bar (Pillar B, Keep Voice Consistent, Adapt Tone to Context, effort Med, impact High). Files: website/es/index.html, website/i18n.js. Fix: Apply AT1-AT3 through i18n.js string keys.
- **P1** Fix number formatting for the locale (Pillar B, Jakob's Law, effort Low, impact Med). Files: website/es/index.html. Fix: Replace every '36,019', '20,000', '12,000' and '4,000' in the file.
- **P1** Pin the checkout currency to EUR from this hub (Pillar E, Mental Model, effort Low, impact Med). Files: website/es/index.html. Fix: Append &currency=eur to the /order links.
- **P2** Cut the hero CTAs to 2 and collapse the technical sections (Pillar D, Choice Overload, effort Low, impact Med). Files: website/es/index.html. Fix: Remove lines 161-162, and wrap 196-207 in <details>.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **es-AT1**: "Features / Pricing / Compare & Guides / Login / Add to Browser" -> "Funciones / Precios / Comparativas y guías / Iniciar sesión / Añadir al navegador". _R1 approved: translated the English nav labels left on the Spanish page._
- **es-AT2**: "14-Day Money-Back Guarantee / Install Now" -> "Garantía de reembolso de 14 días / Probar gratis 7 días". _R1 caught a refund line that read as payout time and a CTA hiding 'gratis'; R2 fixes both (check the 11px truncate at 390px)._
- **es-AT3**: "Popular Ad Blocker Guides & Comparisons (and 18 English link labels)" -> "Guías y comparativas / Comparativas (en inglés) / Frente a Total Adblock (en inglés) / Frente a uBlock Origin Lite (en inglés) / Frente a AdGuard (en inglés) / Frente a AdBlock Plus (en inglés) / Instalar en Thorium (en inglés) / Instalar en Chrome (MV3) (en inglés) / Instalar en Firefox (en inglés) / Instalar en Brave (Mac) (en inglés) / Bloquear anuncios de YouTube (en inglés) / Rechazar cookies automáticamente (en inglés) / Test de bloqueo 8/8 (en inglés) / Calculadora de RAM (en inglés) / Benchmarks MV3 (en inglés) / Datos y precios (en inglés) / Condiciones de uso (en inglés) / Política de reembolso (en inglés) / Soporte (en inglés)". _R1 rejected an instruction in place of copy; R2 delivered all 18 Spanish labels marked '(en inglés)'._
- **es-AT4**: "Instalar gratis →" -> "Prueba gratis 7 días". _R1 approved: replaced 'Instalar gratis' with the free trial length._
- **es-AT5**: "SWEEPR Deepblock v1.4.1 · Motor Manifest V3 para España y LATAM" -> "Sweepr DeepBlock v1.4.1 · Precios en euros (España)". _R1 approved: removed the LATAM claim (Mexico is not billed in EUR) and the engine jargon._
- **es-AT6**: "Los portales de noticias y medios digitales cargan múltiples subastas publicitarias y avisos TCF v2.2 (Didomi, OneTrust, Sourcepoint y Quantcast). SWEEPR Deepblock v1.4.1 automatiza el rechazo no esencial conforme a los criterios de la AEPD, aplica 36,019 reglas estáticas C++ y protege hasta 5 dispositivos." -> "Sweepr DeepBlock pulsa «Rechazar todo» en los avisos de cookies de OneTrust, Didomi, Sourcepoint y Quantcast, y te devuelve el scroll. Bloquea anuncios con 36.019 reglas integradas. Una licencia sirve para 5 dispositivos.". _R1 approved: replaced the AEPD compliance claim with what it actually clicks and the rule count._
- **es-AT7**: "2,92 €/mes equiv. · Renovación plana" -> "Equivale a 2,92 € al mes · Se renueva al mismo precio". _R1 caught '2,92 € al mes' implying monthly billing; R2 adds 'Equivale a'._
- **es-AT8**: "Ejecutar Test Lab →" -> "Prueba tu bloqueador". _R1 approved: replaced the English product name 'Test Lab' with the action the visitor takes._

## Verifier corrections (Phase 4A, 4 Dec 2026)

- Corrected contentIssues[4] -> fix: "Keep the rule count once, in the hero (website/es/index.html:157), as '36.019 reglas'; delete the repeats at :176, :225 and :287 and drop 'C++' everywhere."
