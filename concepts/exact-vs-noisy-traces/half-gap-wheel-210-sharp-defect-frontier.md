# The sharp defect-vs-span frontier for alternating half-gap bits on wheel 210

For an increasing strip of 2n positive gaps whose 2n+1 vertices are coprime to 210, let S be its span and E the number of mismatches against residues 2,0,2,0,… modulo 4. (The other phase gives the same result by reversing and negating the strip.) In particular this applies to any strip of primes above 7. Then simultaneously
```
4S             >=   35 n -   32
103S + 210E    >= 1050 n - 1500
19S + 70E      >=  210 n -  380
S + 14E        >=   14 n -   24.
```
The lower envelope of feasible *asymptotic* spans per paired gap with a mismatch budget e per pair is exactly the maximum of the four right-hand lines after division by their coefficient of S and omission of the O(1)/n terms. Its vertices in (E/n,S/n) are (0,14), (2/7,10), (12/23,210/23), (31/24,35/4), followed by the horizontal ray for relaxed budgets. Thus the first few defects can save span at an asymptotic price of 14 units per defect, but that exchange rate cannot persist beyond 2/7 defects per pair. This improves the [zero-defect wheel bound](https://github.com/eliottcassidy2000/abstract-structures/blob/805ddd5289f715873cefce4a222dfaa2b1826c4b/concepts/exact-vs-noisy-traces/alternating-half-gap-wheel-210-and-heawood-fault-budget.md) to arbitrary parity masks. Sharpness here is for wheel integers, not claimed for actual primes. This is not a bound on the first column of the prime difference triangle.

## Integer certificate
With V the units modulo 210, use one arc per pair of gaps and per one of the four residue choices. Its minimum possible span is C[k][i][j] below, retaining the intermediate vertex. Its mismatch cost is e(k)=popcount(k). Bellman inequalities on 48 vertices telescope; all inequalities explicitly pass. The second check verifies four actual closed walks. Repeating walks and connecting them with bounded-length arcs yields every intervening convex combination asymptotically. All four walks wind around the wheel exactly once, although they have different numbers of pairs and defects. Merely retaining the winding would miss the frontier.

```python
from math import gcd
V = [i for i in range(210) if gcd(i,210)==1]
N = len(V)
def c(a,b,r):
    return next(d for d in range(r,421,4) if (a+d-b)%210==0)
C = [[[min(c(a,x,r)+c(x,b,s) for x in V) for b in V] for a in V]
     for r,s in [(2,4),(2,2),(4,4),(4,2)]]
def E(k):
    return (k&1)+(k>>1)
for A,B,T,R in [(4,0,35,32),(103,210,1050,1500),(19,70,210,380),(1,14,14,24)]:
    edge = [[min(A*C[k][i][j]+B*E(k)-T for k in range(4))
             for j in range(N)] for i in range(N)]
    h = [0]*N
    for _ in range(N):
        h = [min(h[j], min(h[i]+edge[i][j] for i in range(N))) for j in range(N)]
    assert max(h)-min(h)==R
    assert all(edge[i][j]+h[i]-h[j]>=0 for i in range(N) for j in range(N))
walks = [[[1,1],[13,3],[19,3],[29,1],[37,3],[43,3],[53,1],[61,0],[71,1],[79,3],[89,2],[101,0],[107,0],[113,3],[127,3],[137,0],[143,1],[151,1],[163,3],[169,3],[179,1],[187,3],[193,3],[199,1]],[[11,0],[17,0],[23,1],[31,0],[41,0],[47,1],[59,1],[67,3],[73,0],[83,0],[97,0],[107,0],[113,3],[127,3],[137,0],[143,0],[157,0],[167,0],[173,1],[181,0],[191,0],[197,1],[209,1]],[[11,0],[17,0],[23,1],[31,0],[41,0],[47,1],[59,0],[73,0],[83,0],[97,0],[107,0],[113,0],[131,1],[139,0],[157,0],[167,0],[173,1],[181,0],[191,0],[197,1],[209,1]],[[37,0],[47,0],[61,0],[71,0],[89,0],[107,0],[113,0],[131,0],[149,0],[163,0],[173,0],[187,0],[11,0],[17,0],[23,0]]]
for w, (n,e) in zip(walks, [(24,31),(23,12),(21,6),(15,0)]):
    assert len(w)==n and sum(E(k) for _,k in w)==e
    assert sum(C[k][V.index(a)][V.index(b)] for ((a,k),(b,_)) in zip(w,w[1:]+w[:1]))==210
```

## Structural transfers
- [Singer spacing](https://github.com/eliottcassidy2000/abstract-structures/blob/a6b8f3bf32ef89feef34170f4889121ce7cf6be4/abstract-concepts/singer-holes-prime-wheel-spacing.md) and the [fixed flag bank](https://github.com/eliottcassidy2000/math/blob/243ef61df84dc7f4a09d47983a9f4bfe8e06020a/research/littlewood-singer-hexagon-fixed-fault-optimal-flag-banks.md) are exact local certificates, for different observables: unit-dilated spacing and graph-cut distance. A weighted span potential tells us how an actual sequence can move between local residue states; it does not supply arithmetic cancellation.
- [Baer disjointness](https://github.com/eliottcassidy2000/math/blob/b64f6bfc844ab68cf13337d782aa2bea4ff574b5/05-knowledge/results/baer_srg_check_88.out): the census is 16-regular but has two different nonedge codegrees, so regularity cannot replace marked pair information. Likewise the same endpoint residues can have four different priced transitions.
- [Extremal polyomino chirality](https://github.com/eliottcassidy2000/math/blob/ed57e95290b44438dacbb74e83d4a4fb7e29bc05/research/weil-level-five-polyomino-chirality-and-bernoulli-hull-correction.md): the counted extremizers change with the residue class of size. Here four distinct closed tours supply optimal regimes; a single repeating tour does not give the full tradeoff.
- [Isothermal pressure](https://github.com/eliottcassidy2000/math/blob/55323e9ec797480056f27359de1d94a88b983b16/research/nemenyi-three-hole-pressure-period-rank.md): transport composes, but closure of the coordinate does not kill its independent pressure periods. Here equal wheel winding likewise does not fix the defect count or the number of paired gaps.
