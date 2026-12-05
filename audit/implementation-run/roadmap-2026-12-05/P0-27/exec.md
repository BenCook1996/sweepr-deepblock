# P0-27 exec notes

Lane worktree: /home/claude/wt/L5 (base 2b05393). Not committed. 66 exact-string replacements applied by a checked script (each replacement asserted its expected match count before writing).

## Files changed (15)

| File | Edits |
|---|---|
| website/solutions/fandom-game-wikis-reduce-browser-ram-usage.html | 18 tokens: 13 `v1.4.0`->`v1.4.1` (incl. meta, og, twitter, JSON-LD description), 5 deleted on undated captures (captures h2, 3 alts, 1 figcaption) |
| website/solutions/geeksforgeeks-dev-portals-block-video-ads.html | 11 tokens: 7 swapped, 4 deleted (3 alts, 1 figcaption) |
| website/solutions/1337x-torrent-indexer-block-video-ads.html | 4 tokens swapped (:81, :91, :96, :109) |
| website/pricing.html | :499 "100 live daily updates" -> "100 rules updated over the air each day" |
| website/terms.html | :207 removed " + 391 ABP cosmetic/video filters"; :196 browser parenthetical byte-identical to dbcd1c4 |
| website/fr/index.html | hero lede (fr-AT5), regulatory h2 (fr-AT6), first sentence of regulatory lead (CNIL / loi Informatique et Libertés) |
| scripts/build-localized-eu-hubs.mjs | fr `lead`, `regulatoryTitle`, `regulatoryLead` mirrored (not run) |
| website/glossary/index.html | canvas, SSAI (with Twitch guide link), AudioContext, WebGL mechanism texts; pricing card label |
| scripts/build-glossary-hub.mjs | 4 `mechanism:` strings mirrored as plain text (template literals; not run) |
| website/guides/how-to-stop-facebook-meta-pixel-tracking.html | 229-tag sentence (meta-AT3) |
| website/guides/how-to-block-sponsored-posts-and-crypto-bots-on-x-twitter.html | 229-tag sentence (x-AT3) |
| website/solutions/index.html | h1 + JSON-LD name -> "Ad-block guides for sites and streaming platforms"; "38 verified " removed from 4 descriptions; intro "Select any platform below"; pill 8 -> 10 Solutions |
| website/faq/sweepr-deepblock-vs-ublock-origin-lite.html | lede AT1, paragraphs AT2/AT3, Key Facts h3+ul removed, FAQPage answer text = AT1+AT2+AT3 |
| website/faq/index.html | hub card text -> AT1, plus its FAQPage JSON-LD answer (see deviation) |
| website/setup/floorp-browser-firefox-fork.html | :189 bullet, :209 row (2 cells), :210 first cell, :222 step, :242 answer |

## Deviations from the plan

1. `website/faq/index.html` line 52 FAQPage JSON-LD carried the same false sentence ("Pick free uBlock Origin Lite if you only want Chrome ad blocking...") as the :163 card. Mirrored to AT1 so schema matches visible text. Plan only listed :163.
2. Optional SSAI Twitch link: applied in the HTML (preferred option). Generator gets plain text since it escapes `mechanism`.
3. Optional FKGL spot check not run.

No other deviations. Floorp page had no JSON-LD mirror of :242 (checked).

## Tests

- `node --check` both generator scripts: pass. fr generator number expression yields `36&#8239;019`; `lead` is rendered raw so the entity survives.
- Targeted greps (plan section 4.2): all empty / 0. `1.4.0` count 0 on all 6 pages. Solutions h1 confirmed.
- JSON-LD parse on all 13 changed HTML files: 14 blocks, 0 bad.
- Protected winners (fandom, gfg, 1337x): `<title>`, `<h1>`, canonical identical to HEAD; word-diff shows only version-token changes.
- `node scripts/technical-seo-audit.mjs`: PASS (exit 0).
- `node scripts/schema-pricing-parity-audit.mjs`: 0 errors, 13 warnings (pre-existing £19/£99/£217 context warnings on /pricing and /vs/total-adblock; none on edited copy).
- `node scripts/gsc-consolidation-redirect-guard.mjs --check --strict`: Healthy, exit 0.
- `node --test` extension-fixes, security-20-pentest, trial-and-cmp: 45/46 pass; 1 fail = E20 (needs powershell/Windows, ignored per ROLES).
- Side effects cleaned: `git checkout -- data/`, `rm -rf extension/_metadata`.

## Notes for reviewer/owner

- Merge overlaps as in the plan: 1337x :96 (L1 d163eda deletes it, keep deletion), fandom :221/:222 adjacent to P0-28.
- `website/benchmarks.html:323` "391" left alone (out of scope).
- Generator `scripts/build-localized-eu-hubs.mjs:563` still says "CNIL Article 82" in the consolidated-page lead (other context, not edited per plan).

## Iteration 1

Fixed review-1 issue 1 (1/1):
- `website/solutions/threads-web-feed-stop-malvertising-popunders.html:186`: replaced the "strips fbclid, igshid, and 18 other parameters..." text after `</strong> ` with critic-approved final threads-AT4: "<code>fbclid</code>, <code>igshid</code> and the other tracking tags (229 in total) are removed when you click, so the next site cannot use <code>fbclid</code> to tie your visit to your Meta account." The `<strong>` label is kept. Nothing else on the page changed (1 line, +1/-1).

Tests:
- `grep -rnE "18 other parameters|14 other click IDs" website`: no matches.
- `node scripts/technical-seo-audit.mjs`: PASS, exit 0.
- No data/ or extension/_metadata side effects.
