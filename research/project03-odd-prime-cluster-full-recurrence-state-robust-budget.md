# Restoring the full recurrence state costs more than recovering the coefficients

Let p be odd, and let p+1 distinct nodes be units with the same residue modulo p. The state is the p+1 initial sample values, with **all** their digits at precision L=t+D, where t≥1 and D is the maximum denominator exponent of the initial Vandermonde inverse. Physical reads are distinct nonnegative sample times. For r=2e+h≥1, where e reports may be wrong and h may be flagged erasures, the exact shortest **fixed** bank for the full recurrence state has p(r+1) reads. The clean budget is p+1. For h flagged erasures and no errors, the exact **adaptive** budget is p+1+h. This is not the coefficient target of the [binary mixed-noise note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/bb44b50406adf19379bc21e2d874fe885ab9a632/sources/hardy-project03-binary-three-root-arbitrary-noise-exact-budget.md) or the [odd-prime two-erasure result](https://github.com/eliottcassidy2000/absolute-shtuka/blob/49559db16086ab2260de01f6a93e4f93aefd0bf9/sources/project03-cluster-one-wrong-sample-at-clean-precision.md).

## Exact weighted criterion for any bank

Group times n modulo p² by n=a+pb (digits mod p). Write c_ab for their multiplicities. Then the Hamming distance of the projected full-state code (different states, not different coefficient lifts) is
```
min( min_a Σ_b c_ab,  Σ_ab c_ab − Σ_a max_b c_ab ).
```
A bank corrects the stated faults iff the distance is ≥r+1.

Scale the nodes by their common unit residue representative and rows by the corresponding unit powers. In the recurrence chart the row at n is represented by X^n modulo the monic polynomial of the nodes. Reduce modulo p and write U=X−1. The polynomial becomes U^(p+1), and
```
(1+U)^n = (1+U)^a + b U^p   in F_p[U]/U^(p+1).
```
The p vectors (1+U)^a for 0≤a<p are a basis of the first p coordinates. So the same-digit rows are precisely the columns of a p-group design with one common extra coordinate, all in a fixed basis. Remaining rows span iff every group a is present and at least one group has two distinct b values. The smallest deletions to make spanning fail are therefore either all of one group, or all but one cell in every group. This proves the formula at the residue field.

It is also the exact distance at precision L on **reachable initial states**. If a state difference is nonzero modulo p^L, divide by its common p-power and reduce mod p; the resulting nonzero vector has support in a set no larger than that of the original differing reads. Conversely every residue vector w can be realized as the difference p^(L−1)w of two reachable initial states. The inverse of the initial Vandermonde sends this difference to integral coefficients since L−1≥D. On such a difference the residue-field zero tests are exact modulo p^L. The distance argument is thus not assuming arbitrary integral state vectors are reachable. To see the mixed-fault criterion, use disjoint error/erasure neighborhoods when distance exceeds 2e+h; when it does not, erase up to h disagreements, then split the rest between the two error budgets.

## Exact budgets

Put m=r+1. Each group needs at least m reads, giving pm. Use m reads in each group and spread them as evenly as possible across the p values of b, taking further distinct times in the same class if necessary. The second term is p(m−ceil(m/p))≥m for p≥3 and m≥2 (write m=kp+d, or use ceil(m/p)≤(m+1)/2). Thus pm is attained; the first pm consecutive times distribute the b counts this way. In the clean case a basis needs p+1 rows and the initial ones attain it. For adaptive flagged erasures, query a fresh time whose residue-field row extends the span of the successful rows: every such residue class has infinitely many distinct times. The adversary may erase the first h queries. Thereafter fewer than p+1 successful scalar readings leave a nonzero residue kernel along an all-zero branch, and the scaled reachable-state argument supplies a second state on that transcript. This proves p+1+h.

For comparison, at two erasures the full-state fixed bank costs 3p while the coefficient-only bank already works in p+3 reads. The extra p-adic digits are genuinely different targets: full state corrections are not a lower bound for the Lean application.

## Three historical transfers

- [Successor rook extension](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/05-knowledge/results/charged_recurrence_memory_20261028/ROOKS.md): a row count alone misses a forbidden cyclic configuration. Here equally many readings in every time group can still fail if every group uses only one b.
- [Kaprekar and Euler-brick census](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/05-knowledge/results/kaprekar_cuboid_20260928.out): integral face diagonals do not give the space diagonal. Here spanning the first p coordinates does not give the shared last direction, whose physical witness is a second b in one panel.
- [Four-bit Fourier sidecar](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/01-canon/theorems/THM-3396-four-bit-pairwise-independent-fourier-cone.md): pairwise Gram statistics are blind to a named higher-order coordinate. The recurrence chart makes its analogous sidecar literal: the second base-p time digit carries the entire remaining direction.
