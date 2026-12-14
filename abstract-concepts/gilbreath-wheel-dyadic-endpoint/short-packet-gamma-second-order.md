# The ordered short-step packet remembers the Gamma shapes at second order

In the [short-step independent-wheel limit](https://github.com/eliottcassidy2000/math/commit/a2e06ce4410401db6261cd9a311ec236e6781008), let λ be inverse cloud intensity, k the fixed number of hops and r_i the fixed Gamma shapes. Put a_i=r_i−1, A=Σ a_i, C=Σ log(a_i!), and X=k log λ (natural logs). Then the sparse overlap satisfies
```
1−TV = λ^(−k) [X^k/k! + A X^(k−1) log X/(k−1)! + O(X^(k−1))].
```
The leading term is blind to how many successes each hop waits for. The first logarithmic correction reads their total excess A. This is a statement about the limiting packet of independent clouds, not the actual prime tape.

Write s_i=R v_i with Σv_i=1 and v_i>0. The negative log of the product of Gamma densities is
```
g=R−A log R−Σ a_i log v_i+C.
```
Thus the region g≤X has, on an angular direction v, a radial upper endpoint R_+. For v_i≥X^(-3) all the angular logarithms are O(log X); for large X the radial domain contains R=X^(-1), and the upper endpoint lies within O(log X) of X. Substituting this in log R yields, uniformly on these directions,
```
R_+ = X+A log X+Σ a_i log v_i−C+O(log X/X).
```
The discarded angular set has measure O_k(X^(-3)), and all admissible radii are O(X) because log v_i≤0. The possible missing inner radial interval on the retained set has radius at most X^(-1). The angular logarithms are integrable and have finite second moment on the simplex. Integrating R_+^k with the radial Jacobian gives
```
V(X)= X^k/k! + X^(k−1)/(k−1)! [A log X−A H_(k−1)−C]
          + O_k((1+X)^(k−2) log² X),
```
where uniform simplex angle has mean log v_i=−H_(k−1), by integrating its beta marginal (for k=1, v_1=1). For the clipped path overlap only its log term is needed: probability of two or more paths above likelihood one is O((X/λ)^(k+1)) by the shared-site factorial-moment bound, since two distinct paths use at least k+1 sites. Subthreshold paths contribute at most their expected weight, λ^(-k)∫_0^∞ exp(−u)[V(X+u)−V(X)]du. The expansion gives O(λ^(-k)X^(k−1)); for u>X/2 use the crude polynomial bound on V and the exponential tail. This proves the formula. The remaining constant-order term requires an actual clipping estimate instead of counting the entire subthreshold weight.
