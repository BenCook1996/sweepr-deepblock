# P0-18 plan: Disable (then delete) the checkout exit-intent and inactivity modal

Lane worktree: `/home/claude/wt/L1` (HEAD d163eda, after P0-1, P0-2, P0-14, P0-17). Single file: `website/order.html`.

## Goal and findings closed

Stop `/order` from interrupting checkout with the "SPECIAL INTRODUCTORY OFFER" modal (90 s inactivity timer and mouse-leave exit intent) and stop any code path from silently moving the buyer to the Monthly plan. P0-1 already made the £1.99 intro the default on Monthly (`selectCheckoutPlan('monthly')` and `?plan=monthly` set `isDiscountApplied = true`), so the modal no longer gates the advertised price and can be switched off safely (the AT15 precondition is met).

Audit findings on `order` (CACHE/pages/order.json) this closes at runtime:
- uxLawIssues **Flow** (Fail): "Modal interrupts checkout after 90 s idle (1912) or when the cursor leaves the window (1927)".
- uxLawIssues **Cognitive Bias** (Fail): "Exit-intent and 90 s inactivity modal (1910-1941) presents the standard £1.99 intro as a 'Special Introductory Offer' with 'Regular £4.99' strikethrough (815)".
- uxLawIssues **Error Prevention** (Fail): "activateDiscountOffer sets selectedPlan='monthly' (1951) so an annual buyer who clicks 'Apply Intro Offer' is moved to monthly without being told".
- lifecycle Signup/Checkout: "Plan switch modal ... create chargeback and refund risk" (modal half; the pre-ticked half was P0-2).
- page action P0 "Delete the exit-intent/inactivity modal" (phase 1 = disabled flag; phase 2 deletion is time-gated, see Owner steps).
- aiTells order-AT15 ("SPECIAL INTRODUCTORY OFFER ...") and order-AT16 ("Boost Browser Speed Now") are no longer shown to anyone; their markup is deleted in phase 2.

## Guardrails (quoted, binding)

- Action: "TR-86/TR-88: keep the modal code behind a disabled flag for one billing cycle, then delete; order_plan_switched still fires from the tabs. Keep URL ?offer=intro handling as a direct monthly-intro selection."
- TR-86: "Keep the ?plan= values, preselection logic and begin_checkout (order.html:1537) name and params. Keep the modal code behind a disabled flag for one billing cycle, then delete." Also "Add a dated GA4/CRM annotation".
- TR-88: "Before the modal is disabled, add a source param ('tab' or 'modal') to order_plan_switched (order.html:1246); keep the event name. Annotate GA4/CRM on the same day as TR-86."
- TR-92: keep the server eligibility check (server.js one-intro-per-email); do not touch server.js in this action.
- TR-93: "All ~380 /order?plan= links and their values stay unchanged".

Do NOT change: any `?plan=` value or its preselection branches (`suite_annual|suite|bundle`, `six_month|6month|sixmonth`, `monthly`, default annual); `begin_checkout`, `purchase` or any other event name/params except adding `source` to `order_plan_switched`; `applyDiscount: isDiscountApplied && selectedPlan === 'monthly'` (4 places); `isIntroFallback/applyIntroFallback/hideIntroPriceNote/resetIntroAfterEmailEdit` (P0-1); consent markup (P0-2); banner/ticker copy (`#bannerTitle`, `#bannerSubtitle`, `data-ab-paywall-*`; separate actions own AT1/AT2); the modal markup and its CSS (kept dark for one cycle); the element IDs used by `updateOrderUI` (`discountModalTitlePrice`, `discountModalIntroPrice`, `discountModalRegularPrice`, `discountModalRenewalRate`, `discountModalDisclaimer`) and that localisation code (tests/e2e-tier5-adversarial T5-04.3 reads `#discountModal` text for £ leaks). Do not touch server.js, sitemap, nav.js. Keep `window.activateDiscountOffer` defined (T5-04.3 calls it).

## Exact changes (website/order.html only)

### 1. Add the flag (JS state block)
Locate:
```
    let discountModalShown = false;
    let inactivityTimer = null;
```
Replace with:
```
    // P0-18 (TR-86/TR-88): the exit-intent and 90 s inactivity intro modal is switched off.
    // The £1.99 first month is applied on the Monthly tab and ?plan=monthly, so nothing depends on it.
    // Kept dark for one billing cycle after deploy, then delete #discountModal (markup + CSS),
    // the timer/exit-intent functions below and this flag.
    const ENABLE_INTRO_MODAL = false;
    let discountModalShown = false;
    let inactivityTimer = null;
```

### 2. Do not start the triggers (init)
Locate:
```
      startInactivityTimer();
      setupExitIntent();
```
Replace with:
```
      if (ENABLE_INTRO_MODAL) {
        startInactivityTimer();
        setupExitIntent();
      }
```

### 3. Guard the timer reset, the listener registration and the show function
Locate the block starting `    // 5. Inactivity Timer (90 Seconds) & Exit Intent Popup` through the end of `showDiscountModal`. Make these edits:

a. Comment line: `    // 5. Inactivity Timer (90 Seconds) & Exit Intent Popup` -> `    // 5. Inactivity timer (90 s) and exit-intent popup: disabled by ENABLE_INTRO_MODAL (P0-18)`.

b. In `resetInactivityTimer`, change `if (!discountModalShown && !isDiscountApplied) {` to `if (ENABLE_INTRO_MODAL && !discountModalShown && !isDiscountApplied) {` (today this listener would arm the 90 s timer on the first mousemove/scroll even without `startInactivityTimer`, so this guard is required, not optional).

c. Wrap the listener registration:
```
    ['mousemove', 'keydown', 'scroll', 'touchstart'].forEach((event) => {
      window.addEventListener(event, resetInactivityTimer, { passive: true });
    });
```
->
```
    if (ENABLE_INTRO_MODAL) {
      ['mousemove', 'keydown', 'scroll', 'touchstart'].forEach((event) => {
        window.addEventListener(event, resetInactivityTimer, { passive: true });
      });
    }
```

d. First line of `showDiscountModal(force = false)` body: insert `      if (!ENABLE_INTRO_MODAL) return;` above `      if (introUsedBefore) return;`.

### 4. Remove the silent plan switch from activateDiscountOffer
Replace the whole current function:
```
    function activateDiscountOffer() {
      closeDiscountModal();
      selectedPlan = 'monthly';
      isDiscountApplied = true;

      const p = checkoutConfig && checkoutConfig.pricing;
      ... (introFmt, monthlyFmt, bannerTitle/bannerSubtitle innerHTML rewrites) ...
      updateOrderUI();
      if (orderDraftTouched) saveOrderDraft(true, false);
      document.getElementById('checkoutBox')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
```
with:
```
    // Applies the intro price only when the buyer is already on Monthly. It never changes the plan (P0-18).
    function activateDiscountOffer() {
      closeDiscountModal();
      if (selectedPlan !== 'monthly' || introUsedBefore) return;
      isDiscountApplied = true;
      updateOrderUI();
      if (orderDraftTouched) saveOrderDraft(true, false);
    }
```
Rationale: the banner rewrite ("Special Introductory Offer - 1st Month for £1.99", "⚡ Full Pro Protection ... cancel anytime in 1 click.") is the same Cognitive Bias framing; the £1.99 first month is the normal Monthly price, so an intro link must look the same as `?plan=monthly`. This also removes the duplicate subtitle that order-AT2 says must be "kept in step". The smooth scroll was only for the modal path.

### 5. ?offer=intro stays a direct monthly-intro selection (init branch)
Locate:
```
      if (
        offerParam === 'intro' ||
        discountParam === '1' ||
        params.get('intro') === '1' ||
        p === 'intro' ||
        (restoredDraft && restoredDraft.isDiscountApplied && (!params.get('plan') || p === 'monthly'))
      ) {
        activateDiscountOffer();
      } else if (p === 'suite_annual' || p === 'suite' || p === 'bundle') {
```
Replace with:
```
      const introLink =
        offerParam === 'intro' ||
        discountParam === '1' ||
        params.get('intro') === '1' ||
        p === 'intro';

      if (introLink) {
        // Intro links are a direct Monthly selection with the £1.99 first month (P0-18).
        selectedPlan = 'monthly';
        isDiscountApplied = true;
        updateOrderUI();
      } else if (p === 'suite_annual' || p === 'suite' || p === 'bundle') {
```
Leave the rest of the chain (`six_month`, `monthly` with `isDiscountApplied = true`, default annual) unchanged.
Why the restoredDraft clause goes: drafts always store `plan: selectedPlan`, so a monthly draft already hits `p === 'monthly'` (which applies the intro). The only extra case the old clause caught was a draft saved on Annual/6-month/Suite with a stale `isDiscountApplied: true` (it is never reset when leaving Monthly) and no `?plan=`, which it silently switched to Monthly: the exact Error Prevention defect.
Check: `introUsedBefore` is false at page load (it is only set by `applyIntroFallback` after a server reply), so setting `isDiscountApplied = true` here matches the `p === 'monthly'` branch; the server still enforces one intro per email.

### 6. TR-88 source param on order_plan_switched
In `selectCheckoutPlan`, change:
```
          window.sweeprTrackEvent('order_plan_switched', {
            plan: selectedPlan,
```
to:
```
          window.sweeprTrackEvent('order_plan_switched', {
            source: 'tab',
            plan: selectedPlan,
```
Keep the event name, `plan`, `value`, `currency`. (The modal path never fired this event; only tabs call `selectCheckoutPlan`, lines with `onclick="selectCheckoutPlan(...)"`, 4 buttons. If the executor finds any other caller, pass the source through as a second argument defaulting to 'tab'.)

Files affected: 1 (`website/order.html`). No markup, CSS or copy deletions in phase 1.

## Tests

1. Extract and syntax-check the inline script: `node -e "const h=require('fs').readFileSync('website/order.html','utf8');const m=[...h.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g)].map(x=>x[1]);m.forEach((s,i)=>{try{new Function(s)}catch(e){console.error('script',i,e.message);process.exitCode=1}})"` (expect exit 0).
2. Targeted greps (from `/home/claude/wt/L1`):
   - `grep -c "const ENABLE_INTRO_MODAL = false" website/order.html` = 1.
   - `grep -n "selectedPlan = 'monthly'" website/order.html` shows only the introLink branch and the `p === 'monthly'` branch (no line inside activateDiscountOffer).
   - `grep -n "Special Introductory Offer -" website/order.html` = 0 (banner rewrite gone; the modal badge "SPECIAL INTRODUCTORY OFFER" markup remains until phase 2, that is expected).
   - `grep -n "source: 'tab'" website/order.html` = 1; `grep -c "begin_checkout" website/order.html` unchanged vs `git show HEAD:website/order.html | grep -c begin_checkout`.
   - `grep -c "applyDiscount: isDiscountApplied && selectedPlan === 'monthly'" website/order.html` = 4 (unchanged).
3. Behaviour check with the local server and puppeteer (the repo's e2e harness has it) or the tier suite: load `/order` (desktop), dispatch `mouseleave` with `clientY: -1` on document and wait >0.5 s: `#discountModal` must keep class `hidden-modal`. Load `/order?plan=annual`, call `activateDiscountOffer()`: `selectedPlan` stays `'annual'`. Load `/order?offer=intro`: Monthly tab active and `#discountSummaryRow` visible; `#bannerTitle` text unchanged from `/order`. Load `/order?plan=monthly`: intro still applied (P0-1 regression). If no headless browser is available, do the equivalent with a small node script that evaluates the logic, and say so in exec.md.
4. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs`.
5. `node scripts/schema-pricing-parity-audit.mjs` and `node scripts/technical-seo-audit.mjs` (no change expected).
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (checkout template change). If feasible also run `node --test tests/e2e-tier5-adversarial.test.mjs --test-name-pattern="T5-04.3"` (it calls `activateDiscountOffer()` after clicking the Monthly tab last, so it must still show the discount row in USD with no £ leak; `/order?country=US&offer=intro` must still show the intro).
7. Afterwards discard test side effects (`git checkout -- data/`, remove `extension/_metadata`) per ROLES.

## Owner steps (cannot be done here)

- Phase 2 (time-gated): one billing cycle (one month) after this ships, delete the dark code: `#discountModal` markup (from `<div id="discountModal"` to its closing `</div>` before the main `<script>`, ~126 lines incl. the "Boost Browser Speed Now" mock and blur orbs), the `#discountModal` CSS rules and `.laptop-frame/.laptop-screen/.laptop-notch/.laptop-base` rules (only used inside the modal; confirm with grep first), `startInactivityTimer`, `resetInactivityTimer`, the listener block, `setupExitIntent`, `showDiscountModal`, `closeDiscountModal`, `discountModalShown`, `inactivityTimer`, `ENABLE_INTRO_MODAL`, and the modal-element lines in `updateOrderUI` (`modalTitlePriceEl` ... `modalDiscEl`). Keep `activateDiscountOffer` (minus `closeDiscountModal()`) or update T5-04.3 at the same time.
- On deploy day: add a dated GA4/CRM annotation "order_plan_switched now carries source=tab; exit-intent/inactivity intro modal disabled" on the same day as the TR-86 begin_checkout 4.99 -> 1.99 annotation (P0-1).

Status expectation: "partial" (phase 1 done, deletion time-gated), ownerStep = phase 2 deletion + annotation.

## Likely grade changes (conservative)

- `order`: stays **F**. P0-1 and P0-2 fixed the price and consent issues; this removes the modal dark pattern and silent plan switch, but other open items remain (Locked-In vs 'Prices may change' wording, ticker/claim issues not covered by P0-17, contrast fails, GA4/retargeting on checkout, Instant Key wording). The reviewer may judge F -> D only if, after this, no remaining order issue is credibility-harming; do not assume it. Resolved labels to record: "Exit-intent and 90 s inactivity modal interrupts checkout" (Flow), "Modal frames the standard £1.99 intro as a 'Special Introductory Offer' with 'Regular £4.99' strikethrough" (Cognitive Bias), "activateDiscountOffer silently switches the buyer to Monthly" (Error Prevention).
- `pricing`: no change.
