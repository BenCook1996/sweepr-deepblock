# P1-19 plan: Source and date every competitor price claim

Lane worktree: `/home/claude/wt/L4` (all edits here). Planner checked the current code on 5 Dec 2026.

## Goal

No competitor price or competitor claim on the site stays without a source. The audit fix says: use "about £99 in year 2 (checked <date>, screenshot)" with a dated checkout screenshot under /img/proof/, and **if no screenshot exists, delete the figure**.

Checked: there is no `website/img/` folder and no proof screenshot of any rival checkout. `website/screenshots/` holds only our own Task Manager, popup and DevTools images. So every Total Adblock figure (£19, £99, ~$99, near $100) and the "Typical Competitor" row are **deleted**, not sourced. Reinstating one sourced GBP figure is an owner step (see the end).

Where a public source exists and I checked it today, the claim gets a link:
- ABP Premium: https://adblockplus.org/premium (checked 5 Dec 2026). It says "Block cookie consent pop-ups" is a Premium feature. Its prices show in `$` (US view), so no figure goes on the UK page. Only the feature claim is linked.
- Pie Adblock: https://www.pie.org/ says you can "Allow ads on sites you love" and "Allow ads for any or all channels you subscribe to". The footer names "The People's Internet Experiment" and "Proudly built in Los Angeles". It names no founder. https://blog.pie.org/an-update-on-rewards-in-pie-adblock (dated 3 Dec 2025) says "Rewards for Ads" are no longer part of Pie Adblock and rewards moved to the separate Pie Shopping extension. **So the site's current "opt-in ad rewards / cashback payouts" claims about Pie Adblock are out of date (false)** and are corrected below. The critic's finals that still say "earn rewards" are adjusted for this reason.

### Audit findings this closes
- `vs__total-adblock`: aiTells AT1 (hero lede "jumps near £99 in Year 2"), AT2 (table "~$99/yr"), AT4 (unsourced "top-15k" trial limit); uxLaw **Cognitive Bias** Fail (:208 unsourced anchor); privacyPricing "Three different Total Adblock prices across the site"; action "Source, date and unify the Total Adblock price".
- `vs` (hub): aiTells vs-AT3 (:186 "~$99/yr renewal"), vs-AT4 (:190 "Ryan Hudson / Honey co-founder lineage"); action "Unify Total Adblock price" (price part only; Safari is P0-12).
- `vs__pie-adblock`: aiTells AT1 (hero: Ryan Hudson / Honey), AT4 (:222 Honey affiliate and licensing claims); uxLaw **Cognitive Bias** Fail (unsourced rival claims) for the founder/reward cells; action P0 "Remove or source every claim about named individuals" (named-individual part; the permission-list part is not in this action). TR-75 meta description.
- `vs__adblock-plus`: aiTells AT1 (hero "~$4/mo or ~$40/yr"), AT6 ("less than ABP Premium" + em-dash); privacyPricing "Rival prices shown in USD ... beside my GBP £29.99"; uxLaw Cognitive Bias (price cells only).
- `pricing`: aiTells AT9 (:414 "£19 in Year 1 and jump to £99 in Year 2"), AT10 ("Typical Competitor" row); deleteList "'Typical Competitor' row".
- `benchmarks`: aiTells AT10 (matrix lede "zero surprise Year-2 renewal price hikes"); privacyPricing "Third version of the Total Adblock price"; uxLaw Cognitive Bias (:295 part).
- `reddit`: aiTells AT9 (:192 "renew near $100"); uxLaw **Cognitive Bias** Needs Work ("mixing currencies").
- `videos__total-adblock-cancel-comparison`: aiTells AT6 (:159 "jump near £99 in Year 2").
- `server.js` paywall variant `renewal_transparency` headline "No £99/yr Renewal Shock" (GB).

## Guardrails (binding)

- **TR-66**: "Use one GBP figure, with its source URL and access date shown, across /vs/total-adblock:179, :208 and this page [video]. Title, h1 and slug of /vs/total-adblock untouched in this edit." No source exists, so all three places get **no** figure (consistent: zero conflicting figures). The owner adds the one sourced GBP figure later to all three at once.
- **TR-69** (/vs/total-adblock, /vs/ublock-origin-lite): "Edits limited to sourcing and the price cells, plus removing any statement that is false or unsourced. No restructure of the lede. Keep FKGL <= 8.5, the 'I' voice, title, h1 and slug." So on /vs/total-adblock: **delete only the second sentence of the lede**; do not rewrite the first sentence (do not apply the rest of critic final AT1). /vs/ublock-origin-lite needs no change (only our own price is there).
- **TR-76**: titles and h1s are NOT changed in this action. The h1 change ("Pricing & Speed") and the title changes are other actions (P2-5 for titles; TR-76 says titles ship in a separate commit at least 7 days after the h1s). Do not touch any `<title>`, `og:title`, `twitter:title` or `<h1>`.
- **TR-75** (approved): pie-adblock meta description: replace "Honey-founder background" with "how it makes money". Apply exactly that, in the 3 meta tags and the matching JSON-LD `description`. Nothing else in the meta.
- **TR-94**: pricing plan cards and `view_item_list` unchanged. Only the comparison section copy and the competitor row change.
- Analytics: keep the paywall variant ids (`renewal_transparency`, `legacyAlias: 'variant_b_risk_free_14d'`), `experiment` name, `ctaLabel`, `defaultPlan`. Only the headline text changes.
- No sitemap/IndexNow changes. /reddit and /videos/* stay noindex and out of the sitemap (held routes).
- Protected winners: none of the target files is a protected winner.
- Copy: plain UK English, no em-dashes in any new text, no hype words, "I" voice, brand "Sweepr DeepBlock" in new sentences.

### Explicitly NOT to change
- Any `<title>`, `<h1>`, slug, canonical, `og:title`, `twitter:title` (TR-76, P2-5).
- `pricing.html` :186 "Zero Renewal Shock" headline, :205 "Most Popular" ribbon, :220, :491 "I never raise prices in Year 2", and the pricing meta descriptions (own price claims; owned by **P0-31**).
- `server.js` "Locked-In" wording in the same headline (P0-31 owns the price-lock claim). Only the `£99/yr` anchor goes.
- `vs/total-adblock.html` :303 "before a Year-2 charge hits your card" (no figure) and :334 next-step card (own copy, TR-69 limits edits).
- Em-dashes and "SWEEPR Deepblock" spellings already in untouched sentences (P1-18 and other actions).
- Safari text on /vs and /vs/pie-adblock (P0-12). Demo steps (TR-68/72). Permission-list cell content beyond removing the Honey phrase.
- Reddit h3s ("Tier 1: ..."): leave, so the 3 cards stay consistent; only the :192 body changes.
- Generator scripts that still contain "£99" text (`scripts/daily-50-seo-pages.mjs`, `scripts/build-verified-site-reports.mjs`, `scripts/keyword-research-engine.mjs`, `scripts/build-customer-stories.mjs`, `scripts/build-stage3-expansion-ads.mjs`): out of scope. They are not served pages. Flag only (see owner notes).

## Coordination

- **P0-31 (lane L1)** also deletes the "Typical Competitor" row in `pricing.html`. Delete the whole `<tr>` exactly as below (identical hunk on both sides merges cleanly). P0-31 also covers :491 and the "Locked-In" claim; leave those.
- **P0-12 (this lane, already committed)** edited Safari lines in vs/index.html and vs/pie-adblock.html. Do not revert them.

## Exact changes

Locate by the quoted current text (line numbers are a guide only). External links use the site convention `target="_blank" rel="noopener noreferrer"` (34 existing uses).

### 1. `website/vs/total-adblock.html` (3 edits)

1a. Hero lede (~:179). Current:
```
        Sweepr DeepBlock gives you a 7-day free Pro trial with no credit card needed, then flat £29.99/yr pricing. Total Adblock often starts at £19 and jumps near £99 in Year 2.
```
New (delete the second sentence only, TR-69 "no restructure"):
```
        Sweepr DeepBlock gives you a 7-day free Pro trial with no credit card needed, then flat £29.99/yr pricing.
```

1b. Trial cell (~:203). Current: `7-day trial often limits popular top-15k domains` -> New: `Not checked yet` (critic final AT4).

1c. Price cell (~:208). Current: `£19 intro Year 1, then ~$99/yr in Year 2` -> New: `Not checked yet` (critic final AT2).

Do not change the row label "Year 1 &amp; Year 2 Price", our own cell, the title, the h1, the meta description or the JSON-LD.

### 2. `website/videos/total-adblock-cancel-comparison.html` (1 edit)

~:159. Current:
```
        <p class="m-0 max-w-prose">00:00: Hi, I am Benjamin Cook. Many people message me after seeing a low Year-1 ad blocker deal jump near £99 in Year 2.</p>
```
New (critic final AT6, keep the timestamp prefix):
```
        <p class="m-0 max-w-prose">00:00: I'm Ben. Some ad blockers cost much more in year two than in year one. Here's how to cancel Total Adblock, and how my own cancel works.</p>
```

### 3. `website/vs/index.html` (4 edits)

3a. Total Adblock row (~:186). Current cells:
- `Free 7-day trial, then top-15k site paywall; £1.99 intro -&gt; ~$99/yr renewal` -> `Price not checked yet` (critic final vs-AT3)
- `Aggressive renewal pricing, no Firefox extension, email-code cancel friction` -> `No Firefox extension, email-code cancel friction` (drop the unsourced price claim only)

3b. ABP row (~:188). `Free (Acceptable Ads ON) or ~$40/yr ABP Premium` -> `Free (Acceptable Ads on) or paid ABP Premium`

3c. Pie row (~:190). Three cells:
- `Free with opt-in ad rewards &amp; shopping offers` -> `Free; you can allow ads on sites you choose`
- `Monetized via ad-rewards network and Ryan Hudson / Honey co-founder lineage` -> `Rewards for ads ended in Dec 2025; cash back moved to its separate Pie Shopping extension`
- `You intentionally want cashback/rewards tied to opt-in ads rather than a flat subscription` -> `You want a free blocker and are happy to allow ads on sites you choose to support`

(vs-AT4 final "Earns from opt-in ads and shopping offers (per Pie's own site)" is not used: Pie's site does not say how it earns, and the rewards-for-ads part is out of date per Pie's own blog.)

3d. Cards:
- Total Adblock card (~:205): `Compares top-15k free-tier limits, ~$99/yr renewal pricing, Firefox availability, and includes the 4-step Total Adblock cancellation guide.` -> `Compares pricing, Firefox support and the 4 steps to cancel Total Adblock.`
- Pie card (~:235): `Examines Pie Adblock opt-in ad rewards, Honey co-founder lineage, and why MV3 blockers request broad host permissions.` -> `Covers how Pie Adblock makes money, where its rewards went, and why MV3 blockers ask for broad site access.`

### 4. `website/vs/adblock-plus.html` (5 edits)

4a. Hero lede (~:168). Current:
```
        <p>AdBlock Plus (developed by eyeo GmbH) remains one of the most installed browser extensions, but two long-running friction points drive users to switch: the <strong>Allow Acceptable Ads</strong> whitelist enabled by default, and the <strong>ABP Premium</strong> paywall (~$4/mo or ~$40/yr) required to block cookie banners and floating videos.</p>
```
New (critic final AT1, with the source linked and dated):
```
        <p>AdBlock Plus lets some ads through by default: <strong>Acceptable Ads</strong> is on when you install it. Blocking cookie pop-ups needs <strong>ABP Premium</strong>, a paid add-on (see <a href="https://adblockplus.org/premium" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold underline">ABP's own Premium page</a>, checked 5 Dec 2026).</p>
```

4b. "Choose Sweepr" list (~:192). `without paying ~$40/yr for ABP Premium.` -> `without buying ABP Premium.` (rest of the `<li>` unchanged)

4c. Table cookie row (~:207). `Paywalled inside ABP Premium (~$40/yr)` -> `Needs ABP Premium, a paid add-on`

4d. Table pricing row (~:211). `Free (with Acceptable Ads) or ~$40/yr for ABP Premium` -> `Free (Acceptable Ads on), or pay for ABP Premium. See <a href="https://adblockplus.org/premium" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold underline">ABP's Premium page</a> for today's price.`

4e. CTA band (~:253). Current: `Get clean Manifest V3 blocking, URL tracker stripping, and Total Tab &amp; RAM Tamer for £29.99/yr—less than ABP Premium.` -> New (critic final AT6): `Ad blocking, cookie pop-up rejection and idle-tab sleep for £29.99 a year, on 5 devices.`

Leave :206 "eyeo partner ads allowed", :224 and :235 eyeo paragraphs (company facts, not individuals or prices) and :245 (own price).

### 5. `website/vs/pie-adblock.html` (9 edits)

5a. Meta (TR-75): in `<meta name="description">`, `<meta property="og:description">`, `<meta name="twitter:description">` and the JSON-LD `"description"` on the `<script type="application/ld+json">` line (4 occurrences), replace `Honey-founder background` with `how it makes money`. Result: `Compare Pie Adblock vs SWEEPR Deepblock: how it makes money, ad-reward model, and browser permissions vs paid Manifest V3 protection.` Nothing else in those strings.

5b. Hero lede (~:168). Replace the whole `<p>Searches around Pie Adblock ... partner ecosystem.</p>` with:
```
        <p>Pie Adblock is free. <a href="https://www.pie.org/" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold underline">Its own site</a> says you can choose to allow ads on sites and channels you want to support. Its cash-back rewards now sit in a separate extension, Pie Shopping (<a href="https://blog.pie.org/an-update-on-rewards-in-pie-adblock" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold underline">Pie's blog, 3 Dec 2025</a>).</p>
```

5c. "Choose Pie" `<li>` (~:183). `You specifically want to opt into sponsored reward ads and shopping offers in exchange for cashback payouts.` -> `You want a free blocker and are happy to allow ads on sites you choose to support.`

5d. Revenue row, Pie cell (~:204). `Free extension monetized via opt-in ad rewards and shopping/offer ecosystem` -> `Free. You can allow ads on sites you choose. Rewards for ads ended in Dec 2025 and moved to its Pie Shopping extension.`

5e. Founder row (~:205). Keep the row; change label and Pie cell only:
- `Founder / Corporate Context` -> `Who Makes It`
- `Co-founded by Ryan Hudson (Honey co-founder)` -> `The People's Internet Experiment, Los Angeles (per pie.org)`
(Our cell "Benjamin Cook (trading as SWEEPR Deepblock) (UK)" unchanged.)

5f. Opt-in ads row, Pie cell (~:206). `Offers opt-in rewarded ads and shopping integrations` -> `Lets you allow ads on chosen sites; shopping cash back is in Pie Shopping`

5g. Permissions row, Pie cell (~:207). `Broad browser permissions (read and change all data) scrutinized on Reddit alongside Honey/affiliate concerns` -> `Broad browser permissions (read and change all data)`

5h. Skepticism paragraph (~:222). Replace the whole `<p>Pie Adblock is a real extension, not malware, and its basic blocking rules ... raised by adblock maintainers.</p>` with (critic final AT4, link added):
```
        <p>Pie Adblock is a real extension, not malware. Read its permission list and <a href="https://www.pie.org/" target="_blank" rel="noopener noreferrer" class="text-emerald-700 font-semibold underline">its own site</a>, then decide.</p>
```
Keep the h2 and the "r/Adblock Context" badge.

5i. Incentive paragraph (~:232). Replace only `When an extension is free <em>and</em> pays cash rewards out to users, the revenue must come from advertiser partnerships, opt-in ad impressions, or shopping commissions.` with `When an extension is free, the money must come from somewhere else, such as advertiser deals, ads you allow, or shopping commissions.` Rest of the paragraph unchanged.

After this, `grep -n 'Hudson\|Honey' website/vs/pie-adblock.html website/vs/index.html` must return nothing.

### 6. `website/pricing.html` (3 edits)

6a. h2 (~:412). `Flat Pricing vs Renewal Shock` -> `Flat Pricing Over 3 Years` (no rival left in the section).

6b. Intro (~:414). `Some blockers charge £19 in Year 1 and jump to £99 in Year 2. I keep your renewal rate flat.` -> (critic final AT9) `My yearly plan is £29.99 in year 1 and £29.99 in year 2. Monthly is £1.99 for month 1, then £4.99.`

6c. Delete the whole "Typical Competitor" row (~:448-454), i.e. this block including its `<tr>` and `</tr>`:
```
            <tr>
              <td class="p-4 font-semibold text-gray-700">Typical Competitor</td>
              <td class="p-4 text-gray-600">£19.00</td>
              <td class="p-4 font-semibold text-rose-700">£99.00</td>
              <td class="p-4 font-semibold text-rose-700">£99.00</td>
              <td class="p-4 font-bold text-rose-700 bg-emerald-50/50">£217.00</td>
            </tr>
```
Keep the two Sweepr rows, the "Sweepr vs Total Adblock" and "14-Day Refund Policy" links, and everything else.

### 7. `website/benchmarks.html` (2 edits)

7a. Matrix lede (~:239). `Comparing SWEEPR Deepblock v1.4.1 against popular Manifest V3 and consumer adblockers with a no-card 7-day full Pro trial and transparent UK/global pricing (zero surprise Year-2 renewal price hikes).` -> `How Sweepr DeepBlock v1.4.1 compares with 4 other blockers on features and price.`
(Deviation from critic final AT10: its second sentence "I show a rival price only where I link the rival's own page" would be false, because the "Free" cells for uBO Lite, AdGuard and Ghostery are not linked.)

7b. Total Adblock price cell (~:290). `£19 intro, spikes ~£99/yr` -> `Not checked yet`

### 8. `website/reddit.html` (1 edit)

~:192. Replace the `<p ...>` content `Reddit users hate £1.99 blockers that renew near $100 in Year 2. I keep annual renewal flat at £29.99/yr with 1-click cancel in <a rel="nofollow" href="/login" class="underline text-emerald-800">/login</a>.` with (critic final AT9): `Some blockers cost little in year 1 and much more in year 2. My yearly plan renews at the same £29.99.` Keep the `<p class="text-base text-gray-700 mt-1 mb-0">` wrapper. (The /login link stays on the page at :184.)

### 9. `server.js` (1 edit, ~:3692-3711 in `buildLocalizedPaywallVariants`)

Delete the line `    const renewalAnchor = p.country === 'GB' ? '£99/yr' : 'Year-2';` and change the `renewal_transparency` headline from
`` headline: `No ${renewalAnchor} Renewal Shock. Locked-In ${p.annualFormatted}/yr Rate + 1-Click Cancel`, ``
to
`` headline: `No Year-2 Renewal Shock. Locked-In ${p.annualFormatted}/yr Rate + 1-Click Cancel`, ``
(Non-GB visitors already saw "Year-2"; now GB does too.) Confirm `renewalAnchor` has no other use (`grep -n renewalAnchor server.js` -> nothing).

### Files affected: 9
`website/vs/total-adblock.html`, `website/videos/total-adblock-cancel-comparison.html`, `website/vs/index.html`, `website/vs/adblock-plus.html`, `website/vs/pie-adblock.html`, `website/pricing.html`, `website/benchmarks.html`, `website/reddit.html`, `server.js`.
Checked and needing no change: `vs/ublock-origin-lite`, `vs/adguard-extension` ("Paid Personal or Family license", no figure), `vs/brave-shields`, `vs/ghostery-privacy-ad-blocker`, `vs/windscribe-robert-adblock` (own prices only or no figures).

## Tests

1. `node --check server.js`
2. Leftover sweep (must print nothing):
   `cd /home/claude/wt/L4 && grep -rnE '£99(\.00|/yr| in Year| a year)|~\$|near \$100|\$40|\$4/mo|£19 intro|£19 in|£217|Typical Competitor|top-15k|Hudson|Honey|renewalAnchor' website/vs website/pricing.html website/benchmarks.html website/reddit.html website/videos/total-adblock-cancel-comparison.html server.js`
   (Own prices such as £89.99, €99,99 are not matched by this pattern.)
3. FKGL and em-dash check on the changed body copy with `tests/e2e-seo-master/lib/master-harness.mjs` (`computeFkglFromHtml`, `countEmDashes`) on `website/vs/total-adblock.html` and `website/reddit.html`, before and after: /vs/total-adblock must be <= 8.5 or not higher than before (TR-69); /reddit <= 8.5 (TR-102); em-dash count must not rise on any changed file.
4. `node scripts/technical-seo-audit.mjs` (meta description length on pie-adblock, no broken markup).
5. `node scripts/schema-pricing-parity-audit.mjs` (pricing page table edit).
6. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
7. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (server.js touched; ignore E20/Safari Windows-only failures).
8. Markup sanity: for each changed HTML file, a quick node/python check that `<tr>`/`</tr>`, `<p>`/`</p>`, `<a`/`</a>` counts are balanced as before (pricing `<tr>` count drops by exactly 1).
9. Discard test side effects before handing over (`git checkout -- data/`, `rm -rf extension/_metadata`) per ROLES.

Not needed: the slow e2e tier run (no nav, template or routing change; the server change is one string).

## Owner steps (remaining, cannot be done here)

1. **Total Adblock price (TR-66).** From a UK browser, open the Total Adblock checkout and its renewal terms. Save a dated full-page screenshot as `website/img/proof/total-adblock-checkout-YYYY-MM-DD.png` (crop out personal data). Then put **one** GBP figure, in the form "about £X in year 2 (checked D Mon 2026, <a href="/img/proof/...">screenshot</a>)", into all three TR-66 places at once: `vs/total-adblock.html` price cell (now "Not checked yet") and optionally a second lede sentence, and the video transcript 00:00 line; then the same figure on `vs/index.html` Total Adblock price cell, `benchmarks.html` Total Adblock price cell and, if wanted, a named (not "Typical Competitor") row on `pricing.html`. Until then the cells honestly say "Not checked yet".
2. **Total Adblock free trial limit** ("top-15k"): if wanted back, quote Total Adblock's own FAQ with the check date and link.
3. **Re-check the 3 external sources** before merging (adblockplus.org/premium, pie.org, blog.pie.org rewards update) and update "checked 5 Dec 2026" if you check on a later day. The planner fetched them on 5 Dec 2026; the dates on the page are only true if they still say the same.
4. Optional follow-up (not this action): the SEO page generator scripts listed above still contain "£99-£119 renewal" text. If any of them is re-run, it will put unsourced rival prices back. Fix or retire them before the next run.

## Pages likely to change grade (conservative)

No letter grade changes expected. Each page keeps other serious issues:
- `vs__total-adblock` stays **D**: h1 "Pricing & Speed" with no speed data (TR-76, other action), unsourced cancel-friction claims, demo image mismatch. Resolved: "Source, date and unify the Total Adblock price"; Cognitive Bias (:208 anchor); AT1 (rival half), AT2, AT4.
- `vs` stays **D**: Safari/other issues, Cognitive Load matrix, retargeting event. Resolved: vs-AT3, vs-AT4 (price and named-individual claims).
- `vs__pie-adblock` stays **D**: permission list not published, em-dashes, demo issues, "Verified November 2026" eyebrow with few sources. Resolved: AT1, AT4, named-individual claims, meta TR-75, out-of-date rewards claims.
- `vs__adblock-plus` stays **C**. Resolved: AT1, AT6, USD-vs-GBP privacyPricing issue.
- `pricing` stays **D**: "Most Popular", price-lock claim, other P0-31 items. Resolved: AT9, AT10 / deleteList "Typical Competitor" row.
- `benchmarks` stays **D**: 8/8 row history, RAM proof gaps. Resolved: AT10, Total Adblock price cell.
- `reddit` stays **C**. Resolved: AT9, Cognitive Bias "mixing currencies".
- `videos__total-adblock-cancel-comparison` stays **F**: fake VideoObject and "verbatim transcript" for an unrecorded video. Resolved: AT6.
