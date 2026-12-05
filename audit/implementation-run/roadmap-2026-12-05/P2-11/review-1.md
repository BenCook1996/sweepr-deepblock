# P2-11 review 1

Verdict: APPROVED

Scope checked: `git -C /home/claude/wt/L2 diff` (2 files: website/uninstall.html, website/welcome.html), plan.md, exec.md, action P2-11, TR-157, TR-160, pages/uninstall.json and pages/welcome.json aiTells.

## Checks
1. TR-157 / old reason values: all 4 original radio values kept unchanged (ads_missed, site_broken, trial_ended, tabs_slept). Event name `extension_uninstalled_feedback` and `reason` param unchanged; no `site` param in the GA payload. New values roll up via REASON_BUCKET into existing buckets (the 4 originals plus the existing `unspecified` default) and are sent as `reason_bucket`. Server `/api/analytics/event` passes any param through to GA as `ep.*`, so `reason_bucket` will arrive.
2. T4-06: still passes (welcome ack, prefLink true, uninstall ack, cancel href /login, noindex on both). Preferred Source and See Pricing buttons kept.
3. P0-24 billing warning and ticket flow: `#billingWarning` text, `aria-describedby`, "Send reason" / "Cancel my renewal" (/login), ack text, email field and the `/api/support` POST body (`category: 'uninstall'`, subject, Reason/Site message, toDomain) are byte-identical. `node --test tests/p1-21-support-context.test.mjs` 5/5 pass.
4. Survey copy accuracy ("Your answer goes to my Google Analytics."): verified true. welcome.html loads /nav.js; the submit handler calls `sweeprTrackEvent('welcome_friction_survey', {reason})`, which calls gtag (G-01MNBQSL9K via first-party /metrics proxy) and beacons /api/analytics/event, which forwards to region1.google-analytics.com/g/collect for non-bot UAs. No false "anonymous" claim (deviation from the action text is correct and matches the critic-approved AT8 final and TR-160's binding "copy must match what ships"). Ack uses the AT9 final.
5. Uninstall copy matches critic finals AT1, AT2 and AT4 (plus the action's "Too many prompts"). No em-dashes in either file (0/0). UK English, first person.
6. Mobile: measured via the e2e CDP harness at 390, 360 and 320px: /welcome and /uninstall scrollWidth == innerWidth, no main button clipped or overflowing. Reinstall outline button is 48px tall; emerald-900 on white has ample contrast.
7. Leftovers: old strings only remain in audit/report files, not in site code, tests or i18n.
8. Tests run by reviewer: `node --check` on all 4 inline scripts OK; technical-seo-audit PASS; e2e tier 4: 13 pass, 1 fail (T4-09, :4173 dashboard not running, environmental). No data/ or extension/_metadata side effects.

## Non-blocking notes (no change needed)
- `too_expensive -> trial_ended` is a judgement call; it is where those users most likely landed under the old 4-option list, so history stays comparable. Owner can re-map in GA4 if wanted.
- The analytics event also goes to the maker's own CRM telemetry; the copy does not mention it, but what it says is true.
- Plan said uninstall is grade D; pages/uninstall.json shows C. Regrade below uses C.
- Owner step: register `reason_bucket` as an event-scoped custom dimension in GA4.
