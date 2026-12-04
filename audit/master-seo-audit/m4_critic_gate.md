# Milestone 4 Critic Gate Report — Conciseness, Duration-to-Length & "Quiet Confidence"

**Gate Role:** `teamwork_critic` (Conciseness Editor)  
**Target Artifact:** `C:\Users\Benjamin\teamwork_projects\sweeprdeepblock_seo_audit\m4_roadmap_patches_copy.md`  
**Repository Cross-Checked (Read-Only):** `c:\Users\Benjamin\Downloads\adblocker`  
**Audit Date (UTC):** 2026-12-01  

**CRITIC VERDICT: REQUEST_CHANGES**

---

## Review Summary

The Milestone 4 deliverable (`m4_roadmap_patches_copy.md`) has strong anti-bloat discipline, **zero em-dashes (`—`)**, **zero AI-slop hype adjectives** across all rewritten copy blocks and `+` diffs, solid Homepage brand/trust/CRO protection, and clean sole-trader `"I"` rewrites on Homepage, `refund.html`, `/ai-info`, `/reddit`, `/welcome`, and `/uninstall`.

However, programmatic readability checks and read-only cross-checks against the live repository uncovered **four concrete defects** (3 Major, 1 Minor/Moderate) that violate the Critic Checklist and must be fixed before gate approval.

---

## Checklist Scorecard

| # | Critic Checklist Dimension | Status | Summary |
|---|---|---|---|
| 1 | **Duration-Relative-to-Length & Anti-Bloat** | **PASS (with minor 3-sentence note)** | No BOFU page or `/tools/*` utility (`371–611` visible words) is padded with 2,500-word filler; immediate intent delivery across all drafts. Minor: `/uninstall` ack `<p>` (`L2301`) uses 3 short sentences. |
| 2 | **Flesch Readability (`FKGL <= 8.5`), Em-Dash & AI-Slop Hygiene** | **REQUEST_CHANGES** | **0 em-dashes** and **0 AI-slop adjectives** in all rewritten copy & `+` diffs. Overall block FKGL is `2.99–6.95`, **but** `<p>`/`<li>` prose FKGL exceeds `8.5` on `/vs/total-adblock` (`8.97`) and `/vs/ublock-origin-lite` (`9.35`) due to 28–31 word compound sentences (`L1912`, `L1955`). |
| 3 | **"Quiet Confidence" & Sole-Trader Voice** | **REQUEST_CHANGES** | Zero fake personas or AI headshots, and `refund.html`, `/ai-info`, `/reddit`, `/welcome`, `/uninstall`, Homepage are clean. **Missed corporate `"we"`/`"our team"` strings** in live `website/support.html:162, 165, 656` (plus minor `our` phrasing at `:191, :310, :364, :432, :440`) and `website/pricing.html:526, 534` if `#pricing-faq` does not explicitly replace `518-560`. |
| 4 | **Unified SVO & Homepage Protection** | **REQUEST_CHANGES** | Homepage stays brand/trust/CRO-focused (PASS). **Unified SVO mismatch:** `P0-4` (`L617`, `extension/_locales/en/messages.json:11`) uses a different paraphrase (`"auto-rejects... idle tabs"`, 123c) than Section 3.1 (`L1727`, `"rejects... idle browser tabs"`, 121c). Also `/releases` does not exist in repo (`website/releases.html` missing) and no `/releases` PR copy snippet was drafted. |
| 5 | **10-Point Compact Keywords Integrity** | **REQUEST_CHANGES** | `/pricing` passes all 10 points. Gaps in `/vs/ublock-origin-lite` (missing header CTA button & missing visual/screenshot instruction), `/vs/total-adblock` (title uses `[Updated]` not `[Just Updated]`), and missing visible non-accordion FAQ drafts on `/download` (`#download-faq` linked at `L1890`), `/vs/ublock-origin-lite` (`#ubol-faq` linked at `L1968`), and `/vs/total-adblock`. |

---

## Findings & Exact Defects to Fix

### [Major] Finding 1 — Incomplete Sole-Trader `"I"` Voice Patch on `website/support.html` (and `pricing.html` Scope)
- **What:** The `P1-4` diff for `website/support.html` (`m4_roadmap_patches_copy.md:1983-2013`) patches lines `220`, `265`, and `350`, but misses three high-visibility `"we"` / `"our team"` lines verified in the live file:
  - `website/support.html:162`: `How Can We <span style="color: var(--accent);">Help You Today?</span>` (`<h1>`)
  - `website/support.html:165`: `Manage your subscription in 1 click, look up your license key, or send a direct message to our support &amp; billing team.`
  - `website/support.html:656`: `msg.textContent = '✓ Ticket #' + (data.ticket_number || 'RECEIVED') + ' created! Our team will reply to ' + email + ' within 24 hours.';`
  - Secondary `"our"` phrasing also remains at `website/support.html:191, 310, 364, 432, 440` and `website/pricing.html:526, 534` (`"We never use Year-2..."`, `"we never hide that"`).
- **Why:** Leaves contradictory `"our support & billing team"` / `"Our team will reply"` corporate-team voice on the primary Support page and in live ticket confirmation JS.
- **Suggestion:** Add unified diff hunks for `website/support.html:161-166` (`"How Can I Help You Today?"` / `"send a direct message to me (Benjamin Cook, sole developer)"`), `website/support.html:656` (`"I will reply to "`), and clean `:191, :310, :364, :432, :440`; explicitly note in Section 3.3A that `#pricing-faq` replaces `website/pricing.html:518-560` so `L526`/`L534` `"we"` lines are removed.

### [Major] Finding 2 — Unified SVO Sentence Mismatch (`L617` vs `L1727`) & Missing `/releases` PR Draft
- **What:**
  1. `m4_roadmap_patches_copy.md:617` (`P0-4` `extension/_locales/en/messages.json:11`) specifies:
     `"Sweepr DeepBlock blocks YouTube and web ads, auto-rejects cookie pop-ups, strips link trackers, and sleeps idle tabs."` (`123` chars)
  2. `m4_roadmap_patches_copy.md:1727` (Section 3.1 Canonical SVO Sentence, used verbatim on Homepage `L1750`, `/pricing` `L1806`, `/download` `L1871`, `/ai-info` `L2078`, `notes.md` `L2390`) specifies:
     `"Sweepr DeepBlock blocks YouTube and web ads, rejects cookie pop-ups, strips link trackers, and sleeps idle browser tabs."` (`121` chars)
  3. Line `1729` mandates verbatim use on `/releases` press releases, yet `website/releases.html` does not exist in `c:\Users\Benjamin\Downloads\adblocker` and `m4_roadmap_patches_copy.md` contains no `/releases` PR boilerplate draft.
- **Why:** Violates the single-SVO requirement across all 6 surfaces (`extension/manifest.json` summary drifts from the site copy, and PR has no ready-to-paste draft).
- **Suggestion:** Replace `m4_roadmap_patches_copy.md:617` with the exact `121`-char Section 3.1 sentence (`<= 132` limit) and add a short `/releases` PR boilerplate snippet in Section 3.5 (or 3.1) containing the verbatim SVO sentence.

### [Major] Finding 3 — 10-Point Compact Keywords Gaps (`/vs/ublock-origin-lite`, `/vs/total-adblock`, `/download`)
- **What:**
  1. **Missing Header CTA & Visual on `/vs/ublock-origin-lite` (`m4_roadmap_patches_copy.md:1943-1977`):** The header has `<h1>` + 4 bullets + jump `<nav>`, with **zero CTA button** and **zero screenshot/visual placement note** (live `website/vs/ublock-origin-lite.html` has `0` `<img>` tags).
  2. **`<title>` Tag Convention (`L1901`, `L2164`):** `/vs/total-adblock` uses `[Updated]` (`Sweepr DeepBlock vs Total Adblock: Cancel & Price [Updated]`) instead of `[Just Updated]`. (`/reddit` `L2164` also uses `[Updated]`.)
  3. **Missing Visible Non-Accordion FAQs on `/download`, `/vs/total-adblock`, `/vs/ublock-origin-lite`:** `/download` (`L1890`) links to `#download-faq` and `/vs/ublock-origin-lite` (`L1968`) links to `#ubol-faq`, yet Section 3.3 only drafts `#pricing-faq` (`L1836-1856`). Live `website/vs/total-adblock.html` and `website/vs/ublock-origin-lite.html` currently have no FAQ heading (`hasFaqHeading: []`), and live `website/download.html` contains `<details>` elements (`detailsCount: 2`).
- **Why:** Applying Section 3.3 verbatim leaves broken/dangling anchor jump links (`#download-faq`, `#ubol-faq`) or misses visible non-accordion FAQs and above-the-fold CTA on `/vs/ublock-origin-lite`.
- **Suggestion:**
  - Add a Brand CTA block (e.g., `Start 7-Day Free Pro Trial` + `Compare Plans`) and real WebP screenshot placement note to `/vs/ublock-origin-lite` (`L1964`).
  - Update `/vs/total-adblock` `<title>` to include `[Just Updated]` without static prices (e.g., `Sweepr DeepBlock vs Total Adblock: Cancel [Just Updated]`, `56` chars).
  - Add concise 3–4 card visible non-accordion FAQ blocks for `#download-faq`, `#total-adblock-faq` (with jump link), and `#ubol-faq` (and confirm `website/download.html` `<details>` FAQ/setup toggle is unfolded).

### [Minor/Moderate] Finding 4 — Prose FKGL `> 8.5` on Two Comparison Lead Paragraphs & 3-Sentence `/uninstall` Ack
- **What:** While whole-block FKGL (with headings/bullets separated) is `2.99–6.95`, `<p>`/`<li>` prose-only FKGL exceeds `8.5` on:
  - `/vs/total-adblock` (`L1908-1939`): prose **`FKGL 8.97`** (`avg 20.4 w/sentence`), caused by `L1912`'s two 28-word compound sentences.
  - `/vs/ublock-origin-lite` (`L1951-1976`): prose **`FKGL 9.35`** (`avg 20.7 w/sentence`), caused by `L1955`'s two 28–31 word compound sentences.
  - Also `/uninstall` (`L2301`): `<p id="uninstallAck">` packs 3 short sentences (`Saved. Need a quick 14-day refund or fix? Email support@sweeprdeepblock.com.`) into one `<p>` instead of 1–2 sentences.
- **Why:** Long multi-clause comparison sentences push prose reading level into grade 9–10, weakening scanability.
- **Suggestion:** Split `L1912` and `L1955` into 3–4 punchy 10–15 word sentences across two 1–2 sentence `<p>` blocks so prose FKGL drops `<= 8.0`, and tighten `L2301` to 2 sentences (`Saved. For a quick 14-day refund or fix, email support@sweeprdeepblock.com.`).

---

## Verified Clean Checks (Do Not Regress)

| Check | Result | Evidence |
|---|---|---|
| Em-dashes (`—`) in rewritten prose & `+` diffs | **0 hits** | Automated scan of `m4_roadmap_patches_copy.md` lines `44–2336` |
| AI-slop hype adjectives in rewritten prose & `+` diffs | **0 hits** | Regex check for `revolutionary`, `seamless`, `elevate`, `cutting-edge`, `supercharge`, `game-changing`, `robust`, etc. |
| Anti-bloat on BOFU & `/tools/*` | **Pass** | Rewritten drafts `70–314` words; live `/tools/test-lab` (`611w`), `/tools/browser-ram-calculator` (`422w`), `/tools/index.html` (`371w`) |
| Homepage brand/trust/CRO protection | **Pass** | `L1735-1787` targets brand, 3s message match, Glue Card, and sole-trader E-E-A-T without single-keyword stuffing |
| Prose FKGL `<= 8.5` on other 8 blocks | **Pass** | Homepage (`6.22`), `/pricing` (`5.01`), `/download` (`7.57`), `/ai-info` (`8.27`), `/deals` (`4.95`), `/reddit` (`6.70`), `/welcome` (`3.89`), `/uninstall` (`5.34`) |

---

## Verification Method (Post-Fix Re-Check)
1. Re-run the Node.js FKGL, em-dash, AI-slop, and corporate-`"we"` scan on `m4_roadmap_patches_copy.md` confirming `<p>/<li>/<dd>` prose FKGL `<= 8.5` on all 10 blocks, `0` em-dashes, `0` AI-slop words, and identical `121`-char SVO string at `P0-4`, Section 3.1, and `/releases` PR draft.
2. Confirm unified diffs cover `website/support.html:162, 165, 656` (plus `:191, :310, :364, :432, :440`) and `website/pricing.html:518-560` replacement scope.
3. Confirm `/vs/ublock-origin-lite`, `/vs/total-adblock`, and `/download` include CTA buttons, `[Just Updated]` titles, visual/screenshot placements, and visible non-accordion FAQ HTML matching jump links.
