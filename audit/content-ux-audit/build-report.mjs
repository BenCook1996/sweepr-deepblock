// Builds ../sweepr-audit-report.html from the files in .audit-cache/ only.
// Usage: node .audit-cache/build-report.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CACHE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(CACHE, '..', 'sweepr-audit-report.html');
const COMMIT = '7fb1505';
const BRANCH = 'owner-decisions';
const AUDIT_DATE = '5 Dec 2026';
const BASE_COMMIT = '9cff722';
const BASE_BRANCH = 'audit-regrade-2026-12-04';
const BASE_DATE = '4 Dec 2026';
const IMPL = fs.existsSync(path.join(CACHE, 'implementation.json')) ? JSON.parse(fs.readFileSync(path.join(CACHE, 'implementation.json'), 'utf8')) : null;

const rd = (n) => JSON.parse(fs.readFileSync(path.join(CACHE, n), 'utf8'));
const summary = rd('summary.json');
const manifest = rd('manifest.json');
const scorecards = rd('scorecards.json');
const actions = rd('actions.json').actions;
const consistency = rd('consistency.json').inconsistencies;
const journeys = rd('journeys.json');
const tribunal = rd('tribunal.json').rulings;
const verification = rd('verification.json');
const registry = rd('protected-registry.json');
const digest = fs.readFileSync(path.join(CACHE, 'render-digest.md'), 'utf8');
const spec = fs.readFileSync(path.join(CACHE, 'spec.md'), 'utf8');

// Rubric definitions straight from spec.md section 3.
const rubric = [];
for (const m of spec.matchAll(/^- \*\*([A-F]) \(([^)]+)\):\*\* (.+)$/gm)) rubric.push({ g: m[1], name: m[2], def: m[3].trim() });

const decode = (s) => s == null ? s : String(s).replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// Pages: manifest order, page JSON trimmed (rounds array -> count; first draft dropped).
const pages = manifest.pages.map((mp) => {
  const p = rd(path.join('pages', mp.slug + '.json'));
  return {
    slug: p.slug, url: p.url, file: p.file, kind: mp.kind, group: mp.group, title: decode(mp.title), h1: decode(mp.h1),
    inSitemap: mp.inSitemap, protectedWinner: mp.protectedWinner, held: mp.heldBehindPruneGate,
    grade: p.grade, gradeRationale: p.gradeRationale, pillarGrades: p.pillarGrades, summary: p.summary,
    aiTells: p.aiTells.map((t) => ({
      id: t.id, loc: t.location, el: t.element, type: t.type, swap: t.swapTestFail,
      before: t.before, final: t.final, note: t.iterationNote, rounds: (t.rounds || []).length,
    })),
    proofOfWork: p.proofOfWork, contentIssues: p.contentIssues.filter((x) => x.status !== 'Pass'),
    uxLawIssues: p.uxLawIssues.filter((x) => x.status !== 'Pass'), responsive: p.responsive,
    privacyPricing: p.privacyPricing, lifecycle: p.lifecycle, technicalSeo: p.technicalSeo,
    deleteList: p.deleteList, registryConflicts: p.registryConflicts, actions: p.actions,
    baselineGrade: p.baselineGrade || p.grade, gradeHistory: p.gradeHistory || [], resolved: p.resolved || [],
  };
});
if (pages.length !== 142) throw new Error('expected 142 pages, got ' + pages.length);

const digestLines = digest.split('\n').filter((l) => /^(#|- )/.test(l));

const data = {
  meta: { commit: COMMIT, branch: BRANCH, date: AUDIT_DATE, baseCommit: BASE_COMMIT, baseBranch: BASE_BRANCH, baseDate: BASE_DATE, counts: manifest.counts, notInRepo: manifest.notInRepo, notPages: manifest.notPages },
  rubric, summary, scorecards, actions, consistency, journeys, tribunal,
  verification: {
    checked: verification.checked, evidenceSpotChecks: verification.evidenceSpotChecks, evidenceCorrected: verification.evidenceCorrected,
    gradesLowered: verification.gradesLowered.length, gradesRaised: verification.gradesRaised.length,
    vagueFixesRewritten: verification.vagueFixesRewritten, verdict: verification.verdict,
  },
  registry: { protectedWinners: registry.protectedWinners, held: registry.pruneGateHeldRoutes, changelog: registry.changelog.length, seo: registry.seo.length, crm: registry.crmHooks.length },
  digest: digestLines, pages, impl: IMPL,
};
const json = JSON.stringify(data).replace(/<\//g, '<\\/').replace(/<!--/g, '<\\!--');

const CSS = `
:root{--fg:#1f2328;--muted:#57606a;--line:#d0d7de;--bg:#fff;--soft:#f6f8fa;--accent:#1d4ed8;--accent-soft:#e8eefc;
--gA:#15803d;--gB:#0f766e;--gC:#fcd34d;--gCfg:#422006;--gD:#c2410c;--gF:#b91c1c}
*{box-sizing:border-box}
.stp{display:inline-block;padding:1px 8px;border-radius:999px;font-size:.8rem;font-weight:700;border:1px solid}.stp-done{background:#dcfce7;color:#14532d;border-color:#86efac}.stp-blocked{background:#fef3c7;color:#713f12;border-color:#fcd34d}.stp-partial{background:#e0f2fe;color:#0c4a6e;border-color:#7dd3fc}.stp-in_progress{background:#ede9fe;color:#3b0764;border-color:#c4b5fd}.stp-todo{background:#f6f8fa;color:#57606a;border-color:#d0d7de}.progress{height:10px;background:#eef1f4;border-radius:999px;overflow:hidden;display:flex}.progress span{display:block;height:100%}.impl-note{border-left:3px solid #86efac;background:#f0fdf4;padding:8px 12px;margin:8px 0;border-radius:4px;font-size:.92rem}
html{scroll-behavior:auto;-webkit-text-size-adjust:100%}
body{overflow-wrap:break-word;margin:0;font:16px/1.55 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;color:var(--fg);background:var(--bg)}
a{color:var(--accent)} a:hover{text-decoration-thickness:2px}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.wrap{max-width:1200px;margin:0 auto;padding:0 20px}
header.top{border-bottom:1px solid var(--line);padding:28px 0 18px}
header.top h1{margin:0 0 6px;font-size:1.75rem;line-height:1.2}
.sub{color:var(--muted);margin:0;font-size:.95rem}
nav.sect{position:sticky;top:0;z-index:20;background:#fff;border-bottom:1px solid var(--line)}
nav.sect ul{list-style:none;margin:0 auto;padding:0 20px;max-width:1200px;display:flex;gap:4px;overflow-x:auto;white-space:nowrap}
nav.sect a{display:inline-block;padding:12px 10px;text-decoration:none;color:var(--fg);font-size:.92rem;border-bottom:3px solid transparent;min-height:44px}
nav.sect a.on{border-bottom-color:var(--accent);color:var(--accent);font-weight:600}
section.s{padding:36px 0 12px;border-bottom:1px solid var(--line);scroll-margin-top:52px}
h2{font-size:1.45rem;margin:0 0 14px}
h3{font-size:1.12rem;margin:26px 0 10px}
h4{font-size:1rem;margin:18px 0 6px}
p{margin:0 0 10px}
.muted{color:var(--muted)}
.small{font-size:.88rem}
.badge{display:inline-flex;align-items:center;justify-content:center;min-width:1.9em;height:1.9em;padding:0 .4em;border-radius:6px;font-weight:700;color:#fff;font-size:.95rem;flex:none}
.badge.lg{min-width:2.6em;height:2.6em;font-size:1.5rem;border-radius:8px}
.badge.xl{min-width:3.4em;height:3.4em;font-size:2.2rem;border-radius:10px}
.gA{background:var(--gA)}.gB{background:var(--gB)}.gC{background:var(--gC);color:var(--gCfg)}.gD{background:var(--gD)}.gF{background:var(--gF)}
.pill{display:inline-block;padding:1px 8px;border-radius:999px;font-size:.8rem;font-weight:600;border:1px solid;white-space:nowrap}
.st-Fail,.r-High,.v-Reject{color:#9a1c1c;border-color:#e3a3a3;background:#fdf0f0}
.st-Needs,.r-Med,.v-AwG{color:#7a3e00;border-color:#e6bb85;background:#fdf5ea}
.st-Pass,.r-Low,.v-Approve{color:#14652f;border-color:#9ccfaa;background:#eef8f1}
.pri{color:#fff;border-color:transparent}.pri-P0{background:#9a1c1c}.pri-P1{background:#7a3e00}.pri-P2{background:#3d4752}
.tag{display:inline-block;padding:1px 7px;border-radius:4px;background:var(--soft);border:1px solid var(--line);font-size:.8rem;color:var(--muted);max-width:100%;overflow-wrap:anywhere}
.grid{display:grid;gap:14px}
.g2{grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))}
.g3{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.g6{grid-template-columns:repeat(auto-fit,minmax(min(160px,100%),1fr))}
.card{border:1px solid var(--line);border-radius:8px;padding:14px 16px;background:#fff;min-width:0}
.card.soft{background:var(--soft)}
.hero{display:flex;gap:22px;align-items:center;flex-wrap:wrap;margin-bottom:18px}
.hero .txt{flex:1 1 320px;min-width:0}
.pillars{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(190px,100%),1fr));gap:12px;margin:12px 0 20px}
.pillar{display:flex;gap:12px;align-items:center;border:1px solid var(--line);border-radius:8px;padding:10px 12px}
.pillar .n{font-size:.9rem;line-height:1.3;min-width:0;overflow-wrap:anywhere}
.metric .v{font-size:1.8rem;font-weight:700;line-height:1.1}
.metric .l{font-size:.9rem;color:var(--muted)}
.metric .x{font-size:.82rem;color:var(--muted);margin-top:4px}
.rubric dt{font-weight:600;display:flex;gap:8px;align-items:center;margin-top:8px}
.rubric dd{margin:2px 0 0 0;font-size:.92rem;color:var(--muted)}
ol.top5{padding-left:0;list-style:none;counter-reset:t}
ol.top5>li{border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin-bottom:10px}
.lbl{font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin-right:6px}
.tbl{overflow-x:auto;border:1px solid var(--line);border-radius:8px;max-width:100%}
table{border-collapse:collapse;width:100%;font-size:.9rem}
th,td{text-align:left;vertical-align:top;padding:8px 10px;border-bottom:1px solid var(--line)}
th{background:var(--soft);font-weight:600;white-space:nowrap}
tbody tr:last-child td{border-bottom:0}
td ul{margin:0;padding-left:18px}
.filters{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:flex-end;margin:8px 0 12px;padding:12px;border:1px solid var(--line);border-radius:8px;background:var(--soft)}
.filters label{display:flex;flex-direction:column;font-size:.8rem;font-weight:600;color:var(--muted);gap:3px;min-width:0}
select,input[type=search]{font:inherit;font-size:.92rem;padding:7px 9px;border:1px solid #8c959f;border-radius:6px;background:#fff;color:var(--fg);min-height:40px;max-width:100%}
input[type=search]{width:240px}
button{font:inherit;cursor:pointer}
.btn{border:1px solid #8c959f;background:#fff;color:var(--fg);border-radius:6px;padding:7px 12px;min-height:40px;font-size:.9rem}
.btn:hover{background:var(--soft)}
.count{font-size:.88rem;color:var(--muted);margin:0 0 8px}
.chips{display:flex;flex-wrap:wrap;gap:6px}
.chips button{border:1px solid #8c959f;background:#fff;border-radius:999px;padding:5px 12px;min-height:36px;font-size:.88rem;color:var(--fg)}
.chips button[aria-pressed=true]{background:var(--accent);border-color:var(--accent);color:#fff}
.timeline{list-style:none;margin:0;padding:0 0 0 18px;border-left:3px solid var(--line)}
.timeline>li{position:relative;margin:0 0 14px;padding-left:12px}
.timeline>li::before{content:"";position:absolute;left:-27px;top:6px;width:13px;height:13px;border-radius:50%;background:#fff;border:3px solid var(--accent)}
.kv{margin:4px 0;font-size:.92rem}
.ruling{border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin-bottom:12px;scroll-margin-top:60px}
.ruling .head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:6px}
.roles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:10px;margin-top:8px}
.role{border-left:3px solid var(--line);padding:2px 0 2px 10px;font-size:.92rem;min-width:0}
.role.ch{border-color:#9a1c1c}.role.de{border-color:#0f766e}.role.ju{border-color:var(--accent)}
.pcard{border:1px solid var(--line);border-radius:8px;margin-bottom:10px;scroll-margin-top:60px}
.pcard>h3{margin:0;font-size:1rem}
.pcard .toggle{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;background:#fff;border:0;border-radius:8px;padding:12px 14px;color:var(--fg)}
.pcard .toggle:hover{background:var(--soft)}
.pcard .toggle .meta{flex:1;min-width:0}
.pcard .toggle .u{font-weight:600;word-break:break-all}
.pcard .toggle .f{font-size:.82rem;color:var(--muted);word-break:break-all;font-weight:400}
.pcard .toggle .sm{font-size:.88rem;font-weight:400;color:var(--fg);margin-top:3px}
.pcard .chev{flex:none;font-size:.85rem;color:var(--muted);padding-top:4px}
.pbody{padding:4px 16px 16px;border-top:1px solid var(--line);min-width:0}
.pair{border:1px solid var(--line);border-radius:6px;margin:8px 0;padding:8px 10px;font-size:.92rem}
.pair .bf{color:#57606a;text-decoration:line-through;text-decoration-color:#b0b7bf}
.pair .fn{font-weight:500}
.pair .del{color:#9a1c1c;font-weight:600}
.pair .nt{font-size:.85rem;color:var(--muted);margin-top:4px}
.pair .hd{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:.8rem;color:var(--muted);margin-bottom:4px;word-break:break-all}
.issue{padding:6px 0;border-bottom:1px dashed var(--line);font-size:.92rem}
.issue:last-child{border-bottom:0}
.ev{font-size:.84rem;color:var(--muted);word-break:break-word}
code,.mono{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:.85em;word-break:break-word}
.note{border-left:4px solid var(--accent);background:var(--accent-soft);padding:12px 16px;border-radius:0 8px 8px 0;font-size:.93rem}
.note ul{margin:6px 0 0;padding-left:18px}
.hide{display:none!important}
.act{border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin-bottom:10px}
.act .head{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.act h4{margin:6px 0}
.linkbtn{background:none;border:0;padding:0;color:var(--accent);text-decoration:underline;font-size:inherit;text-align:left;word-break:break-all}
footer{padding:24px 0 40px;color:var(--muted);font-size:.85rem}
.dist{display:flex;gap:8px;flex-wrap:wrap;align-items:center;font-size:.9rem}
@media (max-width:600px){header.top h1{font-size:1.4rem}.badge.xl{font-size:1.8rem}input[type=search]{width:100%}.filters label{flex:1 1 140px}.filters label.wide{flex:1 1 100%}}
@media print{nav.sect,.filters,.noprint{display:none!important}section.s{border:0;padding-top:16px}.pcard,.ruling,.act,.card{break-inside:avoid}a{color:inherit}.tbl{overflow:visible}body{font-size:11pt}.pcard .chev{display:none}}
`;

// ---- Client code (serialised with Function.prototype.toString) ----
function client() {
  const D = JSON.parse(document.getElementById('data').textContent);
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const G = (g) => `<span class="badge g${esc(g)}" aria-label="Grade ${esc(g)}">${esc(g)}</span>`;
  const GL = (g, cls) => `<span class="badge ${cls} g${esc(g)}" aria-label="Grade ${esc(g)}">${esc(g)}</span>`;
  const stCls = (s) => (s === 'Fail' ? 'st-Fail' : s === 'Pass' ? 'st-Pass' : 'st-Needs');
  const ST = (s) => `<span class="pill ${stCls(s)}">${esc(s)}</span>`;
  const RISK = (r) => `<span class="pill r-${esc(r)}">Drop-off risk: ${esc(r)}</span>`;
  const vCls = (v) => (v === 'Reject' ? 'v-Reject' : v === 'Approve' ? 'v-Approve' : 'v-AwG');
  const VB = (v) => `<span class="pill ${vCls(v)}">${esc(v)}</span>`;
  const PRI = (p) => `<span class="pill pri pri-${esc(p)}">${esc(p)}</span>`;
  const fmt = (n) => Number(n).toLocaleString('en-GB');
  const pageBySlug = new Map(D.pages.map((p, i) => [p.slug, i]));
  const PL = (slug) => pageBySlug.has(slug)
    ? `<a href="#page-${esc(slug)}" data-jump="${esc(slug)}">${esc(D.pages[pageBySlug.get(slug)].url)}</a>`
    : `<span class="mono">${esc(slug)}</span>`;
  const TL = (id) => id ? `<a href="#tr-${esc(id)}" data-tr="${esc(id)}">${esc(id)}</a>` : '';
  const pillarName = Object.fromEntries(D.summary.pillars.map((p) => [p.id, p.name]));
  const opts = (vals, all) => `<option value="">${esc(all)}</option>` + vals.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
  const uniq = (a) => [...new Set(a)];
  const S = D.summary, M = S.metrics;

  // ---------- Header / method ----------
  $('#hdr').innerHTML = `Audit of the repository at commit <span class="mono">${esc(D.meta.baseCommit)}</span> on branch <span class="mono">${esc(D.meta.baseBranch)}</span>, ${esc(D.meta.baseDate)}, rendered at 1440/768/390 on a local server. Re-graded after the roadmap run at commit <span class="mono">${esc(D.meta.commit)}</span> on branch <span class="mono">${esc(D.meta.branch)}</span>, ${esc(D.meta.date)} (not deployed; no re-render).`;

  const STL = { done: 'Done', blocked: 'Blocked (owner step)', partial: 'Partly done', in_progress: 'In progress', todo: 'Not started' };
  const STP = (st) => `<span class="stp stp-${esc(st || 'todo')}">${esc(STL[st || 'todo'] || st)}</span>`;
  function implPanel() {
    const I = D.impl; if (!I) return '';
    const c = { done: 0, blocked: 0, partial: 0, in_progress: 0, todo: 0 };
    D.actions.forEach((a) => { c[a.status || 'todo'] = (c[a.status || 'todo'] || 0) + 1; });
    const n = D.actions.length, w = (k) => (100 * c[k] / n).toFixed(2) + '%';
    const b = I.baseline || {};
    return `<div class="card soft" id="impl-panel" style="margin:16px 0"><h3 style="margin-top:0">Implementation progress (roadmap run started ${esc(I.startedAt || '')})</h3>
    <div class="progress" role="img" aria-label="${c.done} done, ${c.partial} partly done, ${c.blocked} blocked, ${c.in_progress} in progress, ${c.todo} not started of ${n}"><span style="width:${w('done')};background:#16a34a"></span><span style="width:${w('partial')};background:#38bdf8"></span><span style="width:${w('blocked')};background:#f59e0b"></span><span style="width:${w('in_progress')};background:#a78bfa"></span></div>
    <p class="small" style="margin:8px 0">${STP('done')} ${c.done} &nbsp; ${STP('partial')} ${c.partial} &nbsp; ${STP('blocked')} ${c.blocked} &nbsp; ${STP('in_progress')} ${c.in_progress} &nbsp; ${STP('todo')} ${c.todo} &nbsp;of ${n} actions. Last updated ${esc(I.updatedAt || '')}.</p>
    ${b.overallGrade ? `<p class="small" style="margin:0">4 Dec baseline: overall ${G(b.overallGrade)}, pages ${['A','B','C','D','F'].map((g) => `${g} ${fmt((b.gradeDistribution || {})[g] || 0)}`).join(', ')} (mean ${esc(b.meanPageGpa)}). Current: overall ${G(S.overallGrade)}, pages ${['A','B','C','D','F'].map((g) => `${g} ${fmt((S.gradeDistribution || {})[g] || 0)}`).join(', ')} (mean ${esc(M.meanPageGpa)}). Pages re-graded so far: ${fmt(D.pages.filter((p) => p.gradeHistory.length).length)}.</p>` : ''}
    ${I.note ? `<p class="small" style="margin:6px 0 0">${esc(I.note)}</p>` : ''}</div>`;
  }

  // ---------- 1. Executive ----------
  const rubricHtml = `<dl class="rubric">${D.rubric.map((r) => `<dt>${G(r.g)} ${esc(r.name)}</dt><dd>${esc(r.def)}</dd>`).join('')}</dl>`;
  const rd = M.roundsDistribution;
  const metrics = [
    ['Pages audited', fmt(M.pagesAudited), `${fmt(D.meta.counts.staticHtml)} HTML files + ${M.pagesAudited - D.meta.counts.staticHtml} SSR/error/extension/app pages`],
    ['AI tells found', fmt(M.aiTellsFound), 'Each logged with location and a final rewrite'],
    ['Competitor Swap Test failures', fmt(M.swapTestFailures), 'Copy a rival could publish unchanged'],
    ['Content pieces iterated', fmt(M.contentPiecesIterated), `Editorial Critic rounds: 1 round ${fmt(rd['1'])}, 2 rounds ${fmt(rd['2'])}, 3 rounds ${fmt(rd['3'])}`],
    ['UX law violations', fmt(M.uxLawViolations), 'Fail or Needs Work findings across the 34 laws'],
    ['Changelog conflicts resolved', fmt(M.changelogConflictsResolved), `In ${fmt(M.tribunalClusters)} tribunal clusters: ${fmt(M.tribunalVerdicts['Approve'])} Approve, ${fmt(M.tribunalVerdicts['Approve with Guardrails'])} Approve with Guardrails, ${fmt(M.tribunalVerdicts['Reject'])} Reject`],
  ];
  const gd = S.gradeDistribution;
  $('#exec-body').innerHTML = `
  <div class="hero">${GL(S.overallGrade, 'xl')}<div class="txt"><p class="lbl">Overall site grade${S.baseline ? ` <span class="small muted" style="text-transform:none;letter-spacing:0">(${esc(S.baseline.date)} baseline: ${esc(S.baseline.overallGrade)})</span>` : ''}</p><p>${esc(S.overallRationale)}</p>
  <div class="dist"><span class="lbl">Page grades</span>${['A', 'B', 'C', 'D', 'F'].map((g) => `${G(g)} <span>${fmt(gd[g] || 0)}</span>`).join(' ')}<span class="muted small">mean ${esc(M.meanPageGpa)} on A=4..F=0</span></div>${S.baseline ? `<details><summary class="small">${esc(S.baseline.date)} baseline overall grade ${esc(S.baseline.overallGrade)}: original rationale</summary><p class="small">${esc(S.baseline.overallRationale)}</p></details>` : ''}</div></div>
  ${implPanel()}
  ${S.baseline ? `<h3>Baseline vs current grades</h3><div class="tbl"><table id="bvc" style="min-width:0;width:100%"><caption class="small muted" style="text-align:left;caption-side:top">Baseline ${esc(S.baseline.date)} at ${esc(S.baseline.commit)}; current ${esc((S.history || []).slice(-1)[0]?.date || '')} at ${esc(D.meta.commit)}. Blocked and owner-pending actions count as open.</caption><thead><tr><th scope="col">Measure</th><th scope="col">Baseline</th><th scope="col">Current</th></tr></thead><tbody>
    <tr><th scope="row">Overall site grade</th><td>${G(S.baseline.overallGrade)}</td><td>${G(S.overallGrade)}</td></tr>
    ${S.pillars.map((p) => `<tr><th scope="row" style="white-space:normal">Pillar ${esc(p.id)}<br><span class="small muted" style="font-weight:400">${esc(p.name)}</span></th><td>${G(p.baselineGrade || p.grade)}</td><td>${G(p.grade)}</td></tr>`).join('')}
    <tr><th scope="row" style="white-space:normal">Page grades (A / B / C / D / F)</th><td class="mono" style="white-space:normal">${['A','B','C','D','F'].map((g) => fmt(S.baseline.gradeDistribution[g] || 0)).join(' / ')}</td><td class="mono" style="white-space:normal">${['A','B','C','D','F'].map((g) => fmt(gd[g] || 0)).join(' / ')}</td></tr>
    <tr><th scope="row" style="white-space:normal">Mean page grade (A=4..F=0)</th><td>${esc(S.baseline.meanPageGpa)}</td><td>${esc(M.meanPageGpa)}</td></tr>
  </tbody></table></div>` : ''}
  <h3>Pillar grades</h3>
  <div class="pillars">${S.pillars.map((p) => `<a class="pillar" href="#pillar-${esc(p.id)}" style="text-decoration:none;color:inherit">${GL(p.grade, 'lg')}<span class="n"><strong>Pillar ${esc(p.id)}</strong>${p.baselineGrade ? ` <span class="small muted">(was ${esc(p.baselineGrade)})</span>` : ''}<br>${esc(p.name)}</span></a>`).join('')}</div>
  <div class="grid g2"><div class="card soft"><h3 style="margin-top:0">Grading rubric (strict)</h3>${rubricHtml}</div>
  <div><h3 style="margin-top:0">Summary metrics</h3><div class="grid g3">${metrics.map((m) => `<div class="card metric"><div class="v">${m[1]}</div><div class="l">${esc(m[0])}</div><div class="x">${esc(m[2])}</div></div>`).join('')}</div></div></div>
  <h3>Top 5 highest-impact fixes</h3>
  <ol class="top5">${S.top5.map((t) => `<li><div class="act-head"><span class="badge" style="background:var(--accent)">${esc(t.rank)}</span> <strong>${esc(t.title)}</strong> ${t.actionId ? `<a href="#act-${esc(t.actionId)}" data-act="${esc(t.actionId)}" class="small">${esc(t.actionId)}</a>` : ''}</div>
    <p class="kv"><span class="lbl">Why</span>${esc(t.why)}</p><p class="kv"><span class="lbl">Fix</span>${esc(t.fix)}</p>
    <p class="kv small"><span class="lbl">Pages</span>${t.pages.map(PL).join(', ')}</p></li>`).join('')}</ol>
  <h3>Cross-page inconsistencies log</h3>
  <p class="count" id="cx-count"></p>
  <div class="tbl"><table><thead><tr><th scope="col">ID</th><th scope="col" aria-sort="descending" id="cx-sort-th"><button class="linkbtn" id="cx-sort" style="color:inherit;font-weight:600">Severity <span id="cx-dir">(High first)</span></button></th><th scope="col">Topic</th><th scope="col">Variants found</th><th scope="col">Canonical fact</th><th scope="col">Fix</th></tr></thead><tbody id="cx-body"></tbody></table></div>`;
  const sevRank = { High: 3, Med: 2, Medium: 2, Low: 1 };
  let cxDesc = true;
  function drawCx() {
    const rows = D.consistency.map((c, i) => [c, i]).sort((a, b) => ((sevRank[b[0].severity] || 0) - (sevRank[a[0].severity] || 0)) * (cxDesc ? 1 : -1) || a[1] - b[1]);
    $('#cx-body').innerHTML = rows.map(([c]) => `<tr><td class="mono">${esc(c.id)}</td><td><span class="pill r-${esc(c.severity === 'Medium' ? 'Med' : c.severity)}">${esc(c.severity)}</span></td><td><strong>${esc(c.topic)}</strong></td>
      <td style="min-width:300px"><ul>${c.variants.map((v) => `<li>${esc(v.value)}<div class="ev">${v.locations.map(esc).join('; ')}</div></li>`).join('')}</ul></td>
      <td style="min-width:220px">${esc(c.canonical)}</td><td style="min-width:260px">${esc(c.fix)}</td></tr>`).join('');
    $('#cx-dir').textContent = cxDesc ? '(High first)' : '(Low first)';
    $('#cx-sort-th').setAttribute('aria-sort', cxDesc ? 'descending' : 'ascending');
    $('#cx-count').textContent = `${D.consistency.length} contradictions across routes. Sort by severity with the column button.`;
  }
  drawCx();
  $('#cx-sort').addEventListener('click', () => { cxDesc = !cxDesc; drawCx(); });

  // ---------- 2. Pillars & scorecards ----------
  $('#pillars-body').innerHTML = S.pillars.map((p) => `<div class="card" id="pillar-${esc(p.id)}" style="margin-bottom:12px;scroll-margin-top:60px">
    <div style="display:flex;gap:12px;align-items:center">${GL(p.grade, 'lg')}<h3 style="margin:0">Pillar ${esc(p.id)}: ${esc(p.name)}</h3></div>
    <p style="margin-top:10px">${esc(p.rationale)}</p>${p.baselineRationale ? `<details><summary class="small">${esc(S.baseline.date)} baseline grade ${esc(p.baselineGrade)}: original rationale</summary><p class="small">${esc(p.baselineRationale)}</p></details>` : ''}<p class="small muted">Mean per-page pillar score ${esc(M.pillarMeans[p.id])} (A=4..F=0)${M.pillarMeansBasis ? '; ' + esc(M.pillarMeansBasis) : ''}</p>
    <h4>Systemic patterns</h4><ul>${p.systemicPatterns.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');

  function scorecard(rootId, rows, key) {
    const root = $('#' + rootId);
    const cats = uniq(rows.map((r) => r.category));
    root.innerHTML = `<div class="filters" role="group" aria-label="Filters"><label>Category<select data-f="cat">${opts(cats, 'All categories')}</select></label>
      <label>Status<select data-f="st">${opts(['Pass', 'Needs Work', 'Fail'], 'All statuses')}</select></label></div>
      <p class="count" aria-live="polite"></p>
      <div class="tbl"><table><thead><tr><th scope="col">${key}</th><th scope="col">Category</th><th scope="col">Status</th><th scope="col">Pages affected</th><th scope="col">Worst examples</th><th scope="col">Fix</th></tr></thead><tbody></tbody></table></div>`;
    const tb = $('tbody', root), cnt = $('.count', root), fc = $('[data-f=cat]', root), fs = $('[data-f=st]', root);
    tb.innerHTML = rows.map((r) => `<tr data-cat="${esc(r.category)}" data-st="${esc(r.status)}"><td style="min-width:160px"><strong>${esc(r.name)}</strong><div class="ev">${esc(r.rationale)}</div></td>
      <td class="small">${esc(r.category)}</td><td>${ST(r.status)}</td><td>${fmt(r.pagesAffected)}${r.fails ? `<div class="ev">${fmt(r.fails)} Fail</div>` : ''}</td>
      <td style="min-width:260px"><ul>${(r.worstExamples || []).map((e) => `<li>${PL(e.slug)}<div class="ev">${esc(e.evidence)}</div></li>`).join('')}</ul></td>
      <td style="min-width:240px">${esc(r.fix)}</td></tr>`).join('');
    const apply = () => {
      let n = 0;
      tb.querySelectorAll('tr').forEach((tr) => {
        const ok = (!fc.value || tr.dataset.cat === fc.value) && (!fs.value || tr.dataset.st === fs.value);
        tr.classList.toggle('hide', !ok); if (ok) n++;
      });
      const by = (s) => rows.filter((r) => r.status === s).length;
      cnt.textContent = `Showing ${n} of ${rows.length}. Overall: ${by('Fail')} Fail, ${by('Needs Work')} Needs Work, ${by('Pass')} Pass.`;
    };
    fc.addEventListener('change', apply); fs.addEventListener('change', apply); apply();
  }
  scorecard('sc-principles', D.scorecards.principles, 'Principle');
  scorecard('sc-laws', D.scorecards.laws, 'Law');

  // ---------- 3. Lifecycle & journeys ----------
  const J = D.journeys;
  $('#life-body').innerHTML = `<h3>6-stage SaaS lifecycle scorecard</h3>
  <div class="grid g6" style="margin-bottom:12px">${J.lifecycle.map((l) => `<a class="pillar" href="#life-${esc(l.stage.replace(/\W+/g, '-'))}" style="text-decoration:none;color:inherit">${GL(l.grade, 'lg')}<span class="n"><strong>${esc(l.stage)}</strong></span></a>`).join('')}</div>
  ${J.lifecycle.map((l) => `<div class="card" id="life-${esc(l.stage.replace(/\W+/g, '-'))}" style="margin-bottom:10px;scroll-margin-top:60px"><div style="display:flex;gap:10px;align-items:center">${G(l.grade)}<h4 style="margin:0">${esc(l.stage)}</h4></div>
    ${l.findings.map((f) => `<div class="issue"><strong>${esc(f.issue)}</strong><div class="ev">${esc(f.evidence)}</div><div><span class="lbl">Fix</span>${esc(f.fix)}</div></div>`).join('')}</div>`).join('')}
  <h3>SaaS concepts</h3>
  <div class="grid g2">${J.saasConcepts.map((c) => `<div class="card"><div style="display:flex;gap:10px;align-items:center">${G(c.grade)}<h4 style="margin:0">${esc(c.concept)}</h4></div>
    <p style="margin-top:8px">${esc(c.finding)}</p><p class="ev">${esc(c.evidence)}</p><p class="kv"><span class="lbl">Fix</span>${esc(c.fix)}</p></div>`).join('')}</div>
  <h3>End-to-end journeys</h3>
  ${J.journeys.map((j) => `<div class="card" style="margin-bottom:14px"><div style="display:flex;gap:10px;align-items:center;margin-bottom:12px">${GL(j.grade, 'lg')}<h4 style="margin:0">${esc(j.name)}</h4>
    <span class="muted small">${j.steps.length} steps; ${j.steps.filter((s) => s.dropOffRisk === 'High').length} high-risk</span></div>
    <ol class="timeline">${j.steps.map((s) => `<li><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><strong>Step ${esc(s.step)}</strong> ${RISK(s.dropOffRisk)}</div>
      <div class="ev mono">${esc(s.page)}</div><p class="kv"><span class="lbl">User sees</span>${esc(s.whatUserSees)}</p>
      <p class="kv"><span class="lbl">Friction</span>${esc(s.friction)}</p><p class="kv"><span class="lbl">Fix</span>${esc(s.fix)}</p></li>`).join('')}</ol></div>`).join('')}`;

  // ---------- 4. Tribunal ----------
  const TV = ['Approve', 'Approve with Guardrails', 'Reject'];
  $('#trib-body').innerHTML = `<p>Every proposed fix that touched a protected title, h1, meta, slug, canonical, schema, analytics event or CRM hook went to a three-role tribunal. The Challenger argues for the change, the Defender argues from the changelog (exact reference shown), and the Judge issues a binding verdict. ${fmt(M.changelogConflictsResolved)} page-level conflicts were grouped into ${fmt(D.tribunal.length)} clusters.</p>
  <div class="filters" role="group" aria-label="Tribunal filters"><label>Verdict<select id="tr-f">${opts(TV, 'All verdicts')}</select></label>
  <label class="wide">Search rulings<input type="search" id="tr-q" placeholder="e.g. TR-81, nav.js, consent"></label></div>
  <p class="count" id="tr-count" aria-live="polite"></p><div id="tr-list"></div>`;
  $('#tr-list').innerHTML = D.tribunal.map((r) => `<article class="ruling" id="tr-${esc(r.id)}" data-v="${esc(r.verdict)}">
    <div class="head"><strong class="mono">${esc(r.id)}</strong>${VB(r.verdict)}<span class="tag">${esc(r.registryKind)}</span><span class="tag">${esc(r.scope)}</span>
    <span class="tag">${fmt(r.count)} conflict${r.count === 1 ? '' : 's'}</span>${r.protectedWinner ? '<span class="pill r-High">Protected ranking winner</span>' : ''}</div>
    <p class="kv"><span class="lbl">Proposed change</span>${esc(r.proposedChange)}</p>
    <div class="roles"><div class="role ch"><span class="lbl">Challenger</span><div>${esc(r.challenger)}</div></div>
    <div class="role de"><span class="lbl">Defender</span><div>${esc(r.defender)}</div><div class="ev" style="margin-top:4px"><span class="lbl">Changelog ref</span>${esc(r.changelogRef)}</div></div>
    <div class="role ju"><span class="lbl">Judge</span> ${VB(r.verdict)}<div>${esc(r.ruling)}</div>${r.guardrails ? `<div style="margin-top:4px"><span class="lbl">Guardrails</span>${esc(r.guardrails)}</div>` : ''}</div></div>
    <p class="kv small" style="margin-top:8px"><span class="lbl">Pages covered (${r.pages.length})</span>${r.pages.map(PL).join(', ')}</p></article>`).join('');
  let trHay = null;
  function applyTr() {
    const v = $('#tr-f').value, q = $('#tr-q').value.trim().toLowerCase();
    if (q && !trHay) trHay = D.tribunal.map((r) => JSON.stringify(r).toLowerCase());
    let n = 0;
    D.tribunal.forEach((r, i) => {
      const el = document.getElementById('tr-' + r.id);
      const ok = (!v || r.verdict === v) && (!q || trHay[i].includes(q));
      el.classList.toggle('hide', !ok); if (ok) n++;
    });
    const by = (x) => D.tribunal.filter((r) => r.verdict === x).length;
    $('#tr-count').textContent = `Showing ${n} of ${D.tribunal.length} rulings (${by('Approve')} Approve, ${by('Approve with Guardrails')} Approve with Guardrails, ${by('Reject')} Reject).`;
  }
  $('#tr-f').addEventListener('change', applyTr); $('#tr-q').addEventListener('input', applyTr); applyTr();

  // ---------- 5. Explorer ----------
  const groups = uniq(D.pages.map((p) => p.group));
  $('#exp-body').innerHTML = `<p>All ${D.pages.length} pages. Each card opens to the page's findings; only Fail and Needs Work principles and laws are listed here (full matrices are in section 2).</p>
  <div class="filters" role="group" aria-label="Explorer filters">
  <label>Grade<select id="ex-g">${opts(['A', 'B', 'C', 'D', 'F'], 'All grades')}</select></label>
  <label>Group<select id="ex-grp">${opts(groups, 'All groups')}</select></label>
  <label class="wide">Search (URL, file, findings)<input type="search" id="ex-q" placeholder="e.g. order, Safari, nav.js"></label>
  <span class="noprint" style="display:flex;gap:8px"><button class="btn" id="ex-open" type="button">Expand shown</button><button class="btn" id="ex-close" type="button">Collapse all</button></span></div>
  <p class="count" id="ex-count" aria-live="polite"></p><div id="ex-list"></div>`;
  $('#ex-list').innerHTML = D.pages.map((p, i) => `<article class="pcard" id="page-${esc(p.slug)}" data-i="${i}"><h3><button class="toggle" type="button" aria-expanded="false" aria-controls="pb-${i}">
    ${G(p.grade)}${p.gradeHistory.length ? `<span class="small muted" style="margin:0 6px">was ${esc(p.baselineGrade)}</span>` : ''}<span class="meta"><span class="u">${esc(p.url)}</span> <span class="tag">${esc(p.group)}</span> <span class="tag">${esc(p.kind)}</span><br><span class="f">${esc(p.file)}</span><div class="sm">${esc(p.summary)}</div></span>
    <span class="chev" aria-hidden="true">Show</span></button></h3><div class="pbody" id="pb-${i}" hidden></div></article>`).join('');

  const sec = (title, items, fn) => items && items.length ? `<h4>${esc(title)} (${items.length})</h4>${items.map(fn).join('')}` : '';
  const iss = (x, head) => `<div class="issue">${head || ''}<strong>${esc(x.issue)}</strong><div class="ev">${esc(x.evidence)}</div><div><span class="lbl">Fix</span>${esc(x.fix)}</div></div>`;
  function body(p) {
    const tells = p.aiTells.map((t) => {
      const del = /^(\[DELETE\]|DELETE:)/.test(t.final);
      return `<div class="pair"><div class="hd"><span class="mono">${esc(t.id)}</span><span class="tag">${esc(t.type)}</span>${t.swap ? '<span class="pill st-Fail">Swap Test fail</span>' : ''}<span class="tag">${t.rounds} round${t.rounds === 1 ? '' : 's'}</span><span>${esc(t.loc)} ${esc(t.el)}</span></div>
      <div><span class="lbl">Before</span><span class="bf">${esc(t.before)}</span></div>
      <div><span class="lbl">Final</span>${del ? `<span class="del">Delete.</span> <span class="fn">${esc(t.final.replace(/^(\[DELETE\]|DELETE:)\s*/, ''))}</span>` : `<span class="fn">${esc(t.final)}</span>`}</div>
      <div class="nt"><span class="lbl">Iteration note</span>${esc(t.note)}</div></div>`;
    }).join('');
    const pr = (x, k) => `<div class="issue"><strong>${esc(x[k])}</strong> ${ST(x.status)}<div class="ev">${esc(x.evidence)}</div><div><span class="lbl">Fix</span>${esc(x.fix)}</div></div>`;
    return `<p style="margin-top:12px"><span class="lbl">Page grade</span>${G(p.grade)} ${esc(p.gradeRationale)}</p>
    ${p.gradeHistory.length ? `<div class="impl-note"><strong>Implementation updates</strong>${p.gradeHistory.map((h) => `<div>${esc(h.date)} ${esc(h.actionId)}: ${G(h.from)}→${G(h.to)} ${esc(h.why)}</div>`).join('')}${p.resolved.length ? `<div class="small">Resolved: ${p.resolved.map(esc).join('; ')}</div>` : ''}</div>` : ''}
    <p class="dist small"><span class="lbl">Pillars</span>${Object.entries(p.pillarGrades).map(([k, g]) => `<span style="white-space:nowrap;margin-right:8px">${esc(k)} ${G(g)}</span>`).join('')}</p>
    ${p.title ? `<p class="kv small"><span class="lbl">Title</span>${esc(p.title)}</p>` : ''}
    ${p.aiTells.length ? `<h4>AI tells and Swap Test failures: Before -> Final iterated rewrite (${p.aiTells.length})</h4>${tells}` : ''}
    ${sec('Missing proof-of-work opportunities', p.proofOfWork, (x) => `<div class="issue">${esc(x)}</div>`)}
    ${sec('Content principles: Fail / Needs Work', p.contentIssues, (x) => pr(x, 'principle'))}
    ${sec('UX laws: Fail / Needs Work', p.uxLawIssues, (x) => pr(x, 'law'))}
    ${sec('Responsive', p.responsive, (x) => iss(x, `<span class="tag">${esc(x.viewport)}</span> `))}
    ${sec('Privacy and pricing', p.privacyPricing, (x) => iss(x))}
    ${sec('SaaS lifecycle', p.lifecycle, (x) => iss(x, `<span class="tag">${esc(x.stage)}</span> `))}
    ${sec('Technical and SEO', p.technicalSeo, (x) => iss(x))}
    ${sec('What to delete / cut', p.deleteList, (x) => `<div class="issue">${esc(x)}</div>`)}
    ${sec('Registry conflicts and tribunal verdicts', p.registryConflicts, (x) => `<div class="issue"><span class="tag">${esc(x.registryId)}</span> ${VB(x.verdict)} ${TL(x.tribunalId)}<div><strong>${esc(x.proposedChange)}</strong></div><div class="ev">${esc(x.why)}</div>${x.guardrails ? `<div><span class="lbl">Guardrails</span>${esc(x.guardrails)}</div>` : ''}</div>`)}
    ${sec('Page actions', p.actions, (x) => `<div class="issue">${PRI(x.priority)} <strong>${esc(x.title)}</strong> <span class="tag">Pillar ${esc(x.pillar)}</span> <span class="tag">Effort ${esc(x.effort)}</span> <span class="tag">Impact ${esc(x.impact)}</span><div class="ev">${(x.files || []).map(esc).join(', ')}${x.principle ? ' | ' + esc(x.principle) : ''}</div><div>${esc(x.fix)}</div></div>`)}`;
  }
  function setOpen(card, open) {
    const btn = $('.toggle', card), pb = $('.pbody', card);
    if (open && !pb.dataset.done) { pb.innerHTML = body(D.pages[+card.dataset.i]); pb.dataset.done = '1'; }
    pb.hidden = !open; btn.setAttribute('aria-expanded', String(open));
    $('.chev', card).textContent = open ? 'Hide' : 'Show';
  }
  $('#ex-list').addEventListener('click', (e) => {
    const b = e.target.closest('.toggle'); if (!b) return;
    const card = b.closest('.pcard'); setOpen(card, b.getAttribute('aria-expanded') !== 'true');
  });
  let exHay = null;
  function applyEx() {
    const g = $('#ex-g').value, grp = $('#ex-grp').value, q = $('#ex-q').value.trim().toLowerCase();
    if (q && !exHay) exHay = D.pages.map((p) => JSON.stringify(p).toLowerCase());
    let n = 0;
    D.pages.forEach((p, i) => {
      const ok = (!g || p.grade === g) && (!grp || p.group === grp) && (!q || exHay[i].includes(q));
      document.getElementById('page-' + p.slug).classList.toggle('hide', !ok); if (ok) n++;
    });
    $('#ex-count').textContent = `Showing ${n} of ${D.pages.length} pages.`;
  }
  ['#ex-g', '#ex-grp'].forEach((s) => $(s).addEventListener('change', applyEx));
  let exT; $('#ex-q').addEventListener('input', () => { clearTimeout(exT); exT = setTimeout(applyEx, 150); });
  $('#ex-open').addEventListener('click', () => document.querySelectorAll('#ex-list .pcard:not(.hide)').forEach((c) => setOpen(c, true)));
  $('#ex-close').addEventListener('click', () => document.querySelectorAll('#ex-list .pcard').forEach((c) => setOpen(c, false)));
  applyEx();

  // ---------- 6. Roadmap ----------
  const A = D.actions;
  const lvl = ['Low', 'Med', 'High'];
  $('#road-body').innerHTML = `<p>${fmt(A.length)} deduplicated actions: ${A.filter((a) => a.priority === 'P0').length} P0 (critical / quick wins, fix immediately), ${A.filter((a) => a.priority === 'P1').length} P1 (high impact, next sprint), ${A.filter((a) => a.priority === 'P2').length} P2 (polish and long-term).</p>
  <div class="filters" role="group" aria-label="Roadmap filters">
  <label>Priority<select id="rm-p">${opts(['P0', 'P1', 'P2'], 'All priorities')}</select></label>
  <label>Pillar<select id="rm-pl"><option value="">All pillars</option>${S.pillars.map((p) => `<option value="${esc(p.id)}">${esc(p.id)}: ${esc(p.name)}</option>`).join('')}</select></label>
  <label>Effort<select id="rm-e">${opts(lvl, 'Any effort')}</select></label>
  <label>Impact<select id="rm-i">${opts(lvl, 'Any impact')}</select></label>
  <label>Status<select id="rm-s"><option value="">Any status</option>${Object.keys(STL).map((k) => `<option value="${k}">${esc(STL[k])}</option>`).join('')}</select></label></div>
  <p class="count" id="rm-count" aria-live="polite"></p>
  ${['P0', 'P1', 'P2'].map((pr) => `<div class="rm-grp" data-p="${pr}"><h3>${PRI(pr)} ${pr === 'P0' ? 'Critical / quick wins: fix immediately' : pr === 'P1' ? 'High impact: next sprint' : 'Polish and long-term'}</h3>
  ${A.filter((a) => a.priority === pr).map((a) => `<article class="act" id="act-${esc(a.id)}" data-p="${esc(a.priority)}" data-pl="${esc(a.pillar)}" data-e="${esc(a.effort)}" data-i="${esc(a.impact)}" data-s="${esc(a.status || 'todo')}">
    <div class="head"><strong class="mono">${esc(a.id)}</strong>${PRI(a.priority)}${STP(a.status)}<span class="tag">Pillar ${esc(a.pillar)}: ${esc(pillarName[a.pillar] || '')}</span><span class="tag">Effort ${esc(a.effort)}</span><span class="tag">Impact ${esc(a.impact)}</span><span class="tag">${fmt(a.sourcePages)} source page${a.sourcePages === 1 ? '' : 's'}</span></div>
    <h4>${esc(a.title)}</h4>
    <p class="kv"><span class="lbl">Targets</span><span class="mono">${a.targets.map(esc).join(', ')}</span></p>
    ${a.principle ? `<p class="kv"><span class="lbl">Principle / law</span>${esc(a.principle)}</p>` : ''}
    <p class="kv"><span class="lbl">Exact fix</span>${esc(a.fix)}</p>
    ${a.guardrails ? `<p class="kv"><span class="lbl">Tribunal guardrails</span>${esc(a.guardrails).replace(/\bTR-(\d+)\b/g, (m) => TL(m))}</p>` : ''}
    ${a.status && a.status !== 'todo' ? `<div class="impl-note"><strong>Implementation${a.completedAt ? ' (' + esc(a.completedAt) + ')' : ''}:</strong> ${esc(a.statusNote || '')}${a.ownerStep ? `<div><span class="lbl">Owner step</span>${esc(a.ownerStep)}</div>` : ''}${a.review ? `<div><span class="lbl">Review</span>${esc(a.review)}</div>` : ''}${a.commits && a.commits.length ? `<div class="small mono">Commits: ${a.commits.map(esc).join(', ')}</div>` : ''}${a.regraded && a.regraded.length ? `<div class="small">Pages re-graded: ${a.regraded.map((r) => `${PL(r.slug)} ${esc(r.from)}→${esc(r.to)}`).join(', ')}</div>` : ''}</div>` : ''}</article>`).join('')}</div>`).join('')}`;
  function applyRm() {
    const f = { p: $('#rm-p').value, pl: $('#rm-pl').value, e: $('#rm-e').value, i: $('#rm-i').value, s: $('#rm-s').value };
    let n = 0;
    document.querySelectorAll('#road-body .act').forEach((el) => {
      const ok = Object.keys(f).every((k) => !f[k] || el.dataset[k] === f[k]);
      el.classList.toggle('hide', !ok); if (ok) n++;
    });
    document.querySelectorAll('#road-body .rm-grp').forEach((g) => g.classList.toggle('hide', !g.querySelector('.act:not(.hide)')));
    $('#rm-count').textContent = `Showing ${n} of ${A.length} actions.`;
  }
  ['#rm-p', '#rm-pl', '#rm-e', '#rm-i', '#rm-s'].forEach((s) => $(s).addEventListener('change', applyRm)); applyRm();

  // ---------- Method ----------
  const V = D.verification;
  $('#method-extra').innerHTML = `<li>Independent verifier: ${fmt(V.checked)} pages checked, ${fmt(V.evidenceSpotChecks)} evidence spot checks, ${fmt(V.evidenceCorrected)} corrected, ${fmt(V.gradesLowered)} grades lowered and ${fmt(V.gradesRaised)} raised, ${fmt(V.vagueFixesRewritten)} vague fixes rewritten. Verdict: ${esc(V.verdict)}.</li>
  <li>Protected registry: ${fmt(D.registry.seo)} indexable SEO URLs, ${fmt(D.registry.protectedWinners.length)} protected ranking winners, ${fmt(D.registry.held.length)} prune-gate held routes, ${fmt(D.registry.changelog)} changelog entries, ${fmt(D.registry.crm)} CRM/analytics hooks.</li>
  <li>Not in this repository: ${D.meta.notInRepo.map(esc).join(' ')}</li><li>${esc(D.meta.notPages)}</li>`;
  $('#digest').innerHTML = D.digest.map((l) => l.startsWith('#') ? `<h4>${esc(l.replace(/^#+\s*/, ''))}</h4>` : `<div class="small">${esc(l.replace(/^- /, ''))}</div>`).join('');

  // ---------- Jumps ----------
  function resetEx() { $('#ex-g').value = ''; $('#ex-grp').value = ''; $('#ex-q').value = ''; applyEx(); }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-jump],a[data-tr],a[data-act]'); if (!a) return;
    e.preventDefault();
    let el;
    if (a.dataset.jump) { resetEx(); el = document.getElementById('page-' + a.dataset.jump); setOpen(el, true); }
    else if (a.dataset.tr) { $('#tr-f').value = ''; $('#tr-q').value = ''; applyTr(); el = document.getElementById('tr-' + a.dataset.tr); }
    else { ['#rm-p', '#rm-pl', '#rm-e', '#rm-i'].forEach((s) => ($(s).value = '')); applyRm(); el = document.getElementById('act-' + a.dataset.act); }
    if (el) { history.replaceState(null, '', '#' + el.id); el.scrollIntoView({ block: 'start' }); const f = el.querySelector('button,a') || el; f.focus({ preventScroll: true }); }
  });
  if (location.hash.startsWith('#page-')) { const el = document.getElementById(location.hash.slice(1)); if (el) { setOpen(el, true); el.scrollIntoView(); } }

  // ---------- Sticky nav highlight ----------
  const links = [...document.querySelectorAll('nav.sect a')];
  const secs = [...document.querySelectorAll('section.s')];
  let ticking = false;
  const hl = () => { ticking = false; let cur = secs[0]; for (const s of secs) if (s.getBoundingClientRect().top <= 120) cur = s; links.forEach((l) => { const on = l.getAttribute('href') === '#' + cur.id; l.classList.toggle('on', on); if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(hl); } }, { passive: true }); hl();
}

const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sweepr DeepBlock: content, design and UI/UX audit (${AUDIT_DATE})</title>
<style>${CSS}</style>
</head>
<body>
<header class="top"><div class="wrap">
<h1>sweeprdeepblock.com: content, design and UI/UX audit</h1>
<p class="sub" id="hdr">Audit of the repository at commit ${BASE_COMMIT} on branch ${BASE_BRANCH}, ${BASE_DATE}; re-graded at commit ${COMMIT} on branch ${BRANCH}, ${AUDIT_DATE}.</p>
</div></header>
<nav class="sect" aria-label="Report sections"><ul>
<li><a href="#exec">1. Executive dashboard</a></li>
<li><a href="#pillars">2. Pillars and scorecards</a></li>
<li><a href="#lifecycle">3. Lifecycle and journeys</a></li>
<li><a href="#tribunal">4. Tribunal log</a></li>
<li><a href="#explorer">5. Page explorer</a></li>
<li><a href="#roadmap">6. Roadmap</a></li>
<li><a href="#method">Method and limits</a></li>
</ul></nav>
<main class="wrap">
<noscript><p class="note">This report renders its data with JavaScript. Enable JavaScript to view it.</p></noscript>
<section class="s" id="exec" aria-labelledby="h-exec"><h2 id="h-exec">1. Executive dashboard</h2>
<div class="note" style="margin-bottom:18px"><strong>Method and limits.</strong> 142 pages audited (133 HTML files + 9 SSR/error/extension/app pages), rendered at 1440/768/390 in headless Chrome on a local server. Per-page auditors, an Editorial Critic loop (up to 3 rounds per rewrite), a 3-role tribunal (Challenger, Defender, Judge) for changelog and SEO conflicts, and an independent verifier. Not measurable here: live CrUX field data, Search Console, store ratings, and emails sent by the external CRM. AI-slop/scam filtering and fake-shop warnings are not implemented in extension v1.4.1 (verified in code). <a href="#method">Full method notes</a>.</div>
<div id="exec-body"></div></section>
<section class="s" id="pillars" aria-labelledby="h-pil"><h2 id="h-pil">2. Pillar-by-pillar breakdown and interactive scorecards</h2>
<div id="pillars-body"></div>
<h3 id="h-sc-p">10 content and UX writing principles</h3><div id="sc-principles"></div>
<h3 id="h-sc-l">34 UX laws and interaction principles</h3><div id="sc-laws"></div></section>
<section class="s" id="lifecycle" aria-labelledby="h-life"><h2 id="h-life">3. SaaS lifecycle and end-to-end user journeys</h2><div id="life-body"></div></section>
<section class="s" id="tribunal" aria-labelledby="h-trib"><h2 id="h-trib">4. Changelog conflict and tribunal log</h2><div id="trib-body"></div></section>
<section class="s" id="explorer" aria-labelledby="h-exp"><h2 id="h-exp">5. Page-by-page audit explorer</h2><div id="exp-body"></div></section>
<section class="s" id="roadmap" aria-labelledby="h-road"><h2 id="h-road">6. Prioritised action plan (roadmap)</h2><div id="road-body"></div></section>
<section class="s" id="method" aria-labelledby="h-meth"><h2 id="h-meth">Method and limits</h2>
<ul>
<li>Scope: 142 pages (133 HTML files on disk + 9 SSR, error, extension and app pages from server.js and the extension).</li>
<li>Rendering: every page loaded in headless Chrome from a local server at 1440, 768 and 390 px wide; overflow, tap targets, text size, contrast, line length, images, CLS and third-party hosts were measured per viewport.</li>
<li>Process: per-page auditors graded each page on the strict A-F rubric; every rewrite went through an Editorial Critic loop (up to 3 rounds); every fix touching the CRM or SEO changelog went to a 3-role tribunal; an independent verifier re-checked evidence and grades.</li>
<li>Not measurable here: live CrUX field data, Search Console, store ratings, and emails sent by the external CRM.</li>
<li>AI-slop/scam filtering and fake-shop warnings are not implemented in extension v1.4.1 (verified in code).</li>
</ul>
<ul id="method-extra"></ul>
<h3>Render digest</h3><div class="card soft" id="digest"></div>
</section>
</main>
<footer class="wrap">Compiled from .audit-cache/ by .audit-cache/build-report.mjs. Self-contained: no external requests.</footer>
<script type="application/json" id="data">${json}</script>
<script>(${client.toString()})();</script>
</body>
</html>
`;
fs.writeFileSync(OUT, html);
console.log('wrote', OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB');
