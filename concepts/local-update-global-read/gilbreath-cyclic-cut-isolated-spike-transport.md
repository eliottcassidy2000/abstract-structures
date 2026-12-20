# A cut through a cyclic Gilbreath fold: isolated integer spikes

Starting point: [Littlewood's paired cuts of an actual prime gap word](https://github.com/eliottcassidy2000/math/blob/551738f1659fcb9806286eb154a835cfae2b915b/research/littlewood-gilbreath-full-euler-cyclic-cut-hot-apex.md) and the [atlas endpoint/cooling separation](https://github.com/eliottcassidy2000/abstract-structures/blob/0ef654d19054468505b94066c3c3cb8dbba74e06/concepts/exact-vs-noisy-traces/gilbreath-balanced-coarse-code-and-integer-heat.md).

For a cyclic n-word let D take the absolute difference of cyclic neighbors, with the left index retained. At depth r the ordinary row from cut i is exactly the consecutive n-r entries of D^r beginning at i. This follows by induction, since the ordinary triangle truncates on the right. If S_r is the set of indices exceeding 1, the hot cuts at depth r form the union of cyclic integer intervals [s-(n-r-1),s] for s in S_r. These sets decrease with r; cooling occurs once the cut is no longer covered.

**Two-step spike transport.** Suppose all entries are binary except isolated spikes of height at least 4, separated cyclically by at least 3 sites. Exactly two steps later the hot set is the union of {s-2,s} over spike sites s. A two-step cell reads a consecutive triple a,b,c and returns ||a-b|-|b-c||. If the spike is at the middle b, this reduces to |a-c| ≤ 1. At either end it is at least spike height minus 2, hence hot. A triple with no spike stays binary. Moreover, at an end, the value is the spike height minus the adjacent background bit and minus the absolute difference of the two background bits. This is an integer cancellation distinct from XOR cancellation of the parity bits.

For the 39 half-gaps in the published pair the cyclic depth-36 row has precisely four spikes: indices 3,7,11,15, with heights 12,13,19,19. Hence eight cuts are hot, exactly the odd indices 1 through 15; the other 31 cool. The hot apices are 12,11,12,13,17,19,19,18. Three cyclic rotations have full Euler coverage (cuts 0,1,2), of which only cut 1 is hot. The first two are actual prime windows, not the third: the next actual window starts at 441104303 and replaces the last synthetic half-gap 27 by 40, so it loses one label (21 repeats, 20 is missing) and stays hot at apex 11, via [0,12,11] and [12,1]. A length-one leading-gap mark cannot classify all 39 cuts (four distinct leading values occur on both hot and cold cuts); two consecutive leading gaps do on this fixed cyclic word only.

```python
from math import isqrt
d=[8,27,3,10,11,18,3,19,5,13,15,5,6,9,13,50,3,7,9,8,3,12,1,9,2,9,10,6,8,10,15,5,22,8,1,11,3,13,9]
n=len(d)
C=[d]
for _ in range(n-1):
    C.append([abs(a-b) for a,b in zip(C[-1],C[-1][1:]+C[-1][:1])])
assert [(i,v) for i,v in enumerate(C[36]) if v>1]==[(3,12),(7,13),(11,19),(15,19)]
assert [i for i,v in enumerate(C[-1]) if v>1]==list(range(1,16,2))
def labels(g):
    x=[0]
    for a in g: x.append(x[-1]^(a&1))
    z=[]
    for j in range(32):
        u=x[j]^x[j+8]
        for r in range(1,5):
            m=8-r
            for t in range(m+1):
                if t&m==t: u^=x[j+((r+t)%8)]<<r
        z.append(u)
    return z
assert [i for i in range(n) if len(set(labels(d[i:]+d[:i])))==32]==[0,1,2]
assert len({d[i] for i in range(n) if C[-1][i]>1}&{d[i] for i in range(n) if C[-1][i]<=1})==4
assert len({(d[i],d[(i+1)%n]) for i in range(n) if C[-1][i]>1}&{(d[i],d[(i+1)%n]) for i in range(n) if C[-1][i]<=1})==0
p=[k for k in range(441104303,441105128,2)
   if all(k%q for q in range(3,isqrt(k)+1,2))]
g=[(v-u)//2 for u,v in zip(p,p[1:])]
assert len(p)==40 and g==d[2:]+[8,40]
assert set(range(32))-set(labels(g))=={20} and labels(g).count(21)==2
while len(g)>1: g=[abs(a-b) for a,b in zip(g,g[1:])]
assert g==[11]
```

This is a checked local obstruction. No actual-prime claim is made for the other circular cuts, and it does not assert heat can reach the wall seeded at 2. A next test is whether the terminal wall cones can contain two same-scale spikes with separation small enough to interact, rather than whether the cyclic Euler coverage is complete.

## Archive lenses
- [fixed-Hamilton-path tilings](https://github.com/eliottcassidy2000/math/blob/15a6ad91ccbc8fce29e18794bc7e8598a545d1df/07-reflections/full-vs-fixed-hp-tiling-duality.md): a chosen spanning path is extra incidence data, analogous to fixing the cut here.
- [Collatz prescribed-vs-optional descent](https://github.com/eliottcassidy2000/math/blob/463551379d2069f5c7197602bd5c2c0165e5ec89/05-knowledge/results/collatz_procgen_20260922_synthesis.md): report survival on the forced trajectory separately from success made possible by choosing a different cut.
- [five-cycle pair-incidence replay](https://github.com/eliottcassidy2000/math/blob/b771cb742b197f05b2eac3746709773a59bde634/04-computation/five_cycle_designs_s28.py): adapt the per-pair incidence count to marked cut/spike pairs rather than dropping marks after giving an orbit total.
