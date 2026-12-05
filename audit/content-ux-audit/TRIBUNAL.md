# Conflict Resolution Tribunal brief (Phase 4B)

Input: `.audit-cache/conflicts.json` (every proposed fix that touches an item in `.audit-cache/protected-registry.json`, collected from all page files). Each conflict has an id (TR-n), the page, the registry id, the proposed change, the auditor's reason, and the before/final copy if it is a rewrite.

Three separate roles, run in order, each by a different agent:

1. **Challenger (UX/Content Advocate)** writes `.audit-cache/tribunal-challenger.json`: for each TR-n, the strongest case FOR the change. Cite specific UX laws / principles (from the 34 laws and 10 principles), conversion or credibility gains, and De-AI benefit. Max ~80 words each. Do not overstate.
2. **Defender (CRM/SEO Guardian)** reads the Challenger file and writes `.audit-cache/tribunal-defender.json`: for each TR-n, the strongest case AGAINST, citing the exact registry/changelog entry (id + source, e.g. "CL-P0-3 notes.md section 2", "SEO-pricing title", "CRM-event-begin_checkout order.html:1537"), the ranking/traffic risk (use real data where it exists: e.g. the 1337x page holds position 2.00; thorium has 4 of the site's 7 clicks; GSC indexation is 34% and recrawl is pending until ~24 Dec), or the tracking/attribution risk. Max ~80 words each.
3. **Judge (Principal Product Lead)** reads both and writes `.audit-cache/tribunal.json` and a readable `.audit-cache/tribunal.md`. Binding verdict per TR-n: "Approve", "Reject", or "Approve with Guardrails", with a 1-2 sentence ruling and, for guardrails, the exact conditions (e.g. "Rewrite the H1 for clarity but keep the primary keyword '1337x ads', the slug, the <title>, and the canonical; ship only after the page is re-indexed and a 14-day CTR baseline exists").

`tribunal.json` schema:
```json
{"rulings":[{"id":"TR-1","page":"pricing","registryId":"SEO-pricing","proposedChange":"...","challenger":"...","defender":"...","verdict":"Approve | Reject | Approve with Guardrails","guardrails":"... or null","ruling":"..."}]}
```
Never modify source files. Validate JSON. Keep every argument specific; no generic statements.
