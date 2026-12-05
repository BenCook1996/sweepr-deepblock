# P2-11 exec notes

Lane: /home/claude/wt/L2 (base 85857f7). Not committed.

## Files changed (2)
- `website/uninstall.html` (+28 / -6)
  - h1 "Sorry to See You Go" -> "Sweepr DeepBlock is removed" (title/meta untouched).
  - Intro -> AT2 final ("I'm Benjamin Cook, and I build Sweepr DeepBlock on my own. Pick the reason you removed it. I use the totals to decide what to fix first.").
  - Reason radios 4 -> 9 (old 4 values kept; added too_expensive, too_many_prompts, privacy_concern, switched_blocker, other; "Something else" last). Label class unchanged.
  - Added REASON_BUCKET map (TR-157) and `reason_bucket` param: `sweeprTrackEvent('extension_uninstalled_feedback', { reason: reason, reason_bucket: reasonBucket })`. No `site` param. `/api/support` POST body unchanged (P0-24 billing warning, ticket form and P1-21 path intact).
  - Reinstall link: `btn btn-go` -> outline style (`btn min-h-[48px] bg-white border border-emerald-300 text-emerald-900 ... no-underline`), same href/label.
- `website/welcome.html` (+6 / -6, small local edits only)
  - Survey intro -> "Your answer goes to my Google Analytics. I read the totals to decide what to fix first."
  - Ack -> "Thanks. That helps me fix the right thing first."
  - Pro-key box CTA row: `min-w-0 max-w-full` on the row; each of the 3 buttons gets `max-w-full text-center` and `style="white-space:normal"`. Buttons kept (incl. Preferred Source, See Pricing). `welcome_friction_survey` call unchanged.

## Deviations
- None from the plan. Note: `grep -c 'name="reason"'` returns 10, not 9; the 10th is the existing JS selector `input[name="reason"]:checked`. Radio count is 9 as planned.
- Plan step 7 cleanup (`git checkout -- data/` / `rm -rf extension/_metadata`) was refused by the sandbox permission classifier. `git status` shows only the two target files modified, so there were no side effects to clean.

## Test results
- Grep checks: old phrases/"anonymous" 0 in both files; 9 radio values present; uninstall event has `reason_bucket` and no `site`; welcome survey call present (1); `btn btn-go` in uninstall = 2 (header + Send reason); em-dashes 0 in both (baseline 0).
- Inline script `node --check`: uninstall OK, welcome OK. vm eval of REASON_BUCKET: mapping as planned.
- `node --test tests/p1-21-support-context.test.mjs`: 5/5 pass.
- `node scripts/technical-seo-audit.mjs`: PASS, identical to baseline (throwaway worktree /tmp/base-P2-11, since removed; no git stash).
- e2e tier 4: 13 pass, 1 skip (LIVE_PROD gated), 1 fail = T4-09 (:4173 audit dashboard not running, ERR_CONNECTION_REFUSED; environmental). T4-06 (welcome/uninstall forms, ack, prefLink) passes.
- e2e tiers 1-3: T1 27/28, T2 31/32, T3 17/18. The only failures are T1-28, T2-32, T3-18, all the :4173 dashboard (connection refused / fetch failed), environmental and unrelated.

## Owner step (non-blocking)
Register `reason_bucket` as an event-scoped custom dimension in GA4 and point the churn report at it.
