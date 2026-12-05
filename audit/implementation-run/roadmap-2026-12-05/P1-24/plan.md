# P1-24 plan: Rebuild the Test Lab as Blocking and Stealth sub-scores

Lane: `/home/claude/wt/L4` (HEAD 2e3f6ba). Targets: `website/tools/test-lab.html`, `server.js`, plus the knock-on copy that the rebuild makes false (44 Next Steps cards, tools hub card).

## 1. Goal and the findings it closes

Page `tools__test-lab` (grade F). The test cannot be passed by a real ad blocker: it grades Sweepr DeepBlock's own stand-in scripts and DOM flag. This action makes every scored check work the same for any blocker and splits them into two sub-scores.

Findings closed (labels from `pages/tools__test-lab.json`):
- uxLaw **Cognitive Bias** (Fail): "test-lab.html:448: pass requires my extension's DOM flag; server.js probe returns '/* unblocked_live_probe */' unless DeepStealth swaps it". Fixed: no scored check reads `dataset.sweeprExtensionActive` or a DeepStealth stub.
- uxLaw **Error Prevention** (Fail): "setTimeout 300ms for IMA and 40ms for GPT: slow devices fail checks for timing". Fixed: every network check gets 3000 ms and a separate "Timed out" state; bait checks wait 1000 ms.
- uxLaw **Choice Overload** (Fail): "Referral block has 6 buttons/links". Fixed: 2 actions (Copy link, Share).
- content **Focus on User Outcomes, Not Features** (Fail): check names promise outcomes the code does not test. Fixed: each name says what it measures.
- content **Provide Helpful Microcopy at Friction Points** (Fail): "'Tracker check failed.', 'Detector check failed.'". Fixed: each result says what happened and what to do.
- content **Keep Voice Consistent** (Needs Work): "SWEEPR Deepblock" in result strings. Fixed in the script (all strings rewritten).
- privacyPricing: "friend gets a 14-day trial while every other page says 7 days; +30 days capped at 180 (server.js:837) but not disclosed". Fixed (TR-155 copy).
- lifecycle **Onboarding**: "user re-running is told 'Install or activate ... Pro' if one check times out". Fixed: timeouts are their own state with "run the test again".
- lifecycle **Expansion/Advocacy**: "Share card advertises a score the test rigged". Fixed: the shared score now comes from fair checks.
- deleteList: hidden fake YouTube player `#movie_player`; "MV3 Challenge • Zero-Email Referral Rewards" eyebrow; Benchmarks / Compare Pro Plans / vs uBlock Origin Lite buttons in the referral card; "Ads & Trackers Stopped" counter (counts DeepStealth postMessages).
- aiTells used: AT4 and AT5 finals (check names), AT10 final (referral h2), AT11 (delete eyebrow), AT13 final ("Getting your 14-day key..."), AT14 final (SSAI note). AT2, AT3, AT6, AT7, AT8, AT9 finals describe the old rigged checks ("Checks 1 and 7 look for Sweepr DeepBlock itself"); after this rebuild they would be false, so they are replaced with new copy below (deviation, reason: canonical-fact accuracy beats the old final).
- Also: "drop the dataset.sweeprExtensionActive requirement from check 1 (test-lab.html:448, :598)". Done: old check 1 and old check 7 (the :598 one) are gone.

What stays open (owner step, see section 6): "publish a dated table of 4 blockers run on the same Chrome version the same day with screenshots". I cannot run real blockers here, and must not invent results.

## 2. Design (why each check is fair)

The old checks read globals (`canRunAds`, `googletag`, `google.ima`, `fuckAdBlock`) that only exist when DeepStealth stubs them, because the page never loads those libraries (CSP blocks third-party scripts). So old checks 2, 3 and 6 only pass with Sweepr DeepBlock, whatever the timeout. Raising their timeouts (the literal fix text) would not make them fair, so they are removed and the timeout fix is applied to every network check that remains. Old check 7 is only the extension flag, so it is removed. Total stays 8 (4 + 4), so "8 checks", the share card "of 8", and `/test-lab/results/<slug>` (score = round(passed/8*100)) stay true.

Blocking (checks 1 to 4): `fetch(url, {mode:'no-cors', credentials:'omit', cache:'no-store', referrerPolicy:'no-referrer'})` to 4 well-known ad/tracker hosts.
- resolves with `type === 'opaque'` -> the request reached the network -> Not blocked (fail).
- rejects (ERR_BLOCKED_BY_CLIENT, DNS sinkhole, Brave, Firefox ETP) -> Blocked (pass).
- resolves with any non-opaque type -> impossible for a real cross-site no-cors request, so a blocker answered with a stand-in (DeepStealth does this, deepstealth-main.js:696-724) -> Blocked (pass, "stand-in reply").
- no answer in 3000 ms -> Timed out (not counted).
- a `securitypolicyviolation` for that host -> Could not run (not counted), so a stale CSP is never scored as "blocked".
Verified in the lane: Sweepr DeepBlock static rules block all 4 hosts for `xmlhttprequest` (rule ids: googlesyndication.com 2, doubleclick.net 1, scorecardresearch.com 21, hotjar.com 45). These hosts are in mainstream lists; the owner's real run will show how each blocker does.

Stealth (checks 5 to 8), the tricks real anti-adblock scripts use, run the same way for any blocker:
- 5 Bait box: a visible-size (300x250) off-screen div with ad class names; after 1000 ms, detected if removed, zero size, no offsetParent, display none or visibility hidden.
- 6 Failed ad request: reuses check 1's request; detected only if the page saw it fail (reject). A stand-in reply or a request that was not blocked is "not detected".
- 7 Site's own ad-named file: `<script src="/api/test-lab/probe/adsbygoogle.js?run=...">` (existing same-origin endpoint, sets `window.__testLabUnblockedProbe = true`); detected if it errors or does not set the flag.
- 8 Anti-adblock wall: existing `#simulatedAdblockWall.fc-ab-root`; after 1000 ms, passes if hidden (display none) or removed. (Logic of old check 8, longer wait.)
Stealth only counts once at least 1 blocking check passed; otherwise all 4 show "Not scored" (a browser with no blocker has nothing to hide and must not get stealth points).

Score: `blockingPassed + (blockingPassed > 0 ? stealthPassed : 0)` of 8; test score = `Math.round(passed / 8 * 100)`.

Run on click, not on load. Reasons: the blocking checks contact third-party servers, so the visitor chooses to run them (privacy, disclosed next to the button); and tests/e2e-tier5 T5-01.1/T5-01.2 require 0 network/log errors on page load (blocked or offline probes log `net::ERR_*`). T5-01.2 calls `window.runAllFieldTests()` itself and then asserts 0 CSP violations, 8 `#testGrid > div`, `#passCount` `^\d+ / 8$`, `#scorePercentBadge` `^\d+ / 100$`: keep all those ids and formats.

## 3. Exact changes

### 3.1 `website/tools/test-lab.html`

A. Meta (TR-156: describe the test; registry SEO-tools__test-lab meta). Replace the description text in all 3 places (line 13 `name="description"`, line 27 `og:description`, line 35 `twitter:description`):
- old: `Run a free 0 to 100 adblock test in seconds. Check if your ad blocker stops YouTube video ads, tracking beacons and anti-adblock walls.`
- new: `Run a free 0 to 100 adblock test in seconds. See if your ad blocker stops ad and tracker requests, and if sites can tell it is on.`
Do NOT change `<title>`, `<h1>`, canonical, robots, og:title, og:image, breadcrumb, or schema types.

B. JSON-LD WebApplication `description` (line 39):
- old: `Free 0 to 100 adblock test with 8 checks for ads, trackers and anti-adblock detection. Checks 1 and 7 need Sweepr DeepBlock installed.`
- new: `Free 0 to 100 adblock test with 4 blocking checks for ad and tracker requests and 4 stealth checks for anti-adblock detection. No check looks for Sweepr DeepBlock itself.`

C. Eyebrow (line 179): `Live 8-Point Adblock Test (0 to 100 Score)` -> `8 checks: 4 blocking, 4 stealth`

D. Hero lede (the `<p class="text-gray-600 text-base">` at line 184-186), new inner HTML:
```
8 checks in two parts. Blocking: does your ad blocker stop 4 known ad and tracker servers? Stealth: can this page tell it is there? No check looks for Sweepr DeepBlock itself, so you can test any blocker. For a second opinion, try <a href="https://d3ward.github.io/toolz/adblock.html" class="text-emerald-700 font-semibold hover:underline" rel="noopener" target="_blank">d3ward toolz</a>.
```

E. Score card: replace the whole `<div class="glass-card bg-white p-6 mb-8 ...">` block (lines 190-220) with:
```html
    <div class="glass-card bg-white p-6 mb-8 border border-emerald-200 shadow-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
      <div class="space-y-2">
        <div class="flex flex-wrap items-center gap-2.5">
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-700">Your Adblock Test Score</span>
          <span id="overallStatusBadge" class="px-3 py-1 rounded-full text-xs font-black uppercase bg-slate-100 text-slate-700 border border-slate-200">Not run yet</span>
        </div>
        <div class="text-3xl sm:text-4xl font-black text-gray-900 mt-1" id="scoreHeadline" aria-live="polite">Run the test to see your score</div>
        <p class="text-sm text-gray-600 mt-1" id="scoreSubtext">It takes about 3 seconds.</p>
        <div class="pt-1">
          <button type="button" id="runTestLabBtn" class="btn btn-go min-h-[44px] px-5 py-2.5 text-sm font-bold cursor-pointer">Run the test</button>
        </div>
        <p class="text-xs text-gray-600 max-w-xl leading-relaxed">When you press Run, your browser tries to reach Google AdSense, Google Ad Manager, Comscore and Hotjar, with no cookies. If nothing blocks them, those servers see the request. I count test runs and scores with this site's analytics, without your name or email.</p>
      </div>
      <div class="flex items-center gap-3 sm:gap-4 flex-wrap justify-center">
        <div id="blockingScoreBox" class="text-center px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="text-2xl font-black text-gray-900 tabular-nums" id="blockingScore" aria-label="Not run yet">-</div>
          <div class="text-xs font-bold text-gray-600 uppercase">Blocking</div>
        </div>
        <div id="stealthScoreBox" class="text-center px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="text-2xl font-black text-gray-900 tabular-nums" id="stealthScore" aria-label="Not run yet">-</div>
          <div class="text-xs font-bold text-gray-600 uppercase">Stealth</div>
        </div>
        <div id="passCountBox" class="text-center px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="text-2xl font-black text-gray-900 tabular-nums" id="passCount" aria-label="Not run yet">-</div>
          <div class="text-xs font-bold text-gray-600 uppercase">Checks Passed</div>
        </div>
        <div id="scorePercentBox" class="text-center px-5 py-3 rounded-2xl bg-slate-50 border border-slate-200">
          <div class="text-2xl font-black text-gray-900 tabular-nums" id="scorePercentBadge" aria-label="Not run yet">-</div>
          <div class="text-xs font-bold text-gray-600 uppercase">Test Score</div>
        </div>
      </div>
    </div>
```
(The "Ads & Trackers Stopped" box and `#stealthEventsCount` are deleted.)

F. Bait and dead DOM (lines 222-229). Replace the `#ad-tester` div and DELETE the whole `#movie_player` div:
```html
    <div id="ad-tester" class="adsbox pub_300x250 text-ad ad-banner" aria-hidden="true" style="position:absolute;left:-10000px;top:0;width:300px;height:250px;">&nbsp;</div>
```
Keep `#simulatedAdblockWall` exactly as is.

G. Check grid: replace `<h2 class="sr-only">Live Browser Verification Checks</h2>` and the static `#testGrid` (lines 235-293) with a visible h2, one legend line, and 8 static cards in ONE `#testGrid` (8 direct `div` children; T5-01.2 counts them). Card markup = the current card markup with two changes: the status pill uses `text-xs` (not `text-[10px]`) and classes `bg-slate-100 text-slate-700 border border-slate-200`, text `Not run`; the `<p>` starts with a bold group label. Icon `<path>` per card: card 1 = current card 1 icon, 2 = current 2, 3 = current 5 (lock), 4 = current 6 (video), 5 = current 4 (square), 6 = current 3 (shield), 7 = current 7 (play), 8 = current 8 (ban).
```html
    <h2 class="text-xl sm:text-2xl font-black text-gray-900 tracking-tight mb-2">The 8 checks</h2>
    <p class="text-sm text-gray-600 mb-4">Checks 1 to 4 test blocking. Checks 5 to 8 test stealth.</p>
    <div id="testGrid" class="grid grid-cols-1 md:grid-cols-2 gap-5">
      ... 8 cards ...
    </div>
```
Card names and pre-run text (`<p>` content):
1. `1. Google AdSense ad script` / `<span class="font-bold text-gray-800">Blocking.</span> Your browser tries to load Google's AdSense script. It passes if your blocker stops it.`
2. `2. Google Ad Manager ad script` / `<span ...>Blocking.</span> Your browser tries to load Google's ad server script. It passes if your blocker stops it.`
3. `3. Comscore tracker` / `<span ...>Blocking.</span> Your browser tries to reach a Comscore tracking server. It passes if your blocker stops it.`
4. `4. Hotjar session recorder` / `<span ...>Blocking.</span> Your browser tries to load Hotjar, which records clicks and scrolls. It passes if your blocker stops it.`
5. `5. Bait ad box looks normal to the page` (AT4 final) / `<span ...>Stealth.</span> The page adds a hidden box with ad-like names, as anti-adblock scripts do. It passes if the box still looks normal.`
6. `6. Anti-adblock requests get a normal reply` (AT5 final) / `<span ...>Stealth.</span> Anti-adblock scripts request an ad file and watch for an error. It passes if the page sees no error.`
7. `7. This site's ad-named file runs` / `<span ...>Stealth.</span> Many sites host a small file named like an ad script and check that it ran. It passes if it ran.`
8. `8. "Turn off your ad blocker" wall is hidden` / `<span ...>Stealth.</span> The page adds a hidden copy of a common anti-adblock wall. It passes if your blocker hides it.`
In HTML, write the quotes in card 8 as `&quot;` or keep literal `"` inside element text (fine).

H. Referral section: replace the whole `<section id="viralReferralSection" ...>` (lines 296-344) with:
```html
    <section id="viralReferralSection" class="glass-card mt-10 rounded-3xl p-6 sm:p-8 bg-white border border-emerald-200 shadow-lg">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-7 space-y-3">
          <h2 class="text-2xl sm:text-3xl font-black text-gray-900">
            Share your score. Your friend gets 14 days of Pro, you get 30 more days.
          </h2>
          <p class="text-sm text-gray-600 leading-relaxed">
            Send your link to a friend. When they claim it, they get a <strong>14-day Pro trial</strong>, longer than the usual 7-day trial. You get <strong>30 more Pro days</strong> for each friend who claims, up to <strong>180 bonus days</strong> in total. No email needed.
          </p>
          [keep the existing #referralClaimCard div exactly as it is now]
          <div class="flex flex-wrap gap-3 pt-2">
            <button type="button" id="copyReferralChallengeBtn" class="btn btn-go min-h-[44px] py-3 px-5 rounded-xl font-black text-sm cursor-pointer">Copy link</button>
            <button type="button" id="shareReferralBtn" class="hidden min-h-[44px] py-3 px-5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm border border-gray-200 cursor-pointer transition-colors">Share</button>
          </div>
          <div id="referralStatusHint" class="text-xs font-mono text-emerald-700 pt-1">Your link is made when you press Copy link or Share. No email needed.</div>
        </div>
        <div class="lg:col-span-5">
          [keep the existing #liveShareCardBadgeImg img exactly]
        </div>
      </div>
    </section>
```
Removed: eyebrow (AT11), `#copyEmbedBadgeBtn`, "Start 7-Day Free Trial", "v1.4.1 MV3 Benchmarks", "Compare Pro Plans", "vs uBlock Origin Lite". Nav, sticky bar and footer still give install, pricing and comparison routes.

I. Explainer: replace the `<section class="glass-card mt-8 ...">` with h2 "How the 8 Test Vectors Work &amp; Why 100/100 Differs From Live SSAI Streams" (lines 347-362) with these two sections:
```html
    <section class="glass-card mt-8 rounded-2xl p-6 sm:p-8 bg-white border border-gray-200 shadow-sm space-y-4">
      <h2 class="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">How the 8 checks work</h2>
      <p class="text-sm text-gray-600 leading-relaxed">
        Checks 1 to 4 test blocking. Your browser tries to reach 4 well-known ad and tracker servers, and each check passes if the request is stopped. Checks 5 to 8 test stealth. The page uses the same tricks as anti-adblock scripts, and each check passes if it cannot tell a blocker is on. Stealth only counts once at least one request is blocked. Your test score is the checks passed out of 8, shown out of 100. No check looks for Sweepr DeepBlock itself.
      </p>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-700">
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <h3 class="font-extrabold text-gray-900 text-base">What this test cannot check</h3>
          <p class="leading-relaxed">Twitch and Prime Video stitch ads into the video stream, so no browser test, this one included, can check them. This test does not check YouTube ads or cookie banners either.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <h3 class="font-extrabold text-gray-900 text-base">If a check fails</h3>
          <p class="leading-relaxed">Keep only one ad blocker on at a time. Make sure your blocker is not paused on this site (in Sweepr DeepBlock, press <code class="font-mono bg-white px-1 rounded border border-gray-200">Alt+Shift+S</code>). If a check timed out, run the test again. Read my <a href="/guides/how-to-bypass-anti-adblock-inspect-element-blockers" class="text-emerald-700 font-semibold hover:underline">Anti-Adblock Guide</a> or visit <a href="/support" class="text-emerald-700 font-semibold hover:underline">Support</a>.</p>
        </div>
      </div>
    </section>

    <section class="glass-card mt-8 rounded-2xl p-6 sm:p-8 bg-white border border-gray-200 shadow-sm space-y-3">
      <h2 class="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">How other blockers score</h2>
      <p class="text-sm text-gray-600 leading-relaxed">
        I have not published scores for other blockers yet. I will test uBlock Origin Lite, AdGuard, AdBlock Plus and Sweepr DeepBlock on the same Chrome version on the same day, each on default settings, and post the table here with dated screenshots. Until then, run the test with the blocker you use, and try <a href="https://d3ward.github.io/toolz/adblock.html" class="text-emerald-700 font-semibold hover:underline" rel="noopener" target="_blank">d3ward toolz</a> for a second opinion.
      </p>
    </section>
```
(Alt+Shift+S is real: extension/manifest.json `toggle-site-protection`. The walkthrough-video link is dropped: that held page describes the old checks.)

J. Script: replace the entire inline `<script>` at the end of body (lines 403-836, from `let stealthInterceptions = 0;` to the `DOMContentLoaded` listener) with the script below. `runAllFieldTests` must stay a global function declaration.
```html
  <script>
    const PROBE_TIMEOUT_MS = 3000;
    const BAIT_WAIT_MS = 1000;
    const BLOCKING_PROBES = [
      { id: 1, name: '1. Google AdSense ad script', url: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js' },
      { id: 2, name: '2. Google Ad Manager ad script', url: 'https://securepubads.g.doubleclick.net/tag/js/gpt.js' },
      { id: 3, name: '3. Comscore tracker', url: 'https://sb.scorecardresearch.com/beacon.js' },
      { id: 4, name: '4. Hotjar session recorder', url: 'https://static.hotjar.com/c/hotjar-0.js' }
    ];
    const STEALTH_NAMES = {
      5: '5. Bait ad box looks normal to the page',
      6: '6. Anti-adblock requests get a normal reply',
      7: "7. This site's ad-named file runs",
      8: '8. "Turn off your ad blocker" wall is hidden'
    };
    const TEST_ICON_PATHS = { /* copy the 8 existing entries of the old TEST_ICON_PATHS object unchanged, keyed 1..8 */ };
    const ICON_FOR_CHECK = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 4, 6: 3, 7: 7, 8: 8 };
    const getTestIconSvg = (id) => `<svg class="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">${TEST_ICON_PATHS[ICON_FOR_CHECK[id]] || ''}</svg>`;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    let lastResult = null;
    let runInFlight = null;

    // Blocking probe. 'reached': the request went out (opaque reply). 'blocked': the request failed.
    // 'blocked_hidden': a reply no real cross-site no-cors request can give, so a blocker answered with a stand-in.
    const probeRequest = (url) => new Promise((resolve) => {
      let settled = false;
      let timer = null;
      const finish = (state) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(state);
      };
      timer = setTimeout(() => finish('timeout'), PROBE_TIMEOUT_MS);
      try {
        fetch(url, { mode: 'no-cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' })
          .then((resp) => finish(resp && resp.type === 'opaque' ? 'reached' : 'blocked_hidden'))
          .catch(() => finish('blocked'));
      } catch (e) {
        finish('blocked');
      }
    });

    const checkBaitBox = async () => {
      await wait(BAIT_WAIT_MS);
      const bait = document.getElementById('ad-tester');
      if (!bait || !document.body.contains(bait)) return 'fail';
      const cs = window.getComputedStyle(bait);
      const hidden = bait.offsetHeight === 0 || bait.offsetWidth === 0 || bait.offsetParent === null || cs.display === 'none' || cs.visibility === 'hidden';
      return hidden ? 'fail' : 'pass';
    };

    const checkOwnAdFile = () => new Promise((resolve) => {
      window.__testLabUnblockedProbe = false;
      const s = document.createElement('script');
      let settled = false;
      let timer = null;
      const finish = (state) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try { s.remove(); } catch (e) {}
        resolve(state);
      };
      timer = setTimeout(() => finish('timeout'), PROBE_TIMEOUT_MS);
      s.onload = () => finish(window.__testLabUnblockedProbe === true ? 'pass' : 'fail');
      s.onerror = () => finish('fail');
      s.src = '/api/test-lab/probe/adsbygoogle.js?run=' + Date.now();
      document.head.appendChild(s);
    });

    const checkWall = async () => {
      await wait(BAIT_WAIT_MS);
      const wallEl = document.getElementById('simulatedAdblockWall');
      return !wallEl || getComputedStyle(wallEl).display === 'none' ? 'pass' : 'fail';
    };

    const BLOCKING_DETAIL = {
      reached: 'Not blocked. Your browser reached this server.',
      blocked: 'Blocked. The request did not get through.',
      blocked_hidden: 'Blocked. Your blocker stopped the request and gave the page a stand-in reply.',
      timeout: 'No answer within 3 seconds, so this check could not finish. Run the test again.',
      error: 'This check could not run on this page. Please tell me at support@sweeprdeepblock.com.'
    };
    const STEALTH_DETAIL = {
      5: { pass: 'Not detected. The bait box still looks normal to the page.', fail: 'Detected. Your blocker hid the bait box, and a site can check for that.' },
      7: { pass: "Not detected. This site's ad-named file ran.", fail: "Detected. This site's ad-named file did not run, so a site would know a blocker is on.", timeout: 'No answer within 3 seconds, so this check could not finish. Run the test again.' },
      8: { pass: 'Hidden. Your blocker removed the anti-adblock wall.', fail: 'Not hidden. Your blocker left the anti-adblock wall in place.' }
    };
    const NOT_SCORED_DETAIL = 'Not scored. Nothing was blocked, so there was nothing to hide.';

    const pillFor = (r) => {
      if (r.state === 'pass') return { text: r.group === 'blocking' ? 'Blocked' : r.id === 8 ? 'Hidden' : 'Not detected', cls: 'bg-emerald-100 text-emerald-800 border border-emerald-300' };
      if (r.state === 'fail') return { text: r.group === 'blocking' ? 'Not blocked' : r.id === 8 ? 'Not hidden' : 'Detected', cls: 'bg-rose-100 text-rose-800 border border-rose-300' };
      if (r.state === 'timeout') return { text: 'Timed out', cls: 'bg-amber-100 text-amber-800 border border-amber-300' };
      if (r.state === 'not_scored') return { text: 'Not scored', cls: 'bg-slate-100 text-slate-700 border border-slate-200' };
      return { text: 'Could not run', cls: 'bg-slate-100 text-slate-700 border border-slate-200' };
    };

    async function runAllFieldTests() {
      if (runInFlight) return runInFlight;
      runInFlight = (async () => {
        const runBtn = document.getElementById('runTestLabBtn');
        const badge = document.getElementById('overallStatusBadge');
        const headlineEl = document.getElementById('scoreHeadline');
        const subtextEl = document.getElementById('scoreSubtext');
        if (runBtn) { runBtn.disabled = true; runBtn.textContent = 'Running...'; }
        if (badge) {
          badge.textContent = 'Running...';
          badge.className = 'px-3 py-1 rounded-full text-xs font-black uppercase bg-amber-100 text-amber-800 border border-amber-300';
        }
        if (headlineEl) headlineEl.textContent = 'Checking your browser...';
        if (subtextEl) subtextEl.textContent = 'This takes about 3 seconds.';

        const cspBlockedHosts = new Set();
        const onCsp = (e) => { try { cspBlockedHosts.add(new URL(e.blockedURI).host); } catch (err) {} };
        document.addEventListener('securitypolicyviolation', onCsp);
        let rawBlocking, baitState, ownFileState, wallState;
        try {
          [rawBlocking, baitState, ownFileState, wallState] = await Promise.all([
            Promise.all(BLOCKING_PROBES.map((p) => probeRequest(p.url))),
            checkBaitBox(),
            checkOwnAdFile(),
            checkWall()
          ]);
          await wait(50); // let any CSP report arrive before scoring
        } finally {
          document.removeEventListener('securitypolicyviolation', onCsp);
        }
        const blockingRaw = rawBlocking.map((s, i) => (s === 'blocked' && cspBlockedHosts.has(new URL(BLOCKING_PROBES[i].url).host) ? 'error' : s));

        const results = BLOCKING_PROBES.map((p, i) => {
          const raw = blockingRaw[i];
          const state = raw === 'blocked' || raw === 'blocked_hidden' ? 'pass' : raw === 'reached' ? 'fail' : raw;
          return { id: p.id, group: 'blocking', name: p.name, state, detail: BLOCKING_DETAIL[raw] };
        });
        const blockingPassed = results.filter((r) => r.state === 'pass').length;
        const stealthScored = blockingPassed > 0;

        const req = blockingRaw[0];
        const stealthRaw = [
          { id: 5, state: baitState, detail: STEALTH_DETAIL[5][baitState] },
          {
            id: 6,
            state: req === 'blocked' ? 'fail' : req === 'blocked_hidden' || req === 'reached' ? 'pass' : req,
            detail: req === 'blocked' ? 'Detected. The page saw its ad request fail.'
              : req === 'blocked_hidden' ? 'Not detected. The page got a normal-looking reply to its ad request.'
              : req === 'reached' ? 'Not detected. Check 1 was not blocked, so there was no failed request to see.'
              : BLOCKING_DETAIL[req]
          },
          { id: 7, state: ownFileState, detail: STEALTH_DETAIL[7][ownFileState] },
          { id: 8, state: wallState, detail: STEALTH_DETAIL[8][wallState] }
        ];
        stealthRaw.forEach((r) => {
          results.push(stealthScored
            ? { id: r.id, group: 'stealth', name: STEALTH_NAMES[r.id], state: r.state, detail: r.detail }
            : { id: r.id, group: 'stealth', name: STEALTH_NAMES[r.id], state: 'not_scored', detail: NOT_SCORED_DETAIL });
        });
        const stealthPassed = stealthScored ? results.filter((r) => r.group === 'stealth' && r.state === 'pass').length : 0;
        const passedTotal = blockingPassed + stealthPassed;
        const pctScore = Math.round((passedTotal / 8) * 100);
        const anyTimedOut = results.some((r) => r.state === 'timeout' || r.state === 'error');
        lastResult = { passedTotal, pctScore, blockingPassed, stealthPassed, stealthScored };

        const setBox = (valueId, boxId, text, good) => {
          const el = document.getElementById(valueId);
          if (el) {
            el.textContent = text;
            el.removeAttribute('aria-label');
            el.className = `text-2xl font-black tabular-nums ${good ? 'text-emerald-700' : 'text-amber-800'}`;
          }
          const box = document.getElementById(boxId);
          if (box) box.className = `text-center px-5 py-3 rounded-2xl border ${good ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'}`;
        };
        setBox('blockingScore', 'blockingScoreBox', `${blockingPassed} / 4`, blockingPassed === 4);
        setBox('stealthScore', 'stealthScoreBox', stealthScored ? `${stealthPassed} / 4` : 'Not scored', stealthScored && stealthPassed === 4);
        setBox('passCount', 'passCountBox', `${passedTotal} / 8`, passedTotal === 8);
        setBox('scorePercentBadge', 'scorePercentBox', `${pctScore} / 100`, passedTotal === 8);

        if (badge) {
          badge.textContent = `${passedTotal} of 8 checks passed`;
          badge.className = `px-3 py-1 rounded-full text-xs font-black uppercase ${passedTotal === 8 ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'}`;
        }
        if (passedTotal === 8) {
          headlineEl.textContent = 'All 8 checks passed. Your blocker stopped every test request, and this page could not detect it.';
          subtextEl.textContent = 'Blocking: 4 of 4. Stealth: 4 of 4.';
        } else if (blockingPassed === 0) {
          headlineEl.textContent = anyTimedOut ? '0 of 8 checks passed. Some checks did not finish.' : '0 of 8 checks passed. Nothing was blocked.';
          subtextEl.textContent = anyTimedOut
            ? 'Run the test again. If it keeps timing out, check your connection.'
            : 'Your browser reached all 4 ad and tracker servers. If you use an ad blocker, check it is on for this site.';
        } else {
          headlineEl.textContent = `${passedTotal} of 8 checks passed`;
          subtextEl.textContent = `Blocking: ${blockingPassed} of 4. Stealth: ${stealthPassed} of 4.${anyTimedOut ? ' Some checks did not finish, so run the test again.' : ' Running two blockers at once can change the result.'}`;
        }

        if (typeof window.sweeprTrackEvent === 'function') {
          window.sweeprTrackEvent('test_lab_benchmark_completed', {
            passed_count: passedTotal,
            total_checks: 8,
            score: `${passedTotal}/8`,
            extension_active: document.documentElement.dataset.sweeprExtensionActive === '1',
            blocking_score: `${blockingPassed}/4`,
            stealth_score: stealthScored ? `${stealthPassed}/4` : 'not_scored'
          });
        }

        const grid = document.getElementById('testGrid');
        grid.innerHTML = results.map((r) => {
          const pill = pillFor(r);
          const border = r.state === 'pass' ? 'border-emerald-200' : r.state === 'fail' ? 'border-rose-300' : 'border-gray-200';
          const label = r.group === 'blocking' ? 'Blocking.' : 'Stealth.';
          return `
        <div class="glass-card p-5 border ${border} flex flex-col justify-between gap-3">
          <div class="flex items-start justify-between gap-3">
            <h3 class="font-extrabold text-gray-900 text-base inline-flex items-center gap-2">${getTestIconSvg(r.id)}<span>${r.name}</span></h3>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-black uppercase shrink-0 ${pill.cls}">${pill.text}</span>
          </div>
          <p class="text-sm text-gray-600 leading-relaxed bg-white/80 p-3.5 rounded-xl border border-gray-100"><span class="font-bold text-gray-800">${label}</span> ${r.detail}</p>
        </div>`;
        }).join('');

        const badgeImg = document.getElementById('liveShareCardBadgeImg');
        if (badgeImg) badgeImg.src = `/api/test-lab/share-card.svg?score=${pctScore}&blocked=${passedTotal}`;
        if (runBtn) { runBtn.disabled = false; runBtn.textContent = 'Run the test again'; }
        return lastResult;
      })().finally(() => { runInFlight = null; });
      return runInFlight;
    }

    // Referral link: the code is made only when the visitor presses Copy link or Share (TR-154).
    function initReferral() {
      try {
        [move here, unchanged, from the old script: getDeviceSeed, refCodePromise/ensureRefCode, hintEl, copyTextFrom]
        const scoreForEvent = () => (lastResult ? lastResult.pctScore : null);
        const linkFor = (refCode) => (refCode ? `${window.location.origin}/test-lab?ref=${encodeURIComponent(refCode)}` : `${window.location.origin}/test-lab`);
        const hintFor = (refCode, url) => (refCode ? `Your link: ${url}` : `Your link: ${url} (I could not make a referral code just now, so this link has no reward.)`);

        [copy button: keep the old copyBtn.onclick body, with these edits:
          - urlPromise = codePromise.then(linkFor)
          - hint text = hintFor(refCode, challengeUrl)
          - event: window.sweeprTrackEvent('test_lab_referral_shared', { code: refCode, score: scoreForEvent() })]

        const shareBtn = document.getElementById('shareReferralBtn');
        if (shareBtn && typeof navigator.share === 'function') {
          shareBtn.classList.remove('hidden');
          shareBtn.onclick = async () => {
            const refCode = await ensureRefCode();
            const url = linkFor(refCode);
            const text = lastResult
              ? `My adblock test: ${lastResult.passedTotal} of 8 checks passed. Try it on your browser:`
              : 'Try this free adblock test on your browser:';
            try {
              await navigator.share({ title: 'Free adblock test', text, url });
              shareBtn.textContent = 'Share';
              if (hintEl) hintEl.textContent = hintFor(refCode, url);
              if (typeof window.sweeprTrackEvent === 'function') {
                window.sweeprTrackEvent('test_lab_referral_shared', { code: refCode, score: scoreForEvent() });
              }
            } catch (err) {
              // Some browsers drop the tap after the link is made. The code is saved now, so a second tap shares at once.
              if (err && err.name === 'NotAllowedError') shareBtn.textContent = 'Tap Share again';
            }
          };
        }

        [claim card: keep the old ?ref= claim block unchanged, except the loading text
          'Minting 14-Day Trial Key...' -> 'Getting your 14-day key...' (AT13)]
      } catch (e) {}
    }

    window.addEventListener('DOMContentLoaded', () => {
      const runBtn = document.getElementById('runTestLabBtn');
      if (runBtn) runBtn.addEventListener('click', () => { runAllFieldTests(); });
      initReferral();
    });
  </script>
```
Deleted with the old script: the `sweepr-deepstealth` postMessage counter, the `copyEmbedBadgeBtn` handler (`test_lab_embed_badge_copied` stops firing because its button is cut by this action), the auto-run `setTimeout(runAllFieldTests, 150)`.

### 3.2 `server.js`

a. Add near `MAX_REFERRAL_BONUS_DAYS` (line ~837):
```js
// Test Lab blocking checks (P1-24): /tools/test-lab fetches these ad and tracker servers
// (no-cors, no cookies) to see if the visitor's blocker stops them. Only that page allows them.
const TEST_LAB_PROBE_ORIGINS = [
  'https://pagead2.googlesyndication.com',
  'https://securepubads.g.doubleclick.net',
  'https://sb.scorecardresearch.com',
  'https://static.hotjar.com'
];
```
b. In the static HTML serve path, right after the `const headers = { ... };` object that contains `'Content-Security-Policy': isHtml ? "default-src 'self'; ... connect-src 'self' https://api.stripe.com ..."` (line ~2861-2876), add:
```js
    if (isHtml && !isSensitiveAuthOrCheckout && selfPath === '/tools/test-lab') {
      headers['Content-Security-Policy'] = headers['Content-Security-Policy'].replace(
        "connect-src 'self'",
        `connect-src 'self' ${TEST_LAB_PROBE_ORIGINS.join(' ')}`
      );
    }
```
(`selfPath` is declared at line ~2775 and set to `/tools/test-lab` at ~2792 for this file; confirm with a curl header check. No other page's CSP changes.)

c. Share card subtitle (line ~4523):
- old: `` `Test score ${score}/100. Checks 1 and 7 need Sweepr DeepBlock.` ``
- new: `` `Test score ${score}/100. 4 blocking and 4 stealth checks.` ``
Keep the default card (`5 ACTIVE`, `Free adblock test: 8 checks`) and the `score`/`blocked`/`ref`/`ram` params unchanged (tier1/2/3 tests assert them).

d. Leave `/api/test-lab/probe/*` endpoints, `/test-lab/results/<slug>`, `testLabChecksCount: 8`, and the `testLabScore: '8/8'` export values unchanged (exports: TR-5 + no measured new score yet, owner step).

### 3.3 Next Steps cards (44 files): the disclosure becomes false

Search (exact): `<p class="text-gray-600 m-0 leading-relaxed">Checks 1 and 7 need Sweepr DeepBlock installed. For a neutral test, try d3ward toolz.</p>`
Replace: `<p class="text-gray-600 m-0 leading-relaxed">4 blocking and 4 stealth checks. None look for Sweepr DeepBlock itself. For a second opinion, try d3ward toolz.</p>`
Files (44; none is a protected winner; brave-macos, thorium, 1337x, investing are NOT in the list):
website/guides/: how-to-automatically-reject-cookie-banners-uk, how-to-block-reddit-sponsored-promoted-posts-in-feed, how-to-block-sponsored-ads-on-google-search-2026, how-to-block-sponsored-ads-on-yahoo-finance, how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter, how-to-block-tab-freeze-crypto-miner-scripts, how-to-block-twitch-midroll-commercials-without-black-screen, how-to-block-youtube-ads-chrome-manifest-v3-2026, how-to-bypass-anti-adblock-inspect-element-blockers, how-to-fix-high-cpu-usage-from-youtube-anti-adblock, how-to-fix-high-ram-usage-on-vivaldi-browser, how-to-reduce-browser-ram-speed-up-slow-tabs, how-to-stop-facebook-meta-pixel-tracking, how-to-stop-fake-robot-captcha-verification-popups, how-to-stop-malvertising-popunders-and-redirects, how-to-stop-temu-shein-scam-popups-and-tracking, index, strip-utm-fbclid-gclid-tracking-links (18)
website/setup/: arc-browser-windows-mac, brave-browser-deepstealth, chromium-linux-ubuntu, floorp-browser-firefox-fork, google-chrome-manifest-v3, index, kiwi-browser-android, librewolf-hardened-firefox, microsoft-edge-windows-11, mozilla-firefox-desktop-android, opera-gx-gaming-browser, orion-browser-macos-ios, ungoogled-chromium-mv3, vivaldi-power-user-browser, waterfox-privacy-browser, zen-browser-privacy-tabs (16)
website/solutions/crunchyroll-anime-streams-block-video-ads (1)
website/vs/: adblock-plus, adguard-extension, brave-shields, ghostery-privacy-ad-blocker, index, pie-adblock, total-adblock, ublock-origin-lite, windscribe-robert-adblock (9)
Use a scripted exact-string replace (e.g. a node one-liner over `grep -rl` output), then confirm 44 changed and 0 left.

### 3.4 `website/tools/index.html` hub card (line ~186, claims checks that do not exist: "cryptominer hosts")
- old: `Test your active browser extension against real network ad/tracker requests, cryptominer hosts, and cosmetic DOM bait elements in seconds.`
- new: `See if your ad blocker stops 4 known ad and tracker servers, and if a page can tell it is on. Takes about 3 seconds.`

## 4. Guardrails to honour (quoted) and what NOT to change

- TR-153: "Only with the Test Lab check split; keep event name and existing params, add blocking_score and stealth_score." -> `test_lab_benchmark_completed` keeps `passed_count`, `total_checks`, `score`, `extension_active`; adds `blocking_score`, `stealth_score`. (`extension_active` is analytics only; it is never used for scoring.)
- TR-154: "Create the code on share click; if /api/referral/create fails, still fire test_lab_referral_shared and share a /test-lab link without ?ref= rather than block. Keep the event name." -> both Copy link and Share follow this.
- TR-155: "Disclose 180-day cap and 14-day referral trial" (copy only; ?ref= mechanics unchanged).
- TR-156: "Keep 'Free Adblock Test' and 'Tracker' in the h1; remove 'cookie banners' ... until a cookie check exists." -> h1 and title untouched; meta only re-describes the test.
- TR-141/TR-142: keep `/test-lab?ref=` links and the `ref` param name; `/test-lab/results/*` untouched.
- Rule 5: keep `?install=`, `?ref=`; `test_lab_referral_shared` params unchanged (`code`, `score`).
- Do NOT change: `<title>`, `<h1>`, canonical, robots, hreflang, schema types, og:image, sitemap.xml, IndexNow, nav/footer, any protected winner (brave-macos, thorium, 1337x, fandom, geeksforgeeks, investing), held routes (incl. `/videos/test-lab-8-of-8-walkthrough`), `extension/` code, data/*.json, `/api/benchmarks.json`, `/benchmarks.csv`, `website/geo-benchmark-feed.json`.
- House style: no em-dashes, UK English, no hype; brand "Sweepr DeepBlock".

## 5. Tests

1. Syntax: `node --check server.js`; extract the new inline script and check it: `node -e "const h=require('fs').readFileSync('website/tools/test-lab.html','utf8');const m=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop()[1];require('fs').writeFileSync('/tmp/p124-tl.js',m)" && node --check /tmp/p124-tl.js`
2. `node scripts/technical-seo-audit.mjs` (it requires `test_lab_benchmark_completed` and `/metrics/js?id=G-01MNBQSL9K` in test-lab.html).
3. `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`
4. `node scripts/schema-pricing-parity-audit.mjs`
5. `node --test tests/extension-fixes.test.mjs tests/security-20-pentest.test.mjs tests/trial-and-cmp.test.mjs` (ignore E20 / Safari packaging).
6. `node tests/e2e-seo-master/run-all.mjs --tier=1,2,3,4` (server change; T1-05, T2-13, T3-07 share-card asserts).
7. If headless Chrome works here (`/usr/bin/google-chrome` exists): `node --test --test-name-pattern="T5-01" tests/e2e-tier5-adversarial.test.mjs` (asserts 0 load errors on /test-lab, then after `runAllFieldTests()`: 0 CSP violations, 8 cards, `n / 8`, `n / 100`). Report if it cannot run.
8. Targeted greps (all must hold):
   - `grep -rl "hecks 1 and 7" website server.js` -> 0 files.
   - `grep -c "sweeprExtensionActive" website/tools/test-lab.html` -> 1 (event param only).
   - test-lab.html contains `blocking_score`, `stealth_score`, `test_lab_benchmark_completed`, `test_lab_referral_shared`, `180 bonus days`, `14-day Pro trial`, `PROBE_TIMEOUT_MS = 3000`; does not contain `movie_player`, `copyEmbedBadgeBtn`, `stealthEventsCount`, `Minting`, `MV3 Challenge`, `deepstealth ok`, `fuckAdBlock`, `google.ima`, `googletag`, `setTimeout(runAllFieldTests`.
   - `grep -c "4 blocking and 4 stealth checks. None look for Sweepr DeepBlock itself." -r website | grep -v ":0" | wc -l` -> 44.
   - No em-dash (U+2014) in changed lines: `git -C /home/claude/wt/L4 diff -U0 | grep '^+' | grep -c $'—'` -> 0.
9. CSP check: start the lane server on a spare port (e.g. `PORT=3471 node server.js`) and `curl -sI http://localhost:3471/tools/test-lab | grep -i content-security` shows the 4 probe origins in connect-src; `curl -sI http://localhost:3471/pricing` does not. Stop the server afterwards.
10. FKGL: `computeFkglFromHtml` (tests/e2e-seo-master/lib/master-harness.mjs) on test-lab.html; report before/after (aim <= 8).
11. Discard side effects before handing over: `git -C /home/claude/wt/L4 checkout -- data/` and `rm -rf /home/claude/wt/L4/extension/_metadata`. Never use `git stash`.

## 6. Owner steps (action ends "blocked" until done)

1. Real comparison table (the action's "publish a dated table of 4 blockers"): on one machine, same day, same Chrome version, a fresh Chrome profile per blocker on default settings: uBlock Origin Lite, AdGuard, AdBlock Plus, Sweepr DeepBlock (Pro trial active), plus one profile with no blocker as a baseline. On each, open /tools/test-lab, press Run, screenshot the score card and all 8 cards, note Chrome version and date. Then a follow-up fills the "How other blockers score" section with the table and screenshots, and updates `testLabScore` in `/api/benchmarks.json`, `/benchmarks.csv` (`test_lab_score` row) and `website/geo-benchmark-feed.json` to Sweepr DeepBlock's measured result (TR-5: headers unchanged).
2. After deploy, purge the Cloudflare cache for `/tools/test-lab` (HTML is edge-cached with its CSP header; a stale header makes checks 1 to 4 show "Could not run").
3. Add a GA4 annotation on ship day: `test_lab_benchmark_completed` now fires only when a visitor presses Run (counts will drop), with new `blocking_score` / `stealth_score`; `test_lab_embed_badge_copied` stops (badge button cut).
4. Optional: mention in the privacy policy that /tools/test-lab contacts 4 ad and tracker servers only when you press Run.

## 7. Pages likely to change grade (conservative)

- `tools__test-lab` (F): the F came from "a self-certifying test presented as a neutral benchmark". After this, no scored check needs Sweepr DeepBlock, timeouts are fair, the referral cap is disclosed and the card has 2 actions. Still open: no published multi-blocker results, no cookie check, score shown in several boxes, Fogg/low-score CTA, og:image, mobile tap sizes elsewhere. Likely F -> D, only if the reviewer confirms nothing self-certifying remains. Resolved labels: Cognitive Bias; Error Prevention; Choice Overload; Focus on User Outcomes, Not Features; Provide Helpful Microcopy at Friction Points; Keep Voice Consistent; referral 14-day/180-day disclosure; Onboarding timeout copy; deleteList items (movie_player, eyebrow, off-task buttons, Ads & Trackers Stopped counter); AT4, AT5, AT10, AT11, AT13, AT14.
- The 44 card pages, `tools`, `vs`: copy accuracy only; no letter change.
