# Consecutive Collatz merger scales make physical pooling expensive

The [proportional-order construction](https://github.com/eliottcassidy2000/math/blob/60869dce0520bde72b5abe48fc2195fb07ac6ce7/research/collatz-literal-pooled-table-hypergraphs-by-proportional-orders.md) physically realizes arbitrary subset pools on a chosen bank of actual merger scales, using a crop of order sqrt(m). This is not uniform in the choice of scales. Take a consecutive bank of the same actual rail instead:
```
m_i=m+1536i,  0≤i<G,  G≥2,
m≡297 or 1227 (mod 1536),   pair = (m_i,m_i+12).
```
Here G is fixed and m is sufficiently large for the source's merger chart. Put D=1536(G−1) and q=floor(m/(D+12))+1. Then the **first product that distinguishes two scales in their own pairs** is
```
P* = (q+1)m = (floor(m/(D+12))+2)m.
```
The two hits are the extreme scales once m is sufficiently large. A literal square crop with side R cannot pool if R²<P*. In particular every O(sqrt(m)) crop is one-scale-only on this consecutive bank, despite pooling in that regime for the proportional bank. The two regimes have different selection constraints.

## Proof of the exact integer-product threshold

Let x be the product in a cell. At an odd modulus a the cell parity is x−floor(x/a) (mod 2). A hit of the pair (a,a+12) means the quotient parities differ; in particular, with f=floor(x/a), it requires
```
f a ≤ x < f(a+12).
```
For two smaller orders a<b, the two floor quotients f_a,f_b cannot be equal if both hit, as b>a+12. They are monotone with a, so f_a≥f_b+1. Consequently
```
f_b(b+12) > x ≥ (f_b+1)a,
f_b > a/(b−a+12) ≥ m/(D+12).
```
This forces x≥(q+1)m. At x=(q+1)m, the quotients at the extreme orders (m,m+12,m+D,m+D+12) are (q+1,q,q,q−1) for sufficiently large m. Indeed qD≤m<q(D+12), and the adjacent floor inequalities hold for fixed D as m grows. Thus both parities differ. Narrower pairs require larger f_b once m grows, since their denominator b−a+12 is smaller than D+12. No assertion about all endpoints of the source merger charts is needed beyond choosing m sufficiently large.

In particular, with one wrong physical report, any **fixed** bank below P* needs at least 3G reads for classification: for each scale its two opposite-class boards must have word distance at least three, and every physical read can pay that distance for at most one scale. This argument does not give the same feedback bound, since even a non-hit bit can reveal the scale.

## The square-side constant is asymptotically attainable on subsequences

The product threshold gives liminf R/m ≥ 1/sqrt(D+12). For any positive rational d/e close to sqrt(D+12), choose d odd. There are infinitely many m on either rail with d|m, by CRT: gcd(d,1536) divides the rail remainder. Choose q' = q+O(e) above or equal to q such that e divides q'+1. The same adjacent floor inequalities hold for (q'+1)m as for P* once m is large: the leading margins away from the upper edge are linear in m, while q'−q is bounded. Factor the resulting product as
```
(m e/d) · ((q'+1)d/e).
```
Both coordinates belong to every candidate table for a close choice of ratio, and their maximum divided by m tends to max(e/d,d/[e(D+12)]). Taking ratios arbitrarily close proves the lower constant is sharp as a liminf. This does not assert that the first product always has the first possible factored square radius.

For example, at m=1,536,297 and G=3, P*=768,148,500=25,725·29,860. Direct quotient evaluation gives sensitivity word 001 at P*−1, and 101 at P* (ordered by increasing scale). The pair thresholds prove no integer product below it has two hits, not just that a square scan failed to find one.

## Three archive checks

- [Prime-gear lonely-runner clocks](https://github.com/eliottcassidy2000/math/blob/b013008e7ec95d73850fb2a1553035eb1317ea88/07-reflections/lrc-which-clocks-matter-prime-gears-and-wild-remodels-s564.md): danger requires simultaneous alignment of relevant clocks. In the consecutive rail the useful restriction is *which two* wrap windows can meet; having many single hits does not prove pooling.
- [Farey pack-safe interval audit](https://github.com/eliottcassidy2000/math/blob/01b321daf9c4aea8222ed7ce8a3696dce2641c15/.scratch/lrc14_d234_pack_safe_intersection_20260824/REPORT.md): open versus closed wall endpoints are decisive; the exact floor comparison here uses x<f(a+12), not x≤f(a+12).
- [Pisano fixed moduli](https://github.com/eliottcassidy2000/math/blob/16fd9157aa5afba347841e7547e3e036a2ae9586/01-canon/theorems/THM-486-involution-modulus-is-pisano-modulus.md): distinguish equality of a period with its modulus from equality of a read on two chosen clocks. Here the same quotient at two separate scales is an obstruction, not a synchronization witness.

This is a literal multiplication-cell statement and a fixed-decoder obstruction. It does not settle the adaptive count, realize a whole Platonic incidence bank at the threshold, or prove Collatz.
