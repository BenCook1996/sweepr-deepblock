# P1-33 exec notes

LANE /home/claude/wt/L6 (base 93b2dcf). Not committed. No git stash used.

## Files changed (5; +170 / -8)
- server.js (+34): module-level `let zipSha256Cache = null;` after CLEAN_ROUTES; new GET/HEAD route `/download/sweepr-deepblock-extension.zip.sha256` placed directly above the "Resolve target file for static assets" / download-telemetry block. Hashes only the one fixed path `path.join(WEBSITE_DIR, 'sweepr-deepblock-extension.zip')` (exact `pathname ===` match; nothing from the request picks the file). Cached by `size:mtimeMs`. Returns before forwardDownloadTelemetry, so it is never counted as a download. Headers: text/plain, no-cache, X-Robots-Tag noindex nofollow, nosniff.
- website/setup/index.html (+93/-1): h1 per TR-52 ("Sweepr DeepBlock Setup Guides for 17 Browsers"); `<style id="detectedBrowserCss">` after style.css link; detected-browser banner + inline script after `</header>` (detection copied verbatim from nav.js:389-398; bot regex identical). Safari and iOS copy: "The Safari version is in App Store review." No store button for those.
- website/setup/kiwi-browser-android.html (+3/-2): "3 steps" -> "4 steps"; step 1 split into Play button (Get Firefox for Android) then AMO button (Add Sweepr DeepBlock).
- website/setup/ungoogled-chromium-mv3.html (+~20/-3): step 1 and closing CTA now link `/download/sweepr-deepblock-extension.zip` (rel=nofollow, download), label "Download the ZIP"; SHA-256 line (hidden until fetched) + "does not auto-update, check /releases monthly" line; removed old no-update sentence from step 2; checksum script before `</body>`.
- website/setup/chromium-linux-ubuntu.html (+~20/-2): step 2 direct ZIP button (secondary style) + SHA-256 + /releases line; callout link now points at the ZIP; checksum script before `</body>`.

## Deviations from plan
- None in substance. Added one extra comment line in the server route ("Only ever hashes this one fixed path"). Banner HTML was extracted verbatim from plan.md.
- Note: hub `href="/download?install=1"` count is 3 vs 2 at HEAD; the extra one is the plan's hidden static fallback href on `#detectedBrowserStore` (always overwritten before the banner is shown). All other /download?install=1 counts are unchanged on all 4 pages.

## Test results
- node --check server.js: OK. Inline scripts (hub banner, checksum x2) extracted and node --check: 3/3 OK.
- Structural greps: "Get the offline ZIP" 0; direct ZIP hrefs ungoogled 2, chromium 2; data-zip-sha256 2+2; "17 Verified Guides" 0; <title> identical to HEAD; kiwi desktop-only 0; em-dash in added lines 0; .sha256 <a href> 0.
- Route on local :3917: body equals `sha256sum` of the ZIP (2c5aa7d2...7af1); HEAD 200, text/plain, X-Robots-Tag noindex nofollow, Content-Length 97, empty body; `?x=../../server.js` still returns the fixed ZIP hash; `/download/..%2fserver.js.sha256` 403; `/download/foo.zip.sha256` 404.
- Headless Chrome (playwright + google-chrome): /setup with 10 UAs: Chrome, Firefox, Edge, Opera, Vivaldi (1440), Android Chrome -> Play "Get Firefox for Android", Android Firefox -> AMO, iPhone (text + "in App Store review" note, no buttons), desktop Safari (same, no buttons), Googlebot (banner hidden). Buttons 48px, guide links 44px, no horizontal overflow. ungoogled + chromium-linux at 1440 and 390: SHA-256 line visible with the correct hash, ZIP buttons go to the file, P1-14 copy-link bar still visible at 390. Checksum fetch forced to 500 -> SHA line stays hidden. kiwi at 390: step 1 Play, step 2 AMO, sticky "Install Now" visible. 0 fails.
- technical-seo-audit: PASS (100%), 0 broken_internal_link.
- gsc-consolidation-redirect-guard --check --strict: Healthy true.
- node --test extension-fixes / security-20-pentest / trial-and-cmp: 45/46, only E20 fails (Windows-only, ignored per ROLES).
- e2e-seo-master tiers 1-4: 88/93, 4 fail + 1 skip; all 4 failures (T1-28, T2-32, T3-18, T4-09) are ERR_CONNECTION_REFUSED / fetch failed on the :4173 dashboard (not running; known, unrelated).
- Side effects discarded: `git checkout -- data/`, `rm -rf extension/_metadata`. Lane shows only the 5 files above.
