# Audit brief (read fully before starting)

Repository root: `/home/claude/bencook1996/sweepr-deepblock` (the sweeprdeepblock.com site, extension, server).
Full task spec (the owner's words): `.audit-cache/spec.md`. Follow it. This brief adds project facts, data locations, and the exact output format.

## Hard rules
1. **Do not modify any source file.** Write only inside `.audit-cache/`. No git commands that change state.
2. Every finding cites evidence: `file:line`, a CSS selector, or a measurement from `.audit-cache/render/<slug>.json`. No evidence, no finding.
3. Grade ruthlessly with the rubric in spec.md section 3 (A category-defining ... F credibility-harming). Templated or AI-assisted work is C at best. Do not inflate.
4. No vague advice. Every issue has an exact fix: before -> after copy, a CSS change (property + value + selector), or a structural change.
5. Rewrites must use the facts below exactly. Never invent numbers, testimonials, reviews, user counts, benchmarks or features. Where proof is missing, say what artifact to create (do not fabricate one).
6. House style for all rewrites: plain UK English, first-person sole-trader voice where the site speaks as the maker ("I built..."), second person to the reader, FKGL <= 8, no em-dashes, no hype adjectives, no "Not just X, it's Y", no AI clichés (delve, elevate, seamless, game-changer, unleash, supercharge, cutting-edge, revolutionize, say goodbye to, in today's digital landscape, robust, effortless, ultimate, next-gen, blazing).
7. Brand name in rewrites: "Sweepr DeepBlock" (never bare "Sweepr").

## Canonical facts (source of truth: notes.md section 1, server.js PRICING_BY_CURRENCY)
- Owner: Benjamin Cook, UK sole trader. Human support only. support@sweeprdeepblock.com
- Extension v1.4.1. 36,019 static MV3 DNR rules in 5 rulesets (20,000 ads/trackers, 12,000 EasyPrivacy, 4,000 regional EU, 18 cryptominer/heavy scripts, 1 param-stripping rule covering 229 URL params) + 100 OTA dynamic rules. 160 named cookie-consent (CMP) frameworks + 5 generic matchers, 9 locales.
- Features (implemented in v1.4.1): ad/video-ad blocking, cookie-banner auto-reject, tracker param stripping, anti-adblock (DeepStealth), element zapper, Tab & RAM Tamer (sleeps idle tabs after 10 min via chrome.tabs.discard).
- CORRECTION (verified in code, 4 Dec): AI-slop/scam search filtering and fake-shop warnings are NOT implemented in v1.4.1. background.js:290-300 only stores a remote `extraSlopDomains` list; no content script filters search results or warns about shops (the only "scam" text is a popup label, popup.html:350 / popup.js:391). Pages that sell these features make false claims (flag as credibility issues); pages that say "there is no scam scanner" are accurate. Rewrites must not claim these features work.
- Pricing GBP: 7-day full Pro trial, no card; day 8 gates Pro features. £1.99 first month then £4.99/mo; £19.99 / 6 months; £29.99 / year; Complete Suite £89.99 / year (Pro + Sweepr VPN + Sweepr Cleaner). 5 devices. 14-day refund. 1-click cancel at /login. No lifetime plan.
- Live: Chrome, Edge, Brave, Opera, Firefox (desktop + Android). Safari: in App Store review (not live).
- Privacy claim: filtering runs on-device. Check whether the site itself matches that (GA4 is proxied first-party via /metrics; see registry CRM-ga4-firstparty and nav.js:50-60 comment about working "even in Brave ... strict tracker-blocking browsers"; event `retargeting_audience_hit` at nav.js:496; ios-app.html loads googletagmanager.com).

## Constraints from earlier work (respect, do not undo blindly)
- 6 protected ranking pages: do not change slug, title, h1 or body copy. If you think they need copy changes, log it as a registry conflict (it will go to the tribunal); still audit them fully.
- Prune-Before-Launch Gate: /ai-info, /deals, /reddit, /releases, /videos/*, /faq/*, /en-* are built but held out of sitemap until ~24 Dec. Audit their content; do not recommend adding them to sitemap before the gate.
- Registry: `.audit-cache/protected-registry.json`. ANY proposed change to a title, h1, meta description, slug, canonical, schema, hreflang, analytics event, form field, funnel URL param (?plan=, ?install=, ?ref=, &src=), billing hook or canonical fact must be listed in `registryConflicts` with the registry id.

## Data you have
- Manifest: `.audit-cache/manifest.json` (142 pages; your batch is listed in your task).
- Rendered measurements per page: `.audit-cache/render/<slug>.json` with desktop 1440, tablet 768, mobile 390: overflowX, wideEls, h1, h1Clipped, headingSkips, tapUnder24 / tapUnder44 (+ samples), fontUnder12/14, contrastFails (+ samples), maxLineCh, longLinesOver90ch, images + formats, oversized images, animations, gradientEls, blurEls, aboveFoldCtas, navLinks, iconOnlyTitleTooltips, domNodes, js/css bytes, cls, lcp, consoleErrors, failedRequests, thirdPartyHosts.
  - Ignore `429 /api/analytics/event` errors: caused by the audit crawler hitting the rate limiter, not a site defect.
  - External fonts (fonts.googleapis.com / gstatic) were blocked by the sandbox network; rendering used fallback fonts. Do not report font loading failures.
- Screenshots (JPEG): `.audit-cache/screenshots/<slug>.<desktop|tablet|mobile>.fold.jpg` (first screen) and `.<desktop|mobile>.full.jpg` (full page, scaled) for key pages. Use the Read tool to look at them; judge visual craft against linear.app / raycast.com / refactoringui principles.
- Site-wide render digest: `.audit-cache/render-digest.md`.
- Local server is running at http://localhost:3456 (you may curl pages; do not POST to checkout/support/telemetry endpoints).
- Measurement helpers you may import: `tests/e2e-seo-master/lib/master-harness.mjs` (computeFkglFromHtml, countEmDashes, analyzeHeadings, extractMainProseText).

## Output format (STRICT: the report builder parses the JSON)
For every page in your batch write TWO files:
1. `.audit-cache/pages/<slug>.json` matching this schema exactly:
```json
{
  "slug": "pricing", "url": "/pricing", "file": "website/pricing.html",
  "grade": "C", "gradeRationale": "1-3 sentences, evidence-based",
  "pillarGrades": {"A": "C", "B": "C", "C": "C", "D": "C", "E": "B"},
  "summary": "1-2 sentence verdict",
  "aiTells": [
    {"id": "pricing-AT1", "location": "website/pricing.html:142", "element": "hero h2",
     "type": "AI cliche | Swap Test fail | Hype adjective | Hedged/neutral | Em-dash | Not-just-X | Feature-not-outcome | Filler",
     "swapTestFail": true, "before": "exact current text", "draft": "your round-1 rewrite",
     "rounds": [], "final": null, "iterationNote": null, "status": "draft"}
  ],
  "proofOfWork": ["specific artifact to add, with where it goes"],
  "contentIssues": [{"principle": "<one of the 10 UX writing principles, exact names below>", "status": "Fail | Needs Work", "evidence": "file:line or measurement", "fix": "exact fix"}],
  "uxLawIssues": [{"law": "<one of the 34 laws, exact names below>", "status": "Fail | Needs Work", "evidence": "...", "fix": "..."}],
  "responsive": [{"viewport": "desktop|tablet|mobile", "issue": "...", "evidence": "render/<slug>.json field or screenshot", "fix": "CSS/layout change"}],
  "privacyPricing": [{"issue": "...", "evidence": "...", "fix": "..."}],
  "lifecycle": [{"stage": "Discovery | Signup/Checkout | Onboarding | Adoption | Retention/Renewal | Expansion/Advocacy", "issue": "...", "evidence": "...", "fix": "..."}],
  "technicalSeo": [{"issue": "...", "evidence": "...", "fix": "..."}],
  "deleteList": ["element/section to remove, with selector or line, and why (one line)"],
  "registryConflicts": [{"registryId": "SEO-pricing | CRM-... | CL-...", "proposedChange": "...", "why": "..."}],
  "actions": [{"priority": "P0 | P1 | P2", "title": "...", "files": ["website/pricing.html"], "pillar": "A-E", "principle": "law/principle name", "effort": "Low | Med | High", "impact": "Low | Med | High", "fix": "exact implementation"}]
}
```
2. `.audit-cache/pages/<slug>.md`: the same content as readable Markdown (headings per section).

Rules for the lists:
- Only list principles/laws that are **Fail** or **Needs Work** for that page (report-bloat guardrail). Passing ones are omitted.
- `aiTells`: include EVERY flagged piece of copy on the page (headlines, subheads, feature blocks, CTAs, microcopy, FAQs, error states). For templated pages, still cite this page's own instances and lines. Set `status: "draft"`, `rounds: []`, `final: null` (the Editorial Critic fills those in later).
- `deleteList` is mandatory (at least 1 item, or one item explaining precisely why nothing should be cut).
- `actions`: concrete, deduplicated; P0 = critical or quick win, P1 = high impact next sprint, P2 = polish.

### The 10 UX writing principles (use these exact names)
Front-Load Information; Write for Scannability; Use Plain, Everyday Language; Prioritize Action-Oriented Labels; Focus on User Outcomes, Not Features; Practice Progressive Disclosure; Provide Helpful Microcopy at Friction Points; Keep Voice Consistent, Adapt Tone to Context; Write Conversationally; Eliminate Redundancy.

### The 34 UX laws (use these exact names)
Aesthetic-Usability Effect; Law of Common Region; Law of Proximity; Law of Prägnanz; Law of Similarity; Law of Uniform Connectedness; Von Restorff Effect; Choice Overload; Chunking; Cognitive Bias; Cognitive Load; Flow; Goal-Gradient Effect; Hick's Law; Mental Model; Miller's Law; Peak-End Rule; Selective Attention; Serial Position Effect; Working Memory; Zeigarnik Effect; Doherty Threshold; Fitts's Law; Jakob's Law; Occam's Razor; Paradox of the Active User; Pareto Principle; Parkinson's Law; Postel's Law; Tesler's Law; Information Scent; Visibility of System Status; Error Prevention; Fogg Behavior Model.

## Finish
Validate every JSON file you wrote parses (`node -e "JSON.parse(require('fs').readFileSync(f))"`). Your final reply: under 150 words: pages written, grade distribution, the 3 most serious findings.
