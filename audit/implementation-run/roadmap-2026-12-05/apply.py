#!/usr/bin/env python3
"""Apply roadmap implementation results to the audit data and rebuild sweepr-audit-report.html.

Safe to run concurrently (file lock) and idempotent (recomputes from every result file each run).

Inputs:  .audit-cache/impl/<ACTION_ID>/status   one word: in_progress | done | blocked | partial (optional; result.json wins)
         .audit-cache/impl/<ACTION_ID>/result.json  {
            "id": "P0-1", "status": "done|blocked|partial", "completedAt": "2026-12-05 03:10",
            "statusNote": "what was changed, 1-3 sentences", "ownerStep": "exact remaining owner step or null",
            "review": "reviewer verdict summary incl. iterations", "commits": ["abc1234"],
            "regrades": [{"slug": "order", "to": "D", "why": "one line", "resolved": ["short issue label", ...]}]
         }
Usage: python3 .audit-cache/impl/apply.py
"""
import datetime
import fcntl
import glob
import json
import os
import shutil
import subprocess

CACHE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = os.path.dirname(CACHE)
IMPL = os.path.join(CACHE, 'impl')
G = {'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0}


def load(p):
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def save(p, d):
    tmp = p + '.tmp'
    with open(tmp, 'w', encoding='utf-8') as f:
        json.dump(d, f, indent=1, ensure_ascii=False)
    os.replace(tmp, p)


def main():
    lock = open(os.path.join(IMPL, '.lock'), 'w')
    fcntl.flock(lock, fcntl.LOCK_EX)
    now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
    impl_path = os.path.join(CACHE, 'implementation.json')
    summary = load(os.path.join(CACHE, 'summary.json'))
    if os.path.exists(impl_path):
        impl = load(impl_path)
    else:
        impl = {'startedAt': now, 'baseline': {'overallGrade': summary['overallGrade'], 'gradeDistribution': summary['gradeDistribution'],
                'meanPageGpa': summary['metrics'].get('meanPageGpa'), 'pillars': {p['id']: p['grade'] for p in summary['pillars']}}}
    results, statuses = {}, {}
    for d in sorted(glob.glob(os.path.join(IMPL, '*', ''))):
        aid = os.path.basename(os.path.dirname(d))
        rp = os.path.join(d, 'result.json')
        sp = os.path.join(d, 'status')
        if os.path.exists(rp):
            try:
                results[aid] = load(rp)
            except Exception as e:  # half-written file: skip this run
                print('skip', aid, e)
        elif os.path.exists(sp):
            statuses[aid] = open(sp).read().strip() or 'in_progress'

    # actions
    ap = os.path.join(CACHE, 'actions.json')
    A = load(ap)
    for a in A['actions']:
        r = results.get(a['id'])
        for k in ('status', 'statusNote', 'ownerStep', 'review', 'commits', 'completedAt', 'regraded'):
            a.pop(k, None)
        if r:
            a['status'] = r.get('status', 'done')
            a['statusNote'] = r.get('statusNote')
            a['ownerStep'] = r.get('ownerStep')
            a['review'] = r.get('review')
            a['commits'] = r.get('commits') or []
            a['completedAt'] = r.get('completedAt')
        elif a['id'] in statuses:
            a['status'] = statuses[a['id']]
        else:
            a['status'] = 'todo'
    # page regrades (chronological)
    events = []
    for aid, r in results.items():
        for g in r.get('regrades') or []:
            if g.get('slug') and g.get('to') in G:
                events.append((r.get('completedAt') or '', aid, g))
    events.sort(key=lambda x: (x[0], x[1]))
    pages = {}
    for f in glob.glob(os.path.join(CACHE, 'pages', '*.json')):
        p = load(f)
        p.setdefault('baselineGrade', p['grade'])
        p['grade'] = p['baselineGrade']
        p['gradeHistory'] = []
        p['resolved'] = []
        pages[p['slug']] = (f, p)
    regraded_by_action = {}
    for when, aid, g in events:
        if g['slug'] not in pages:
            continue
        f, p = pages[g['slug']]
        if g['to'] != p['grade']:
            p['gradeHistory'].append({'date': when, 'actionId': aid, 'from': p['grade'], 'to': g['to'], 'why': g.get('why', '')})
            regraded_by_action.setdefault(aid, []).append({'slug': g['slug'], 'from': p['grade'], 'to': g['to']})
            p['grade'] = g['to']
        for x in g.get('resolved') or []:
            if x not in p['resolved']:
                p['resolved'].append(x)
    for a in A['actions']:
        if a['id'] in regraded_by_action:
            a['regraded'] = regraded_by_action[a['id']]
    save(ap, A)
    for f, p in pages.values():
        save(f, p)
    # summary distribution + mean
    dist = {k: 0 for k in 'ABCDF'}
    for f, p in pages.values():
        dist[p['grade']] += 1
    summary['gradeDistribution'] = dist
    summary['metrics']['meanPageGpa'] = round(sum(G[p['grade']] for f, p in pages.values()) / len(pages), 2)
    save(os.path.join(CACHE, 'summary.json'), summary)
    counts = {}
    for a in A['actions']:
        counts[a['status']] = counts.get(a['status'], 0) + 1
    impl['updatedAt'] = now
    impl['counts'] = counts
    save(impl_path, impl)
    # rebuild report and copy into the main working tree's audit folders
    subprocess.run(['node', os.path.join(CACHE, 'build-report.mjs')], check=True, capture_output=True)
    rep = os.path.join(REPO, 'sweepr-audit-report.html')
    for dst in (os.path.join(REPO, 'audit', 'dashboards', 'sweepr-audit-report.html'),):
        if os.path.isdir(os.path.dirname(dst)):
            shutil.copyfile(rep, dst)
    print(json.dumps({'updatedAt': now, 'counts': counts, 'gradeDistribution': dist, 'mean': summary['metrics']['meanPageGpa']}))
    fcntl.flock(lock, fcntl.LOCK_UN)


if __name__ == '__main__':
    main()
