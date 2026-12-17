# Exact pulse mass for two integer carries, and a wider composition rule

This extends the [prime-1279 robust five-carry audit](https://github.com/eliottcassidy2000/abstract-structures/blob/e0c3b85289fe8287095b6c5686a0ab7967e89c7f/concepts/exact-vs-noisy-traces/gilbreath-five-hot-noisy-drive-sharp-reset.md). Count the **ones** of the binary input, not elapsed steps. Zero letters can change the integer registers and cannot simply be erased.

## Exact two-column threshold for every cap

Start the cascade at (a,y), where 0≤a≤H, 0≤y≤H and H≥2. The least drive weight guaranteeing both registers binary is
```
a = 0:  2H−3
a ≥ 1:  a−1 + 2 max(0, H−1 − a(a−1)/2).
```
In particular the sharp uniform value is 2(H−1), attained by a=1,y=H under constant-one drive.

Proof: for a≥1 the first a−1 ones march the first register down to 1. On a clean all-one path, the second register's reachable interval remains [0,M]. A visit to positive first height u≤M updates M to max(u,M−u). The descending distinct heights a−1,…,1 therefore leave max(1,H−a(a−1)/2). Indeed, until an update takes the max's u branch, successive heights are just subtracted; after taking that branch all lower descending heights replace the max by the new height, since each difference is 1. Extra zero letters hold a given first height u, and any extra repeat preserves containment in the current interval: whenever M≥u, the function |x−u| maps [0,M] into itself. This also holds for zero repeats at the initial height a. Once the first carry reaches 1, every pair of additional ones delivers at least one unit pulse to the second column, with zeros only able to help while it is hot. The worst case is achieved by the all-one word, starting the second carry at a preimage of the maximum (and if a−1 is the entire bound, the first carry itself prevents earlier cooling). For a=0 the first carry alternates, starting with a pulse on the first one; y=H and the all-one word are sharp.

## Width-five exact allowance when the input order is unknown

For H=8 and a fixed first height a, the five-column uniform thresholds in order a=0,…,8 are **27, 28, 27, 28, 27, 26, 19, 20, 15**. At the actual prime-1279 seam a=3, so **28 ones guarantee cooling for every word**, including arbitrary inserted zero runs. The [actual word](https://github.com/eliottcassidy2000/abstract-structures/blob/e0c3b85289fe8287095b6c5686a0ab7967e89c7f/concepts/exact-vs-noisy-traces/gilbreath-five-hot-noisy-drive-sharp-reset.md) already guarantees cooling at 19 steps, so chronology gives a much stronger certificate there. For the order-free lower bound start at (3,1,1,8,0) and take 27 ones; the state is then (0,0,0,2,2). In contrast, at a=8 the sharp hostile word needs an inserted zero: (8,4,1,1,8) under 13 ones, a zero, then one more one ends at (0,0,0,0,2). Treating zero letters as harmless waiting is not a valid all-width method.

Exact replay: on the finite set of nonbinary states, label the transition under b with weight b and omit arcs entering the binary cube. Compute the greatest weight C(x) of a path staying outside the cube. There are no positive cycles by the [all-width mass bound](https://github.com/eliottcassidy2000/abstract-structures/blob/e0c3b85289fe8287095b6c5686a0ab7967e89c7f/concepts/exact-vs-noisy-traces/gilbreath-five-hot-noisy-drive-sharp-reset.md); zero loops cost nothing. Starting C=0 and repeatedly relaxing outgoing arcs to a fixed point yields the exact value: all stored values come from concrete paths, and the fixed inequalities bound every finite path by induction. The worst cutoff is 1+max C(x). As a check, cap 2 gives exact cutoff d at widths 1 through 9, but no general equality is asserted.

```python
from itertools import product
def move(x,b):
    y=[]
    for u in x:
        b=abs(u-b)
        y.append(b)
    return tuple(y)
def table(H,d):
    X=[x for x in product(range(H+1),repeat=d) if max(x)>1]
    arcs={x:[(move(x,b),b) for b in (0,1) if max(move(x,b))>1] for x in X}
    c=dict.fromkeys(X,0)
    while True:
        changed=False
        for x in X:
            z=max([c[x]]+[b+c[y] for y,b in arcs[x]])
            if z>c[x]:
                changed=True
                c[x]=z
        if not changed:
            return c
c=table(8,5)
assert [1+max(v for x,v in c.items() if x[0]==a) for a in range(9)] == [27,28,27,28,27,26,19,20,15]
x=(3,1,1,8,0)
for _ in range(27):
    x=move(x,1)
assert x==(0,0,0,2,2)
x=(8,4,1,1,8)
for b in [1]*13+[0,1]:
    x=move(x,b)
assert x==(0,0,0,0,2)
assert [1+max(table(2,d).values()) for d in range(1,10)] == list(range(1,10))
```

## Composing sharp block certificates

If r columns are already binary and a block of k fresh columns has an order-free threshold M, group those k together. Each input-one to the block can cover at most 2^popcount(r) base ones by the Pascal stencil, apart from at most r starting positions. Thus r+2^popcount(r)(M−1)+1 base ones suffice for this **whole block**. Charge sequential blocks using their starting r, not each initial column separately. For instance, partitioning an even width d=2^m into pairs (m≥1) gives
```
d²/4 + (2H−3) * 3^(m−1)
```
as a sufficient total count: sum r+1 over r=0,2,…,d−2 and note popcount(2i)=popcount(i). At cap 8 and width 8 this is 133 rather than the previous single-column bound 198. Use the smaller bound where a small cap makes singleton stages more efficient. This is an integer comparison available on an actual certified collar; it does not prove collars with those pulses are always available on consecutive primes.

## Three archive bridges
- [Legendre frieze–tournament sign](https://github.com/eliottcassidy2000/math/blob/2ba93dab07b14a9a816914ff86a5a73d298ff29f/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): distinguishing ±1 from ±3 is the same observation lesson as retaining integer carry size; parity merges the two.
- [Elliptic character-rank verifier](https://github.com/eliottcassidy2000/math/blob/aca9d87b885710d17d0679624969f27afca51c7d/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/ranks/verify_certificates.py): sign reversal is intentionally invisible, while a bad root or flipped bit is rejected. Here zeros preserve base weight but can change the integer path, so equality of weight is also a deliberately coarser test than equality of histories.
- [Canonical handoff hypergraph](https://github.com/eliottcassidy2000/math/blob/85a30e68a5fa7f5f91990ac1d2e05de1492ff5bf/01-canon/theorems/THM-2305-canonical-blocker-word-handoff-hypergraph.md): compatible incoming/outgoing states are needed to glue a physical path. The fixed-point optimization retains the full incoming cassette at a zero or one edge; it does not multiply worst one-column statistics.
