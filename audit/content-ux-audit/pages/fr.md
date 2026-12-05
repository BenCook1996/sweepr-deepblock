# /fr audit

- URL: `/fr`
- File: `website/fr/index.html`
- Grade: **D**
- Pillars: A C | B D | C C | D D | E D

**Grade rationale:** Same template as /de: English nav, footer and sticky bar, '36,019' number format, and a 'gratuitement' CTA (159) for a 7-day trial. It adds a mis-cited legal reference ('Article 82 de la CNIL', 157/168) and a German term ('Pur Abo') copied into a French heading (210). The writing switches to 'notre guide' (205), breaking the sole-trader 'je' voice.

**Summary:** Correct the legal reference and the copied German term first, then translate the template strings. Until a French speaker reviews it, keep noindex.

## AI tells and Swap Test failures
### fr-AT1 (Filler)
- Location: `website/fr/index.html:83-86,127-129` (top nav labels)
- Before: "Features / Pricing / Compare & Guides / Login / Add to Browser"
- Draft (round 1): "Fonctions / Tarifs / Comparatifs & guides / Connexion / Ajouter au navigateur"
- Status: draft

### fr-AT2 (Filler)
- Location: `website/fr/index.html:355,358` (mobile sticky bar)
- Before: "14-Day Money-Back Guarantee / Install Now"
- Draft (round 1): "Remboursé sous 14 jours / Essai de 7 jours"
- Status: draft

### fr-AT3 (Filler)
- Location: `website/fr/index.html:327` (footer heading and link labels)
- Before: "Popular Ad Blocker Guides & Comparisons (and 18 English link labels)"
- Draft (round 1): "Guides et comparatifs (traduire les libellés ; marquer les pages anglaises « (en anglais) »)"
- Status: draft

### fr-AT4 (Hedged/neutral)
- Location: `website/fr/index.html:159` (primary hero CTA)
- Before: "Installer gratuitement →"
- Draft (round 1): "Essai gratuit de 7 jours"
- Status: draft

### fr-AT5 (Hedged/neutral)
- Location: `website/fr/index.html:157` (hero lede (legal reference))
- Before: "SWEEPR Deepblock v1.4.1 automatise le refus conforme à l’Article 82 de la CNIL, applique 36,019 règles statiques C++ et protège jusqu’à 5 appareils."
- Draft (round 1): "Sweepr DeepBlock clique sur « Continuer sans accepter » sur les bandeaux Didomi et Quantcast, puis débloque la page. Il bloque la pub avec 36 019 règles intégrées. Une licence couvre 5 appareils."
- Status: draft

### fr-AT6 (Hedged/neutral)
- Location: `website/fr/index.html:168` (h2)
- Before: "Conformité CNIL Article 82 & Maîtrise de l’écosystème Didomi / Quantcast"
- Draft (round 1): "Comment il refuse les cookies Didomi et Quantcast"
- Status: draft

### fr-AT7 (Feature-not-outcome)
- Location: `website/fr/index.html:181` (card h3 (CSS class as heading))
- Before: "Activation de .didomi-continue-without-agreeing"
- Draft (round 1): "Il clique « Continuer sans accepter » pour vous"
- Status: draft

### fr-AT8 (Filler)
- Location: `website/fr/index.html:210` (h2 (German term on French page))
- Before: "Précision sur les murs stricts Pay-or-Consent (« Pur Abo »)"
- Draft (round 1): "Limite : les murs « payer ou accepter »"
- Status: draft

### fr-AT9 (Filler)
- Location: `website/fr/index.html:205` (English link label)
- Before: "Auto-Reject Cookie Banners Guide"
- Draft (round 1): "guide du refus automatique des cookies (en anglais)"
- Status: draft

### fr-AT10 (Filler)
- Location: `website/fr/index.html:186` (card h3)
- Before: "Zéro journalisation d’historique (Alt+Shift+S)"
- Draft (round 1): "Votre historique reste sur votre appareil"
- Status: draft

## Proof of work to add
- A before/after screenshot of Sweepr DeepBlock clicking 'Continuer sans accepter' on a Didomi banner on a named French news site, placed in the Didomi card.
- A short table listing which national CMPs (by name) are in the 160 framework list, with the matcher file in extension/content/ that handles each.
- A note signed by the native-language reviewer who checked the translation (name and date). Until then, keep noindex.

## Content and UX writing issues
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Fail | **evidence:** Rendered page mixes languages: render/fr.json desktop aboveFoldCtas 'Features','Pricing','Compare & Guides','Login','Add to Browser'; sticky bar website/fr/index.html:355-358 in English; footer website/fr/index.html:327 | **fix:** Translate the nav, drawer, footer and sticky bar strings (AT1-AT3). Better: drive them from i18n.js so every hub uses one string table.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/fr/index.html:157, 173-177 'C++', 'DNR', 'OTA', CSS selectors and API names in body copy | **fix:** Keep one plain sentence per card. Move selectors and API names into a <details> block ('Technische Details' / 'Détails techniques' / 'Detalles técnicos').
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/fr/index.html:159 'free' install CTA; /reddit:172 says blocking and Pro pause on day 8 | **fix:** Name the 7-day trial in the CTA (AT4), and add one line under the CTAs explaining what happens on day 8.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/fr.json mobile docHeightPx=7403; 3 technical h2 sections come before pricing | **fix:** Order: hero, how cookie rejection works (1 card), prices, FAQ, then technical details collapsed.
- **principle:** Front-Load Information | **status:** Needs Work | **evidence:** website/fr/index.html:157 opens with a legal citation before saying what the product does | **fix:** Use the AT5 draft.

## UX law issues
- **law:** Choice Overload | **status:** Fail | **evidence:** website/fr/index.html:159-162: 4 hero CTAs (install, annual, suite, Test Lab); render/fr.json mobile aboveFoldCtas lists 7 | **fix:** Keep 2: the trial install (primary) and 'Preise ansehen / Voir les tarifs / Ver precios' scrolling to the price section. Remove the suite and Test Lab buttons from the hero.
- **law:** Mental Model | **status:** Fail | **evidence:** The language switcher (on 130 pages, e.g. ai-info.html:132-134) always lands on this hub, not on a translation of the current page | **fix:** Label the switcher entries 'Deutsch (Übersicht)' etc., or hide the switcher on pages that have no translation.
- **law:** Jakob's Law | **status:** Needs Work | **evidence:** Numbers in English format inside a fr page: '36,019', '20,000' (website/fr/index.html:157, 173, 176, 225, 287) | **fix:** Write 36 019 / 20 000 (narrow no-break space, &#8239;).
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/fr.json desktop tapUnder24 inline links 20px tall | **fix:** main p a { display:inline-block; padding-block:10px }

## Responsive
- **viewport:** mobile | **issue:** The page is very long on mobile, and 7 CTAs compete for the first screens | **evidence:** render/fr.json mobile docHeightPx and aboveFoldCtas; screenshots/fr.mobile.fold.jpg | **fix:** Cut the hero CTAs to 2, collapse the technical sections in <details>, and target under 4,500px.
- **viewport:** desktop | **issue:** Lines over 90 characters in the cards | **evidence:** render/fr.json desktop longLinesOver90ch 5-6, maxLineCh 91 | **fix:** main p { max-width:68ch }
- **viewport:** mobile | **issue:** Text under 12px (badges and sticky bar subtitle) | **evidence:** render/fr.json fontUnder12=2: website/fr/index.html:169 text-[11px], website/fr/index.html:355 text-[11px] | **fix:** Raise both to text-xs (12px) minimum, ideally 13px.
- **viewport:** desktop | **issue:** Gradient and blur decoration | **evidence:** render/fr.json gradientEls=7, blurEls=4 | **fix:** Remove the border-l-4 accent cards (style="border-left-color:#059669") at 172-193 and use plain white cards with no left rule.

## Privacy and pricing
- **issue:** The checkout currency comes from the visitor's IP country, not this page, so the € prices shown can differ at checkout | **evidence:** server.js:263-268 COUNTRY_TO_CURRENCY; /fr serves FR/BE (EUR) but Swiss (CHF) and Canadian (CAD) French speakers see € prices | **fix:** Pass the page currency into checkout: /order?plan=annual&currency=eur (server.js:368 already reads ?currency=). Or add a line: 'Shown in EUR. Checkout uses your local currency.'
- **issue:** 'Free' install wording conflicts with the paid model | **evidence:** website/fr/index.html:159 vs reddit.html:172 | **fix:** Use AT4.
- **issue:** Legal claim is mis-cited: Article 82 belongs to the loi Informatique et Libertés, not 'la CNIL' | **evidence:** website/fr/index.html:157, 168 | **fix:** Write 'l’article 82 de la loi Informatique et Libertés, contrôlé par la CNIL', or drop the legal claim. Do not claim 'conformité' for the user's browsing, because the extension cannot make a site compliant.

## SaaS lifecycle
- **stage:** Signup/Checkout | **issue:** The checkout (/order) is English-only, so a fr visitor goes from a fr hub into English payment screens with no warning | **evidence:** website/fr/index.html:160, 248, 256, 264, 272 link /order; order.html is en-GB | **fix:** Add a line under the price cards: 'Die Kasse ist auf Englisch.' / 'Le paiement est en anglais.' / 'El pago está en inglés.' Or translate order.html.
- **stage:** Onboarding | **issue:** The post-install welcome language depends on the extension's _locales, not this page | **evidence:** extension/_locales (9 locales) | **fix:** Confirm de/fr/es exist in extension/_locales and say 'The extension is in German' in the FAQ.

## Technical SEO
- **issue:** hreflang cluster points to noindex pages and leaves out en-AU/CA/IE/NZ | **evidence:** website/fr/index.html:20-24 hreflang en/de/fr/es/x-default; website/fr/index.html:16 robots 'noindex, follow' | **fix:** Keep this as is while the hub is noindex. When a native review is done, flip robots to index and add matching return tags. Do not add en-* until those pages pass a Swap Test.
- **issue:** Brand written 3 ways | **evidence:** website/fr/index.html:155 'SWEEPR Deepblock', 160 'Deepblock Pro', 7 'Sweepr DeepBlock' | **fix:** Use 'Sweepr DeepBlock' everywhere.
- **issue:** Breadcrumb label is internal jargon | **evidence:** website/fr/index.html:152 'Français (FR) Hub' | **fix:** 'En français'

## What to delete / cut
- website/fr/index.html:161-162 suite and Test Lab hero buttons: Choice Overload. The suite is already in the price grid at 268-272.
- website/fr/index.html:169 '36,019 Static Rules' English badge: it repeats the h3 at 176 and is not translated.
- fr/index.html:210 '(« Pur Abo »)': a German product term that means nothing to French readers.

## Registry conflicts (to tribunal)
- **registryId:** CL-tech-seo-log | **proposedChange:** Change the h1/title/meta of /fr, translate nav/footer, change number formatting (no SEO-fr registry entry exists; the hreflang 5-tag set on locale hubs is logged here) | **why:** Locale hub hreflang and metadata were set in TECHNICAL_SEO_AUDIT_LOG.md.
- **registryId:** CRM-install-param | **proposedChange:** Hero CTA text change at website/fr/index.html:159 (href /download?install=1 unchanged) | **why:** The CTA is a funnel entry. The href and the cta_click event (nav.js:533) must stay.
- **registryId:** CRM-checkout-plan-param | **proposedChange:** Add &currency=eur to the /order?plan= links at website/fr/index.html:160-161, 248, 256, 264, 272 | **why:** This changes funnel URLs read by checkout.

## Actions
- **P0** Replace the 'free' install CTA with '7-day free trial' wording (Pillar E, Provide Helpful Microcopy at Friction Points, effort Low, impact High). Files: website/fr/index.html. Fix: Apply AT4 at line 159, and add the day-8 line under the CTAs.
- **P1** Translate the nav, drawer, footer and sticky bar (Pillar B, Keep Voice Consistent, Adapt Tone to Context, effort Med, impact High). Files: website/fr/index.html, website/i18n.js. Fix: Apply AT1-AT3 through i18n.js string keys.
- **P1** Fix number formatting for the locale (Pillar B, Jakob's Law, effort Low, impact Med). Files: website/fr/index.html. Fix: Replace every '36,019', '20,000', '12,000' and '4,000' in the file.
- **P1** Pin the checkout currency to EUR from this hub (Pillar E, Mental Model, effort Low, impact Med). Files: website/fr/index.html. Fix: Append &currency=eur to the /order links.
- **P2** Cut the hero CTAs to 2 and collapse the technical sections (Pillar D, Choice Overload, effort Low, impact Med). Files: website/fr/index.html. Fix: Remove lines 161-162, and wrap 196-207 in <details>.
- **P0** Correct the Article 82 legal reference (Pillar A, Use Plain, Everyday Language, effort Low, impact High). Files: website/fr/index.html. Fix: Apply AT5/AT6, or cite 'loi Informatique et Libertés, art. 82'.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **fr-AT1**: "Features / Pricing / Compare & Guides / Login / Add to Browser" -> "Fonctionnalités / Tarifs / Comparatifs et guides / Connexion / Ajouter au navigateur". _R1 caught the translated-sounding 'Fonctions' and '&'; R2 uses 'Fonctionnalités' and 'et'._
- **fr-AT2**: "14-Day Money-Back Guarantee / Install Now" -> "Satisfait ou remboursé 14 jours / Essayer 7 jours gratuits". _R1 caught 'Remboursé sous 14 jours' misstating the refund window; R2 uses the native idiom and an action CTA._
- **fr-AT3**: "Popular Ad Blocker Guides & Comparisons (and 18 English link labels)" -> "Guides et comparatifs / Comparatifs (en anglais) / Face à Total Adblock (en anglais) / Face à uBlock Origin Lite (en anglais) / Face à AdGuard (en anglais) / Face à AdBlock Plus (en anglais) / Installer sur Thorium (en anglais) / Installer sur Chrome (MV3) (en anglais) / Installer sur Firefox (en anglais) / Installer sur Brave (Mac) (en anglais) / Bloquer les pubs YouTube (en anglais) / Refuser les cookies automatiquement (en anglais) / Test anti-pub 8/8 (en anglais) / Calculateur de RAM (en anglais) / Benchmarks MV3 (en anglais) / Faits et tarifs (en anglais) / Conditions d’utilisation (en anglais) / Remboursement (en anglais) / Assistance (en anglais)". _R1 rejected an instruction in place of copy; R2 delivered all 18 French labels marked '(en anglais)'._
- **fr-AT4**: "Installer gratuitement →" -> "Essai gratuit de 7 jours". _R1 approved: replaced 'Installer gratuitement' with the free trial length._
- **fr-AT5**: "SWEEPR Deepblock v1.4.1 automatise le refus conforme à l’Article 82 de la CNIL, applique 36,019 règles statiques C++ et protège jusqu’à 5 appareils." -> "Sweepr DeepBlock refuse les cookies à votre place : « Continuer sans accepter » sur Didomi, « Tout refuser » sur Quantcast, puis il débloque la page. Il bloque la pub avec 36 019 règles intégrées. Une licence couvre 5 appareils.". _R1 caught Quantcast wrongly given a 'Continuer sans accepter' button; R2 names each CMP's real button._
- **fr-AT6**: "Conformité CNIL Article 82 & Maîtrise de l’écosystème Didomi / Quantcast" -> "Comment Sweepr DeepBlock refuse les cookies Didomi et Quantcast". _R1 caught 'il' with no antecedent in a heading; R2 names the product._
- **fr-AT7**: "Activation de .didomi-continue-without-agreeing" -> "Il clique sur « Continuer sans accepter » à votre place". _R1 caught the missing 'sur' after 'clique'; R2 is grammatical._
- **fr-AT8**: "Précision sur les murs stricts Pay-or-Consent (« Pur Abo »)" -> "Limite : les murs « accepter ou payer »". _R1 caught the reversed idiom; R2 uses « accepter ou payer »._
- **fr-AT9**: "Auto-Reject Cookie Banners Guide" -> "Pour aller plus loin : refuser automatiquement les cookies (en anglais).". _R1 caught 'guide ... guide' repetition; R2 rewrote the whole sentence._
- **fr-AT10**: "Zéro journalisation d’historique (Alt+Shift+S)" -> "Filtrage local, pause d’un site avec Alt+Shift+S". _R1 caught a swappable h3; R2 restored the DeepBlock-specific Alt+Shift+S pause._
