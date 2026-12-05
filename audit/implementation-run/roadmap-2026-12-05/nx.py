#!/usr/bin/env python3
"""nx.py <ACTION>  -> prints "<lane> <worktree> <next action or DONE>" and marks the next action in_progress.
   nx.py lane <ACTION> -> prints "<lane> <worktree>" only."""
import json, os, sys
D = os.path.dirname(os.path.abspath(__file__))
L = json.load(open(os.path.join(D, 'lanes.json')))
args = sys.argv[1:]
only_lane = args[0] == 'lane'
aid = args[-1]
lane = next(k for k, v in L.items() if aid in v)
wt = f'/home/claude/wt/{lane}'
if only_lane:
    print(lane, wt)
    sys.exit()
seq = L[lane]
i = seq.index(aid)
nxt = seq[i + 1] if i + 1 < len(seq) else 'DONE'
if nxt != 'DONE':
    os.makedirs(os.path.join(D, nxt), exist_ok=True)
    open(os.path.join(D, nxt, 'status'), 'w').write('in_progress')
print(lane, wt, nxt)
