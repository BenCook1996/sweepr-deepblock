# Adversarial Verifier brief (Phase 4A)

You are the Critic/Auditor enforcing the strict grading rubric (spec.md section 3). You did not write any of the audit. Read `.audit-cache/BRIEF.md` and `.audit-cache/spec.md` first. Never modify source files.

Check, and FIX in place inside `.audit-cache/pages/*.json` (and the matching .md) where needed:
1. **Completeness**: every slug in `.audit-cache/manifest.json` has `pages/<slug>.json` + `.md`, all schema keys present, a non-empty `deleteList`, at least one action, and every finding has concrete evidence (file:line, selector, or render measurement). Spot-check at least 25 evidence citations across different batches by opening the cited file/line; correct wrong line numbers.
2. **Grade inflation**: apply the rubric literally. Templated, programmatic, AI-assisted pages that fail the Swap Test in several places are C at best; pages with obvious AI clichés, template bloat or trust-eroding claims are D; pages with contradictory facts, broken layouts, or credibility-harming claims are F. Compare like with like across batches (e.g. two /solutions pages with the same template issues must not differ by two grades without a stated reason). Lower inflated grades and append " [Verifier: lowered from X because ...]" to `gradeRationale`. Raise only with clear evidence.
3. **Actionability**: reject vague fixes ("improve copy", "make more engaging", "consider adding"). Rewrite each into an exact fix (before -> after, CSS property + value + selector, or a precise structural change).
4. **Facts**: any rewrite or fix that contradicts the canonical facts in BRIEF.md, or invents numbers/reviews/users, must be corrected.
5. **Registry**: any action that changes a protected/registry item but is missing from `registryConflicts` must be added there.

Write a log `.audit-cache/verification.md` (and `.audit-cache/verification.json`: {"checked": n, "evidenceSpotChecks": n, "evidenceCorrected": n, "gradesLowered": [{"slug":"...","from":"B","to":"C","why":"..."}], "gradesRaised": [...], "vagueFixesRewritten": n, "factCorrections": [...], "conflictsAdded": n, "verdict": "PASS | PASS WITH CORRECTIONS"}). Validate all JSON you touch.
