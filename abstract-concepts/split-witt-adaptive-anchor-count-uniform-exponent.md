# Averaging over anchor triples gives a dimension-uniform counting exponent

In the critical split model let R be the normalized finite Euler product of g named rational points on P^1 (g a multiple of 3, g>=6). Start from [the fixed-anchor properness bound and cumulative error](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6095a0775759d4496688677dd542447aeefcc28b/sources/frobenius-witt-split-euler-cross-ratio-properness.md) and [Littlewood's quartet-height law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b657850e0384e5dce324e43377f07bf145c3e20b/sources/littlewood-witt-euler-quartet-height-law.md). Instead of committing to three names before seeing the whole bank, choose the best of the finitely many anchor triples, consistently at all primes. The resulting count is
```
# {ordered banks modulo PGL_2(Q): R >= delta}
   = O_(g,eps)(delta^(-C_g-eps)),  0 < delta <= 1,
C_g = 18 h_*(g-h_*)/[g(g-2)] <= 6,
h_* = floor(g/2) for g odd, and g/2-1 for g even.
```
The previous fixed-anchor exponent was 3(g−1). The new exponent tends to 9/2 as g grows. Only the exponent is uniform: the implied constant depends on g and epsilon, and no optimal global counting exponent is claimed.

For each unordered quartet Q let B_Q=|ab(a−b)| in reduced cross-ratio coordinates, independent of ordering. Let H_4=prod_Q B_Q. For an unordered anchor triple A put B(A)=prod_(i not in A) B_(A union {i}). Each quartet occurs in exactly four such products, giving the exact global identity
```
sum_A log B(A) = 4 log H_4.
```
It matters that this average is taken *after* forming each global anchor product. No prime-by-prime change of rational frame is needed. By the quartet law, an internal h|j edge (j=g−h) of length l contributes w(h)l log p to log H_4, where w=binom(h,2)binom(j,2). Its contribution to the charge D is gamma(h)l log p with gamma=[hj/(g−1)−1_(3 does not divide h)]/3. Consequently some single anchor triple A satisfies log B(A)<=C_g D with
```
4 w(h)/(binom(g,3) gamma(h))
 = 18 hj/[g(g−2)]               if 3 does not divide h,
 = 18 (h−1)(j−1)/[g(g−2)]        if 3 divides h.
```
The simplification in the first row is hj−(g−1)=(h−1)(j−1). The second row is at most (9/2)(g−2)/g. The first is maximal at the admissible h nearest g/2, namely h_* above, yielding the stated C_g (equals 6 at g=6; for g>=9 use (9/2)g/(g−2)<6). These coefficients optimize the constant in this particular averaging bound, not necessarily the minimizing triple on every tree family.

Normalize the selected anchors to 0,1,infinity in name order. Put H_i=max(|a_i|,|b_i|,|a_i−b_i|) for each remaining rational coordinate. Then B(A)>=2^(-(g−3))(prod H_i)^2. Counting rationals with H_i<=x costs O(x²). Dyadic grouping thus bounds the number of coordinate tuples with B(A)<=Y by O_g(Y(1+log Y)^(g−4)). Sum over at most binom(g,3) choices of anchors. Finally the cumulative error log R=−D+O_g(1+D/log(2+D)) gives D<=(1+eta)log(1/delta)+O_(g,eta)(1) for R>=delta and every eta>0. Absorb the resulting small power and the dyadic logarithm into epsilon.

This changes global counting, not reconstructibility. The [two-anchor quartet register](https://github.com/eliottcassidy2000/abstract-structures/blob/c554d755e24207db032c31597363c4740ae534c0/abstract-concepts/split-witt-quartet-height-power-decay.md) retains every local depth. The chosen three-anchor chart need only retain enough to count representatives. Neither supplies general arithmetic gluing.

## Sharpening with Hardy's reduced-triple count

Combining this all-g anchor estimate with [Hardy's six-name counting argument](https://github.com/eliottcassidy2000/math/blob/3bf846bd66cc6979e84616d655bae7f16f369a44/research/hardy-split-witt-anchor-average-count.md) replaces C_g by 2C_g/3. Thus the exponent is at most **4**, tends to **3**, and is explicitly 12 h_*(g−h_*)/[g(g−2)]. Indeed, let m be the smallest absolute leg of a nonzero integral reduced triple a,b,a−b of product at most Y. Then m<=Y^(1/3), and the largest leg is at most sqrt(2Y/m) because the other large leg is at least half of it. Fixing m and that largest integer determines all possibilities up to a bounded number of orderings/signs. Summing gives O(Y^(2/3)) choices of a rational coordinate, with no number-theoretic conjecture. Dyadic grouping across coordinates bounds the count for B(A)<=Y by O_g(Y^(2/3)(1+log Y)^(g−4)), and the same charge comparison applies. This is the strongest count in this note.
