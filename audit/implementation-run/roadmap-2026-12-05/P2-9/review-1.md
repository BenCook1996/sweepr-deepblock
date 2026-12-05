# P2-9 review round 1

Verdict: APPROVED (0 blocking issues).

Scope checked: `git -C /home/claude/wt/L1 diff` (server.js only, +64/-86), plan.md, exec.md.

## Checks

1. Deleting /checkout/cancel cannot strand a buyer.
   - Every Stripe/redirect URL in server.js: Checkout Session 1 `success_url` /checkout/success?..., `cancel_url` `${hostOrigin}/order` (~5216); Checkout Session 2 `cancel_url` `${hostOrigin}/order?error=payment_cancelled` (~5264); PaymentIntent/SetupIntent `return_url` = /checkout/success?...subscription_id (~5304, 5333, 5359); JSON `redirectUrl` /checkout/success (~5363) and verify `redirect` /checkout/success (~5503). website/order.html only redirects to /checkout/success. No Billing Portal, no Payment Links, no `buy.stripe` links.
   - Repo-wide grep (server.js, website/, extension/, tests/, scripts/, redirect guard): no live reference to /checkout/cancel; only archived audit prose.
   - Git history (`git log -S"checkout/cancel"`): the only commit containing server.js already had `cancel_url` = /order and /order?error=payment_cancelled, so no open Stripe session from an older deploy can carry /checkout/cancel.
   - Live check on PORT 4392: /checkout/cancel 404; /checkout/success 302 -> /order?error=payment_incomplete (unchanged); /order 200; /order?error=payment_cancelled 200.
2. GA4 purchase block byte-identical: source block from `<script async src="/metrics/js?id=G-01MNBQSL9K">` to `</head>` extracted from HEAD and worktree: 43 lines each, `cmp` identical, sha256 d4bb2851... both. Rendered head scripts identical for monthly+invoice, suite, and no-key renders (old fn called with isCancelled=false). TR-139/TR-140 honoured (event `purchase`, transaction_id, currency, item_name unchanged).
3. P0-22 / P1-5 intact: h1/intro/no-key fallback copy, Copy button onclick + `type="button"` + `aria-live`, receipt lines (amount paid, renewal, auto-renew, 14-day refund), Suite block text and env-gated links, `HIGH_ENTROPY_LICENSE_KEY_RE` key gating, purchaseValue from invoice: all unchanged. `#licenseKeyText` kept in its own wrapper (extension pill target). Only the in-function `hasRamTamer` removed; the unrelated one in subscription sync is untouched.
4. CSS classes: all 95 distinct class tokens in the function exist in `website/sweepr-tailwind.min.css` or `website/style.css` (strict boundary match, escapes for `: [ ] . ! /`). The inline `<style>` (overflow-wrap, pill colours) is allowed by sendHtml's CSP (`style-src 'self' 'unsafe-inline'`).
5. House style: no em-dashes or emoji left in the template; brand "Sweepr DeepBlock"; title "Payment received | Sweepr DeepBlock Pro" (AT1 final); "Install the extension" (AT6); verify copy drops the unbacked "30-second" (rule 1, correct). lang en-GB, noindex kept. Markup balanced (div/p/a/h2/span/main/nav/button).
6. Tests (run by reviewer): `node --check server.js` OK; tech SEO audit PASS; GSC guard Healthy, 0 conflicts; node --test 45/46 (E20 Windows-only); e2e tiers 1-4: T1 27/28, T2 30/32, T3 17/18, T4 13/15 (+1 skip). All failures are the :4173 dashboard (connection refused) plus T2-20 /order `a:/login` tap target, which exec showed fails identically on the HEAD baseline. No regressions.

## Non-blocking notes (not required for this action)
- N1: "Pro License Active" / "Your Extension License Key" keep US "License" (UK noun is "licence"); left deliberately to match portal labels. Candidate for a site-wide copy pass.
- N2: Extension pill text/colours live in extension code; only overridden from page CSS here. Owner should eyeball it after the next Stripe test purchase.
- N3: Remaining success-page items outside scope: Front-Load Information, Zeigarnik (no activation ack), onboarding "another browser" line, invented fallback email `customer@sweeprdeepblock.com` in the webhook/sync paths.
