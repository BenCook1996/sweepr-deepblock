# P1-19 review 1

Verdict: CHANGES REQUESTED (1 issue, 2 places)

## External sources re-fetched independently (5 Dec 2026)

1. https://adblockplus.org/premium: fetched OK. Lists "Block cookie consent pop-ups" as a Premium feature, and Premium is a paid subscription. Prices are shown in `$` only. Supports: adblock-plus lede ("Blocking cookie pop-ups needs ABP Premium, a paid add-on ... checked 5 Dec 2026"), cookie cell, pricing cell, vs/index ABP cell. Removing the USD figures was correct. SUPPORTED.
2. https://www.pie.org/: fetched OK. "Premium ad blocking, for free"; "Allow ads for any or all channels you subscribe to, it's your choice!"; footer "The People's Internet Experiment", "Proudly built in Los Angeles". No founder named. Supports: "Pie Adblock is free", "allow ads on sites and channels you want to support", "Who Makes It: The People's Internet Experiment, Los Angeles (per pie.org)". SUPPORTED.
3. https://blog.pie.org/an-update-on-rewards-in-pie-adblock: fetched OK. Dated "03 Dec 2025". It says "Rewards for Ads are moving out of Pie Adblock due to Google policy changes", that the policy "prevents us from offering meaningful Rewards for Ads going forward", and "Rewards are moving to" the separate Pie Shopping extension (cash back). It gives **no date** when rewards for ads stopped. Supports: "cash-back rewards now sit in a separate extension, Pie Shopping (Pie's blog, 3 Dec 2025)", "cash back moved to its separate Pie Shopping extension", "shopping cash back is in Pie Shopping". Does NOT support "ended in Dec 2025" (see issue 1).

## Issues

1. **Unsupported date claim "Rewards for ads ended in Dec 2025" (2 places).** The blog post announces in Dec 2025 that rewards are "moving out ... going forward"; it does not say they ended in Dec 2025. Remove the "ended in Dec 2025" date claim and attribute the announcement instead:
   - `website/vs/index.html` :190, Pie "Primary Trade-off" cell. Current: `Rewards for ads ended in Dec 2025; cash back moved to its separate Pie Shopping extension`. Replace with: `Pie said in Dec 2025 that rewards for ads are leaving Pie Adblock; cash back moved to its separate Pie Shopping extension`.
   - `website/vs/pie-adblock.html` :204, Revenue row Pie cell. Current: `Free. You can allow ads on sites you choose. Rewards for ads ended in Dec 2025 and moved to its Pie Shopping extension.` Replace with: `Free. You can allow ads on sites you choose. In Dec 2025 Pie said rewards are moving to its Pie Shopping extension.`
   After the fix, `grep -rn "ended in Dec 2025" website` must print nothing.

## Checked and OK
- Diff matches plan.md on all 9 files; no title/h1/og:title/twitter:title/slug/canonical touched (TR-76). TR-75 meta swap applied exactly in 4 places. TR-66/TR-69: no Total Adblock figure left anywhere; lede first sentence untouched. TR-94: pricing plan cards untouched; only the competitor row and section copy changed. Analytics ids/experiment/ctaLabel/defaultPlan unchanged in server.js.
- Leftover sweep (plan pattern) prints nothing; site-wide grep for Hudson / Honey co-founder / top-15k / ~$99 / near £99 / £99/yr in served HTML: none. No other page carries Pie reward/cashback claims.
- New external links use `target="_blank" rel="noopener noreferrer"` and visible link text (accessible).
- Tests rerun by reviewer: `node --check server.js` OK; technical-seo-audit PASS; schema-pricing-parity 0 errors (2 pre-existing warnings); gsc guard Healthy; node --test 45/46 (only E20, Windows-only). No data/ or extension/_metadata side effects.
- Note (not blocking, out of TR-75 scope): pie-adblock meta still says "ad-reward model", now dated given issue 1's source. Flag for a later meta action.
