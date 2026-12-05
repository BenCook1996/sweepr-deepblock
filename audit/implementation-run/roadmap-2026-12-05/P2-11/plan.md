# P2-11 plan: Uninstall and welcome survey copy that matches what is recorded

LANE: /home/claude/wt/L2 (clean at 85857f7). Targets: `website/uninstall.html`, `website/welcome.html`. No other files change.

## Goal and findings closed

- `uninstall` (grade D)
  - UX law **Hick's Law** (Needs Work): "Four reasons force mis-categorisation; no 'Other'." Fix with the critic-approved AT4 list plus the action's "Too many prompts".
  - Content **Keep Voice Consistent, Adapt Tone to Context** (Needs Work): "'Sorry to See You Go' is a stock exit phrase." Fix with AT1 final. AT2 final intro says what the reason is used for.
  - UX law **Peak-End Rule** (Needs Work), part only: "big green 'Reinstall Sweepr DeepBlock'". Make Reinstall an outline button. The SEO footer stays (out of scope), so this issue is only part fixed.
- `welcome` (grade D)
  - Content **Write Conversationally** (Needs Work): survey "says the reply 'goes straight to me' (welcome.html:173) while welcome.html:193 only calls sweeprTrackEvent." Fix with the AT8 and AT9 finals.
  - Responsive **mobile**: "Horizontal overflow of 20px; CTA row ... clipped (DIV.flex.flex-wrap, A.btn)". Fix with `min-w-0 max-w-full` on the row and wrapping buttons.

### Deviation from the action text (on purpose, with reasons)
The action's fix says: "welcome.html survey: 'Your answer is saved anonymously to help me fix setup.'" **Do not use the word "anonymously".** It would be false:
- `nav.js:19-48` `sweeprTrackEvent` sends `clientId`, full `url`, `title` and `referrer`.
- `server.js` `/api/analytics/event` (around line 9137) forwards `cid`, `dl` and `_uip` (the client IP) to `region1.google-analytics.com/g/collect`. It also sends the event to the CRM.
- The Editorial Critic rejected this word in round 1 ("R1 caught a false 'anonymous' claim; R2 approved naming Google Analytics", pages/welcome.json AT8).

TR-160's other option (POST to /api/support with category 'welcome_survey') is not workable without server changes. `/api/support` returns 400 without a valid email (`email_subject_and_message_required`), and the survey collects no email. So the plan follows the binding core of TR-160, "the copy must match what ships". It uses the critic-approved AT8 final, which names Google Analytics. Hard rule 1 (never fabricate) and rule 4 (prefer critic finals) also point this way.

## Exact changes

### 1. `website/uninstall.html`

1a. h1 (AT1 final). Find:
```
<h1 class="text-3xl sm:text-4xl font-black text-gray-900">Sorry to See You Go</h1>
```
Replace the text only:
```
<h1 class="text-3xl sm:text-4xl font-black text-gray-900">Sweepr DeepBlock is removed</h1>
```
Leave `<title>`, the meta description and og tags unchanged (noindex page, not a protected winner, out of scope).

1b. Intro (AT2 final). Find:
```
<p class="text-gray-600 leading-relaxed">I am Benjamin Cook, the sole developer of Sweepr DeepBlock. If something broke or looked wrong, tell me below so I can fix it.</p>
```
Replace with:
```
<p class="text-gray-600 leading-relaxed">I'm Benjamin Cook, and I build Sweepr DeepBlock on my own. Pick the reason you removed it. I use the totals to decide what to fix first.</p>
```

1c. Reason list (AT4 final plus the action's "Too many prompts"). Replace the 4 `<label ...><input type="radio" name="reason" ...>` lines inside `<div class="space-y-2 text-base">` with these 9. Keep the label class exactly as now. **Keep the 4 existing `value`s unchanged** (TR-157 and churn history). Keep the order: existing buckets first, "Something else" last.
```
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="ads_missed"><span>Ads still showed</span></label>
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="site_broken"><span>A site broke</span></label>
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="trial_ended"><span>My trial ended</span></label>
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="too_expensive"><span>Too expensive</span></label>
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="too_many_prompts"><span>Too many prompts</span></label>
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="privacy_concern"><span>Worried about permissions or privacy</span></label>
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="switched_blocker"><span>Switched to another blocker</span></label>
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="tabs_slept"><span>Tabs slept too soon</span></label>
<label class="flex items-center gap-2.5 p-3 rounded-xl border border-gray-200 cursor-pointer min-h-[48px]"><input type="radio" name="reason" value="other"><span>Something else</span></label>
```

1d. Bucket mapping (TR-157: "map new reason values to existing buckets in reports"). In the inline `<script>`, just after `var reason = r ? r.value : 'unspecified';`, add:
```
        // TR-157: new reasons roll up to the original churn buckets so reports stay comparable.
        var REASON_BUCKET = {
          ads_missed: 'ads_missed',
          site_broken: 'site_broken',
          trial_ended: 'trial_ended',
          tabs_slept: 'tabs_slept',
          too_expensive: 'trial_ended',
          too_many_prompts: 'unspecified',
          privacy_concern: 'unspecified',
          switched_blocker: 'unspecified',
          other: 'unspecified'
        };
        var reasonBucket = REASON_BUCKET[reason] || 'unspecified';
```
Change the event call to:
```
window.sweeprTrackEvent('extension_uninstalled_feedback', { reason: reason, reason_bucket: reasonBucket });
```
Keep the event name and the `reason` param exactly. Do **not** add back `site` or any free text. Leave the `/api/support` POST body unchanged (`category: 'uninstall'`, `Reason: ' + reason`). The P1-21 test covers that path.

1e. Reinstall as an outline button. In the "Common Quick Fixes" card, find:
```
<a href="/download" class="btn btn-go text-sm font-bold px-5">Reinstall Sweepr DeepBlock</a>
```
Replace with (same href and label; this outline style already exists on welcome.html):
```
<a href="/download" class="btn min-h-[48px] bg-white border border-emerald-300 text-emerald-900 text-sm font-bold px-5 no-underline">Reinstall Sweepr DeepBlock</a>
```
Leave the "Contact Support" button, the billing warning, "Send reason" / "Cancel my renewal", the ack text, the email field and the quick-fix list unchanged. (The AT6 Mac-shortcut rewording and removing the duplicate portal/support links are out of scope.)

### 2. `website/welcome.html`

2a. Survey intro (AT8 final). Find:
```
<p class="text-base text-gray-700 m-0 max-w-prose">Your one-click reply goes straight to me (Benjamin Cook) so I can fix setup friction.</p>
```
Replace the text only:
```
<p class="text-base text-gray-700 m-0 max-w-prose">Your answer goes to my Google Analytics. I read the totals to decide what to fix first.</p>
```

2b. Survey ack (AT9 final). Find `Thank you. Your answer was saved.` inside `#welcomeFeedbackAck` and replace it with:
```
Thanks. That helps me fix the right thing first.
```

2c. Keep `window.sweeprTrackEvent('welcome_friction_survey', { reason: picked.value });` exactly as it is (TR-160). Keep the four radio values. Leave the h2 and the "Send Answer" button unchanged.

2d. Fix the 390px overflow. Find:
```
      <div class="flex flex-wrap gap-3">
        <a href="/tools/test-lab" class="btn btn-go text-sm font-bold px-5">Run Test Lab &rarr;</a>
        <a href="/pricing" class="btn bg-white border border-gray-300 text-gray-800 text-sm font-bold px-5">See Pricing</a>
        <a href="https://www.google.com/preferences/source?q=sweeprdeepblock.com" target="_blank" rel="noopener" class="btn min-h-[48px] bg-white border border-emerald-300 text-emerald-900 text-sm font-bold px-5 no-underline">Add Sweepr DeepBlock as Google Preferred Source</a>
      </div>
```
(It is the row inside the emerald "Have a Pro key already?" box. Do not touch the footer `flex flex-wrap` div.) Replace it with:
```
      <div class="flex flex-wrap gap-3 min-w-0 max-w-full">
        <a href="/tools/test-lab" class="btn btn-go text-sm font-bold px-5 max-w-full text-center" style="white-space:normal">Run Test Lab &rarr;</a>
        <a href="/pricing" class="btn bg-white border border-gray-300 text-gray-800 text-sm font-bold px-5 max-w-full text-center" style="white-space:normal">See Pricing</a>
        <a href="https://www.google.com/preferences/source?q=sweeprdeepblock.com" target="_blank" rel="noopener" class="btn min-h-[48px] bg-white border border-emerald-300 text-emerald-900 text-sm font-bold px-5 no-underline max-w-full text-center" style="white-space:normal">Add Sweepr DeepBlock as Google Preferred Source</a>
      </div>
```
Why: `.btn` in style.css sets `white-space: nowrap`. The parent box is `flex-col items-center`, so the row grows to max-content. `min-w-0`, `max-w-full` and `text-center` exist in sweepr-tailwind.min.css. There is no `whitespace-normal` utility in the prebuilt CSS, so use an inline style. CSP allows it: `style-src 'self' 'unsafe-inline'`, and uninstall.html already uses inline style.

**Do not delete** the Preferred Source or See Pricing buttons. Other audit actions cover them (P1-22 / day-0 upsell), and `tests/e2e-seo-master/tier4-scenarios.test.mjs` T4-06 asserts `prefLink === true`. Heads-up: P1-22 (another lane) also plans `min-width:0` on this same row. Expect a trivial merge overlap.

## Guardrails to honour (quoted)
- TR-157: "Keep event extension_uninstalled_feedback and the reason param; remove the free-text site param from the GA4 payload; map new reason values to existing buckets in reports." (Done by keeping the 4 old values, the REASON_BUCKET map and no `site` param.)
- TR-160: "Keep event welcome_friction_survey (welcome.html:193). Either change the copy to say the answer is recorded anonymously, or also POST to /api/support with category 'welcome_survey' so it is not counted as a ticket; the copy must match what ships." (Event kept. The copy names what really ships; see the deviation above.)
- CL-P1-5: /welcome and /uninstall stay `noindex, nofollow`. Do not touch `<head>` robots, the sitemap or IndexNow.
- House style: no em-dashes, UK English, first person. Brand is "Sweepr DeepBlock".
- Neither page is a protected ranking winner.

## Not to change
`<title>` and meta on both pages; header nav/CTA; footers; the billing warning and the P0-24 `/api/support` logic; the toDomain helper; the welcome badge, hero, steps and Pro key box (AT1-AT7 belong to other actions); the radio input size; extension files; server.js; nav.js.

## Tests
1. Grep checks (all must hold):
   - `grep -c 'Sorry to See You Go\|straight to me\|Your answer was saved\|anonymous' website/uninstall.html website/welcome.html` gives 0 for each file.
   - `grep -c 'name="reason"' website/uninstall.html` gives 9; `grep -o 'value="[a-z_]*"' website/uninstall.html` includes ads_missed, site_broken, trial_ended, tabs_slept, too_expensive, too_many_prompts, privacy_concern, switched_blocker, other.
   - `grep -n "sweeprTrackEvent('extension_uninstalled_feedback'" website/uninstall.html` shows `{ reason: reason, reason_bucket: reasonBucket }` and no `site`.
   - `grep -n "sweeprTrackEvent('welcome_friction_survey', { reason: picked.value })" website/welcome.html` gives 1 line.
   - `grep -c 'btn btn-go' website/uninstall.html` gives 2 (header Add to Browser and Send reason). The Reinstall link has no `btn-go`.
   - Em-dash count in both `<main>` blocks: `grep -c $'—' website/uninstall.html website/welcome.html` is unchanged or lower than baseline.
2. Inline-script syntax: extract each page's last inline `<script>` body to /tmp and run `node --check` on it (for example `node -e "const h=require('fs').readFileSync('website/uninstall.html','utf8');const m=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].pop();require('fs').writeFileSync('/tmp/p211-u.js',m[1])" && node --check /tmp/p211-u.js`. Do the same for welcome.html.
3. Behaviour: a small node vm check that evaluates REASON_BUCKET logic. Optional; the grep above is enough.
4. `node --test tests/p1-21-support-context.test.mjs` (uninstall ticket path unchanged).
5. `node scripts/technical-seo-audit.mjs` (no new failures compared with the baseline).
6. `node tests/e2e-seo-master/run-all.mjs --tier=4` (T4-06 covers both forms, the ack and prefLink). Use `--tier=1,2,3,4` if time allows (T2-23 / tier-1 noindex checks on /welcome and /uninstall). Ignore E20 and Safari failures. For a baseline, use a throwaway worktree (`git -C /home/claude/wt/L2 worktree add /tmp/base-P2-11 HEAD`). Never use git stash.
7. Afterwards: `git -C /home/claude/wt/L2 checkout -- data/ && rm -rf /home/claude/wt/L2/extension/_metadata` before review.

## Owner steps (not blocking)
- In GA4 Admin, register `reason_bucket` as an event-scoped custom dimension. Optionally do the same for the new `reason` values if `reason` is not yet registered. Then point the churn report at `reason_bucket` to keep history comparable. (This is an account change, so it cannot be done here.)

## Likely grade changes (conservative)
- `uninstall`: stays **D**. Resolved: "Hick's Law" and "Keep Voice Consistent, Adapt Tone to Context". "Peak-End Rule" is only part fixed (the footer remains). Still open: Eliminate Redundancy, Choice Overload (header CTA), responsive radios and line length, the footer Privacy link, and the AT6 Mac shortcut.
- `welcome`: stays **D**. Resolved: "Write Conversationally" (survey copy) and the "mobile" 20px overflow. Still open: the Flow/orphan Fail, the Fogg day-0 upsells, Goal-Gradient, Peak-End, contrast, the footer Privacy link and GA4 consent.
