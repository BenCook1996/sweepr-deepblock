# P1-35 review 1

Verdict: APPROVED (status: blocked on the owner filming the 5 clips).

Scope checked: `git -C /home/claude/wt/L5 diff` (9 modified, 3 new files), plan.md, exec.md, TR-63/64/65, BRIEF facts, extension Pro gating.

## Security review of the Range/MIME code (server.js)
Probed a live local server (PORT 39517) with a 60 MB fixture in website/media (removed afterwards):
- Ranges: `bytes=0-99` 206 len 100; `-10` 206 last 10 bytes; `0-` 206 full; end past EOF clamped (`0-99999999999` -> 206 0-59999999); `start>=size`, 15-digit start, `-0`, multi-range, `items=` all 416 with `Content-Range: bytes */size`, `Content-Length: 0`. Regex caps digits at 15 and uses `Number.isSafeInteger`, so no overflow/NaN path to `createReadStream`.
- Byte integrity: a 50 MB range and full/`0-` downloads at 20 MB/s compare identical to the file (the `req.on('close')` destroy does not truncate on Node 22).
- Abort handling: 30 aborted slow range downloads left 0 open fds on the file; server stayed up.
- Traversal / symlinks: `/media/../server.js`, `%2e%2e`, `..%2f` -> 403; `%00` -> 400; symlink to /etc/passwd and to ../../server.js inside website/media -> 403 (existing realpath check runs before serveStaticOptimized; the Range code adds no new path logic). Case variants 404.
- If-None-Match + Range -> 304 (ETag block runs first). `.vtt` served as `text/vtt; charset=utf-8` with nosniff. Cache 1 day + SWR, not immutable.
- Publisher with a hostile VTT (`<script>`, `</p><img onerror>`, quotes, `&`): tags stripped, text escaped, 0 raw tags in output. writeIfChanged is fenced to website/videos and website/faq.

## Checks run by the reviewer
- `node --check` on server.js, both new scripts, technical-seo-audit.mjs, tier1 test: pass. demo-videos.json parses.
- Gate: 0 passing, 5 pending, 0 problems. Publisher `--check` and plain run: 5 PENDING, no file changes.
- `grep -c VideoObject website/videos/*.html`: 0 on all 6 (TR-64). No sitemap/IndexNow/faq/robots/title/h1/meta change. 0 em-dashes.
- Fixture publish in /tmp (6 s clip): INSERTED then UNCHANGED, gate 1 PASS, title/h1/TR-65 line kept.
- technical-seo-audit: PASS line. GSC guard: Healthy true. node --test (3 suites): 45/46, only E20 (Windows-only).
- run-all tiers 1-4: only the 4 known :4173 dashboard failures (T1-28, T2-32, T3-18, T4-09).
- TR-65 copy matches code: PRO_ONLY_SETTINGS has adBlocking, cookieAutoClose, autoRamTamer; prices match BRIEF (7-day trial, no card, £1.99 first month).

## Non-blocking notes (no change required for approval)
1. `If-Range` is ignored: a stale `If-Range` with Range still gets 206. Because the clips keep their file names when re-recorded and cache for 1 day, a browser resuming a partial download could splice old and new bytes. Low risk (owner re-records rarely); a 3-line fix is to serve 200 full when `if-range` is present and not equal to the current ETag. Worth doing before launch day.
2. Malformed or other-unit Range headers get 416; RFC 9110 prefers ignoring them (200 full). Browsers never send these, so it is security-neutral and conservative. Leave as is or switch to ignore later.
3. Hub badge sits inside the card link, so the link's accessible name now starts "Script ready, not filmed yet". Acceptable and honest; it flips to "Video, M:SS" on publish.
