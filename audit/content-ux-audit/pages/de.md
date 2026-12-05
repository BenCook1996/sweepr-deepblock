# /de audit

- URL: `/de`
- File: `website/de/index.html`
- Grade: **D**
- Pillars: A C | B D | C C | D D | E D

**Grade rationale:** The hub has real local substance: TDDDG § 25, Usercentrics shadow DOM and an honest 'Pur-Abo' limit note (210-211). But the rendered page is half English (nav, footer, sticky 'Install Now', screenshots/de.mobile.fold.jpg), numbers use English separators ('36,019' reads as 36 in German), and 'Kostenlos installieren' (159) misdescribes a 7-day trial. It also has an em-dash (192).

**Summary:** The content work is the best of the locale set, but it ships as a half-translated page with a misleading 'kostenlos' CTA. Translate the template strings and fix the numbers before the noindex is lifted.

## AI tells and Swap Test failures
### de-AT1 (Filler)
- Location: `website/de/index.html:83-86,127-129` (top nav labels)
- Before: "Features / Pricing / Compare & Guides / Login / Add to Browser"
- Draft (round 1): "Funktionen / Preise / Vergleiche & Ratgeber / Anmelden / Zum Browser hinzufügen"
- Status: draft

### de-AT2 (Filler)
- Location: `website/de/index.html:355,358` (mobile sticky bar)
- Before: "14-Day Money-Back Guarantee / Install Now"
- Draft (round 1): "14 Tage Geld zurück / 7 Tage testen"
- Status: draft

### de-AT3 (Filler)
- Location: `website/de/index.html:327` (footer heading and link labels)
- Before: "Popular Ad Blocker Guides & Comparisons (and 18 English link labels)"
- Draft (round 1): "Ratgeber & Vergleiche (Linktexte übersetzen; englische Ziele mit „(Englisch)“ kennzeichnen)"
- Status: draft

### de-AT4 (Hedged/neutral)
- Location: `website/de/index.html:159` (primary hero CTA)
- Before: "Kostenlos installieren →"
- Draft (round 1): "7 Tage kostenlos testen"
- Status: draft

### de-AT5 (Swap Test fail)
- Location: `website/de/index.html:156` (h1)
- Before: "Werbung & Usercentrics Cookie-Banner automatisch ablehnen"
- Draft (round 1): "Werbung blockieren und Usercentrics-Banner automatisch ablehnen"
- Status: draft

### de-AT6 (Feature-not-outcome)
- Location: `website/de/index.html:157` (hero lede)
- Before: "Deutsche Nachrichtenseiten und Portale laden komplexe Header-Bidding-Skripte sowie Usercentrics- oder Sourcepoint-Einwilligungsdialoge. SWEEPR Deepblock v1.4.1 lehnt nicht-essenzielle Cookies nach TDDDG § 25 automatisch ab, blockiert 36,019 statische Ad-/Tracker-Muster im C++-Netzwerklayer und schützt bis zu 5 Geräte."
- Draft (round 1): "Ich baue Sweepr DeepBlock allein in Großbritannien. Die Erweiterung klickt bei Usercentrics und Sourcepoint auf „Alle ablehnen“ und gibt das Scrollen wieder frei. Sie blockiert Werbung mit 36.019 eingebauten Regeln. Eine Lizenz gilt für 5 Geräte."
- Status: draft

### de-AT7 (Feature-not-outcome)
- Location: `website/de/index.html:176` (card h3)
- Before: "36,019 statische + 100 OTA-Regeln vor Socket-Aufbau"
- Draft (round 1): "Werbung wird geblockt, bevor sie lädt"
- Status: draft

### de-AT8 (Em-dash)
- Location: `website/de/index.html:192` (Tab Tamer card (em dash))
- Before: "Inaktive Hintergrund-Tabs werden nach 10 Minuten über chrome.tabs.discard entladen — aktive, angepinnte, Audio- oder Ausnahmeseiten (neverSnoozeSites) bleiben geschützt."
- Draft (round 1): "Tabs, die Sie 10 Minuten nicht nutzen, schlafen ein und geben Speicher frei. Angepinnte Tabs, Tabs mit Ton und Ihre Ausnahmen bleiben wach."
- Status: draft

### de-AT9 (Filler)
- Location: `website/de/index.html:244` (price label)
- Before: "Jahrestarif (-51% vs. Monat) / Flache Verlängerung"
- Draft (round 1): "1 Jahr: €34,99 (halb so teuer wie monatlich) / Verlängert sich zum gleichen Preis"
- Status: draft

### de-AT10 (Filler)
- Location: `website/de/index.html:239` (price section intro)
- Before: "... (inklusive Total Tab & RAM Tamer, URL-Stripper für 229 URL-Tracking-Parameter und 7 Tage Offline-Kulanzzeit) ..."
- Draft (round 1): "Jeder Pro-Tarif gilt für 5 Browser. Kündigung mit 1 Klick, Geld zurück innerhalb von 14 Tagen."
- Status: draft

## Proof of work to add
- A screenshot of Sweepr DeepBlock rejecting a Usercentrics banner on a named German news site, with the scroll lock removed (before/after), placed in the 'Usercentrics Shadow-DOM' card.
- A short table listing which national CMPs (by name) are in the 160 framework list, with the matcher file in extension/content/ that handles each.
- A note signed by the native-language reviewer who checked the translation (name and date). Until then, keep noindex.

## Content and UX writing issues
- **principle:** Keep Voice Consistent, Adapt Tone to Context | **status:** Fail | **evidence:** Rendered page mixes languages: render/de.json desktop aboveFoldCtas 'Features','Pricing','Compare & Guides','Login','Add to Browser'; sticky bar website/de/index.html:355-358 in English; footer website/de/index.html:327 | **fix:** Translate the nav, drawer, footer and sticky bar strings (AT1-AT3). Better: drive them from i18n.js so every hub uses one string table.
- **principle:** Use Plain, Everyday Language | **status:** Needs Work | **evidence:** website/de/index.html:157, 173-177 'C++', 'DNR', 'OTA', CSS selectors and API names in body copy | **fix:** Keep one plain sentence per card. Move selectors and API names into a <details> block ('Technische Details' / 'Détails techniques' / 'Detalles técnicos').
- **principle:** Provide Helpful Microcopy at Friction Points | **status:** Fail | **evidence:** website/de/index.html:159 'free' install CTA; /reddit:172 says blocking and Pro pause on day 8 | **fix:** Name the 7-day trial in the CTA (AT4), and add one line under the CTAs explaining what happens on day 8.
- **principle:** Write for Scannability | **status:** Needs Work | **evidence:** render/de.json mobile docHeightPx=7692; 3 technical h2 sections come before pricing | **fix:** Order: hero, how cookie rejection works (1 card), prices, FAQ, then technical details collapsed.
- **principle:** Eliminate Redundancy | **status:** Needs Work | **evidence:** website/de/index.html:173-177, 225 and 287 repeat the 36,019 breakdown 3 times | **fix:** Give the breakdown once, in the technical <details> block.

## UX law issues
- **law:** Choice Overload | **status:** Fail | **evidence:** website/de/index.html:159-162: 4 hero CTAs (install, annual, suite, Test Lab); render/de.json mobile aboveFoldCtas lists 7 | **fix:** Keep 2: the trial install (primary) and 'Preise ansehen / Voir les tarifs / Ver precios' scrolling to the price section. Remove the suite and Test Lab buttons from the hero.
- **law:** Mental Model | **status:** Fail | **evidence:** The language switcher (on 130 pages, e.g. ai-info.html:132-134) always lands on this hub, not on a translation of the current page | **fix:** Label the switcher entries 'Deutsch (Übersicht)' etc., or hide the switcher on pages that have no translation.
- **law:** Jakob's Law | **status:** Needs Work | **evidence:** Numbers in English format inside a de page: '36,019', '20,000' (website/de/index.html:157, 173, 176, 225, 287) | **fix:** Write 36.019 / 20.000 / 12.000 / 4.000 (German thousands separator).
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/de.json desktop tapUnder24 inline links 20px tall | **fix:** main p a { display:inline-block; padding-block:10px }

## Responsive
- **viewport:** mobile | **issue:** The page is very long on mobile, and 7 CTAs compete for the first screens | **evidence:** render/de.json mobile docHeightPx and aboveFoldCtas; screenshots/de.mobile.fold.jpg | **fix:** Cut the hero CTAs to 2, collapse the technical sections in <details>, and target under 4,500px.
- **viewport:** desktop | **issue:** Lines over 90 characters in the cards | **evidence:** render/de.json desktop longLinesOver90ch 5-6, maxLineCh 91 | **fix:** main p { max-width:68ch }
- **viewport:** mobile | **issue:** Text under 12px (badges and sticky bar subtitle) | **evidence:** render/de.json fontUnder12=2: website/de/index.html:169 text-[11px], website/de/index.html:355 text-[11px] | **fix:** Raise both to text-xs (12px) minimum, ideally 13px.
- **viewport:** desktop | **issue:** Gradient and blur decoration | **evidence:** render/de.json gradientEls=7, blurEls=4 | **fix:** Remove the border-l-4 accent cards (style="border-left-color:#059669") at 172-193 and use plain white cards with no left rule.

## Privacy and pricing
- **issue:** The checkout currency comes from the visitor's IP country, not this page, so the € prices shown can differ at checkout | **evidence:** server.js:263-268 COUNTRY_TO_CURRENCY; /de badge 'Deutschland & DACH' (de/index.html:155) shows €34,99 but CH visitors are charged CHF | **fix:** Pass the page currency into checkout: /order?plan=annual&currency=eur (server.js:368 already reads ?currency=). Or add a line: 'Shown in EUR. Checkout uses your local currency.'
- **issue:** 'Free' install wording conflicts with the paid model | **evidence:** website/de/index.html:159 vs reddit.html:172 | **fix:** Use AT4.
- **issue:** Badge says 'Deutschland & DACH', but Swiss visitors are charged in CHF | **evidence:** website/de/index.html:155; server.js:266 CH: 'chf' (CHF 32.99/yr) | **fix:** Change the badge to 'für Deutschland und Österreich', or show the CHF prices for CH.

## SaaS lifecycle
- **stage:** Signup/Checkout | **issue:** The checkout (/order) is English-only, so a de visitor goes from a de hub into English payment screens with no warning | **evidence:** website/de/index.html:160, 248, 256, 264, 272 link /order; order.html is en-GB | **fix:** Add a line under the price cards: 'Die Kasse ist auf Englisch.' / 'Le paiement est en anglais.' / 'El pago está en inglés.' Or translate order.html.
- **stage:** Onboarding | **issue:** The post-install welcome language depends on the extension's _locales, not this page | **evidence:** extension/_locales (9 locales) | **fix:** Confirm de/fr/es exist in extension/_locales and say 'The extension is in German' in the FAQ.

## Technical SEO
- **issue:** hreflang cluster points to noindex pages and leaves out en-AU/CA/IE/NZ | **evidence:** website/de/index.html:20-24 hreflang en/de/fr/es/x-default; website/de/index.html:16 robots 'noindex, follow' | **fix:** Keep this as is while the hub is noindex. When a native review is done, flip robots to index and add matching return tags. Do not add en-* until those pages pass a Swap Test.
- **issue:** Brand written 3 ways | **evidence:** website/de/index.html:155 'SWEEPR Deepblock', 160 'Deepblock Pro', 7 'Sweepr DeepBlock' | **fix:** Use 'Sweepr DeepBlock' everywhere.
- **issue:** Breadcrumb label is internal jargon | **evidence:** website/de/index.html:152 'Deutsch (DE) Hub' | **fix:** 'Auf Deutsch'

## What to delete / cut
- website/de/index.html:161-162 suite and Test Lab hero buttons: Choice Overload. The suite is already in the price grid at 268-272.
- website/de/index.html:169 '36,019 Static Rules' English badge: it repeats the h3 at 176 and is not translated.
- de/index.html:210-211 keep (honest limit). Nothing else from the Pur-Abo note should be cut.

## Registry conflicts (to tribunal)
- **registryId:** CL-tech-seo-log | **proposedChange:** Change the h1/title/meta of /de, translate nav/footer, change number formatting (no SEO-de registry entry exists; the hreflang 5-tag set on locale hubs is logged here) | **why:** Locale hub hreflang and metadata were set in TECHNICAL_SEO_AUDIT_LOG.md.
- **registryId:** CRM-install-param | **proposedChange:** Hero CTA text change at website/de/index.html:159 (href /download?install=1 unchanged) | **why:** The CTA is a funnel entry. The href and the cta_click event (nav.js:533) must stay.
- **registryId:** CRM-checkout-plan-param | **proposedChange:** Add &currency=eur to the /order?plan= links at website/de/index.html:160-161, 248, 256, 264, 272 | **why:** This changes funnel URLs read by checkout.

## Actions
- **P0** Replace the 'free' install CTA with '7-day free trial' wording (Pillar E, Provide Helpful Microcopy at Friction Points, effort Low, impact High). Files: website/de/index.html. Fix: Apply AT4 at line 159, and add the day-8 line under the CTAs.
- **P1** Translate the nav, drawer, footer and sticky bar (Pillar B, Keep Voice Consistent, Adapt Tone to Context, effort Med, impact High). Files: website/de/index.html, website/i18n.js. Fix: Apply AT1-AT3 through i18n.js string keys.
- **P1** Fix number formatting for the locale (Pillar B, Jakob's Law, effort Low, impact Med). Files: website/de/index.html. Fix: Replace every '36,019', '20,000', '12,000' and '4,000' in the file.
- **P1** Pin the checkout currency to EUR from this hub (Pillar E, Mental Model, effort Low, impact Med). Files: website/de/index.html. Fix: Append &currency=eur to the /order links.
- **P2** Cut the hero CTAs to 2 and collapse the technical sections (Pillar D, Choice Overload, effort Low, impact Med). Files: website/de/index.html. Fix: Remove lines 161-162, and wrap 196-207 in <details>.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **de-AT1**: "Features / Pricing / Compare & Guides / Login / Add to Browser" -> "Funktionen / Preise / Vergleiche & Ratgeber / Anmelden / Zum Browser hinzufügen". _R1 approved: translated the English nav labels left on the German page._
- **de-AT2**: "14-Day Money-Back Guarantee / Install Now" -> "14 Tage Geld zurück / 7 Tage gratis testen". _R1 caught that '7 Tage testen' hid the free trial; R2 added 'gratis'._
- **de-AT3**: "Popular Ad Blocker Guides & Comparisons (and 18 English link labels)" -> "Ratgeber & Vergleiche / Vergleiche (Englisch) / vs. Total Adblock (Englisch) / vs. uBlock Origin Lite (Englisch) / vs. AdGuard (Englisch) / vs. AdBlock Plus (Englisch) / Thorium einrichten (Englisch) / Chrome (MV3) einrichten (Englisch) / Firefox einrichten (Englisch) / Brave auf dem Mac einrichten (Englisch) / YouTube-Werbung blockieren (Englisch) / Cookie-Banner automatisch ablehnen (Englisch) / 8/8-Adblock-Test (Englisch) / RAM-Rechner (Englisch) / MV3-Benchmarks (Englisch) / Fakten und Preise (Englisch) / AGB (Englisch) / Rückerstattung (Englisch) / Support (Englisch)". _R1 rejected an instruction in place of copy; R2 delivered all 18 German link labels marked '(Englisch)'._
- **de-AT4**: "Kostenlos installieren →" -> "7 Tage kostenlos testen". _R1 approved: replaced 'Kostenlos installieren' with the trial length the click actually starts._
- **de-AT5**: "Werbung & Usercentrics Cookie-Banner automatisch ablehnen" -> "Werbung blockieren und Usercentrics-Banner automatisch ablehnen". _R1 approved: fixed the broken compound ('Usercentrics Cookie-Banner') and added the ad-blocking verb._
- **de-AT6**: "Deutsche Nachrichtenseiten und Portale laden komplexe Header-Bidding-Skripte sowie Usercentrics- oder Sourcepoint-Einwilligungsdialoge. SWEEPR Deepblock v1.4.1 lehnt nicht-essenzielle Cookies nach TDDDG § 25 automatisch ab, blockiert 36,019 statische Ad-/Tracker-Muster im C++-Netzwerklayer und schützt bis zu 5 Geräte." -> "Sweepr DeepBlock klickt bei Usercentrics und Sourcepoint auf „Alle ablehnen“ und gibt das Scrollen wieder frei. Werbung blockiert es mit 36.019 eingebauten Regeln. Eine Lizenz gilt für 5 Geräte. Ich entwickle die Erweiterung allein, als Einzelunternehmer in Großbritannien.". _R1 moved the author line out of the first clause; R2 leads with the Usercentrics/Sourcepoint action and 36.019 rules._
- **de-AT7**: "36,019 statische + 100 OTA-Regeln vor Socket-Aufbau" -> "36.019 Regeln blocken Werbung, bevor sie lädt". _R1 caught a swappable passive h3; R2 put the 36.019 rule count back in._
- **de-AT8**: "Inaktive Hintergrund-Tabs werden nach 10 Minuten über chrome.tabs.discard entladen — aktive, angepinnte, Audio- oder Ausnahmeseiten (neverSnoozeSites) bleiben geschützt." -> "Tabs, die Sie 10 Minuten nicht nutzen, schlafen ein und geben Speicher frei. Angepinnte Tabs, Tabs mit Ton und Ihre Ausnahmen bleiben wach.". _R1 approved: removed the em dash and the API jargon (neverSnoozeSites) while keeping the exemptions._
- **de-AT9**: "Jahrestarif (-51% vs. Monat) / Flache Verlängerung" -> "1 Jahr (rund halb so teuer wie monatlich) / Verlängert sich zum gleichen Preis". _R1 caught the English '€34,99' format and a repeated price; R2 dropped the price from the label and hedged 'rund halb'._
- **de-AT10**: "... (inklusive Total Tab & RAM Tamer, URL-Stripper für 229 URL-Tracking-Parameter und 7 Tage Offline-Kulanzzeit) ..." -> "Jeder Pro-Tarif gilt für 5 Geräte. Kündigung mit 1 Klick, Geld zurück innerhalb von 14 Tagen.". _R1 caught '5 Browser' contradicting the 5-device canon; R2 fixed it to 5 Geräte._
