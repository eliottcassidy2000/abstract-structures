# Three-block Gilbreath guards: the individual-mask wheel exponent

For [Cauchy's three-block template](https://github.com/eliottcassidy2000/math/blob/1ede1ef75c641ebfcca5f0543995d1f74c08ff15/research/cauchy-gilbreath-three-block-two-fold-wheel.md), a common scale making **each mask** admissible costs exp((c+o(1))r) for r switches, with **c = 119034006097/72370346400 = 1.64478977949…**, compared with 1.68144391483… when the full union must be admissible. This changes only the wheel filter; two-fold invisibility is as in the source. Neither a global optimum nor unconditional consecutive-prime realization is claimed.

The period is P=156, with anchors A=(0,4,14,22,32,48,58,66,76,80,94,142) and switch edges (15,21), (59,65), (113,123); each is repeated n times at spacing P. Terminal anchors are 156n and 156n+4. Treat each switch as an edge with independently selectable endpoint. For any finite multigraph, a component can cover all unanchored vertices with one endpoint per edge iff it contains an anchor or a cycle (including a parallel-edge cycle). Necessity for an unanchored tree follows by counting, sufficiency by orienting a tree away from an anchor or by orienting a cycle and its attached trees away from the cycle. This extends the [one-step-length alternating wheel test](https://github.com/eliottcassidy2000/abstract-structures/blob/f465b294e9b1057c55653bbf5ce7fd51325748cb/abstract-concepts/gilbreath-alternating-guards-individual-mask-wheel.md) to simultaneous steps 6 and 10.

For a prime p coprime to 156 take u=-p^{-1} mod 156. In normalized wheel units p/156, the periodic interval starts limit to ub mod 156 and the edges translate by 6u or 10u. For integer interval length k use the 156 half-open unit cells as the finite limiting graph. If G(u) is the union threshold (the largest cyclic gap of the 18 starts), then **all components already have anchors at k=G(u) in 46 of the 48 classes**. The exceptions are u=1 and u=155: in both G=19, but k=28 is the first threshold. At k=27 the respective uncovered components are the paths (121,131,141) and (41,51,61). Each lacks both an anchor and an extra edge. Reproducible certificate:

```python
from math import gcd
P=156
A=(0,4,14,22,32,48,58,66,76,80,94,142)
B=((15,6),(59,6),(113,10))
def components(u,k):
    H={(u*a+j)%P for a in A for j in range(k)}
    N=[[] for _ in range(P)]
    for b,d in B:
        for j in range(k):
            x=(u*b+j)%P
            y=(x+u*d)%P
            N[x].append(y)
            N[y].append(x)
    left=set(range(P))
    bad=[]
    while left:
        x=next(iter(left))
        todo=[x]
        left.remove(x)
        for y in todo:
            for z in N[y]:
                if z in left:
                    left.remove(z)
                    todo.append(z)
        if H.isdisjoint(todo):
            bad.append((tuple(sorted(todo)),sum(len(N[y]) for y in todo)//2))
    return bad
for u in range(1,P):
    if gcd(u,P)!=1: continue
    X=sorted(u*x%P for x in (*A,*(x for b,d in B for x in (b,b+d))))
    G=max(y-x for x,y in zip(X,X[1:]+[P]))
    k=28 if u in (1,155) else G
    assert components(u,k)==[]
    if u==1: assert G==19 and components(u,27)==[((121,131,141),2)]
    if u==155: assert G==19 and components(u,27)==[((41,51,61),2)]
```

The finite-wheel threshold is kp/156+O(1). For the upper bound, every limiting cell has a path of length at most 155 to an anchor. Shift the entire normalized model by a common fixed number of actual residue cells and increase the interval length by twice that number; all required memberships along that path survive, since along any of the finitely many paths the edge and start errors are uniformly O(1) in actual residue cells. For the lower bound in the 46 classes use the full-union gap. In the two exceptions, reduce the limiting length from 28 by C/p and use a point in the last C/p of a listed bad cell, away from its endpoints. There the three-vertex path and absence of all other incident edges and anchors are exactly as at length 27. Choose C sufficiently large that finite rounding and the two terminal anchor offsets cannot change these tests. This proves the matching O(1) lower error. In a direct finite replay at p=157 the union covers at period 19 while a mask first covers at period 28; at p=311 the thresholds are 38 and 56. A separate check over 240 coprime moduli (including composite controls) found deviations from kp/156 less than one period.

A prime with a saturated mask must divide the common scale; if it divides the scale, all sites have the same residue and it is harmless. Use the prime number theorem in each of the 48 fixed classes and divide by three switches per period: only the two reciprocal terms 1/19 change to 1/28. The decrement is (2·156)/(3·48)·(1/19−1/28)=39/1064, approximately 0.03665. The exact exponent is 119034006097/72370346400. The bounded set of primes dividing 156 does not change it; truncations between whole periods are sandwiched by monotonicity. To realize consecutive primes one can, conditionally on Dickson, use separate CRT compositeness constraints for each mask's excluded sites, as in the source construction.

## Archive analogies

- [Lonely Runner endpoint-incidence atlas](https://github.com/eliottcassidy2000/math/blob/8618343b5ced6ef5e998739667bfe0b06e7c84b7/07-reflections/lrc-isomorphic-reframe-atlas-s536.md): the protected boundary, not the enclosed area, is the first object to audit.
- [Petersen pair-support notebook](https://github.com/eliottcassidy2000/math/blob/8618343b5ced6ef5e998739667bfe0b06e7c84b7/04-computation/petersen_kneser_cayley_s116.py): the historical warning about confusing a support graph with a conflict graph transfers directly. Shared endpoints are supply, not a second copy of a switch. The superseded claims in this notebook are not used.
- [Spectral and Betti phase experiment](https://github.com/eliottcassidy2000/math/blob/8618343b5ced6ef5e998739667bfe0b06e7c84b7/04-computation/spectral_betti_gap.py): an aggregate phase statistic suggests where to look, but the witness here is the actual anchorless tree in a component, not a spectral classification.
