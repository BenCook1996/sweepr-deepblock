Conduct a comprehensive, page-by-page Content, Design, and UI/UX Audit of the `sweeprdeepblock.com` website project in this workspace. Target "AI-generated" tells, commodity copy, weak UX writing, usability friction, SaaS lifecycle leaks, privacy/pricing trust gaps, and technical/responsive flaws, and output a self-contained interactive HTML audit report (`sweepr-audit-report.html`).

### 1. Project Context & Objective
`sweeprdeepblock.com` is the marketing and product site for SWEEPR DeepBlock (a Manifest V3 browser extension for ad blocking, GDPR cookie rejection, AI search slop filtering, scam store warnings, and tab/RAM hibernation). Much of the site was built with AI assistance and currently shows signs of AI-generated copy, generic visual patterns, and unpolished UX.

**Goal:** Audit **every single page and route** in the project—no sampling, no skipping—evaluate both source code and rendered viewports, map the full 6-stage SaaS customer lifecycle and 3 core user journeys, iteratively refine every piece of flagged copy through a dedicated review loop, respect existing CRM/SEO changelog work via a 3-agent conflict tribunal, grade each pillar and page against a strict **A–F** rubric, and deliver a concrete, prioritized remediation plan.

---

### 2. Multi-Agent Execution Strategy & Checkpointing
- **File-Backed Checkpointing Rule (Anti-Truncation):** To prevent context limits or rushed summaries on later pages, save every intermediate artifact (route manifest, Protected Changes Registry, individual page audits, iterated copy, lifecycle/journey walkthroughs, and tribunal rulings) as structured Markdown/JSON files inside a temporary `.audit-cache/` directory. In Phase 5, a dedicated Builder agent must compile `sweepr-audit-report.html` directly from `.audit-cache/`.
- **Phase 1A — Discovery & Route Inventory:** Crawl the codebase (routes, layouts, components, static pages, legal/pricing/FAQ/landing pages, 404/onboarding/uninstall pages, billing/account portals, email templates, and assets) to build a complete manifest of every page on the site. Save to `.audit-cache/manifest.json` and verify 100% of pages are accounted for before auditing begins.
- **Phase 1B — CRM & SEO Changelog Ingestion:** Locate and read the project's CRM and SEO changelogs (e.g., `CHANGELOG.md`, `seo-changelog.*`, `crm-changelog.*`, or any `/docs` / `/changelogs` files) before auditing. Build a **"Protected Changes Registry"** (`.audit-cache/protected-registry.json`) of previously implemented SEO optimizations (keywords, meta tags, H1s, schema, internal links, URLs) and CRM hooks (tracking events, form fields, UTM handling, conversion funnels).
- **Phase 2 — Rendered Viewport Inspection (When Available):** Spin up the local dev server and inspect rendered pages at **Desktop (`1440px`)**, **Tablet (`768px`)**, and **Mobile (`390px`)** viewports alongside the source code to catch real spacing, contrast, line-length, Fitts's Law, touch-vs-hover, and responsive layout issues. (If a browser tool is unavailable, note this explicitly and audit from source/CSS.)
- **Phase 3A — Parallel Pillar Audits, SaaS Lifecycle & End-to-End Journeys:** Divide the audit across specialized work tracks so every page is inspected against all five pillars below, saving each page's findings to `.audit-cache/pages/<slug>.md`. Additionally, run:
  - A **Cross-Page Consistency Pass** to catch contradictions across routes.
  - A **6-Stage SaaS Lifecycle & 3-Journey Walkthrough** (`.audit-cache/journeys.md`) tracing funnel handoffs across pages and touchpoints:
    1. **Cold Visitor -> Install:** Discovery & Evaluation -> Signup/Install -> Post-Install Activation (measuring Time to Value).
    2. **Free -> Paid Upgrade:** Feature discovery -> pricing comparison -> checkout/account creation -> expansion/annual upsell.
    3. **Mobile Visitor -> Desktop Install:** Arriving on a phone -> clear fallback CTA (e.g., email/copy link to open on desktop).
- **Phase 3B — Content Review & Iteration Loop (Draft -> Critique -> Refine):** Do not accept first-draft copy rewrites. For every piece of content flagged on every page (headlines, subheads, feature blocks, CTAs, microcopy, FAQs, and error states), run an iterative two-agent loop:
  1. **Draft (UX Copywriter Agent):** Proposes a rewrite fixing the identified AI tells, Swap Test failures, and UX writing flaws.
  2. **Review & Critique (Editorial Critic Agent):** Stress-tests the rewrite against Pillar A (zero AI clichés, passes the Competitor Swap Test, mechanism over adjectives, opinionated POV) and Pillar B (all 10 UX Writing principles, front-loaded, zero filler).
  3. **Iterate (Up to 3 Rounds):** If any AI phrasing, vagueness, or wordiness survives, reject the draft with specific line-level notes and iterate until the Critic signs off on an **A-grade** final rewrite. Save final rewrites and iteration notes to `.audit-cache/pages/<slug>.md`.
- **Phase 4A — Adversarial Verification:** Have the Critic/Auditor enforce the **Strict Grading Rubric** below and verify that:
  - Every single page in `.audit-cache/manifest.json` has a complete audit file with exact file paths, line numbers, or component references.
  - Grades are evidence-backed and not inflated.
  - Every issue includes a specific, actionable fix (exact **"Before -> Final Iterated Rewrite"** copy, CSS/layout change, or structural refactor)—no vague advice like "make copy more engaging."
  - Every page includes an explicit **"What to Delete / Cut"** list to reduce bloat.
- **Phase 4B — Conflict Resolution Tribunal (3-Agent Debate):** Whenever a proposed audit fix or iterated rewrite modifies, removes, or conflicts with an item in `.audit-cache/protected-registry.json`, trigger a structured 3-agent debate and log it to `.audit-cache/tribunal.md` before including it in the Action Plan:
  1. **The Challenger (UX/Content Advocate):** Argues *for* the proposed change, citing specific UX laws, conversion lift, or De-AI credibility gains.
  2. **The Defender (CRM/SEO Guardian):** Argues *against* the change, citing the exact changelog entry, potential organic traffic/ranking loss, or broken CRM tracking/attribution risk.
  3. **The Judge (Principal Product Lead):** Weighs both arguments and issues a binding verdict: **Approve**, **Reject**, or **Approve with Guardrails** (e.g., "Rewrite the H1 for clarity, but retain the primary keyword, URL slug, and CRM event ID").
- **Phase 5 — HTML Report Generation:** Compile all `.audit-cache/` files into a single, standalone, zero-dependency HTML file (`sweepr-audit-report.html`) in the project root.

---

### 3. Strict Grading Rubric & Calibration Benchmarks
Apply this scale ruthlessly to every pillar and every page. Do not hand out polite `B-` grades to templated work:
- **A (Category-Defining):** Indistinguishable from a top-tier human product team. Zero AI tells, strong proprietary proof of work, effortless UX.
- **B (Polished & Credible):** Clearly human-crafted and trustworthy, with only minor UX, visual, or copy friction.
- **C (Functional but Generic):** Works, but visibly templated or AI-assisted; fails the Competitor Swap Test in multiple places; lacks concrete proof.
- **D (Visibly AI-Generated / High Friction):** Obvious AI clichés, generic dark-mode/gradient template bloat, weak hierarchy, or trust-eroding claims.
- **F (Credibility-Harming / Broken):** Actively undermines trust, contains contradictory facts, broken layouts/links, or severe accessibility/UX failures.

**Calibration Benchmarks:** Judge visual craft against `linear.app` and `raycast.com` (bespoke, high-signal utility software) and `refactoringui.com` principles. Judge privacy/trust positioning against `proton.me` and `1password.com`. Judge copy against `marketingexamples.com` (concrete, falsifiable, zero fluff), UX against `lawsofux.com`, `nngroup.com`, `growth.design`, and `baymard.com`, and technical quality against `web.dev` (Core Web Vitals) and WCAG 2.2 AA.

---

### 4. Audit Criteria & Pillars

#### Pillar A: De-AI, Brand Authenticity & High-Effort "Proof of Work"
Audit every page to ensure the content feels high-effort, authoritative, and **impossible for a competitor to replicate in one LLM prompt**:
- **The Competitor Swap Test (Commodity Check):** Test every hero section, headline, and feature block: *If you replaced "SWEEPR DeepBlock" with "uBlock" or "Generic Blocker X," would the sentence still work?* Flag every generic block as a **Swap Test Fail** and send it through Phase 3B to rewrite specifically for DeepBlock.
- **Proof of Work (Unreplicable Artifacts):** Flag pages that rely on abstract claims instead of concrete, high-effort evidence—such as real benchmarks (e.g., RAM/CPU savings on a 50-tab Chrome test), annotated UI screenshots, interactive before/after demos (e.g., Google search with vs. without AI slop), or transparent technical explanations (Manifest V3 rule architecture, exact permission justifications).
- **Mechanism Over Adjectives ("Show, Don't Tell"):** Ban unbacked superlatives ("blazing fast," "next-gen," "ultimate privacy," "military-grade"). Every claim must be paired with the *mechanism* that makes it true.
- **Opinionated Point of View (POV):** Flag hedged, neutral, people-pleasing AI copy. DeepBlock should take a clear, grounded engineering stance on *why* the modern web is broken (cookie dark patterns, AI search slop, RAM-hogging tabs) and *why* its approach is better.
- **AI Copy Clichés:** Flag and rewrite overused AI tells ("delve," "elevate," "seamless," "game-changer," "unleash," "supercharge," "cutting-edge," "revolutionize," "say goodbye to," "in today's digital landscape," excessive em-dashes, and formulaic "Not just X, it's Y" constructions).
- **Cross-Page Consistency:** Flag contradictory numbers (device limits, supported browsers, pricing, speed claims), inconsistent feature naming, placeholder testimonials, or fake-feeling social proof across the entire site.

#### Pillar B: Content Quality & UX Writing (Page-by-Page — All 10 Required)
Review all copy, headings, labels, and microcopy on **every page** against these 10 principles:

**1. Clarity & Structure (Making it Useful)**
- **Front-Load Information (Inverted Pyramid):** Is the most important takeaway, action, or answer in the first sentence? Does the layout support F-pattern scanning (key info on top and left)?
- **Write for Scannability:** Are walls of text broken up with descriptive subheadings, short paragraphs (2–3 sentences max), and bulleted lists with bold lead-ins?
- **Use Plain, Everyday Language:** Does the copy use common words and active verbs over corporate jargon or academic phrasing (e.g., "Get started" instead of "Initiate onboarding")?
- **Prioritize Action-Oriented Labels:** Do buttons and links clearly state what happens next (e.g., "Add to Chrome," "Save changes," "Download PDF") rather than vague labels ("Submit," "Click here," "Learn more")?

**2. Relevance & Intent (Making it Valuable)**
- **Focus on User Outcomes, Not Features:** Does the copy explain how DeepBlock solves the user's problem or saves them time, rather than just listing technical specs?
- **Practice Progressive Disclosure:** Do pages give users only the information they need at that moment, tucking secondary/technical details behind accordions, tooltips, or expandable sections?
- **Provide Helpful Microcopy at Friction Points:** Does the site anticipate confusion around forms, browser permissions, pricing, checkout, or error states—explaining *why* data/permissions are needed and offering clear recovery steps on errors?

**3. Voice, Tone & Empathy (Making it Engaging)**
- **Keep Voice Consistent, Adapt Tone to Context:** Does the brand personality (voice) stay steady while the emotional register (tone) adapts appropriately (upbeat in onboarding, neutral in settings/legal, calm and empathetic in error/support states)?
- **Write Conversationally:** Does the copy use second-person pronouns ("you" and "your") to speak directly to the reader like a helpful guide rather than a dry manual?
- **Eliminate Redundancy:** Flag filler words, throat-clearing, and introductory fluff ("Please note that in order to..." -> "To..."). Every word on screen competes for limited working memory.

#### Pillar C: Visual Design, Signal-to-Noise & Polish
- **Signal-to-Noise Ratio (Tufte's Data-Ink Ratio):** Flag every decorative element that doesn't earn its pixels (floating orbs, fake pulse dots, redundant icons, meaningless gradient borders, unnecessary animations).
- **AI Template Tells:** Flag overuse of generic dark-mode neon/purple-blue gradients, excessive glassmorphism without hierarchy, repetitive 3-column icon-card bento grids, and stock/placeholder visuals where real extension UI or diagrams belong.
- **Visual Craft:** Audit spacing, padding, border radii, typography scales, line lengths, contrast ratios, and icon consistency (flag mixed icon libraries or stroke weights).
- **Mandatory "What to Delete" Pass:** For every page, explicitly list sections, cards, badges, or elements that should be *removed* rather than tweaked.

#### Pillar D: UI/UX Laws, Heuristics & Conversion Psychology (All 34 Required)
Evaluate the site and individual pages against every principle below, citing specific violations and fixes:

**1. Perception & Grouping (7)**
- **Aesthetic-Usability Effect:** Does visual polish build or erode trust in usability?
- **Law of Common Region:** Are related elements clearly bounded together?
- **Law of Proximity:** Are spacing relationships unambiguous (e.g., labels closer to their own inputs/headings than to adjacent sections)?
- **Law of Prägnanz:** Are complex visuals, pricing tiers, or feature comparisons simplified to their clearest form?
- **Law of Similarity:** Do visually similar elements behave consistently (e.g., buttons vs. badges/tags)?
- **Law of Uniform Connectedness:** Are related flows, steps, or comparisons visually connected?
- **Von Restorff Effect:** Do primary CTAs (e.g., "Add to Browser" / "Upgrade to Pro") stand out distinctly from secondary actions?

**2. Memory, Attention & Decisions (14)**
- **Choice Overload:** Are there too many CTAs, plans, or navigation links competing on a single screen?
- **Chunking:** Is dense technical/privacy text broken into scannable, meaningful chunks?
- **Cognitive Bias:** Are framing, anchoring (pricing), and social proof used ethically and effectively without looking manipulative or fake?
- **Cognitive Load:** Where does the user have to work too hard to understand what DeepBlock does or how to install it?
- **Flow:** Are there jarring interruptions, popups, or dead ends breaking the user's journey from landing to install?
- **Goal-Gradient Effect:** Do multi-step flows (onboarding, pricing, checkout, pairing) show clear progress toward completion?
- **Hick's Law:** Are navigation menus, feature lists, and plan selectors streamlined to minimize decision time?
- **Mental Model:** Does the site match how users expect a browser extension site to work (instant browser detection, clear store badges, transparent permissions)?
- **Miller's Law:** Are nav items, card lists, and bullet groups kept within digestible limits (~5–7 items)?
- **Peak-End Rule:** Are the high points (hero value prop, interactive proof) and endings (footer, post-install/thank-you states) memorable and polished?
- **Selective Attention:** Does the layout guide the eye to user-goal elements rather than decorative animations?
- **Serial Position Effect:** Are the most important links/features placed first and last in nav bars, lists, and pricing tables?
- **Working Memory:** Does the UI force users to remember specs/prices across tabs or sections instead of keeping context visible?
- **Zeigarnik Effect:** Are incomplete actions or clear next steps surfaced appropriately without nagging?

**3. System & Design Principles (9)**
- **Doherty Threshold:** Are interactions, page transitions, and heavy assets/scripts fast enough (less than 400ms perceived response)?
- **Fitts's Law:** Are primary buttons, mobile tap targets, and nav controls sized and positioned for effortless acquisition?
- **Jakob's Law:** Does the site follow familiar web/SaaS conventions instead of reinventing standard controls?
- **Occam's Razor:** What decorative bloat, redundant sections, or unnecessary modals can be cut?
- **Paradox of the Active User:** Can a visitor immediately grasp and install the extension without reading walls of documentation?
- **Pareto Principle:** Which 20% of fixes will drive 80% of the improvement in credibility and conversion?
- **Parkinson's Law:** Are forms, onboarding, or comparison flows bloated beyond what's strictly needed?
- **Postel's Law:** Do forms, search inputs, and interactive elements gracefully handle varied/messy user input with helpful validation?
- **Tesler's Law:** Where is inherent technical complexity (Manifest V3, permissions, QR device pairing) being pushed onto the user instead of absorbed by the UI?

**4. Interaction Mechanics & Conversion Friction (4)**
- **Information Scent (Pirolli & Card):** Do headings, nav links, and buttons accurately predict what lies behind them instead of using vague, poetic labels?
- **Visibility of System Status (Nielsen):** Do buttons, forms, and interactive demos give clear immediate feedback (loading, success, installed, error states)?
- **Error Prevention (Nielsen):** Do forms and interactive flows prevent user mistakes before submission rather than just showing errors after?
- **Fogg Behavior Model (Motivation × Ability × Prompt):** At every install/upgrade CTA, is motivation high, friction low (especially privacy/permission trust), and the prompt clear?

#### Pillar E: SaaS Lifecycle, Technical UX, Responsiveness & Trust
- **6-Stage SaaS Customer Lifecycle Audit (Relevant Web & CRM Touchpoints):**
  1. *Discovery & Evaluation:* Landing, pricing, comparisons, demos — flag hidden pricing, unclear value, or gated trials.
  2. *Signup & Trial / Checkout:* Freemium install, signup forms, billing — flag asking for too much info upfront, confusing plan tiers, unclear Free vs. Pro value gaps, or missing refund/cancellation/Stripe trust signals before checkout.
  3. *Onboarding & Activation:* Post-install welcome page, setup checklists, QR device pairing, welcome emails — flag blank screens, steep learning curves, or disconnected email vs. in-app guidance.
  4. *Habit & Adoption:* Help docs, core feature guides, multi-device setup — flag lack of clear next steps or progress feedback.
  5. *Retention & Renewal:* Help center, support/contact forms, billing portal, renewal reminders — flag clunky support handoffs, surprise charges, or hard-to-find cancellation/downgrade options.
  6. *Expansion & Advocacy:* Pro upgrade prompts, annual offers, referral/share flows — flag pushy upsells before the user sees value.
- **4 High-Impact SaaS Concepts (Audit Existing Code/Templates & Flag Critical Gaps):**
  - *Time to Value (TTV):* Measure how many steps stand between landing and the user's first meaningful outcome; flag every unnecessary signup/setup hurdle.
  - *Self-Serve to Support Handoffs:* Check whether support/contact forms capture user context (plan, browser, OS, or account state) so users don't have to start from scratch.
  - *Lifecycle Messaging Alignment:* Inspect any email templates, onboarding pages, or CRM triggers in the repo to verify messaging aligns with actual user actions (e.g., skipping setup) rather than generic calendar blasts.
  - *Involuntary Churn Prevention:* Inspect billing/account/webhook/email copy (if present) for clear failed-payment handling, dunning clarity, and frictionless card updates.
- **Responsiveness (`1440px` Desktop, `768px` Tablet, `390px` Mobile):** Check for horizontal overflow, fluid typography (no clipped headings on narrow screens), responsive pricing/comparison tables, minimum tap-target sizing, and touch vs. hover states (ensure no critical info is trapped behind desktop hover tooltips).
- **Privacy, Legal & "Irony" Check:** Because DeepBlock sells privacy and GDPR cookie rejection, audit `sweeprdeepblock.com` itself for third-party ad pixels, bloated analytics, or intrusive cookie banners. Inspect Privacy Policy and Terms of Service for AI placeholders (`[Company Name]`), wrong jurisdictions, or vague data-collection language that could conflict with Chrome Web Store policies. Verify the site clearly states what data (if any) leaves the user's browser.
- **Browser Extension Edge States:** Check how the site handles unsupported browsers or mobile visitors (does the CTA gracefully adapt?), permission transparency before the Chrome Web Store prompt, and custom 404 / post-install / uninstall pages.
- **Performance as Credibility (Core Web Vitals):** Since DeepBlock sells speed and RAM savings, audit for unoptimized images (PNGs instead of WebP/AVIF), layout shift (CLS), heavy JS bundles, and unused CSS.
- **SEO, Metadata & Social Sharing:** Audit `<title>` tags, meta descriptions, heading hierarchy (single `<h1>` per page), and OpenGraph (`og:image`, `og:description`) tags for clean previews on Reddit, X, and Discord.
- **Accessibility & Trust:** Semantic HTML, WCAG 2.2 AA contrast/keyboard navigation, broken links/assets, and clear company/security trust signals.

---

### 5. Required Output: `sweepr-audit-report.html`
Generate a clean, executive-grade, self-contained HTML file (embedded CSS + vanilla JS, zero external CDN dependencies) compiled from `.audit-cache/`. **Report-Bloat Guardrail:** In the Page-by-Page Explorer, only list **Failed** or **Needs Work** principles for each page to keep the report sharp and readable; reserve the full 10-principle and 34-law pass/fail matrices for the Site-Wide Scorecards.

Include these 6 sections:
1. **Executive Dashboard:**
   - Overall Site Grade (**A–F**) and individual **A–F** grades for all 5 Pillars (with the strict rubric visible).
   - Summary metrics: Total pages audited, total AI tells found, Competitor Swap Test failures, content pieces iterated, UX law violations, changelog conflicts resolved, and **"Top 5 Highest-Impact Fixes."**
   - **Cross-Page Inconsistencies Log** (contradictions found across routes).
2. **Pillar-by-Pillar Breakdown & Interactive Scorecards:**
   - Detailed grade, rationale, and systemic patterns for each pillar.
   - Filterable **10 Content & UX Writing Principles Scorecard** (filter by category and Pass / Needs Work / Fail).
   - Filterable **34 UX Laws & Interaction Principles Scorecard** (filter by category and Pass / Needs Work / Fail).
3. **SaaS Lifecycle & End-to-End User Journeys:**
   - **6-Stage SaaS Lifecycle Scorecard** (Discovery, Signup/Checkout, Onboarding, Adoption, Retention/Renewal, Expansion/Advocacy) plus TTV, Support Handoff, Lifecycle Messaging, and Involuntary Churn findings.
   - Step-by-step breakdown of the 3 core journeys (**Cold Visitor -> Install**, **Free -> Paid Upgrade**, **Mobile Visitor -> Desktop Install**), pinpointing drop-off risks, broken handoffs, and trust friction.
4. **Changelog Conflict & Tribunal Log:**
   - Every proposed fix that intersected with the CRM or SEO changelog, showing the **Challenger's argument**, the **Defender's argument** (with exact changelog reference), and the **Judge's binding verdict** (Approve / Reject / Approve with Guardrails).
5. **Page-by-Page Audit Explorer:**
   - Filterable/collapsible breakdown of **every single page** audited, showing:
     - Individual Page Grade (**A–F**) and exact file path.
     - AI Tells & Competitor Swap Test failures with **"Before -> Final Iterated Rewrite"** copy and a 1-line **Editorial Iteration Note** (what the Critic caught and tightened across rounds).
     - Missing "Proof of Work" opportunities (specific demos, benchmarks, or visuals to add).
     - Failed/Needs Work Content, UX Law, Responsive, Privacy/Pricing, SaaS Lifecycle, and Technical/SEO issues.
     - **"What to Delete / Cut"** list for that page.
6. **Prioritized Action Plan (Roadmap):**
   - Actionable tasks grouped into **P0 (Critical / Quick Wins — Fix Immediately)**, **P1 (High Impact — Next Sprint)**, and **P2 (Polish & Long-Term)**.
   - Each item must include: Target Page(s)/File(s), Pillar/Principle violated, Effort (Low/Med/High), Impact (Low/Med/High), Tribunal Guardrails (if applicable), and the exact implementation fix.

Do not modify the website's source code during this audit—only create `.audit-cache/` and `sweepr-audit-report.html`.