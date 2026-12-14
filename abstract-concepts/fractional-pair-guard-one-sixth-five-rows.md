# One sixth is sharp for fractional pair guards of five-prime rows

[The sharp quarter cap for triples](https://github.com/eliottcassidy2000/math/commit/728128e5a6affbb5e2a3887920e78394d99bbaae) and [one-fifth cap for four rows](https://github.com/eliottcassidy2000/math/commit/c3f8ac31751ea259fcd25417781af55aa54c681e) introduced the box-face reduction. [The general upper barrier](https://github.com/eliottcassidy2000/math/commit/bc6bb5ca0b282af58510508fb434f2bc5c25f469) gives 1/(k+1) as the candidate cap for pair guards on k-sets. Here it is proved at k=5: if max w_i≤Σw_i/6, the exact fractional pair bill is e₂(w)/10. The proof uses the signs of the fractional-coordinate pairs, and avoids solving a five-clique decomposition on every residual shape.

## Signed relaxation on the reduced shapes

Scale Σx_i=k+1 with x_i∈[0,1]. For a separating edge table y nonnegative upon summing over any k-clique, minimize F=Σ y_ij x_i x_j with as few fractional coordinates as possible. Between two fractional coordinates, the quadratic coefficient of the transfer is −y_ij, hence y_ij≤0. With k fractional coordinates the clique constraint forces zero on their pairs, and a transfer reaches a boundary with no cost change. Thus there are at most k−1 fractional weights. Call the m unit weights the core; let the residuals be a_i∈(0,1), total s=k+1−m, maximum A. There are at least three unit weights. When proving F≥0 **we may oversaturate residual–residual pairs**, because their y_ij are nonpositive. All other pairs must be saturated exactly.

## A threshold construction whenever m≥k−1

At each t∈[0,A], let R(t)={i:a_i≥t}, with size r(t)≥1. Use clique-price density ρ(t)=m/(k−r(t)) and complete the residual subset uniformly with k−r(t) core vertices. This is legal since every R has at most k−1 vertices and m≥k−1. Each mixed pair, one core and one residual i, gets exactly a_i after integration: ρ(t)(k−r(t))/m=1 whenever i is selected. Every core pair receives the same price
```
C = ((k−1)A−s)/(m−1),
```
by integrating (k−r(t)−1)/(m−1).

* If m≥k, C≤1 and the residual pair prices already dominate a_i a_j since ρ≥1. Complete the missing core price with uniformly chosen all-core k-cliques.
* If m=k−1, then s=2. The threshold construction has C<1; the singleton-only construction selects each residual i with price a_i and completes by all k−1 core vertices, giving core pair price 2 and the same mixed pair prices. Mix with threshold fraction λ=(k−2)/[(k−1)(2−A)] to give core pair price 1. When two residuals are both present, r(t)≥2, so λρ(t)≥1/(2−A)≥A. Their final price is at least A·min(a_i,a_j)≥a_i a_j. This proves F≥0 in both classes. It does not require their residual pair prices to be equal.

## Small support lemma and the last five-set shape

Every weight vector of total k+1, cap one and support exactly k+2 has an **exact** k-clique decomposition. Write T=e₂(x)/binom(k,2), I_i=x_i(k+1−x_i)/(k−1), and buy the k-clique omitting pair ij with price
```
T−I_i−I_j+x_i x_j.
```
The sum of prices is T and the sum of prices of omitted pairs meeting i is T−I_i (sum the formula), so inclusion–exclusion gives the desired pair prices. For nonnegativity, use T≥(k+1)/(k−1), since Σ x_i²≤k+1. The resulting lower bound times k−1 is
```
k+1 − x_i(k+1−x_i) − x_j(k+1−x_j) + (k−1)x_i x_j.
```
It decreases in either variable on [0,1] and reaches zero at (1,1). Support k+1 under the cap simply has all weights one and the uniform decomposition.

For k=5 the reduction has m≥3 and at most four fractional weights. If m≥4 use the threshold construction. If m=3, the residual total is three, so there must be exactly four positive fractional weights and the support is seven = k+2. This exhausts the minimizers, proving F≥0 for every separating table and hence exact saturation in the original cone.

Above cap 1/6, six nearly equal distinct weights fail: each five-clique omits just one vertex, so its pair-price system would require w_i w_j to be of the additive form T−z_i−z_j. Swapping a disjoint pair gives a nonzero rectangular difference for distinct weights. Such examples can have reciprocal distinct primes by choosing them in a sufficiently short relative prime interval, as in the earlier cap proofs. For packets with sum of reciprocal weights at most one, allowing fractional singleton guards cannot lower the answer, by replacing each with incident-pair extensions as in the quarter-cap proof. The constant 1/10 pair cover is optimal. This theorem prices a finite guard certificate, not an integral Turán price or logarithmic density in unrestricted #25.
