# /en-ie audit

- URL: `/en-ie`
- File: `website/en-ie/index.html`
- Grade: **D**
- Pillars: A D | B C | C C | D C | E D

**Grade rationale:** A thin near-duplicate of the other en-* drafts (main-text similarity 0.742 vs en-au; per `diff`, only the h1, one paragraph at 148 and the price strings differ). It leaks an internal label ('Staged Geo Guide', 134) and has an ungrammatical h2 ('Built for Ireland Browsers', 147). It overlaps almost fully with the UK main site (same language, GDPR framing), so it adds little beyond the EUR prices. Prices match server.js PRICING_BY_CURRENCY.eur, which is the one thing it gets right.

**Summary:** It fails a Swap Test against its 3 siblings: swap 'Ireland' for 'Canada' and it still reads the same. Either give it local proof that only Ireland can have, or fold the 4 drafts into one currency section on /pricing after the gate.

## AI tells and Swap Test failures
### en-ie-AT1 (Filler)
- Location: `website/en-ie/index.html:134` (badge)
- Before: "Ireland (EUR) · Staged Geo Guide · By Benjamin Cook"
- Draft (round 1): "Prices in EUR · By Benjamin Cook, who makes Sweepr DeepBlock"
- Status: draft

### en-ie-AT2 (Swap Test fail, Swap Test fail)
- Location: `website/en-ie/index.html:136` (h1)
- Before: "Block YouTube Ads and GDPR Cookie Pop-Ups in Ireland"
- Draft (round 1): "Sweepr DeepBlock in Ireland: prices in EUR"
- Status: draft

### en-ie-AT3 (Swap Test fail, Swap Test fail)
- Location: `website/en-ie/index.html:137` (lede (shared tagline))
- Before: "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs."
- Draft (round 1): "When you pay from Ireland, checkout bills you in EUR. The prices below are what you pay."
- Status: draft

### en-ie-AT4 (Swap Test fail, Swap Test fail)
- Location: `website/en-ie/index.html:147` (h2)
- Before: "Built for Ireland Browsers and Local Pricing"
- Draft (round 1): "Prices in EUR"
- Status: draft

### en-ie-AT5 (Swap Test fail, Swap Test fail)
- Location: `website/en-ie/index.html:148` (local paragraph)
- Before: "Irish and EU news portals load strict GDPR consent overlays that freeze page scroll when hidden by basic CSS blockers. Sweepr DeepBlock clicks Reject All across 160 tools and restores scrolling cleanly."
- Draft (round 1): "Irish news sites show a GDPR cookie banner on every new visit. Sweepr DeepBlock clicks Reject All on 160 consent tools, then turns scrolling back on. [Name 3 Irish sites you tested.]"
- Status: draft

### en-ie-AT6 (Hedged/neutral)
- Location: `website/en-ie/index.html:161-162` (monthly card)
- Before: "Monthly Intro Plan / €1.99 1st month (then €5.99/mo)"
- Draft (round 1): "Monthly / €1.99 for month one, then €5.99 every month until you cancel"
- Status: draft

### en-ie-AT7 (Filler)
- Location: `website/en-ie/index.html:175` (image caption)
- Before: "Extension memory sits at 41,924K while sleeping idle tabs."
- Draft (round 1): "Chrome Task Manager in my test: the extension used 41,924K."
- Status: draft

### en-ie-AT8 (Filler)
- Location: `website/en-ie/index.html:180` (h2)
- Before: "Supported Browsers and Sole-Trader Guarantee"
- Draft (round 1): "Where it works, and who you deal with"
- Status: draft

## Proof of work to add
- Test Lab results (/tools/test-lab) on 3 named Ireland news or shopping sites, with screenshots before and after cookie rejection. That is the only content a sibling page could not copy.
- A screenshot of the Stripe checkout showing the EUR total for the annual plan (€34.99).
- Replace the store promo graphic (store-assets/slide-1-hero-before-after.png at line 168, also the og:image) with a real screenshot of the extension popup.

## Content and UX writing issues
- **principle:** Front-Load Information | **status:** Needs Work | **evidence:** website/en-ie/index.html:137 opens with the sitewide tagline; the local reason to be here (prices in EUR) is at 138 | **fix:** Use the AT3 draft.
- **principle:** Focus on User Outcomes, Not Features | **status:** Needs Work | **evidence:** website/en-ie/index.html:148 | **fix:** Use the AT5 draft, backed by Test Lab results.
- **principle:** Eliminate Redundancy | **status:** Fail | **evidence:** website/en-ie/index.html:137, 151-186 are word-for-word the same in en-au, en-ca, en-ie and en-nz (diff output) | **fix:** Keep only the local paragraph and prices, or merge the 4 pages (see actions).
- **principle:** Prioritize Action-Oriented Labels | **status:** Needs Work | **evidence:** website/en-ie/index.html:141 'Compare Plans' goes to /pricing, which server-renders £ prices (curl with cf-ipcountry returned £29.99) | **fix:** Change it to 'See EUR plans', linking to the in-page price grid (#prices).

## UX law issues
- **law:** Law of Similarity | **status:** Needs Work | **evidence:** website/en-ie/index.html:150-164: the 3 plan cards look like the clickable cards elsewhere but have no link | **fix:** Add one button per card: /order?plan=annual|six_month|monthly&currency=eur.
- **law:** Information Scent | **status:** Needs Work | **evidence:** website/en-ie/index.html:92-94: the language switcher shows the 🇬🇧 EN flag on a Ireland page | **fix:** Show the current locale (e.g. 'EN-IE'), or hide the flag.
- **law:** Fitts's Law | **status:** Needs Work | **evidence:** render/en-ie.json tapUnder24=3: 'See v1.4.1 Benchmarks → 173x20', 'Compare vs Total Adblock → 196x20', 'Read 14-Day Refund Policy → 200x20' (website/en-ie/index.html:183-185) | **fix:** Turn them into a 48px list: main section:last-of-type a { display:flex; min-height:48px; align-items:center }
- **law:** Aesthetic-Usability Effect | **status:** Needs Work | **evidence:** website/en-ie/index.html:168 uses the Chrome Web Store promo slide as page content | **fix:** Use a real extension screenshot.

## Responsive
- **viewport:** desktop | **issue:** 3 lines over 90ch | **evidence:** render/en-ie.json desktop longLinesOver90ch=3 | **fix:** main :where(p, li, h1) { max-width:68ch }
- **viewport:** mobile | **issue:** Text under 14px in the footer and captions | **evidence:** render/en-ie.json mobile fontUnder14=24 | **fix:** footer .text-xs { font-size:14px }

## Privacy and pricing
- **issue:** The EUR prices only apply if the visitor's IP is in Ireland | **evidence:** server.js:263-268 COUNTRY_TO_CURRENCY; a visitor from elsewhere reading this page is charged in their own currency | **fix:** Add &currency=eur to the checkout links (server.js:368 reads it), or add: 'Checkout uses your local currency.'
- **issue:** The plan cards give no way to buy | **evidence:** website/en-ie/index.html:150-164 | **fix:** See Law of Similarity fix.

## SaaS lifecycle
- **stage:** Discovery | **issue:** A Ireland searcher lands on a page that only differs from 3 siblings by the country name | **evidence:** diff en-au vs en-* (h1, 148, prices only) | **fix:** Add local proof before the gate lifts, or do not launch it.
- **stage:** Signup/Checkout | **issue:** The hero trial CTA works, but paid intent has no direct route in local currency | **evidence:** website/en-ie/index.html:140-142 | **fix:** Add the per-card checkout buttons.

## Technical SEO
- **issue:** No hreflang annotations, and not part of the de/fr/es cluster | **evidence:** website/en-ie/index.html head has no <link rel=alternate hreflang>; de/index.html:20-24 omit en-* | **fix:** Keep noindex until the page passes a Swap Test. If launched, add hreflang en-IE with return tags on / and on the siblings.
- **issue:** og:image is a store promo slide shared by all 4 drafts | **evidence:** website/en-ie/index.html og:image /store-assets/slide-1-hero-before-after.png | **fix:** Make /og/en-ie.png with the EUR prices on it.
- **issue:** A thin near-duplicate set risks a sitewide quality signal once indexed | **evidence:** 4 drafts with 0.74-0.82 text similarity | **fix:** Do not lift noindex on all 4 together. Ship one page with local proof, measure it, then decide.

## What to delete / cut
- website/en-ie/index.html:134 'Staged Geo Guide': an internal planning label shown to users.
- website/en-ie/index.html:137 sitewide tagline: it repeats ai-info.html:167 and releases.html:167 and says nothing local.
- website/en-ie/index.html:168-171 store promo slide card: marketing art, not proof.

## Registry conflicts (to tribunal)
- **registryId:** CL-P2 | **proposedChange:** Rewrite or merge the staged en-ie draft (h1, title, body). A merge would 301 /en-ie after the gate. | **why:** The en-AU/CA/IE/NZ drafts were staged under CL-P2.
- **registryId:** CL-P0-3 | **proposedChange:** Any decision to launch /en-ie (lift noindex, add hreflang) | **why:** It is held by the Prune-Before-Launch Gate until ~24 Dec.
- **registryId:** CRM-checkout-plan-param | **proposedChange:** Add /order?plan=...&currency=eur links on the plan cards | **why:** These are new funnel URLs.

## Actions
- **P0** Remove the internal 'Staged Geo Guide' label and fix the h2 grammar (Pillar A, Keep Voice Consistent, Adapt Tone to Context, effort Low, impact Med). Files: website/en-ie/index.html. Fix: Apply AT1 and AT4.
- **P1** Decide: give each draft local proof, or merge all 4 into one currency section (Pillar A, Eliminate Redundancy, effort Med, impact High). Files: website/en-au/index.html, website/en-ca/index.html, website/en-ie/index.html, website/en-nz/index.html, website/pricing.html. Fix: Recommended: build a 'Prices in your currency' table on /pricing (GBP/EUR/USD/CAD/AUD/NZD/CHF/JPY from PRICING_BY_CURRENCY). Keep only drafts with Test Lab results on named local sites.
- **P1** Add buy buttons on the plan cards with a pinned currency (Pillar D, Law of Similarity, effort Low, impact Med). Files: website/en-ie/index.html. Fix: Use /order?plan=annual&currency=eur and the same for six_month and monthly.
- **P2** Replace the promo slide and og:image with real UI (Pillar C, Aesthetic-Usability Effect, effort Low, impact Low). Files: website/en-ie/index.html. Fix: Use the popup screenshot and a per-locale og image.

## Copy iteration
Editorial Critic rounds 1-2. Before -> final, with the iteration note.

- **en-ie-AT1**: "Ireland (EUR) · Staged Geo Guide · By Benjamin Cook" -> "Made by Benjamin Cook, UK sole trader". _R1 cut a badge that repeated the currency 4 times; R2 is the sole-trader byline._
- **en-ie-AT2**: "Block YouTube Ads and GDPR Cookie Pop-Ups in Ireland" -> "Sweepr DeepBlock: Block YouTube Ads & GDPR Cookie Pop-Ups in Ireland". _R1 caught the h1 dropping the page's search intent; R2 keeps the keyword and the brand._
- **en-ie-AT3**: "Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs." -> "Sweepr DeepBlock blocks ads with 36,019 built-in rules and clicks Reject All on 160 named cookie tools, then unlocks scrolling.". _R1 caught a lede duplicating the price paragraph; R2 states the rule and CMP mechanism._
- **en-ie-AT4**: "Built for Ireland Browsers and Local Pricing" -> "Prices in EUR". _R1 approved: replaced the swappable 'Built for Ireland Browsers' with a label that says what the section holds._
- **en-ie-AT5**: "Irish and EU news portals load strict GDPR consent overlays that freeze page scroll when hidden by basic CSS blockers. Sweepr DeepBlock clicks Reject All across 160 tools and restores scrolling cleanly." -> "[DELETE] No local test data exists in the repo, so any 'local sites' claim here is unproven. Restore the paragraph only after a Test Lab run on named local sites (logged as proof of work).". _R1 rejected placeholder local claims; R2 deletes the paragraph until a real named-site Test Lab run exists._
- **en-ie-AT6**: "Monthly Intro Plan / €1.99 1st month (then €5.99/mo)" -> "Monthly / €1.99 for month one, then €5.99 every month until you cancel". _R1 approved: spelled out the €5.99 that follows the intro month and the 'until you cancel' term._
- **en-ie-AT7**: "Extension memory sits at 41,924K while sleeping idle tabs." -> "Chrome Task Manager in my test: the extension used 41,924K.". _R1 approved: removed the false causal claim ('while sleeping idle tabs') and said where the number came from._
- **en-ie-AT8**: "Supported Browsers and Sole-Trader Guarantee" -> "Live on 5 browsers, with a 14-day refund from me". _R1 caught a vague, swappable h2; R2 carries the browser count and 14-day refund._
