# A second quadratic band from the complete triple bank

Keep every binary pair loop on n holes, and add distinct triple loops. Write
```
R = binom(n−1,2),  B = floor((3n²−18n−1)/24).
```
For every n≥7 and 0≤s≤B, the sharp triple budget for distance d=n−1+R−s is **ceil(n(R−s)/3)**. This is a dense quadratic band at every sufficiently large order, independent of the modular-shore construction in the [lower quadratic band](https://github.com/eliottcassidy2000/math/blob/e669ad2ec77ba1cf1a8123eea15b0931b777ed36/research/nemenyi-latin-triple-quadratic-budget-all-multiples-of-three.md). The two bands do not yet meet.

## Exact weight polynomial for the complete bank

A support of size k has k(n−k) odd pair readings and k binom(n−k,2)+binom(k,3) odd triple readings. Write their sum as W(k). Direct expansion gives
```
W(k) − W(1)
 = (k−1)[(2/3)k²−(n+1/3)k+n(n−1)/2]
 ≥ (k−1)(3n²−18n−1)/24.
```
The inequality is just the vertex bound for the quadratic in brackets. Here W(1)=n−1+R. In particular this compares both marked lifts of each cut, without a separate large-support argument.

## Delete a balanced bank

Delete t=floor(ns/3) triples with maximum degree at most s. Such a bank exists: among all choices of t triples minimize the sum of squared degrees. If deg(u)≥deg(v)+2, consider triples containing u but not v and the corresponding triples obtained by replacing u with v. There are more selected triples on the u side, so at least one selected triple can be moved to an unselected partner, decreasing the square sum. Thus degrees differ by at most one, and their average is at most s. This is a proof of existence and also a finite repair algorithm.

On a support of size k, at most ks odd reports are deleted, because each deleted odd triple uses at least one selected vertex. Therefore the remaining weight is at least W(1)+(k−1)B−ks≥W(1)−s. The number retained is binom(n,3)−floor(ns/3)=ceil(n(R−s)/3). Conversely, each singleton forces at least R−s incident triples, hence this budget is necessary.

The key shift from the modular construction is to track the missing reports rather than the kept ones. The exact full-bank weight is a cubic in support size, but its excess over singleton weight factors by k−1; a deletion then spends at most s per marked vertex. This is the tournament cut register with its two marked lifts, not an identification of pressure geometry with a polynomial.
