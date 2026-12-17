# A prime-derived five-carry reset survives three wrong drive reports

**Exact finite result.** In the five-column cascade whose base edge ends at prime 1279, the same seam used in the [sharp named-bit certificate](https://github.com/eliottcassidy2000/math/blob/3c07a3eeb0430e9adeae6f783ab0ea9c81bf249c/research/gilbreath-five-hot-seam-sharp-initial-bit-budget.md) admits a different trade: keep just the first height 3 and the bounds [0,8] on the other four, and read more of the actual binary base edge. The exact earliest all-binary time for the whole box, with at most 0, 1, 2 or 3 wrong drive reports, is respectively **19, 26, 27, 34**. The bad-state counts just before those times are 17, 54, 54, 54. At time 19, one or two report errors leave 317 or 602 possible bad initial states. In both cases just the parity of carries 2 and 3 is necessary and sufficient at time 20 relative to the true state (3,4,2,4,2). With up to one error these same two reads already suffice at time 18.

Unlike the [dyadic lane audit](https://github.com/eliottcassidy2000/math/blob/6c9659aa0bba242152e3366fd0c9020376b546c8/research/gilbreath-dyadic-hot-register-robust-drive-pulse-audit.md), no predecessor in the five-column cassette is assumed binary at the start. Unlike the [noisy parity-tape reset](https://github.com/eliottcassidy2000/math/blob/136d35470f13c50ea4bc14c3cee3a26e5dfee898/research/gauss-gilbreath-odd-seam-one-edit-reset.md), the target is the integer band [0,1]^5, not synchronization of parity states.

Let F_b update x_j to |x_j−x'_(j−1)| in ascending column order, starting with x'_0=b. For a fixed reported word a_1,…,a_T put D_T(x)=0 outside the binary cube and infinity inside. Compute backwards
```
D_(i−1)(x) = min(D_i(F_(a_i)(x)), 1 + D_i(F_(1−a_i)(x))).
```
It is the least number of wrong bits needed to prevent cooling. This follows immediately by separating the two actual letters; the binary cube is absorbing for either bit. All intermediate heights stay ≤8 since differences of values in [0,8] remain in [0,8]. Thus the cost is O(T (H+1)^d) transitions for a d-column common cap H, independent of the error budget, in contrast to enumerating all possible wrong-bit sets. To certify a named read bank, require it to hit the difference mask of every start with D_0(x) at most the budget. Conversely any missed mask gives a neutral-looking start and a genuine edited tape that fails. Backtracking gives a specific edited word.

## A sufficient uniform rule from total pulse mass

For d columns starting in [0,H] (H≥2), an arbitrary binary drive with at least
```
B(d,H) = d(d+1)/2 + (H−2) * sum_{r=0}^{d−1} 2^popcount(r)
```
ones forces the whole cassette binary by the end, even without any reads of the starts. With e possible wrong reports, B(d,H)+e observed ones suffice. For d=2^m the sum is 3^m. This is sufficient, not claimed sharp.

Partition time into stages in the order that successive columns join the permanently binary prefix, allowing zero-length stages. With r columns already binary at the start of a stage, the pulse y delivered to the next column obeys b(t)=Δ^r y(t) away from at most the first r positions (each binary column inverts one temporal difference). Lucas's binary stencil for Δ^r has 2^popcount(r) taps; this also follows by factoring (1+X)^r over F₂. Each pulse can account for at most that many ones in the base drive outside the first r positions. If the hot column has not cooled, it has received at most H−2 pulses; the step of cooling itself can add at most one base-drive bit. Hence stage r consumes at most r+(H−2)2^popcount(r)+1 base ones if completed, or one fewer if incomplete. If the whole cassette has not yet cooled, sum over stages to get at most B(d,H)−1. This proves the rule. In particular, an infinite binary base drive with infinitely many ones cools every fixed finite number of downstream bounded columns. For the prime triangle the driving edge is finite and the available horizon and integer caps depend on the seam. The theorem does not produce an a priori sufficiently long collar and does not prove Gilbreath.

## Deterministic replay of the prime certificate

Use zero-based prime index and depth; set E_2=[1] at prime 5 and generate E_j=[(p_j−p_(j−1))/2] followed by successive abs(last−v) for v running through E_(j−1). At p_m=1279 take the base drive E_m[3:37]. The six primes are 1279,1283,1289,1291,1297,1301; at seam t=2 the initial carries are E_(m+j)[2+j] for j=1,…,5. The binary word and replay below use those actual entries. Wrong reports are an adversarial certification model, not alternative prime realizations.

```python
from itertools import product
from math import isqrt
P = [n for n in range(2,1302)
     if all(n % k for k in range(2,isqrt(n)+1))]
E = [[],[],[1]]
for j in range(3,len(P)):
    a = [(P[j]-P[j-1])//2]
    for v in E[-1]:
        a.append(abs(a[-1]-v))
    E.append(a)
m = P.index(1279)
reference = tuple(E[m+j][2+j] for j in range(1,6))
assert reference == (3,4,2,4,2)
a = E[m][3:37]
assert ''.join(map(str,a)) == '1000110001011000111111101000000010'
X = list(product(range(9), repeat=5))
start = [x for x in X if x[0] == 3]
def F(x,b):
    out = []
    for v in x:
        b = abs(v-b)
        out.append(b)
    return tuple(out)
F0 = {x:F(x,0) for x in X}
F1 = {x:F(x,1) for x in X}
moves = (F0,F1)
def D(T):
    d = {x:(100 if max(x)<=1 else 0) for x in X}
    for b in reversed(a[:T]):
        L, R = moves[b],moves[1-b]
        d = {x:min(d[L[x]],1+d[R[x]]) for x in X}
    return d
for e,T,hits in [(0,19,17),(1,26,54),(2,27,54),(3,34,54)]:
    prev = D(T-1)
    assert sum(prev[x]<=e for x in start) == hits
    d = D(T)
    assert all(d[x]>e for x in start)
for T,e in [(18,1),(20,1),(20,2)]:
    d = D(T)
    masks = [sum((u^v) << (4*j)
                 for j,(u,v) in enumerate(zip(x[1:],reference[1:])))
             for x in start if d[x]<=e]
    assert all(v & 17 for v in masks)
    assert all(any(not(v & (1<<j)) for v in masks) for j in range(16))
```

## Three archive bridges
- [Zagier reanchoring](https://github.com/eliottcassidy2000/math/blob/63fab03129c5b19595a7aed56caeb25c374ee484/05-knowledge/results/reanchoring_kernel_20261018c.md): keep the carry with the chart change; parity is not a substitute for the receiver's integer state.
- [Chan–Pak apex-port retention](https://github.com/eliottcassidy2000/math/blob/53c4bcaa9cd5a7c18de0123dee1addfe59c25e7f/05-knowledge/results/chanpak_cross_problem_theorems_20261114/APEX_RECURRENCES.md): the preserved ports let one vary the interior without changing the predicate; here the cap and actual drive are the preserved ports, not every start.
- [Collatz landing multiplicity](https://github.com/eliottcassidy2000/math/blob/1ad2808516b37550a1fa8125e2fc719182c637b2/01-canon/theorems/THM-4506-landing-multiplicity-exact-worst-case-and-recursion-saturation.md): first-hit budgets charge each landing at its actual stage; repeated failures of a named early cutoff are not distinct physical descents.
