# The alternating fair-bit matcher gains λ²/4 near the take-all end

The [weighted growing-wheel limit](https://github.com/eliottcassidy2000/math/blob/5dcd1001049e2542c0a444fb57c4069862d4ff88/research/gauss-gilbreath-weighted-growing-wheel-markov.md) gives a rational-state algorithm for each rational penalty λ, and shows a strict gain over taking every eligible site. The gain is not exponentially small. If R(λ) is the asymptotic optimal score per eligible site on the fair-bit model (equivalently the growing-wheel limit in that theorem), then
```
R(λ) = 1 − λ/2 + λ²/4 + O(λ³),       λ→0+.
```
Hence the optimal tradeoff has a quadratic departure from the take-all tangent in the penalty coordinate. This is due to diffusive accumulated disagreements, not rare completely wrong runs.

## From deleting sites to switching a parity phase

Hold the first site fixed with a prescribed incoming phase; the bounded seam loss in the weighted theorem makes that immaterial in the long-run rate. Let X_i be +1 when the i-th full half-gap agrees with the alternating template and −1 otherwise. Independent fair endpoint bits give independent fair half-gap bits, by the invertible cumulative-XOR map with the first endpoint fixed. The signs X_i are therefore independent fair signs.

If D existing sites are deleted, define s_i to be (−1) to the power of the number of deletions strictly before position i. This sign flips at the boundary after each deleted site. For a full gap with both sites retained, its actual agreement sign is exactly s_i X_i, since every earlier deletion switches which template parity is called next. At most 2D full gaps touch a deleted site, and at most D actual gaps skip one or more deleted sites. Thus the actual number of mismatches differs from the ideal sum Σ(1−s_i X_i)/2 by at most 2D. This counts a run of deletions only once when it creates a merged gap. Boundary conventions cost O(1); no restriction to isolated deletions is used.

Conversely every prescribed sign sequence with initial + sign is obtained by making its switch positions the deleted sites. Thus for λ<1/2 the finite optimal score is squeezed between the free sign-switching optimizations with switch costs c=1+2λ and c=1−2λ, up to the common baseline N(1−λ/2) and O(1). The sign objective replacing the remaining part is
```
(λ/2) Σ s_i X_i − c·(# of switches).
```

## Solve at integer walls and squeeze the rest

Maintain two scores A,B allowing a switch immediately after a symbol, paid at cost c. Before the clamp the new scores are A+(λ/2)X and B−(λ/2)X. If either falls below the other minus c, raise the lower one to that threshold by switching. Consequently Δ=A−B is the random walk with increments ±λ clamped to [−c,c]. When c=hλ for a positive integer h, begin with A=B=0 (the cost of the free starting choice is bounded). Δ/λ walks on the integers −h,…,h with reflection by holding at the boundary under an attempted outward step. This is a finite symmetric chain, so its invariant law is uniform. The mean (A+B)/2 increases by λ/2 exactly on a boundary-outward step, whose stationary probability is 1/(2h+1). The maximum differs from this mean by at most c/2. Therefore the exact asymptotic bonus of the switching model is
```
λ / (2(2h+1)).
```
For an arbitrary c>0 near one, sandwich between h=floor(c/λ) and h+1 by monotonicity in switch cost. The result is λ²/(4c)+O(λ³), uniformly near c=1. Both physical costs 1±2λ give the same leading λ²/4. In the switching model the relevant scale is a walk crossing a band of width on the order of 1/λ, which takes on the order of λ⁻² sites rather than a wholly wrong run of length 1/λ.

This is an asymptotic for the optimized parity-subsequence score, not for consecutive prime runs or for the height of the integer Gilbreath array. No independence assumption on actual primes is used.
